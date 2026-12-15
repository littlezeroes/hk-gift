# TextButton

Use when: an action belongs inline or below a main action.
Do not use when: the screen needs its primary filled action; use Button.
Use size `24` for the regular control and `20` for the small control. Both expand the vertical hit area to the touch-target token.
Primary uses the primary foreground; secondary uses info foreground. Active presses dim the control; disabled controls keep their label.
`pressed` is a compatibility hook and does not preview active dimming. Prototype child mapping belongs to its adapter.

Implementation: `text-button.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

Use `InlineTextButton` for text actions in compact section headers and transfer rows. It inherits the host typeface and supplies the inline type size, weight and semantic foreground.

`PaymentTextButton` renders the native inline brand action with its keyboard focus ring. `WalletTextButton` delegates to TextButton and preserves explicit legacy label inheritance. New wallet actions can use TextButton directly.
