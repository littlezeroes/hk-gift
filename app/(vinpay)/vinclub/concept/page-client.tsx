"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Bell, ChevronLeft, Compass, Flower2, GitBranch, Home, Layers3, Moon, Palette, Play, RotateCcw, Send, ShieldCheck, Sun, Users, Wallet } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { TextField } from "@vinpay/components/ui/text-field"
import { NativeSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { cn } from "@vinpay/lib/utils"
import { CoreScreens } from "./core-screens"
import { LifeScreens } from "./life-screens"
import { ValueScreens } from "./value-screens"
import { DesignBoard } from "./presentation"
import { S, Heading, type ScreenContext } from "./kit"
import { currency, groups, initial, paymentAmount, pointCost, restore, titles, viewContracts, type ConceptState, type Scenario, type View } from "./model"
import styles from "./concept.module.css"

const key="vinclub-lacquer-concept-v1"
const tabs=[{view:"home" as const,label:"Trang chủ",Icon:Home},{view:"discover" as const,label:"Khám phá",Icon:Compass},{view:"together" as const,label:"Cùng nhau",Icon:Users},{view:"value" as const,label:"Giá trị",Icon:Wallet},{view:"member" as const,label:"Hội viên",Icon:Flower2}]
const scenarios:{id:Scenario;label:string}[]=[{id:"ready",label:"Bình thường"},{id:"loading",label:"Đang tải"},{id:"empty",label:"Chưa có dữ liệu"},{id:"error",label:"Lỗi kết nối"},{id:"offline",label:"Ngoại tuyến"}]
const mainViews:View[]=["home","discover","together","value","member"]
const time=()=>new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})

