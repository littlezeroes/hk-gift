# Tabs

Use when: Compose the existing Radix tabs and list variants.

Use Tab for the product scrolling tab bar. This primitive family owns Radix panel association and keyboard behavior.

Preserve the props and exports in `tabs.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles use generated tier-2 tokens in `../../ui/inputs.css`. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
