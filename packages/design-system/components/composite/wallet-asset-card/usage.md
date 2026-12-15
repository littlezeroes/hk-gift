# WalletAssetCard

Render the existing host-styled polymorphic wallet asset container. The shipped code is the source of truth; no variants or content are added.

Existing states in code: div, button, children, default-content.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1358` — `WalletAssetCard as="button" key={id} className={\`vh-card vh-card-${id} vh-sheet-card\`} data-member-tier={id==="vpoint"?membershipTier:undefined} aria-current={walletCard === id || undefined} style={{ "--i": i, "--n": all.length } as React.CSSProperties} onPress={event => { if (isV15) pickCard(id,event.currentTarget); else if (id === "earn") { setStackOpen(false); showEarn() } else pickCard(id as "balance" | "vpoint", event.currentTarget) }}`(import`@vsp-dls/wallet-asset-card`).
- `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1392` — `WalletAssetCard as={isV15?"button":"div"} aria-label={isV15?"Xem VPoint":undefined} className="vh-card vh-card-vpoint" data-member-tier={membershipTier}` (import `@vsp-dls/wallet-asset-card`).
- `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1393` — `WalletAssetCard as="button" key={\`earn-${anim}\`} className="vh-card vh-card-earn" data-earning={(earnOn && earnAmount > 0) || undefined} aria-label={isV15?(!(earnOn && earnAmount > 0)?"Bật sinh lời":"Xem Sinh lời"):undefined} onPress={()=>showEarn()}`(import`@vsp-dls/wallet-asset-card`).
- `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1394` — `WalletAssetCard key={\`balance-${anim}\`} className="vh-card vh-card-balance" role={isV15?"button":undefined} tabIndex={isV15?0:undefined} aria-label={isV15?"Xem tài khoản chính":undefined}`(import`@vsp-dls/wallet-asset-card`).
- `app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:126` — `WalletAssetCard as={card.id==="earn"?"div":"button"} role="tab" tabIndex={0} onKeyDown={event=>{if(card.id==="earn"&&event.target===event.currentTarget&&(event.key==="Enter"||event.key===" ")){event.preventDefault();if(i!==index)goTo(i);else if(card.cta)close(card.cta.onPress)}}} aria-selected={i===index} className="wd-card" data-kind={card.id} data-art={card.art?"":undefined} onPress={()=>i===index?(card.cta?close(card.cta.onPress):undefined):goTo(i)}` (import `@vsp-dls/wallet-asset-card`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `as="button"; as; as` — `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1358`.
- `as={isV15?"button":"div"}` — `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1392`.
- `as="button"` — `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1393`.
- `Existing default composition` — `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1394`.
- `as={card.id==="earn"?"div":"button"}` — `app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:126`.

The `@vsp-dls/` screen import resolves through `apps/vinclub/home-kit/react/`; that exact duplicate prototype module now re-exports this implementation. The package `src/react-dom/` and old `ui/` paths remain compatibility exports. Existing host selectors and their styling remain owned by the host.

WalletArtwork renders the native artwork element. Its kind selects the original silhouette, inset or pseudo-element corner treatment. The host supplies content and positioning.
