# ItemList

Use when: present labeled rows with optional prefixes, metadata and trailing actions.

Do not use when: content requires a table with column headers.

The prototype retains bare icon prefixes, unframed 3D artwork and disabled text treatment. Custom suffix wins over chevron.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `item-list.tsx` and `item-list.css`. Contract: `spec.json`. Static rows remain divs; rows with onPress remain native buttons. Existing disabled, divider, warning subtitle, prefix, suffix and metadata behavior is preserved.

Use `TransferRecipientRow` to show a bank or person in native transfer search. The leading slot accepts the original account artwork, and the label and detail accept highlighted matches. Use the trailing slot for a destination badge or chevron.

`PaymentHeaderRecipient` renders the selected recipient in the transfer amount header with an identity slot and an accessible change action. The payment screen supplies its header placement and contextual appearance.
