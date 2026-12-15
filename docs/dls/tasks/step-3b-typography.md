# Task · DLS step 3b · Typography tokens

Read first: `docs/dls/ARCHITECTURE.md` (§1–3, §7, §9). Spacing (`packages/tokens/source/spacing.tokens.json`, `scripts/publish.mjs`) is the reference implementation: follow the same shape.
Work only in this worktree/branch. **Do not commit, do not push** (reviewer commits). Do not edit component or screen files.

## Own only these files
- `packages/tokens/source/typography.tokens.json` (new)
- `packages/tokens/scripts/publish-typography.mjs` (new) → writes `packages/tokens/generated/typography.css` (tokens + a clearly marked legacy-alias block) and `typography.ts`
- `packages/tokens/scripts/typography.test.mjs` (new)
- `docs/dls/tasks/step-3b-typography-report.md` (new)
Do not touch `publish.mjs`, `publish-all.mjs`, layouts, `package.json`, spacing files, or `generated/color.css`.

## Work
1. **Inventory** every text style: `typo-*` classes (globals, `packages/design-system`, `apps/core`), `--vsp-*font*` / `--font-*` variables, `packages/tokens/src/tokens/*` typography, brand fonts (VSP = Inter, GSM = Google Sans Flex). Record size, line height, weight, letter spacing, family, file, usage count.
2. **Tier 1:** `font.family.{name}`, `font.size.{px}`, `font.line-height.{px}`, `font.weight.{name}`, `font.letter-spacing.{name}`, only from values that exist.
3. **Tier 2 · composite styles:** `type.{role}.{size}` (W3C `$type: "typography"`), e.g. `type.title.xl` = 28/40/600/-0.75, `type.body.m` = 16/24/400. Each references tier 1, has `$description`, and brand mode (`brand-gsm`) where family differs.
4. **Publish:** CSS custom properties per style (`--vsp-type-title-xl-size`, `-line-height`, `-weight`, `-letter-spacing`, `-family`) **and** utility classes `.vsp-type-title-xl` that apply them. Legacy: map existing `typo-*` classes / variables to the new style **only when every property is identical**; list mismatches.
5. **Flutter note:** in the report, give the Dart `TextStyle` for each style, with `height = lineHeight / fontSize` and `leadingDistribution: TextLeadingDistribution.even`.
6. Deterministic output; `--check` fails on drift.

## Acceptance (reviewer)
- No file outside the owned list changed.
- `node --test packages/tokens/scripts/typography.test.mjs` passes; publish twice → no diff.
- Every `type.*` references tier 1, has description; values match the current `typo-*` measured in the browser (e.g. Header large title 28/40/600/-0.75).
- UI unchanged: pixel-identical screenshots with vs without `generated/typography.css`.
