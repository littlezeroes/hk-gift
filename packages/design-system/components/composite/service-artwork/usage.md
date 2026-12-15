# ServiceArtwork

Render the existing paired VSP/GSM service images selected by the existing name aliases. The existing implementation and screens are the source of truth.

Existing implementation states: vsp, gsm. These are descriptions, not new public variants.

Actual JSX calls in `app/` and `apps/`, resolved through import/re-export provenance. Every observed variant expression is retained below; dynamic values are not replaced with invented examples.

- `app/(core)/(vsp)/sinhloi/_history-data.tsx:15` — `ServiceArtwork name="saving"` (import `@vsp/design-system/components/ui/service-artwork`).
- `app/(core)/(vsp)/sinhloi/intro/earn-onboarding.tsx:71` — `ServiceArtwork name="saving" size={82}` (import `@vsp/design-system/components/ui/service-artwork`).
- `app/(core)/(vsp)/sinhloi/result/[type]/page.tsx:74` — `ServiceArtwork name="saving"` (import `@vsp/design-system/components/ui/service-artwork`).

Resolved imports (including hooks, constants and re-export adapters):

- `app/(core)/(vsp)/sinhloi/_history-data.tsx:2` — `ServiceArtwork` from `@vsp/design-system/components/ui/service-artwork`.
- `app/(core)/(vsp)/sinhloi/intro/earn-onboarding.tsx:10` — `ServiceArtwork` from `@vsp/design-system/components/ui/service-artwork`.
- `app/(core)/(vsp)/sinhloi/result/[type]/page.tsx:6` — `ServiceArtwork` from `@vsp/design-system/components/ui/service-artwork`.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

`service-visual.ts` beside this implementation preserves the URL roots, service aliases and version query strings. Its URL helpers are also imported independently by screens.

Existing numeric size overrides remain accepted; defaults use generated semantic sizes. Image width/height attributes remain numeric for the native image API.
