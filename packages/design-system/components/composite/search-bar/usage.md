# SearchBar

Use when: Enter and clear a search query.

Transfer sheets use appearance `transfer-compact` or `transfer-recipient` to preserve their compact search controls. Use TextField for form values. Search clear resets the query and runs the existing onClear callback.

Preserve the props and exports in `search-bar.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Prototype trailing, measured action width, glass material and GlassSearchBar remain supported. The existing glass material belongs to Batch C and is not migrated here. Caller capture handlers retain their original order.

Styles live in `search-bar.css` and mirror the slot/state contract in `spec.json`. 

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
