# FixedBottom

Anchor a primary payment or membership action with optional secondary actions and terms. Use `placement="payment"` for the in-flow action group above the numeric keyboard. Use `showHomeIndicator` when the screen delegates that slot to the action group.

Existing VinClub pages use `ClubFixedBottom` with its separator and upward shadow. Native VinPay pages use `PaymentFixedBottom` with the card inset. Each profile retains the device safe-area clearance. Put Button, TextButton, ButtonGroup or terms content in the children slot.

See [spec.json](./spec.json) for the Flutter contract and [fixed-bottom.tsx](./fixed-bottom.tsx) for the React implementation.
