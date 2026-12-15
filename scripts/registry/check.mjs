import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { isDeepStrictEqual } from 'node:util';
import { engineRoot, prototypeRoot, readJson, registryPath } from './common.mjs';
import { toEngineBundle } from './to-engine-bundle.mjs';

// This validator implements exactly the JSON Schema keywords used by schema.json.
export function validate(value, schema, root = schema, at = '$', errors = []) {
  if (schema.$ref) return validate(value, schema.$ref.slice(2).split('/').reduce((s, k) => s[k], root), root, at, errors);
  const types = { object: v => v !== null && typeof v === 'object' && !Array.isArray(v), array: Array.isArray,
    string: v => typeof v === 'string', boolean: v => typeof v === 'boolean', null: v => v === null };
  if (schema.type && ![schema.type].flat().some(type => types[type](value))) { errors.push(`${at}: expected ${schema.type}`); return errors; }
  if (Object.hasOwn(schema, 'const') && !isDeepStrictEqual(value, schema.const)) errors.push(`${at}: expected ${JSON.stringify(schema.const)}`);
  if (schema.enum && !schema.enum.includes(value)) errors.push(`${at}: invalid enum ${JSON.stringify(value)}`);
  if (schema.pattern && !new RegExp(schema.pattern).test(value)) errors.push(`${at}: invalid pattern`);
  if (schema.type === 'object') {
    for (const key of schema.required || []) if (!Object.hasOwn(value, key)) errors.push(`${at}.${key}: required`);
    for (const [key, entry] of Object.entries(value)) {
      if (schema.properties?.[key]) validate(entry, schema.properties[key], root, `${at}.${key}`, errors);
      else if (schema.additionalProperties && typeof schema.additionalProperties === 'object') validate(entry, schema.additionalProperties, root, `${at}.${key}`, errors);
      else if (schema.additionalProperties === false) errors.push(`${at}.${key}: unknown property`);
    }
  }
  if (schema.type === 'array') {
    if (schema.uniqueItems && new Set(value.map(v => JSON.stringify(v))).size !== value.length) errors.push(`${at}: duplicate entries`);
    if (schema.items) value.forEach((entry, i) => validate(entry, schema.items, root, `${at}[${i}]`, errors));
  }
  return errors;
}
function differences(actual, expected, at = '$', found = []) {
  if (found.length >= 10 || isDeepStrictEqual(actual, expected)) return found;
  const object = v => v !== null && typeof v === 'object';
  if (object(actual) && object(expected) && Array.isArray(actual) === Array.isArray(expected)) {
    for (const key of new Set([...Object.keys(expected), ...Object.keys(actual)])) {
      if (found.length >= 10) break;
      if (!Object.hasOwn(actual, key) || !Object.hasOwn(expected, key)) found.push(`${at}.${key}: ${Object.hasOwn(actual, key) ? 'extra' : 'missing'}`);
      else differences(actual[key], expected[key], `${at}.${key}`, found);
    }
    if (Array.isArray(actual) && actual.length !== expected.length && found.length < 10) found.push(`${at}: length ${actual.length} != ${expected.length}`);
  } else found.push(`${at}: ${JSON.stringify(actual)} != ${JSON.stringify(expected)}`);
  return found;
}
function loadScenarios() {
  const configFile = path.join(prototypeRoot, 'tsconfig.json');
  const config = ts.readConfigFile(configFile, ts.sys.readFile);
  if (config.error) throw Error(ts.flattenDiagnosticMessageText(config.error.messageText, '\n'));
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, prototypeRoot);
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    if (file.endsWith('.json')) return readJson(file);
    const module = { exports: {} };
    cache.set(file, module);
    const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      fileName: file, reportDiagnostics: true,
      compilerOptions: { ...options, module: ts.ModuleKind.CommonJS, moduleResolution: ts.ModuleResolutionKind.Node10, esModuleInterop: true },
    });
    const errors = compiled.diagnostics?.filter(d => d.category === ts.DiagnosticCategory.Error) || [];
    if (errors.length) throw Error(errors.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
    const require = specifier => {
      const resolved = ts.resolveModuleName(specifier, file, options, ts.sys).resolvedModule;
      if (!resolved) throw Error(`Cannot resolve ${specifier} from ${file}`);
      return load(resolved.resolvedFileName);
    };
    vm.runInThisContext(`(function(require,module,exports){\n${compiled.outputText}\n})`, { filename: file })(require, module, module.exports);
    return module.exports;
  }
  return load(path.join(prototypeRoot, 'app/(core)/(vsp)/core-wallet/flows/_catalog.ts'));
}

