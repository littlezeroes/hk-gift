# Step 3e · Palette steps report

Date: 2026-11-23. Read `ARCHITECTURE.md` in full; implementation follows §3.2 rules 7–8,
§4.5 and decision DS-20261123-10. No commit or push. Components, screens and
`packages/tokens/src/` remain unchanged.

## Result

- All 272 palette paths pass the task's exact regular expression.
- All 47 step-3c additions are accounted for below; 46 are renamed and `gold.400` is retained.
- Six bank colors use owner names. No unknown bank/partner owners were found among the additions.
- 44 original Figma paths also required normalization to meet the architecture's grid/purpose rules.
  All 221 original primitive values and duplicate swatches survive through `paletteMapping`.
- Updated all current source references, palette audit paths, semantic modes and legacy alias targets.
  Historical step-3c reports remain historical. Republished color CSS/TS, color aliases and Variables HTML.
- Shared source traversal/reference resolution and generated-file writing live in `scripts/lib/`.
  Color publishing rejects invalid palette paths; Variables HTML now supports `--check`.

## Conflicts and precedence

1. The task says “Keep existing Figma steps untouched”, but architecture §3.2 rule 8 and the required
   regex reject `grey.00`, `dark-matter.00`, `dark-matter.801` and 40 original GSM paths.
   Architecture wins: normalize these 44 names; preserve every value and original Figma name in metadata.
2. Architecture's older table and rule 6 mention `gsm-cyan.70`; its later rule 8 and DS-20261123-10
   require grid steps. Apply the grid rule: GSM brand becomes `gsm-cyan.500`, with the same `#2dccd3`.
   `gold.400` is already on-grid and explicitly specified as VP brand in rule 6, so it remains fixed.
3. Rule 7 gives transparent/overlay primitives purpose names. Apply it to dark-matter transparency/opacity
   and the shipped contextual overlay/evaluated-overlay additions rather than assigning fake numeric steps.
   Grey had 26 opaque swatches for only 25 grid slots before extracting the two overlay primitives.
4. Architecture §10 calls for a commit; the user's explicit instruction prohibits committing/pushing.
   Work stays uncommitted on the existing `dls-refactor` branch.

## Assignment method

For ordinary families, measure HSL lightness `L = (max(R,G,B) + min(R,G,B)) / 2`.
Interpolate a target step between the family's fixed Figma lightness/step anchors, with white/0 and
black/1000 endpoints. Preserve valid Figma grid steps and the explicit `gold.400` brand anchor.
For the original GSM 10–100 scales, use target `1000 × (1 − L)` to translate into the standard grid;
retain existing on-grid Figma steps. Within each family, repeatedly assign the globally closest
(color target, free step) pair. Resolve equal distances by old path, then lower step. The closer
color therefore wins a contested slot; remaining colors compete for the next available slot.
Crowded Grey can force a distant step (e.g. `grey.961` → `grey.550`); no values are changed to fit names.

## Bank ownership evidence

Owner names come from `packages/tokens/tokens/overrides.json` keys and the corresponding shipped
bank-card semantic uses; no owner was guessed from the hex alone.

| Owner | Value | Override key | Source line |
|---|---|---|---|
| Techcombank | #ed1c24 | bankCardAccentTechcombank | 1244 |
| Vietcombank | #00854a | bankCardAccentVietcombank | 1260 |
| BIDV | #d4a42b | bankCardAccentBidv | 1276 |
| Vietinbank | #006bad | bankCardAccentVietinbank | 1292 |
| MB | #e21f3d | bankCardAccentMb | 1308 |
| LPBank | #f7941d | bankCardAccentLpbank | 1324 |

## Step-3c additions: old → new

