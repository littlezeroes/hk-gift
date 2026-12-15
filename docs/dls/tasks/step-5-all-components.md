# Task · DLS step 5 · Apply the step-4 pattern to every component (in batches)

**Reference = step 4.** Copy exactly what was done for Button, Header, FixedBottom (see `docs/dls/tasks/step-4-report.md`, `components/base/button/`, `components/composite/header/`, `components/composite/fixed-bottom/`). Follow `docs/dls/ARCHITECTURE.md` (§2, §4.1–4.5, §5, §8). ARCHITECTURE.md wins; report conflicts.
**Do not commit or push. UI must stay pixel-identical. DS-LOCK: no new variants, props or behaviour.**

## Run one batch per invocation (the prompt names the batch)
- **A · base controls:** text-button, icon-button, checkbox, radio, toggle, chip, badge, label, divider, separator, avatar, icon, input-caret, clear-icon, skeleton, tooltip
- **B · inputs:** input, text-field, text-area, special-text-field, search-bar, select, select-box, dropdown, dropdown-menu, date-field, calendar, pin-input, otp-phone, keypad-ios, keyboard, stepper, segment-tab, tab, tabs, selection
- **C · surfaces & overlays:** card, section, item-list, bottom-sheet, sheet, sheet-header, dialog, popover, toast-bar, sonner, inform-message, feedback-state, glass-bar, glass-surface, scroll-area, screen, top-nav-bar, button-group, pagination, breadcrumb, table, empty-visual, image-frame
- **D · product composites:** bank-link-content, bank-logo, linked-account-card, linked-bank-picker, history-transaction-row, funding-summary, pay-bill, payment-amount, payment-note, payment-parts, payment-sources, receipt-header, receipt-status, template-form, template-result, terms, tip, wallet-actions, wallet-asset-card, onboarding, uploader, service-grid, service-icon
- **E · rest:** every remaining file in `components/ui/` (visual/artwork/icon-set/chart/command/sidebar/earn-*/figma-embed/qr-graphic/preview-context/assets…). Pure artwork/icon SVG paths may keep geometry literals; list them.

Each component in `components/ui/<name>.*` (+ its prototype adapter in `apps/core/components/ui/` if any):
1. Every spacing/colour/type/radius/size/shadow/motion value → tier-2 `--vp-*` token. Remove literals, `--component-*`, `--vsp-*`, `componentTokens.*`, Tailwind arbitrary values. Add missing tier-2 tokens to the right source with `$description`; republish.
2. Canonical `.tsx` beside `spec.json` + `usage.md` in `components/{base|composite}/<name>/`; old `ui/` path re-exports (as step 4).
3. `data-slot` on root + slots.
4. `npm run ds:ontology` includes it.

## Source of truth for D and E: the shipped UI, nothing invented (user, 24/11)
- These are product components already used on real screens (onboarding, link bank, transfer, wallet, receipts). **Copy the UI exactly as it renders today.** Do not redesign, add, rename or "clean up" variants, slots, copy or layout.
- `spec.json` / `usage.md` describe only what the code and real screens show: find every call site (`grep -r "<ComponentName"` in `app/` and `apps/`), list the variants actually used, and cite one call site per variant in `usage.md`.
- If a value looks wrong, keep it and list it in the report under "Looks off, kept as is". Never fix by guessing.
- Copy and sample text in specs come from real screens, not placeholders.

## Pitfalls found in step 4 (must avoid)
- Do not set `border-radius` inline on elements: SmoothCornersProvider rewrites inline radius. Put it in CSS.
- Do not add broad selectors that override per-variant typography or alignment.
- Keep `-0px` unmatched in alias planner.
- Map by the **rendered** value, not the class name: Tailwind `rounded-14` rendered **16px** (form fields), not 14. Check computed style before choosing a token (batch B mapped it to list-group 14 → fixed with `radius-field`).
- Label `special` = black background + **white** text (`foreground-inverse`), never `foreground-on-brand` on black.

## Report · append to `docs/dls/tasks/step-5-report.md`
Per batch: components done, tokens added, literals kept (with reason), conflicts.
