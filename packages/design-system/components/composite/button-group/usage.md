# ButtonGroup

Use when: arrange primary and secondary actions and stack them when labels do not fit.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Measure the same labels and use the original measurement inset, independently of caller gap overrides. Keep horizontal secondary/primary and stacked primary/secondary order.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `button-group.tsx` and `button-group.css`. Contract: `spec.json`. Measurement uses the semantic title line height; child Buttons own typography.

WalletButtonGroup retains the pair of wallet actions by default and supports `showSecondary={false}`. Its rows use the same responsive measurement, stacking and button order as ButtonGroup.
