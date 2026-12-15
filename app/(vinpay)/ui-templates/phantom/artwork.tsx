import { useId } from "react";

type ArtProps = { size?: number | string; className?: string };
export type PhantomAsset = "solana" | "ethereum" | "bitcoin" | "usdt" | "hype" | "xrp" | "base" | "sui" | "polygon" | "monad" | "cash";

/* Editable vector reconstruction of the selected 19 October Phantom references.
 * Illustration colors are product artwork tokens, intentionally independent of UI mode.
 * Geometry is drawn here; no screenshot or raster artwork is embedded. */
const art = {
  ink: "var(--ph-art-ink)", dark: "var(--ph-art-dark)", white: "var(--ph-art-white)",
  yellow: "var(--ph-art-yellow)", orange: "var(--ph-art-orange)", mint: "var(--ph-art-mint)",
  sky: "var(--ph-art-sky)", cream: "var(--ph-art-cream)", purple: "var(--ph-art-purple)",
  purpleDark: "var(--ph-art-purple-dark)",
};

function GhostShape() {
  return <><path d="M5 34C5 20 13 5 25 5c8 0 12 6 12 14 0 7-4 13-8 13-2 0-3-2-2-5-3 5-6 8-9 8-3 0-4-2-2-6-4 5-8 9-10 7-1 0-1-1-1-2Z"/><ellipse cx="25" cy="17" rx="2" ry="3" fill={art.ink}/><ellipse cx="32" cy="16" rx="2" ry="3" fill={art.ink}/></>;
}

export function PhantomLogo({size=32,className,wordmark=false}:{wordmark?:boolean}&ArtProps) {
  return <svg width={wordmark?(typeof size==="number"?size*4.9:"100%"):size} height={size} className={className} viewBox={wordmark?"0 0 196 40":"0 0 40 40"} fill="currentColor" aria-hidden="true"><GhostShape/>{wordmark&&<text x="43" y="29" fontFamily="Inter,Arial,sans-serif" fontSize="28" fontWeight="750" letterSpacing="-1.4">phantom</text>}</svg>;
}

export function AccountAvatar({size=40,className}:ArtProps) {
  const id="ph-avatar-"+useId();
  return <svg width={size} height={size} className={className} viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id={id}><circle cx="20" cy="20" r="20"/></clipPath></defs><g clipPath={`url(#${id})`}><circle cx="20" cy="20" r="20" fill="var(--ph-art-avatar-bg)"/><path d="M4 39C9 29 15 17 22 17c7-1 12 9 12 23Z" fill={art.cream}/><path d="m12 7 1.5 4.5L18 13l-4.5 1.5L12 19l-1.5-4.5L6 13l4.5-1.5Zm15 1 .8 2.5 2.7.7-2.7.9L27 16l-.9-3.9-2.6-.9 2.6-.7Z" fill={art.yellow}/><path d="M30 12c3 1 5 4 5 8" fill="none" stroke={art.yellow} strokeWidth="3" strokeLinecap="round"/><g transform="rotate(-20 27 26)"><ellipse cx="24" cy="26" rx="3.2" ry="3.7" fill={art.purpleDark}/><ellipse cx="31.5" cy="26" rx="3.2" ry="3.7" fill={art.purpleDark}/><ellipse cx="24.5" cy="25.7" rx="2.8" ry="3.4" fill={art.purple}/><ellipse cx="32" cy="25.7" rx="2.8" ry="3.4" fill={art.purple}/><path d="m22.8 24.6 2.8-.6m-2.8 2 2.8-.6m4.4-.8 2.8-.6m-2.8 2 2.8-.6" stroke={art.cream} strokeWidth=".55"/><path d="M27 26h2" stroke={art.purpleDark} strokeWidth="1"/></g></g></svg>;
}

