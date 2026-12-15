"use client"

import * as React from "react"
import { MeshGradient } from "@paper-design/shaders-react"
import {useReadOnlyPreview} from "@vsp/design-system/components/composite/preview-context/preview-context"
import { useSearchParams, useRouter } from "@registry/lib/preview-navigation"
import { CrownIcon, Globe02Icon, Call02Icon, Notification03Icon, Ticket01Icon, Calendar03Icon, Location01Icon, ArrowRight01Icon, CheckmarkCircle02Icon, InformationCircleIcon, Clock01Icon, HeartAddIcon, ShoppingBag01Icon, Car01Icon, Home01Icon, QrCodeIcon, SecurityCheckIcon, CancelCircleIcon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import {Dropdown} from "@vsp/design-system/components/composite/dropdown/dropdown"
import { TextField as Field } from "@vsp/design-system/components/composite/text-field/text-field"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import {Separator} from "@vsp/design-system/components/base/separator/separator"
import {Card} from "@vsp/design-system/components/composite/card/card"
import {ImageFrame} from "@vsp/design-system/components/composite/image-frame/image-frame"
import {Text} from "@vsp/design-system/components/base/text/text"
import {ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list"
import {Tab} from "@vsp/design-system/components/composite/tab/tab"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { SERVICE_VISUAL_ROOT } from "@vsp/design-system/components/composite/service-artwork/service-visual"
import {shoppingStoreGroups,type ShoppingStore} from "./store-data"
import "./shopping.css"
import "./refinement.css"
import "./editorial.css"

const ART = "/vinclub-assets/shows/"
const ICONS = `${SERVICE_VISUAL_ROOT}/`
const ORDER_KEY = "vinclub:shopping:orders:v2"
const LEAD_KEY = "vinclub:shopping:leads:v2"
const REMINDER_KEY = "vinclub:shopping:reminders:v2"
const SAVED_KEY = "vinclub:shopping:saved-events:v1"
const HOLD_KEY = "vinclub:shopping:hold:v2"
const money = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ"
type Order = { id: string; seats: string[]; zone?: string; total: number; created: number }
type Offer = { id: string; brand: string; title: string; image: string; points: number; category: string; condition: string }
const offers: Offer[] = [
  { id: "vinpearl", brand: "Vinpearl", title: VOUCHERS.find(v=>v.id==="cvp")!.title, image: "escape.webp", points: VOUCHERS.find(v=>v.id==="cvp")!.cost, category: "Du lịch", condition: "Áp dụng theo điều kiện của chương trình tại cơ sở tham gia." },
  { id: "vinwonders", brand: "VinWonders", title: VOUCHERS.find(v=>v.id==="cww")!.title, image: "dao-ngoc.webp", points: VOUCHERS.find(v=>v.id==="cww")!.cost, category: "Vui chơi", condition: "Dùng cho một lượt sử dụng tại điểm đến tham gia chương trình." },
  { id: "dining", brand: "Vinpearl", title: VOUCHERS.find(v=>v.id==="cvpmeal")!.title, image: "taste.webp", points: VOUCHERS.find(v=>v.id==="cvpmeal")!.cost, category: "Ẩm thực", condition: "Vui lòng kiểm tra cơ sở áp dụng trước khi sử dụng." },
]


function read<T>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback } catch { return fallback } }
function save(key: string, value: unknown) { localStorage.setItem(key, JSON.stringify(value)) }
import {CarPickerWidget} from "./car-widget"
import {HOTELS} from "@vinclub-app/vinclub-home/experience/partner/data"
import {PROJECTS} from "@vinclub-app/sa-ban/data"
import {Icon,Picture,Action,Link,Tag,Block,Pair,Notice,EditorialCard,FilmHero,AssetChips,ShopOfferCard,CategoryCard,DreamCard,shoppingPhoto,ShoppingBottomBar} from "./ui"
import {Extras,extraScreens} from "./extras"
import {VOUCHERS,VPOINT_AVAILABLE,brandOf,BRANDS,OWNED,bannerOf,DEFAULT_BANNER} from "@registry/features/utilities/voucher/_data"
import {VoucherCard} from "@registry/features/utilities/voucher/_parts"
import { createPortal } from "react-dom"
import {MiniApp,type MiniAppId,MiniAppLoading,miniAppLaunchMeta,LOAD_1_MS,type LaunchOrigin} from "./miniapp"
import {VoucherApp} from "@registry/features/utilities/voucher/_app"
import {Stepper} from "@vsp/design-system/components/composite/stepper/stepper"
import {GlassSurface} from "@vsp/design-system/components/composite/glass-surface/glass-surface"
import {WalletActions} from "../../../packages/design-system/components/composite/wallet-actions/wallet-actions"
import {ServiceGrid} from "../../../packages/design-system/components/composite/service-grid/service-grid"
import { WalletServiceItem as ServiceItem } from "../../../packages/design-system/components/composite/service-grid/service-grid";
import "@vsp-dls/tokens.css"

