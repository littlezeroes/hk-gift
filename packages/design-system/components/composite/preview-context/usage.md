# ReadOnlyPreviewContext / useReadOnlyPreview

Expose the existing read-only preview context and hook without rendering DOM. The existing implementation and screens are the source of truth.

Existing implementation states: normal, read-only-preview. These are descriptions, not new public variants.

Actual JSX calls in `app/` and `apps/`, resolved through import/re-export provenance. Every observed variant expression is retained below; dynamic values are not replaced with invented examples.

- `app/(core)/flow-preview/runtime.tsx:233` — `ReadOnlyPreviewContext.Provider value={true}` (import `@vsp/design-system/components/ui/preview-context`).

Resolved imports (including hooks, constants and re-export adapters):

- `app/(core)/flow-preview/runtime.tsx:7` — `ReadOnlyPreviewContext` from `@vsp/design-system/components/ui/preview-context`.
- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:11` — `useReadOnlyPreview` from `@vsp/design-system/components/ui/preview-context`.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

Context-only module: no DOM is created, so adding root/slot elements would change the screen tree and is prohibited.
