# Task · DLS step 3c · Colour rebuilt per ARCHITECTURE §3 (replaces step 3a output)

**Follow `docs/dls/ARCHITECTURE.md` exactly.** Relevant: §2 (tiers), §3.1 (W3C format), §3.2 (naming, rules 1–6), §3.4 (legacy aliases), §7 (publish), §8 (gates). If something in this brief conflicts with ARCHITECTURE.md, ARCHITECTURE.md wins — report the conflict.

Step 3a produced a flat dump (1081 swatches, 131 ad-hoc roles, semantic values stored as hex). That violates §3.1/§3.2. Discard its structure; rebuild.

**Do not commit or push. Do not edit components or screens.** UI must stay pixel-identical.

## Single source
`packages/tokens/source/color.tokens.json` (W3C). Everything else (`generated/color.css`, `color.ts`, legacy aliases) is published from it by `scripts/publish-color.mjs`. No other source of colour values.

## Inputs (read-only)
- `packages/tokens/tokens/tokens.json`: `color.palette` (221 primitives), `color.semantic` (91, by Figma name, hex per mode)
- `packages/tokens/tokens/overrides.json`: colours the DLS changed after Figma. **These values win** (DS-20261123-06)
- `packages/tokens/src/tokens/web.generated.css`: shipped values, for verification
- `docs/dls/figma/global-themes.json`: role grouping

## Tier 1 · `palette-{hue}-{step}` (§3.2)
- All 221 palette entries: `Brand/Grey/1000` → `palette.grey.1000`, `Contextual/Green/600` → `palette.green.600`, `Swatches/Rose/500` → `palette.rose.500`, `XanhSM/Cyan/70` → `palette.gsm-cyan.70`, `Neutral/Dark Matter/600` → `palette.dark-matter.600`. Same value in two families stays in both (no cross-family merge, DS-20261123-03).
- Add a palette step for every overridden value that has no palette entry, in its hue family: `#edbb62` → `gold.400`, `#2b2118` → `gold.950`, `#296b4d` → `green.800`, `#9b231b` → `red.800`, `#1e3a8a` → `blue.900`, plus every other overridden value (warning, subtle backgrounds, `#a1a1a1`…). List each with its source line.

## Tier 2 · `color-{role}-{name}-{state?}` (§3.2 rule set)
- Roles: `foreground`, `background`, `border`, `decor`, `disabled`, `component`, `button` (DS-20261123-05).
- One semantic token per Figma variable (89) + DLS-only roles from `overrides.json` (button, caret, amount-total, on-brand…), each placed in a role. Names kebab-case from Figma; fix typos (`primrary-evaluated` → `primary-elevated`, `brand-ssecondary-subtle` → `brand-secondary-subtle`) and record them.
- Modes `vp-light`, `vp-dark`, `gsm` (rule 4). Each mode value is a **reference** `{palette.x.y}`; alpha via `$extensions.vp.alpha`. **No raw hex** (rule 5). `$description` required.
- Values = shipped DLS (overrides > tokens.json). Dark-mode values carried over as they are; not reviewed now.

## Brand (rule 6)
- `color-background-brand`: vp → `palette.gold.400`, gsm → `palette.gsm-cyan.70`. `color-foreground-on-brand`: vp → `palette.gold.950`, gsm → current GSM button label.
- `color-button-primary-background` → `{color.background.brand}`; `color-button-primary-foreground` → `{color.foreground.on-brand}`.
- Former black "brand" values → `color-background-inverse-strong`, `color-background-inverse-strong-pressed`, `color-foreground-inverse-strong`, `color-border-inverse-strong`.

## VSP → VP
- New CSS prefix `--vp-` for all generated tokens (spacing, color, typography): update `publish*.mjs`, outputs, tests, `app/(core)/tokens/*`, docs.
- §3.4: every legacy name (`--vsp-colors-*`, `--vsp-space-*`, `--vsp-color-*`, `--vsp-type-*`, `--vsp-v15-*`…) that renders today aliases to the new `--vp-*` token with an identical value; legacy black-brand names alias to `inverse-strong`.

## Typography (same rules)
Drop the 23 `*-native` styles (DS-20261123-02); add `type.caption.s-caps-dot` (Figma); keep Title/M as shipped (-0.1px), note Figma -0.1%.

## Report · `docs/dls/tasks/step-3c-report.md`
Palette mapping, added palette steps, semantic list per role with vp-light / vp-dark / gsm references, typo fixes, aliases, open items.

## Acceptance = ARCHITECTURE §8 gates
- G5: `npm run tokens:publish` twice → no diff; `npm run ds:check` passes.
- Tests: no tier-2 colour holds raw hex; every reference resolves; every tier-2 token has role + description; brand/button resolve to `#edbb62`/`#2b2118` (vp-light) and `#2dccd3` (gsm).
- G1/G4 + UI: pixel-identical vs before this step (onboarding A-*, `/component-standards` all Khớp, Tiện ích home).
