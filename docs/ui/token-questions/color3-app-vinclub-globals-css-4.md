# Color packet: VinClub globals 4

These aliases remain on their existing palette values because each is shared across different purposes. A single purpose-named token would misrepresent at least one use; splitting the uses requires changes outside this packet's allowed files.

- `--color-purple-100`: VinWonders offer backgrounds, lilac perk, ride artwork and Revolut hero gradients (`registry/features/shopping/editorial.css`, `app/(vinclub)/vinclub-home/{hierarchy.css,ref-layouts.css,v2/events.css,visual-10/revolut-20/themes.css}`). Which individual purpose tokens should replace the shared alias?
- `--color-purple-300`: search idle glow and animated border, plus member wallet action icon border (`app/(vinclub)/vinclub-home/{v2/siri-search.css,december/member-area.css}` and `packages/design-system/src/react-dom/styles/overlays/siri-search.css`). Should these stops be split by effect?
- `--color-purple-400`: Duo aura, glow and bottom light source, events background glow, and Driver Care offer accents (`app/(vinclub)/vinclub-duo/cover/cover.css`, `app/(vinclub)/vinclub-home/{events.css,v2/events.css}`, `app/(core)/driver-care/_icon-surfaces.module.css`). Which purpose should each use carry?
- `--color-purple-600`: Revolut hero gradient and balance story thumbnail/background/border gradients (`app/(vinclub)/vinclub-home/{visual-10/revolut-20/themes.css,v2/december/home-content-tabs.css}` and `packages/design-system/src/react-dom/styles/overlays/home-content-tabs.css`). Should the hero and story stops be separate tokens?
