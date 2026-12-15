# DLS handoff — state on 2026-11-25 00:30

Repo `~/Documents/vsp-ui/prototype-dls`, branch **`dls-refactor`** (remote `origin`). Dev server: `npx next dev --webpack --port 3366` (playbook: http://localhost:3366/component-gallery). Owner: Huy (Vietnamese, wants short answers, verified facts, no shortcuts).

## 1. What the DS is now
- **Architecture**: `docs/dls/ARCHITECTURE.md` v0.3 — §2 layers, §3 tokens (§3.6 = generated final token list), §4 components (§4.1 generated component list; §4.3 `spec.json` contract; §4.4 platform-neutral property vocabulary; §4.5 Web/Flutter mapping), §5 rules, §6 decisions, §7 ontology, §9 gates, §15 open decisions. Generated blocks sit between `<!-- GENERATED:... -->` markers; never edit inside them.
- **Tokens**: `packages/tokens/source/*.tokens.json` (W3C) incl. `exceptions.tokens.json` (component-scoped, `--vp-x-{id}-{name}`). Publish: `npm run tokens:publish` → `packages/tokens/generated/`.
- **Components**: `packages/design-system/components/{base,composite}/{id}/` = `spec.json` (contract) · `{id}.css` (all styles, tokens only) · `{id}.tsx` (structure/behaviour) · `usage.md`. 45 DS components are listed in the playbook menu and in ARCHITECTURE §4.1. Batch CSS in `components/ui/*.css` is legacy being dissolved; `components/ui/*.tsx` are re-exports.
- **Rules**: `packages/design-system/rules/*.json` (shared, incl. `R-icon-set`), per-component `componentRules` inside each `spec.json` (Vietnamese, each with `source`). **Decisions**: `packages/design-system/decisions.json` (latest DS-20261125-01/02/03: icons Hugeicons, `đ` attached, glass outside tokens).
- **Ontology**: `packages/design-system/generated/ontology/{id}.json` (+ `ontology.json`). Built by `npm run ds:ontology`.
- **Playbook** `app/(core)/component-gallery/` (`page.tsx` cells, `playbook.tsx` token pages + per-component cards): status card (13 checks), contract card (spec.json for other platforms), ontology card (rules + relations). Data: `packages/design-system/generated/{component-status,playbook-tokens,playbook-contract,playbook-ontology}.json`, built by `packages/design-system/scripts/playbook-data.mjs` (part of `ds:ontology`, checked by `ds:check`).
- **Flutter handoff**: `docs/dls/handoff-flutter/` (README + `tokens.json` + `components/{id}.md|png`), built by `npm run ds:handoff`. Zip previously sent: `~/Desktop/vsp-dls-flutter-handoff.zip` — rebuild after any component change.

## 2. Gates (run after every component)
```
npm run tokens:publish && npm run ds:ontology && npm run ds:check            # 67 tests must pass
node -e 'const s=require("./packages/design-system/generated/component-status.json");const c=s["ID"];console.log(c.pass+"/"+c.total,JSON.stringify(c.checks.filter(k=>!k.ok)))'
ONLY=<page slugs> node scripts/playbook-shots.mjs /tmp/pb-now ~/Documents/vsp-ui/dls-baselines/pb   # fast, while working
node scripts/playbook-shots.mjs /tmp/pb-full ~/Documents/vsp-ui/dls-baselines/pb                     # full, before commit → IDENTICAL
git diff --stat <start>..HEAD -- app apps          # only app/(core)/component-gallery/* may appear
```
- `FAILED` from the pixel script = invalid capture (server recompiling): wait ~8 s and rerun. Not a pass.
- When a change is meant to alter a page (design fix), the playbook gate may list only that page; then look at the picture, compare with Figma/UI, and copy the new PNG over the baseline (`~/Documents/vsp-ui/dls-baselines/pb/{slug}.png`).
- `scripts/core-payment-shots.mjs` (screen pixels) belongs to the later screens phase; not used now.
- Do not run several agents on the same working tree; for parallel work use `git worktree` + separate dev server ports (`PORT=` env in the shot scripts). Keep load low (3 parallel lanes is the maximum this machine handled).

## 3. Current verification and source migration

Inform Message and PIN Input were checked in the design fixes run. Glass Bar shipped locally in `301ef814`. Toast Bar now renders seven playbook cases including the dark default, the three status glyphs and the optional action. Dimensions, light fills and icon offsets were checked in the browser. See [design fixes report](tasks/ds-fixes-design-report.md).

The owner expanded this task to the UI source, including screens and adapters. [Screen architecture](../ui/SCREEN-ARCHITECTURE.md) and the [Nạp tiền pilot](../ui/pilots/topup/screen.json) document component, token, brand and interaction mappings for Flutter. Bulk source mapping is in progress. Validate VinPay and GSM against the local baseline before reporting parity.

## 4. Backlog (owner-approved unless marked)
1. **Exceptions review** — 98 exception tokens on 26 components is too many. For each: a role shared by ≥2 components → Semantic token (+ decision); equal to an existing Semantic → use it; keep only truly unique ones. Also tighten the `contract` check in `playbook-data.mjs`: the part after `@` must be a state in `spec.states` (today `container.motion@easing` passes). Brief to write: `docs/dls/tasks/exceptions-review.md`.
2. **Contract for Flutter** (approved in principle, order to confirm with owner): split `variants` (parameter values, e.g. Button `size: 48|40|32` ↔ `@regular/@compact`) from `states` (interaction); add layout per part (direction, alignment) to the vocabulary; mark web-only props; then update all 45 `spec.json` and `ds:handoff`.
3. **Radio** — 10/13: moving its CSS changes the selected dot by 1 px (`docs/dls/tasks/ds-standard-report.md`). **Owner must decide** whether 1 px is acceptable.
4. **`₫` in screens** — 67 files / 177 places under `app/`, `apps/` still use `₫`; owner said "đ dính liền cho tất cả". Screens are out of DS scope: ask before editing (DS and playbook are already clean).
5. **Open decisions** (ARCHITECTURE §15): OTP cell radius 8 vs Figma 10; Figma "Foreground/Brand" mapped to `color-foreground-inverse-strong`; selected state brand green (Figma) vs Inverse black (product rule 19/11, code follows the rule).
6. Components removed from the DS: uploader, pagination, top-nav-bar (deleted, unused); sheet, service-grid and core-payment product components (qr-graphic, linked-*…) are hidden from the playbook (screens still use some).
7. Another agent session has also committed to `dls-refactor` (240 component rules, per-component ontology files, decisions DS-20261124-04/05). When merging, keep both sides; regenerate generated files instead of hand-merging them.

## 5. Owner preferences (from the conversation)
- Report in Vietnamese; say plainly what is done, what was checked, what was not. Never claim "done" before checking pictures and gates.
- Do not take shortcuts that bend the architecture (e.g. minting tokens to rename literals, patching screens, copying screen className hacks).
- When Figma and the shipped UI disagree: look follows the shipped core payment UI; token naming follows Figma.
- Open the playbook page in Chrome when asking the owner to check (`open -a "Google Chrome" http://localhost:3366/component-gallery#<slug>`). If Chrome does not open a window, use `open -n -a "Google Chrome"`.
- UX questions → search ux.stackexchange.com and cite the answers.
