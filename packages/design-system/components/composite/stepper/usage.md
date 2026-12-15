# Stepper

Use when: Show read-only progress through a sequence of steps.

Use Tab for user-controlled navigation. Stepper stays read-only.

Preserve the props and exports in `stepper.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Read-only steps/current with numbers/labeled variants; current index remains clamped. Existing progress-active custom property remains a compatibility override.

Styles live in `stepper.css` and mirror the slot/state contract in `spec.json`.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
