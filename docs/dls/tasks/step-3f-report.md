# DLS step 3f · Clean token code report

Read `docs/dls/ARCHITECTURE.md` in full, including §4.5. No components, screens,
stylesheets, generated artifacts or legacy `src/` imports changed. No commit or push.

## Changes

- Publishers are short entry points with reads/writes/architecture headers and shared
  output handling. Existing importable publisher APIs remain available.
- `scripts/lib/` owns W3C source access/traversal, references and cycle detection,
  mode selection, value normalisation, legacy inventories/alias planning, builders,
  generated headers and writing/checking. Geometry no longer imports a color publisher.
- Spacing, typography and radius metadata now use `$extensions.vp`. Token values,
  descriptions, insertion order and legacy CSS aliases remain unchanged.
- Split dense builders into named functions, expanded control flow, removed nested
  ternaries, and kept all changed/new JavaScript lines at 120 characters or fewer.
  Removed superseded local readers/writers/traversals and unused publisher imports.
- Tests now name individual validation failures and separate determinism, artifact
  parity, radius scale/brand rules and shadow effects/palette/backdrop rules. The
  temporary typography CLI fixture includes the extracted library modules.
- Remaining `vsp` strings identify shipped legacy CSS names, selectors, input paths
  or compatibility contracts. Pre-existing legacy snapshot/build tooling and its
  public `@vsp` package names remain intact, as required by §3.1.

## Validation

- Baseline `npm run ds:check`: 36 passed, one opt-in browser test skipped.
- Ran `npm run tokens:publish` twice after the refactor. All 26 generated/import
  artifacts match their pre-change SHA-256 after both runs, including headers.
- Final `npm run ds:check`: 61 passed, zero failures, one opt-in browser test skipped.
  The higher count comes from splitting existing rule checks into named tests.
- `node --test packages/tokens/scripts/runtime-bindings.test.mjs`: two passed.
- Existing typography CLI fixture verifies missing files, repeated generation and
  `--check` drift rejection without modifying the drifted outputs.
- `git diff --check`: passed. Publisher/library code has no nested ternaries.
- Explicitly attempted `VSP_TYPOGRAPHY_BROWSER=1 node --test
  packages/tokens/scripts/typography.test.mjs`: the sandbox rejects the local HTTP
  server with `listen EPERM 127.0.0.1`. A fresh browser pixel comparison could not
  run here. Pixel preservation is supported by byte-identical generated CSS and
  unchanged UI source/imports; it is not claimed as a new screenshot measurement.

## Changed files and physical line counts

Zero means a newly added file. Counts include comments and blank lines.

| File | Before | After |
|---|---:|---:|
| `docs/dls/tasks/step-3f-report.md` | 0 | 116 |
| `packages/tokens/scripts/color.test.mjs` | 111 | 142 |
| `packages/tokens/scripts/geometry-test-helpers.mjs` | 46 | 97 |
| `packages/tokens/scripts/geometry.mjs` | 131 | 27 |
| `packages/tokens/scripts/layout.test.mjs` | 21 | 51 |
| `packages/tokens/scripts/lib/cli.mjs` | 0 | 9 |
| `packages/tokens/scripts/lib/color-inventory.mjs` | 0 | 74 |
| `packages/tokens/scripts/lib/color-source.mjs` | 31 | 19 |
| `packages/tokens/scripts/lib/color-values.mjs` | 0 | 31 |
| `packages/tokens/scripts/lib/color.mjs` | 0 | 124 |
| `packages/tokens/scripts/lib/geometry-inventory.mjs` | 0 | 42 |
| `packages/tokens/scripts/lib/geometry.mjs` | 0 | 171 |
| `packages/tokens/scripts/lib/legacy-aliases.mjs` | 0 | 75 |
| `packages/tokens/scripts/lib/source.mjs` | 0 | 67 |
| `packages/tokens/scripts/lib/spacing.mjs` | 0 | 104 |
| `packages/tokens/scripts/lib/typography.mjs` | 0 | 240 |
| `packages/tokens/scripts/lib/write-generated.mjs` | 21 | 29 |
| `packages/tokens/scripts/publish-all.mjs` | 9 | 19 |
| `packages/tokens/scripts/publish-color.mjs` | 227 | 21 |
| `packages/tokens/scripts/publish-layout.mjs` | 2 | 4 |
| `packages/tokens/scripts/publish-radius.mjs` | 2 | 4 |
| `packages/tokens/scripts/publish-shadow.mjs` | 2 | 4 |
| `packages/tokens/scripts/publish-size.mjs` | 2 | 4 |
| `packages/tokens/scripts/publish-typography.mjs` | 126 | 22 |
| `packages/tokens/scripts/publish.mjs` | 97 | 17 |
| `packages/tokens/scripts/radius.test.mjs` | 14 | 29 |
| `packages/tokens/scripts/shadow.test.mjs` | 13 | 38 |
| `packages/tokens/scripts/size.test.mjs` | 9 | 27 |
| `packages/tokens/scripts/spacing.test.mjs` | 75 | 122 |
| `packages/tokens/scripts/typography.test.mjs` | 181 | 367 |
| `packages/tokens/source/radius.tokens.json` | 148 | 148 |
| `packages/tokens/source/spacing.tokens.json` | 267 | 267 |
| `packages/tokens/source/typography.tokens.json` | 1087 | 1087 |

