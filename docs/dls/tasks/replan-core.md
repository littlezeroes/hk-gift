# Task · Re-plan rollout: all core payment components (ARCHITECTURE §3.3, §4, §9)

Read `docs/dls/ARCHITECTURE.md` (§3.3 tokens, §4 components, §9 gates) and `docs/dls/tasks/replan-pilot.md` + its report first. Text Field is the accepted reference (`packages/design-system/components/composite/text-field/`). Same per-component steps and gates as the pilot, with these corrections learned from the pilot:

1. **Do not rename** existing class names, `data-slot`s or DOM structure that anything else queries (e.g. `.vsp-button-label` is measured by Button Group and targeted by screen CSS). Move the rules into `{id}/{id}.css` under their existing selectors; add `vp-{id}` names only for new rules. Grep for consumers before touching a selector.
2. **Semantic tokens stay semantic**: any existing role token named for its component or in Figma Variables (`radius-button-primary`, `space-button-padding-*`, `color-button-*`, `size-control-*`…) is kept as is. Exceptions (`--vp-x-{id}-*`) are only for batch-namespace tokens (`*-inputs-*`, `*-surface-*`, `*-product-*`, `*-rest-*`) used by this one component, or literals with no role. If a batch token is shared with another component, leave it and list it under "to rename". Exceptions must be the minority.
3. **Adapter differs from DLS** (found on Tab secondary): the adapter's rendering — what core payment ships — becomes the DLS component. Core-payment gate must stay IDENTICAL. The playbook gate may then list **only that component's own page** as changed; any other page changing = failure. Record it in the report with the px count.
4. Remove `--tw-*` leftovers from the component CSS only when the computed result is identical.

5. **Readable contract (ARCHITECTURE §4.2–4.4) — required.** Author token-first: rewrite `spec.json` `tokens` as `{slot}.{property}[@{state}]` → token, where `{property}` comes only from the platform-neutral vocabulary in ARCHITECTURE §4.4 (`fill`, `stroke`, `radius`, `text`, `text-color`, `padding-inline`, `gap`, … — never a CSS property name such as `border-color`); typography is one `type-…` entry, give every anatomy slot a meaningful name equal to its `data-slot` suffix (rename generated `data-slot`s such as `tab-div-2` to the meaningful name after grepping that no CSS, test or screen queries the old value; if something does, update that consumer in the same commit — both pixel gates must stay IDENTICAL), structure `{id}.css` slot by slot in anatomy order then states, remove every `--tw-*`, and add a one-line doc comment per prop in the `.tsx`. The status checks `contract`, `slots`, `notw` must pass: the component must be **13/13**.

## Order (one at a time; base first)
button, tab, then: avatar, badge, checkbox, chip, divider, icon-button, input, otp-phone, radio, skeleton, text-button, toggle, tooltip, then composites: header, fixed-bottom, item-list, bottom-sheet, dialog, feedback-state, inform-message, toast-bar, pin-input, keypad-ios, search-bar, special-text-field, dropdown, section, card, terms, empty-visual, service-icon, service-grid, bank-logo, bank-link-content, linked-account-card, linked-bank-picker, qr-graphic, preview-context.

## After each component
Run the four gates from the pilot brief (status must be 13/13 for that component). If all pass: `git add -A && git commit -m "DLS §14: {id} owns its CSS, adapter re-export"` (local commit only, **never push**). If a gate fails and you cannot fix it within that component: `git checkout -- . && git clean -fd packages apps` to drop it, write the blocker in the report, continue with the next component.
Do not edit gate scripts, baselines, the playbook page, or screens under `app/`.

## Report · `docs/dls/tasks/replan-core-report.md` (update after every component)
Table: component · result (done / reverted) · exception tokens · batch tokens "to rename" · playbook own-page px change if any · blocker.
