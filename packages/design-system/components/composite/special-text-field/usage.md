# SpecialTextField

Use when: Enter formatted currency, phone or card digits in the existing amount view.

Use TextField for free-form text. Keep amount-formatting responsibility in this control.

Preserve the props and exports in `special-text-field.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Preserves digit filtering, currency/phone/card formatting, controlled/uncontrolled values, resize-based font fitting and preview forceFocus. The amount variant uses a directly visible, content-sized input and supports currencySymbol. The local native-text wrapper preserves Text markup/metrics without depending on the legacy Text implementation.

Styles live in `special-text-field.css` and follow the slot/state contract. The measured fit ratio is a runtime input to the value slot; typography, colors and geometry remain in CSS.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
