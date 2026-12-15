# Badge

Use when: concise status belongs next to content.
Do not use when: users must press it; use Chip.
The prototype additionally exports BadgeIndicator with existing type=label|number|dot and outline boolean; dot hides its children. Normal Badge and BadgeIndicator retain distinct dimensions.

Implementation: `badge.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

`BadgeIndicator` is part of this canonical component: `type="label|number|dot"` (default dot), optional `outline`, and children for label/number. Existing indicator classes and slots stay stable. Badge and BadgeIndicator own all styles in `badge.css`; adapters only re-export.

`badge.css` owns Badge and BadgeIndicator slots, status palettes and the optional on-surface outline.

Use `DestinationBadge` for wallet and bank recipient labels. Choose `presentation="hint"` for search suggestions and `presentation="detected"` for a recognized account. Result rows and selected recipients use the default compact presentation.

Use `ClubBadge` and `PaymentBadge` for native status pills and `PaymentBadgeIndicator` for native notification counts. These presets use Badge layout, status semantics and indicator slots. The application theme supplies the palette for its membership or payment surface.
