# Dropdown

Use when: Choose an option from a labeled dropdown field.

Use Select for low-level Radix composition or SelectBox for always-visible options.

Preserve the props and exports in `dropdown.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles live in `dropdown.css` and mirror the slot/state contract in `spec.json`. 

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
