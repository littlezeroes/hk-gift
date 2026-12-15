# ReceiptStatus

Render the existing status glyph, supplied receipt title and amount. The shipped code is the source of truth; no variants or content are added.

Existing states in code: success, pending, failed.

No direct call site importing this package/prototype entry was found in `app/` or `apps/`. Same-name local screen components are excluded. The contract records the existing implementation; there is no invented screen example or sample copy.

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.
