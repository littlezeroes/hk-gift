"use client";
import { VinpayMetalSurface, useCardFlash } from "./vinpay-metal-badge";
import {Icon} from "@vsp/design-system/components/base/icon/icon";
import {ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list";
import {ArrowRight01Icon,Shield01Icon,Settings02Icon} from "@hugeicons/core-free-icons";
import {isFlowPreview} from "@registry/lib/flow-preview";
import {useSearchParams} from "@registry/lib/preview-navigation";
import {Card} from "@vsp/design-system/components/composite/card/card";
import {TextButton} from "@vsp/design-system/components/base/text-button/text-button";
/* Wallet deck: tap a wallet card → it lifts into the hero slot of a full "Ví" screen (shared-element FLIP),
   content slides up beneath it, and the hero is a swipeable carousel: Tài khoản chính · Sinh lời · VPoint.
   Reference: X Money virtual card morph + slide up. Colours come from --wd-* custom properties (see wallet-deck.css). */
import type * as React from "react";
import {IconButton} from "@vsp/design-system/components/base/icon-button/icon-button";
import {ViewIcon, ViewOffSlashIcon} from "@hugeicons/core-free-icons";
import {useEffect,useLayoutEffect,useRef,useState} from "react";
import {EarnRankIcon,EARN_BENEFITS,getEarnUpgrade,type EarnBenefit} from "./earn-benefits";
import {EarnTierSheet,EarnTierArt} from "./earn-tier-sheet";
import {Header} from "@vsp/design-system/components/composite/header/header";
import {WalletIconButton} from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import {WalletAssetCard} from "@vsp/design-system/components/composite/wallet-asset-card/wallet-asset-card";
import { ClubButton as Button } from "@vsp/design-system/components/base/button/button";
import {Button as CoreButton} from "@vsp/design-system/components/base/button/button";
import {HistoryTransactionList,type HistoryListRow} from "@core-app/(vsp)/core-wallet/flows/_history-row";
import {HistoryRowDetail} from "@core-app/(vsp)/core-wallet/flows/_history-screens";
import {MembershipCardFace} from "@vinclub-app/vinclub-home/visual-10/membership-card-face";
import type {MembershipTier} from "@vinclub-app/vinclub-home/visual-10/membership-tiers";

export type DeckId="balance"|"earn"|"vpoint";
export type DeckAction={label:string;icon:React.ReactNode;onPress:()=>void;glow?:boolean};
export type DeckRow=HistoryListRow;
export type DeckCard={
 id:DeckId;label:string;value:string;note?:string;brand:string;
 hidden?:boolean;onToggleVisibility?:()=>void;rate?:string;benefit?:EarnBenefit;
 /* user 27/11 "card sinh lời show luôn tổng như crypto": dòng lời dưới số dư */
 gain?:string;onTrust?:()=>void;
 /* Huy 16/12 "Chi tiết lợi nhuận là button text nằm dưới 2 cái lãi ở thẻ" */
 onGainDetail?:()=>void;
 stats:{label:string;value:string;positive?:boolean}[];
 actions:DeckAction[];
 /* No rowsTitle = no "Hoạt động gần đây" block (VPoint keeps its history behind the Lịch sử action). */
 rows:DeckRow[];rowsTitle?:string;empty?:string;
 /* Optional artwork on the card face, and extra sections above/below the rows. `close(after)` closes the deck first. */
 art?:string;
 extra?:(close:(after?:()=>void)=>void,benefitEntry?:React.ReactNode)=>React.ReactNode;
 after?:React.ReactNode;
 cta?:{label:string;onPress:()=>void};
 /* "Xem tất cả" next to Giao dịch gần đây. */
 seeAll?:()=>void;
};

/* Decode the hero materials ahead of time so the first open never decodes a large image mid-flight. */
const DECK_ART=["/vinclub-materials/option2/black-pearl.webp","/vinclub-design/cards/machined/gold-field.webp","/sinhloi/intro/earn-hero-chart.webp?v=arrow-v1","/ui-templates/sumeria/vsp/earn/coin-gold.webp?v=earn-green-gold-v1"];
export function warmWalletDeck(){if(typeof window==="undefined")return;const run=()=>DECK_ART.forEach(src=>{const img=new Image();img.decoding="async";img.src=src;void img.decode?.().catch(()=>{})});const idle=(window as Window&{requestIdleCallback?:(cb:()=>void)=>number}).requestIdleCallback;if(idle)idle(run);else window.setTimeout(run,600)}

const EASE="cubic-bezier(.32,.72,0,1)";
const still=()=>isFlowPreview()||typeof window!=="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const appTarget=(id:DeckId)=>document.querySelector<HTMLElement>(`.vh-wallet .vh-cards .vh-card-${id}`);

export function WalletDeck({cards,initial,origin,onClose,returnTarget=appTarget,memberTier="Vàng"}:{cards:DeckCard[];initial:DeckId;origin:DOMRect|null;onClose:()=>void;closeIcon?:React.ReactNode;returnTarget?:(id:DeckId)=>HTMLElement|null;/** Hạng VinClub của user: mặt thẻ VPoint theo hạng (UI-01, Trâm 08/12). */memberTier?:MembershipTier}){
 useCardFlash(".wd-card"); /* Huy 15/12 "thẻ phải có effect flash qua khi click vào" */
 const root=useRef<HTMLDivElement>(null);
 const track=useRef<HTMLDivElement>(null);
 const startIndex=Math.max(0,cards.findIndex(card=>card.id===initial));
 const [index,setIndex]=useState(startIndex);
 const [benefitsOpen,setBenefitsOpen]=useState(false);
 const [detail,setDetail]=useState<HistoryListRow|null>(null);
 const closing=useRef(false);
 const hidden=useRef<HTMLElement|null>(null);
 const active=cards[index]??cards[0];
 const hide=(el:HTMLElement|null)=>{hidden.current?.removeAttribute("data-deck-hidden");hidden.current=el;el?.setAttribute("data-deck-hidden","")};

 /* Open: jump the track to the tapped card, then FLIP that card from its spot in the wallet to the hero slot.
    Compositor-only (transform + opacity). Animations are created paused and started two frames later, so the
    mount/decode frame never eats the start of the motion. */
 useLayoutEffect(()=>{
  const node=root.current,rail=track.current;if(!node||!rail)return;
  const slide=rail.children[startIndex] as HTMLElement|undefined;
  if(slide)rail.scrollLeft=slide.offsetLeft-rail.offsetLeft-(rail.clientWidth-slide.clientWidth)/2;
  hide(returnTarget(cards[startIndex].id));
  if(still())return()=>hide(null);
  const face=slide?.querySelector<HTMLElement>(".wd-card");
  const scale=node.getBoundingClientRect().width/(node.offsetWidth||1)||1;
  const anims:Animation[]=[];
  if(face&&origin){
   const to=face.getBoundingClientRect(),k=origin.width/to.width;
   anims.push(face.animate([{transform:`translate(${(origin.left-to.left)/scale}px,${(origin.top-to.top)/scale}px) scale(${k})`},{transform:"translate(0,0) scale(1)"}],{duration:560,easing:EASE,fill:"backwards"}));
  }
  const scrim=node.querySelector<HTMLElement>(".wd-scrim");
  if(scrim)anims.push(scrim.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out",fill:"backwards"}));
  node.querySelectorAll<HTMLElement>(".wd-head,.wd-dots,.wd-foot").forEach(el=>anims.push(el.animate([{opacity:0},{opacity:1}],{duration:260,delay:140,easing:"ease-out",fill:"backwards"})));
  node.querySelectorAll<HTMLElement>(".wd-slide:not([data-start]) .wd-card").forEach(el=>anims.push(el.animate([{opacity:0,transform:"translateX(32px) scale(.94)"},{opacity:.7,transform:"translateX(0) scale(.94)"}],{duration:440,delay:160,easing:EASE,fill:"backwards"})));
  node.querySelectorAll<HTMLElement>(".wd-body>*").forEach((el,i)=>anims.push(el.animate([{opacity:0,transform:"translateY(48px)"},{opacity:1,transform:"translateY(0)"}],{duration:520,delay:80+i*40,easing:EASE,fill:"backwards"})));
  node.setAttribute("data-animating","");node.setAttribute("data-opening","");
  anims.forEach(animation=>animation.pause());
  let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>anims.forEach(animation=>animation.play()))});
  Promise.all(anims.map(a=>a.finished)).then(()=>{node.removeAttribute("data-animating");node.removeAttribute("data-opening")},()=>{});
  return()=>{cancelAnimationFrame(frame);anims.forEach(animation=>animation.cancel());hide(null)};
 // eslint-disable-next-line react-hooks/exhaustive-deps
 },[]);

 /* Active card follows the snapped slide. */
 const onScroll=()=>{const rail=track.current;if(!rail)return;const centre=rail.scrollLeft+rail.clientWidth/2;let best=0,gap=Infinity;Array.from(rail.children).forEach((child,i)=>{const el=child as HTMLElement;const d=Math.abs(el.offsetLeft-rail.offsetLeft+el.clientWidth/2-centre);if(d<gap){gap=d;best=i}});if(best!==index)setIndex(best)};
 const goTo=(i:number)=>{const rail=track.current,slide=rail?.children[i] as HTMLElement|undefined;if(!rail||!slide)return;rail.scrollTo({left:slide.offsetLeft-rail.offsetLeft-(rail.clientWidth-slide.clientWidth)/2,behavior:still()?"auto":"smooth"})};

 /* Close: the hero card flies back into the wallet stack (to the same card), the rest fades. */
 const close=(after?:()=>void)=>{
  if(closing.current)return;closing.current=true;
  /* Huy 15/12 "vì sao click thì phải back về home rồi mới mở chuyển tiền": mở luồng ngay, ví của tôi mờ dần phía trên luồng — không lộ Home ở giữa. */
  after?.();
  const done=()=>{hide(null);onClose()};
  const node=root.current;if(!node||still()){done();return}
  const face=node.querySelectorAll<HTMLElement>(".wd-card")[index];
  const back=returnTarget(active.id);hide(back);
  const target=back?.getBoundingClientRect()??origin;
  const DUR=460;
  const scale=node.getBoundingClientRect().width/(node.offsetWidth||1)||1;
  const anims:Animation[]=[];
  node.setAttribute("data-animating","");
  if(face&&target&&!after){
   const from=face.getBoundingClientRect(),k=target.width/from.width;
   /* Fly back; over the last 30% fade the flying card out while the real card (partly behind the pocket) shows again,
      so the hand-over has no jump. */
   anims.push(face.animate([{transform:"translate(0,0) scale(1)",opacity:1},{offset:.7,opacity:1},{transform:`translate(${(target.left-from.left)/scale}px,${(target.top-from.top)/scale}px) scale(${k})`,opacity:0}],{duration:DUR,easing:EASE,fill:"forwards"}));
   window.setTimeout(()=>hide(null),DUR*.7);
  }else if(face)anims.push(face.animate([{opacity:1},{opacity:0}],{duration:200,easing:"ease-out",fill:"forwards"}));
  node.querySelectorAll<HTMLElement>(".wd-head,.wd-dots,.wd-body,.wd-foot,.wd-slide:not([data-active]) .wd-card").forEach(el=>anims.push(el.animate([{opacity:1},{opacity:0}],{duration:180,easing:"ease-out",fill:"forwards"})));
  const scrim=node.querySelector<HTMLElement>(".wd-scrim");
  if(scrim)anims.push(scrim.animate([{opacity:1},{opacity:0}],{duration:after?200:360,delay:after?0:80,easing:"ease-out",fill:"forwards"}));
  Promise.all(anims.map(a=>a.finished)).then(done,done);
 };

 useEffect(()=>{const key=(event:KeyboardEvent)=>{if(detail){if(event.key==="Escape"){event.stopPropagation();setDetail(null)}return}if(benefitsOpen||root.current?.querySelector("dialog[open]"))return;if(event.key==="Escape")close();if(event.key==="ArrowRight")goTo(Math.min(cards.length-1,index+1));if(event.key==="ArrowLeft")goTo(Math.max(0,index-1))};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)});

 /* Eye on every card: cards with their own visibility (Sinh lời) use it, the others mask locally. */
 const [masked,setMasked]=useState<Record<string,boolean>>({});
 /* Huy 09/12 "chuỗi đổi hình khác clean hơn": thẻ Tài khoản chính + Số dư Sinh lời bản gọn (nền trơn, logo chìm, chip An toàn xuống đáy) là mặc định; ?deckLook=v1 = bản cũ để so sánh. */
 const deckLook=useSearchParams().get("deckLook")==="v1"?"v1":"clean";
 const isHidden=(card:DeckCard)=>card.onToggleVisibility?!!card.hidden:!!masked[card.id];
 const toggleHidden=(card:DeckCard)=>card.onToggleVisibility?card.onToggleVisibility():setMasked(m=>({...m,[card.id]:!m[card.id]}));
 /* UI = VSP DLS (@vsp-dls/*): Header (close), WalletAssetCard, ServiceItem, FixedBottom + Button; colours and type from DLS tokens. */
 return <div ref={root} className="wd-root" data-deck-look={deckLook} data-active-kind={active.id} data-earn-disabled={active.id==="earn"&&!!active.cta||undefined} data-benefits-open={benefitsOpen||undefined} role="dialog" aria-modal="true" aria-label="Ví của bạn">
  <div className="wd-scrim" aria-hidden/>
  {/* user 27/11 "thiếu status bar · header Tài khoản chính, Ví Sinh lời": status bar riêng + tiêu đề theo thẻ đang xem */}<div className="wd-head"><Header hostTypography background={false} title={active.id==="earn"?"Ví Sinh lời":active.label /* user 14/12: tiêu đề = tên thẻ, đồng bộ chồng ví Tiện ích */} leading={<WalletIconButton icon="close" label="Đóng ví" onClick={()=>close()}/>} trailing={active.id==="earn"&&active.actions.find(a=>a.label==="Cài đặt")?<WalletIconButton icon={Settings02Icon} label="Cài đặt" onClick={()=>active.actions.find(a=>a.label==="Cài đặt")!.onPress()}/>:undefined /* Huy 15/12 "cài đặt cho thành icon ở góc ví sinh lời", "top header" */}/></div>
  <div className="wd-scroll">
  <div ref={track} className="wd-track" onScroll={onScroll} role="tablist" aria-label="Chọn ví">
   {cards.map((card,i)=><div key={card.id} className="wd-slide" data-start={i===startIndex||undefined} data-active={i===index||undefined}>
    <WalletAssetCard as="div" /* không lồng nút mắt trong thẻ dạng nút (hydration) */ role="tab" tabIndex={0} onKeyDown={event=>{if(event.target===event.currentTarget&&(event.key==="Enter"||event.key===" ")){event.preventDefault();if(i!==index)goTo(i);else if(card.cta)close(card.cta.onPress)}}} aria-selected={i===index} className="wd-card" data-kind={card.id} data-rank={card.id==="earn"?card.benefit?.id:undefined} data-art={card.art?"":undefined} onPress={()=>i===index?(card.cta?close(card.cta.onPress):undefined):goTo(i)}>
     {/* user 27/11 "2 card clean hơn, quy hoạch giống ví Sinh lời": nhãn (+ mắt ở Tài khoản chính) · số dư · hình 3D góc dưới phải */}<span className="wd-card-top"><span>{card.label /* user 14/12, Huy 15/12: tên thẻ = tên ở chồng ví Tiện ích (VCL Số dư sinh lời · GSM V-Smart Earn) */}</span>{/* user 02/12 "Số dư sinh lời ko có eyes" (Figma Số dư + view) */}<IconButton className="wd-card-eye" size="24" iconSize={18} icon={isHidden(card)?ViewOffSlashIcon:ViewIcon} label={isHidden(card)?`Hiện số dư ${card.label}`:`Ẩn số dư ${card.label}`} aria-pressed={isHidden(card)} onClick={event=>{event.stopPropagation();toggleHidden(card)}}/></span>
     <strong>{card.id==="earn"&&card.cta?"Lên đến 5,75%/năm":isHidden(card)&&!card.onToggleVisibility?"••••••":card.value}</strong>{card.gain&&!isHidden(card)&&(()=>{const [l1,v1,l2,v2]=card.gain.split("|");const pos=(v:string)=>/[1-9]/.test(v);return <span className="wd-card-gain"><span><small>{l1}</small><b data-positive={pos(v1)||undefined}>{pos(v1)?"+":""}{v1}</b></span><span><small>{l2}</small><b data-positive={pos(v2)||undefined}>{pos(v2)?"+":""}{v2}</b></span>{card.onGainDetail&&<TextButton size={20} className="wd-card-gain-detail" rightIcon={<Icon icon={ArrowRight01Icon} size={16} aria-hidden/>} onClick={e=>{e.stopPropagation();card.onGainDetail!()}}>Chi tiết lợi nhuận</TextButton>}</span>})()}{/* Huy 10/12: "An toàn và đảm bảo" rời mặt thẻ → dòng dưới các ô Sinh lời (client.tsx) */}
     {/* user 27/11 "logo giống QR: GSM trắng, VCL gold" — cắt từ khung animation nút Quét QR */}{/* user 02/12 "bỏ logo ở tk chính": bỏ logo V + vệt sáng trên thẻ Tài khoản chính */}
     {/* user 06/12 "2 cái thẻ ko đồng bộ": thẻ VPoint dùng đúng mặt thẻ hạng ở Home (MembershipCardFace); UI-01 (Trâm 08/12): theo hạng của user, không cố định Vàng. */}{card.id==="earn"&&<VinpayMetalSurface/>}{card.id==="vpoint"&&<span className="wd-card-member" aria-hidden><MembershipCardFace tier={memberTier} showPoints={false}/></span>}{/* user 06/12 "mấy cái thẻ này logo phải ở giữa", "logo ở sinh lời phải đi theo hạng lợi suất": logo nằm giữa thẻ, nhỏ và nhạt như thẻ ở màn chào — VinPay chữ V bạc, VPoint biểu tượng vàng, Sinh lời chữ V theo hạng lợi suất (Cơ bản / Đồng hành / Ưu tiên / Đặc quyền). */}{(()=>{const src=card.id==="balance"?"/wallet-logo/logo-main.webp":card.art?.includes("vinpay-v-")?card.art:null;return src?card.id==="earn"||card.id==="balance"?<img className="wd-card-logo wd-card-app-mark" src={card.id==="earn"?src/* Huy 15/12 "sai, phải là badge của Cơ bản": thẻ Sinh lời = huy hiệu V kính theo hạng (vinpay-v-base…) như ở Túi Sinh Lời */:"/brand/vinpay-2026/mark-gold-glass.webp"} alt="" aria-hidden decoding="async"/>/* Huy 15/12 "sai rồi cái badge chứ": thẻ Sinh lời + Số dư ví dùng đúng dấu V vàng kính của bộ logo 2026 (như thẻ ở Tiện ích), bỏ huy hiệu tròn kim loại lỏng *//* Huy 15/12 "logo ko đồng bộ với bên trong cái thẻ đen và cái thẻ xanh là badge": thẻ Số dư ví = cùng dấu kim loại lỏng vàng như Tiện ích; thẻ Sinh lời = huy hiệu tròn kim loại vàng *//* Huy 15/12 "logo như home", "cần màu khác phù hợp thẻ": dấu V kim loại vân tam giác như thẻ hạng ở Home, cùng tông thẻ — đen bóng trên thẻ Số dư ví, xanh lục đậm trên thẻ Sinh lời (Codex); thay đĩa kim loại lỏng và huy hiệu hạng */:<img className="wd-card-logo" data-kind={card.id} src={src} alt="" aria-hidden decoding="async"/>:null})()}{card.art&&!card.art.includes("vinpay-v-")&&<span className="wd-card-art-wrap" aria-hidden><img className="wd-card-art" src={card.art} alt="" width={150} height={139} decoding="async"/>{/* A coin drops into the piggy's slot every few seconds — review 01/12 TI-earn-*: art biểu đồ + đồng xu không có khe heo, nên chỉ thả xu khi art là heo. */}{card.art.includes("piggy")&&[0,1,2].map(i=><img key={i} className="wd-coin" style={{"--i":i} as React.CSSProperties} src="/ui-templates/sumeria/vsp/earn/coin-gold.webp?v=earn-green-gold-v1" alt="" width={28} height={28} decoding="async"/>)}</span>}
    </WalletAssetCard>
   </div>)}
  </div>
  {cards.length>1&&<div className="wd-dots" aria-hidden>{cards.map((card,i)=><i key={card.id} data-on={i===index||undefined}/>)}</div>/* Huy 15/12 "ko swipe dc thì đâu có dot indicator": một thẻ thì không hiện chấm */}
   {/* CTA sits right under the card (not pinned to the bottom). */}
   {active.cta&&<div className="wd-foot wd-foot-inline" data-kind={active.id}>{active.id==="earn"?<nav className="wd-actions wd-actions-cta" data-count={1} style={{padding:0}}><CoreButton size="48" tone="white" className="wd-cta" data-cta="primary" data-glow onClick={()=>close(active.cta?.onPress)}>{active.cta.label}</CoreButton></nav>:<nav className="wd-actions wd-actions-cta" data-count={1} style={{padding:0}}><CoreButton size="48" className="wd-act-btn" data-cta="primary" motion="glow" onClick={()=>close(active.cta?.onPress)}>{active.cta.label}</CoreButton></nav>/* user 27/11: chưa kích hoạt → laze trên CTA. user 26/11 "chỉ có btn trắng": Kích hoạt ngay = nút trắng như thẻ Sinh lời */}</div>}
  <div className="wd-body" key={active.id} data-kind={active.id}>
   {/* Main actions: DLS round Button (primary = black, size48) per card; the set swaps with the card as you swipe. */}
   {/* user 27/11 "các button cũng đang sai rule": 1–2 action = nút CTA (pill) như ví ở Tiện ích; 3+ = nút tròn. Chưa nạp → laze trên CTA. */}
   {(()=>{const acts=active.id==="earn"?active.actions.filter(a=>a.label!=="Cài đặt"):active.actions;return <>{acts.length>0&&acts.length<=2&&<nav className="wd-actions wd-actions-cta" aria-label={`Thao tác · ${active.label}`} data-count={acts.length}>{acts.map((action,i)=><CoreButton key={action.label} size="48" variant={i===0?"primary":"secondary"} leftIcon={action.icon} className="wd-act-btn" data-cta={i===0?"primary":"secondary"} motion={action.glow?"glow":"none"} onClick={()=>close(action.onPress)}>{action.label}</CoreButton>)/* user 04/12 "dùng design system button": 1–2 action = DLS Button (primary · secondary), không nút HTML tự style */}</nav>}
   {acts.length>2&&<nav className="wd-actions" aria-label={`Thao tác · ${active.label}`} data-count={acts.length}>{acts.map(action=><span key={action.label} className="wd-action" data-glow={action.glow||undefined}><Button variant="primary" size="48" className="wd-round" aria-label={action.label} onClick={()=>close(action.onPress)}>{action.icon}</Button><small aria-hidden>{action.label}</small></span>)}</nav>}</>})()}
   {/* Below the actions: content sits on a light sheet over the black top. */}
   <div className="wd-sheet">
   {active.stats.length>0&&<div className="wd-stats">{active.stats.map(stat=><div key={stat.label}><small>{stat.label}</small><b data-positive={stat.positive||undefined}>{stat.value}</b></div>)}</div>}
   {active.extra?.(close,active.id==="earn"&&active.benefit?<Card padding="none" gap="none" className="wd-earn-widget wd-earn-tier-widget" onPress={()=>setBenefitsOpen(true)} /* Huy 15/12 "lợi suất click vào cả cục ko phải 1 cái" */ aria-label={`Lợi suất của bạn ${active.benefit.rate}%/năm`}>{/* user 27/11: icon · Cơ bản · đến X%/năm · progress hạng tiếp theo · Xem chi tiết */}<b className="wd-tier-title">Lợi suất của bạn</b>{/* Huy 15/12 "lợi suất cơ bản -> Lợi suất của bạn" */}{/* user 04/12 "nhìn rối, bỏ dòng cơ bản": tiêu đề mang tên hạng — Lợi suất cơ bản · icon + lãi · CTA */}{/* user 27/11 out-the-box: số lãi hiện tại là chính; thanh 4 hạng cho thấy mình đang ở đâu; dòng dưới là hạng kế + lãi */}{(()=>{const conds=getEarnUpgrade(active.benefit!.id);const p=conds.length?conds.filter(c=>c.met).length/conds.length:0;const next=EARN_BENEFITS.find(b=>b.rankIndex===active.benefit!.rankIndex+1);return <><strong className="wd-tier-rate"><span>{active.benefit!.rate}%<small>/năm</small></span></strong><span className="wd-tier-track">{EARN_BENEFITS.map(b=><i key={b.id} data-on={b.rankIndex<=active.benefit!.rankIndex||undefined} style={b.rankIndex===active.benefit!.rankIndex+1?{"--p":p} as React.CSSProperties:undefined} data-next={b.rankIndex===active.benefit!.rankIndex+1||undefined}/>)}</span></>})()}{/* user 27/11 "gom lại 1 câu: nhận lãi [cao nhất]" — thay dòng Cao nhất + Xem chi tiết */}{(()=>{const top=EARN_BENEFITS[EARN_BENEFITS.length-1];return <><EarnTierArt className="wd-earn-widget-badge" benefit={EARN_BENEFITS.find(b=>b.rankIndex===active.benefit!.rankIndex+1)??active.benefit!} size={96}/>{/* Huy 15/12 "badge khác đâu": ô Lợi suất hiện huy hiệu hạng kế tiếp (mục tiêu của "Lên hạng"), khác huy hiệu hạng hiện tại trên thẻ */}{/* Huy 15/12 "badge phải bỏ vào widget": huy hiệu hạng góc phải dưới, tách khỏi nút */}<TextButton className="wd-tier-howto" size={20} tabIndex={-1} aria-hidden onClick={e=>{e.stopPropagation();setBenefitsOpen(true)}} rightIcon={<Icon icon={ArrowRight01Icon} size={16} aria-hidden/>}>Lên hạng</TextButton>{/* Huy 15/12 "Cách tăng hạng là text btn cho widget", "button đè badge và cần badge khác đâu": bỏ huy hiệu ở ô, nút chữ căn trái đáy ô */}{/* user 04/12 "ko alignment, icon đem xuống dòng 3": lãi thẳng hàng "90 ngày", icon hạng là dòng 3, CTA dòng cuối (icon chung dòng CTA làm tràn chữ) */}</>})()}</Card>:undefined)}
   {/* Same row component as "Lịch sử giao dịch". */}
   {active.rowsTitle&&<div className="wd-rows" aria-label={active.rowsTitle}><HistoryTransactionList title={active.rowsTitle} rows={active.rows} empty={active.empty} showSource={false} onPress={setDetail} onSeeAll={active.seeAll?()=>close(active.seeAll):undefined}/></div>}
   {active.after}
   </div>
  </div>
  </div>
 {detail&&<section className="wd-detail" role="dialog" aria-modal="true" aria-label="Chi tiết giao dịch"><HistoryRowDetail row={detail} scenarioId="wallet-deck-detail" onBack={()=>setDetail(null)}/></section>}
 {active.id==="earn"&&active.benefit&&<EarnTierSheet open={benefitsOpen} current={active.benefit} levels={EARN_BENEFITS} upgrade={getEarnUpgrade(active.benefit.id)} onClose={()=>setBenefitsOpen(false)}/>}
 </div>;
}
