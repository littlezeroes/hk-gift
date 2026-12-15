# WalletActions

Render the existing host-styled wallet action navigation. The shipped code is the source of truth; no variants or content are added.

Existing states in code: default.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1421` — `WalletActions key={\`${headerId}-${host}-${mode}-${fresh}-${intro}-${walletCard}\`} data-count={walletActions.length} data-fresh={fresh || undefined} data-card={walletCard} aria-label={walletCard === "vpoint" ? "Thao tác VPoint" : "Thao tác ví"} items={walletActions.map(action=>({label:action.title,icon:(isV15?(action.title==="Quét QR"?<HugeiconsIcon icon={QrCodeIcon} size={24} aria-hidden/>:<Icon icon={action.icon} size={24}/>):walletCard==="vpoint"&&action.title==="Thanh toán"?<HugeiconsIcon icon={QrCodeIcon} size={24} aria-hidden/>:walletCard==="vpoint"&&action.title==="Đổi ưu đãi"?<VoucherIcon/>:walletCard==="vpoint"?<Icon icon="money-send-02" size={24}/>:<span className="vp-original-action-icon"><Icon icon={action.icon} size={24}/></span>),subtitle:walletCard==="vpoint"&&action.title==="Thanh toán"?"bằng VPoint":undefined,onPress:(fresh ? firstDeposit : action.title==="Quét QR" ? showScan : action.title==="Sinh lời"?()=>showEarn():walletCard === "vpoint" ? () => {if(action.title==="Thanh toán")setVpointHelp("guide");else if(action.title==="Đổi ưu đãi")document.querySelector(".vh-services")?.scrollIntoView({behavior:"smooth",block:"start"});else setDevNote(Date.now())} : () => showFlow(ACTION_FLOW[action.title]))}))}`(import`@vsp-dls/wallet-actions`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `mode; size={24}; size={24}; size={24}; size={24}; size={24}` — `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1421`.

The `@vsp-dls/` screen import resolves through `apps/vinclub/home-kit/react/`; that exact duplicate prototype module now re-exports this implementation. The package `src/react-dom/` and old `ui/` paths remain compatibility exports. Existing host selectors and their styling remain owned by the host.

## Membership home

Import `MembershipActionButton` and `MembershipWalletButton` from `@vsp/design-system/components/composite/wallet-actions/membership-actions`. Both render one native button and forward activation and disabled state. The wallet header receives the localized caption, balance, accessible action label, and a trailing icon. In Flutter, keep the caption above the balance and center the icon across both rows. VinClub selects its palette at the Home theme boundary. The membership CTA fills the parent width.

WalletRoundAction renders a labelled wallet shortcut. The default pocket appearance uses a compact label and supports the wallet glow. Set appearance to home for the Revolut-style home shortcut, with a strong label. Pass disabled until its callback is ready. Both appearances preserve the icon, accessible name and press callback.
