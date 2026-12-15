# BankLinkScope / LinkedAccountCard

Render the existing issuer shader account card and bank-link scope. The shipped code is the source of truth; no variants or content are added.

Existing states in code: default, pending-unlink, menu-present, menu-absent.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:70` — `BankLinkScope ` (import `@vsp/design-system/components/ui/linked-account-card`).
- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:443` — `LinkedAccountCard bank={wallet ? "VinPay" : bank} logo={wallet ? <Identity name="VinPay" /> : <BankLogo name={bank} size={26} />} label={wallet ? "Ví VinPay" : \`${row.kind} ${bank}\`} value={wallet ? "120.000.000đ" : \`****${row.last}\`} pending={pendingUnlink} onMenu={wallet ? undefined : () => setMenu(true)}`(import`@vsp/design-system/components/ui/linked-account-card`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `Existing default composition` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:70`.
- `size={26}; pending={pendingUnlink}` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:443`.

Looks off, kept as is: the shader previously injected `themes.light` even in dark/GSM hosts. VinPay and fallback shader accents retain those light values through dedicated semantic modes; bank accents retain the issuer palettes.
