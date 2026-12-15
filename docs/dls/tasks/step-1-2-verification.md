# Step 1 + 2 verification

Implemented on `dls-refactor`. No push attempted.

## Created

- `packages/tokens/source/spacing.tokens.json`: 16 core dimensions (including 22) and 15 semantic references with descriptions and hierarchy levels. Values come from the unchanged `app/(core)/spacing-system/system.ts`. Dimensions use the W3C `{ "value": N, "unit": "px" }` representation.
- `packages/tokens/generated/{tokens.css,tokens.ts,legacy-aliases.css}`: deterministic outputs with generated headers; 39 identical-value aliases; 72 unmatched legacy names documented and left unchanged.
- `packages/tokens/scripts/{publish.mjs,spacing.test.mjs}`: publisher, drift check and spacing/value-preservation checks.
- `packages/design-system/schema/component.schema.json`: JSON Schema for architecture section 4.2, including the composite anatomy requirement.
- `packages/design-system/rules/R-*.json`: all 10 rules from section 5.
- `packages/design-system/decisions.json`: DS-20261123-01.
- `packages/design-system/scripts/ontology.mjs`: explicit stub; ontology aggregation is deferred.

Added root commands: `npm run tokens:publish`, `npm run ds:ontology`, `npm run ds:check`.

Updated architecture sections 3.1, 7 and 9 in both languages. The only application changes are two CSS imports in each shared app layout (`core`, `vinclub`, `vinpay`), immediately after the existing token bridge. No component implementation or screen file changed. Nothing under `packages/tokens/src/` changed.

## Passed

- `npm run ds:check`: generated output drift check and three tests (source scale/semantics, exhaustive alias value preservation and unmatched-name coverage, global CSS import ordering). Ontology command reports its stub status.
- Two consecutive `npm run tokens:publish` runs produce byte-identical output hashes.
- `npx tsc --noEmit --incremental false`: 22 existing diagnostics; baseline and final diagnostic logs are byte-identical. This is a no-new-errors result, not a clean typecheck.
- JSON Schema validated with the installed Ajv against the architecture's example, missing required fields, and base/composite anatomy cases.
- `git diff --check` and no diff under `packages/tokens/src/`.

## Blocked acceptance checks

- **Pixel parity and all “Khớp” remain unverified.** Playwright's expected browser revision was absent; launching installed Chrome failed with SIGABRT/EPERM. The integrated Pencil browser was not connected. A dev-server retry also failed to bind with EPERM. Static value-preservation checks pass, but do not establish screenshot parity.
- **No commits created.** `git add` failed creating `/Users/huykieu/Documents/vsp-ui/prototype/.git/worktrees/prototype-dls/index.lock`: operation not permitted. This checkout's Git metadata is outside the session's writable roots. Separate sequential patches are saved at `/tmp/dls-step-1.patch` and `/tmp/dls-step-2.patch` for the reviewer. Intended commit messages:
  - `chore(dls): add step 1 token and component specification skeleton`
  - `feat(tokens): publish step 2 semantic spacing and identical legacy aliases`

Local diagnostic logs: `/tmp/dls-tsc-before.log`, `/tmp/dls-tsc-final.log`. Browser failure log: `/tmp/dls-capture-before.log`.
