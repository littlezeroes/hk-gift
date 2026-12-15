# Separator

Use when: content needs a plain horizontal or vertical boundary.
Do not use when: the line needs a centered label; use Divider.
Radix owns separator semantics; decorative controls whether it appears in the accessibility tree.

Implementation: `separator.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.
