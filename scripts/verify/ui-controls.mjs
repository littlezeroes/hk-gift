import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import ts from "typescript";

// Count authored React element sites once, including literal createElement calls.
// A site in a map is one site, regardless of how many rows it renders.
const args = process.argv.slice(2);
const sourceRoot = path.resolve(args.find(arg => arg.startsWith("--root="))?.slice(7) ?? ".");
const topCount = Number(args.find(arg => arg.startsWith("--top="))?.slice(6) ?? 12);
const groups = ["product:core", "product:vinpay", "product:vinclub", "product:shared registry", "adapters", "tools/review", "competitor/reference", "archived", "canonical DLS"];
const controlKeys = ["button", "input", "select", "textarea"];
const allKeys = [...controlKeys, "hiddenInput", "link", "customAction"];
const fields = () => Object.fromEntries(allKeys.map(key => [key, 0]));
const rawCount = counts => controlKeys.reduce((n, key) => n + counts[key], 0);
const totals = Object.fromEntries(groups.map(group => [group, { files: 0, filesWithControls: 0, ...fields() }]));
const records = [];
const actionRoles = new Set(["button", "checkbox", "combobox", "link", "menuitem", "menuitemcheckbox", "menuitemradio", "option", "radio", "slider", "spinbutton", "switch", "tab", "textbox", "treeitem"]);

function classify(file) {
  if (/(?:^|\/)(?:_pre-dls-backup|_sentence-backup|__archive__|_archive)\//.test(file)) return "archived";
  if (/^packages\/design-system\/components\/(?:base|composite)\//.test(file)) return "canonical DLS";
  if (/^packages\/design-system\/(?:reference|reference-dependencies)\//.test(file)) return "competitor/reference";
  if (/^apps\/(?:core|vinpay|vinclub)\/(?:components\/ui|dls\/react)\//.test(file) ||
      /^packages\/design-system\/(?:src\/react-dom|components\/ui)\//.test(file)) return "adapters";
  if (file.startsWith("app/(vinpay)/ui-templates/sumeria/vsp/")) return "product:vinpay";
  if (/^app\/\(vinpay\)\/(?:cashapp-transfer|revolut-patterns|revolut-transfer|vinclub\/reference-clones|ui-templates\/(?:cashapp|family|phantom|revolut|sumeria))\//.test(file)) return "competitor/reference";
  if (file.startsWith("docs/") || file.startsWith("packages/design-system/") ||
      /(?:^|\/)(?:\(tools\)|_template-browser|component-gallery|component-spacing|component-standards|directions-review|flow-preview|spacing-system|visual-system)\//.test(file) ||
      /^app\/\(core\)\/(?:tokens|\(vsp\)\/core-wallet\/reference)\//.test(file) ||
      /^app\/\(vinpay\)\/(?:ui-templates|vinclub\/dls)\//.test(file)) return "tools/review";
  if (file.startsWith("registry/")) return "product:shared registry";
  const product = file.match(/^(?:app\/\((core|vinpay|vinclub)\)|apps\/(core|vinpay|vinclub))\//);
  return product ? "product:" + (product[1] ?? product[2]) : "tools/review";
}

function staticValue(node) {
  if (node && ts.isJsxExpression(node)) return staticValue(node.expression);
  return node && ts.isStringLiteralLike(node) ? node.text : undefined;
}

function inspect(tag, props, counts) {
  if (!tag || !/^[a-z][\w-]*$/.test(tag)) return;
  if (tag === "input" && props.get("type") === "hidden") counts.hiddenInput++;
  else if (controlKeys.includes(tag)) counts[tag]++;
  else if (tag === "a" && props.has("href")) counts.link++;
  else if (["onClick", "onKeyDown", "onKeyUp", "onPointerDown", "onPointerUp"].some(key => props.has(key)) || actionRoles.has(props.get("role"))) counts.customAction++;
}

function countFile(file, text) {
  const result = fields();
  if (!text.includes("<") && !text.includes("createElement")) return result;
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  function visit(node) {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const props = new Map(node.attributes.properties.filter(ts.isJsxAttribute).map(p => [p.name.getText(source), staticValue(p.initializer)]));
      inspect(node.tagName.getText(source), props, result);
    } else if (ts.isCallExpression(node) &&
      (node.expression.getText(source) === "React.createElement" || node.expression.getText(source) === "createElement") &&
      node.arguments.length && ts.isStringLiteralLike(node.arguments[0])) {
      const attrs = node.arguments[1];
      const props = new Map(attrs && ts.isObjectLiteralExpression(attrs) ? attrs.properties.filter(ts.isPropertyAssignment).map(p => [p.name.text ?? p.name.getText(source), staticValue(p.initializer)]) : []);
      inspect(node.arguments[0].text, props, result);
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return result;
}

const files = execFileSync("git", ["ls-files", "-co", "--exclude-standard", "-z", "--", "app", "apps", "registry", "packages/design-system", "docs"], { cwd: sourceRoot, encoding: "utf8", maxBuffer: 32 * 1024 * 1024 })
  .split("\0").filter(file => /\.(?:tsx?|jsx?)$/.test(file) && !file.endsWith(".d.ts") && !file.includes("/generated/"));
for (const file of new Set(files)) {
  const fullPath = path.join(sourceRoot, file);
  if (!fs.existsSync(fullPath)) continue;
  const group = classify(file);
  const counts = countFile(file, fs.readFileSync(fullPath, "utf8"));
  const totalsForGroup = totals[group];
  totalsForGroup.files++;
  if (!allKeys.some(key => counts[key])) continue;
  totalsForGroup.filesWithControls++;
  for (const key of allKeys) totalsForGroup[key] += counts[key];
  records.push({ group, file, native: rawCount(counts), ...counts });
}
const rows = Object.entries(totals).map(([group, entry]) => ({ group, ...entry, native: rawCount(entry) }));
const sorted = records.sort((a, b) => b.native - a.native || b.customAction - a.customAction || a.file.localeCompare(b.file));
if (args.includes("--json")) {
  console.log(JSON.stringify({ groups: rows, files: sorted }, null, 2));
} else {
  console.table(rows);
  console.log("Native = button + non-hidden input + select + textarea. Link and customAction are separate. Counts are source sites across app, apps, registry, packages/design-system and docs. Generated code and declarations are excluded.");
  console.table(sorted.filter(row => row.group.startsWith("product:")).slice(0, topCount).map(({ group, file, native, customAction }) => ({ group, file, native, customAction })));
}
