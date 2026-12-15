# Label

Use when: a compact status requires the existing smooth-corner label treatment.
Do not use when: the element is a form field label or an action.
Explicit type wins over the legacy variant alias. ResizeObserver measures the background; radius comes from the semantic CSS token.

Implementation: `label.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

`label.css` owns appearance colors and fallback fill. ResizeObserver still measures the SVG squircle background; explicit type wins over variant.
