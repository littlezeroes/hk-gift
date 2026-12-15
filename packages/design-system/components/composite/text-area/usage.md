# TextArea

Use when: Enter multiline text with optional helper and character count.

Use TextField for a single line; choose maxLength only when the existing counter is needed.

Preserve the props and exports in `text-area.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles live in `text-area.css` and mirror the slot/state contract in `spec.json`. 

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