| Old path | New path | Unchanged value |
|---|---|---|
| `palette.blue.322` | `palette.bank.vietinbank` | `#006bad` |
| `palette.blue.59` | `palette.blue.350` | `#93b4f0` |
| `palette.blue.694` | `palette.blue.850` | `#0f4a4e` |
| `palette.blue.890` | `palette.blue.975` | `#041a1c` |
| `palette.blue.910` | `palette.blue.925` | `#1e3a8a` |
| `palette.blue.929` | `palette.blue.1000` | `#021012` |
| `palette.gold.169` | `palette.bank.bidv` | `#d4a42b` |
| `palette.gold.212` | `palette.gold.500` | `#c9a45c` |
| `palette.gold.213` | `palette.gold.550` | `#c99636` |
| `palette.gold.31` | `palette.bank.lpbank` | `#f7941d` |
| `palette.gold.400` | `palette.gold.400` | `#edbb62` |
| `palette.gold.639` | `palette.gold.800` | `#5c4419` |
| `palette.gold.671` | `palette.gold.750` | `#54452a` |
| `palette.gold.827` | `palette.gold.850` | `#2c2418` |
| `palette.gold.922` | `palette.gold.925` | `#14100a` |
| `palette.gold.937` | `palette.gold.950` | `#100f0c` |
| `palette.gold.950` | `palette.gold.900` | `#2b2118` |
| `palette.gold.957` | `palette.gold.1000` | `#0b0906` |
| `palette.gold.969` | `palette.gold.975` | `#080807` |
| `palette.green.114` | `palette.green.250` | `#9fe2d8` |
| `palette.green.153` | `palette.green.350` | `#b3d8a9` |
| `palette.green.27` | `palette.green.25` | `#f1f8ea` |
| `palette.green.39` | `palette.green.75` | `#d3f5f0` |
| `palette.green.478` | `palette.bank.vietcombank` | `#00854a` |
| `palette.green.792` | `palette.green.750` | `#253525` |
| `palette.green.810` | `palette.green.650` | `#296b4d` |
| `palette.green.98` | `palette.green.150` | `#a6e6de` |
| `palette.grey.1001` | `palette.overlay-black` | `#000000` |
| `palette.grey.231` | `palette.grey.350` | `#c4c4c4` |
| `palette.grey.76` | `palette.grey.250` | `#ececec` |
| `palette.grey.820` | `palette.grey.650` | `#2e2e2e` |
| `palette.grey.882` | `palette.overlay-contextual-evaluated` | `#1e1e1e` |
| `palette.grey.890` | `palette.grey.925` | `#1c1c1c` |
| `palette.grey.941` | `palette.grey.975` | `#0f0f0f` |
| `palette.grey.961` | `palette.grey.550` | `#0a0a0a` |
| `palette.red.0` | `palette.red.25` | `#fff2ec` |
| `palette.red.114` | `palette.bank.mb` | `#e21f3d` |
| `palette.red.43` | `palette.red.250` | `#f4b4a4` |
| `palette.red.71` | `palette.bank.techcombank` | `#ed1c24` |
| `palette.red.714` | `palette.red.750` | `#49251f` |
| `palette.red.810` | `palette.red.650` | `#9b231b` |
| `palette.yellow.0` | `palette.yellow.75` | `#fff4dd` |
| `palette.yellow.106` | `palette.yellow.250` | `#e4cf9a` |
| `palette.yellow.16` | `palette.yellow.350` | `#fbbf24` |
| `palette.yellow.39` | `palette.yellow.450` | `#f59e0b` |
| `palette.yellow.533` | `palette.yellow.850` | `#77520e` |
| `palette.yellow.749` | `palette.yellow.925` | `#40311d` |

## Original Figma paths normalized under architecture precedence

