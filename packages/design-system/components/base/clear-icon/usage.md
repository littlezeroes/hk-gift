# ClearIcon

Use when: an existing field clear control needs the approved solid glyph.
Do not use when: a standalone navigation close action needs an interactive target; use IconButton.
The glyph is aria-hidden; its parent owns the accessible clear action and touch target.

Implementation: `clear-icon.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

`clear-icon.css` supplies the default icon size. The glyph inherits its color and remains hidden from assistive technology; its parent owns the clear action.
