import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { engineRoot, prototypeRoot, readJson, registryPath, writeJson } from './common.mjs';

const names = {
  'draft-deposit': 'funding', 'draft-transfer': 'transfer', 'draft-scanqr': 'scan-qr',
  'draft-history': 'history', 'draft-vas': 'vas', 'draft-utilities': 'utilities',
  'draft-shared': 'shared', 'draft-cl': 'cash-loan', 'draft-earn': 'earn',
  'draft-bh': 'insurance', 'draft-bh-shared': 'insurance-shared',
  transfer: 'legacy-transfer', deposit: 'legacy-deposit',
};
const root = engineRoot();
// Evaluate only the requested source initializer, never the browser application.
function sourceValue(file, name) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  let initializer;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === name) initializer = node.initializer;
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (!initializer) throw Error(`Missing ${name} in ${file}`);
  return vm.runInNewContext(`(${initializer.getText(source)})`, {}, { timeout: 1000 });
}
const published = sourceValue(path.join(root, 'public/cloud-scope.js'), 'CLOUD_CATALOGS');
const inProgress = sourceValue(path.join(root, 'public/app.js'), 'IN_PROGRESS_ROOTS');
const screenId = sourceValue(path.join(root, 'public/catalog.js'), 'catalogScreenId');
const directory = path.join(root, 'public/catalog');
const index = readJson(path.join(directory, 'index.json'));
const unknown = Object.keys(index).filter(key => !['folders', 'componentStates', 'files'].includes(key));
if (unknown.length) throw Error(`Unrepresented index fields: ${unknown.join(', ')}`);
const items = index.files.map(id => {
  const file = readJson(path.join(directory, `${id}.json`));
  if (!names[id] || file.id !== id) throw Error(`Unmapped catalog: ${id}`);
  const { title, screens, flows, diagrams, ...engine } = file;
  if (!Array.isArray(screens) || !Array.isArray(flows)) throw Error(`Missing catalog arrays: ${id}`);
  return {
    name: names[id],
    type: ['draft-shared', 'draft-bh-shared'].includes(id) ? 'registry:component' : 'registry:block',
    title, registryDependencies: [], files: [],
    meta: {
      status: inProgress.includes(screenId(file)) ? 'in-progress' : 'done-design',
      publish: published.includes(id),
      figma: file.figmaFile ? `https://www.figma.com/design/${file.figmaFile}${file.figmaNode ? `?node-id=${encodeURIComponent(file.figmaNode)}` : ''}` : '',
      engine,
      ...(!Object.hasOwn(file, 'diagrams') ? { engineMissingArrays: ['diagrams'] } : {}),
    },
    screens, flows, diagrams: diagrams ?? [],
  };
});
fs.mkdirSync(path.join(prototypeRoot, 'registry'), { recursive: true });
writeJson(registryPath, {
  $schema: '../scripts/registry/schema.json', name: 'vcl',
  engine: { folders: index.folders || {}, componentStates: index.componentStates || {} }, items,
});
console.log(`Migrated ${items.length} items → ${registryPath}`);
