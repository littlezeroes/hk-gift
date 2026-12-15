# Input

Use when: Render a native single-line form control.

Use TextField for a floating label and helper/error text; use TextArea for multiple lines.

Preserve the props and exports in `input.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles live in `input.css` and mirror `spec.json` with Semantic and component Exception tokens. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
