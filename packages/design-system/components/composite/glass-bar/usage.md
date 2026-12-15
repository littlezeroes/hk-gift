# GlassBar

Use for persistent primary navigation. Each item has a Hugeicons Stroke icon and a short label. Selected icon and label use the primary foreground; other items use secondary foreground. Selection has no background or moving thumb.

The optional main action sits between the two item pairs. Supply a Hugeicons Solid icon. Hug keeps fixed-width positions; Fill shares the available bar width equally. Both support presence or absence of the main action. The home indicator appears below the bar by default; false reserves the native safe area, and auto hides the preview indicator on mobile hosts.

`HomeGlassBar` preserves the value/onChange compatibility API and optional animated main background; `GlassBar` accepts activeItem/onItemChange. Arrow keys and Home/End move through navigation tabs, skipping the independent main-action button.

Contract: `spec.json`; implementation: `glass-bar.tsx` and own `glass-bar.css`. Shared glass-surface material stays in its existing module so unrelated surfaces retain their rendering.

Use `WalletGlassBar` or `PaymentGlassBar` on existing floating native menus. They share compact item, active icon, caption and central-action slots. The active item exposes `aria-current="page"`. Wallet supports its optional bottom content fade; the action stays in the middle when there are an odd number of destinations.
