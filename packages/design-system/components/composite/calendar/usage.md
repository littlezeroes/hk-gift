# Calendar

Use when: Choose dates with the existing DayPicker modes and slots.

Use DateField when the native date picker is sufficient; keep locale and range mode in DayPicker props.

Preserve the props and exports in `calendar.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. DayPicker classNames/components/formatters overrides, locale, buttonVariant and native selection modes remain supported. Calendar cell size remains the existing 32 control. Radix dimensions and DayPicker geometry remain runtime-owned.

Styles use generated tier-2 tokens in `../../ui/inputs.css`. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
