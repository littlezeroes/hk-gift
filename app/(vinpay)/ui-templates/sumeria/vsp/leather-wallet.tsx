"use client";
import { WalletArtwork } from "@vsp/design-system/components/composite/wallet-asset-card/artwork-shape";
import { color as dlsColors } from "../../../../../packages/tokens/generated/color"
import { spacing as dlsSpacing } from "../../../../../packages/tokens/generated/tokens"

import {Icon, ChevronRight} from "@vsp/design-system/components/base/icon/icon";
import {Add01Icon} from "@hugeicons/core-free-icons";
import {InlineTextButton} from "@vsp/design-system/components/base/text-button/text-button";
import {WalletRoundAction} from "@vsp/design-system/components/composite/wallet-actions/wallet-actions";
import {VinpayMetalSurface, useCardFlash} from "./vinpay-metal-badge";
import {GlassLayer} from "@vsp/design-system/components/base/liquid-glass-gl/glass-layer";
import {WalletSkeleton} from "@vsp/design-system/components/base/skeleton/skeleton";
import {Badge} from "@vsp/design-system/components/base/badge/badge";
/* Wallet shell for the Tiện ích wallet iteration (?walletDesign=noir|pearl). Composition follows the Sumeria home
   wallet: a shell + front pocket with a shallow thumb notch, the cards rising out of the pocket, and a frosted bar
   hanging off the bottom with Tài khoản chính's main actions. Always three cards (Tài khoản chính, Sinh lời, VPoint).
   Materials are metal or glass (no leather, no stitching). Tapping a card opens the X-style WalletDeck (host onOpen).
   Layout, material and geometry are WalletTune values so the iteration page can compare them live. */
import type * as React from "react";
import {useEffect,useLayoutEffect,useRef,useState} from "react";
import {glassPng,type GlassMaterial} from "./glass-png";
import type {WalletBg} from "./bg-png";
import {schemeById, walletInk} from "./wallet-schemes";
import {OLD_SCENE_STYLES,SCENE_STYLES,sceneBackgroundAsync,type SceneStyle} from "./scheme-bg";
import "./leather-wallet.css";

export type WalletAction={label:string;icon:React.ReactNode;onPress:()=>void;glow?:boolean;locked?:boolean};
/* `cta` (e.g. "Nạp ngay" when the wallet is not activated or empty) replaces the main actions everywhere. */
export type LeatherAccount={id:"balance"|"earn"|"vpoint";label:string;value:string;brand:string;actions:WalletAction[];note?:string;hideOpenHint?:boolean;promo?:string;
 /* review TI-maintenance-wallet 12bb89a1 (Huy 03/12 "badge xám"): value is a status, shown as a grey DLS Badge instead of an amount. */
 badge?:boolean;
 /* A strip shows a small action pill instead of its amount (e.g. "Nạp VPoint" when it is 0); tapping the strip opens it. */
 stripAction?:string;
 /** Chữ trạng thái đứng trước nút strip (UI-15: "Chưa tải được" + Thử lại). */
 stripNote?:string;
 /* user 2026-11-26 "thiếu eye ẩn hiện số tiền": nút mắt cạnh số dư trên thẻ chính (span role=button vì thẻ là <button>). */
 eye?:{shown:boolean;onToggle:()=>void;icon:React.ReactNode};
 /* Small rate next to the strip name (e.g. "5,7%/năm" while Sinh lời is off). */
 rate?:string;cta?:{label:string;shine?:boolean;icon?:"plus"|"activate";onPress:(event:React.MouseEvent<HTMLElement>)=>void}};
/* "v4" = the current app's glass material (glass-v4), regenerated as PNG for this layout (glass-png.ts). */
export type WalletMaterial="brushed"|"polished"|"frosted"|"clear"|"smoked"|"milk"|"champagne"|"liquid"|"onyx"|"v4";
export type WalletArrange="stack"|"steps"|"fan"|"inset"|"split"|"lift";
export type WalletTab="hang"|"inside"|"none";
export type WalletBar="flat";
/* Wallet skin: plain, carbon, or any generated background image (scheme-bg.ts) laid on the wallet itself. */
export type WalletSkin="plain"|"carbon"|SceneStyle;
export const WALLET_SKINS:{id:WalletSkin;label:string}[]=[{id:"plain",label:"Trơn"},{id:"carbon",label:"Carbon"},...OLD_SCENE_STYLES,...SCENE_STYLES];
export const WALLET_BAR_STYLES:{id:WalletBar;label:string;note:string}[]=[
 {id:"flat",label:"Thanh phẳng",note:"Một thanh kính liền, vạch mảnh chia giữa các nút."},
];
export type WalletTune={arrange:WalletArrange;tab:WalletTab;radius:number;material:WalletMaterial;texture:number;base:string;notchWidth:number;notchDepth:number;
 /* Card set: light = silver main card, dark = black-pearl main card, noir = graphite + champagne ink with a dark bronze Sinh lời. */
 card:"light"|"dark"|"noir";
 /* Steps-family layouts: strip height of the back cards, how far the main card shows, which strip is on top,
    and whether strips carry a brand chip. */
 strip:number;frontPeek:number;order:"vpoint"|"earn";stripBrand:boolean;
 /* Glass only: real blur (px) of the cards seen through the pocket. */
 blur:number;
 /* Page background variant (bg-png.ts). */
 bg:WalletBg;
 /* Colour scheme (wallet-schemes.ts): page, glass tint and card colours; overrides base/card when set. */
 scheme?:string;
 /* Generated background image style for the scheme (scheme-bg.ts); unset = the scheme's plain page. */
 scene?:import("./scheme-bg").SceneStyle|"";
 /* Main action style (WALLET_BAR_STYLES). */
 bar?:WalletBar;
 /* Glass only: 0 = as designed (most opaque) … 1 = most see-through. */
 clarity?:number;
 /* A background on the wallet itself (shell + pocket). */
 walletSkin?:WalletSkin;
 /* Glass tint override (regenerates the PNG glass in this colour). */
 glassColor?:string;
 /* Internal: the main card carries the "Nạp ngay" CTA (empty / not activated), so the pocket holds no bar. */
 ctaOnCard?:boolean;
 /* Internal: Sinh lời is on and holds money, so the wallet front shows the default-source button. */
 funded?:boolean;
 /* Internal: not activated — the CTA sits on the wallet front (pocket), which grows to hold it. */
 pocketCta?:boolean;
 /* Iteration options: "colors" = 3 cards in 3 colours, main actions as round icons under the balance (no bar);
    "bottom" = current look with Tài khoản chính as the front (bottom) card. */
 layout?:WalletLayout;
 /* Option: no wallet shell/pocket — just the cards, tucked into the services sheet. */
 noShell?:boolean;
 /* With noShell: true = cards stand free (fully visible, rounded, the sheet does not overlap); false = tucked into the sheet. */
 noTuck?:boolean;
 /* Option: a taller wallet front that carries the round actions (the card shows just name + balance). */
 actionsOnPocket?:boolean};
