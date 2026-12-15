# Select

Use when: Choose a value through the existing Radix select primitives.

Use Dropdown for the product floating-label pattern, SelectBox for options that stay visible, and DropdownMenu for actions.

Preserve the props and exports in `select.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles use generated tier-2 tokens in `../../ui/inputs.css`. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