export default function ConceptClient(){
 const router=useRouter(),params=useSearchParams()
 const raw=params.get("screen")??"home"
 const view:View=raw in titles?raw as View:"home"
 const scenario=(scenarios.some(s=>s.id===params.get("state"))?params.get("state"):"ready") as Scenario
 const [state,setState]=useState<ConceptState>(()=>structuredClone(initial))
 const [hydrated,setHydrated]=useState(false)
 const [fields,setFields]=useState<Record<string,string>>({})
 const [selected,setSelected]=useState("")
 const [error,setError]=useState("")
 const mode=(["ia","visual","journeys"].includes(params.get("mode")??"")?params.get("mode"):"product") as "product"|"ia"|"visual"|"journeys"
 const setMode=(next:typeof mode)=>router.replace(`/vinclub?screen=${view}${next==="product"?"":`&mode=${next}`}`,{scroll:false})
 const [dark,setDark]=useState(false)
 const [navOpen,setNavOpen]=useState(false)
 const scroll=useRef<HTMLDivElement>(null)
 const trail=useRef<View[]>([])
 useEffect(()=>{const timer=setTimeout(()=>{try{setState(restore(localStorage.getItem(key)))}catch{}setHydrated(true)},0);return()=>clearTimeout(timer)},[])
 useEffect(()=>{if(hydrated)try{localStorage.setItem(key,JSON.stringify({version:1,state}))}catch{}},[state,hydrated])
 useEffect(()=>{scroll.current?.scrollTo({top:0})},[view,scenario])
 const field=(name:string,value:string)=>{setFields(s=>({...s,[name]:value}));setError("")}
 function go(next:View){trail.current.push(view);setError("");setSelected("");setNavOpen(false);router.push(`/vinclub?screen=${next}`,{scroll:false})}
 function back(){const previous=trail.current.pop();setError("");setSelected("");router.push(`/vinclub?screen=${previous??"home"}`,{scroll:false})}
 function fixture(){setFields(s=>({...s,guestName:"Linh Nguyễn",guestPhone:"0901234567",appointmentName:"Linh Nguyễn",appointmentPhone:"0901234567",supportPhone:"0901234567",phone:"0901234567",otp:"123456",supportNote:"Mình cần kiểm tra trạng thái và cách xử lý quyền lợi đã chọn."}));setError("")}
 function reset(){setState(structuredClone(initial));setFields({});setError("");setSelected("");trail.current=[];router.push("/vinclub",{scroll:false})}
 function addSeen(next:View){setState(s=>s.seen.includes(next)?s:{...s,seen:[...s.seen,next]})}
 function open(next:View){if(next==="support")field("supportTopic",["payment","pay-review","pay-result"].includes(view)?"Thanh toán cần tra soát":["experience","booking","booking-result","plan"].includes(view)?"Đặt chỗ đang chờ":"Voucher chưa dùng được");addSeen(next);go(next)}
 function action(){
  setError("")
  if(view==="welcome"){field("linkBrand","");go("phone");return}
  if(view==="phone"){if(!/^0\d{9}$/.test(fields.phone??"")){setError("Nhập số điện thoại 10 chữ số, bắt đầu bằng 0.");return}go("otp");return}
  if(view==="otp"){if(fields.otp!=="123456"){setError("Mã xác nhận chưa đúng. Kiểm tra và thử lại.");return}if(fields.linkBrand){const brand=fields.linkBrand;setState(s=>({...s,linkedBrands:[...new Set([...s.linkedBrands,brand])]}));field("linkBrand","");go("brands")}else go("home");return}
  if(view==="benefit"){go(state.voucher==="none"?"redeem":"voucher");return}
  if(view==="redeem"){
   if(state.voucher!=="none"){go("voucher");return}
   if(state.points<pointCost){setError("Điểm khả dụng chưa đủ. Bạn có thể chọn quyền lợi khác.");return}
   setState(s=>s.voucher!=="none"||s.points<pointCost?s:{...s,points:s.points-pointCost,voucher:"ready",entries:[{id:"redeem",type:"point",title:"Đổi quyền lợi ẩm thực",detail:"Voucher đã được cấp · VC-001-LINH",amount:"−500 VPoint",date:time()},...s.entries]});go("voucher");return
  }
  if(view==="voucher"){go(state.voucher==="none"?"benefit":state.voucher==="used"?"activity":"experience");return}
  if(view==="experience"||view==="plan"){go(state.booking==="confirmed"||state.booking==="pending"?"booking-result":"booking");return}
  if(view==="booking"){
   if(!fields.guestName?.trim()||!/^0\d{9}$/.test(fields.guestPhone??"")){setError("Kiểm tra thông tin người nhận trước khi gửi.");return}
   setState(s=>s.booking==="confirmed"||s.booking==="pending"?s:{...s,booking:"pending",bookingInfo:{start:s.vote.startsWith("19")?19:12,nights:s.nights,guests:s.guests}});go("booking-result");return
  }
  if(view==="booking-result"){go(state.booking==="none"?"experience":state.booking==="failed"?"booking":"activity");return}
  if(view==="chat"){
   const message=fields.message?.trim();if(!message)return
   setState(s=>({...s,messages:[...s.messages,{id:Date.now(),name:s.memberName,text:message,mine:true}]}));field("message","");return
  }
  if(view==="poll"){if(state.booking==="pending"||state.booking==="confirmed"){go("plan");return}const choice=selected||state.vote;if(!choice){setError("Chọn một thời gian để cả nhà biết ý kiến của bạn.");return}setState(s=>({...s,vote:choice}));go("plan");return}
  if(view==="split"){setState(s=>({...s,split:true}));return}
  if(view==="world"){
   if(!selected||selected==="stay"){go("experience");return}
   if(selected==="care"){go("care");return}
   field("topic",selected==="home"?"Tìm hiểu một không gian sống mới":"Khám phá và trải nghiệm xe điện");go("appointment");return
  }
  if(view==="appointment"){
   if(!fields.appointmentName?.trim()||!/^0\d{9}$/.test(fields.appointmentPhone??"")){setError("Kiểm tra họ tên và số điện thoại.");return}
   field("appointmentSlot",selected==="afternoon"?"Chủ nhật · 25/10, 14:00":"Thứ Bảy · 24/10, 09:00")
   setState(s=>s.appointment!=="none"?s:{...s,appointment:"pending",appointmentInfo:{topic:fields.topic||"Buổi tìm hiểu và trải nghiệm",slot:selected==="afternoon"?"Chủ nhật · 25/10, 14:00":"Thứ Bảy · 24/10, 09:00"},entries:[{id:"visit",type:"appointment",title:"Yêu cầu lịch trải nghiệm",detail:"Người phụ trách đang xác nhận lịch · VC-VISIT-001",date:time()},...s.entries]});go("appointment-result");return
  }
  if(view==="appointment-result"){go(state.appointment==="none"?"appointment":"activity");return}
  if(view==="payment"){if(!(fields.merchant??"VC-COFFEE-01").trim()){setError("Nhập mã điểm thanh toán để tiếp tục.");return}go(state.payment==="pending"?"pay-result":"pay-review");return}
  if(view==="pay-review"){
   if(state.payment==="confirmed"){go("pay-result");return}
   if(state.payment==="pending"){go("pay-result");return}
   const points=fields.usePoints==="yes"?100:0,amount=paymentAmount-(points?100000:0),source=selected==="bank"?"bank" as const:"wallet" as const
   if(state.points<points){setError("Điểm khả dụng đã thay đổi. Kiểm tra lại giá trị áp dụng.");return}
   if(source==="wallet"&&state.money<amount){setError("Số dư ví chưa đủ. Chọn nguồn ngân hàng để tiếp tục.");return}
   field("paymentValue",String(amount));field("paymentPoints",String(points));setState(s=>({...s,payment:"pending",pendingPayment:{amount,points,source},paymentReceipt:{amount,points,source}}));go("pay-result");return
  }
  if(view==="pay-result"){go(state.payment==="none"?"payment":state.payment==="failed"?"pay-review":"activity");return}
  if(view==="gift"){
   setState(s=>s.gift?s:{...s,gift:true,points:s.points+200,entries:[{id:"gift",type:"point",title:"Một món quà từ VinCare",detail:"Điểm được ghi nhận vào giá trị khả dụng",amount:"+200 VPoint",date:time()},...s.entries]});go("points");return
  }
  if(view==="support"){
   if(!/^0\d{9}$/.test(fields.supportPhone??"")){setError("Nhập số điện thoại 10 chữ số để VinCare liên hệ.");return}
   setState(s=>s.caseOpen?{...s,supportInfo:{topic:selected||fields.supportTopic||s.supportInfo?.topic||"Voucher chưa dùng được",note:fields.supportNote||s.supportInfo?.note||""}}:{...s,caseOpen:true,supportInfo:{topic:selected||fields.supportTopic||"Voucher chưa dùng được",note:fields.supportNote||"Cần hỗ trợ theo thông tin giao dịch và quyền lợi đã chọn."},entries:[{id:"care",type:"care",title:"VinCare tiếp nhận yêu cầu",detail:"VC-CARE-001 · đang chờ người phụ trách",date:time()},...s.entries]});go("case");return
  }
  if(view==="case"){go(state.caseOpen?"activity":"support");return}
  if(view==="tier"){go("benefits");return}
  if(view==="profile"){if(!(fields.memberName??state.memberName)?.trim()){setError("Nhập tên bạn muốn được gọi.");return}setState(s=>({...s,memberName:(fields.memberName??state.memberName).trim().slice(0,30),preferences:[0,1,2].map(i=>fields[`toggle${i}`]?fields[`toggle${i}`]==="on":s.preferences[i])}));go("member");return}
 }
 function callback(result:"success"|"failure"){
  if(view==="voucher"){setState(s=>s.voucher!=="ready"?s:{...s,voucher:"used",entries:[{id:"used",type:"point",title:"Đã sử dụng quyền lợi ẩm thực",detail:"Điểm bán xác nhận · VC-001-LINH",date:time()},...s.entries]});return}
  if(view==="booking-result"){setState(s=>s.booking!=="pending"?s:result==="failure"?{...s,booking:"failed"}:{...s,booking:"confirmed",entries:[{id:"stay",type:"booking",title:"Kỳ nghỉ đã được xác nhận",detail:"Biển xanh. Nhà mình. · VC-STAY-001 · chưa thu tiền",date:time()},...s.entries]});return}
  if(view==="pay-result"){setState(s=>{
   if(s.payment!=="pending"||!s.pendingPayment)return s
   if(result==="failure")return {...s,payment:"failed",pendingPayment:null}
   const p=s.pendingPayment
   if(s.points<p.points||p.source==="wallet"&&s.money<p.amount)return {...s,payment:"failed",pendingPayment:null}
   return {...s,payment:"confirmed",money:s.money-(p.source==="wallet"?p.amount:0),points:s.points-p.points,pendingPayment:null,entries:[{id:"pay",type:"payment",title:"Thanh toán tại Café bên hồ",detail:"Đã xác nhận · VC-PAY-001",amount:"−"+currency(p.amount),date:time()},...s.entries]}
  });return}
 }
 const c:ScreenContext={view,state,go:open,update:setState,fields,field,error,selected,select:setSelected}
 const isMain=mainViews.includes(view)
 const active=groups.find(g=>g.views.includes(view))?.key??"home"
 const labels:Partial<Record<View,string>>={welcome:"Bắt đầu kết nối",phone:"Nhận mã xác nhận",otp:"Xác nhận và tiếp tục",experience:state.booking==="confirmed"||state.booking==="pending"?"Xem đặt chỗ của tôi":"Chọn kỳ nghỉ này",booking:"Gửi yêu cầu xác nhận phòng","booking-result":state.booking==="none"?"Chọn kỳ nghỉ của bạn":state.booking==="failed"?"Kiểm tra và chọn lại":"Xem trong hoạt động",plan:"Tiếp tục kế hoạch",chat:"Gửi",poll:"Lưu lựa chọn của tôi",split:state.split?"Đã lưu phương án chia":"Lưu phương án chia sẻ",world:!selected||selected==="stay"?"Khám phá kỳ nghỉ":selected==="care"?"Gặp VinCare":"Đặt lịch trải nghiệm",appointment:"Gửi yêu cầu đặt lịch","appointment-result":state.appointment==="none"?"Chọn lịch trải nghiệm":"Xem trong hoạt động",tier:"Xem quyền lợi đang có",benefit:state.voucher==="none"?"Đổi bằng 500 VPoint":"Mở voucher đã đổi",redeem:"Xác nhận đổi quyền lợi",voucher:state.voucher==="none"?"Khám phá quyền lợi":state.voucher==="used"?"Xem lịch sử sử dụng":"Xem nơi và điều kiện sử dụng",payment:"Kiểm tra điểm thanh toán","pay-review":"Xác nhận · "+currency(paymentAmount-(fields.usePoints==="yes"?100000:0)),"pay-result":state.payment==="none"?"Bắt đầu thanh toán":state.payment==="failed"?"Kiểm tra và thử lại":"Xem giao dịch trong hoạt động",gift:state.gift?"Xem điểm của tôi":"Nhận món quà từ VinCare",support:state.caseOpen?"Bổ sung yêu cầu đã có":"Gửi thông tin cho VinCare",case:state.caseOpen?"Theo dõi trong hoạt động":"Gửi yêu cầu hỗ trợ",profile:"Lưu lựa chọn của tôi"}
 const disabled=(!hydrated)||view==="split"&&state.split||view==="chat"&&!fields.message?.trim()||view==="redeem"&&(state.points<pointCost||state.voucher!=="none")
 const info=viewContracts[view]
 const setScenario=(next:Scenario)=>router.replace(`/vinclub?screen=${view}${next==="ready"?"":`&state=${next}`}`,{scroll:false})
 const phoneBody=!hydrated||scenario==="loading"?<S><div aria-label="Đang tải nội dung" role="status" className="space-y-[var(--vp-space-stack-lg)]"><Skeleton variant="rect" className="h-[180px] w-full"/><Skeleton className="h-[28px] w-3/4"/><Skeleton className="h-[20px] w-full"/><Skeleton variant="rect" className="h-[130px] w-full"/></div></S>:scenario==="error"||scenario==="offline"?<S><ShieldCheck size={40} strokeWidth={1.2}/><Heading>{scenario==="offline"?<>Mình chờ kết nối<br/>rồi tiếp tục nhé.</>:<>Một chút gián đoạn.<br/>Thông tin vẫn ở đây.</>}</Heading><p className="typo-body-m text-foreground-secondary">{scenario==="offline"?"Bạn đang ngoại tuyến. Dữ liệu đã lưu được giữ lại; hành động cần xác nhận sẽ tiếp tục khi có kết nối.":"Chưa lấy được thông tin mới nhất. Không có thay đổi nào với tiền, điểm hay đặt chỗ của bạn."}</p><Button variant="secondary" onClick={()=>setScenario("ready")}>Thử kết nối lại</Button><Button variant="secondary" onClick={()=>{setScenario("ready");go("support")}}>Nhận hỗ trợ</Button></S>:scenario==="empty"?<S><Flower2 size={42} strokeWidth={1.2}/><Heading>Một kết nối mới.<br/>Bắt đầu từ điều bạn yêu.</Heading><p className="typo-body-m text-foreground-secondary">Chưa có nội dung cho lựa chọn này. Khám phá một nhu cầu hoặc kết nối thương hiệu để tìm điều phù hợp.</p><Button variant="secondary" onClick={()=>{setScenario("ready");go("discover")}}>Khám phá trải nghiệm</Button><Button variant="secondary" onClick={()=>{setScenario("ready");go("brands")}}>Kết nối thương hiệu</Button></S>:<>{CoreScreens(c)}{LifeScreens(c)}{ValueScreens(c)}</>
 return <main className={cn("min-h-dvh bg-secondary text-foreground",dark&&"dark")}>
  <div className="mx-auto max-w-[1600px] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)] flex items-center justify-between gap-[var(--vp-space-item-gap)] flex-wrap"><div><p className="typo-caption-m-caps">VINCLUB · CONCEPT 01</p><p className="typo-body-xs text-foreground-secondary">Sơn mài sống · Product / IA / Interaction / Visual / 3D</p></div><div className="flex items-center gap-[var(--vp-space-inline-sm)] flex-wrap">{([{id:"product",label:"Trải nghiệm",Icon:Play},{id:"ia",label:"Kiến trúc",Icon:GitBranch},{id:"visual",label:"Ngôn ngữ",Icon:Palette},{id:"journeys",label:"Hành trình",Icon:Layers3}] as const).map(t=><Button key={t.id} variant="secondary" size="32" className={cn("min-h-[44px]",mode===t.id&&"ring-1 ring-ring")} onClick={()=>setMode(t.id)}><t.Icon size={14}/>{t.label}</Button>)}<Button variant="secondary" size="32" className="size-[44px] p-0" aria-label="Đổi chế độ sáng tối" onClick={()=>setDark(x=>!x)}>{dark?<Sun size={16}/>:<Moon size={16}/>}</Button></div></div>
  {mode!=="product"?<DesignBoard mode={mode} onOpen={go}/>:<div className="mx-auto max-w-[1500px] grid grid-cols-1 lg:grid-cols-[260px_390px] xl:grid-cols-[260px_390px_260px] justify-center gap-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-group-gap)]">
   <aside className="hidden lg:block max-h-[870px] overflow-y-auto"><div className="pb-[var(--vp-space-stack-lg)]"><h1 className="typo-title-l">Sơn mài sống.</h1><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Một quan hệ hội viên. Những nhu cầu, con người và giá trị được kết nối.</p></div>{groups.map(g=><details key={g.key} open={active===g.key} className="py-[var(--vp-space-stack-sm)]"><summary className="typo-title-xs cursor-pointer min-h-[32px]">{g.title}</summary><div className="flex flex-col gap-[var(--vp-space-stack-xs)] pt-[var(--vp-space-stack-sm)]">{g.views.map(v=><Button key={v} variant="secondary" size="32" className={cn("min-h-[40px] justify-start whitespace-normal text-left [&>span:last-child]:block",view===v&&"ring-1 ring-ring")} onClick={()=>open(v)}>{titles[v]}</Button>)}</div></details>)}<p className="mt-[var(--vp-space-stack-lg)] typo-body-xs text-foreground-secondary">Prototype dùng dữ liệu minh họa. Không gửi thông tin, không có thanh toán hay đặt dịch vụ thật.</p><Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-md)] min-h-[44px]" onClick={reset}><RotateCcw size={14}/>Đặt lại dữ liệu</Button></aside>
   <div className="mx-auto w-full max-w-[390px]"><div className="flex justify-between items-center pb-[var(--vp-space-stack-sm)] gap-[var(--vp-space-inline-md)]"><span className="typo-caption-2xs text-foreground-secondary">Concept có thể bấm thử · {Object.keys(titles).length} màn</span><Button variant="secondary" size="32" className="min-h-[40px] lg:hidden" onClick={()=>setNavOpen(x=>!x)}>Chọn màn</Button></div>{navOpen&&<div className="max-h-[280px] overflow-auto bg-background rounded-14 p-[var(--vp-space-card-padding-compact)] mb-[var(--vp-space-stack-sm)]">{groups.map(g=><div key={g.key}><p className="typo-title-xs py-[var(--vp-space-stack-sm)]">{g.title}</p>{g.views.map(v=><Button key={v} variant="secondary" size="32" className="min-h-[40px] mr-[var(--vp-space-inline-xs)] mb-[var(--vp-space-stack-xs)]" onClick={()=>open(v)}>{titles[v]}</Button>)}</div>)}</div>}
    <div data-vinclub-concept="lacquer" data-concept-view={view} className={cn(styles.frame,"relative flex h-[844px] max-h-[calc(100dvh-132px)] min-h-[560px] w-full flex-col overflow-hidden rounded-28 bg-background text-foreground shadow-sm")}>
     <Header title={view==="home"?"VINCLUB":titles[view]} className="[&_p]:font-title" leading={!isMain?<Button variant="secondary" className="size-[44px] p-0" aria-label="Quay lại" onClick={back}><ChevronLeft size={22}/></Button>:undefined} trailing={<Button variant="secondary" className="size-[44px] p-0" aria-label="Xem hoạt động" onClick={()=>go("activity")}><Bell size={19} strokeWidth={1.5}/></Button>}/>
     <div ref={scroll} className={cn(styles.screenScroll,"flex-1 min-h-0 overflow-y-auto pb-[var(--vp-space-section-gap)]")} data-screen={view} data-scenario={scenario}>{phoneBody}{error&&!["phone","otp","redeem","booking","appointment","support","pay-review"].includes(view)&&<p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] typo-body-s text-foreground-danger" role="alert">{error}</p>}</div>
     <FixedBottom showHomeIndicator className="static shrink-0">
      {scenario!=="ready"?<Button variant="primary" className="w-full" onClick={()=>setScenario("ready")}>Trở lại trải nghiệm</Button>:isMain?<nav className="grid grid-cols-5 gap-[var(--vp-space-detail-gap)]" aria-label="Điều hướng chính">{tabs.map(t=><Button variant="secondary" key={t.view} className={cn(styles.navItem,"min-h-[54px] px-0 py-[var(--vp-space-stack-xs)] [&>span:last-child]:flex-col [&>span:last-child]:gap-[var(--vp-space-stack-xs)]")} aria-current={view===t.view?"page":undefined} onClick={()=>go(t.view)}><t.Icon size={20} strokeWidth={view===t.view?2:1.5}/><span className="text-[10px] font-medium">{t.label}</span></Button>)}</nav>:labels[view]?<div className="flex flex-col gap-[var(--vp-space-stack-sm)]">{view==="chat"&&<TextField label="Nhắn với cả nhà" value={fields.message??""} onChange={v=>field("message",v.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();action()}}}/>}<Button variant="primary" className="w-full" disabled={disabled} onClick={action}>{labels[view]}{view==="chat"&&<Send size={16}/>}</Button></div>:<Button variant="secondary" className="w-full" onClick={()=>go("home")}>Về không gian của tôi</Button>}
     </FixedBottom>
    </div>
   <details className="xl:hidden bg-background text-foreground rounded-14 p-[var(--vp-space-card-padding)] mt-[var(--vp-space-stack-lg)]"><summary className="typo-title-s cursor-pointer min-h-[44px]">Công cụ review concept</summary><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Dữ liệu minh họa · không giao dịch thật. OTP thử: 123456.</p><div className="flex flex-wrap gap-[var(--vp-space-inline-md)] mt-[var(--vp-space-stack-md)]">{scenarios.map(s=><Button variant="secondary" size="32" className="min-h-[44px]" key={s.id} onClick={()=>setScenario(s.id)}>{s.label}</Button>)}<Button variant="secondary" size="32" className="min-h-[44px]" onClick={fixture}>Điền dữ liệu thử</Button><Button variant="secondary" size="32" className="min-h-[44px]" onClick={reset}>Đặt lại dữ liệu</Button></div>{((view==="voucher"&&state.voucher==="ready")||(view==="booking-result"&&state.booking==="pending")||(view==="pay-result"&&state.payment==="pending"))&&<div className="mt-[var(--vp-space-stack-md)]"><p className="typo-body-xs text-foreground-secondary">Mô phỏng phản hồi đối tác:</p><Button variant="secondary" className="mt-[var(--vp-space-stack-sm)]" onClick={()=>callback("success")}>{view==="voucher"?"Điểm bán xác nhận sử dụng":"Đối tác xác nhận thành công"}</Button>{view!=="voucher"&&<Button variant="secondary" className="mt-[var(--vp-space-stack-sm)]" onClick={()=>callback("failure")}>Đối tác báo không hoàn tất</Button>}</div>}<p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-lg)]">{info.job}</p></details>
   </div>
   <aside className="hidden xl:block max-h-[870px] overflow-y-auto"><KickerReview>Hợp đồng Product</KickerReview><h2 className="typo-title-m mt-[var(--vp-space-stack-md)]">{titles[view]}</h2><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-md)]">{info.job}</p><div className="mt-[var(--vp-space-section-gap)]"><KickerReview>Dữ liệu & giới hạn</KickerReview><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">{info.data}</p></div><div className="mt-[var(--vp-space-stack-xl)]"><KickerReview>Ngoại lệ phải giữ</KickerReview><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">{info.edge}</p></div><div className="mt-[var(--vp-space-section-gap)]"><KickerReview>Thử trạng thái giao diện</KickerReview><div className="mt-[var(--vp-space-stack-sm)] flex flex-wrap gap-[var(--vp-space-inline-sm)]">{scenarios.map(s=><Button variant="secondary" size="32" key={s.id} className={cn("min-h-[40px]",scenario===s.id&&"ring-1 ring-ring")} onClick={()=>setScenario(s.id)}>{s.label}</Button>)}</div></div>
    {["phone","otp","booking","appointment","support","profile"].includes(view)&&<div className="mt-[var(--vp-space-section-gap)]"><Button variant="secondary" size="32" className="min-h-[44px]" onClick={fixture}>Điền dữ liệu thử</Button><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Số giả: 0901234567 · OTP fixture: 123456.</p></div>}
    {((view==="voucher"&&state.voucher==="ready")||(view==="booking-result"&&state.booking==="pending")||(view==="pay-result"&&state.payment==="pending"))&&<div className="mt-[var(--vp-space-section-gap)]"><KickerReview>Mô phỏng phản hồi đối tác</KickerReview><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Công cụ review, không nằm trong thao tác của khách.</p><Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-sm)] min-h-[44px]" onClick={()=>callback("success")}>{view==="voucher"?"Điểm bán xác nhận sử dụng":"Đối tác xác nhận thành công"}</Button>{view!=="voucher"&&<Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-sm)] min-h-[44px]" onClick={()=>callback("failure")}>Đối tác báo không hoàn tất</Button>}</div>}
    <div className="mt-[var(--vp-space-section-gap)]"><KickerReview>Nguồn lập luận</KickerReview><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-sm)]">{info.source}</p></div>
   </aside>
  </div>}
 </main>
}
function KickerReview({children}:{children:React.ReactNode}){return <p className="typo-caption-m-caps text-foreground-secondary">{children}</p>}
