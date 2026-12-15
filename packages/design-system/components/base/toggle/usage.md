# Toggle

Use when: a binary setting takes effect as it changes.
Do not use when: the choice needs form submission or belongs to a radio group.
Preserve the existing thumb opacity and transform transition in disabled/selected states.

Implementation: `toggle.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

The active track fades and the thumb slides using `toggle.css`. Disabled off/on thumb opacity is preserved with component exceptions.

Use `variant="recipient"` for the save-recipient setting in transfers. Use `defaultChecked` for a local preference or `checked` with `onChange` to keep it in form state.

PaymentToggle uses the VinPay settings presentation. ClubToggle uses the larger VinClub switch and dims the whole control when disabled. Both accept the same selection, label and change props as Toggle.