export type WalletLayout="current"|"colors"|"bottom"|"colors-bottom"|"cards";
export const WALLET_LAYOUTS:{id:WalletLayout;label:string;note:string}[]=[
 {id:"current",label:"Hiện tại",note:"Tài khoản chính trên cùng, thanh thao tác trong túi."},
 {id:"bottom",label:"Option 2",note:"Tài khoản chính dưới cùng, 3 nút tròn trên thẻ; Sinh lời màu xanh."},
 {id:"colors-bottom",label:"Option 3",note:"3 thẻ 3 màu kim loại, Tài khoản chính dưới cùng, nút tròn cùng tông thẻ."},
];
/* Option 1 palette: one colour per card (VPoint keeps its gold). */
/* Card faces of the wallet as --wd-* vars, so the "Ví của bạn" deck shows the same cards as the wallet. */
/* Deck round actions: Option 1 = mint; otherwise black with the wallet bar's hologram rim. */
/* Option 1 buttons: one mint green on every card (also on the navy card). */
/* Option 1 buttons: the bright version of each card's hue (sapphire card → bright sky blue, emerald → bright mint,
   gold → bright gold), icon in the card's deep tone. */
export const TRI_ACT={balance:{bg:"var(--vp-color-component-wallet-sapphire-action)",ink:"var(--vp-color-component-wallet-sapphire-action-ink)"},earn:{bg:"var(--vp-color-component-wallet-emerald-action)",ink:"var(--vp-color-component-wallet-emerald-action-ink)"},vpoint:{bg:"var(--vp-color-component-wallet-vpoint-action)",ink:"var(--vp-color-component-wallet-vpoint-action-ink)"}} as const;
export function walletCardVars(tune:WalletTune|null|undefined):Record<string,string>{
 if(!tune)return {};
 if(tune.layout==="colors"||tune.layout==="colors-bottom"||tune.layout==="cards"){const dark=!!schemeById(tune.scheme)?.dark;return {"--wd-balance-bg":dark?TRI_BLACK["--lw-card-balance"]:TRI_COLORS["--lw-card-balance"],"--wd-balance-ink":dark?TRI_BLACK["--lw-card-balance-ink"]:TRI_COLORS["--lw-card-balance-ink"],"--wd-earn-bg":TRI_COLORS["--lw-earn-bg"],"--wd-earn-ink":TRI_COLORS["--lw-earn-ink"],"--wd-act-holo":"0",...Object.fromEntries(Object.entries(TRI_ACT).flatMap(([k,c])=>[[`--wd-act-${k}-bg`,c.bg],[`--wd-act-${k}-ink`,c.ink]])),...(dark?{"--wd-act-balance-bg":"var(--vsp-colors-backgroundContextualBlack)","--wd-act-balance-ink":"var(--vsp-colors-foregroundWhite)"}:{})}}
 const sc=schemeById(tune.scheme);
 const dark=sc?(sc.walletDark??sc.dark):!isLightColor(tune.glassColor??tune.base);
 /* Current / Option 2: black round actions (light and dark) with the bar's hologram rim. */
 /* Same as the wallet's Option 2 round buttons: black with white icons. */
 const bar={bg:"var(--vsp-colors-backgroundContextualBlack)",ink:"var(--vsp-colors-foregroundWhite)",icon:"var(--vsp-colors-foregroundWhite)"};
 return {...(sc?{"--wd-balance-bg":sc.main,"--wd-balance-ink":sc.mainInk,"--wd-earn-bg":sc.earn,"--wd-earn-ink":sc.earnInk}:{}),...(tune.layout==="bottom"?{"--wd-earn-bg":TRI_COLORS["--lw-earn-bg"],"--wd-earn-ink":TRI_COLORS["--lw-earn-ink"]}:{}),"--wd-act-bg-all":bar.bg,"--wd-act-ink-all":bar.ink,"--wd-act-icon":bar.icon,
  /* Option 2: Sinh lời / VPoint buttons take the bright tint of their card (as Option 3); Tài khoản chính keeps the bar colour. */
  ...(tune.layout==="bottom"?{"--wd-act-earn-bg":TRI_ACT.earn.bg,"--wd-act-earn-ink":TRI_ACT.earn.ink,"--wd-act-vpoint-bg":TRI_ACT.vpoint.bg,"--wd-act-vpoint-ink":TRI_ACT.vpoint.ink}:{}),"--wd-act-holo":dark?".5":".7"};
}
/* Deep metallic faces: a dark base, a brushed band of light across the middle and a darker falloff, like anodised metal. */
/* Option 3 in dark mode: Tài khoản chính is champagne black (warm black metal with a light champagne sheen; text stays white); its round buttons are white with black icons. */
const TRI_BLACK={"--lw-card-balance":"linear-gradient(115deg,var(--vp-palette-wallet-card-material-lw-card-balance) 30%,var(--vp-palette-wallet-card-material-lw-card-balance-2) 46%,var(--vp-palette-wallet-card-material-lw-card-balance) 60%),linear-gradient(135deg,var(--vp-palette-wallet-card-material-lw-card-balance-3) 0%,var(--vp-palette-wallet-card-material-lw-card-balance-4) 36%,var(--vp-palette-wallet-card-material-lw-card-balance-5) 60%,var(--vp-palette-wallet-card-material-lw-card-balance-6) 84%,var(--vp-palette-wallet-card-material-lw-card-balance-7) 100%)","--lw-card-balance-ink":"var(--vsp-colors-foregroundWhite)"};
const TRI_COLORS={
 "--lw-card-balance":"linear-gradient(115deg,var(--vp-palette-dark-matter-transparent) 30%,var(--vp-palette-ui-foundation-glass) 46%,var(--vp-palette-dark-matter-transparent) 60%),linear-gradient(135deg,var(--vp-palette-wallet-card-material-lw-card-balance-8) 0%,var(--vp-palette-wallet-card-material-lw-card-balance-9) 34%,var(--vp-palette-wallet-card-material-lw-card-balance-10) 58%,var(--vp-palette-wallet-card-material-lw-card-balance-11) 82%,var(--vp-palette-wallet-card-material-lw-card-balance-12) 100%)","--lw-card-balance-ink":"var(--vsp-colors-foregroundWhite)",
 "--lw-earn-bg":"linear-gradient(115deg,var(--vp-palette-dark-matter-transparent) 30%,var(--vp-palette-vinclub-ref-layouts-line-3) 46%,var(--vp-palette-dark-matter-transparent) 60%),linear-gradient(135deg,var(--vp-color-component-wallet-earn-emerald-base) 0%,var(--vp-color-component-wallet-earn-emerald-body) 34%,var(--vp-color-component-wallet-earn-emerald-shade) 58%,var(--vp-color-component-wallet-earn-emerald-highlight) 82%,var(--vp-color-component-wallet-earn-emerald-edge) 100%)","--lw-earn-ink":"var(--vsp-colors-foregroundWhite)"};

