# Dialog

Use when: an important decision needs a modal with one primary action and an optional secondary action.

Do not use when: content belongs in normal flow; use a bottom sheet for long content or complex selection.

Choose default, icon or image composition. Supply title and description; image and icon content remain caller-owned.
The horizontal ButtonGroup owns action styling and behavior. Dialog preserves panel-first autofocus and restores the trigger on dismissal.

The root, overlay, image, body, icon, text, title, description, footer and actions are described in `spec.json`.
`dialog.css` owns the dialog paint and spacing, including its single two-layer elevation token.

WalletDialog uses the same modal focus management and actions as Dialog. Its warning, error, info and verification treatments reuse SlotPopup. Set `intent="action"` to stack actions, `layout` to select their direction, and `footerProps.showSecondary` to control the secondary action.
