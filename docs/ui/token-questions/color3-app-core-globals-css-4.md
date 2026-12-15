# Colour packet color3-app-core-globals-css-4

The following aliases remain on their original primitives. A single alias is shared by different purposes, so assigning one purpose-specific semantic token to it would misrepresent at least one use. Splitting the call sites is outside this packet's permitted files. Values remain unchanged.

- `--color-indigo-500`: upstream Duo button uses it for both button background and text (`app/(vinpay)/vinclub/tet-2027/duo-kit/upstream/button.tsx.txt`).
- `--color-purple-100`: VinWonders benefit and story backgrounds, perk background, ride artwork, and Revolut theme hero gradient.
- `--color-purple-300`: search glow and orbiting border gradients, plus the member wallet action icon border gradient.
- `--color-purple-400`: driver-care offer icon accent, Duo aura and glow, and events background glow.
- `--color-purple-500`: Revolut theme hero and metal gradients.
- `--color-purple-600`: story thumbnail gradient and Revolut theme hero gradient.
- `--color-purple-950`: Revolut theme hero and metal gradients and sheet background.

Resolve by splitting the aliases at their call sites into tokens named for each actual purpose, after those files are in scope. Gradient stops and effects need separate purpose tokens where they serve different roles.