## SHA-256 proof

Each row records the hash before editing and after the second publication. All
pairs are equal. This covers every file under `packages/tokens/generated/` and
`packages/tokens/src/`, including files outside these publishers' output set.
The ontology command currently reports a skeleton and writes no ontology artifact.

| Artifact | Before SHA-256 | After SHA-256 |
|---|---|---|
| `packages/tokens/generated/color.css` | `a124442604ac2ec8d917f9229b2db585b1f76bd11b333224862949fa7b4f9634` | `a124442604ac2ec8d917f9229b2db585b1f76bd11b333224862949fa7b4f9634` |
| `packages/tokens/generated/color.ts` | `adc66b46f9c057f48d2ad44889ef724c917c387e18be356653282c5b176a5e68` | `adc66b46f9c057f48d2ad44889ef724c917c387e18be356653282c5b176a5e68` |
| `packages/tokens/generated/layout.css` | `30e21733bb65f295a175fee37502ee4a23b5a0043626751c24466d38ad09bf9a` | `30e21733bb65f295a175fee37502ee4a23b5a0043626751c24466d38ad09bf9a` |
| `packages/tokens/generated/layout.ts` | `6f6a53037d3b3751b995ee7fd74e8f21c3de956382a88db8abc826edc65f50a7` | `6f6a53037d3b3751b995ee7fd74e8f21c3de956382a88db8abc826edc65f50a7` |
| `packages/tokens/generated/legacy-aliases-color.css` | `b01a6d5d5b3a07ecd222730c2ef0a5a168f63d0ae29010a490ab9c903add2d3f` | `b01a6d5d5b3a07ecd222730c2ef0a5a168f63d0ae29010a490ab9c903add2d3f` |
| `packages/tokens/generated/legacy-aliases-radius.css` | `d2777856fa19bc2666dfb92a82dc468bb52dfcf4e05443feeaf7c5135927eede` | `d2777856fa19bc2666dfb92a82dc468bb52dfcf4e05443feeaf7c5135927eede` |
| `packages/tokens/generated/legacy-aliases-size.css` | `d5ee38eba253a487fbf6ee635f71589d231b1f6b300c43ed0ea66e1a3ddd3508` | `d5ee38eba253a487fbf6ee635f71589d231b1f6b300c43ed0ea66e1a3ddd3508` |
| `packages/tokens/generated/legacy-aliases.css` | `1b0f0b6568744ff02826e791f61fd41ae428b4e325bfb5a7714e77cd360d957f` | `1b0f0b6568744ff02826e791f61fd41ae428b4e325bfb5a7714e77cd360d957f` |
| `packages/tokens/generated/radius.css` | `35b18f231c99c7d64a88a5ed8fca2f5d0d3f3eda6a0264a19e5458f3f2e7e4f4` | `35b18f231c99c7d64a88a5ed8fca2f5d0d3f3eda6a0264a19e5458f3f2e7e4f4` |
| `packages/tokens/generated/radius.ts` | `a4254c6747df991a31de0d6c6aac0759266aa36d8c85ecc88fa5b047c224d806` | `a4254c6747df991a31de0d6c6aac0759266aa36d8c85ecc88fa5b047c224d806` |
| `packages/tokens/generated/shadow.css` | `c00751ceb42d91fcfe34082d44ed2a0351ae70121f7d83314e38d94becae94fb` | `c00751ceb42d91fcfe34082d44ed2a0351ae70121f7d83314e38d94becae94fb` |
| `packages/tokens/generated/shadow.ts` | `79c0e1b6e48d97b5c4529d206c997875ecaf5209d9727fbef9dee28e1f734ed5` | `79c0e1b6e48d97b5c4529d206c997875ecaf5209d9727fbef9dee28e1f734ed5` |
| `packages/tokens/generated/size.css` | `8ebff38bcadce691f54e0d364e1b1276c9a6df2198aeacd5931670d0daec7349` | `8ebff38bcadce691f54e0d364e1b1276c9a6df2198aeacd5931670d0daec7349` |
| `packages/tokens/generated/size.ts` | `876a93d10da2a9aa51b7763a3b5072318494bff4c6e2d1b8c9d8c1f52d923d07` | `876a93d10da2a9aa51b7763a3b5072318494bff4c6e2d1b8c9d8c1f52d923d07` |
| `packages/tokens/generated/tokens.css` | `62e52b27dce311f05c164f4ab88bc167593c954fe3bf936b40ef402660908a0a` | `62e52b27dce311f05c164f4ab88bc167593c954fe3bf936b40ef402660908a0a` |
| `packages/tokens/generated/tokens.ts` | `ab4afde841bfe7937b22923a9a7c961f2d4a29bbfeca082cb859f9ba949a0fb7` | `ab4afde841bfe7937b22923a9a7c961f2d4a29bbfeca082cb859f9ba949a0fb7` |
| `packages/tokens/generated/typography.css` | `da1233dbc3258164494f2fd61bda730425938d6934ec487aaba5a6becaceb0ed` | `da1233dbc3258164494f2fd61bda730425938d6934ec487aaba5a6becaceb0ed` |
| `packages/tokens/generated/typography.ts` | `caed22e9badb1919631e0e9c4e728453fc3a53a3873225a93d946ded945f8b1e` | `caed22e9badb1919631e0e9c4e728453fc3a53a3873225a93d946ded945f8b1e` |
| `packages/tokens/generated/variables.html` | `3f8291c5d2e1aa8f98859ff7e1aeddfad1f794587fd89e55c90e78f7e5cf30f7` | `3f8291c5d2e1aa8f98859ff7e1aeddfad1f794587fd89e55c90e78f7e5cf30f7` |
| `packages/tokens/src/legacy.generated.css` | `3cfb4975f38f2f53d67a4859524d7f0df58a50919a360beb812341c3e84989ca` | `3cfb4975f38f2f53d67a4859524d7f0df58a50919a360beb812341c3e84989ca` |
| `packages/tokens/src/legacy.generated.ts` | `36865654789a872f188aca914d2636d9ff7f4b9877e2cd65d3fc2de30283de27` | `36865654789a872f188aca914d2636d9ff7f4b9877e2cd65d3fc2de30283de27` |
| `packages/tokens/src/tokens/components.generated.ts` | `c3b155a462800dfe1a1ac63b29916d00a7d83dcd2a41efec6c9f138867bd2c3e` | `c3b155a462800dfe1a1ac63b29916d00a7d83dcd2a41efec6c9f138867bd2c3e` |
| `packages/tokens/src/tokens/css-representation.json` | `07a99adc217c5d08c8ac5ed1ff1ccc7c85eefe124fa351728c60a80738dc8f98` | `07a99adc217c5d08c8ac5ed1ff1ccc7c85eefe124fa351728c60a80738dc8f98` |
| `packages/tokens/src/tokens/generated.ts` | `bad27bb75fbcd4d473342dfb9411297354a6516f5053068fffd7f93488dfea21` | `bad27bb75fbcd4d473342dfb9411297354a6516f5053068fffd7f93488dfea21` |
| `packages/tokens/src/tokens/index.ts` | `6194e36684e08851c8b15eef0c5607a24c1b49a5e9cc3e1b4de99c389ce1ca48` | `6194e36684e08851c8b15eef0c5607a24c1b49a5e9cc3e1b4de99c389ce1ca48` |
| `packages/tokens/src/tokens/web.generated.css` | `a9cabb56ba8759f25d7430b663da7fbc267853a9afa51c011e973d90f0656cf6` | `a9cabb56ba8759f25d7430b663da7fbc267853a9afa51c011e973d90f0656cf6` |
