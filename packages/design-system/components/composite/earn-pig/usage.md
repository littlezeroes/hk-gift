# EarnPig

Render the shipped pig and three staggered falling coin images. The existing implementation and screens are the source of truth.

Existing implementation states: animated, reduced-motion. These are descriptions, not new public variants.

Actual JSX calls in `app/` and `apps/`, resolved through import/re-export provenance. Every observed variant expression is retained below; dynamic values are not replaced with invented examples.

- `app/(core)/driver-care/activate/wallet-unpack/WalletUnpackWelcome.tsx:106` — `EarnPig size={112}` (import `@vsp/design-system/components/ui/earn-pig`).
- `app/(core)/(vsp)/sinhloi/activate/page.tsx:56` — `EarnPig size={79}` (import `@vsp/design-system/components/ui/earn-pig`).

Resolved imports (including hooks, constants and re-export adapters):

- `app/(core)/driver-care/activate/wallet-unpack/WalletUnpackWelcome.tsx:9` — `EarnPig` from `@vsp/design-system/components/ui/earn-pig`.
- `app/(core)/(vsp)/sinhloi/activate/page.tsx:13` — `EarnPig` from `@vsp/design-system/components/ui/earn-pig`.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

Existing numeric size overrides remain accepted; defaults use generated semantic sizes. Image width/height attributes remain numeric for the native image API.
