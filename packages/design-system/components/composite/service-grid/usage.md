# ServiceGrid

Render the existing host-styled service grid and payment count. The shipped code is the source of truth; no variants or content are added.

Existing states in code: default.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:612` — `ServiceGrid count={total}` (import `@vsp-dls/service-grid`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `Existing default composition` — `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:612`.

The `@vsp-dls/` screen import resolves through `apps/vinclub/home-kit/react/`; that exact duplicate prototype module now re-exports this implementation. The package `src/react-dom/` and old `ui/` paths remain compatibility exports. Existing host selectors and their styling remain owned by the host.

Use `ServiceShortcut` for the icon-and-label actions in wallet service grids. Supply the actual service artwork. Tile, compact and round treatments retain the size, shape and caption of the existing grid.

WalletServiceItem exposes grid, row, summary, list and rail-all presentations. Use WalletBentoService for hero, wide or small artwork with an optional badge and pressed state. The caller owns service routing and data.
