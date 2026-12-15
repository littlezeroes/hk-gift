# Task · DLS step 3d · Radius, Size, Shadow, Layout

**Follow `docs/dls/ARCHITECTURE.md` exactly** (§2, §3.1–3.4, §7, §8). Values are fixed in §3.2 table rows Radius / Size / Shadow / Layout and decision `DS-20261123-09`. ARCHITECTURE.md wins on conflict; report conflicts.
Reference implementation: spacing (`source/spacing.tokens.json`, `scripts/publish.mjs`) and colour (`publish-color.mjs`).
**Do not commit or push. Do not edit components or screens.** UI must stay pixel-identical.

## Sources (one per group, W3C)
- `packages/tokens/source/radius.tokens.json`: tier 1 `radius.{px}` + `radius.full` (10000); tier 2 roles reference tier 1; button radii have modes `vp`, `gsm`.
- `packages/tokens/source/size.tokens.json`: tier 1 `size.{px}`; tier 2 roles.
- `packages/tokens/source/shadow.tokens.json`: W3C `$type: "shadow"`; values exactly from Figma effect styles (in `docs/dls/figma/global-themes.json` is NOT included — use these): Border y1 blur0 #0000004d; Subtle y1 blur4 #0000001a; Card y2 blur10 #00000033; Sheet y0 blur40 #00000026; Glass = Sheet shadow + backdrop blur 10 (`$extensions.vp.backdropBlur`). Colours reference colour palette tokens where an exact palette value exists, else add to palette per §3.2 rule 7.
- `packages/tokens/source/layout.tokens.json`: tier 2 only; `clearance-tabbar` is a computed reference (`tab-bar + home-indicator + {space.24}`), published as `calc()`.

## Publish
`scripts/publish-radius.mjs`, `publish-size.mjs`, `publish-shadow.mjs`, `publish-layout.mjs` (picked up by `publish-all.mjs`) → `generated/radius.css|ts`, `size.css|ts`, `shadow.css|ts`, `layout.css|ts`, prefix `--vp-`. Import the four CSS files in the three layouts after `typography.css` (only these import lines may change in layouts).
Legacy aliases (§3.4): existing radius/size/metrics variables that hold identical values (e.g. `--vsp-metrics-buttonPrimaryRadius`, `--radius-14`, `--component-*-h-*`) alias to the new tokens; list unmatched.

## Tests
`scripts/{radius,size,shadow,layout}.test.mjs`: tier-2 references resolve; descriptions present; no raw numbers in tier 2 (except layout calc of references); deterministic publish.

## Report · `docs/dls/tasks/step-3d-report.md`
Token lists, aliases, unmatched legacy names, conflicts.

## Acceptance (Claude): §8 gates G5 + tests + pixel-identical UI.
