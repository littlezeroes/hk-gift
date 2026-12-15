/* Reads component specs, rules, decisions and W3C sources; writes generated/ontology.json
 * and one file per component in generated/ontology/{id}.json.
 * Implements ARCHITECTURE §4.3, §5, §7 and gate 1; --check never writes. */
import { existsSync } from "node:fs";
import { readFile, readdir, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { collect, readSource } from "../../tokens/scripts/lib/source.mjs";
import {
  writeGenerated,
  header,
} from "../../tokens/scripts/lib/write-generated.mjs";

const require = createRequire(import.meta.url);
const Ajv = require("ajv");
const directory = new URL("../", import.meta.url);
const repository = new URL("../../", directory);
const readJson = async (path) =>
  JSON.parse(await readFile(new URL(path, directory), "utf8"));

async function findSpecs(directoryUrl) {
  const paths = [];
  const entries = await readdir(directoryUrl, { withFileTypes: true });
  for (const entry of entries.sort((left, right) =>
    left.name.localeCompare(right.name, "en")
  )) {
    const path = new URL(entry.name, directoryUrl);
    if (entry.isDirectory())
      paths.push(...(await findSpecs(new URL(`${entry.name}/`, directoryUrl))));
    else if (entry.name === "spec.json") paths.push(path);
  }
  return paths;
}

async function readTokens() {
  const sourceDirectory = new URL("../../tokens/source/", import.meta.url);
  const sources = (await readdir(sourceDirectory))
    .filter((name) => name.endsWith(".tokens.json"))
    .sort();
  const tokens = new Map();
  for (const source of sources) {
    for (const [path, token] of collect(
      await readSource(source.replace(".tokens.json", ""))
    )) {
      tokens.set(path.replaceAll(".", "-"), token);
      // Typography publishes each property of its semantic bundle as a CSS custom property.
      if (token.$type === "typography") {
        const suffixes = {
          fontFamily: "family",
          fontSize: "size",
          fontWeight: "weight",
          lineHeight: "line-height",
          letterSpacing: "letter-spacing",
        };
        for (const [property, suffix] of Object.entries(suffixes)) {
          tokens.set(`${path.replaceAll(".", "-")}-${suffix}`, {
            $description: token.$description,
            $value: token.$value[property],
          });
        }
      }
    }
  }
  return tokens;
}

/* Edge name for a component rule that names another component, by rule type (ARCHITECTURE §5.2). */
const RELATED_EDGE = {
  "thay-bang": "use-instead",
  "phan-biet": "confused-with",
  ghep: "composition",
};

/* A component rule is a fact about one component, so it must say where the fact comes from (DS-20261124-03). */
function validateComponentRules(component, decisionIds) {
  const codes = new Set();
  for (const item of component.componentRules ?? []) {
    const fail = (message) => {
      throw new Error(
        `${component.id}: component rule ${item.code}: ${message}`
      );
    };
    if (!item.code.startsWith(`${component.id}.`))
      fail(`code must start with "${component.id}."`);
    if (codes.has(item.code)) fail("duplicate code");
    codes.add(item.code);
    const { type, ref, date } = item.source;
    if (type === "decision" && !decisionIds.has(ref))
      fail(`unknown decision ${ref}`);
    if (type === "owner" && !date) fail("an owner statement needs its date");
    if (
      ["owner", "doc", "screen"].includes(type) &&
      !existsSync(new URL(ref, repository))
    ) {
      fail(`source file not found: ${ref}`);
    }
    if (type === "figma" && !/^[A-Za-z0-9]+:\d+:\d+$/.test(ref))
      fail("figma ref must be {fileKey}:{node}");
  }
}

function validateReferences(component, tokens, rules, decisions) {
  const names = [
    ...Object.values(component.tokens),
    ...component.spacing.map((item) => item.token),
  ];
  for (const name of names) {
    if (!tokens.get(name)?.$description)
      throw new Error(`${component.id}: not a semantic token: ${name}`);
  }
  for (const code of component.rules) {
    if (!rules.some((rule) => rule.code === code))
      throw new Error(`${component.id}: missing rule ${code}`);
  }
  for (const id of component.decisions) {
    if (!decisions.some((decision) => decision.id === id))
      throw new Error(`${component.id}: missing decision ${id}`);
  }
  const resolveDimension = (name, mode) => {
    const token = tokens.get(name);
    const value = token?.$extensions?.vp?.modes?.[mode] ?? token?.$value;
    if (typeof value === "string" && /^\{[^{}]+\}$/.test(value)) {
      return resolveDimension(value.slice(1, -1).replaceAll(".", "-"), mode);
    }
    if (value?.unit === "px") return value.value;
    throw new Error(`Not a dimension: ${name}/${mode}`);
  };
  const relations = new Set(component.spacing.map((item) => item.relation));
  for (const [inner, , outer] of component.hierarchy ?? []) {
    if (!relations.has(inner) || !relations.has(outer))
      throw new Error(`${component.id}: unknown spacing relation`);
    const innerToken = component.spacing.find(
      (item) => item.relation === inner
    ).token;
    const outerToken = component.spacing.find(
      (item) => item.relation === outer
    ).token;
    for (const mode of ["vp-light", "vp-dark", "gsm"]) {
      if (
        resolveDimension(innerToken, mode) > resolveDimension(outerToken, mode)
      ) {
        throw new Error(
          `${component.id}: spacing hierarchy fails: ${inner} <= ${outer}/${mode}`
        );
      }
    }
  }
}

async function buildOntology() {
  const schema = await readJson("schema/component.schema.json");
  const validate = new Ajv({ allErrors: true }).compile(schema);
  const tokens = await readTokens();
  const ruleNames = (await readdir(new URL("rules/", directory)))
    .filter((name) => name.endsWith(".json"))
    .sort();
  const rules = await Promise.all(
    ruleNames.map((name) => readJson(`rules/${name}`))
  );
  const decisions = await readJson("decisions.json");
  const componentDecisions = (await readJson("component-decisions.json"))
    .decisions;
  const decisionIds = new Set(
    [...decisions, ...componentDecisions].map((decision) => decision.id)
  );
  const components = [];
  for (const path of await findSpecs(new URL("components/", directory))) {
    const component = JSON.parse(await readFile(path, "utf8"));
    if (!validate(component))
      throw new Error(`${path.pathname}: ${JSON.stringify(validate.errors)}`);
    if (components.some((item) => item.id === component.id))
      throw new Error(`Duplicate component ${component.id}`);
    validateReferences(component, tokens, rules, decisions);
    validateComponentRules(component, decisionIds);
    components.push(component);
  }
  components.sort((left, right) => left.id.localeCompare(right.id, "en"));
  const componentIds = new Set(components.map((component) => component.id));
  for (const component of components) {
    for (const rule of component.componentRules ?? []) {
      for (const id of rule.related ?? []) {
        if (!componentIds.has(id) || id === component.id)
          throw new Error(
            `${component.id}: component rule ${rule.code}: unknown related component ${id}`
          );
      }
    }
  }
  const used = [
    ...new Set(
      components.flatMap((component) => [
        ...Object.values(component.tokens),
        ...component.spacing.map((item) => item.token),
      ])
    ),
  ].sort();
  const nodes = [
    ...components.map((component) => ({
      ...component,
      componentId: component.id,
      id: `component:${component.id}`,
      kind: "component",
    })),
    ...used.map((name) => ({
      id: `token:${name}`,
      kind: "token",
      name,
      ...tokens.get(name),
    })),
    ...rules.map((rule) => ({
      id: `rule:${rule.code}`,
      kind: "rule",
      scope: "shared",
      ...rule,
    })),
    ...components.flatMap((component) =>
      (component.componentRules ?? []).map((rule) => ({
        id: `rule:${rule.code}`,
        kind: "rule",
        scope: `component:${component.id}`,
        ...rule,
      }))
    ),
    // The source has a repeated decision ID; preserve both records using their distinct scopes.
    ...decisions.map((decision) => ({
      ...decision,
      id: `decision:${decision.id}:${decision.scope}`,
      decisionId: decision.id,
      kind: "decision",
    })),
  ];
  const edges = [];
  for (const component of components) {
    const from = `component:${component.id}`;
    for (const name of new Set([
      ...Object.values(component.tokens),
      ...component.spacing.map((item) => item.token),
    ])) {
      edges.push({ from, relation: "uses", to: `token:${name}` });
    }
    for (const code of component.rules)
      edges.push({ from, relation: "obeys", to: `rule:${code}` });
    for (const rule of component.componentRules ?? []) {
      edges.push({ from, relation: "obeys", to: `rule:${rule.code}` });
      /* Component ↔ component relations come from rule type (ARCHITECTURE §5.2, §7). */
      for (const id of rule.related ?? []) {
        edges.push({
          from,
          relation: RELATED_EDGE[rule.type] ?? "related-to",
          to: `component:${id}`,
          via: `rule:${rule.code}`,
        });
      }
      if (
        rule.source.type === "decision" &&
        decisions.some((decision) => decision.id === rule.source.ref)
      ) {
        for (const decision of decisions.filter(
          (item) => item.id === rule.source.ref
        )) {
          edges.push({
            from: `rule:${rule.code}`,
            relation: "decided-by",
            to: `decision:${decision.id}:${decision.scope}`,
          });
        }
      }
    }
    for (const id of component.decisions) {
      for (const decision of decisions.filter((item) => item.id === id)) {
        edges.push({
          from,
          relation: "decided-by",
          to: `decision:${id}:${decision.scope}`,
        });
      }
    }
  }
  const compare = (left, right) =>
    JSON.stringify(left).localeCompare(JSON.stringify(right), "en");
  nodes.sort((left, right) => left.id.localeCompare(right.id, "en"));
  edges.sort(compare);
  return { components, tokens: used, rules, decisions, nodes, edges };
}

/* One readable file per component (ARCHITECTURE §7): its rules grouped by type,
 * its relations to other components in both directions, tokens and decisions. */
const RULE_TYPES = [
  "khi-dung",
  "thay-bang",
  "phan-biet",
  "ghep",
  "trang-thai",
  "truy-cap",
  "noi-dung",
];
function componentFiles({ components, rules, decisions, edges }) {
  const files = {};
  for (const component of components) {
    const node = `component:${component.id}`;
    const byType = {};
    for (const rule of component.componentRules ?? []) {
      const type = rule.type ?? "khac";
      (byType[type] ??= []).push({
        code: rule.code,
        rule: rule.rule,
        ...(rule.related ? { related: rule.related } : {}),
        ...(rule.strength ? { strength: rule.strength } : {}),
        source: rule.source,
      });
    }
    const order = [...RULE_TYPES, "khac"].filter((type) => byType[type]);
    const relation = (edge, side) => ({
      relation: edge.relation,
      [side]: edge[side].slice("component:".length),
      rule: edge.via.slice("rule:".length),
    });
    const file = {
      id: component.id,
      name: component.name,
      tier: component.tier,
      purpose: component.purpose,
      componentRules: Object.fromEntries(
        order.map((type) => [type, byType[type]])
      ),
      sharedRules: component.rules.map((code) => ({
        code,
        description: rules.find((rule) => rule.code === code)?.description,
      })),
      relations: {
        out: edges
          .filter((edge) => edge.from === node && edge.via)
          .map((edge) => relation(edge, "to")),
        in: edges
          .filter((edge) => edge.to === node && edge.via)
          .map((edge) => relation(edge, "from")),
      },
      tokens: [
        ...new Set([
          ...Object.values(component.tokens),
          ...component.spacing.map((item) => item.token),
        ]),
      ].sort(),
      decisions: component.decisions.map((id) => ({
        id,
        decision: decisions.find((item) => item.id === id)?.decision,
      })),
    };
    files[`${component.id}.json`] =
      header + JSON.stringify(file, null, 2) + "\n";
  }
  return files;
}

const check = process.argv.includes("--check");
const ontology = await buildOntology();
await writeGenerated(
  new URL("generated/ontology.json", directory),
  header + JSON.stringify(ontology, null, 2) + "\n",
  check
);
const perComponent = componentFiles(ontology);
const perComponentDirectory = new URL("generated/ontology/", directory);
for (const [name, content] of Object.entries(perComponent)) {
  await writeGenerated(new URL(name, perComponentDirectory), content, check);
}
const stale = (await readdir(perComponentDirectory)).filter(
  (name) => !perComponent[name]
);
if (stale.length) {
  if (check)
    throw new Error(`Stale generated ontology files: ${stale.join(", ")}`);
  for (const name of stale) await rm(new URL(name, perComponentDirectory));
}
console.log(
  `${process.argv.includes("--check") ? "Checked" : "Published"} ${
    ontology.components.length
  } component specs (${Object.keys(perComponent).length} per-component files).`
);
