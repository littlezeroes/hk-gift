# Card

Use when: group related content and optional media, heading and actions on a surface.

Do not use when: the content has no meaningful grouping.

Padding md uses the existing compact card inset; lg uses the existing regular inset. Media bleeds by the selected padding. Keep click/Enter/Space activation unchanged.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `card.tsx` and `card.css`. Contract: `spec.json`. The existing radius, primary/secondary fills and border remain semantic defaults. Padding controls the matching media bleed. Header/footer components retain their exported APIs and caller style hooks; pressable cards keep click, Enter and Space activation.

SectionedCard is the bordered, raised surface used by VinPay and VinClub. Compose its header, content, and footer with the SectionedCardHeader, SectionedCardContent, and SectionedCardFooter exports. The root owns the vertical spacing. Each section owns its horizontal inset. Use SectionedCardAction in the header to reserve a trailing column.

Use `WalletActionCard` for pressable wallet notices, featured links, compact service rows, summaries and carousel cards. The component owns its container, leading artwork, title and description. Put custom account figures or product content in the children slot.
