# Task · DLS step 3e · Palette steps on the standard grid

Follow `docs/dls/ARCHITECTURE.md` §3.2 rules 7–8 and decision `DS-20261123-10`. **Do not commit or push. Do not edit components or screens.** UI pixel-identical.

1. In `packages/tokens/source/color.tokens.json`, every palette entry whose `$description` is not a Figma primitive (the 47 added in step 3c: grey.76, grey.231, blue.910, yellow.533, gold.169…) gets a grid step: 0, 25, 50, 75, 100, 150 … 900 (every 50), 925, 950, 975, 1000 — the free step closest to its lightness within its family. Keep existing Figma steps untouched. If two colours compete, the closer one wins; the other takes the next free step.
2. Third-party brand colours become `palette.bank.{owner}` (e.g. #ed1c24 Techcombank, #00854a Vietcombank, #d4a42b BIDV, #006bad …): identify owners from where they are used (`bankCardAccent*`, bank logo code). Unknown owners: report, keep in family with grid step.
3. Update every `{palette.*}` reference, legacy aliases, tests; republish; `node packages/tokens/scripts/variables-html.mjs`.
4. Test: every palette path matches `^palette\.(bank\.[a-z0-9-]+|[a-z][a-z0-9-]*(\.(0|25|50|75|925|950|975|1000|[1-9]00|[1-9]50))?)$`.
5. Report `docs/dls/tasks/step-3e-report.md`: old → new name table.
Acceptance: tests, ds:check, deterministic, 0 resolved value changes (compare color.ts before/after), pixel-identical.