| Old path | New path | Unchanged value |
|---|---|---|
| `palette.dark-matter.0` | `palette.dark-matter-transparent` | `#ffffff00` |
| `palette.dark-matter.00` | `palette.dark-matter.0` | `#ffffff` |
| `palette.dark-matter.801` | `palette.overlay-dark-matter-60` | `#1c302999` |
| `palette.grey.00` | `palette.grey.0` | `#ffffff` |
| `palette.gsm-cyan.10` | `palette.gsm-cyan.25` | `#edfafb` |
| `palette.gsm-cyan.20` | `palette.gsm-cyan.100` | `#ccf2f4` |
| `palette.gsm-cyan.30` | `palette.gsm-cyan.200` | `#afebee` |
| `palette.gsm-cyan.40` | `palette.gsm-cyan.250` | `#8de2e7` |
| `palette.gsm-cyan.60` | `palette.gsm-cyan.400` | `#4ed2d9` |
| `palette.gsm-cyan.70` | `palette.gsm-cyan.500` | `#2dccd3` |
| `palette.gsm-cyan.80` | `palette.gsm-cyan.650` | `#1d858b` |
| `palette.gsm-cyan.90` | `palette.gsm-cyan.850` | `#0e4043` |
| `palette.gsm-green.10` | `palette.gsm-green.25` | `#eefbf2` |
| `palette.gsm-green.20` | `palette.gsm-green.100` | `#ccf4d6` |
| `palette.gsm-green.30` | `palette.gsm-green.200` | `#afeebd` |
| `palette.gsm-green.40` | `palette.gsm-green.250` | `#8de6a2` |
| `palette.gsm-green.60` | `palette.gsm-green.400` | `#4ed971` |
| `palette.gsm-green.70` | `palette.gsm-green.550` | `#29bd4e` |
| `palette.gsm-green.80` | `palette.gsm-green.650` | `#1d8b31` |
| `palette.gsm-green.90` | `palette.gsm-green.850` | `#0e4317` |
| `palette.gsm-grey.10` | `palette.gsm-grey.25` | `#f5f6f7` |
| `palette.gsm-grey.20` | `palette.gsm-grey.75` | `#eef1f2` |
| `palette.gsm-grey.30` | `palette.gsm-grey.0` | `#f2f2f4` |
| `palette.gsm-grey.40` | `palette.gsm-grey.150` | `#d0d9d9` |
| `palette.gsm-grey.60` | `palette.gsm-grey.350` | `#a1aaab` |
| `palette.gsm-grey.70` | `palette.gsm-grey.450` | `#828b8c` |
| `palette.gsm-grey.80` | `palette.gsm-grey.600` | `#606869` |
| `palette.gsm-grey.90` | `palette.gsm-grey.750` | `#3a3f40` |
| `palette.gsm-orange.10` | `palette.gsm-orange.25` | `#fbf8ed` |
| `palette.gsm-orange.20` | `palette.gsm-orange.100` | `#f4eacc` |
| `palette.gsm-orange.30` | `palette.gsm-orange.200` | `#eedeaf` |
| `palette.gsm-orange.40` | `palette.gsm-orange.250` | `#e7d18d` |
| `palette.gsm-orange.60` | `palette.gsm-orange.400` | `#dab74e` |
| `palette.gsm-orange.70` | `palette.gsm-orange.500` | `#d2a92d` |
| `palette.gsm-orange.80` | `palette.gsm-orange.650` | `#8b6f1d` |
| `palette.gsm-orange.90` | `palette.gsm-orange.850` | `#43360e` |
| `palette.gsm-red.10` | `palette.gsm-red.25` | `#fbf2ee` |
| `palette.gsm-red.20` | `palette.gsm-red.100` | `#f4d3cc` |
| `palette.gsm-red.30` | `palette.gsm-red.200` | `#eeb9af` |
| `palette.gsm-red.40` | `palette.gsm-red.250` | `#e69c8d` |
| `palette.gsm-red.60` | `palette.gsm-red.400` | `#d9654e` |
| `palette.gsm-red.70` | `palette.gsm-red.500` | `#d3492d` |
| `palette.gsm-red.80` | `palette.gsm-red.650` | `#8b301d` |
| `palette.gsm-red.90` | `palette.gsm-red.850` | `#43170e` |

## Verification

- `npm run tokens:publish`: passed.
- `node packages/tokens/scripts/variables-html.mjs`: generated 546 tokens from seven sources.
- `node packages/tokens/scripts/variables-html.mjs --check`: passed.
- `npm run ds:check`: passed, including the new grid rejection, added-swatch and bank identity tests.
  The pre-existing typography browser test is opt-in and skipped by default.
- Before/after `generated/color.ts`: parsed `export const color` objects are deeply equal across all modes.
  **0 resolved value changes** across 366 semantic/mode values, all 272 mapped palette values and
  666 legacy alias/mode targets; alias names and alpha metadata are identical.
  `colorReferences` changes intentionally to the new names.
- Generator determinism: two consecutive publishes produce identical output hashes; all `--check` checks pass.
- `git diff --check`: passed. No components, screens, runtime imports or old generated imports changed.
- Pixel validation limitation: attempted Chrome/Playwright before/after swatch screenshots, but Chrome
  terminated on launch with SIGABRT/EPERM in this restricted environment. Screenshot pixel identity
  could not be independently verified. All resolved colors/alphas and runtime source files are unchanged.
