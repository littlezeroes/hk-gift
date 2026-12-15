# KeypadIos

Use when: Enter numeric digits through the shared iOS keypad.

Use native input keyboards when the flow does not already show this simulated keypad.

Preserve the props and exports in `keypad-ios.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

For the income and account form, use `FormNumberPad` with `doneLabel`, `onDone` and `onPress`. The screen positions the keypad. The component supplies its Done toolbar and home indicator.

Styles live in `keypad-ios.css` and mirror the slot/state contract in `spec.json`.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