export function Shopping({hosted=false,onFlowChange}:{hosted?:boolean;onFlowChange?:(open:boolean,statusBarLight:boolean)=>void}={}) {
  const nextQuery = useSearchParams()
  /* user 01/12 "click vào toàn là sắp ra mắt": go() đổi URL bằng history.pushState nên useSearchParams không cập nhật
     → mini app đọc app= cũ (rỗng) → rơi vào Sắp ra mắt. Đọc thẳng URL hiện tại, làm mới khi go()/popstate. */
  const [urlTick, setUrlTick] = React.useState(0)
  React.useEffect(() => { const bump = () => setUrlTick(t => t + 1); window.addEventListener("popstate", bump); return () => window.removeEventListener("popstate", bump) }, [])
  const query = React.useMemo(() => typeof window === "undefined" ? nextQuery : new URLSearchParams(window.location.search), [nextQuery, urlTick])
  const readOnly = useReadOnlyPreview()
  const [shaderColors, setShaderColors] = React.useState<string[]>([])
  const [shaderBlue, setShaderBlue] = React.useState<string[]>([])
  const [shaderDark, setShaderDark] = React.useState<string[]>([])
  React.useEffect(() => {
    const resolve = (token: string) => { const probe = document.createElement("span"); probe.style.color = `var(${token})`; document.body.appendChild(probe); const color = getComputedStyle(probe).color; probe.remove(); return color }
    setShaderColors([resolve("--vp-color-background-surface-primary"), resolve("--vp-color-background-contextual-brand-subtle"), resolve("--vp-color-background-brand")])
    /* user 01/12 "header vàng -> xanh blue đậm" (tab 24/12): cùng shader, bộ màu xanh dương đậm của DLS (info = blue-925) */
    /* user 01/12 "nền sửa thành dark blur shader" (bản hiện tại): gold-925 → blue-975 → gold-800, blur ở CSS */
    setShaderDark([resolve("--vp-color-background-contextual-black"), resolve("--vp-palette-blue-1000"), resolve("--vp-palette-blue-975")]) /* user 01/12 "background dark hơn giống background home": gần đen như Trang chủ, ánh xanh đậm */
    setShaderBlue([resolve("--vp-color-foreground-info"), resolve("--vp-palette-blue-975"), resolve("--vp-palette-blue-1000")]) /* user 01/12 "header nâu -> blue đen": brand blue-925 → 975 → 1000 */
  }, [])
  const [screen, setScreen] = React.useState(query.get("screen") || "hub")
  const [variant, setVariant] = React.useState(query.get("state") || "default")
  const [filter, setFilter] = React.useState("Tất cả")
  /* user 01/12 "giữ nguyên UI hiện tại, chỉ thêm 1 tab là 24/12": tab 24/12 = bản ra mắt 24/12 theo Figma VCL (24394:76265) — bỏ chữ Gian hàng, icon như Figma, ẩn Sự kiện */
  /* user 01/12 "hiện tại và 24/12 → để tag ra ngoài": không có thanh tab trong màn; bản 24/12 = state riêng trên Engine (?hubTab=2412) */
  const hubTab = query.get("hubTab") === "2412" ? "24/12" : "Hiện tại"
  /* user 01/12 "design các page bên trong đúng figma": Thương hiệu → Brand Detail (Figma VCL 24394:78831) */
  const brandId = query.get("brand") || "vinpearl"
  const [selected, setSelected] = React.useState<string[]>(["A07", "A08"])
  const [zone, setZone] = React.useState("VIP A")
  const [voucher, setVoucher] = React.useState(false)
  const [pointBalance,setPointBalance]=React.useState(VPOINT_AVAILABLE)
  const [points, setPoints] = React.useState(query.get("state") === "points")
  const [consent, setConsent] = React.useState(false)
  const [savedEvent, setSavedEvent] = React.useState(false)
  const [eventReminder,setEventReminder]=React.useState(false)
  const [time, setTime] = React.useState(0)
  const [hold, setHold] = React.useState(480)
  const [order, setOrder] = React.useState<Order | null>(null)
  const [orders, setOrders] = React.useState<Order[]>([])
  const [qr, setQr] = React.useState("")
  const [ticketIndex, setTicketIndex] = React.useState(0)
  const [toast, setToast] = React.useState("")
  /* Review MSE-events 0f76dd28 "cần link popup điều kiện và điều khoản": link cuối danh sách mở sheet; ?sheet=terms mở sẵn (case MSE-events-terms). */
  const [termsOpen, setTermsOpen] = React.useState(query.get("sheet") === "terms")
  const [lead, setLead] = React.useState({ name: "Nguyễn Minh Anh", phone: "0901232512", email: "minhanh@example.com", product: "VF 6", location: "", date: "", note: "" })
  const [invalid, setInvalid] = React.useState(false)
  const [selectedVoucher,setSelectedVoucher]=React.useState(query.get("voucher")||"")
  const [offerId, setOfferId] = React.useState(query.get("offer") || "vinpearl")
  const [model, setModel] = React.useState("VF 6")
  const scroller = React.useRef<HTMLDivElement>(null)
  const submitting = React.useRef(false)
  const pendingScroll=React.useRef<number|null>(null)
  const go = React.useCallback((next:string,state="default",params:Record<string,string>={},replace=false)=>{
    const current=document.querySelector<HTMLElement>("[data-shopping-screen] .sm-scroll")
    const depth=Number(history.state?.shoppingDepth||0)
    history.replaceState({...history.state,shoppingScroll:current?.scrollTop||0,shoppingFilter:filter},"",location.href)
    const url=new URL(location.href);url.searchParams.set("screen",next);url.searchParams.set("state",state)
    for(const [key,value] of Object.entries(params))url.searchParams.set(key,value)
    const nextHistory={...history.state,shoppingDepth:replace?depth:depth+1,shoppingScroll:0,shoppingFilter:"Tất cả"}
    if(replace)history.replaceState(nextHistory,"",url);else history.pushState(nextHistory,"",url)
    pendingScroll.current=0;setUrlTick(t=>t+1);setScreen(next);setVariant(state);setFilter("Tất cả");setInvalid(false);setConsent(false);setTicketIndex(0)
  },[filter])
  React.useLayoutEffect(()=>{
    if(pendingScroll.current===null)return
    const top=pendingScroll.current;pendingScroll.current=null
    const apply=()=>document.querySelector<HTMLElement>("[data-shopping-screen] .sm-scroll")?.scrollTo({top,behavior:"instant"})
    apply();const frame=requestAnimationFrame(apply);return()=>cancelAnimationFrame(frame)
  },[screen,variant])
  React.useEffect(()=>{if(screen === "notifications")go("hub")},[screen,go])
  React.useEffect(()=>{
    if(readOnly)return
    history.replaceState({...history.state,shoppingDepth:Number(history.state?.shoppingDepth||0)},"",location.href)
    const restore=()=>{const params=new URLSearchParams(location.search);pendingScroll.current=Number(history.state?.shoppingScroll||0);setScreen(params.get("screen")||"hub");setVariant(params.get("state")||"default");setFilter(history.state?.shoppingFilter||"Tất cả");setSelectedVoucher(params.get("voucher")||"")}
    window.addEventListener("popstate",restore);setOrders(read(ORDER_KEY,[]));setSavedEvent(read<string[]>(SAVED_KEY,[]).includes("8wonder"));setEventReminder(read<string[]>(REMINDER_KEY,[]).includes("8wonder"))
    return()=>window.removeEventListener("popstate",restore)
  },[readOnly])
  React.useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(""), 3000); return () => clearTimeout(timer) }, [toast])
  React.useEffect(() => { if (readOnly || screen !== "queue") return; setTime(0); const timer = setInterval(() => setTime(t => Math.min(t + 1, 20)), 1000); return () => clearInterval(timer) }, [screen,readOnly])
  React.useEffect(() => { if (readOnly || !["seats", "cart", "payment", "ticket-voucher"].includes(screen)) return; const timer = setInterval(() => { const expires = read<number>(HOLD_KEY, 0); setHold(expires ? Math.max(0, Math.floor((expires - Date.now()) / 1000)) : variant === "expired" ? 0 : 480) }, 1000); return () => clearInterval(timer) }, [screen, variant,readOnly])
  React.useEffect(() => { if (screen !== "pass" || variant === "precheckin") return; let alive = true; const active = order || orders[0]; import("qrcode").then(module => module.toDataURL(JSON.stringify({ prototype: true, order: active?.id || "PREVIEW", seat: active?.seats[ticketIndex] || ["A07", "A08"][ticketIndex] }), { margin: 2, width: 240 })).then(src => { if (alive) setQr(src) }); return () => { alive = false } }, [screen, variant, ticketIndex, order, orders])
  React.useEffect(()=>{
    if(readOnly)return
    if(!hosted&&(query.get("embedded")!=="1"||window.parent===window))return
    const scroll=document.querySelector<HTMLElement>("[data-shopping-screen] .sm-scroll")
    let sent="",tick=0
    const onScroll=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;report()})}
    const report=()=>{let light=["hub","hub-recovery","link-recovery","detail"].includes(screen)||["home","car"].includes(screen)&&variant!=="sent"||screen==="promotion"&&variant!=="error";const paper=document.querySelector(screen==="hub"?".sm-hub-sheet":screen==="detail"?".sm-detail-paper":["home","car"].includes(screen)?".sm-lead-sheet":".sm-promo-intro");if(paper&&paper.getBoundingClientRect().top<54)light=false;const key=`${light}`;if(key===sent)return;sent=key /* user 05/12 "scroll lên xuống lag quá": chỉ báo khung ngoài khi màu thanh trạng thái đổi, không báo mỗi lần cuộn */;onFlowChange?onFlowChange(!["hub","hub-recovery","link-recovery"].includes(screen),light):window.parent.postMessage({type:"vinpay:flow",open:screen!=="hub",statusBarLight:light},window.location.origin)}
    const frame=requestAnimationFrame(report);scroll?.addEventListener("scroll",onScroll,{passive:true});return()=>{cancelAnimationFrame(frame);cancelAnimationFrame(tick);scroll?.removeEventListener("scroll",onScroll)}
  },[screen,variant,query,hosted,onFlowChange,readOnly])
  /* user 05/12 "cuộn lên bị lỗi": header hub ghim trên cùng; khi sheet trắng chạm header → header nền trắng chữ đen (data-solid) */
  React.useEffect(()=>{
    if(screen!=="hub"||hubTab==="24/12")return
    const scroll=document.querySelector<HTMLElement>("[data-shopping-screen] .sm-scroll"),root=scroll?.closest<HTMLElement>(".sm-view-hub")
    if(!scroll||!root)return
    let tick=0
    const update=()=>{tick=0;const head=root.querySelector(".sm-header"),sheet=root.querySelector(".sm-hub-sheet");if(!head||!sheet)return;const solid=sheet.getBoundingClientRect().top<=head.getBoundingClientRect().bottom;if(root.hasAttribute("data-solid")!==solid)root.toggleAttribute("data-solid",solid)}
    const onScroll=()=>{if(!tick)tick=requestAnimationFrame(update)}
    update();scroll.addEventListener("scroll",onScroll,{passive:true})
    return()=>{cancelAnimationFrame(tick);scroll.removeEventListener("scroll",onScroll);root.removeAttribute("data-solid")}
  },[screen,hubTab])
  React.useEffect(()=>{try{setPointBalance(JSON.parse(sessionStorage.getItem("vinclub:voucher:shopping-session:v1")||"null")?.available??VPOINT_AVAILABLE)}catch{}},[screen])
  React.useEffect(()=>{if(screen!=="queue"||time<20)return;save("vinclub:shopping:queue-admission:v1",Date.now()+480000);},[screen,time])
  const unitPrice = zone.startsWith("VVIP") ? 8000000 : zone.startsWith("GA") ? 1500000 : zone.startsWith("PREMIUM") ? 2500000 : 3500000
  const total = selected.length * unitPrice - (voucher ? 200000 : 0)
  const usePoints = points ? Math.min(pointBalance, Math.ceil(total / 10)) : 0
  const payable = total - usePoints * 10
  const ready = time >= 20 || variant === "ready"
  const clock = `${Math.floor(hold / 60).toString().padStart(2, "0")}:${(hold % 60).toString().padStart(2, "0")}`
  const notify = () => { if(variant === "remind-error"){setToast("Chưa lưu được lời nhắc. Vui lòng thử lại.");return} if(eventReminder)return;setEventReminder(true);save(REMINDER_KEY,[...new Set([...read<string[]>(REMINDER_KEY,[]),"8wonder"])]);setToast("Đã bật nhắc mở bán") }
  const toggleSaved=()=>{const next=!savedEvent;setSavedEvent(next);save(SAVED_KEY,next?["8wonder"]:[]);setToast(next?"Đã lưu sự kiện":"Đã bỏ lưu sự kiện")}

  const issue = () => {
    if (submitting.current) return
    submitting.current = true
    const created = { id: `VCL${Date.now().toString().slice(-8)}`, seats: [...selected], zone, total, created: Date.now() }
    setOrder(created); const next = [created, ...read<Order[]>(ORDER_KEY, [])]; save(ORDER_KEY, next); setOrders(next); localStorage.removeItem(HOLD_KEY); go("result"); submitting.current = false
  }
  const submitLead = () => { if (variant === "send-error") { setToast("Chưa gửi được yêu cầu. Thông tin của bạn vẫn được giữ."); return } if (!lead.name.trim() || !/^0\d{9}$/.test(lead.phone) || !lead.location || !lead.date || !consent) { setInvalid(true); return } save(LEAD_KEY, [...read<unknown[]>(LEAD_KEY, []), { ...lead, product: screen === "car" ? model : "Vinhomes Ocean Park", kind: screen, created: Date.now() }]); go(screen, "sent") }
  /* user 02/12 "loading giữa 2 ứng dụng" (mvu2501/loading-demo): Loading 1 do VinClub hiện — icon bay từ ô vừa bấm ra giữa —
     rồi mới chuyển sang mini app (mini app tự hiện Loading 2 cùng bố cục). */
  const [launch,setLaunch]=React.useState<{app:MiniAppId;origin:LaunchOrigin|null}|null>(null)
  const tapEl=React.useRef<Element|null>(null)
  const openMini=(app:string)=>{const im=tapEl.current?.querySelector("img");tapEl.current=null;const r=im?.getBoundingClientRect();setLaunch({app:app as MiniAppId,origin:r?{x:r.left+r.width/2,y:r.top+r.height/2,size:r.width}:null});window.setTimeout(()=>{setLaunch(null);go("miniapp","default",{app})},LOAD_1_MS)}
  const openVoucher=(id:string)=>{setSelectedVoucher(id);go("offer","default",{voucher:id})}
  /* user 05/12 "lag quá": sang Sa bàn bằng router của Next (không tải lại cả trang) + tải sẵn route */
  const router = useRouter(); const SABAN_OCP3 = "/sa-ban?view=projects&project=ocean-park-3&from=shopping"
  React.useEffect(() => { router.prefetch?.("/sa-ban"); router.prefetch?.(SABAN_OCP3) }, [router])
  const nav = (dest: string, state = "default") => { if(dest === "map"){router.push("/sa-ban");return} if(dest === "dining"){setOfferId("dining");openVoucher("cvpmeal");return} go(dest,state) }
  const back=()=>{if(Number(history.state?.shoppingDepth||0)>0){history.back();return}go(({detail:"events",queue:"detail",zones:"detail",seats:"zones",cart:"seats","ticket-voucher":"cart",payment:"cart",result:"orders",pass:"orders",offer:"offers",redeem:"offer","ticket-order":"orders","ticket-status":"ticket-order","brand-channel":"promotion","queue-recovery":"detail"} as Record<string,string>)[screen]||"hub","default",{},true)}
  function EventRow({ secondary = false }: { secondary?: boolean }) { return <EditorialCard format="feature" glass image={secondary?"show-awards.webp":"show-8wonder.webp"} eyebrow={secondary?"Sắp mở bán":"Đang mở bán"} title={secondary?"Golden Disc Awards":"8Wonder · World Tour 2026"} description={secondary?"Trong T01/2027 · Đang cập nhật":"Trong T12/2026 · Hà Nội"} meta={secondary?"Sắp mở bán":"Từ "+money(1500000)} brand={secondary?"Golden Disc Awards":"8Wonder"} icon="" onOpen={()=>go(secondary?"event-preview":"detail")}/> }

  function OfferCard({offer}:{offer:Offer}){return <EditorialCard image={offer.image} eyebrow="ĐẶC QUYỀN HỘI VIÊN" title={offer.title} description={`${offer.points.toLocaleString("vi-VN")} VPoint · Xem điều kiện`} brand={offer.brand} icon={`/vinclub-vouchers/logos-cut/${offer.id === "vinwonders" ? "vinwonders" : "vinpearl"}.png`} onOpen={()=>{setOfferId(offer.id);go("offer")}}/>}
  const serviceGrid = (items:ShoppingStore[]=shoppingStoreGroups[0].items)=><div className="sm-service-grid"><ServiceGrid count={items.length}>{items.map(item=><ServiceItem key={item.id} icon={item.soon?<span className="sm-store-icon sm-store-soon"><Picture file={`${ICONS}${item.icon}.webp`}/><span className="sm-store-soon-label">Sắp có</span></span>:<Picture file={`${ICONS}${item.icon}.webp`}/>} title={item.label} onPress={()=>item.soon?setToast("Tính năng đang được phát triển"):nav(item.dest)}/>)}</ServiceGrid></div>
  /* user 01/12 "ko dùng hình figma, dùng codex gen hình": icon = bộ Codex glass-champagne-v3 (ICONS); thiếu thì Codex gen cùng style (/shopping/codex-2412) */
  /* skeleton cả màn tới khi AI ra gợi ý (chỉ bản hiện tại) */
  const FIGMA_2412: {id:string;label:string;dest:string;tag?:string;src:string}[] = [
    {id:"sa-ban",label:"Sa bàn ảo",dest:"map" /* user 01/12 "Mua BĐS sửa thành Sa bàn ảo, đặt lên đầu tiên" → mở Sa bàn */,src:`${ICONS}property-model.webp`},{id:"car",label:"Ô tô",dest:"miniapp:vinfast-car" /* user 01/12 "phải gen đúng xe của Vin": VinFast VF 3 */,src:"/shopping/codex-2412/car-vf3.webp"},{id:"bike",label:"Xe máy",dest:"miniapp:vinfast-bike",src:"/shopping/codex-2412/bike.webp?v=0112d"},{id:"hotel",label:"Khách sạn",dest:"miniapp:soon",src:`${ICONS}stay.webp`},{id:"experience",label:"Trải nghiệm",dest:"miniapp:vinwonders",src:`${ICONS}experience.webp`},
    {id:"project",label:"Dự án",dest:"miniapp:vinhomes" /* user 01/12 "ruột giống cũ": Mua BĐS sơ cấp (board Audit) */,src:`${ICONS}home.webp`},{id:"booking",label:"Đặt chỗ",dest:"miniapp:soon",src:"/shopping/codex-2412/booking.webp"},{id:"sell-property",label:"Bán BĐS",dest:"miniapp:soon",tag:"Sắp ra mắt",src:"/shopping/codex-2412/sell-property.webp"},
  ]
  const figmaGrid = ()=><div className="sm-service-grid" onClickCapture={e=>{tapEl.current=(e.target as Element).closest("button")}}><ServiceGrid count={FIGMA_2412.length}>{FIGMA_2412.map(item=><ServiceItem key={item.id} icon={item.tag?<span className="sm-store-icon sm-figma-tagged"><Picture file={item.src}/><span className="sm-figma-tag">{item.tag}</span></span>:<Picture file={item.src}/>} title={item.label} onPress={()=>item.dest.startsWith("miniapp:")?openMini(item.dest.slice(8)):item.dest?nav(item.dest):setToast(item.tag==="Bảo trì"?"Tính năng đang bảo trì":"Tính năng đang được phát triển")}/>)}</ServiceGrid></div>
  const eventSummary = <div className="sm-order-event"><Picture file="show-8wonder.webp" /><div><small>VÉ SỰ KIỆN</small><strong>8Wonder · World Tour 2026</strong><span>Trong T12/2026 · Hà Nội</span><span>{zone} · {selected.length} vé</span></div></div>
  const holdBar = <div className="sm-hold"><Icon icon={Clock01Icon} size={17} /><span>{hold > 0 ? "Thời gian giữ chỗ còn lại" : "Thời gian giữ chỗ đã hết"}</span><b>{clock}</b></div>
  const progress = (step:number) => <Stepper steps={["Chọn vé","Đơn hàng","Thanh toán"]} current={step} aria-label="Tiến trình đặt vé"/>
  let title = ({ hub: "Mua sắm", map: "Sa bàn Đảo Ngọc", stores: "Gian hàng", events: "Sự kiện", offers: "Tất cả ưu đãi", detail: "", queue: "Phòng chờ", zones: "Chọn khu vực", seats: "Chọn chỗ", cart: "Đơn hàng của bạn", "ticket-voucher": "Ưu đãi của bạn", payment: "Thanh toán", result: "", orders: "Vé của tôi", pass: "Vé sự kiện", home: "Xem nhà mẫu", car: "Lái thử VinFast", notifications: "Thông báo", offer: "Chi tiết ưu đãi", redeem: "Đổi ưu đãi", partner: "Vinpearl", "partner-wonders": "VinWonders" } as Record<string, string>)[screen] ?? "Mua sắm"
  const discovery = ["hub", "events", "offers", "orders", "stores"].includes(screen)
  const leadHeader=["home","car"].includes(screen)&&variant!=="sent"
  const dark = screen === "detail"
  let content: React.ReactNode
  let footer: React.ReactNode = null

  if (screen === "hub") {
    content = <>
      {hubTab==="24/12"&&<div className="sm-home-background sm-shader-background" aria-hidden inert>{shaderColors.length === 3 && <MeshGradient key={hubTab} colors={hubTab==="24/12"&&shaderBlue.length===3?shaderBlue:shaderDark.length===3?shaderDark:shaderColors} speed={0.08} distortion={0.35} swirl={0.2} maxPixelCount={350000} style={{width:"100%",height:"100%"}} />}</div>}

      {hubTab==="24/12"&&<Block><EditorialCard format="spotlight" image="/sa-ban/projects/ocean-park-3.webp" eyebrow="VINHOMES OCEAN PARK 3" title="Khám phá khu đô thị số" description="Khám phá Vinhomes Ocean Park 3" brand="Bắt đầu hành trình" icon={`${ICONS}home.webp`} onOpen={()=>window.location.assign("/hanh-trinh")}/></Block>}{/* user 01/12: bản hiện tại bỏ Highlight (đã có Dành cho bạn) */}
      {/* user 05/12 "giống video giới thiệu nhà xe chạy trong city … ở trên sheet nguyên cái background trên": phim nền (ảnh điện ảnh chuyển cảnh chậm) thay sân khấu xe; xe + Vinhomes chỉ còn lối vào trong sheet */}{hubTab!=="24/12"&&<FilmHero slides={[
       /* user 05/12 "phía trên để là tham quan Đảo Ngọc, là lái thử xe kiểu như Netflix": 2 chương; khung Codex dựng từ render sa bàn Đảo Ngọc + VF 6 chạy trong khu */
       {brand:"Vinhomes",title:"Tham quan Đảo Ngọc",cta:"Tham quan",frames:["toan-canh","cong-chao","dao-pho","ho-boi"].map(f=>`/shopping/film/dao-ngoc-${f}.webp`),onOpen:()=>router.push(SABAN_OCP3) /* user 05/12 "sa bàn sai rồi, phải là dự án Vinhomes": Sa bàn ảo, mở sẵn dự án Ocean Park 3 (có khu Đảo Ngọc) */},
       {brand:"VinFast",title:"Lái thử VF 6 quanh Đảo Ngọc" /* user 05/12 "lái thử xe thôi nghe chán" — chờ Huy duyệt câu */,cta:"Lái thử",frames:["/shopping/film/drive-1.webp","/shopping/film/drive-2.webp"] /* user 05/12 "chữ phải consistent, chủ yếu là cái hình": chữ giữ chỗ cũ, khung xe dựng lại để xe nằm nửa trên */,onOpen:()=>openMini("vinfast-car")},
      ]}/>}
      {/* user 04/12 "thêm vào VPoint và ưu đãi": giữ thanh VPoint · Ưu đãi của tôi ở cả 2 bản */}{hubTab==="24/12"&&<div className="sm-assets-bridge"><GlassSurface className="sm-assets-glass"><WalletActions aria-label="VPoint và ưu đãi của tôi" items={true /* user 01/12 "vé của tôi bỏ, 2 cái đó là VPoint và ưu đãi của tôi" — cả 2 bản */?[
       /* user 01/12 IA 24/12: thanh tài sản = VPoint · Ưu đãi của tôi */
       {label:"VPoint",icon:<span className="sm-asset-value"><Picture file="/core-wallet/history/vpoint-coins-gold-v2.webp"/><Text variant="titleM">{pointBalance.toLocaleString("vi-VN")} <Text variant="captionM">VPoint</Text></Text></span>,onPress:()=>go("vpoint") /* user 01/12 "ko phải game + VPoint": mở trang VPoint, không vào Đổi ưu đãi */},
       {label:"Ưu đãi của tôi",icon:<span className="sm-asset-value"><Icon icon={Ticket01Icon} size={24}/><Text variant="titleM">{OWNED.filter(o=>o.status==="active").length} <Text variant="captionM">ưu đãi</Text></Text></span>,onPress:()=>go("voucher-wallet")},
      ]:[
       {label:"Vé của tôi",icon:<span className="sm-asset-value"><Icon icon={Ticket01Icon} size={24}/><Text variant="titleM">{orders.reduce((sum,item)=>sum+item.seats.length,0)} <Text variant="captionM">vé</Text></Text></span>,onPress:()=>go("orders")},
       {label:"Ưu đãi",icon:<span className="sm-asset-value"><Picture file="/core-wallet/history/vpoint-coins-gold-v2.webp"/><Text variant="titleM">{pointBalance.toLocaleString("vi-VN")} <Text variant="captionM">VPoint</Text></Text></span>,onPress:()=>go("offers")},
      ]}/></GlassSurface></div>}
      <div className="sm-hub-sheet" data-shopping-sheet aria-label="Gian hàng và khám phá">{hubTab==="24/12"&&<Block>{figmaGrid()}</Block>}{/* user 01/12 "icon gian hàng dùng của figma, bỏ chữ Gian hàng và Tất cả" — cả 2 bản */}
      {/* user 01/12: bỏ "VinClub chọn cho bạn" */}
      {hubTab==="24/12"?<>{/* user 01/12: Ưu đãi trước, Thương hiệu sau */}<Block title="Ưu đãi của tôi" action="Tất cả" onAction={()=>go("voucher-wallet")}>{/* user 01/12 "ưu đãi của tôi là card swipe ngang, card hình vuông 1:1 giống trong ưu đãi": VoucherCard của màn Ưu đãi, hình 1:1 */}<div className="sm-mine-rail">{OWNED.filter(o=>o.status==="active").map(o=>{const v=VOUCHERS.find(x=>x.id===o.voucherId);return v?<VoucherCard key={o.code} voucher={v} onPress={()=>go("voucher-use","default",{code:o.code})}/>:null})}</div></Block><Block title="Thương hiệu" action="Tất cả" onAction={()=>go("offers")}><div className="sm-brand-rail" data-brand-rail>{/* dls-allow: raw-button — brand logo tile (logo + name, like the Đổi ưu đãi LogoTile); DLS has no icon-tile component */}{BRANDS.map(b=><button type="button" key={b.id} className="sm-brand-tile" onClick={()=>go("brand","default",{brand:b.id})}><span className="sm-brand-logo"><img src={b.logo} alt="" loading="lazy" decoding="async"/></span><span className="sm-brand-name">{b.name}</span></button>)}</div></Block></>:<>{/* user 04/12 bố cục mới: một thẻ gợi ý → 3 dải thẻ vuông (Nhà Vinhomes, Xe VinFast, Vinpearl) → list 8 ưu đãi */}
        <Block><div className="sm-category-rail" onClickCapture={e=>{tapEl.current=(e.target as Element).closest(".sm-category-card")}} role="list" aria-label="Mua xe, Du lịch, Mua nhà">{/* user 05/12 "để 3 luôn", "bỏ VinFast, Vinhome, Vinpearl. Để là mua xe, đặt phòng, mua nhà thôi"; "mua xe, thuê phòng, mua nhà", "icon này ok, cần nét, premium hơn, xe giống VinFast"; "icon xấu cần 2.5 card, gen icon khác, card trắng border xám, icon = nhau": "chưa clean, cần simple": Codex vẽ bộ 3D tối giản vàng champagne + kem, chuẩn hoá cùng diện tích; trước đó "carousel card … chỉ là card trắng thôi. VinFast, Vinpearl, Vinhomes: đặt phòng, mua nhà, mua xe" — 2,5 thẻ một hàng */}{[
         {title:"Mua xe",icon:"/shopping/svc/car.webp?v=0512i",onOpen:()=>openMini("vinfast-car")},
         {title:"Du lịch",icon:"/shopping/svc/stay.webp?v=0512i",onOpen:()=>go("partner")},
         {title:"Mua nhà",icon:"/shopping/svc/home.webp?v=0512i",onOpen:()=>openMini("vinhomes")},
        ].map(c=><CategoryCard key={c.title} {...c}/>)}</div></Block>
        {/* user 05/12 "chung chung dành cho bạn thôi … ra chiếc xe, xoay ngang thì có kỳ nghỉ, căn hộ trong mơ … mỗi cái là một carousel card, card 1.2 chiều ngang" */}
        <Block title="Dành cho bạn"><div className="sm-foryou-carousel" role="list" onClickCapture={e=>{tapEl.current=(e.target as Element).closest(".sm-car-widget,.sm-dream-card")}}>
         <div role="listitem"><CarPickerWidget onTestDrive={()=>openMini("vinfast-car")} onConsult={()=>openMini("vinfast-car")}/></div>
         {(()=>{const p=PROJECTS.find(x=>x.id==="green-paradise")??PROJECTS[0];return <DreamCard brand="Vinhomes" eyebrow="Căn hộ trong mơ" title={p.name} image="/shopping/foryou/dream-home.webp" cta="Tư vấn" onOpen={()=>openMini("vinhomes")}/>})()}{/* user 05/12 "căn hộ trong mơ trước, kỳ nghỉ sau, kỳ nghỉ cho bạn gì đó" */}
         {(()=>{const h=HOTELS[0];return <DreamCard brand="Vinpearl" eyebrow="Kỳ nghỉ dành cho bạn" title={h.name} image="/shopping/foryou/dream-stay.webp" cta="Đặt phòng" onOpen={()=>go("partner")}/>})()}
        </div></Block>
        <Block title="Ưu đãi" action="Tất cả" onAction={()=>go("offers")}><div className="sm-offer-rail" role="list">{/* user 05/12 "vẫn có voucher ở dưới cùng" */}{VOUCHERS.filter(v=>!v.soldOut).slice(0,8).map(v=><ShopOfferCard key={v.id} voucher={v} image={`/shopping/v5/offer-${v.brandId}.webp`} onPress={()=>openVoucher(v.id)}/>)}</div></Block>
      </>}</div>
    </>
    footer = null
  } else if (screen === "brand") {
    /* Figma Brand Detail (Đề xuất): ảnh bìa · logo + tên · mô tả · 3 dòng (Đặc quyền, Website, Hotline) · Ưu đãi (cuộn ngang) · Dành cho bạn (lưới 2 cột).
       Ảnh bìa = ảnh có sẵn trong repo (không dùng hình Figma); ưu đãi = VOUCHERS thật của thương hiệu. */
    const b = brandOf(brandId)
    const COVER: Record<string,string> = { vinpearl: "/shopping/editorial/resort-v1.webp", vinwonders: "/shopping/editorial/park-v1.webp", vincom: "/shopping/curated/dining-photo-v2.webp" }
    const ABOUT: Record<string,string> = { vinpearl: "Vinpearl là thương hiệu du lịch - nghỉ dưỡng - vui chơi giải trí lớn nhất Việt Nam, sở hữu chuỗi khách sạn, resort, spa cùng trung tâm hội nghị, ẩm thực và sân golf đẳng cấp 5 sao và các khu vui chơi giải trí theo tiêu chuẩn quốc tế, toạ lạc tại những danh thắng du lịch nổi tiếng nhất của Việt Nam." }
    const own = VOUCHERS.filter(v=>v.brandId===b.id&&!v.soldOut), others = VOUCHERS.filter(v=>v.brandId!==b.id&&!v.soldOut).slice(0,6)
    // dls-allow: raw-button — brand-page voucher product (banner + brand + title, like VoucherCard); DLS has no product card
    const product = (v:typeof VOUCHERS[number], wide:boolean) => { const vb = brandOf(v.brandId); return <button type="button" key={v.id} className={`sm-brand-product${wide?" sm-brand-product-wide":""}`} onClick={()=>openVoucher(v.id)}><span className="sm-brand-product-media" style={{backgroundImage:`url(${bannerOf(v) ?? DEFAULT_BANNER})` /* 16:9 slot → the voucher's banner (user 07/12: one picture per voucher everywhere) */}}/><span className="sm-brand-product-brand"><img src={vb.logo} alt=""/>{vb.name}</span><span className="sm-brand-product-title">{v.title}</span></button> }
    content = <>
      <div className="sm-brand-cover"><Picture file={COVER[b.id] ?? b.art}/></div>
      <div className="sm-brand-body">
        <section className="sm-brand-intro"><div className="sm-brand-intro-head"><span className="sm-brand-mark"><img src={b.logo} alt=""/></span><Text as="h1" variant="titleM">{b.name}</Text></div><Text as="p" variant="bodyM" className="sm-brand-about">{ABOUT[b.id] ?? `${b.name} là thương hiệu trong hệ sinh thái Vingroup. Đổi VPoint lấy ưu đãi ${b.name} ngay trên VinClub.`}</Text></section>
        <section className="sm-brand-menu">
          <ItemListItem prefix={<Icon icon={CrownIcon} size={24}/>} prefixType="icon" label={`Đặc quyền tại ${b.name}`} showChevron divider onPress={()=>go("offers")}/>
          <ItemListItem prefix={<Icon icon={Globe02Icon} size={24}/>} prefixType="icon" label="Website đặt chỗ" showChevron divider onPress={()=>setToast("Mở website của thương hiệu")}/>
          <ItemListItem prefix={<Icon icon={Call02Icon} size={24}/>} prefixType="icon" label="Hotline" suffix={<span className="sm-brand-hotline">{b.id==="vinpearl"?"1900 2323 28":"1900 2323 89"}</span>}/>
        </section>
        {own.length>0&&<section className="sm-brand-section"><Text as="h2" variant="titleS">Ưu đãi</Text><div className="sm-brand-rail-products">{own.map(v=>product(v,true))}</div></section>}
        <section className="sm-brand-section"><Text as="h2" variant="titleS">Dành cho bạn</Text><div className="sm-brand-grid">{others.map(v=>product(v,false))}</div></section>
      </div>
    </>
  } else if (screen === "map") {
    content = <iframe className="sm-map-frame" src="/vinclub/world-3d?embedded=1" title="Sa Bàn Đảo Ngọc"/>
  } else if (screen === "stores") {
    content = <>{shoppingStoreGroups.map(group=><Block key={group.id} title={group.title}>{serviceGrid(group.items)}</Block>)}</>
  } else if (screen === "events") {
    content = <><Tab inset="screen" className="sm-native-tabs" tabs={["Tất cả","Đang mở bán","Sắp mở bán","Không bán vé"].map(value=>({value,label:value}))} activeTab={filter} onTabChange={setFilter}/><Block>{variant==="empty"||filter==="Không bán vé"?<EmptyState emptyKind="events-empty" title="Chưa có sự kiện" description={variant==="empty"?"Sự kiện mới sẽ được cập nhật tại đây.":"Chưa có sự kiện phù hợp với bộ lọc này."} actionLabel={variant!=="empty"?"Xóa bộ lọc":undefined} actionProps={{onClick:()=>setFilter("Tất cả")}}/>:<div className="sm-event-results">{filter!=="Sắp mở bán"&&<EventRow/>}{filter!=="Đang mở bán"&&<EventRow secondary/>}</div>}</Block><div className="sm-terms-link"><TextButton size="20" onClick={()=>setTermsOpen(true)}>Điều kiện và điều khoản</TextButton></div></>
  } else if (screen === "detail") {
    const unavailable = ["soldout", "cancelled", "paused", "upcoming", "remind-error", "no-schedule", "error"].includes(variant)
    content = <><div className="sm-detail-media"><ImageFrame src={shoppingPhoto("show-8wonder.webp")} ratio="square" className="sm-detail-poster"/><div className="sm-detail-heading"><Text as="h1" variant="titleL">8Wonder · World Tour 2026</Text><Tag tone="sale">{({soldout:"Đã hết vé",cancelled:"Đã hủy",paused:"Tạm dừng bán",upcoming:"Sắp mở bán","no-schedule":"Đang cập nhật",error:"Chưa tải được dữ liệu"} as Record<string,string>)[variant]||"Đang mở bán"}</Tag></div></div><Card padding="none" gap="none" className="sm-detail-paper"><Block><div className="sm-detail-facts"><ItemListItem prefix={<Icon icon={Calendar03Icon}/>} prefixType="icon" label="Trong T12/2026" sublabel="Ngày, giờ chính thức đang cập nhật"/><ItemListItem prefix={<Icon icon={Location01Icon}/>} prefixType="icon" label="8Wonder Ocean City" sublabel="Hà Nội"/></div></Block><Block title="Hạng vé"><div className="sm-ticket-types">{[["VVIP","Soundcheck · Send-off",8000000],["VIP","Khu vực có ghế ngồi",3500000],["GA","Khu vực đứng",1500000]].map(([name,description,price])=><ItemListItem key={name} label={String(name)} sublabel={String(description)} metadata={money(Number(price))} divider/>)}</div></Block><Block title="Điều kiện mua vé"><p className="sm-body">Mỗi hội viên được mua tối đa 2 vé. Vé điện tử được lưu trong Vé của tôi sau khi thanh toán thành công.</p><Notice warning>Sơ đồ, giá và tình trạng vé là dữ liệu minh họa để trải nghiệm luồng đặt vé.</Notice></Block><Block><Link onClick={()=>go("saved-events")}>Sự kiện đã lưu</Link></Block></Card></>
    footer = <><div className="sm-footer-price"><span>Giá vé từ</span><strong>{money(1500000)}</strong></div><Action primary disabled={["soldout", "cancelled", "paused", "no-schedule"].includes(variant) || variant === "upcoming" && eventReminder} onClick={() => unavailable ? variant === "error" ? go("detail") : notify() : go("queue")}>{variant === "upcoming" || variant === "remind-error" ? eventReminder ? "Đã bật nhắc" : "Nhắc tôi khi mở bán" : variant === "error" ? "Thử lại" : unavailable ? "Chưa thể đặt vé" : "Chọn vé"}</Action></>
  } else if (screen === "queue") {
    content = <><Block><ItemListItem className="sm-event-list-row" prefix={<Picture file="show-8wonder.webp"/>} prefixType="icon" label="8Wonder · World Tour 2026" sublabel="Trong T12/2026 · Hà Nội"/></Block><Block><div className="sm-queue-status" role="status"><div className="sm-queue-hologram" aria-hidden><span className="sm-hologram-beam"/><img className="sm-status-art" src="/shopping/feedback/ticket-wait-v1.webp" alt=""/><span className="sm-hologram-base"/></div><Text as="h1" variant="titleM">{ready?"Đã đến lượt chọn vé":"Đang chờ đến lượt"}</Text><Text as="p" variant="bodyS" color="foregroundSecondary">{ready?"Bạn có thể tiếp tục để chọn khu vực và vé.":"Giữ màn hình mở. Nút chọn vé sẽ bật khi đến lượt."}</Text><div className="sm-queue-track" role="progressbar" aria-label="Tiến trình hàng chờ" aria-valuemin={0} aria-valuemax={20} aria-valuenow={time}><span style={{width:`${ready?100:time*5}%`}}/></div><Text variant="captionM" color="foregroundTertiary">Hàng chờ minh họa · {ready?"Sẵn sàng":`Còn khoảng ${20-time} giây`}</Text></div><Notice>Thời gian giữ chỗ là 8 phút, bắt đầu khi bạn vào chọn khu vực.</Notice></Block></>

    footer = <Action primary disabled={!ready} onClick={() => go("zones")}>{ready ? "Vào chọn vé" : "Đang chờ đến lượt"}</Action>
  } else if (screen === "zones" || screen === "seats") {
    content = <>{progress(0)}{screen === "seats" && holdBar}<Block><div className="sm-selection-heading"><h1>{screen === "zones" ? "Bạn muốn ở đâu?" : `Khu ${zone}`}</h1><p>{screen === "zones" ? "Chọn khu vực để xem giá và chỗ còn trống." : "Chọn tối đa 2 ghế. Vuốt sơ đồ để xem thêm."}</p></div><div className="sm-venue"><div className="sm-stage">SÂN KHẤU</div>{screen === "zones" ? <><div className="sm-runway" /><div className="sm-zone-map">{["VVIP A", "VVIP B", "VIP A", "VIP B", "PREMIUM A", "PREMIUM B", "GA A", "GA B"].map((z, i) => <Action key={z} className={`sm-zone ${zone === z ? "selected" : ""} tier-${Math.floor(i / 2)}`} onClick={() => setZone(z)}>{z}</Action>)}</div><span className="sm-map-direction">LỐI VÀO</span></> : <div className="sm-seats">{"ABCDEF".split("").map((row, r) => <div key={row}><small>{row}</small>{Array.from({ length: 8 }, (_, c) => { const id = `${row}${String(c + 1).padStart(2, "0")}`; const sold = (r * 8 + c) % 7 === 2; return <SelectBox key={id} appearance="seat" className={selected.includes(id) ? "sm-seat selected" : "sm-seat"} aria-label={`Ghế ${id}`} disabled={sold || variant === "soldout"} selected={selected.includes(id)} onClick={() => { if (selected.includes(id)) setSelected(selected.filter(s => s !== id)); else if (selected.length < 2) setSelected([...selected, id]); else setToast("Mỗi hội viên được chọn tối đa 2 vé") }}>{c + 1}</SelectBox> })}<small>{row}</small></div>)}</div>}</div><div className="sm-map-legend"><span><i />Còn chỗ</span><span><i className="selected" />Đang chọn</span><span><i className="sold" />Đã bán</span></div>{screen !== "zones" && <div className="sm-chosen-seats"><small>GHẾ ĐANG CHỌN</small><div>{selected.length ? selected.map(s => <Tag key={s}>{s}</Tag>) : <p>Chạm vào sơ đồ để chọn ghế</p>}</div></div>}<Notice>Sơ đồ và số chỗ còn lại trong bản này là dữ liệu minh họa.</Notice></Block></>
    footer = <>{screen==="zones"?<div className="sm-zone-summary"><span><small>KHU VỰC ĐANG CHỌN</small><strong>{zone}</strong><p>{zone.startsWith("GA") ? "Khu vực đứng" : "Khu vực có ghế ngồi"}</p></span><b>{money(unitPrice)}</b></div>:<div className="sm-footer-price"><span>{screen === "seats" ? `${selected.length} vé đã chọn` : "Giá mỗi vé"}</span><strong>{money(screen === "seats" ? total : zone.startsWith("VVIP") ? 8000000 : zone.startsWith("GA") ? 1500000 : 3500000)}</strong></div>}<Action primary disabled={screen === "seats" && (!selected.length || hold === 0 || variant === "expired")} onClick={() => { if (screen === "zones") { save(HOLD_KEY, Date.now() + 480000); setHold(480); setSelected([]); go("seats") } else go("cart") }}>{screen === "zones" ? "Chọn chỗ" : "Tiếp tục"}</Action></>
  } else if (screen === "cart") {
    content = <>{progress(1)}{holdBar}<Block><Card padding="none" bordered gap="none" className="sm-ticket-receipt rounded-28">{eventSummary}<Separator/><div className="sm-receipt-body"><small>GHẾ CỦA BẠN</small><div className="sm-seat-tags">{selected.map(s => <Tag key={s}>{zone} · {s}</Tag>)}</div><Pair label="Số lượng">{selected.length} vé</Pair><Pair label="Giá mỗi vé">{money(unitPrice)}</Pair></div></Card></Block><Block title="Người nhận vé"><ItemListItem className="sm-recipient" prefix={<Avatar className="sm-avatar"><AvatarFallback>MA</AvatarFallback></Avatar>} label="Nguyễn Minh Anh" sublabel="0901 232 512 · minhanh@example.com" subtitle="Thông tin từ hồ sơ hội viên" suffix={<Icon icon={SecurityCheckIcon}/>}/></Block><Block><ItemListItem className="sm-voucher-link" onPress={() => go("ticket-voucher")} prefix={<Icon icon={Ticket01Icon}/>} prefixType="icon" label={voucher ? "Đã áp dụng ưu đãi" : "Thêm ưu đãi"} sublabel={voucher ? `Giảm ${money(200000)}` : "Chọn ưu đãi hoặc nhập mã"} showChevron/><div className="sm-totals"><Pair label="Tạm tính">{money(selected.length * unitPrice)}</Pair>{voucher && <Pair label="Ưu đãi">−{money(200000)}</Pair>}<Pair label="Tổng thanh toán" strong>{money(total)}</Pair></div><label className="sm-consent"><Checkbox checked={consent} onChange={setConsent} aria-label="Đồng ý điều kiện đặt vé" /><span>Tôi đã đọc và đồng ý với điều kiện đặt vé và chính sách của ban tổ chức.</span></label></Block></>
    footer = <Action primary disabled={!consent || hold === 0} onClick={() => go("payment")}>Tiếp tục thanh toán</Action>
  } else if (screen === "ticket-voucher") {
    content = <><Block><Field label="Mã ưu đãi" aria-label="Mã ưu đãi" placeholder="Nhập mã của bạn" onChange={() => setInvalid(false)} error={invalid ? "Mã ưu đãi chưa hợp lệ" : undefined} /><Link onClick={() => setInvalid(true)}>Áp dụng mã</Link></Block><Block title="Ưu đãi có thể sử dụng"><Card className="sm-ticket-discount rounded-28"><ItemListItem prefix={<Icon icon={Ticket01Icon}/>} prefixType="icon" label={`Giảm ${money(200000)}`} sublabel="Đơn vé từ 3.000.000đ" suffix={<Radio checked={voucher} onPress={setVoucher} aria-label="Sử dụng ưu đãi giảm 200.000 đồng"/>}/></Card></Block></>
    footer = <Action primary onClick={() => go("cart")}>{voucher ? "Sử dụng ưu đãi" : "Quay lại đơn hàng"}</Action>
  } else if (screen === "payment") {
    content = <>{progress(2)}{holdBar}<Block><Card tone="secondary" padding="lg" bordered className="sm-payment-total rounded-28"><span>SỐ TIỀN THANH TOÁN</span><h1>{money(payable)}</h1><small>{points ? `Đã sử dụng ${usePoints.toLocaleString("vi-VN")} VPoint` : "Đơn vé sự kiện · 8Wonder"}</small></Card>{eventSummary}</Block><Block title="Dùng VPoint"><ItemListItem className="sm-payment-source" prefix={<div className="sm-source-mark">V<span>Point</span></div>} prefixType="icon" label={points ? `${usePoints.toLocaleString("vi-VN")} VPoint` : "Sử dụng điểm của bạn"} sublabel={`Khả dụng ${pointBalance.toLocaleString("vi-VN")} VPoint · 1 điểm = 10đ`} suffix={<Toggle checked={points} onChange={setPoints} aria-label="Sử dụng VPoint"/>}/></Block><Block title="Nguồn thanh toán"><ItemListItem className="sm-payment-source selected" prefix={<BankLogo name="VinPay" artwork="gold-tile" size={36}/>} prefixType="icon" label="Ví VinPay" sublabel={variant === "low-balance" ? "Số dư chưa đủ thanh toán" : "Số dư khả dụng 15.000.000đ"} suffix={<Radio checked aria-label="Ví VinPay"/>}/>{variant === "low-balance" && <Notice warning>Vui lòng nạp thêm tiền hoặc sử dụng VPoint trước khi thanh toán.</Notice>}</Block><Block><div className="sm-totals"><Pair label="Tiền vé">{money(total)}</Pair>{points && <Pair label="Thanh toán bằng VPoint">−{money(usePoints * 10)}</Pair>}<Pair label="Thanh toán qua VinPay" strong>{money(payable)}</Pair></div><div className="sm-secure"><Icon icon={SecurityCheckIcon} size={16} />Thông tin thanh toán được bảo vệ</div></Block></>
    footer = <Action primary disabled={variant === "low-balance" || hold === 0} onClick={issue}>Thanh toán {money(payable)}</Action>
  } else if (screen === "result") {
    const pending = variant === "pending", failed = variant === "failed"
    content = <><Block><div className={`sm-result ${failed ? "failed" : ""}`}><div className="sm-result-icon">{!failed?<img className="sm-status-art" src={pending?"/shopping/feedback/ticket-wait-v1.webp":"/shopping/feedback/ticket-success-v1.webp"} alt=""/>:<Icon icon={CancelCircleIcon} size={40}/>}</div><Tag tone={pending || failed ? "muted" : "sale"}>{pending ? "Đang xử lý" : failed ? "Đang giữ chỗ" : "Đặt vé thành công"}</Tag><h1>{pending ? <>Đơn hàng đang<br />được xử lý.</> : failed ? <>Chưa thể hoàn tất<br />thanh toán.</> : <>Hẹn bạn tại<br />8Wonder.</>}</h1><p>{pending ? "Vé sẽ xuất hiện sau khi thanh toán được xác nhận. Bạn chưa cần thanh toán lại." : failed ? "Chỗ của bạn vẫn được giữ trong thời gian còn lại. Vui lòng kiểm tra nguồn tiền và thử lại." : "Vé điện tử đã được lưu trong tài khoản của bạn."}</p></div><div className="sm-result-order">{eventSummary}<div className="sm-result-amount"><span>{pending ? "Số tiền đang xử lý" : failed ? "Số tiền chưa thanh toán" : "Đã thanh toán"}</span><strong>{money(order?.total || total)}</strong></div><Pair label="Mã đơn hàng">{order?.id || "VCL-XEMTRUOC"}</Pair><Pair label="Trạng thái">{pending ? "Đang xác nhận thanh toán" : failed ? "Đang giữ chỗ" : "Đã phát hành vé"}</Pair></div></Block></>
    footer = <><Action primary onClick={() => failed ? go("payment") : go("orders", pending ? "pending" : "default")}>{failed ? "Thử thanh toán lại" : "Đến Vé của tôi"}</Action><Link onClick={() => go("hub")}>Về Mua sắm</Link></>
  } else if (screen === "orders") {
    const showOrders = orders.length > 0 || variant === "preview", pending = variant === "pending"
    content = <><Tab inset="screen" className="sm-native-tabs" tabs={["Sắp diễn ra","Đã kết thúc"].map(value=>({value,label:value}))} activeTab={filter==="Tất cả"?"Sắp diễn ra":filter} onTabChange={setFilter}/><Block>{(showOrders || pending) && filter !== "Đã kết thúc" ? (orders.length ? orders : [{ id: "VCL-XEMTRUOC", seats: selected, total, created: Date.now() }]).map(o => <Action key={o.id} className="sm-owned-ticket" onClick={() => { if (pending) go("result", "pending"); else { setOrder(o); setSelected(o.seats); setZone(o.zone || "VIP A"); go("pass", "precheckin") } }}><div className="sm-owned-ticket-main"><Picture file="show-8wonder.webp" /><span><Tag tone={pending ? "muted" : "sale"}>{pending ? "Đang xử lý" : "Sắp diễn ra"}</Tag><strong>8Wonder<br />World Tour 2026</strong><small>Trong T12/2026 · Hà Nội</small><b>{o.seats.length} vé · {o.zone || "VIP A"}</b></span></div><span className="sm-owned-ticket-stub"><Icon icon={pending ? Clock01Icon : QrCodeIcon} size={24} /><span>{pending ? "Xem đơn" : "Xem vé"}</span></span></Action>) : <EmptyState emptyKind="tickets-empty" title={filter === "Đã kết thúc" ? "Chưa có vé đã sử dụng" : "Chưa có vé sự kiện"} description="Chọn một sự kiện yêu thích. Vé của bạn sẽ được lưu tại đây sau khi đặt thành công." actionLabel="Khám phá sự kiện" actionProps={{onClick:()=>go("events")}}/>}</Block></>
  } else if (screen === "pass") {
    const active = order || orders[0]; const seats = active?.seats || selected
    content = <><Block><Card padding="none" bordered gap="none" className="sm-admission-pass rounded-28"><div className="sm-pass-cover"><Picture file="show-8wonder.webp" /><span>VINCLUB / E-TICKET</span></div><div className="sm-pass-title"><Tag tone="sale">Vé hợp lệ</Tag><h1>8Wonder<br />World Tour 2026</h1><p>Trong T12/2026 · Hà Nội</p></div><Separator/><div className="sm-pass-seat"><span><small>KHU VỰC</small><b>{active?.zone || zone}</b></span><span><small>GHẾ</small><b>{seats[ticketIndex] || "A07"}</b></span><span><small>VÉ</small><b>{ticketIndex + 1}/{seats.length}</b></span></div>{variant === "precheckin" ? <div className="sm-precheckin"><Icon icon={QrCodeIcon} size={42} /><strong>Lấy mã QR trước khi vào cổng</strong><p>Trạng thái pre-check-in: Chưa thực hiện</p><Action primary onClick={() => { setVariant("default"); const u = new URL(location.href); u.searchParams.set("state", "default"); history.replaceState({}, "", u) }}>Lấy mã QR</Action></div> : <div className="sm-qr">{qr && <Picture file={qr} alt="Mã QR vé minh họa" />}<small>Mã minh họa · Không có giá trị vào cổng</small><p>{active?.id || "VCL-XEMTRUOC"}</p></div>}<div className="sm-pass-owner"><small>HỘI VIÊN</small><strong>Nguyễn Minh Anh</strong></div></Card><Link onClick={()=>go("ticket-order")}>Thông tin đơn hàng</Link><div className="sm-ticket-pagination">{seats.map((s, i) => <Action key={s} className={`sm-filter ${i === ticketIndex ? "selected" : ""}`} onClick={() => { setTicketIndex(i); setVariant("precheckin") }}>Vé {i + 1} · {s}</Action>)}</div></Block></>
  } else if (screen === "home" || screen === "car") {
    const car = screen === "car", sent = variant === "sent"
    content = sent ? <Block><div className="sm-result"><div className="sm-result-icon"><Icon icon={CheckmarkCircle02Icon} size={40} /></div><h1>Đã tiếp nhận yêu cầu</h1><p>{car ? "VinFast" : "Vinhomes"} sẽ liên hệ để tư vấn và xác nhận thời gian phù hợp. Đây chưa phải lịch hẹn đã xác nhận.</p></div><div className="sm-totals"><Pair label="Khách hàng">{lead.name}</Pair><Pair label="Số điện thoại">{lead.phone}</Pair><Pair label={car ? "Mẫu xe" : "Dự án"}>{car ? model : "Vinhomes Ocean Park"}</Pair><Pair label="Ngày mong muốn">{lead.date || "Đang chờ tư vấn"}</Pair><Pair label="Trạng thái">Chờ liên hệ xác nhận</Pair></div></Block> : <><Block><p className="sm-body">{car?"Chọn mẫu xe và để lại thông tin. VinFast sẽ liên hệ để xác nhận buổi lái thử.":"Để lại thông tin để Vinhomes liên hệ tư vấn và xác nhận buổi tham quan."}</p></Block><Block title={car ? "Mẫu xe quan tâm" : "Dự án quan tâm"}>{car ? <Dropdown label="Mẫu xe quan tâm" options={["VF 3","VF 5","VF 6"].map(value=>({value,label:value}))} value={model} onChange={setModel}/> : <ItemListItem className="sm-project-row" prefix={<Picture file="vinhomes-apt.webp"/>} prefixType="icon" label="Vinhomes Ocean Park" sublabel="Tham quan nhà mẫu"/>}</Block><Block title="Thông tin liên hệ"><div className="sm-fields"><Field label="Họ và tên" aria-label="Họ và tên" value={lead.name} onChange={e => setLead({ ...lead, name: e.target.value })} error={invalid && !lead.name.trim() ? "Vui lòng nhập họ và tên" : undefined} /><Field label="Số điện thoại" aria-label="Số điện thoại" type="tel" value={lead.phone} onChange={e => setLead({ ...lead, phone: e.target.value })} error={invalid && !/^0\d{9}$/.test(lead.phone) ? "Số điện thoại chưa hợp lệ" : undefined} /><Field label="Email" aria-label="Email" type="email" value={lead.email} onChange={e => setLead({ ...lead, email: e.target.value })} /></div></Block><Block title="Thời gian và địa điểm"><div className="sm-fields"><Dropdown label={car?"Khu vực / Showroom":"Khu vực tham quan"} options={["Hà Nội","TP. Hồ Chí Minh"].map(value=>({value,label:value}))} value={lead.location} onChange={location=>setLead({...lead,location})} placeholder="Chọn địa điểm" error={invalid&&!lead.location?"Vui lòng chọn địa điểm":undefined}/><Field label="Ngày mong muốn" aria-label="Ngày mong muốn" type="date" min={new Date().toISOString().slice(0, 10)} value={lead.date} onChange={e => setLead({ ...lead, date: e.target.value })} error={invalid && !lead.date ? "Vui lòng chọn ngày mong muốn" : undefined} /><Field label="Ghi chú (không bắt buộc)" aria-label="Ghi chú (không bắt buộc)" placeholder="Chia sẻ thêm nhu cầu của bạn" value={lead.note} onChange={e => setLead({ ...lead, note: e.target.value })} /></div></Block><Block><label className="sm-consent"><Checkbox checked={consent} onChange={setConsent} aria-label="Đồng ý chia sẻ thông tin liên hệ" /><span>Tôi đồng ý để VinClub chia sẻ thông tin với {car ? "VinFast" : "Vinhomes"} nhằm liên hệ tư vấn và sắp xếp trải nghiệm.</span></label>{invalid && !consent && <p className="sm-field-error">Vui lòng đồng ý chia sẻ thông tin để tiếp tục.</p>}<Notice>Thời gian trải nghiệm được xác nhận sau khi tư vấn viên liên hệ.</Notice></Block></>
    footer = <Action primary disabled={!sent && !consent} onClick={() => sent ? go("hub") : submitLead()}>{sent ? "Về Mua sắm" : "Gửi yêu cầu tư vấn"}</Action>
  } else if (screen === "partner" || screen === "partner-wonders") {
    const wonders = screen === "partner-wonders"
    content = <><div className="sm-partner-hero"><Picture file={wonders ? "dao-ngoc.webp" : "escape.webp"} /><span><small>{wonders ? "VINWONDERS" : "VINPEARL"}</small><h1>{wonders ? "Mở một ngày\nđầy bất ngờ." : "Dành thời gian\ncho những điều đẹp."}</h1></span></div><Block title={wonders ? "Trải nghiệm vui chơi" : "Trải nghiệm nghỉ dưỡng"}><p className="sm-body">Khám phá dịch vụ và các ưu đãi dành cho hội viên VinClub.</p><OfferCard offer={wonders ? offers[1] : offers[0]} /><Notice>Thông tin đặt dịch vụ được cung cấp bởi thương hiệu. Chọn ưu đãi để xem điều kiện áp dụng.</Notice></Block></>
    footer = <Action primary onClick={() => { setOfferId(wonders ? "vinwonders" : "vinpearl"); go("offer") }}>Khám phá ưu đãi</Action>
  } else {
    content = <Block>{savedEvent ? <ItemListItem className="sm-notification" onPress={() => go("detail", "upcoming")} prefix={<Icon icon={Notification03Icon}/>} prefixType="icon" label="Đã bật nhắc mở bán" sublabel="8Wonder · World Tour 2026" subtitle="Bạn sẽ nhận thông báo khi sự kiện mở bán." showChevron/> : <EmptyState emptyKind="notifications-empty" title="Chưa có thông báo" description="Thông tin sự kiện và đặc quyền của bạn sẽ xuất hiện tại đây."/>}</Block>
  }

  if(leadHeader)content=<><div className="sm-lead-hero"><ImageFrame src={screen==="home"?"/shopping/curated/villa-photo-v2.webp":"/shopping/curated/vinfast-cockpit-photo-v1.webp"} ratio="wide"/><div className="sm-lead-hero-copy"><Text variant="captionM">{screen==="home"?"VINHOMES":"VINFAST"}</Text><Text as="h1" variant="titleL">{title}</Text></div></div><div className="sm-lead-sheet">{content}</div></>
  /* user 01/12 entry point 24/12 → mini app theo Figma (khung chung + Ô tô / Xe máy / VinWonders / Sắp ra mắt) */
  if(screen === "miniapp")return <main className="sm-phone sm-view-miniapp" data-shopping-screen="miniapp" data-shopping-state={variant}><MiniApp app={(["vinfast-car","vinfast-bike","vinwonders","vinhomes","vinearn","soon"].includes(query.get("app")||"")?query.get("app"):"soon") as MiniAppId} onExit={back} onTestDrive={()=>go("car")}/></main>
  if(screen === "partner" || screen === "partner-wonders")return <Extras hosted={hosted} onBack={back} screen="promotion" reviewScreen={screen} variant={screen === "partner-wonders"?"regular":"default"} go={go} savedEvent={savedEvent} notify={notify}/>
  if(screen === "notifications")return null
  if (["offers","offer","redeem","voucher-wallet","voucher-use","voucher-stores","voucher-result"].includes(screen)) return <div className="sm-loyalty-host" data-shopping-screen={screen} data-shopping-state={variant}><VoucherApp presentation="shopping" key={screen+variant} sessionKey={variant === "default" && screen !== "voucher-use" ? "vinclub:voucher:shopping-session:v1" : undefined} initialFlow={screen === "voucher-wallet" ? "mine" : undefined} initialVoucher={screen === "voucher-use" ? query.get("code") || undefined : screen === "offer" || screen === "redeem" ? selectedVoucher || query.get("voucher") || ({vinpearl:"cvp",vinwonders:"cww",dining:"cvpmeal"}[offerId] || "cww") : undefined} initialReviewState={screen === "redeem" ? "confirm" : screen === "voucher-use" ? "owned" : screen === "voucher-stores" ? "stores" : screen === "voucher-result" ? variant : variant === "default" ? "" : variant} onExit={back} onTopup={() => go("vpoint-topup")} /></div>
  if(screen === "pass" && ["invalid","used","closed","precheckin-error","cancelled"].includes(variant)) return <Extras hosted={hosted} onBack={back} screen="ticket-status" variant={variant} go={go} savedEvent={savedEvent} notify={notify}/>
  if (extraScreens.includes(screen) || ["home","car"].includes(screen) && ["loading","error","unavailable","send-error","session"].includes(variant)) return <Extras hosted={hosted} onBack={back} screen={screen} variant={variant} go={go} savedEvent={savedEvent} notify={notify} />

  return <main className={`sm-phone ${dark ? "sm-dark" : ""} sm-view-${screen}`} data-hub-version={screen==="hub"&&hubTab==="24/12"?"2412":undefined} data-shopping-screen={screen} data-shopping-state={variant} data-shopping-embedded={hosted||query.get("embedded")==="1"?"true":undefined}>
    <div className="sm-scroll" ref={scroller}>
      {screen==="detail"&&<div className="sm-detail-backdrop" aria-hidden inert><Picture file="show-8wonder.webp"/></div>}
      <Header hostTypography textTheme={dark || leadHeader || screen==="brand" || screen==="hub" /* user 04/12 "giữ lại background dark và sheet": cả 2 bản header tối;  header tối / ảnh bìa → chữ + status bar trắng */ ? "white" : "default"} showStatusBar variant={screen === "detail" || screen === "result" ? "large-title" : "default"} title={leadHeader||screen==="brand"?"":screen === "hub" ? "Mua sắm" : title} background={false} leading={screen === "hub" ? undefined : <IconButton icon="back" label="Quay lại" /* user 01/12 "back circle trắng" ở Thương hiệu */ shape={screen==="brand"?"circle":undefined} tone={screen==="brand"?"default":leadHeader?"white":undefined} onClick={back} />} trailing={screen==="hub"&&hubTab!=="24/12" ? <AssetChips points={pointBalance} offers={OWNED.filter(o=>o.status==="active").length} onPoints={()=>go("vpoint")} onOffers={()=>go("offers")}/> /* user 05/12 "VPoint và ưu đãi để ở trên bên cạnh tab Mua sắm" */ : screen === "detail" ? <IconButton icon={HeartAddIcon} label={savedEvent ? "Bỏ lưu sự kiện" : "Lưu sự kiện"} onClick={toggleSaved}/> : undefined} className="sm-header" />
      <div className="sm-content">{content}</div>
    </div>
    {screen === "hub" && !hosted && query.get("embedded") !== "1" ? <ShoppingBottomBar/> : footer ? <FixedBottom className={`sm-footer ${["detail", "seats"].includes(screen) ? "sm-footer-split" : ""}`} showHomeIndicator>{footer}</FixedBottom> : <div className="sm-home-indicator" aria-hidden />}
    {toast && <div className="sm-toast" role="status">{toast}</div>}
    {launch && createPortal(<MiniAppLoading stage={1} {...miniAppLaunchMeta(launch.app)} origin={launch.origin}/>,document.body) /* Loading 1 phủ cả app VinClub (kể cả thanh menu của host) */}
    {screen === "events" && <BottomSheet open={termsOpen} onClose={()=>setTermsOpen(false)} title="Điều kiện và điều khoản" closeIcon="x" onBack={()=>setTermsOpen(false)}><div className="sm-terms-body typo-body-m"><p>Nội dung dưới đây là bản tham khảo chung, áp dụng cho việc mua vé sự kiện trên VinClub. Điều khoản chi tiết của từng sự kiện do đơn vị tổ chức công bố.</p><ol><li>Vé chỉ có giá trị cho đúng sự kiện, ngày, giờ và khu vực ghi trên vé.</li><li>Vé đã thanh toán không được đổi, trả hoặc hoàn tiền, trừ khi sự kiện bị hủy hoặc đơn vị tổ chức có thông báo khác.</li><li>Mỗi mã vé chỉ được dùng một lần để vào cửa. Vui lòng không chia sẻ mã vé cho người khác.</li><li>Người tham dự cần tuân thủ quy định về độ tuổi, an ninh và nội quy tại địa điểm tổ chức.</li><li>Ưu đãi và VPoint áp dụng theo thể lệ của từng chương trình, không quy đổi thành tiền mặt.</li><li>VinClub có thể cập nhật điều khoản này. Phiên bản mới có hiệu lực kể từ khi được đăng tải.</li></ol></div></BottomSheet>}
  </main>
}
