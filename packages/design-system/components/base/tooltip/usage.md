# Tooltip

Use when: short supplemental text explains a trigger.
Do not use when: information is required to complete the task or content needs interactive actions.
Provider delay defaults to zero. Radix owns live positioning, dismissal and focus semantics. Inert preview retains its existing clamped positioning and controlled/default-open visibility; light tone stays contextual white/black.

Implementation: `tooltip.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

`tooltip.css` owns content, arrow, side/alignment placement and enter/exit motion. Dynamic anchor names and measured preview coordinates remain runtime values. Radix owns live positioning and dismissal.