export function AssetIcon({asset,size=37,className}:{asset:PhantomAsset}&ArtProps) {
  const id="ph-asset-"+useId();
  return <svg width={size} height={size} className={className} viewBox="0 0 40 40" aria-hidden="true">
    {asset==="solana"&&<><defs><linearGradient id={id} x1="30" y1="7" x2="10" y2="34" gradientUnits="userSpaceOnUse"><stop stopColor="var(--ph-art-sol-green)"/><stop offset="1" stopColor="var(--ph-art-sol-purple)"/></linearGradient></defs><circle cx="20" cy="20" r="20" fill="var(--ph-art-black)"/><path d="M11.8 10.3a1 1 0 0 1 .7-.3h20.1c.7 0 1 .8.5 1.3l-4.3 4.3a1 1 0 0 1-.7.3H8c-.7 0-1-.8-.5-1.3Zm0 13.8a1 1 0 0 0 .7.3h20.1c.7 0 1-.8.5-1.3l-4.3-4.3a1 1 0 0 0-.7-.3H8c-.7 0-1 .8-.5 1.3Zm0 5.6a1 1 0 0 1 .7-.3h20.1c.7 0 1 .8.5 1.3L28.8 35a1 1 0 0 1-.7.3H8c-.7 0-1-.8-.5-1.3Z" transform="translate(0 -2)" fill={`url(#${id})`}/></>}
    {asset==="ethereum"&&<><path d="M20 2 9 21l11-5Z" fill="var(--ph-art-eth-light)"/><path d="m20 2 11 19-11-5Z" fill="var(--ph-art-eth-mid)"/><path d="m9 21 11 6V16Z" fill="var(--ph-art-eth-mid)"/><path d="m31 21-11 6V16Z" fill="var(--ph-art-eth-dark)"/><path d="m9 23 11 15V29Z" fill="var(--ph-art-eth-light)"/><path d="M31 23 20 38v-9Z" fill="var(--ph-art-eth-mid)"/></>}
    {asset==="bitcoin"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-bitcoin)"/><g transform="rotate(14 20 20)" fill={art.white}><path d="M13 9h11c9 0 10 10 3 12 8 2 6 12-2 12H13v-4h3V13h-3Zm8 4v6h3c4 0 4-6 0-6Zm0 10v6h4c4 0 4-6 0-6Z"/><path d="M18 5h3v5h-3Zm6 0h3v5h-3ZM18 32h3v5h-3Zm6 0h3v5h-3Z"/></g></>}
    {asset==="usdt"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-tether)"/><path d="M9 9h22v5h-8v17h-6V14H9Z" fill={art.white}/><path d="M33 18c0 2-6 3-13 3S7 20 7 18s6-3 13-3 13 1 13 3Zm-3 0c0-1-5-2-10-2s-10 1-10 2 5 2 10 2 10-1 10-2Z" fill={art.white}/></>}
    {asset==="hype"&&<path d="M4 21C4 5 14 5 18 16c1 3 3 3 4 0C26 5 36 5 36 21s-10 16-14 5c-1-3-3-3-4 0C14 37 4 37 4 21Z" fill="var(--ph-art-hype)"/>}
    {asset==="xrp"&&<path d="M7 9h5l6 6c1 1 3 1 4 0l6-6h5L24 19c-2 2-6 2-8 0Zm0 22h5l6-6c1-1 3-1 4 0l6 6h5L24 21c-2-2-6-2-8 0Z" fill={art.white}/>}
    {asset==="base"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-base)"/><path d="M7 19h26v3H7Z" fill={art.white}/></>}
    {asset==="sui"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-sui)"/><path d="M20 6c-3 5-10 11-10 17a10 10 0 0 0 20 0c0-6-7-12-10-17Zm-4 14c0 5 8 5 8 10" fill="none" stroke={art.white} strokeWidth="2" strokeLinecap="round"/></>}
    {asset==="polygon"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-polygon)"/><path d="m12 17 5-3 5 3v6l-5 3-5-3Zm10 0 5-3 5 3v6l-5 3-5-3" fill="none" stroke={art.white} strokeWidth="2.5" strokeLinejoin="round"/></>}
    {asset==="monad"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-monad)"/><path d="M10 12c2-4 13-7 17-4s7 14 4 18-14 7-18 4-7-14-3-18Zm5 3c-2 3 0 9 2 10s8-1 9-3-1-8-3-9-6 0-8 2Z" fill={art.white}/></>}
    {asset==="cash"&&<><circle cx="20" cy="20" r="20" fill="var(--ph-art-cash)"/><path d="M10 14h20v13H10Z" fill={art.white}/><circle cx="20" cy="20.5" r="4" fill="var(--ph-art-cash)"/></>}
  </svg>;
}

export function ProfileEmptyArtwork({className}:ArtProps) {
  return <svg className={className} width="108" height="108" viewBox="0 0 120 120" aria-hidden="true"><path d="M20 104c15-11 23-25 26-42" fill="none" stroke={art.purpleDark} strokeWidth="9" strokeLinecap="round"/><path d="m18 28 33 21c3 2 2 5-1 6l-14 3-9 16c-2 3-5 2-5-1l-6-40c-1-4 0-6 2-5Z" fill={art.purple}/><path d="m46 8 10 7 14-3-7 12 2 14-12-7-13 3 6-13-3-10c-1-3 0-4 3-3Z" fill="var(--ph-art-avatar-bg)"/><path d="m99 8-6 42-9-5-16 24 6-40 10 3Z" fill={art.yellow}/><path d="m51 78 21 21m0-21-21 21" stroke={art.orange} strokeWidth="8" strokeLinecap="square"/><path d="m90 60 5-5c3-3 7-3 10 0l12 12c3 3 3 7 0 10l-9 9c-3 3-6 4-9 1l-7-4-7-1 6-7-3-3c-3-3-2-7 2-12Z" fill={art.sky}/></svg>;
}

