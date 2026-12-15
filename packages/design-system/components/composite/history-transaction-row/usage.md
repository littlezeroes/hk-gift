# HistoryTransactionRow

Render the existing wallet transaction row with status badge, amount and supplied artwork. The shipped code is the source of truth; no variants or content are added.

Existing states in code: success, pending, failed, incoming, v2-art, ride-art, custom-glyph.

No direct call site importing this package/prototype entry was found in `app/` or `apps/`. Same-name local screen components are excluded. The contract records the existing implementation; there is no invented screen example or sample copy.

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Audit note: the similarly named wallet/receipt components in screen-local `_parts.tsx`, `_history-screens.tsx`, and `registry/blocks` are separate implementations. They are not evidence that this package export is used; those screens and components are unchanged.