const results = [];
function check(name, run) {
  try {
    const { errors = [], detail = '' } = run();
    results.push({ check: name, result: errors.length ? 'FAIL' : 'PASS', detail });
    for (const error of errors) console.log(`  ${name}: ${error}`);
  } catch (error) {
    results.push({ check: name, result: 'FAIL', detail: error.message });
  }
}
let registry, bundle;
check('schema', () => {
  registry = readJson(registryPath);
  const errors = validate(registry, readJson(path.join(prototypeRoot, 'scripts/registry/schema.json')));
  bundle = toEngineBundle(registry);
  return { errors, detail: `${registry.items.length} items` };
});
check('round trip', () => {
  const expected = readJson(path.join(engineRoot(), 'public/catalog/bundle.json'));
  return { errors: differences(bundle, expected), detail: 'deep equality; object keys ignored, arrays ordered' };
});
check('unique names / case IDs', () => {
  const errors = [], names = new Set(), cases = new Set();
  for (const item of registry.items) {
    if (names.has(item.name)) errors.push(`Duplicate item ${item.name}`);
    names.add(item.name);
  }
  for (const file of bundle.files) for (const screen of file.screens) for (const state of screen.states) {
    const id = `${screen.prefix || file.prefix}-${state.key}`;
    if (cases.has(id)) errors.push(`Duplicate case ${id} (${file.id})`);
    cases.add(id);
  }
  for (const group of bundle.engine.caseGroups) for (const entry of group.cases) {
    if (cases.has(entry.id)) errors.push(`Duplicate case ${entry.id} (${group.id})`);
    cases.add(entry.id);
  }
  for (const item of registry.items) if (item.meta.engine.id && !item.meta.engine.prefix) errors.push(`Catalog ${item.name} missing prefix`);
  return { errors, detail: `${names.size} names; ${cases.size} case IDs` };
});
check('engine references / order', () => {
  const errors=[], ids=new Set([
    ...bundle.files.flatMap(f=>f.screens.flatMap(s=>s.states.map(st=>`${s.prefix||f.prefix}-${st.key}`))),
    ...bundle.engine.caseGroups.flatMap(g=>g.cases.map(c=>c.id)),
  ]);
  let screenRefs=0,stepRefs=0;
  const checkRef=(id,where)=>{if(!ids.has(id))errors.push(`${where}: unresolved ${id}`);};
  for(const screen of bundle.engine.screens)for(const id of [...screen.cases,screen.defaultCase]){screenRefs++;checkRef(id,`screen ${screen.id}`);}
  // Catalog screens include legacy default/case IDs as well as their states.
  for(const file of bundle.files){if(file.legacyCase){screenRefs++;checkRef(file.legacyCase,`catalog ${file.id}`);}}
  for(const [flow,steps] of Object.entries(bundle.engine.flowSteps))for(const step of steps)for(const id of [...step.cases,step.defaultCase]){stepRefs++;checkRef(id,`flow ${flow}/${step.id}`);}
  for(const flow of bundle.engine.flows)checkRef(flow.start,`flow start ${flow.id}`);
  const exactOrder=(label,order,entries)=>{
    const entryIds=entries.map(e=>e.id);
    if(new Set(entryIds).size!==entryIds.length)errors.push(`${label}: duplicate entry IDs`);
    if(new Set(order).size!==order.length||order.length!==entryIds.length||entryIds.some(id=>!order.includes(id)))errors.push(`${label}: order must list each entry exactly once`);
  };
  exactOrder('case groups',registry.engine.caseGroupOrder,registry.items.flatMap(i=>i.meta.engine.caseGroups||[]));
  exactOrder('screens',registry.engine.screenOrder,[...bundle.engine.screens,...bundle.files.map(f=>({id:f.screenId||(f.id==='transfer'?'u-transfer':'cat-'+f.id)}))]);
  exactOrder('flows',registry.engine.flowOrder,[...bundle.engine.flows,...bundle.files.flatMap(f=>f.flows)]);
  exactOrder('in-progress',registry.engine.inProgressOrder,registry.items.flatMap(i=>i.meta.engine.statuses||[]));
  return {errors,detail:`${screenRefs} screen refs; ${stepRefs} hand-written step refs`};
});
check('flow state references', () => {
  const keys = new Map(bundle.files.map(file => [file.id, new Set(file.screens.flatMap(s => s.states.map(st => st.key)))]));
  let flows = 0, refs = 0;
  const errors = [];
  for (const file of bundle.files) for (const flow of file.flows) {
    flows++;
    const entries = flow.steps.flatMap(step => step.states);
    if (flow.start !== undefined) entries.push(flow.start);
    for (const ref of entries) {
      refs++;
      const [id, key] = ref.includes(':') ? ref.split(':') : [file.id, ref];
      if (!keys.get(id)?.has(key)) errors.push(`${file.id}/${flow.id}: unresolved ${ref}`);
    }
  }
  return { errors, detail: `${flows} flows; ${refs} refs (including starts)` };
});
check('prototype scenarios', () => {
  const { FLOWS, SCENARIOS } = loadScenarios();
  const scenarios = new Set(SCENARIOS.map(s => `${s.flowId}:${s.id}`));
  let urls = 0;
  const errors = [], referenced = new Set();
  for (const file of bundle.files) for (const screen of file.screens) for (const state of screen.states) {
    if (typeof state.url !== 'string') continue;
    const url = new URL(state.url, 'http://prototype.local');
    if (url.pathname !== '/core-wallet/flows' && !url.pathname.startsWith('/core-wallet/flows/')) continue;
    urls++;
    const flow = url.searchParams.get('flow'), scenario = url.searchParams.get('state');
    const pair = `${flow}:${scenario}`;
    referenced.add(pair);
    if (!flow || !scenario || !scenarios.has(pair)) errors.push(`${file.id}:${state.key} → flow=${flow}, state=${scenario}`);
  }
  return { errors, detail: `${urls} URLs; ${referenced.size} referenced scenarios; ${SCENARIOS.length} runtime scenarios / ${FLOWS.length} flows` };
});
console.table(results);
if (results.some(row => row.result === 'FAIL')) process.exitCode = 1;