export const WALLET_TUNE_DEFAULTS:Record<"noir"|"pearl",WalletTune>={
 /* Locked in the Iteration Room (round 2, 11/11): these must equal what the room sends, so the app looks 100% the same. */
 noir:{arrange:"lift",tab:"inside",radius:22.5,material:"smoked",texture:.6,base:dlsColors["vp-light"]["color-component-wallet-material-noir-base"],notchWidth:168,notchDepth:14,card:"noir",strip:40,frontPeek:44/* user 06/12 "giảm spacing giữa số tiền và cái miếng thẻ": số dư lên cùng dòng tên nên thẻ VinPay lộ ít hơn 32 */,order:"vpoint",stripBrand:false,blur:34,bg:"glow",scheme:"d11",scene:"beam",bar:"flat",layout:"colors-bottom",clarity:50,walletSkin:"plain",glassColor:dlsColors["vp-light"]["color-component-wallet-material-noir-glasscolor"],noShell:false,noTuck:false,actionsOnPocket:true},
 pearl:{arrange:"lift",tab:"inside",radius:22.5,material:"milk",texture:.6,base:dlsColors["vp-light"]["color-component-wallet-material-pearl-base"],notchWidth:168,notchDepth:14,card:"dark",strip:40,frontPeek:76,order:"vpoint",stripBrand:false,blur:34,bg:"glow",scheme:"l6",scene:"" as SceneStyle,bar:"flat",layout:"bottom",clarity:84,walletSkin:"plain",glassColor:dlsColors["vp-light"]["color-component-wallet-material-pearl-glasscolor"],noShell:false,noTuck:false,actionsOnPocket:true},
};
export const WALLET_VARIANTS:{id:string;label:string;note:string;arrange:WalletArrange;tab:WalletTab}[]=[
 {id:"v1",label:"Xếp chồng",note:"Như Sumeria: 3 thẻ chồng sát, thẻ trước ghi số dư, thanh thao tác treo dưới ví.",arrange:"stack",tab:"hang"},
 {id:"v2",label:"Bậc thang có nhãn",note:"2 thẻ sau ló thành dải có tên và số dư, thanh thao tác treo dưới ví.",arrange:"steps",tab:"hang"},
 {id:"v3",label:"Xòe quạt",note:"3 thẻ nghiêng nhẹ như cầm tay, thanh thao tác treo dưới ví.",arrange:"fan",tab:"hang"},
 {id:"v4",label:"Thao tác trong túi",note:"Xếp chồng, thanh thao tác nằm gọn trong túi.",arrange:"stack",tab:"inside"},
 {id:"v5",label:"Bậc thang, thao tác dưới ví",note:"Thanh thao tác tách hẳn ra dưới ví.",arrange:"steps",tab:"none"},
 {id:"v6",label:"Xòe quạt, thao tác trong túi",note:"Thẻ xòe, thanh thao tác nằm trong túi.",arrange:"fan",tab:"inside"},
];
/* Developments of variant 02 (Bậc thang có nhãn). Each is the steps family plus a few overrides. */
export const WALLET_STEPS_VARIANTS:{id:string;label:string;note:string;tune:Partial<WalletTune>}[]=[
 {id:"2a",label:"02 · bản đã chọn",note:"Pearl, kính sữa, dải thẻ 40px, thanh thao tác dính trên ví. VPoint trên cùng, Sinh lời giữa, Tài khoản chính trước.",tune:{}},
 {id:"2b",label:"Dải mỏng, ví gọn",note:"Dải 32px, thẻ chính ló vừa đủ số dư. Ví thấp nhất.",tune:{strip:32,frontPeek:68}},
 {id:"2c",label:"Dải dày có nhãn hiệu",note:"Dải 48px, mỗi dải có chip VinClub / Sinh lời bên trái tên.",tune:{strip:48,stripBrand:true}},
 {id:"2d",label:"Thẻ chính ló cao",note:"Tài khoản chính ló nhiều hơn, số dư thoáng hơn.",tune:{frontPeek:108}},
 {id:"2e",label:"Sinh lời lên đầu",note:"Đảo thứ tự: Sinh lời trên cùng, VPoint sát thẻ chính.",tune:{order:"earn"}},
 {id:"2f",label:"Thanh treo mép dưới",note:"Thanh thao tác treo lệch xuống dưới đáy ví như Sumeria.",tune:{tab:"hang"}},
 {id:"2g",label:"Dải thụt vào",note:"Thẻ càng sau càng hẹp, tạo chiều sâu như các tab hồ sơ.",tune:{arrange:"inset"}},
 {id:"2h",label:"Hai thẻ song song",note:"Sinh lời và VPoint đứng cạnh nhau phía sau thẻ chính, mỗi thẻ ghi tên và số dư.",tune:{arrange:"split"}},
 {id:"2i",label:"Tài khoản chính trên cùng",note:"Thẻ chính ở sau, ló cao nhất với số dư; Sinh lời và VPoint là dải phía trước.",tune:{arrange:"lift",frontPeek:84}},
];
export const WALLET_MATERIALS:{id:WalletMaterial;label:string}[]=[
 {id:"smoked",label:"Kính khói"},{id:"milk",label:"Kính sữa"},{id:"frosted",label:"Kính mờ"},{id:"clear",label:"Kính trong"},
 {id:"champagne",label:"Kính champagne"},{id:"liquid",label:"Kính viền sáng"},
 {id:"brushed",label:"Kim loại xước"},{id:"polished",label:"Kim loại bóng"},
];
export const STEPS_FAMILY=new Set<WalletArrange>(["steps","inset","split","lift"]);
export const isLightColor=(hex:string)=>{const v=hex.replace("#","");const n=parseInt(v.length===3?v.split("").map(c=>c+c).join(""):v,16);const r=n>>16&255,g=n>>8&255,b=n&255;return (r*299+g*587+b*114)/1000>150};


