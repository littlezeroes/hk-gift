# FigmaEmbed

Render the existing Figma embed URL in its iframe. The existing implementation and screens are the source of truth.

Existing implementation states: default. These are descriptions, not new public variants.

No JSX consumer of this package entry was found in `app/` or `apps/`. Same-name local screen implementations are excluded. No screen variant or sample copy is invented.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

Existing numeric iframe height overrides remain accepted; the default stays 450 through size-rest-embed.
