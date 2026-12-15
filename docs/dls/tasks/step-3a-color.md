# Task · DLS step 3a · Color tokens

Read first: `docs/dls/ARCHITECTURE.md` (§1–3, §7, §9). Spacing (`packages/tokens/source/spacing.tokens.json`, `scripts/publish.mjs`) is the reference implementation: follow the same shape.
Work only in this worktree/branch. **Do not commit, do not push** (reviewer commits). Do not edit component or screen files.

## Own only these files
- `packages/tokens/source/color.tokens.json` (new)
- `packages/tokens/scripts/publish-color.mjs` (new) → writes `packages/tokens/generated/color.css`, `color.ts`, `legacy-aliases-color.css` (append its import to `generated/color.css` is NOT allowed — instead put aliases inside `color.css` after the tokens, in a clearly marked block)
- `packages/tokens/scripts/color.test.mjs` (new)
- `docs/dls/tasks/step-3a-color-report.md` (new)
Do not touch `publish.mjs`, `publish-all.mjs`, layouts, `package.json`, spacing files, or `generated/typography.css`.

## Work
1. **Inventory** every colour currently defined: `packages/tokens/src/tokens/web.generated.css` (`--vsp-colors-*`), `packages/design-system/src/react-dom/tokens.css`, `app/(core)/globals.css`, `app/(vinpay)/globals.css`, `app/dls-bridge.css`, brand files (`[data-brand=gsm]`, `.dark`). Record name, value, mode (light/dark, brand vsp/gsm), file. Count usages in `app/`, `apps/`, `packages/design-system/components`.
2. **Tier 1 · palette:** `color.palette.{hue}.{step}` (e.g. `gold.400`), built only from values that actually exist. Dedupe identical values.
3. **Tier 2 · semantic:** `color.{area}.{role}[.{state}]`, areas: `text`, `bg`, `border`, `icon`, `action`, `status` (e.g. `color.text.primary`, `color.bg.surface`, `color.action.primary.pressed`, `color.status.danger`). Every semantic token references a palette token, has `$description`, and per-mode values via `$extensions.vsp.modes` (`light`, `dark`, `brand-gsm` where they differ).
4. **Publish:** `--vsp-color-*` in `:root`, dark mode under the selector the app already uses for dark, GSM under `[data-brand="gsm"]`. Aliases: legacy name → new token **only when the value is identical in every mode**; list all unmatched legacy names in a comment block.
5. Deterministic output; `node packages/tokens/scripts/publish-color.mjs --check` fails on drift.
6. Report: inventory table, proposed palette + semantic list, unmatched names, open questions (e.g. near-duplicate greys).

## Acceptance (reviewer)
- No file outside the owned list changed.
- `node --test packages/tokens/scripts/color.test.mjs` passes; publish twice → no diff.
- Every semantic token references tier 1, has description and modes.
- UI unchanged: pixel-identical screenshots (onboarding `A-*`, `/component-standards`, Tiện ích home) with vs without `generated/color.css`.