/* Pocket top edge: flat, then a notch centred on the wallet. Numbers are artwork geometry. */
function topEdge(w:number,nw:number,d:number,y=0,inset=0){const c=w/2;if(d<=0)return `M${inset} ${y}H${w-inset}`;const s=Math.min(36,nw/3);return `M${inset} ${y}H${c-nw/2-22}C${c-nw/2+2} ${y} ${c-nw/2+8} ${y+d} ${c-nw/2+s} ${y+d}H${c+nw/2-s}C${c+nw/2-8} ${y+d} ${c+nw/2-2} ${y} ${c+nw/2+22} ${y}H${w-inset}`}
/* Bottom corners are true circular arcs so they match the shell's border-radius exactly. */
function pocketPath(w:number,h:number,r:number,nw:number,d:number){const rr=Math.min(r,h/2);return `${topEdge(w,nw,d)}V${h-rr}A${rr} ${rr} 0 0 1 ${w-rr} ${h}H${rr}A${rr} ${rr} 0 0 1 0 ${h-rr}Z`}


type Id=LeatherAccount["id"];
type Place={top:number;left:number;right:number;z:number;rotate?:number;x?:number};
/* Radius rule (DLS tokens 14 / 28, concentric): wallet = tune.radius (default 28); everything nested inside it at
   inset SIDE uses radius − SIDE (cards and the in-pocket action bar = 14); the pocket shares the wallet's outer radius;
   a free-standing action bar as wide as the wallet uses the wallet radius. */
/* Card inset inside the wallet (was 14; tightened so the cards use more of the width). */
const SIDE=8;
/* Ví 1–2 thẻ: phần thẻ lộ thêm cho dòng số dư title-l (dòng 32, cùng cỡ số tiền Trang chủ VinClub) + khe detail-gap (4). Artwork geometry. */
const SOLO_VALUE=36;
/* Each layout gives the shell height, the pocket top and every card's box. Numbers are artwork geometry. */
function layoutOf(t:WalletTune,w:number):{shell:number;pocketTop:number;place:Record<Id,Place>}{
 /* Option 1 has no bar, so the pocket only needs a lip under the cards. */
 /* Option 2/3: the wallet front (pocket) keeps a real height under the main card. */
 /* Option 2: a slim wallet front under the main card. */
 const body=t.actionsOnPocket||t.pocketCta?116:/* user 27/11 "1 button phải giống 2 btn" */t.noShell&&(t.ctaOnCard||t.layout==="colors-bottom")?48:t.ctaOnCard?40:t.tab==="inside"?114:t.layout==="cards"?48:t.layout==="colors-bottom"?56:t.layout==="colors"?40:96;
 const full=(top:number,z:number,extra?:Partial<Place>):Place=>({top,left:SIDE,right:SIDE,z,...extra});
 const [first,second]:Id[]=t.order==="earn"?["earn","vpoint"]:["vpoint","earn"];
 switch(t.arrange){
  case "stack":return {shell:224,pocketTop:112,place:{balance:full(30,3),earn:full(19,2),vpoint:full(8,1)}};
  case "fan":return {shell:228,pocketTop:116,place:{balance:full(30,3),earn:full(24,2,{rotate:5,x:14}),vpoint:full(18,1,{rotate:-6,x:-14})}};
  case "inset":{const main=10+2*t.strip;return {shell:main+t.frontPeek+body,pocketTop:main+t.frontPeek,place:{balance:full(main,3),[second]:full(10+t.strip,2,{left:SIDE+10,right:SIDE+10}),[first]:full(10,1,{left:SIDE+20,right:SIDE+20})} as Record<Id,Place>}}
  case "split":{const half=(w-SIDE*2-8)/2,main=10+58;return {shell:main+t.frontPeek+body,pocketTop:main+t.frontPeek,place:{balance:full(main,3),[first]:{top:10,left:SIDE,right:w-SIDE-half,z:1},[second]:{top:10,left:SIDE+half+8,right:SIDE,z:2}} as Record<Id,Place>}}
  case "lift":{/* Option 1: pocket pulled down by the notch depth so both strips show the same tap height. */const peek=t.frontPeek,top1=10+peek,top2=top1+t.strip,pocketTop=top2+t.strip+(t.layout==="colors"?t.notchDepth:0);return {shell:pocketTop+body,pocketTop,place:{balance:full(10,1),[first]:full(top1,2),[second]:full(top2,3)} as Record<Id,Place>}}
  default:{const main=10+2*t.strip;/* Free cards end ~18px under the actions (rounded clip), so top and bottom padding read balanced. */const freeBody=t.noShell?4:body;return {shell:main+t.frontPeek+freeBody,pocketTop:main+t.frontPeek,place:{balance:full(main,3),[second]:full(10+t.strip,2),[first]:full(10,1)} as Record<Id,Place>}}
 }
}