export function WelcomeArtwork({className}:ArtProps) {
  return <svg width="100%" height="100%" className={className} viewBox="0 0 350 335" role="img" aria-label="Phantom crypto and markets illustration">
    <path d="M82 100C88 59 118 9 148 9c25 0 37 25 37 58Z" fill={art.purple}/><ellipse cx="140" cy="42" rx="5" ry="7" transform="rotate(-20 140 42)" fill={art.ink}/><ellipse cx="156" cy="36" rx="5" ry="7" transform="rotate(-20 156 36)" fill={art.ink}/>
    <path d="M75 122C93 73 141 47 201 64" fill="none" stroke={art.dark} strokeWidth="12" strokeLinecap="round"/>
    <circle cx="164" cy="151" r="88" fill={art.ink}/><path d="m91 195 19-24 23 26 27-47 18 21 38-66m-33 10 34-12 11 34" fill="none" stroke={art.mint} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="m250 24 5 19 24-5-10 15 18 4-25 8-6 18-10-16-15 4-1-13-24-7 16-4-4-10 17 8 12-29Z" fill={art.yellow}/>
    <path d="m52 115 5 11 14-1-10 9 4 12-13-6-11 7 3-13-8-10 13 1Z" fill={art.orange}/>
    <ellipse cx="285" cy="116" rx="30" ry="42" transform="rotate(14 285 116)" fill={art.ink}/><g transform="translate(260 80) rotate(14 20 35)"><AssetIcon asset="solana" size={52}/></g>
    <circle cx="280" cy="197" r="49" fill={art.ink}/><path d="M270 173v40m24-35v31" stroke={art.orange} strokeWidth="4" strokeLinecap="round"/><rect x="262" y="178" width="16" height="31" rx="4" fill={art.orange}/><path d="M294 178v35" stroke={art.mint} strokeWidth="4" strokeLinecap="round"/><rect x="286" y="183" width="16" height="22" rx="4" fill={art.mint}/>
    <g transform="translate(23 177) rotate(-8 19 25)"><ellipse cx="23" cy="23" rx="20" ry="25" fill={art.dark}/><AssetIcon asset="bitcoin" size={42}/></g>
    <circle cx="91" cy="272" r="43" fill={art.dark}/><circle cx="91" cy="272" r="39" fill={art.orange}/><g stroke={art.ink} strokeWidth="3.5" fill="none"><path d="M53 277c34 12 47-12 26-42m-22 12c21 36 44 45 68 47M62 301c20-7 42-30 55-55m-17 63c-6-28 10-36 30-29"/></g>
    <g transform="rotate(-14 167 276)"><ellipse cx="165" cy="276" rx="7" ry="17" fill={art.dark}/><ellipse cx="168" cy="276" rx="5" ry="17" fill="var(--ph-art-tesla)"/><path d="M165 269q3-2 6 0m-3 0v16" stroke={art.white} strokeWidth="1.5" fill="none"/></g>
    <path d="M192 302c3-19 2-34 21-45 25-15 54 1 54 25 0 24-22 30-43 30l-34 2Z" fill={art.mint}/><path d="M218 273h28m-28 14h18" stroke="var(--ph-art-black)" strokeWidth="5" strokeLinecap="round"/>
  </svg>;
}

export function PerpsArtwork({className}:ArtProps) {
  const id="ph-perps-"+useId();
  return <svg width="100%" height="100%" className={className} viewBox="0 0 350 265" role="img" aria-label="Long and short positions balanced on a fulcrum"><defs><linearGradient id={id}><stop offset=".49" stopColor={art.orange}/><stop offset=".49" stopColor="var(--ph-art-perps-green)"/></linearGradient></defs><path d="m175 156-36 63h72Z" fill={art.purple}/><path d="M175 196c-5-7-9-10-13-8-8 4-4 16 3 12l20-12c7-4 11 8 3 12-4 2-8-1-13-8" fill="none" stroke={art.ink} strokeWidth="4"/><rect x="20" y="143" width="310" height="21" rx="6" transform="rotate(-9 20 143)" fill={`url(#${id})`}/><rect x="14" y="94" width="81" height="35" rx="8" fill={art.orange}/><rect x="256" y="52" width="81" height="35" rx="9" fill="var(--ph-art-perps-green)"/><text x="54" y="119" textAnchor="middle" fill="var(--ph-art-black)" fontFamily="Inter,Arial,sans-serif" fontSize="23" fontWeight="500">Short</text><text x="296" y="77" textAnchor="middle" fill="var(--ph-art-black)" fontFamily="Inter,Arial,sans-serif" fontSize="23" fontWeight="500">Long</text><path d="m175 89 4 12 13 4-13 4-4 13-4-13-13-4 13-4Z" fill={art.yellow}/><path d="m90 177 3 10 9 3-9 3-3 10-3-10-9-3 9-3Zm15-13 1 4 4 1-4 2-1 4-2-4-4-2 4-1Zm138-9 3 10 9 3-9 3-3 10-3-10-9-3 9-3Z" fill={art.purple}/></svg>;
}
