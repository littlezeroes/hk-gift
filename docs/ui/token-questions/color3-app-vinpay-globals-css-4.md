# Color packet color3-app-vinpay-globals-css-4: unresolved roles

The following aliases remain unchanged to preserve values: each is shared by distinct purposes and cannot safely be assigned one purpose-specific token without migrating its consumers.

- `--color-purple-100`: VinWonders benefit and story backgrounds, perk decoration, event art, and Revolut hero gradient stops.
- `--color-purple-300`: idle-search glow and border gradient stops, and member-wallet icon border gradient stop.
- `--color-purple-400`: Driver Care offer accents, event background glow, and Duo aura gradient and shadow.
- `--color-purple-600`: Revolut hero gradient and balance-story thumbnail gradient.

Resolve by moving each use to its own role token when those consumers are in scope; do not infer one role from a shared palette value.
