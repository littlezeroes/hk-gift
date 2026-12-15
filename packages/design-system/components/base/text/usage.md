# Text

Render the existing polymorphic text element with its named typography and color. The existing implementation and screens are the source of truth.

Existing implementation states: default. These are descriptions, not new public variants.

No JSX consumer of this package entry was found in `app/` or `apps/`. Same-name local screen implementations are excluded. No screen variant or sample copy is invented.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

All 23 existing TextToken names remain accepted. The code maps the legacy color alias by its resolved value in all three modes: for example `foregroundOnBrand` keeps the shipped inverse white/black behavior rather than adopting a different brand label color. Caller `style` continues to override defaults.
