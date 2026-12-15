# Task · Bring DLS components to the standard (design system only)

Read `docs/dls/ARCHITECTURE.md` §2, §3.3, §4.2–4.7, §9 first. Scope = the design system only (DS-20261124-03).
**Never edit anything under `app/` or `apps/`** (screens and adapters are a later phase), the gate scripts, the baselines, or `app/(core)/component-gallery`. **The rendered UI must not change.** No push.

## Per component (one at a time, in the order below)
1. **Contract first — `spec.json`** (§4.3, §4.4):
   - `anatomy`: every part with a meaningful slot name (`container`, `label`, `leading-icon`…), never generated names (`div-2`, `clearicon-10`).
   - `tokens`: one entry per painted property, key `{slot}.{property}` or `{slot}.{property}@{state}`; `{property}` only from the §4.4 vocabulary (`fill`, `stroke`, `stroke-width`, `radius`, `text`, `text-color`, `icon-color`, `icon-size`, `size`, `width`, `height`, `min-height`, `min-width`, `padding-inline`, `padding-block`, `gap`, `shadow`, `opacity`, `motion`); value = token name without `--vp-` (typography = one `type-…` entry; exception = `x-{id}-{name}`). `root` is the slot name of the root element.
   - `states`, `props` (each with a one-line `description`), `spacing` accurate.
2. **`{id}/{id}.css` mirrors the contract**: all the component's rules live here (move them out of `components/ui/*.css` batch files; delete from the batch file only rules nothing else uses — grep first). One block per slot in anatomy order, then states. Values only `var(--vp-…)`: Semantic tokens, or this component's own Exception tokens (`packages/tokens/source/exceptions.tokens.json` under its id, each referencing a Primitive with a `$description`; exceptions are for batch-namespace tokens `*-inputs-*`, `*-surface-*`, `*-product-*`, `*-rest-*` used only by this component, and literals with no role — existing role tokens such as `radius-button-primary` stay Semantic). No literals, no legacy variables, no Primitive tokens, no `--tw-*`. Tokens used in the CSS = tokens in `spec.tokens`.
3. **`{id}.tsx`**: imports only `./{id}.css` for styles; no style values; root `data-slot="{id}"`, slots `data-slot="{id}-{slot}"` matching anatomy; a one-line doc comment per prop. Keep class names, `data-slot` values and DOM structure that anything else queries: before renaming a `data-slot` or class, `grep -rn` it across `packages/`, `app/`, `apps/`; if something outside the component uses it, keep the old attribute/class as well (add the new one next to it) instead of editing that consumer.
4. `usage.md` up to date with any wording that changed.

## Gates after each component
```
npm run tokens:publish && npm run ds:ontology && npm run ds:check
node -e 'const s=require("./packages/design-system/generated/component-status.json");const c=s["ID"];console.log(c.pass+"/"+c.total,JSON.stringify(c.checks.filter(k=>!k.ok)))'      # must be 12/12
node -e 'const s=require("./packages/design-system/generated/component-status.json");console.log(["ID",...Object.keys(s).filter(n=>s[n].uses.includes("ID"))].join(","))'           # ID + components built from it
ONLY=<that list as playbook slugs> node scripts/playbook-shots.mjs /tmp/pb-now ~/Documents/vsp-ui/dls-baselines/pb    # fast loop, ~6 s
node scripts/playbook-shots.mjs /tmp/pb-full ~/Documents/vsp-ui/dls-baselines/pb                                        # once, before commit: must print IDENTICAL
```
Playbook slugs are the names in the playbook side menu, lowercased with dashes (e.g. `text-field`; `date-wheel` is shown as `calendar`); a component with no playbook page just skips the ONLY run. `FAILED` = invalid capture: wait 8 s and rerun. Wait ~5 s after edits before shooting (dev server on :3366 recompiles).

All pass → `git add -A && git commit -m "DS: {id} to standard (contract, own CSS)"`. A gate still failing after 3 honest attempts → `git checkout -- . && git clean -fd packages` , write the blocker in the report, go on.

## Order (retry round: only these four)
46 of 50 are done. Do only: **dialog, sheet, radio**. For this round you MAY edit `packages/tokens/scripts/*` and `packages/design-system/schema/*` as described below (still never `app/`, `apps/`, gate scripts, baselines).

1. **dialog, sheet** — blocker last round: "Existing two-layer shadow cannot become one contract token with the current publisher (spec property array: schema requires string; shadow primitive array: Invalid shadow color; composite CSS shadow primitive: Invalid value)."
   Fix the tool, not the contract: W3C shadow tokens allow `$value` to be an **array of shadow objects**. Extend `packages/tokens/scripts/publish-shadow.mjs` (and its lib/test) so a shadow token whose `$value` is an array publishes as a comma-separated `box-shadow` list (CSS) and an array (TS); add a test case to `shadow.test.mjs`. Then define ONE Semantic token for the existing two-layer shadow in `shadow.tokens.json` (e.g. `elevation.dialog`, each layer referencing existing primitives/colours, with `$description` and a `decisions.json` entry) and use it as `container.shadow` in both contracts. Rendered pixels must stay identical.
2. **radio** — blocker: "Targeted pixel gate changed 1 px at selected dot (422,102) on three attempts, including restored SVG dimension attributes."
   Keep the DOM and SVG markup byte-for-byte as it is now (same elements, attributes, order); only move the CSS rules verbatim into `radio/radio.css` in the same cascade layer and order (`selection.css` is shared with toggle/checkbox — check which `@layer` the rules sit in and keep it), then rewrite the contract. Change one thing at a time and run `ONLY=radio` after each step to find the step that moves the pixel. If the pixel still moves with markup and computed styles identical (compare `getComputedStyle` of the dot before/after), report the exact differing computed property instead of reverting silently.
3. **glass-bar — SKIP (owner decision 24/11: the glass effect is out of the token standard).** Do not migrate it; leave it exactly as it is.

## Report · `docs/dls/tasks/ds-standard-report.md` (update after every component)
Table: component · done / reverted · exception tokens added · batch tokens still shared ("to rename") · blocker.
