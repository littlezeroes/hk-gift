# Command / CommandDialog / CommandInput / CommandList / CommandEmpty / CommandGroup / CommandSeparator / CommandItem / CommandShortcut

Render the existing cmdk command primitives and Radix dialog composition. The existing implementation and screens are the source of truth.

Existing implementation states: default, dialog-closed, dialog-open, empty, selected, disabled. These are descriptions, not new public variants.

No JSX consumer of this package entry was found in `app/` or `apps/`. Same-name local screen implementations are excluded. No screen variant or sample copy is invented.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

Existing CommandDialog English defaults and Close label remain exactly as implemented; they are not presented as shipped screen sample copy. Native cmdk and Radix own filtering, focus and selection.
