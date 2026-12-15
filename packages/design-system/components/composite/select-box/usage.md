# SelectBox

Use when: Toggle a card-shaped option with caller-owned content.

Use Select or Dropdown for long option lists. Keep arbitrary option content in the existing children slot.

Preserve the props and exports in `select-box.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Caller content and radius compatibility, controlled/uncontrolled selection, prevented-click behavior, selected indicator and original exported check asset remain unchanged.

Styles live in `select-box.css` and mirror the slot/state contract in `spec.json`. The content slot hook stays on both caller content and the corner marker for existing screen selectors.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.

Use `appearance="seat"` for numbered cells in a seating plan. Pass the seat identifier as its accessible label, `selected` for a held seat and `disabled` for an unavailable seat.
