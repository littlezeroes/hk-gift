# VisualArtwork

Render the existing approved illustration or empty-state asset and its available GSM counterpart. The existing implementation and screens are the source of truth.

Existing implementation states: vsp, gsm-counterpart-present, alt-present, decorative. These are descriptions, not new public variants.

Actual JSX calls in `app/` and `apps/`, resolved through import/re-export provenance. Every observed variant expression is retained below; dynamic values are not replaced with invented examples.

- `app/(core)/driver-care/activate/vinclub-flow.tsx:102` — `VisualArtwork asset={asset} size={200}` (import `@vsp/design-system/components/ui/visual-artwork`).
- `app/(core)/driver-care/activate/vinclub-flow.tsx:151` — `VisualArtwork asset="illustration--voucher-vinwonders" size={104}` (import `@vsp/design-system/components/ui/visual-artwork`).

Resolved imports (including hooks, constants and re-export adapters):

- `app/(core)/driver-care/activate/vinclub-flow.tsx:20` — `VisualArtwork` from `@vsp/design-system/components/ui/visual-artwork`.
- `app/(core)/driver-care/activate/vinclub-flow.tsx:20` — `VisualKey` from `@vsp/design-system/components/ui/visual-artwork`.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

`visual-sources.ts` beside this implementation preserves every existing asset URL and VisualKey, with a compatibility re-export at the old map path.

Existing numeric size overrides remain accepted; defaults use generated semantic sizes. Image width/height attributes remain numeric for the native image API.
