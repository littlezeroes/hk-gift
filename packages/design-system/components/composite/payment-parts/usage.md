# Payment parts

The compatibility entry forwards three DLS components. Existing imports continue to work.

| Export | Component contract |
| --- | --- |
| PaymentNoteAction | [Payment note](../payment-note/spec.json) |
| MethodCards and SourceOption | [Payment sources](../payment-sources/spec.json) |
| PayBill | [Pay bill](../pay-bill/spec.json) |

Use the individual contracts for Flutter and new screen implementations. Each component owns its slots, tokens, states and accessibility behavior.
