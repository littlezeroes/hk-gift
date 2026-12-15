# Task · DLS step 4 · Three reference components: Button, Header, FixedBottom

**Follow `docs/dls/ARCHITECTURE.md`**: §2 (tier rules), §4.1–4.4 (component folder, spec.json, usage.md, code conventions), §4.5 (code quality), §5 (rules), §8 (gates). ARCHITECTURE.md wins on conflict; report conflicts.
**Do not commit or push. UI must stay pixel-identical.** Only touch the files listed under "Scope".

## Scope
- DLS sources: `packages/design-system/components/ui/button.tsx` + `button.css`, `header.tsx` + `header.css`, `fixed-bottom.tsx`.
- Prototype adapters: `apps/core/components/ui/button.tsx`, `header.tsx`, `fixed-bottom.tsx`.
- New: `packages/design-system/components/{base/button,composite/header,composite/fixed-bottom}/` with `spec.json` + `usage.md`.
- `packages/design-system/scripts/ontology.mjs` (aggregate specs), `docs/dls/tasks/step-4-report.md`.

DS-LOCK note: this step changes **how** the originals get their values (tokens instead of literals/legacy vars). It must not add variants, props or behaviour.

## 1. Tokens only (G1, R-no-hardcode, R-tier-dependency)
Every spacing, colour, type, radius, size and shadow value in the scoped files uses a **tier-2 `--vp-*` token** (`--vp-space-screen-inset`, `--vp-color-button-primary-background`, `--vp-radius-button-primary`, `--vp-type-title-xl-*`, `--vp-size-control-lg`…). Remove: hard-coded px/hex, `--component-*`, `--vsp-*`, `componentTokens.*` numbers in inline styles, Tailwind arbitrary values like `px-[22px]`. Allowed literals: `0`, `auto`, `none`, `100%`, `transparent`, `currentColor`.
If a needed tier-2 token does not exist, add it to the right `packages/tokens/source/*.tokens.json` (with `$description`, referencing tier 1) and republish — list each addition in the report.

## 2. Folder + spec (§4.1, §4.2)
Keep the existing source files where they are (imports across the app must not change). Create the folders above containing `spec.json` (validates against `schema/component.schema.json`) and `usage.md` (§4.3 template). `spec.json` must list: purpose, anatomy/slots (composites), props, states, `tokens` (property → tier-2 token), `spacing` (relation, hierarchy level, token), `hierarchy` constraints, rules, a11y. Values must match the code (Header: status bar 54, nav 56, back 44×44 at x 6, large title 28/40/600 left at x 22, title↔description 8; FixedBottom: inset 22, top 12, primary 48 full width, primary↔secondary 12, home indicator 139×5; Button: sizes 48/40/32, pill radius VP / 12 GSM, label 16/24/600).

## 3. data-slot (§4.4)
Root and each slot carry `data-slot` (`fixed-bottom`, `fixed-bottom-primary`, `header-row`, `header-large-title`, `button`, `button-label`…). Keep existing slot names that tests/pages rely on.

## 4. Ontology
`npm run ds:ontology` reads every `components/**/spec.json` + `rules/` + `decisions.json` and writes `generated/ontology.json` (components, tokens used, rules, decisions as nodes/edges). Deterministic, `--check`.

## 5. Report
Per component: before/after list of every value source (literal/legacy → token), tokens added, spec summary, conflicts.

## Acceptance (Claude)
- `npm run ds:check` + all tests pass; publish/ontology deterministic.
- Scan: no literal px/hex, `--component-*`, `--vsp-*` left in scoped files (allowed literals only).
- `/component-standards` all "Khớp"; Inspector on Header/FixedBottom/Button reports every property as **Token**.
- UI pixel-identical (onboarding A-*, /component-standards).
