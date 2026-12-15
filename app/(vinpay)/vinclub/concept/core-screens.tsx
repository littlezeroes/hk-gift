"use client"

import { OtpPhone } from "@vsp/design-system/components/base/otp-phone/otp-phone"
import { ChevronRight, Clock3, Compass, Flower2, Gift, Headphones, Heart, Home, Leaf, QrCode, Search, ShieldCheck, Ticket, Users, Wallet } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { Chip } from "@vinpay/components/ui/chip"
import { PaymentToggle as Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { TextField } from "@vinpay/components/ui/text-field"
import { SearchBar } from "@vinpay/components/ui/search-bar"
import { PaymentPinInput as PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { cn } from "@vinpay/lib/utils"
import { S, Heading, Kicker, Panel, Rows, PlanCard, ProductCard, Note, type ScreenContext } from "./kit"
import { LacquerScene } from "./scene"
import { currency, number } from "./model"
import styles from "./concept.module.css"

export function CoreScreens(c:ScreenContext) {
 const {view,state,go,fields,field,selected,select}=c
 const normalize=(v:string)=>v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").trim()
 const query=normalize(fields.query??"")
 const match=(words:string)=>!query||query.split(/\s+/).every(word=>normalize(words).includes(word))
 const all=!selected||selected==="Tất cả"
 const showStay=(all||selected==="Trải nghiệm")&&match("kỳ nghỉ cho cả nhà biển Nha Trang Vinpearl trải nghiệm nghỉ dưỡng gia đình")
 const showBenefit=(all||selected==="Quyền lợi")&&match("quyền lợi bữa tối ẩm thực ăn uống VPoint voucher")
 const showCommunity=(all||selected==="Cộng đồng")&&match("cộng đồng cùng nhau cả nhà gia đình kế hoạch cư dân")
 const showWorld=(all||selected==="Trải nghiệm")&&match("nhà ở mới xe điện Vinhomes VinFast không gian trải nghiệm 3D")
 switch(view){
 case "home":return <>
  <S><div className="flex items-center justify-between"><Kicker>Xin chào, {state.memberName}</Kicker><span className="typo-body-xs text-foreground-secondary">Thứ Ba, 20.10</span></div><Heading large>Mỗi kết nối,<br/>một giá trị mới.</Heading><p className="typo-body-s text-foreground-secondary max-w-[280px]">Những điều bạn yêu, những người bạn thương. Gần nhau hơn cùng VinClub.</p></S>
  <S><div className="relative rounded-28 bg-secondary overflow-hidden"><div className="h-[235px]"><LacquerScene member={`${state.memberName.toUpperCase()} NGUYỄN`}/></div><div className="flex items-center justify-between px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-lg)]"><div><Kicker>Giá trị đang có</Kicker><p className={cn(styles.display,"mt-[var(--vp-space-stack-xs)] text-[30px]")}>{number(state.points)} <span className="typo-body-xs">VPoint</span></p></div><Button variant="secondary" size="32" className="min-h-[44px]" onClick={()=>go("benefits")}>Quyền lợi của tôi<ChevronRight size={14}/></Button></div></div><div className="grid grid-cols-3 gap-[var(--vp-space-inline-md)]">{[{label:"Thanh toán",to:"payment" as const,Icon:QrCode},{label:"Điểm của tôi",to:"points" as const,Icon:Leaf},{label:"VinCare",to:"care" as const,Icon:Flower2}].map(({label,to,Icon})=><Button key={to} variant="secondary" onClick={()=>go(to)} className="min-h-[64px] px-[var(--vp-space-inline-md)] [&>span:last-child]:flex-col [&>span:last-child]:gap-[var(--vp-space-stack-sm)]"><Icon size={20} strokeWidth={1.5}/><span className="typo-body-xs">{label}</span></Button>)}</div></S>
  <S title="Một chút riêng cho hôm nay" action="Xem quà" onAction={()=>go("gift")}><Panel><div className="flex items-center gap-[var(--vp-space-inline-lg)]"><Gift className={styles.gold} size={36}/><div><h3 className="typo-title-s">Một món quà, gửi riêng bạn.</h3><p className="mt-[var(--vp-space-stack-xs)] typo-body-s text-foreground-secondary">VinCare đã chuẩn bị điều bất ngờ cho bạn.</p></div></div></Panel></S>
  <S title="Nhà mình đang lên kế hoạch"><PlanCard state={state} onOpen={()=>go("plan")}/></S>
  <S title="Đi đâu để gần nhau hơn?" action="Khám phá" onAction={()=>go("discover")}><ProductCard onOpen={()=>go("experience")}/></S>
  <S><Button variant="primary" onClick={()=>go("world")}>Mở một thế giới trải nghiệm<Compass size={18}/></Button></S>
 </>
 case "discover":return <>
  <S><Kicker>Một nhu cầu, nhiều điều phù hợp</Kicker><Heading>Bạn muốn dành<br/>hôm nay cho điều gì?</Heading><SearchBar placeholder="Một kỳ nghỉ, căn nhà, trải nghiệm…" value={fields.query??""} onChange={v=>field("query",v)} onKeyDown={e=>{if(e.key==="Enter")go("search")}}/><Button variant="secondary" size="32" className="self-start min-h-[44px]" onClick={()=>go("search")}><Search size={16}/>Tìm trong hệ sinh thái</Button></S>
  <S><div className="flex flex-wrap gap-[var(--vp-space-inline-md)]">{["Cho cả nhà","Một khoảng nghỉ","Sống khỏe","Nơi ở mới"].map(x=><Chip className="min-h-[44px]" key={x} selected={selected===x} onPress={()=>{select(x);go(x==="Nơi ở mới"?"world":"collection")}}>{x}</Chip>)}</div></S>
  <S title="Được chọn cho những ngày bên nhau" action="Xem tất cả" onAction={()=>go("collection")}><ProductCard onOpen={()=>go("experience")}/></S>
  <S title="Nhìn trước. Cảm nhận gần hơn."><Panel dark><Kicker><span className={styles.lightOnDark}>Không gian trải nghiệm</span></Kicker><h2 className={cn(styles.display,"text-[34px] mt-[var(--vp-space-stack-md)]")}>Một nơi để bắt đầu<br/>điều tiếp theo.</h2><p className={cn(styles.lightOnDark,"typo-body-s mt-[var(--vp-space-stack-md)]")}>Từ chốn an cư đến hành trình mới. Chọn một điểm chạm để tìm hiểu.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-lg)]" onClick={()=>go("world")}>Bước vào không gian<Compass size={16}/></Button></Panel></S>
  <S title="Điều đang được cộng đồng yêu thích"><Rows items={[{title:"Cuối tuần cùng cư dân Ocean Park",detail:"Một lời hẹn gần nhà · 24 người quan tâm",icon:<Users size={20}/>,to:()=>go("together")},{title:"Chăm sóc sức khỏe cho cả gia đình",detail:"Cùng VinCare tìm điều phù hợp",icon:<Heart size={20}/>,to:()=>go("care")}]}/></S>
 </>
 case "search":return <>
  <S><SearchBar aria-label="Tìm kiếm" value={fields.query??""} onChange={v=>field("query",v)} placeholder="Thử “kỳ nghỉ cho cả nhà”"/><div className="flex gap-[var(--vp-space-inline-md)] flex-wrap">{["Tất cả","Trải nghiệm","Quyền lợi","Cộng đồng"].map(x=><Chip key={x} className="min-h-[44px]" selected={(selected||"Tất cả")===x} onPress={()=>select(x)}>{x}</Chip>)}</div></S>
  <S title={fields.query?`Kết quả cho “${fields.query}”`:"Có thể bạn đang tìm"}>{showStay&&<ProductCard compact onOpen={()=>go("experience")}/>}<Rows items={[...(showBenefit?[{title:"Một bữa tối trọn vẹn",detail:"Quyền lợi ẩm thực · dùng VPoint",icon:<Ticket size={20}/>,to:()=>go("benefit")}]:[]),...(showCommunity?[{title:"Cả nhà cùng đi",detail:"Kế hoạch và những người cùng bạn",icon:<Users size={20}/>,to:()=>go("together")}]:[]),...(showWorld?[{title:"Một góc thế giới của bạn",detail:"Nhà ở, xe và những trải nghiệm mới",icon:<Compass size={20}/>,to:()=>go("world")}]:[])]}/>{!showStay&&!showBenefit&&!showCommunity&&!showWorld&&<Panel><h2 className="typo-title-m">Chưa tìm thấy điều phù hợp</h2><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Thử “kỳ nghỉ”, “nhà mới” hoặc “quyền lợi”, hoặc thay đổi bộ lọc để tìm điều phù hợp.</p></Panel>}<Note>Đổi từ khóa hoặc bộ lọc để tìm theo cách của bạn. Không cần bắt đầu bằng một tên thương hiệu.</Note></S>
 </>
 case "collection":return <>
  <S><Kicker>Tuyển chọn · cho cả nhà</Kicker><Heading>Đi xa một chút.<br/>Gần nhau nhiều hơn.</Heading><p className="typo-body-s text-foreground-secondary">Chọn một nơi cho những ngày không vội, cùng quyền lợi hội viên của bạn.</p><div className="flex flex-wrap gap-[var(--vp-space-inline-md)]">{["Bên biển","Gần thiên nhiên","Cuối tuần"].map(x=><Chip className="min-h-[44px]" key={x} selected={selected===x} onPress={()=>select(x)}>{x}</Chip>)}</div></S>
  <S><ProductCard onOpen={()=>go("experience")}/><Panel><Kicker>Đi cùng quyền lợi</Kicker><h3 className="mt-[var(--vp-space-stack-sm)] typo-title-m">Một bữa tối cho cả nhà</h3><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Điểm bạn đã tích lũy có thể mở ra một điều nhỏ cho kỳ nghỉ.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={()=>go("benefit")}>Xem quyền lợi</Button></Panel></S>
 </>
 case "value":return <>
  <S><Kicker>Những giá trị đang ở bên bạn</Kicker><Heading>Tích lũy từ hôm qua.<br/>Dùng cho hôm nay.</Heading></S>
  <S><Panel dark><div className="flex items-start justify-between"><div><Kicker><span className={styles.lightOnDark}>VPoint khả dụng</span></Kicker><p className={cn(styles.display,"text-[52px] mt-[var(--vp-space-stack-sm)]")}>{number(state.points)}</p></div><Leaf size={28} className={styles.gold}/></div><p className={cn(styles.lightOnDark,"mt-[var(--vp-space-stack-md)] typo-body-s")}>Điểm thưởng của bạn. Một giá trị riêng với tiền trong ví.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-lg)]" onClick={()=>go("points")}>Xem và sử dụng điểm<ChevronRight size={16}/></Button></Panel><div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]"><Panel><Wallet size={22}/><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-md)]">Ví VinPay</p><p className="mt-[var(--vp-space-stack-xs)] typo-title-m">{currency(state.money)}</p><Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-sm)] min-h-[44px] px-0" onClick={()=>go("payment")}>Thanh toán<ChevronRight size={14}/></Button></Panel><Panel><Ticket size={22}/><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-md)]">Voucher của tôi</p><p className="mt-[var(--vp-space-stack-xs)] typo-title-m">{state.voucher==="ready"?"1 đang dùng được":"Khám phá thêm"}</p><Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-sm)] min-h-[44px] px-0" onClick={()=>go(state.voucher==="none"?"benefits":"voucher")}>Mở quyền lợi<ChevronRight size={14}/></Button></Panel></div></S>
  <S title="Dành giá trị cho điều bạn muốn"><Rows items={[{title:"Quyền lợi hội viên",detail:"Những điều phù hợp đang dùng được",icon:<Gift size={20}/>,to:()=>go("benefits")},{title:"Thanh toán thuận tiện",detail:"Kiểm tra nguồn tiền và giá trị áp dụng",icon:<QrCode size={20}/>,to:()=>go("payment")},{title:"Theo dõi hoạt động",detail:"Điểm, đặt chỗ và các khoản thanh toán",icon:<Clock3 size={20}/>,to:()=>go("activity")}]}/></S>
 </>
 case "points":return <>
  <S><Kicker>VPoint · cùng bạn tích lũy</Kicker><p className={cn(styles.display,"text-[64px]")}>{number(state.points)}</p><p className="typo-body-s text-foreground-secondary">Điểm khả dụng để dùng theo quyền lợi phù hợp.</p><div className="flex gap-[var(--vp-space-inline-md)]"><Badge>Khả dụng</Badge><Badge>+320 đang được ghi nhận</Badge></div></S>
  <S title="Điểm có thể mở ra điều gì?"><Panel><Gift size={28}/><h3 className="typo-title-m mt-[var(--vp-space-stack-md)]">Một bữa tối trọn vẹn</h3><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Đổi 500 VPoint để nhận quyền lợi ẩm thực trong kỳ nghỉ.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-lg)]" onClick={()=>go("benefit")}>Khám phá quyền lợi</Button></Panel></S>
  <S title="Những giá trị đã ghi nhận"><Rows items={state.entries.filter(e=>e.type==="point").map(e=>({title:e.title,detail:e.detail,value:e.amount,icon:<Leaf size={20}/>}))}/></S>
  <S><Note>Điểm đang chờ, điểm khả dụng và chỉ tiêu xét hạng được theo dõi riêng. Quyền lợi nào có hạn sẽ hiển thị ngay trong chi tiết của quyền lợi đó.</Note><Button variant="secondary" onClick={()=>go("support")}>Điểm chưa được ghi nhận?</Button></S>
 </>
 case "member":return <>
  <S><div className="flex items-end justify-between"><div><Kicker>Một quan hệ, nhiều giá trị</Kicker><Heading>Thật vui khi<br/>có {state.memberName} ở đây.</Heading></div><Flower2 size={32} className={styles.gold}/></div></S>
  <S><div className="rounded-28 bg-secondary overflow-hidden"><div className="h-[250px]"><LacquerScene member={`${state.memberName.toUpperCase()} NGUYỄN`}/></div><div className="flex items-center justify-between px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-lg)]"><div><p className="typo-title-s">Gold · gắn bó từ 2024</p><p className="typo-body-xs text-foreground-secondary">Mỗi trải nghiệm đều được trân trọng.</p></div><Button variant="secondary" size="32" className="min-h-[44px]" onClick={()=>go("tier")}>Hạng của tôi</Button></div></div></S>
  <S title="Đi cùng bạn"><Rows items={[{title:"Quyền lợi dành cho tôi",detail:"Biết điều gì đang dùng được",icon:<Gift size={20}/>,to:()=>go("benefits")},{title:"VinCare",detail:"Chăm sóc và ghi nhận đúng lúc",icon:<Heart size={20}/>,to:()=>go("care")},{title:"Kết nối thương hiệu",detail:"Giữ trọn giá trị của các mối gắn bó",icon:<Home size={20}/>,to:()=>go("brands")},{title:"Hoạt động và đặt chỗ",icon:<Clock3 size={20}/>,to:()=>go("activity")},{title:"Thông tin và lựa chọn của tôi",icon:<ShieldCheck size={20}/>,to:()=>go("profile")}]}/></S>
 </>
 case "tier":return <>
  <S><Kicker>Hạng Gold</Kicker><Heading>Được ghi nhận.<br/>Theo cách của bạn.</Heading><div className="h-[230px] rounded-28 bg-secondary"><LacquerScene/></div></S>
  <S title="Những điều đang mở cho bạn"><Rows items={[{title:"Trải nghiệm phù hợp ở nhiều thương hiệu",detail:"Xem điều kiện cụ thể tại từng quyền lợi",icon:<Gift size={20}/>,to:()=>go("benefits")},{title:"VinCare đồng hành",detail:"Từ những dấu mốc đến lúc cần hỗ trợ",icon:<Heart size={20}/>,to:()=>go("care")} ]}/></S>
  <S title="Tiến trình được giải thích rõ"><Panel><Kicker>Dữ liệu từ các thương hiệu</Kicker><h3 className="typo-title-m mt-[var(--vp-space-stack-sm)]">Giữ trọn những gì đã tích lũy</h3><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-sm)]">Liên kết tài khoản để đối chiếu quan hệ hội viên và các giao dịch được phép ghi nhận.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={()=>go("brands")}>Xem thương hiệu đã kết nối</Button></Panel><Note>Điểm có thể dùng và điều kiện xét hạng là hai giá trị khác nhau. Điều kiện của từng kỳ được công bố trong chính sách áp dụng.</Note></S>
 </>
 case "brands":return <>
  <S><Kicker>Một hệ sinh thái, một mối gắn bó</Kicker><Heading>Những nơi bạn<br/>đã gọi là quen.</Heading><p className="typo-body-s text-foreground-secondary">Kết nối bằng tài khoản của chính bạn. Luôn biết thông tin nào được chia sẻ và có thể hủy liên kết.</p></S>
  <S title="Đang kết nối"><Rows items={state.linkedBrands.map(title=>({title,detail:"Quan hệ hội viên được kết nối",value:"Đã kết nối",icon:<Compass size={20}/>}))}/></S>
  <S title="Thêm một kết nối"><Rows items={["Vinhomes","VinFast"].filter(title=>!state.linkedBrands.includes(title)).map(title=>({title,detail:"Xác nhận tài khoản của bạn tại thương hiệu",icon:<Home size={20}/>,to:()=>{field("linkBrand",title);go("phone")}}))}/><Note>Liên kết cần xác nhận từ thương hiệu. Chọn một logo chưa có nghĩa là tài khoản đã được hợp nhất.</Note></S>
 </>
 case "activity":return <>
  <S><Kicker>Luôn biết điều gì đang diễn ra</Kicker><Heading>Những điều<br/>đang cùng bạn.</Heading></S>
  <S title="Đang cần bạn">{state.booking==="pending"&&<Panel><Badge variant="warning">Đang chờ</Badge><h3 className="mt-[var(--vp-space-stack-md)] typo-title-s">Kỳ nghỉ đang được xác nhận</h3><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={()=>go("booking-result")}>Theo dõi đặt chỗ</Button></Panel>}{state.payment==="pending"&&<Panel><Badge variant="warning">Đang xử lý</Badge><h3 className="mt-[var(--vp-space-stack-md)] typo-title-s">Thanh toán đang được xác nhận</h3><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={()=>go("pay-result")}>Kiểm tra giao dịch</Button></Panel>}{state.voucher==="ready"&&<Rows items={[{title:"Một voucher đang dùng được",detail:"Mở mã và hướng dẫn tại điểm bán",icon:<Ticket size={20}/>,to:()=>go("voucher")}]}/>}{state.booking!=="pending"&&state.payment!=="pending"&&state.voucher!=="ready"&&<p className="typo-body-s text-foreground-secondary">Bạn không có việc nào đang chờ. Mọi thứ vẫn được lưu ở đây.</p>}</S>
  <S title="Đã được ghi nhận"><div className="flex flex-col gap-[var(--vp-space-section-gap)]">{state.entries.map(e=><div className={styles.timelineItem} key={e.id}><p className="typo-body-xs text-foreground-secondary">{e.date}</p><h3 className="typo-title-s mt-[var(--vp-space-stack-xs)]">{e.title}</h3><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{e.detail}</p>{e.amount&&<p className="typo-title-xs mt-[var(--vp-space-stack-sm)]">{e.amount}</p>}</div>)}</div></S>
 </>
 case "profile":return <>
  <S><Heading>Những lựa chọn<br/>thuộc về bạn.</Heading><TextField label="Tên muốn được gọi" value={fields.memberName??state.memberName} onChange={v=>field("memberName",v.target.value)} maxLength={30}/></S>
  <S title="Nhận đúng những gì bạn quan tâm">{["Quyền lợi và quà dành riêng","Cập nhật kế hoạch của cả nhà","Nhắc hoạt động và đặt chỗ"].map((x,i)=><div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]" key={x}><span className="typo-body-m">{x}</span><Toggle aria-label={x} checked={fields[`toggle${i}`]?fields[`toggle${i}`]!=="off":state.preferences[i]} onChange={v=>field(`toggle${i}`,v?"on":"off")}/></div>)}</S>
  <S title="Bạn luôn nắm quyền"><Rows items={[{title:"Thương hiệu đang kết nối",icon:<Home size={20}/>,to:()=>go("brands")},{title:"Chăm sóc và hỗ trợ",icon:<Headphones size={20}/>,to:()=>go("support")},{title:"Đổi tài khoản",detail:"Bạn có thể quay lại bất cứ lúc nào",icon:<ShieldCheck size={20}/>,to:()=>go("welcome")} ]}/></S>
 </>
 case "welcome":return <>
  <S><Kicker>Chào mừng đến VinClub</Kicker><Heading large>Một kết nối.<br/>Nhiều điều<br/>xứng đáng.</Heading><div className="h-[270px]"><LacquerScene/></div><p className="typo-body-m text-foreground-secondary">Kết nối những nơi bạn yêu, những người bạn thương và các giá trị dành riêng cho bạn.</p></S>
  <S><Rows items={[{title:"Hiểu quyền lợi đang có",icon:<Gift size={20}/>},{title:"Cùng lên kế hoạch và trải nghiệm",icon:<Users size={20}/>},{title:"Được chăm sóc xuyên suốt",icon:<Heart size={20}/>} ]}/><Button variant="secondary" onClick={()=>go("discover")}>Khám phá trước</Button></S>
 </>
 case "phone":return <>
  <S><Kicker>{fields.linkBrand?`Kết nối ${fields.linkBrand}`:"Bắt đầu cùng VinClub"}</Kicker><Heading>Số điện thoại<br/>của bạn là gì?</Heading><p className="typo-body-m text-foreground-secondary">{fields.linkBrand?"Dùng số đã đăng ký ở thương hiệu để xác nhận đúng tài khoản của bạn.":"Dùng số của bạn để giữ liền mạch những giá trị và trải nghiệm."}</p><TextField label="Số điện thoại" type="tel" autoComplete="tel" inputMode="tel" value={fields.phone??""} onChange={v=>field("phone",v.target.value)} error={c.error||undefined}/><Note>Chỉ chia sẻ thông tin khi bạn đồng ý. Mã xác nhận được gửi đến số bạn cung cấp.</Note></S>
 </>
 case "otp":return <>
  <S><Kicker>Xác nhận số điện thoại</Kicker><Heading>Một bước nhỏ.<br/>Kết nối của bạn.</Heading><p className="typo-body-m text-foreground-secondary">Nhập mã 6 số gửi đến {fields.phone ? <OtpPhone>{fields.phone}</OtpPhone> : "số điện thoại của bạn"}.</p><PinInput length={6} value={fields.otp??""} onChange={v=>field("otp",v)} error={!!c.error} errorMessage={c.error||undefined}/><Button variant="secondary" onClick={()=>field("otp","")}>Gửi lại mã xác nhận</Button><Button variant="secondary" onClick={()=>go("phone")}>Sửa số điện thoại</Button></S>
 </>
 default:return null
 }
}
