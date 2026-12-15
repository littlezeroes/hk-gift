# InputCaret

Use when: an inert review canvas must show a caret without input focus.
Do not use when: an interactive input already supplies its native caret.
The hidden mirror uses inherited type; the decorative overlay remains aria-hidden and never starts a timer.

Implementation: `input-caret.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.
