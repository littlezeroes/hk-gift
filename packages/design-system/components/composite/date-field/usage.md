# DateField

Use when: Enter a date through the native date picker.

Use Calendar when dates or a range must stay visible within the page.

Preserve the props and exports in `date-field.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles live in `date-field.css` and mirror the slot/state contract in `spec.json`. 

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
