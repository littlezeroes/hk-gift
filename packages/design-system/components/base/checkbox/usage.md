# Checkbox

Use when: options may be selected independently.
Do not use when: exactly one option must be active; use Radio.
Mixed state changes the mark and aria-checked without changing the existing click callback.

Implementation: `checkbox.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

Checkbox owns its selection, high-contrast, active, mixed, disabled and glyph styles in `checkbox.css`. Existing `.vsp-selection`, `.vp-checkbox` and slot hooks stay stable. Shared rules remain in `selection.css` for unmigrated Radio/Toggle only. Adapters only re-export.
