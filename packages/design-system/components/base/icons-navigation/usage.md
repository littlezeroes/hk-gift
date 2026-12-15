# HomeStrokeIcon / HomeSolidIcon / WalletStrokeIcon / WalletSolidIcon / GiftStrokeIcon / GiftSolidIcon / AccountStrokeIcon / AccountSolidIcon / QrStrokeIcon / QrSolidIcon / navigationIcons

Expose the existing cached navigation stroke and solid artwork. The existing implementation and screens are the source of truth.

Existing implementation states: stroke, solid. These are descriptions, not new public variants.

No JSX consumer of this package entry was found in `app/` or `apps/`. Same-name local screen implementations are excluded. No screen variant or sample copy is invented.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

This is an icon data module with no DOM root. Its literal path, circle, rect, transform and stroke geometry is intentionally retained; Icon owns rendered dimensions and slots.
