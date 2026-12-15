# SegmentTab

Use when: Switch between existing controlled segmented options.

Use Tab for longer horizontally scrolling labels. Keep value and onChange controlled by the current flow.

Preserve the props and exports in `segment-tab.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles use generated tier-2 tokens in `segment-tab.css`. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.

Use `appearance="camera"` over the QR camera feed. The selected option owns its ink and fill. The screen owns where it docks.
