"use client";
import {useCallback,useEffect,useLayoutEffect,useRef,useState,type ReactNode,useMemo,useSyncExternalStore} from "react";
import {WalletLiquidOptics} from "../../../(vinpay)/ui-templates/sumeria/vsp/wallet-liquid-optics";
import {Wifi, X,ChevronLeft,Scan} from "lucide-react";
import {Button} from "@vsp-dls/button";
import {homeV15Metrics as fit} from "@vsp-dls/metrics";
import {HomeQrMark} from "@vsp-dls/home-qr-mark";
import {HomeStatusBar} from "@vsp-dls/home-header";
import {HomeHeader} from "@vsp-dls/home-header";
import {AssetSummary} from "@vsp-dls/asset-summary";
import {HomeBottomBar} from "./home-bottom-bar";
import {GsmIslandBar} from "../../../(vinpay)/ui-templates/sumeria/vsp/gsm-island-bar";
/** <html data-brand> (BrandSync / Design Engine brand switch, live). */
const subscribeHtmlBrand=(onChange:()=>void)=>{const o=new MutationObserver(onChange);o.observe(document.documentElement,{attributes:true,attributeFilter:["data-brand"]});return()=>o.disconnect()};
import {EmptyState} from "@core/components/ui/feedback-state";
/* App review build (user 2026-11-17): tabs not ready for review are locked behind "Đang phát triển". ?unlock=1 opens them. */
const LOCKED_TABS=new Set(["VinCare"]);
import {V15Onboarding} from "./v15-onboarding";
import {useHomeReviewConfig} from "./home-review-config";
import {installTapHaptics,nativeBridge} from "@vinclub/lib/haptic";
import {NotificationSolidIcon,WalletSolidIcon, HomeIcon, HomeSolidIcon, DashboardSquareIcon, DashboardSquareSolidIcon, ShoppingBagIcon, ShoppingBagSolidIcon, VoucherIcon, VoucherSolidIcon, QrCodeIcon} from "../december/source-icons";
import "../../vsp-tokens.css";
import "./gold-home.css";
import {DiscoveryCards} from "./discovery-cards";
import {HomeDiscoverySheet,SHEET_MIN} from "./home-discovery-sheet";
import dynamic from "next/dynamic";
import "@vinclub-app/brand-splash/glass-studies.css";
import {GoldTierDetail} from "./gold-tier-detail";
import type {FlyRect} from "../december/tier-detail";
import {type NextAction} from "./next-recommendations";
import {ActivationLabel} from "./activation-label";
import {FluidSurface} from "./fluid-surface";
import "./red-shader.css";
import {useCardTilt} from "./use-card-tilt";
import {ContourPattern} from "./contour-pattern";
import {GoldNotifications} from "./gold-notifications";
import {GoldProfile} from "./gold-profile";
import {ProfileGlassIcon} from "./profile-glass-icon";
import {playRevolutZoom} from "../revolut-zoom";
import {MembershipCardFace} from "./membership-card-face";
import {resolveMembershipTier,type MembershipTier} from "./membership-tiers";
import {SdkLoadingView,type SdkFly} from "../../../(vinpay)/ui-templates/sumeria/vsp/sdk-loading";
const GlassLaunchPreview=dynamic(()=>import("@vinclub-app/brand-splash/glass-launch-preview").then(module=>module.GlassLaunchPreview),{ssr:false});
export function GoldHome({redShader=false,classicBalance=false,skipSplash=false,entryZoom=0,initialTab="Trang chủ",shoppingContent}:{redShader?:boolean;classicBalance?:boolean;skipSplash?:boolean;entryZoom?:number;initialTab?:string;shoppingContent?:(onFlowChange:(open:boolean,statusBarLight:boolean)=>void)=>ReactNode}){
 const tilt=useCardTilt();
 const review=useHomeReviewConfig();
 const [showSplash,setShowSplash]=useState(!skipSplash);
 // The Signup preview starts here; the original Home stays underneath until registration finishes.
 const [signupStage,setSignupStage]=useState<"on"|"leaving"|"off">(()=>typeof window!=="undefined"&&new URLSearchParams(location.search).get("onboarding")==="1"?"on":"off");
 const [signupArriving,setSignupArriving]=useState(false);
 const [signupHandoff,setSignupHandoff]=useState<"flying"|"done"|null>(null);
 const signupPending=showSplash||signupStage==="on";
 const signupCardTarget=useCallback(()=>tilt.card.current?.getBoundingClientRect()??null,[tilt.card]);
 const leaveSignup=useCallback((handoff:boolean)=>{setSignupStage("leaving");if(handoff){setSignupHandoff("flying");setTier("Thành viên")}setSignupArriving(true)},[]);
 const finishSignup=useCallback(()=>{setSignupStage("off");setSignupHandoff(value=>value?"done":null)},[]);
 useLayoutEffect(()=>{
  const node=phone.current;if(!node)return;
  const account=node.querySelector<HTMLElement>(".gold-account:not(.gold-header-balance)"),card=node.querySelector<HTMLElement>(".gold-bank-card"),header=node.querySelector<HTMLElement>(".gold-header"),search=node.querySelector<HTMLElement>(".gold-sheet-search"),dock=node.querySelector<HTMLElement>("[data-vsp-glass-bar]");
  if(!account||!card)return;
  if(!classicBalance){const measure=()=>{node.style.setProperty("--account-bottom",`${account.offsetTop+account.offsetHeight}px`);node.style.setProperty("--member-card-height",`${card.offsetHeight}px`)};const observer=new ResizeObserver(measure);observer.observe(account);observer.observe(card);measure();window.addEventListener("resize",measure);return()=>{observer.disconnect();window.removeEventListener("resize",measure)}}
  if(!header||!search||!dock)return;
  let frame=0,last="";
  const measure=()=>{
   const liveSearch=node.querySelector<HTMLElement>(".gold-sheet-search");if(!liveSearch||header.offsetHeight===0)return;
   const width=node.clientWidth,height=window.innerHeight,headerEnd=header.offsetTop+header.offsetHeight,summary=account.offsetHeight,nav=dock.getBoundingClientRect().height,searchHeight=liveSearch.offsetHeight;
   const signature=[width,height,headerEnd,summary,nav,searchHeight].join('/');if(signature===last)return;last=signature;
   const compact=height<=fit.compactHeight,gap=compact?fit.compactGap:fit.normalGap,spacer=compact?fit.compactSpacer:fit.normalSpacer,dockGap=compact?fit.compactDockGap:fit.dockGap;
   const sheetFixed=spacer+searchHeight+(compact?fit.compactRailGap:fit.railGap)+dockGap+nav;
   const sheetGap=fit.sheetGap;
   const ratio=fit.cardAspectRatio,fullWidth=width-fit.cardHorizontalInsets,maxBanner=Math.min(fit.bannerMaxWidth,fullWidth)/fit.bannerRatio;
   const banner=Math.min(maxBanner,Math.max(fit.bannerMinHeight,height-sheetFixed-headerEnd-summary-fit.minTopGap-gap-fullWidth/ratio-sheetGap));
   let cardWidth=fullWidth;
   const available=height-sheetFixed-banner-headerEnd-summary-gap-fit.minTopGap;
   if(cardWidth/ratio+sheetGap>available)cardWidth=Math.max(fit.cardMinWidth,Math.min(fullWidth,(available-sheetGap)*ratio));
   const cardHeight=cardWidth/ratio;
   const spaceAbove=Math.max(fit.minTopGap,height-sheetFixed-banner-headerEnd-summary-cardHeight-gap-sheetGap);
   const tallScreenLift=width>=fit.tallWidth&&height>=fit.tallHeight?fit.tallLift:0;
   const lift=Math.min(fit.maxLift+tallScreenLift,Math.max(0,(height-fit.referenceHeight)*fit.liftFraction)+tallScreenLift,Math.max(0,spaceAbove-fit.minTopGap));
   const margin=spaceAbove-lift;
   const props:Record<string,number>={"--home-layout-margin":margin,"--home-layout-card-width":cardWidth,"--home-layout-sheet-height":sheetFixed+banner+lift,"--home-layout-banner-height":banner,"--home-layout-banner-width":banner*fit.bannerRatio,"--home-sheet-spacer":spacer,"--home-layout-dock-gap":dockGap+lift,"--home-card-gap":gap,"--home-sheet-gap":sheetGap};
   for(const [key,value] of Object.entries(props))node.style.setProperty(key,`${value}px`);
   node.dataset.homeFit="true";node.dataset.homeTiny=banner<132?"true":"false";node.dataset.homeBannerCompact=banner<164?"true":"false";
   node.style.setProperty("--account-bottom",`${account.offsetTop+account.offsetHeight}px`);node.style.setProperty("--member-card-height",`${card.offsetHeight}px`);
  };
  const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(measure)};
  const observer=new ResizeObserver(schedule);[node,account,header,search,dock].forEach(el=>observer.observe(el));measure();window.addEventListener("resize",schedule);window.visualViewport?.addEventListener("resize",schedule);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("resize",schedule);window.visualViewport?.removeEventListener("resize",schedule)};
 },[classicBalance]);
 const [flowOpen,setFlowOpen]=useState(false); const [sdkLoading,setSdkLoading]=useState(true);const [sdkFly,setSdkFly]=useState<SdkFly>(); useEffect(()=>{const q=new URLSearchParams(location.search);const expect=q.get("brand")==="gsm"&&!q.get("arrive")&&q.get("sdkLoading")!=="0";setSdkLoading(expect);const safety=expect?window.setTimeout(()=>setSdkLoading(false),6000):0;const on=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vsp-sdk-loading"){/* Huy 15/12 "xong nhập vào cái thẻ": SDK gửi vị trí dấu trên thẻ ví (toạ độ trong iframe) → cộng vị trí iframe, dấu ở màn chờ bay vào */const t=event.data.target as SdkFly|undefined;const frame=t&&[...document.querySelectorAll("iframe")].find(f=>f.contentWindow===event.source);if(t&&frame){const r=frame.getBoundingClientRect();setSdkFly({x:t.x+r.left,y:t.y+r.top,size:t.size,card:t.card&&{l:t.card.l+r.left,t:t.card.t+r.top,r:t.card.r+r.left,b:t.card.b+r.top,radius:t.card.radius}})}setSdkLoading(Boolean(event.data.on))}};window.addEventListener("message",on);return()=>{window.clearTimeout(safety);window.removeEventListener("message",on)}},[]);/* Huy 15/12 "loading vẫn có bottom bar": ẩn thanh tab ngay từ đầu khi sắp mở SDK GSM, chờ SDK báo xong (tối đa 6s) *//* Huy 15/12 "màn loading vinpay thì ko cần bottom bar" */ const [sheetOpen,setSheetOpen]=useState(false);/* Tiện ích: sheet đồng ý chia sẻ dữ liệu đang mở → ẩn thanh tab */
 const [shoppingStatusLight,setShoppingStatusLight]=useState(true);
 const [walletActive,setWalletActive]=useState(false);const [walletInactive,setWalletInactive]=useState(false) /* user 2026-11-23: ví chưa kích hoạt ⇒ tab Tiện ích cũng chưa kích hoạt (có "Kích hoạt ngay") */;
 const [billDue,setBillDue]=useState(false);
 /* Tiện ích wallet (chốt): dark (noir) by default, ?walletDesign=pearl for light, ?walletDesign=off for the previous glass wallet. */
 const [walletDesign,setWalletDesign]=useState<"pearl"|"noir"|"off">("noir");
 useEffect(()=>{const v=new URLSearchParams(location.search).get("walletDesign");if(v==="noir"||v==="off"||v==="pearl"){setWalletDesign(v);setWalletDark(v==="noir")}},[]);
 const [walletDark,setWalletDark]=useState(true);
 /* Host (Design Engine) switches the wallet option: relay to the Tiện ích frame live; before that frame exists, pick its first src. */
 /* The Tiện ích frame reports which status ink it needs (light over the dark wallet, dark over its light wallet screen). */
 useEffect(()=>{const on=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vinclub:status-ink")setWalletDark(Boolean(event.data.light))};window.addEventListener("message",on);return()=>window.removeEventListener("message",on)},[]);
 useEffect(()=>{const on=(event:MessageEvent)=>{if(event.origin!==location.origin||event.data?.type!=="vinclub:wallet-design")return;const d=event.data.design;if(d!=="pearl"&&d!=="noir")return;setWalletDark(d==="noir");
  const frame=document.querySelector<HTMLIFrameElement>('.gold-tab-panel[aria-label="Tiện ích"] iframe');if(frame?.contentWindow)frame.contentWindow.postMessage({type:"vinclub:wallet-design",design:d},location.origin);else setWalletDesign(d)};
  window.addEventListener("message",on);return()=>window.removeEventListener("message",on)},[]);
 const [tier,setTier]=useState<MembershipTier>("Vàng");
 useEffect(()=>{const q=new URLSearchParams(location.search);setTier(resolveMembershipTier(q.get("tier")));setWalletActive(q.get("wallet")==="active");setWalletInactive(q.get("wallet")==="inactive");setBillDue(q.get("bill")==="1");const listen=(event:MessageEvent)=>{if(event.origin!==location.origin||event.source!==window.parent||event.data?.type!=="vinclub:scenario")return;setWalletActive(event.data.wallet==="active");setBillDue(Boolean(event.data.billDue));if(event.data.tier!==undefined)setTier(resolveMembershipTier(event.data.tier))};window.addEventListener("message",listen);return()=>window.removeEventListener("message",listen)},[]);
 const navigation=useRef<HTMLElement>(null);
 const phone=useRef<HTMLDivElement>(null);const discovery=useRef({height:SHEET_MIN,scroll:0});
 const paintNow=useCallback(()=>{const node=phone.current;if(!node)return;const {height,scroll}=discovery.current;const lift=classicBalance?0:Math.max(0,height-SHEET_MIN);const progress=Math.min(1,lift/Math.max(1,innerHeight-SHEET_MIN-164));const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;node.style.setProperty("--home-sheet-height",`${height}px`);node.style.setProperty("--home-parallax",`${reduced?0:Math.min(100,lift*.12+scroll*.06)}px`);node.style.setProperty("--discovery-progress",`${progress}`);node.style.setProperty("--recommendation-opacity",`${Math.max(.75,1-progress*.25)}`);node.toggleAttribute("data-discovery-covered",progress>.65);const sheet=node.querySelector<HTMLElement>(".gold-discovery-sheet"),accountBottom=parseFloat(node.style.getPropertyValue("--account-bottom"))||0;node.toggleAttribute("data-balance-covered",Boolean(sheet)&&accountBottom>0&&sheet!.getBoundingClientRect().top-node.getBoundingClientRect().top<=accountBottom);const next=node.querySelector<HTMLElement>(".gold-next");if(next)next.inert=false},[classicBalance]);
 /* iOS: kéo sheet/cuộn bắn sự kiện dày hơn frame; gộp về 1 lần vẽ/frame để khỏi đo layout + đổi CSS var liên tục (gây lag). */
 const parallaxFrame=useRef(0);
 const paintParallax=useCallback(()=>{if(parallaxFrame.current)return;parallaxFrame.current=requestAnimationFrame(()=>{parallaxFrame.current=0;paintNow()})},[paintNow]);
 useEffect(()=>()=>cancelAnimationFrame(parallaxFrame.current),[]);
 useEffect(()=>{const footer=navigation.current,node=phone.current;if(!footer||!node)return;const measure=()=>{if(!footer.hidden)node.style.setProperty("--home-nav-height",`${footer.getBoundingClientRect().height}px`)};const observer=new ResizeObserver(measure);observer.observe(footer);measure();return()=>observer.disconnect()},[]);
 const onSheetHeight=useCallback((height:number)=>{discovery.current.height=height;paintParallax()},[paintParallax]);
 const onListScroll=useCallback((scroll:number)=>{discovery.current.scroll=scroll;paintParallax()},[paintParallax]);
 /* Đang nằm trong iframe (khung iPhone trên desktop) thì giữ status giả 9:41: luật mobile trong CSS chỉ áp khi html không có data-framed. */
 useEffect(()=>{if(window.parent!==window)document.documentElement.dataset.framed="1"},[]);
 /* Haptic khi chạm thanh tab (iPhone: công tắc ẩn; app: bridge) — như Home gốc. */
 useEffect(()=>installTapHaptics("[data-vsp-glass-bar] button"),[]);
 const [detailFrom,setDetailFrom]=useState<FlyRect|null>(null);
 const [activationOpen,setActivationOpen]=useState(false);/* Query thêm cho iframe kích hoạt: màn chào Tiện ích sau khi đồng ý chia sẻ gửi walletLevel=none&shareConsent=current + entry để X của onboarding quay về đúng màn chào. */const [activationQuery,setActivationQuery]=useState("");
 const [onboardingZoom,setOnboardingZoom]=useState(0);
 const entryStarted=useRef(false);
 const beginHomeReveal=useCallback(()=>{if(entryStarted.current)return;entryStarted.current=true;setOnboardingZoom(value=>value+1)},[]);
 useLayoutEffect(()=>{if((!onboardingZoom&&!entryZoom)||!phone.current)return;return playRevolutZoom(phone.current,"home")},[onboardingZoom,entryZoom]);
 const activationFrame=useRef<HTMLIFrameElement>(null);
 useEffect(()=>{const receive=(event:MessageEvent)=>{if(event.origin!==location.origin||event.source!==activationFrame.current?.contentWindow)return;if(event.data?.type==="vsp-activation-close"){const overlay=activationFrame.current?.closest<HTMLElement>(".gold-activation");if(overlay&&!matchMedia("(prefers-reduced-motion: reduce)").matches)overlay.animate([{opacity:1,translate:"0 0"},{opacity:0,translate:"0 32px"}],{duration:240,easing:"ease-in",fill:"forwards"}).finished.then(()=>setActivationOpen(false));else setActivationOpen(false)}if(event.data?.type==="vsp-activation-handoff"){/* user 2026-11-25 "liên kết như thiệp đỏ vào home": trả toạ độ ví thật của Tiện ích (toạ độ khung kích hoạt) */const util=document.querySelector<HTMLIFrameElement>('iframe[title="Tiện ích"]'),act=activationFrame.current;let rect=null;try{const lw=util?.contentDocument?.querySelector<HTMLElement>(".vh-wallet .lw");if(util&&act&&lw&&util.getBoundingClientRect().width>0){const u=util.getBoundingClientRect(),a=act.getBoundingClientRect(),l=lw.getBoundingClientRect();rect={x:u.left+l.left-a.left,y:u.top+l.top-a.top,w:l.width,h:l.height}}}catch{}act?.contentWindow?.postMessage({type:"vsp-activation-target",rect},location.origin);if(rect)util?.contentWindow?.postMessage({type:"vsp-wallet-hide"},location.origin)}
  if(event.data?.type==="vsp-activation-complete"){setWalletActive(true);const overlay=activationFrame.current?.closest<HTMLElement>(".gold-activation");if(event.data?.handoff&&overlay){overlay.animate([{opacity:1},{opacity:0}],{duration:240,easing:"ease-out",fill:"forwards"});window.setTimeout(()=>setActivationOpen(false),240)}else setActivationOpen(false);setOnboardingZoom(value=>value+1);document.querySelector<HTMLIFrameElement>('iframe[title="Tiện ích"]')?.contentWindow?.postMessage({type:"vsp-wallet-activated"},location.origin)}};window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive)},[]);
 const [utilityEntry,setUtilityEntry]=useState("");
 const [svcLayout,setSvcLayout]=useState("");useEffect(()=>{setSvcLayout(new URLSearchParams(location.search).get("svcLayout")??"")},[]);
 /* ?motion=float → ví chưa kích hoạt có vật thể trôi lên (Type Kích hoạt ví, user 04/12). */
 const [walletMotion,setWalletMotion]=useState("");useEffect(()=>{setWalletMotion(new URLSearchParams(location.search).get("motion")??"")},[]);
 const [utilityVersion,setUtilityVersion]=useState(0);

 /* src Tiện ích cố định trong một phiên iframe: kích hoạt xong không đổi src (đổi src = tải lại) */
 const utilityStartsInactive=useMemo(()=>walletInactive&&!walletActive&&new URLSearchParams(location.search).get("launch")!=="1",[walletInactive,utilityVersion]); // eslint-disable-line react-hooks/exhaustive-deps
 const openMember=()=>{const card=tilt.card.current;if(!card)return;tilt.leave();const rect=card.getBoundingClientRect();setDetailFrom({x:rect.x-(innerWidth-Math.min(480,innerWidth))/2,y:rect.y,w:rect.width,h:rect.height})};
 const [tab,setTab]=useState(initialTab);
 /* user 27/11: GreenSM tab Profile = trang Cài đặt (có thẻ profile), thanh island vẫn hiện. */
 const [gsmTab,setGsmTab]=useState<"home"|"profile">("home");
 /* Tiện ích GSM: chuông trên header "Ví VinPay" mở trang Thông báo của host (user 27/11). */
 useEffect(()=>{const on=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vinpay:notifications")setPanel("Thông báo")};window.addEventListener("message",on);return()=>window.removeEventListener("message",on)},[]);
 const [unlocked,setUnlocked]=useState(false);
 useEffect(()=>{setUnlocked(new URLSearchParams(location.search).get("unlock")==="1")},[]);
 const [visited,setVisited]=useState<string[]>(initialTab==="Trang chủ"?[]:[initialTab]);
 const reportShopping=useCallback((open:boolean,statusBarLight:boolean)=>{setFlowOpen(open);setShoppingStatusLight(statusBarLight)},[]);
 /* While the Tiện ích frame boots, pause the QR shader so the frame gets the CPU (released on load, or after 5s). */
 const utilityMounted=visited.includes("Tiện ích");
 useEffect(()=>{if(!utilityMounted)return;const root=document.documentElement;root.setAttribute("data-fluid-pause","");const t=setTimeout(()=>root.removeAttribute("data-fluid-pause"),5000);return()=>{clearTimeout(t);root.removeAttribute("data-fluid-pause")}},[utilityMounted,utilityVersion]);
 /* Warm the Tiện ích frame in the background once Home has settled, so opening the tab only has to show it
    (no iframe boot, hydration or wallet drawing at tap time). The panel stays hidden; see gold-home.css. */
 useEffect(()=>{const w=window as Window&{requestIdleCallback?:(cb:()=>void,o?:{timeout:number})=>number;cancelIdleCallback?:(id:number)=>void};let idle=0;
  /* Huy 10/12 "sao lag quá" (video màn chào Tiện ích): mở thẳng một tab (entryTab) thì không làm ấm Mua sắm — iframe Mua sắm khởi động giữa lúc video chạy gây giật. */
  if(new URLSearchParams(location.search).get("entryTab"))return;
  const t=setTimeout(()=>{const warm=()=>setVisited(current=>[...new Set([...current,"Tiện ích","Mua sắm"])]);if(w.requestIdleCallback)idle=w.requestIdleCallback(warm,{timeout:2000});else warm()},1500);
  return()=>{clearTimeout(t);if(idle)w.cancelIdleCallback?.(idle)}},[]);
 // Task-specific entry leaves the normal Home and signup routes unchanged.
 useEffect(()=>{const entry=new URLSearchParams(location.search).get("entryTab");const name=entry==="utilities"?"Tiện ích":entry==="shopping"?"Mua sắm":entry==="care"?"VinCare":entry==="home"?"Trang chủ":initialTab;setTab(name);if(name!=="Trang chủ")setVisited(current=>[...new Set([...current,name])])},[]);
 /* Preview deep link: ?member=open opens the member card (open state) after Home settles; &memberView=<rank> glides the rail there. */
 const [memberStart,setMemberStart]=useState<string|undefined>();
 useEffect(()=>{const q=new URLSearchParams(location.search);if(q.get("member")!=="open")return;setMemberStart(q.get("memberView")??undefined);const timer=setTimeout(()=>openMember(),700);return()=>clearTimeout(timer);
  /* eslint-disable-next-line react-hooks/exhaustive-deps -- once on load */
 },[]);
 const gsmDriver=useSyncExternalStore(()=>()=>{},()=>new URLSearchParams(location.search).get("persona")==="driver",()=>false);
 const gsmBrand=useSyncExternalStore(subscribeHtmlBrand,()=>document.documentElement.dataset.brand==="gsm"||new URLSearchParams(location.search).get("brand")==="gsm",()=>false);
 /* Huy 15/12 "tiện ích mất cái status bar và bottom bar": prototype GSM mở thẳng một tính năng (?flow=F01-S01 / ?view=earn) vẫn chạy trong khung Home (status bar + island bar) — chuyển tiếp flow/view vào Tiện ích; arrive/from/otpReminder (về từ màn Kích hoạt thành công) để ví chạy hiệu ứng vào ví. */
 const utilityDeep=useSyncExternalStore(()=>()=>{},()=>{const q=new URLSearchParams(location.search);return ["flow","view","arrive","from","otpReminder","state","earn","hide","onb","history","rem","loading","net","maintenance","cardMaint","streak"/* Huy 16/12 trang animations: chọn tâm trạng linh vật */,"sdkLoading"/* Huy 15/12 "lúc nào f5 mới load lại": prototype đổi cấu hình thì bỏ màn chờ SDK */].map(k=>q.get(k)?`&${k}=${encodeURIComponent(q.get(k)!)}`:"").join("")},()=>"");
 /* Huy 10/12 "tiện ích thành 1 page có nút back, hide cái bar cho 31/12": mốc 31/12 (mặc định) VinClub mở Tiện ích như trang con — có back, ẩn thanh tab; ?timeline=1501 giữ tab. */
 const timeline1501=useSyncExternalStore(subscribeHtmlBrand,()=>new URLSearchParams(location.search).get("timeline")==="1501",()=>false);const [utilityNav,setUtilityNav]=useState<boolean|null>(null);const utilityPage=!gsmBrand&&(utilityNav??!timeline1501);
 /* user 14/12 "config 2 loại": khung Tiện ích báo kiểu điều hướng (?nav=bar|back trong bảng Cấu hình) → ẩn/hiện bottom bar theo. */
 useEffect(()=>{const nav=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vinclub:utility-nav")setUtilityNav(Boolean(event.data.page))};window.addEventListener("message",nav);return()=>window.removeEventListener("message",nav)},[]);
 /* Huy 15/12 "cho cáo toggle": khung Tiện ích báo ?scan=0 → thanh GSM không có nút Quét QR. */
 const [scanOff,setScanOff]=useState(false);
 useEffect(()=>{const on=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vinclub:utility-scan")setScanOff(Boolean(event.data.off))};window.addEventListener("message",on);return()=>window.removeEventListener("message",on)},[]);
 useEffect(()=>{const back=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vinclub:utility-back")selectTab("Trang chủ")};window.addEventListener("message",back);return()=>window.removeEventListener("message",back)});
 const selectTab=(name:string)=>{const url=new URL(location.href);url.searchParams.set("entryTab",name==="Tiện ích"?"utilities":name==="Mua sắm"?"shopping":name==="VinCare"?"care":"home");history.replaceState(history.state,"",url);setTab(name);setPanel(null);setFlowOpen(false);setVisited(current=>current.includes(name)?current:[...current,name]);window.scrollTo({top:0,behavior:"instant"})};
 /* Huy 10/12: Tiện ích khi ví chưa kích hoạt (?motion=float) = video kích hoạt full màn đen, ẩn thanh tab; X trong video báo về Trang chủ. */
 const welcomeVideo=tab==="Tiện ích"&&walletInactive&&!walletActive&&walletMotion==="float"&&!gsmBrand;
 useEffect(()=>{const receive=(event:MessageEvent)=>{if(event.origin===location.origin&&event.data?.type==="vsp-welcome-close")selectTab("Trang chủ")};window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive)});
 const [panel,setPanel]=useState<string|null>(null);
 /* Green SM dùng Tiện ích làm Home; đồng bộ ngay khi brand đổi, không đợi chạm tab. */
 const previousGsmBrand=useRef(false);
 /* user 14/12 "lúc switch brand nó bị bug … switch GSM ngược về VCL": case Tiện ích mở từ Engine (?reviewUtil) giữ tab Tiện ích khi đổi về VinClub, không nhảy về Trang chủ. */
 useEffect(()=>{if(gsmBrand){selectTab("Tiện ích");setGsmTab("home")}else if(previousGsmBrand.current){selectTab(new URLSearchParams(location.search).has("reviewUtil")?"Tiện ích":"Trang chủ");setGsmTab("home")}previousGsmBrand.current=gsmBrand},[gsmBrand]); // eslint-disable-line react-hooks/exhaustive-deps
 /* Mobile Safari tô vùng status bar theo nền trang: đồng bộ màu đỉnh từng tab để không còn dải trắng (như Home gốc). */
 useEffect(()=>{const color=showSplash?"#000000":tab==="Tiện ích"?(classicBalance?"#dec18f":"#faebbe"):tab==="Mua sắm"?"#0e2441":tab==="VinCare"?"#6a4c22":"#000000";document.documentElement.style.backgroundColor=color;document.body.style.backgroundColor=color;let meta=document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');if(!meta){meta=document.createElement("meta");meta.name="theme-color";document.head.appendChild(meta)}meta.content=color;const native=nativeBridge();if(native)void native.call("StatusBar","setStyle",{style:tab==="Tiện ích"&&!showSplash?"LIGHT":"DARK"}).catch(()=>{})},[tab,showSplash,classicBalance]); // dls-allow: hex-color — artwork: page/overscroll + theme-color backdrop matching each tab's background art (meta theme-color needs a literal colour)
 const openUtility=(action:NextAction)=>{const params=new URLSearchParams();if(action.view)params.set("view",action.view);if(action.flow)params.set("flow",action.flow);setUtilityEntry(params.toString()?"&"+params.toString():"");setUtilityVersion(value=>value+1);selectTab("Tiện ích")};
 const openNext=(action:NextAction)=>{if(action.target==="activation"){setActivationOpen(true);return}if(action.target==="member"){openMember();return}if(action.target==="offers"){selectTab("VinCare");return}openUtility(action)};
 useEffect(()=>{const receive=(event:MessageEvent)=>{if(event.origin!==location.origin)return;/* user 2026-11-23: "Kích hoạt ngay" phải mở kích hoạt cả khi Tiện ích mở qua khung review (không phải tab đang hiện) */if(event.data?.type==="vinclub:open-activation"&&[...document.querySelectorAll('iframe')].some(f=>f.contentWindow===event.source)){setActivationQuery(typeof event.data.query==="string"&&event.data.query?`${event.data.query}${typeof event.data.entry==="string"?`&entry=${encodeURIComponent(event.data.entry)}`:""}`:"");setActivationOpen(true);return}const frame=document.querySelector<HTMLIFrameElement>('.gold-tab-panel:not([hidden]) iframe');if(event.source!==frame?.contentWindow)return;if(event.data?.type==="mini-app:close")selectTab(document.documentElement.dataset.brand==="gsm"||new URLSearchParams(location.search).get("brand")==="gsm"?"Tiện ích":"Trang chủ");if(event.data?.type==="vinpay:sheet"){setSheetOpen(Boolean(event.data.open));return}if(event.data?.type==="vinpay:flow"){const active=document.querySelector<HTMLIFrameElement>(".gold-tab-panel:not([hidden]) iframe");if(active?.contentWindow===event.source){setFlowOpen(Boolean(event.data.open));if(active.title==="Mua sắm")setShoppingStatusLight(Boolean(event.data.statusBarLight))}};if(event.data?.type==="vinclub:open-activation")setActivationOpen(true)};window.addEventListener("message",receive);return()=>window.removeEventListener("message",receive)},[]);
 return <main data-tier={tier} className={`${redShader?"gold-stage gold-red-shader":"gold-stage"}${classicBalance?" gold-classic-balance":""}`}>{/* Huy 15/12 "loading premium hơn": app chủ che nền tối bằng cùng màn chờ cho tới khi SDK ví báo xong (không chớp đen) */}<SdkLoadingView host phase={sdkLoading?"on":"out"} fly={sdkLoading?undefined:sdkFly}/><WalletLiquidOptics enabled selector=".gold-poster-footer"/><div ref={phone} className="gold-phone" data-arriving={signupArriving||undefined} data-handoff={signupHandoff??undefined} inert={signupPending}>
 {redShader?<ContourPattern/>:<svg className="gold-foil-pattern" viewBox="0 0 480 370" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth=".55">{Array.from({length:45},(_,i)=><path key={i} d={`M${-170+i*16} -40 C${-320+i*16} 160 ${-90+i*16} 210 ${-260+i*16} 410`}/>)}</g></svg>}
 <div hidden={tab!=="Trang chủ"} className="gold-home-content"><div className="gold-first-screen"><HomeHeader classicBalance={classicBalance} walletActive={walletActive} greeting="Chào Minh," profileIcon={<ProfileGlassIcon/>} notificationIcon={<NotificationSolidIcon/>} walletIcon={<WalletSolidIcon/>} onProfile={()=>setPanel('Hồ sơ cá nhân')} onNotifications={()=>setPanel('Thông báo')} onActivateWallet={()=>setActivationOpen(true)}/>{classicBalance&&<AssetSummary accessibilityLabel={walletActive?"Tổng tài sản và VPoint":"VinPay và VPoint"} primaryLabel={walletActive?"Tổng tài sản":"VinPay"} primaryValue={walletActive?<p className="gold-amount">28.650.000<span className="gold-currency">đ</span></p>:<Button variant="secondary" className="gold-wallet-activation-link gold-activation-animated" aria-label="Kích hoạt VinPay" onClick={()=>setActivationOpen(true)}><ActivationLabel/></Button>} secondaryLabel="VPoint" secondaryValue="12.450"/>}

 <section data-away={detailFrom?true:undefined} aria-hidden={detailFrom?true:undefined} inert={Boolean(detailFrom)} className="gold-card-section" aria-label="Thẻ thành viên"><Button ref={tilt.card} onPointerMove={tilt.move} onPointerLeave={tilt.leave} onPointerCancel={tilt.leave} variant="secondary" className={`gold-bank-card gold-flip-card rounded-14`} onClick={openMember} aria-label={`Hạng ${tier}. Xem các thẻ và đặc quyền`} aria-haspopup="dialog"><MembershipCardFace tier={tier} points="12.450" showPoints={!classicBalance}/></Button></section>
 </div>

 </div>
 {visited.filter(name=>name!=="Trang chủ").map(name=><section key={name} hidden={tab!==name} className="gold-tab-panel" aria-label={name} inert={tab!==name} data-status-ready={name==="Mua sắm"&&shoppingContent?"":undefined}><HomeStatusBar className={`gold-status gold-tab-status${name==="Mua sắm"?(shoppingStatusLight?" gold-shopping-status-light":" gold-shopping-status-dark"):""}${name==="Tiện ích"&&walletDark?" gold-tab-status-light":""}`} ariaHidden/>{name==="Mua sắm"&&shoppingContent?shoppingContent(reportShopping):LOCKED_TABS.has(name)&&!unlocked?<div className="gold-tab-locked"><EmptyState title="Đang phát triển" description={`${name} sẽ có trong bản cập nhật sau.`}/></div>:<iframe key={name==="Tiện ích"?`${utilityVersion}`:name /* không tải lại Tiện ích khi ví vừa kích hoạt — Tiện ích tự đổi trạng thái qua vsp-wallet-activated */} title={name} src={name==="Tiện ích"?`/ui-templates/sumeria/vsp?host=vinclub${gsmBrand?"&brand=gsm":""}&header=glass&walletLook=whiteglass${classicBalance?"&homeUI=v15":""}${classicBalance&&walletDesign!=="off"?`&walletDesign=${walletDesign}`:""}&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light${utilityDeep}&tier=${encodeURIComponent(tier)}${timeline1501?"&timeline=1501":""}${!gsmBrand&&!timeline1501?"&utilityPage=1":"" /* src giữ theo case: đổi Điều hướng trong bảng Cấu hình không nạp lại khung (mất cấu hình) */}${utilityStartsInactive?"&state=inactive":""}${utilityStartsInactive&&(walletMotion==="float"||walletMotion==="ring")?`&motion=${walletMotion}`:""}${utilityEntry}${review.bills!=="auto"?`&bills=${review.bills}`:""}${review.earn!=="auto"?`&earn=${review.earn}`:""}${svcLayout?`&svcLayout=${svcLayout}`:""}`:name==="Mua sắm"?`/shopping?embedded=1&hostStatus=1&hostFrame=gold&tier=${encodeURIComponent(tier)}`:`/vinclub-home?tab=offers&embedded=1&launch=0&user=member&tier=${encodeURIComponent(tier)}&hostFrame=gold`} onLoad={event=>{if(name==="Tiện ích")setTimeout(()=>document.documentElement.removeAttribute("data-fluid-pause"),900);const panel=event.currentTarget.closest("section");const doc=event.currentTarget.contentDocument;if(!doc){panel?.setAttribute("data-status-ready","");return}/* Status trong tab nhúng = đúng khoảng an toàn của trang ngoài (mobile: env(safe-area-inset-top) ≥10px; desktop: 54px), vì env() trong iframe luôn = 0. */const top=matchMedia("(max-width:500px)").matches&&window.parent===window&&!document.documentElement.dataset.framed?(()=>{const probe=document.createElement("div");probe.style.cssText="position:fixed;top:0;height:max(10px,env(safe-area-inset-top));visibility:hidden;pointer-events:none";document.body.appendChild(probe);const h=Math.round(probe.getBoundingClientRect().height);probe.remove();return h})():54;const style=doc.createElement("style");style.textContent="/* trang nhúng luôn phủ kín khung Home: bỏ mọi giới hạn bề ngang riêng của màn (Mua sắm, Voucher/VPoint…) */.sm-phone,.sm-loyalty-host{max-width:none!important}.sm-phone[data-shopping-embedded] [data-status-bar]{height:"+top+"px!important}.sm-loyalty-host [data-status-bar]{height:"+top+"px!important}.vk-bar,.vk-bar-fade,.vk-indicator,.home-original-bottom{display:none!important}.vk-page[data-framed] .vk-phone,.vk-page[data-framed] .vk-phone-col{width:100%!important;max-width:none!important}.vk-page[data-framed] .vk-phone{height:100dvh!important;border-radius:0!important}.vk-page .vk-phone .vk-status{height:"+top+"px!important}.vh-page .vh-phone .vh-status{height:"+top+"px!important}"+(top!==54?".vh-page .vh-wallet-sheet-head{top:"+(top+4)+"px!important}.vh-page .vh-wallet-sheet .vh-sheet-card{top:calc("+top+"px + var(--vsp-v15-dimension-64px) + var(--i) * ((min(100vw,var(--vsp-v15-dimension-480px)) - var(--vsp-v15-dimension-44px)) / var(--vsp-v15-wallet-card-aspect) + var(--vsp-v15-wallet-picker-gap)))!important}":"");doc.head.appendChild(style);/* Thanh status của tab chỉ hiện sau khi trang nhúng đã chừa đủ chỗ (xem gold-home.css). */panel?.setAttribute("data-status-ready","")}}/>}</section>)}
 {tab==="Trang chủ"&&<HomeDiscoverySheet onHeightChange={onSheetHeight} onListScroll={onListScroll} onOpen={name=>name==="Hạng thành viên"?openMember():selectTab(name)}><DiscoveryCards key={`${walletActive}-${billDue}-${tier}`} walletActive={walletActive} billDue={billDue} onAction={openNext} onOpen={selectTab}/></HomeDiscoverySheet>}
 {/* user 2026-11-26 "GSM bị sai cái floating bar": on brand Green SM the host is the GreenSM app → its island bar (Home · QR · Profile);
    Home = Tiện ích (the wallet home in GreenSM). The VinClub 4-tab bar stays for brand VinClub. */}
 {gsmBrand&&gsmTab==="profile"&&<section className="gold-tab-panel gold-gsm-profile" aria-label="Profile" style={{zIndex:40}}><iframe title="Profile" src="/core-wallet/account?embedded=1&hostCanvas=sumeria&brand=gsm&tab=profile&previewHostBar=1&theme=light"/></section>}
 {gsmBrand?<GsmIslandBar hidden={sdkLoading||flowOpen||sheetOpen||(walletInactive&&!walletActive)/* user 30/11 "chưa kích hoạt ví ko có cái bar" (GSM) */} value={gsmTab} onChange={value=>{setGsmTab(value);if(value==="home")selectTab("Tiện ích")}} onScan={gsmDriver||scanOff?undefined/* Trâm 08/12 a40b4390: tài xế GSM không có Quét QR */:()=>openUtility({flow:"F10-S01"})}/>:
 <HomeBottomBar look={review.bar} ref={navigation} hidden={flowOpen||sheetOpen||(utilityPage&&tab==="Tiện ích")||welcomeVideo/* Huy 10/12 "tạm ẩn tab glass bottom" khi Tiện ích là video kích hoạt */} homeIndicator="auto" value={tab} onChange={selectTab} items={[
  {value:"Trang chủ",label:"Trang chủ",icon:<HomeIcon/>,activeIcon:<HomeSolidIcon/>},
  {value:"Tiện ích",label:"Tiện ích",icon:<DashboardSquareIcon/>,activeIcon:<DashboardSquareSolidIcon/>},
  {value:"Mua sắm",label:"Mua sắm",icon:<ShoppingBagIcon/>,activeIcon:<ShoppingBagSolidIcon/>},
  {value:"VinCare",label:"VinCare",icon:<VoucherIcon/>,activeIcon:<VoucherSolidIcon/>},
 ]} mainItem={{icon:<HomeQrMark labels={["VinPay","VPoint"]}/>,background:<FluidSurface tone="blackgold"/>,style:{"--qr-key-black":"var(--color-grey-1000)","--qr-black-gold":"var(--vinclub-primary-gold)"} as import("react").CSSProperties,accessibilityLabel:"Quét QR",onPress:()=>openUtility({flow:"F10-S01"})}}/>}

 {detailFrom&&<GoldTierDetail key={tier} tier={tier} showPoints={!classicBalance} from={detailFrom} startAt={memberStart} onClosed={()=>{setDetailFrom(null);setMemberStart(undefined);tilt.card.current?.focus({preventScroll:true})}}/>}
 {activationOpen&&<section style={{opacity:0}} className="gold-activation" role="dialog" aria-modal="true" aria-label="Kích hoạt VinPay"><iframe ref={activationFrame} onLoad={event=>{/* user 04/12 "ko như 1 flow app thật khi click": lớp kích hoạt chỉ hiện khi trang bên trong đã dựng xong (không lộ khung trắng / bố cục nhảy), rồi trượt lên + hiện dần. Dùng `translate` để không đè transform canh giữa của .gold-activation. */const overlay=event.currentTarget.parentElement;if(!overlay||overlay.dataset.shown)return;overlay.dataset.shown="1";/* báo các trang nhúng (Tiện ích) lớp kích hoạt đã phủ lên → lúc đó mới đóng sheet chia sẻ */const shown=()=>document.querySelectorAll("iframe").forEach(frame=>frame.contentWindow?.postMessage({type:"vinclub:activation-shown"},location.origin));setTimeout(()=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches){overlay.style.opacity="1";shown();return}overlay.animate([{opacity:0,translate:"0 32px"},{opacity:1,translate:"0 0"}],{duration:320,easing:"cubic-bezier(.2,.8,.2,1)",fill:"forwards"}).finished.then(shown)},180)}} title="Kích hoạt VinPay" src={`/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=${typeof document!=="undefined"&&(document.documentElement.dataset.brand==="gsm"||new URLSearchParams(location.search).get("brand")==="gsm")?"gsm":"vsp"/* Huy 15/12 "Xác thực tài khoản các màn sau ko theo GSM": trước cố định brand=vsp */}&theme=light${activationQuery}`}/></section>}
 {panel==="Hồ sơ cá nhân"&&<GoldProfile tier={tier} onClose={()=>{setPanel(null);phone.current?.querySelector<HTMLButtonElement>("button[aria-label=\"Hồ sơ cá nhân\"]")?.focus({preventScroll:true})}} onMembership={openMember} onOffers={()=>selectTab("VinCare")} onNotifications={()=>setPanel("Thông báo")} onMotion={()=>{void tilt.enable()}} motionEnabled={tilt.motion==="on"}/>}
 {panel==="Thông báo"&&<GoldNotifications onClose={()=>setPanel(null)}/>}
 {panel&&panel!=="Hồ sơ cá nhân"&&panel!=="Thông báo"&&<div className="gold-overlay"><section role="dialog" aria-modal="true" aria-label={panel} className="rounded-28"><Button variant="secondary" aria-label="Close" onClick={()=>setPanel(null)}><X/></Button><h2>{panel}</h2>{(panel==='Menu'||panel==='Hồ sơ cá nhân')&&<><Button variant="secondary" onClick={async()=>{await tilt.enable()}}> {tilt.motion==='on'?'Tắt nghiêng thẻ 3D':'Bật nghiêng thẻ 3D'}</Button><p role="status">{tilt.motion==='on'?'Đã bật. Đóng menu rồi nghiêng điện thoại để thử.':tilt.motion==='https'?'Mở trang bằng HTTPS để dùng cảm biến điện thoại.':tilt.motion==='denied'?'Chưa được cấp quyền cảm biến. Bạn vẫn có thể thử bằng con trỏ.':tilt.motion==='unsupported'?'Trình duyệt chưa hỗ trợ cảm biến. Bạn vẫn có thể thử bằng con trỏ.':''}</p></>}{panel==='Card details'&&<p>Thành viên Vàng · 12.450 VPoint</p>}{panel==='Make a payment'&&<p>Next payment due Tuesday Jan 4</p>}</section></div>}
 </div>{signupStage!=="off"&&<V15Onboarding active={!showSplash} leaving={signupStage==="leaving"} onLeave={leaveSignup} onDone={finishSignup} getCardTarget={signupCardTarget}/>}{showSplash&&<div className="gold-splash" role="status" aria-label="Màn chào VinClub"><GlassLaunchPreview look="jewel-glass" paused={false} onExitStart={()=>{if(signupStage==="off")beginHomeReveal()}} onComplete={()=>setShowSplash(false)}/></div>}</main>
}
