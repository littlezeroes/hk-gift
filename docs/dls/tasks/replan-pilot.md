# Task · Re-plan pilot: Button, Text Field, Tab (ARCHITECTURE §3.3, §4, §9)

Read `docs/dls/ARCHITECTURE.md` (§3.3 tokens, §4 components, §9 gates) first; it overrides earlier sections. **Do not commit or push. UI must not change by one pixel.**
Do the three components **one at a time**; after each, run every gate below; if a gate fails and you cannot fix it inside that component, revert that component and report.

## Step 0 · Exception layer (once)
- `packages/tokens/source/exceptions.tokens.json`: W3C tokens grouped by component id, each references a Primitive and has `$description` (why no semantic role fits).
- `packages/tokens/scripts/publish-exceptions.mjs` → `generated/exceptions.css|ts`, variables `--vp-x-{component}-{name}`; wired into `publish-all.mjs` (+ `--check`), imported wherever the other generated CSS files are imported, with a test `exceptions.test.mjs` (references resolve, description present, name starts with an existing component id) added to `ds:check`.

## Per component (button → text-field → tab)
1. **Own CSS**: create `{id}/{id}.css` holding every rule the component needs, with plain class names `vp-{id}`, `vp-{id}-{slot}`, modifiers via `data-*` attributes. The `.tsx` imports only `./{id}.css` (no `../../ui/*.css`, no `createInputClassNames`, no Tailwind utility strings for visual values; layout utilities also move to the CSS). Remove the rules/classes that become unused from the batch file **only if no other component uses them** (grep first).
2. **Tokens**: every value = a Semantic token shared by ≥2 components, else an Exception token `--vp-x-{id}-*`. Do not create new semantic tokens. Tokens in batch namespaces (`*-inputs-*`, `*-surface-*`, `*-product-*`, `*-rest-*`) used by this component: if another migrated/unmigrated component also uses the same role keep it for now (list it in the report as "to rename"), else move it to this component's exceptions and delete the semantic one if nothing else references it.
3. **One implementation**: move everything `apps/core/components/ui/{id}.tsx` adds (variants, classes, state, props such as Tab `inset`/dark tone, Button extras) into the DLS component, declared in `spec.json` + `usage.md`. Then make the adapter a pure re-export (`export * from "@vsp/design-system/components/<tier>/{id}/{id}"`), nothing else. Also make `packages/design-system/components/ui/{id}.tsx` stay a pure re-export. (Deleting adapters and rewriting screen imports happens later.)
4. `spec.json`: props/states/tokens exactly match the code; list exception tokens under `tokens`.

## Gates (run all after each component)
```
npm run tokens:publish && npm run ds:ontology && npm run ds:check
node -e 'const s=require("./packages/design-system/generated/component-status.json");for(const n of ["button","text-field","tab"])console.log(n,s[n].pass+"/"+s[n].total,JSON.stringify(s[n].checks.filter(c=>!c.ok).map(c=>[c.id,c.detail])))'
node scripts/playbook-shots.mjs /tmp/pb-now ~/Documents/vsp-ui/dls-baselines/pb        # must print IDENTICAL
node scripts/core-payment-shots.mjs /tmp/cp-now ~/Documents/vsp-ui/dls-baselines/cp   # must print IDENTICAL
```
Do not edit the gate scripts, the baselines, the gallery/playbook page, or any screen under `app/`. Wait ~5 s after edits before shooting (dev server recompiles).

## Report · `docs/dls/tasks/replan-pilot-report.md`
Per component: files changed, what moved out of the adapter, exception tokens (name, value, why), semantic tokens used, batch tokens left "to rename", gate outputs (paste). Problems and anything not done.
