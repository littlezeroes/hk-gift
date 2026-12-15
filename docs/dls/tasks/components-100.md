# Task · Every DLS component passes the architecture status (100%)

Gate data: `packages/design-system/generated/component-status.json` (built by `node packages/design-system/scripts/playbook-data.mjs`).
Goal: every component `pass === total`. Follow `docs/dls/ARCHITECTURE.md`. **Do not commit or push.**

## Rules
- **UI must not change.** Look & feel is final (core payment). Only HOW values are expressed changes.
- Components use **tier 2 semantic tokens only** (`--vp-*` that reference another token). Never tier 1 (`--vp-space-12`, `--vp-size-48`, `--vp-palette-*`), never hex, never raw px, never legacy vars (`--foreground`, `--secondary`, `--vsp-*`, `--component-*`).
- Missing role → add a tier-2 token in `packages/tokens/source/*.tokens.json` (`$description`, reference tier 1, spacing needs `$extensions.vp.level`), then `npm run tokens:publish`.
- Adapter check: `apps/core/components/ui/<name>.tsx` must only pass props through. Any state/className/style/variant logic there moves INTO the DLS component (new prop/variant declared in spec.json + usage.md). Screens keep importing the adapter; their rendering must stay identical.
- data-slot on root + slots. spec.json + usage.md kept in sync with any new prop.
- Do NOT rewrite components wholesale, do NOT reformat files. Minimal diffs.

## Work order (one component at a time, verify after each)
1. legacy/hex/px/slot failures (25 + 5 + 2 + 8).
2. adapter failures (22): badge, button, divider, icon-button, radio, skeleton, text-button, bottom-sheet, dialog, feedback-state, fixed-bottom, glass-bar, image-frame, inform-message, item-list, pin-input, search-bar, section, special-text-field, tab, terms, toast-bar.

## Verify after EACH component (stop and revert that component if any gate fails)
- `node packages/design-system/scripts/playbook-data.mjs` → component now passes.
- `npm run ds:ontology && npm run ds:check` passes.
- `node scripts/playbook-shots.mjs /tmp/pb-now $PB_BASE` → IDENTICAL.
- `node scripts/core-payment-shots.mjs /tmp/cp-now $CP_BASE` → IDENTICAL (F13-S10, F14-S01 are animated: ignore).
Baselines: PB_BASE=/private/tmp/claude-501/-Users-huykieu-orca-workspaces-Design-Engine-VCL/bda319cc-47b8-4b8b-b26d-2ff2b5711731/scratchpad/pb-base, CP_BASE=/private/tmp/claude-501/-Users-huykieu-orca-workspaces-Design-Engine-VCL/bda319cc-47b8-4b8b-b26d-2ff2b5711731/scratchpad/cp-base

## Report
`docs/dls/tasks/components-100-report.md`: per component → what moved, tokens added, gate results; anything you could not do and why.
