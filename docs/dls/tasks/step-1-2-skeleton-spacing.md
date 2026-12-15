# Task · DLS refactor step 1 + 2 (skeleton + spacing)

Read first: `docs/dls/ARCHITECTURE.md` (sections 3, 7, 9, 11).
Work in: `~/Documents/vsp-ui/prototype-dls` on branch `dls-refactor`. Do not touch `main`.

## Adjustment to ARCHITECTURE.md

`packages/tokens/src/` already holds generated files imported by code. Do NOT move or rename anything there.

- Token sources go in `packages/tokens/source/*.tokens.json`
- New outputs go in `packages/tokens/generated/`
- Update ARCHITECTURE.md (and `.vi.md`) sections 3.1, 7, 9 to match.

## Step 1 · Skeleton

Create, without moving existing code:

```
packages/tokens/source/                 (W3C .tokens.json sources)
packages/tokens/generated/              (outputs, each file starts with /* GENERATED — do not edit */)
packages/tokens/scripts/publish.mjs
packages/design-system/schema/component.schema.json   (JSON Schema for spec.json, fields per ARCHITECTURE §4.2)
packages/design-system/rules/           (one JSON per rule in ARCHITECTURE §5)
packages/design-system/decisions.json   (start with DS-20261123-01 spacing decision, §6)
packages/design-system/scripts/ontology.mjs   (stub ok)
```

Add npm scripts: `tokens:publish`, `ds:ontology`, `ds:check`.

## Step 2 · Spacing

1. `packages/tokens/source/spacing.tokens.json` (W3C format):
   - Tier 1: `space.2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 64` and exception `space.22`.
   - Tier 2 (reference tier 1, `$description` required, `$extensions.vsp.level`):
     `screen-inset 22 (frame) · screen-top 8 · section-gap 24 (4) · section-title 12 · card-padding 16 (3) · card-padding-compact 12 (2) · stack-xs 4 (1) · stack-sm 8 (1) · stack-md 12 (2) · stack-lg 16 (3) · inline-xs 4 (0) · inline-sm 6 (0) · inline-md 8 (0) · inline-lg 12 (0) · action-gap 12 (2)`
   - Source of these values: `app/(core)/spacing-system/system.ts`.
2. `npm run tokens:publish` generates:
   - `generated/tokens.css` → `--vsp-space-12: 12px;` … `--vsp-space-card-padding: var(--vsp-space-16);`
   - `generated/tokens.ts`
   - `generated/legacy-aliases.css` → map legacy names to new tokens **only where the value is identical**:
     `--vsp-v15-space-{N}px` (N on the scale or 22), `--vsp-space-s{N}`, `--vsp-space-space{N}`, `--component-fixed-bottom-px-22`, `--component-fixed-bottom-pt-12`.
     List every legacy name that has NO match (odd/off-scale values) in a comment block; do not alias them.
3. Load `generated/tokens.css` and `generated/legacy-aliases.css` globally **after** existing token CSS, without changing any existing value.
4. Do not change any component or screen in this task.

## Acceptance (Claude will check)

- [ ] Nothing moved or renamed under `packages/tokens/src/`; existing imports still resolve (`npx tsc --noEmit` has no new errors).
- [ ] `npm run tokens:publish` is deterministic (running twice → no git diff).
- [ ] `spacing.tokens.json` validates as W3C format; every tier-2 token references tier 1 and has `$description` + level.
- [ ] Generated CSS values equal the scale exactly; no odd values except 22.
- [ ] Aliases only where values are identical; unmatched legacy names listed.
- [ ] **UI unchanged:** screenshots of the onboarding cases (`A-*`) and `/component-standards` before vs after are pixel-identical; `/component-standards` still all "Khớp".
- [ ] ARCHITECTURE.md + .vi.md updated for `source/` and `generated/` paths.
- [ ] One commit per step on `dls-refactor`, pushed.
