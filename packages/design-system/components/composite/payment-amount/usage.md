# AmountInput / AmountHero

Use AmountInput for the shipped payment amount field. The screen supplies formatted value, currency unit, label, domain validation and onChange; the DLS owns the label/value row, caret, digits, typography and fitting. Use inlineLabel for the label-left/amount-right row. amountSize=total preserves the funding number scale; default preserves the transfer scale. AmountHero is the existing display-only compatibility export.

Do not style a SpecialTextField to imitate this field. Do not pass classes, CSS variables or descendant selectors to alter AmountInput. Transaction eligibility, fee timing, minimum/maximum rules and CTA behavior stay in the controller.

Empty editable amounts show a leading caret and disabled foreground placeholder; filled amounts show the trailing caret. readOnly hides the caret. invalid keeps the amount color and triggers the existing error motion; the screen provides the linked error message via describedBy. Long values fit inside the amount region without dropping the currency unit. Fitting is runtime measurement, with a component-owned lower bound; it is not a screen design-size override.

Every owned slot and token is in spec.json; styles live only in payment-amount.css. Component-specific caret/motion dimensions are private exceptions. Font fitting remeasures after fonts load and container resize. Reduced Motion suppresses digit entry, error shake and typography transitions.

Source of geometry and behavior: app/(core)/(vsp)/core-wallet/_parts.tsx AmountInput/AmountHero. Owner decision 2026-11-25: preserve the current UI; correct DLS tokens/contract first, then map the screen to the DLS implementation. Pilot and visual evidence: docs/ui/pilots/topup/.
