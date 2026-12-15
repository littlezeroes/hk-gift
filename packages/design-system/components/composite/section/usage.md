# Section

Use when: group a titled section with an optional trailing action and directional content.

Do not use when: a single row already expresses the grouping.

The prototype retains its card/page variants and titlePrefix/padding compatibility branch. Actions and content keep their existing order.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `section.tsx` and `section.css`. Contract: `spec.json`. Optional top/bottom insets and content direction are CSS states. Existing custom/default action precedence, title visibility and child order are preserved.

Use `WalletSection`, `PaymentSection` or `ClubSection` to retain the native grouped-card treatment. Wallet and payment pages accept a title prefix, action and horizontal or vertical content. Card insets, uppercase captions and page spacing are owned by the component.
