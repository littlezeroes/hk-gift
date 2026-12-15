# Chip

Use when: a compact filter or selection can be toggled or dismissed.
Do not use when: an element communicates passive status; use Badge.
Keep onClick then onPress order; closing stops propagation and only calls onClose. The existing close span has tabIndex=-1; no new keyboard behavior is introduced.

Implementation: `chip.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

Chip owns slot layout, variants and focus rings in `chip.css`; the close action still stops propagation.

Use the surface presentation for a filter chip placed on a page. Its selected fill and text use the page foreground and background. A supplied closeIcon keeps the artwork of an existing dismiss action in the component-owned close slot.

`MembershipFilterChip` owns the compact VinClub feed filter styling and uses the membership host theme. Its `selected` prop updates the pressed state.
