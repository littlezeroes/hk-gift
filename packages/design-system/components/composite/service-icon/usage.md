# ServiceIcon

Render the existing host-styled decorative service glyph. The shipped code is the source of truth; no variants or content are added.

Existing states in code: outline, duotone.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(vinpay)/ui-templates/sumeria/vsp/service-glyph.tsx:12` — `ServiceIcon treatment={treatment}` (import `@vsp-dls/service-icon`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `treatment={treatment}` — `app/(vinpay)/ui-templates/sumeria/vsp/service-glyph.tsx:12`.

The `@vsp-dls/` screen import resolves through `apps/vinclub/home-kit/react/`; that exact duplicate prototype module now re-exports this implementation. The package `src/react-dom/` and old `ui/` paths remain compatibility exports. Existing host selectors and their styling remain owned by the host.

ServiceGlyph in wallet-service-glyph.tsx maps the wallet service key to the shared outline or duotone artwork.