/* fixedWidth (tuỳ chọn): bỏ qua đo clientWidth. Dùng khi ví nằm trong khung cố định mà trang có thể bị CSS zoom (chart Design Engine) — đo dưới zoom làm ví dẹp + lưng đen lệch (user 2026-11-25). Dùng ở onboarding Mở ví / Kích hoạt thành công. */
export function LeatherWallet({accounts,tune:raw,onOpen,actionsReady=true,earnDefault:earnDefaultProp,fixedWidth,skeleton=false}:{skeleton?:boolean;accounts:LeatherAccount[];tune:WalletTune;onOpen:(id:Id,card:HTMLElement)=>void;actionsReady?:boolean;earnDefault?:boolean;fixedWidth?:number}){
 useCardFlash(".lw .lw-card"); /* Huy 15/12 "thẻ phải có effect flash qua khi click vào" */
 /* Options reshape the locked tune: Option 1 shows more of the main card and drops the bar; Option 2 puts it in front. */
 const shaped:WalletTune=raw.layout==="colors"?{...raw,frontPeek:Math.max(raw.frontPeek,150),strip:44,tab:"none"}:raw.layout==="cards"?{...raw,arrange:"steps",frontPeek:Math.max(raw.frontPeek,150),strip:48,tab:"none",notchDepth:0}:raw.layout==="colors-bottom"?{...raw,arrange:"steps",frontPeek:Math.max(raw.frontPeek,156),strip:44,tab:"none"}:raw.layout==="bottom"?{...raw,arrange:"steps"}:raw;
 /* Empty / not-activated wallet with a bar layout (Hiện tại, Option 2): Nạp ngay goes on the main card, not in the pocket. */
 const hasCta=!!accounts.find(a=>a.id==="balance")?.cta;
 /* Option 2 always puts the main actions on the card (round buttons), so it uses the same on-card space as the CTA. */
 /* Controlled by the host (its reminder sets it); Sinh lời flies to the front when it becomes the default. */
 const earnDefault=!!earnDefaultProp;
 const earnAcc=accounts.find(a=>a.id==="earn");
 /* Default-source button only once Sinh lời is on and has been topped up (no promo line, a non-zero amount). */
 const funded=(raw.layout==="bottom"||raw.layout==="colors-bottom")&&!!earnAcc&&!earnAcc.promo&&/[1-9]/.test(earnAcc.value);
 /* Option 2 has no wallet shell, so only Option 3 can host the CTA on the wallet front. */
 /* Without a shell there is no wallet front, so the CTA stays on the main card. */
 const pocketCta=!raw.noShell&&accounts.find(a=>a.id==="balance")?.cta?.icon==="activate";
 const pocketActions=!!raw.actionsOnPocket&&!raw.noShell&&!hasCta&&(raw.layout==="bottom"||raw.layout==="colors-bottom");
 const tune:WalletTune=pocketActions?{...shaped,frontPeek:raw.frontPeek+4,tab:"none",ctaOnCard:true,actionsOnPocket:true}:pocketCta&&(raw.layout==="bottom"||raw.layout==="colors-bottom")?{...shaped,frontPeek:raw.frontPeek+8,tab:"none",ctaOnCard:true,pocketCta,actionsOnPocket:false}:(hasCta||raw.layout==="bottom")&&shaped.tab!=="none"?{...shaped,frontPeek:shaped.frontPeek+100,tab:"none",ctaOnCard:true}:shaped;
 const tri=raw.layout==="colors"||raw.layout==="colors-bottom"||raw.layout==="cards";
 const root=useRef<HTMLDivElement>(null);
 const [measured,setWidth]=useState(349);
 const width=fixedWidth??measured;
 useLayoutEffect(()=>{if(fixedWidth)return;const el=root.current;if(!el)return;const measure=()=>setWidth(Math.round(el.clientWidth));measure();const ro=new ResizeObserver(measure);ro.observe(el);return()=>ro.disconnect()},[fixedWidth]);
 /* Option 2: tapping a back strip swaps that card to the front (with its own actions); tapping the front card opens the deck. */
 const swap=raw.layout==="bottom"||raw.layout==="colors-bottom";
 const [frontPick,setFrontPick]=useState<Id>("balance");
 const frontId:Id=swap?frontPick:"balance";
 const baseLayout=layoutOf(tune,width);
 const swapped=frontId==="balance"?baseLayout:{...baseLayout,place:{...baseLayout.place,[frontId]:baseLayout.place.balance,balance:baseLayout.place[frontId]} as Record<Id,Place>};
 /* user 2026-11-23 "ví ko scale theo": túi ví chỉ chứa nút CTA (chưa kích hoạt) thì co lại 116 → 84 thay vì giữ chiều cao hàng 4 nút. */
 const ctaOnly=!!(tune.pocketCta&&accounts.find(a=>a.id==="balance")?.cta)&&!!tune.actionsOnPocket&&!((accounts.find(a=>a.id===frontId)??accounts[0])?.actions?.length);
 /* user 2026-11-25 "2 btn thì 2 CTA": 1–2 action trên túi ví = nút CTA (cùng kiểu lw-cta "Kích hoạt ngay"), túi co lại như ctaOnly */
 const frontActs=(accounts.find(a=>a.id===frontId)??accounts[0])?.actions?.length??0;
 const ctaActions=!!tune.actionsOnPocket&&frontActs>0&&frontActs<=2;
 /* user 27/11 "chiều cao ví ko ổn, cao thêm ví, thẻ tăng chiều cao": hàng nút pill (ctaActions) giữ chiều cao túi như nút tròn — chỉ ví chưa kích hoạt (1 CTA) mới thấp hơn. */const sized=swapped;/* user 27/11 "1 button phải giống 2 btn": ví 1 CTA cũng giữ chiều cao túi như 2 nút pill. */void ctaOnly;
 /* user 2026-11-25 "giảm spacing trên top vì ko có thẻ vpoint": thẻ không có trong accounts (vd ?vpoint=0) thì bỏ khe của nó —
    các thẻ nằm dưới dồn lên đúng bằng khoảng khe.
    user 14/12 "cái ví ngắn quá phải xem cái ví gốc, chỉ xem chiều cao": ví giữ đúng chiều cao ví gốc đủ 3 thẻ — túi không dời lên,
    phần khe bỏ đi thành chỗ lộ thêm của thẻ chính.
    user 14/12 "case 1 thẻ … bị bay lên trời", "spacing số tiền quá xa": chỉ còn 1 thẻ → ví ôm sát thẻ (bỏ hẳn khe như 25/11), thẻ cao thêm
    SOLO_VALUE để số dư to nằm ngay dưới tên thẻ. */
 /* Huy 15/12 "kéo dài cái này ra": túi ví dài thêm 12 ở đáy để nhãn nút tròn không sát mép. */
 const layoutRaw=(()=>{let out=sized;for(const id of (Object.keys(sized.place) as Id[]).filter(id=>!accounts.some(a=>a.id===id))){
  const gone=out.place[id];if(!gone)continue;const below=Object.values(out.place).filter(p=>p!==gone&&p.top>gone.top).map(p=>p.top);if(!below.length)continue
  const d=Math.min(...below)-gone.top;out={...out,...(accounts.length===1?{shell:out.shell-d,pocketTop:out.pocketTop-d}:{}),place:Object.fromEntries(Object.entries(out.place).map(([k,p])=>[k,p.top>gone.top?{...p,top:p.top-d}:p])) as Record<Id,Place>}}
  if(accounts.length===1)return {...out,shell:out.shell+SOLO_VALUE,pocketTop:out.pocketTop+SOLO_VALUE};
  /* Huy 15/12 "thêm thẻ thì phải cao ra để logo luôn hiện chứ sao lại đè bẹp": đủ 3 thẻ (có VPoint) → ví cao thêm đúng một khe thẻ, túi dời xuống theo, thẻ chính lộ bằng ca 2 thẻ (logo không bị túi che). */
  const tops=Object.values(out.place).map(p=>p.top).sort((a,b)=>a-b);
  if(accounts.length>=3&&tops.length>=3){const step=tops[1]-tops[0];return {...out,shell:out.shell+step,pocketTop:out.pocketTop+step}}
  return out})();
 /* Huy 15/12 "nếu chưa kích hoạt thì thẻ nó đẩy lên cao, có icon sinh lời và CTA": Sinh lời chưa bật → dải thẻ xanh lộ cao hơn (thẻ trước + túi ví lùi xuống), trong dải có icon Sinh lời và nút Kích hoạt ngay. */
 const earnInvite=!skeleton&&accounts.some(a=>a.id==="earn"&&!!a.rate)&&(layoutRaw.place.earn?.top??0)<(layoutRaw.place.balance?.top??0);
 const lift=earnInvite?0:0 /* Huy 15/12 "đẩy cái thẻ lên cao" */; const stackActs=accounts.find(a=>a.id===frontId)?.actions??[],stackGlow=stackActs.some(a=>a.glow),ctaStack=earnInvite&&stackActs.length===2&&(stackGlow||/^Kích hoạt/.test(stackActs[0]?.label??"")) /* Huy 15/12 2 việc cho người dùng mới: Nạp tiền ngay + Kích hoạt Sinh lời xếp dọc → túi ví cao thêm 1 nút */;
 const layout={...layoutRaw,shell:layoutRaw.shell+12+lift+(ctaStack?(stackGlow?16:56):0)/* Huy 15/12 "cái này nó phải dài xuống nếu có 2 button": GSM (Kích hoạt Sinh lời + Nạp tiền ngay xếp dọc) túi dài thêm đủ một nút + khe */,pocketTop:layoutRaw.pocketTop+lift,place:lift?{...layoutRaw.place,balance:{...layoutRaw.place.balance,top:layoutRaw.place.balance.top+lift}}:layoutRaw.place};
 /* "Dùng Sinh lời làm nguồn tiền mặc định" (remembered per browser). */
 /* The game-style button: turning it on flies Sinh lời to the front; turning it off brings Tài khoản chính back. */
 useEffect(()=>{if(swap)setFrontPick(funded&&earnDefault?"earn":"balance")},[swap,funded,earnDefault]);
 const pocketH=layout.shell-layout.pocketTop;
 const path=pocketPath(width,pocketH,tune.radius,tune.notchWidth,tune.notchDepth);
 const scheme=schemeById(tune.scheme);
 const base=tune.glassColor??scheme?.glass??tune.base;
 const material:WalletMaterial=scheme?.walletMaterial??tune.material;
 /* A dark glass wallet made mostly see-through shows the page behind, so it reads light: flip ink and bar. */
 const seeThrough=material!=="brushed"&&material!=="polished"&&(tune.clarity??0)>=.5;
 const walletDark=scheme?(scheme.walletDark??scheme.dark)&&!seeThrough:!isLightColor(base);
 const light=!walletDark;
 const barTone=scheme?.bar&&scheme.bar.ink===walletInk.light&&!walletDark?{bg:"var(--vp-palette-ui-foundation-overlay-evaluated)",ink:walletInk.dark}:scheme?.bar;
 const family=material==="brushed"||material==="polished"?"metal":"glass";
 const main=accounts.find(a=>a.id==="balance")!;
 const front=accounts.find(a=>a.id===frontId)??main;
 /* Glass = generated PNG panels (shape in the alpha); metal = CSS surface clipped by the pocket path. */
 const [glass,setGlass]=useState<{back:string;pocket:string}|null>(null);
 useLayoutEffect(()=>{
  if(family!=="glass"){setGlass(null);return}
  const m=material as GlassMaterial;
  const opacity=1-Math.min(1,Math.max(0,tune.clarity??0))*.85;
  setGlass({back:glassPng({width,height:layout.shell,radius:tune.radius,material:m,base,notch:null,dim:.75,opacity}),pocket:glassPng({width,height:pocketH,radius:tune.radius,material:m,base,notch:{width:tune.notchWidth,depth:tune.notchDepth},opacity})});
 },[family,material,base,tune.clarity,tune.radius,tune.notchWidth,tune.notchDepth,width,layout.shell,pocketH]);
const barDark=barTone?.ink===walletInk.light;
 /* Wallet skin layer (under the glass PNG / metal sheen). Dark overlay keeps it a dark wallet. */
 const [skinImg,setSkinImg]=useState("");
 useEffect(()=>{let live=true;const k=tune.walletSkin??"plain";
  if(k==="plain"){setSkinImg("");return}
  if(k==="carbon"){setSkinImg("repeating-linear-gradient(45deg,var(--vp-palette-wallet-card-material-overlay) 0 2px,var(--vp-palette-cta-material-cta-shadow-layer-2-3) 2px 4px),repeating-linear-gradient(-45deg,var(--vp-palette-wallet-card-material-overlay-2) 0 2px,var(--vp-palette-ui-foundation-outline-strong) 2px 4px)");return}
  /* Dark wallets take the champagne palette image under a dark veil, so the texture still reads. */
  const veil=walletDark?"var(--vp-palette-wallet-card-material-veil)":"var(--vp-palette-vinclub-v2-ob-line)";
  void sceneBackgroundAsync(walletDark?"l7":(tune.scheme??"l7"),k).then(v=>{if(live)setSkinImg(`linear-gradient(${veil},${veil}),${v.replace("center top/100% auto no-repeat","center/cover no-repeat")}`)});
  return()=>{live=false}},[tune.walletSkin,tune.scheme,walletDark]);
 const style={...(scheme?{"--lw-card-balance":scheme.main,"--lw-card-balance-ink":scheme.mainInk,"--lw-earn-bg":scheme.earn,"--lw-earn-ink":scheme.earnInk}:{}),...(tri?TRI_COLORS:{}),...(tri&&walletDark?TRI_BLACK:{}),...(raw.layout==="bottom"?{"--lw-earn-bg":TRI_COLORS["--lw-earn-bg"],"--lw-earn-ink":TRI_COLORS["--lw-earn-ink"]}:{}),/* Option 2: Sinh lời is always green (light and dark) *//* Option 2: Sinh lời in emerald */...(barTone?{"--lw-glass":barTone.bg,"--lw-tab-ink":barTone.ink,"--lw-glass-hi":barDark?"color-mix(in srgb,var(--vsp-colors-backgroundContextualWhite) 14%,transparent)":"color-mix(in srgb,var(--vsp-colors-backgroundContextualWhite) 70%,transparent)","--lw-sep":barDark?"color-mix(in srgb,var(--vsp-colors-backgroundContextualWhite) 14%,transparent)":"color-mix(in srgb,var(--vsp-colors-backgroundContextualBlack) 8%,transparent)"}:{}),"--lw-r":`${tune.radius}px`,"--lw-base":base,"--lw-tex":tune.texture,"--lw-shell":`${layout.shell}px`,"--lw-pocket-top":`${layout.pocketTop}px`,"--lw-pocket-h":`${pocketH}px`,"--lw-card-r":`${Math.max(6,tune.radius-SIDE)}px`,"--lw-side":`${SIDE}px`,"--lw-strip":`${tune.strip}px`,...(skinImg?{"--lw-skin-img":skinImg}:{}),"--lw-blur":`${tune.blur??0}px`} as React.CSSProperties;
 const cta=main.cta?<InlineTextButton type="button" className="lw-cta" data-glow /* user 27/11: chưa kích hoạt → laze trên CTA */ onClick={main.cta.onPress}>{main.cta.icon!=="activate"&&<Icon icon={Add01Icon} size={18} aria-hidden/>}{main.cta.label}</InlineTextButton>:null;
 const bar=cta?<div className="lw-tab lw-tab-cta">{cta}</div>:<div className="lw-tab"><div className="lw-tab-main" role="group" aria-label={`Thao tác · ${main.label}`} style={{"--n":main.actions.length} as React.CSSProperties}>
  {main.actions.map(action=><InlineTextButton type="button" key={action.label} onClick={action.onPress}><span>{action.icon}</span>{action.label}</InlineTextButton>)}
 </div></div>;
 /* Chevron = "tap to open" cue on every card. */
 const chev=<ChevronRight className="lw-chev" size={14} aria-hidden/>;
 /* Glass panels initialize after mount; keep the already-rendered wallet visible. */
 const loading=family==="glass"&&!glass;
 return <div ref={root} className="lw" data-skeleton={skeleton||undefined} aria-busy={skeleton||undefined} data-loading={loading||undefined} data-ready={family!=="glass"||glass?"":undefined} data-tone={light?"light":"dark"} data-family={family} data-material={material} data-skin={skinImg?"on":undefined} data-card={scheme?"scheme":tune.card} data-bar={tune.bar??"flat"} data-arrange={tune.arrange} data-tab={tune.tab} data-layout={raw.layout??"current"} data-noshell={raw.noShell||undefined} data-free={raw.noShell||undefined} data-pocket-actions={tune.actionsOnPocket||undefined} data-solo={accounts.length===1||undefined /* user 14/12 "2 số tiền phải alignment": ví 2 thẻ giữ số dư cùng hàng bên phải như thẻ Sinh lời; chỉ ví 1 thẻ số dư to nằm dưới */} style={style}>
  <div className="lw-body">
   <WalletArtwork as="div" kind="leather-back" className="lw-back lw-skin" aria-hidden style={glass?{backgroundImage:`url("${glass.back}")`}:undefined}>{skinImg&&<i className="lw-skin-layer"/>}</WalletArtwork>
   <div className="lw-cards">
    {accounts.map(account=>{const p=layout.place[account.id];const isMain=account.id===frontId;return <WalletArtwork as="button" kind="leather-card" type="button" key={account.id} className="lw-card" data-kind={account.id} data-invite={(account.id==="earn"&&earnInvite)||undefined} data-main={isMain||undefined} data-shine={(isMain&&account.cta?.shine)||undefined}
      style={{top:p.top,left:p.left,right:p.right,zIndex:p.z,transform:`translateX(${p.x??0}px) rotate(${p.rotate??0}deg)`}} aria-label={`Mở ví · ${account.label} ${account.value}`} onClick={event=>onOpen(account.id,event.currentTarget)}>
     {account.id==="earn"&&<VinpayMetalSurface/>}{isMain
      ?<>{account.id==="balance"&&<img className="lw-card-metal-badge lw-card-app-mark" src="/brand/vinpay-2026/mark-gold-glass.webp" alt="" aria-hidden decoding="async"/>}{account.id==="balance"&&<span className="lw-card-app-holo" aria-hidden />/* Huy 15/12 "phải hologram flash qua dc ko": dải ánh cầu vồng lướt qua đúng hình chữ V (mask = cùng ảnh logo) *//* Huy 15/12 "logo này ko ok bằng logo app, cho shader giống logo app": dùng đúng dấu V vàng kính cắt từ icon app (bộ 2026), hoà nền bằng screen *//* Huy 15/12 "logo này phải shader gold như cái circle cũ" *//* Huy 15/12 "logo như home": dấu V kim loại đen vân tam giác, cùng ảnh thẻ Số dư ví trong Ví của tôi */}<span className="lw-card-row"><span className="lw-card-label">{account.label}{swap&&funded&&earnDefault&&account.id==="earn"&&<i className="lw-default-chip">Mặc định</i>}{account.eye&&<span role="button" tabIndex={0} className="lw-eye" aria-label={account.eye.shown?"Ẩn số dư":"Hiện số dư"} aria-pressed={!account.eye.shown} onClick={event=>{event.stopPropagation();account.eye!.onToggle()}} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();event.stopPropagation();account.eye!.onToggle()}}}>{account.eye.icon}</span>}</span>{/* user 06/12 "số tiền 1 align 1 bên" (tham khảo Apple Wallet): số dư Tài khoản chính nằm cùng dòng tên thẻ, canh phải chung cột với VPoint / Sinh lời, mũi tên như các thẻ kia; bỏ nút Xem ví — bấm cả thẻ để mở ví. */}<strong className="lw-card-value" data-text={/^[\d•]/.test(account.value)?undefined:""}>{skeleton?<WalletSkeleton width={112} height={18}/>:account.badge?<Badge>{account.value}</Badge>:account.value}{!skeleton&&!account.badge&&chev}</strong></span>{account.note&&<small className="lw-card-note">{account.note}</small>}</>
      :tune.arrange==="split"
       ?<span className="lw-card-stack"><span className="lw-card-label">{account.label}{chev}</span><b>{skeleton?<WalletSkeleton width={64} height={12}/>:account.value}</b></span>
       :account.id==="earn"&&earnInvite
        /* Huy 15/12 "con linh vật bên trái, text Số dư sinh lời / lợi suất đến… 2 dòng ko cần animation", "kích hoạt to lên ko có chữ ngay", "kích hoạt glass và animation flash qua" */
        ?<span className="lw-card-row lw-invite-row">{/* Huy 15/12 "cái thẻ trên ko ok, nghĩ xem nên hiện gì": cùng dòng như thẻ Sinh lời đã bật (tên bên trái), chỗ số dư thay bằng lợi suất + sparkline xanh tự vẽ đi lên — đọc ra "tiền ở đây sẽ tăng", CTA nằm ở túi ví */}<span className="lw-card-label">{account.label}{/* Huy 15/12 "Số dư ví / Số dư sinh lời / Số dư VPoint — sửa tất cả" */}</span><b className="lw-invite-rate">{(()=>{const t=(account.rate??"").replace(/^Lên đến/,"Lợi suất đến"),m=t.match(/^(\D*?)\s*(\d.*)$/);return m?<>{m[1]&&<span className="lw-invite-rate-lead">{m[1].startsWith("Lợi suất ")?<><span className="lw-invite-rate-pre">Lợi suất </span>{m[1].slice(9)}</>:m[1]}</span>}<span className="lw-invite-rate-value">{m[2]}</span></>:t})()/* Huy 15/12 "số tiền to, text lên đến thì bé": chữ "Lợi suất đến" nhỏ, con số to như số tiền */}{""/* Huy 15/12 "bỏ cái này (sparkline)", "Sinh lời · Lợi suất đến …/năm" */}{chev /* Huy 15/12 "thiếu chevron" */}</b></span>
        :<span className="lw-card-row"><span className="lw-card-label">{tune.stripBrand&&<i className="lw-chip">{account.brand}</i>}{account.rate?<span className="lw-label-slider" aria-label={`${account.label}, ${account.rate}`}><span aria-hidden>{account.label}</span><span aria-hidden className="lw-label-rate">{account.rate}</span></span>:account.label}</span><b>{skeleton?<WalletSkeleton width={64} height={12}/>:account.stripAction?<>{account.stripNote&&<span className="lw-strip-note">{account.stripNote}</span>}<span className="lw-strip-action">{account.stripAction}</span></>:account.badge?<Badge>{account.value}</Badge>:account.value}{!skeleton&&!account.stripAction&&chev}</b></span>}
    </WalletArtwork>})}
    {/* Option 1: Tài khoản chính's actions as round icons right under the balance (siblings of the card button, not nested). */}
    {(tri||tune.ctaOnCard)&&cta&&frontId==="balance"&&!tune.pocketCta&&<div className="lw-round-cta" style={{"--lw-act-bg":TRI_ACT.balance.bg,"--lw-act-ink":TRI_ACT.balance.ink,top:layout.place.balance.top+(tri?86:76),left:layout.place.balance.left+dlsSpacing["space-card-padding-spacious"],right:layout.place.balance.right+dlsSpacing["space-card-padding-spacious"],zIndex:layout.place.balance.z} as React.CSSProperties}>{cta}</div>}
    {(tri||tune.ctaOnCard)&&!tune.actionsOnPocket&&(!cta||frontId!=="balance")&&front.actions.length>0&&<div key={frontId} className="lw-round-actions" role="group" aria-label={`Thao tác · ${front.label}`} style={{"--lw-act-bg":frontId==="balance"&&tri&&walletDark?"var(--vsp-colors-backgroundContextualWhite)":TRI_ACT[frontId].bg,"--lw-act-ink":frontId==="balance"&&tri&&walletDark?"var(--vsp-colors-foregroundBlack)":TRI_ACT[frontId].ink,top:layout.place[frontId].top+(tri?86:94),left:layout.place[frontId].left+dlsSpacing["space-card-padding-spacious"],right:layout.place[frontId].right+dlsSpacing["space-card-padding-spacious"],zIndex:layout.place[frontId].z} as React.CSSProperties}>
     {front.actions.slice(0,4).map(action=>skeleton?<span key={action.label} className="lw-act-skeleton" aria-hidden><WalletSkeleton variant="circle" height={44}/><WalletSkeleton width={36} height={8}/></span>:<WalletRoundAction key={action.label} {...action} glass disabled={!actionsReady}/>)}
    </div>}
   </div>
   {/* Keep the pocket silhouette when dark CSS replaces the PNG with a solid tint. */}
   <div className="lw-pocket-wrap" aria-hidden>
    {!glass&&<div className="lw-pocket-edge" style={{clipPath:`path("${path}")`}}/>}
    {glass&&tune.blur>0&&<div className="lw-pocket-blur" style={{WebkitMaskImage:`url("${glass.pocket}")`,maskImage:`url("${glass.pocket}")`}}/>}
    <div className="lw-pocket lw-skin" data-glass-host /* Huy 15/12 "glass thay cho cái ví ko phải button": thân túi ví = liquid glass (GlassLayer WebGL2); không WebGL2 → giữ da/kính PNG cũ */ style={{...(glass?{backgroundImage:`url("${glass.pocket}")`}:{}),clipPath:`path("${path}")`}}><GlassLayer material="clear" tint={0.35} blur={6} swell={false} pull={false} optics={{refraction:0.25,dispersion:0,reflection:0,mirror:0,caustic:0,rimShine:0.55,fresnel:0.3,borderColor:"white",borderAlpha:0.22,borderWidth:1}} /* Huy 15/12 "cái ví nhìn ko rõ … ko có border glass": viền kính trắng mảnh + ánh mép */ /* Huy 15/12 "2 bên tự nhiên cong", "trắng bên dưới": bẻ mép nhẹ, tắt phản chiếu đáy */ />{skinImg&&<i className="lw-skin-layer" style={glass?{WebkitMaskImage:`url("${glass.pocket}")`,maskImage:`url("${glass.pocket}")`}:undefined}/>}</div>
   </div>
   {ctaActions&&front.actions.length<=2&&<div key={`c-${frontId}`} className="lw-pocket-cta lw-pocket-cta-pair" data-glass-skip /* Huy 15/12 "fix bug bị chá 2 bên", "để lớp kính lại": kính túi ví không chụp nút trắng (khúc xạ ra quầng + vệt sáng hai mép) */ role="group" aria-label={`Thao tác · ${front.label}`} style={{top:layout.pocketTop+tune.notchDepth+14}}>{front.actions.map((action,i)=><button type="button" key={action.label} className="lw-cta" data-cta={i===0?"primary":"secondary"} data-glow={action.glow||undefined} onClick={action.onPress}>{action.icon}{action.label}</button>)}</div>}
   {tune.actionsOnPocket&&front.actions.length>0&&!(ctaActions&&front.actions.length<=2)&&<div key={`p-${frontId}`} className="lw-round-actions lw-pocket-actions" role="group" aria-label={`Thao tác · ${front.label}`} style={{top:layout.pocketTop+tune.notchDepth+18,left:layout.place.balance.left /* user 02/12 "4 action bị khít center": hàng nút trải hết bề ngang thẻ */,right:layout.place.balance.right,zIndex:30} as React.CSSProperties}>
    {front.actions.slice(0,4).map(action=>skeleton?<span key={action.label} className="lw-act-skeleton" aria-hidden><WalletSkeleton variant="circle" height={44}/><WalletSkeleton width={36} height={8}/></span>:<WalletRoundAction key={action.label} {...action} glass disabled={!actionsReady}/>)}
   </div>}
   {tune.pocketCta&&cta&&<div className="lw-pocket-cta" style={{top:layout.pocketTop+tune.notchDepth+14}}>{cta}</div>}
   {tune.tab==="inside"&&bar}
  </div>
  {tune.tab!=="inside"&&!tri&&!tune.ctaOnCard&&bar}
 </div>;
}
