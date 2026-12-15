# QRGraphic

Generate the existing QR SVG from supplied payload and regenerate when the document theme changes. The existing implementation and screens are the source of truth.

Existing implementation states: before-effect, generated, theme-regeneration. These are descriptions, not new public variants.

Actual JSX calls in `app/` and `apps/`, resolved through import/re-export provenance. Every observed variant expression is retained below; dynamic values are not replaced with invented examples.

- `app/(core)/(vsp)/cash-loan/external/quan-ly/qr-screen.tsx:101` — `QRGraphic payload={PAYLOAD} label={\`Mã QR chuyển khoản ${AMOUNT}\`}` (import `../../../core-wallet/flows/_qr-screens`).
- `app/(core)/(vsp)/core-wallet/flows/_qr-codes.tsx:164` — `QRGraphic payload={payload} label="Mã QR thanh toán"` (import `./_qr-screens`).
- `app/(core)/(vsp)/core-wallet/flows/_qr-codes.tsx:196` — `QRGraphic payload={payload} label="Mã QR thanh toán"` (import `./_qr-screens`).
- `app/(core)/(vsp)/core-wallet/flows/_qr-codes.tsx:306` — `QRGraphic payload={payload} label="Mã QR nhận tiền"` (import `./_qr-screens`).
- `app/(core)/(vsp)/core-wallet/flows/_qr-codes.tsx:328` — `QRGraphic payload={payload} label="Mã QR nhận tiền"` (import `./_qr-screens`).
- `app/(core)/(vsp)/core-wallet/flows/_qr-codes.tsx:357` — `QRGraphic payload={payload} label="Mã QR nhận tiền"` (import `./_qr-screens`).

Resolved imports (including hooks, constants and re-export adapters):

- `app/(core)/(vsp)/cash-loan/external/quan-ly/qr-screen.tsx:22` — `QRGraphic` from `../../../core-wallet/flows/_qr-screens`.
- `app/(core)/(vsp)/core-wallet/flows/_qr-codes.tsx:38` — `QRGraphic` from `./_qr-screens`.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

`ScannerFinder` draws the camera opening and source corner artwork. Place `ScannerControls` in the content region and pass the network-info and upload actions from the controller.
