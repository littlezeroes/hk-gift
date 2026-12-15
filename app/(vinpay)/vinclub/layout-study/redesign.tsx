"use client"

import { useRef, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { ArrowUpRight, Bell, Car, Check, ChevronLeft, ChevronRight, Coins, Crown, Gift, Heart, House, Hotel, Layers3, Plane, QrCode, Search, ShieldCheck, Sparkles, Ticket, Wallet, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"
import { PaymentTab as Tab } from "@vsp/design-system/components/composite/tab/tab"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Card, Row, Pill, StatusBar, Indicator } from "@vinpay-app/ui-templates/revolut/native/kit"
import { ThemeControl, usePatternTheme } from "@vinpay-app/revolut-patterns/theme"
import s from "./redesign.module.css"

type Screen = "home" | "membership" | "vouchers" | "gifts"
const screens: { key: Screen; name: string; subtitle: string; icon: typeof House }[] = [
  { key: "home", name: "Trang chủ", subtitle: "Tổng quan · Kích hoạt · Khám phá", icon: House },
  { key: "membership", name: "Hội viên", subtitle: "VPoint · Hạng · Đặc quyền", icon: Crown },
  { key: "vouchers", name: "Ưu đãi", subtitle: "Khám phá · Theo thương hiệu · Đổi điểm", icon: Ticket },
  { key: "gifts", name: "Quà của tôi", subtitle: "Đã nhận · Hạn dùng · Sử dụng", icon: Gift },
]
const walletURL = "/driver-home?brand=new-brand-1&bar=0"
const offers = [
  { id: "stay", brand: "Vinpearl", title: "Một kỳ nghỉ thật khác.", benefit: "Giảm 20% giá phòng", category: "Du lịch", points: 1500, icon: Hotel, art: "blue" },
  { id: "ride", brand: "Xanh SM", title: "Đi xanh. Đi xa hơn.", benefit: "Giảm 30.000đ mỗi chuyến", category: "Di chuyển", points: 300, icon: Car, art: "green" },
  { id: "shop", brand: "Vincom", title: "Thêm điều bạn thích.", benefit: "Ưu đãi mua sắm đến 15%", category: "Mua sắm", points: 500, icon: Gift, art: "purple" },
  { id: "care", brand: "Vinmec", title: "Dành thời gian cho bạn.", benefit: "Đặc quyền chăm sóc sức khỏe", category: "Sức khỏe", points: 1000, icon: Heart, art: "rose" },
] as const
type Offer = typeof offers[number]
const ia = {
  home: ["Member & Wallet info", "Action to Activate key moments", "Promo Banner", "Quyền lợi dùng được", "Campaign chọn lọc", "News and Deals"],
  membership: ["VPoint and Tier info", "VPoint Action", "Membership Promo Banner", "Membership Privileges Info"],
  vouchers: ["Tìm kiếm và danh mục", "Ưu đãi theo thương hiệu", "Recommendation", "Campaign Voucher Section 1 / N", "All Vouchers"],
  gifts: ["Quà đã nhận", "Sắp hết hạn", "Điều kiện và mã sử dụng", "Đã dùng / Hết hạn"],
}

function Wordmark() { return <img className={s.wordmark} src="/vinclub/pattern-lab/logo.svg" alt="VinClub" width={73} height={44} /> }
function Art({ kind, icon: Icon, large = false }: { kind: string; icon: typeof Gift; large?: boolean }) { return <span className={`${s.art} ${large ? s.artLarge : ""}`} data-art={kind} aria-hidden="true"><span className={s.orbit} /><span className={s.orbitInner} /><span className={s.artDisc}><Icon size={large ? 52 : 35} strokeWidth={1.15} /></span></span> }
function Group({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <div className={`${s.group} ${className}`}><Card>{children}</Card></div> }
function RoundAction({ icon: Icon, label, onClick }: { icon: typeof Gift; label: string; onClick: () => void }) { return <div className={s.action}><Button variant="secondary" className={s.actionButton} onClick={onClick} aria-label={label}><Icon size={23} strokeWidth={1.8} /></Button><span>{label}</span></div> }

function Product({ initialScreen }: { initialScreen: Screen }) {
  const { theme } = usePatternTheme()
  const [screen, setScreen] = useState<Screen>(initialScreen)
  const [tier, setTier] = useState("Gold")
  const [category, setCategory] = useState("Tất cả")
  const [search, setSearch] = useState("")
  const [saved, setSaved] = useState<string[]>([])
  const [detail, setDetail] = useState<Offer | null>(null)
  const [sheet, setSheet] = useState<"code" | "history" | "notifications" | "saved" | "vouchers" | null>(null)
  const [activated, setActivated] = useState(false)
  const [redeemed, setRedeemed] = useState<string[]>(["ride"])
  const [giftFilter, setGiftFilter] = useState("Có thể dùng")
  const [used, setUsed] = useState<string[]>([])
  const [activeGift, setActiveGift] = useState<Offer | null>(null)
  const body = useRef<HTMLElement>(null)
  const go = (next: Screen) => { setScreen(next); body.current?.scrollTo({ top: 0 }) }
  const wallet = () => window.location.assign(walletURL)
  const filtered = offers.filter(o => (category === "Tất cả" || o.category === category) && `${o.brand} ${o.title} ${o.benefit}`.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi")))
  const toggleSave = (id: string) => setSaved(prev => prev.includes(id) ? prev.filter(v => v !== id) : [...prev, id])
  const offerTile = (offer: Offer) => <article key={offer.id} className={s.offer} data-offer={offer.id}>
    <button className={s.offerMain} onClick={() => setDetail(offer)} aria-label={`Xem ${offer.brand}`}><div className={s.offerVisual} data-art={offer.art}><span className={s.brandName}>{offer.brand}</span><Art kind={offer.art} icon={offer.icon} /><span className={s.discount}>{offer.benefit}</span></div><div className={s.offerInfo}><h3>{offer.title}</h3><p><Coins size={13} />{offer.points.toLocaleString("vi-VN")} VPoint</p></div></button>
    <Button variant="secondary" size="32" className={s.save} onClick={() => toggleSave(offer.id)} aria-label={`${saved.includes(offer.id) ? "Bỏ lưu" : "Lưu"} ${offer.brand}`} aria-pressed={saved.includes(offer.id)}><Heart size={15} fill={saved.includes(offer.id) ? "currentColor" : "none"} /></Button>
  </article>
  const section = (title: string, children: React.ReactNode, block: string, more?: () => void) => <Section variant="page" paddingBottom={false} className={s.section} data-ia={block}><div className={s.sectionHeading}><h2>{title}</h2>{more && <Button variant="secondary" size="32" className={s.textButton} onClick={more}>Tất cả<ChevronRight size={14} /></Button>}</div>{children}</Section>
  return <div className={`rev-frame ${s.phone}`} data-rev="" data-study-phone data-screen={screen}>
    <div className={s.top} data-home={screen === "home"}><StatusBar /><div className={s.nav}>
      {screen === "home" ? <><Button variant="secondary" className={s.avatar} aria-label="Thẻ hội viên Thanh Lịch" onClick={() => setSheet("code")}>TL</Button><span className={s.navGreeting}>Chào, Thanh Lịch</span></> : <><Button variant="secondary" className={s.iconButton} aria-label="Về trang chủ" onClick={() => go("home")}><ChevronLeft size={22} /></Button><span className={s.navTitle}>{screen === "membership" ? "Hội viên" : screen === "gifts" ? "Quà của tôi" : "Ưu đãi"}</span></>}
      <Button variant="secondary" className={s.iconButton} aria-label={screen === "home" ? "Thông báo" : "Quà của tôi"} onClick={() => screen === "home" ? setSheet("notifications") : go("gifts")}>{screen === "home" ? <Bell size={21} /> : <Ticket size={21} />}</Button>
    </div></div>
    <main className={s.body} ref={body} aria-label={screens.find(v => v.key === screen)?.name} key={screen}>
      {screen === "home" && <>
        <section className={s.homeHero} data-ia="Member & Wallet info"><p className={s.overline}>VPOINT KHẢ DỤNG</p><h1 className={s.pointHero}>12.500<span>điểm</span></h1><Pill sm onClick={() => go("membership")}><Crown size={14} />Gold<ChevronRight size={14} /></Pill><div className={s.actions}><RoundAction icon={QrCode} label="Tích điểm" onClick={() => setSheet("code")} /><RoundAction icon={Gift} label="Quà của tôi" onClick={() => go("gifts")} /><RoundAction icon={Crown} label="Đặc quyền" onClick={() => go("membership")} /><RoundAction icon={Wallet} label="Mở ví" onClick={wallet} /></div></section>
        <Section variant="page" paddingTop={false} paddingBottom={false} className={s.section}><Group><button className={s.rowLink} onClick={wallet} aria-label="Mở ví VinPay"><Row icon={<Wallet size={23} />} title="Ví VinPay" sub="Sẵn sàng thanh toán" value="2.450.000đ" chevron /></button></Group></Section>
        <Section variant="page" paddingBottom={false} className={s.section} data-ia="Action to Activate key moments"><Group className={s.activation}><div className={s.activationHead}><span className={s.listIcon}><ShieldCheck size={23} /></span><span className={s.microTag}>{activated ? "SẴN SÀNG" : "BƯỚC ĐẦU TIÊN"}</span></div><h2>{activated ? "Quyền lợi đang chờ bạn." : "Đừng bỏ lỡ đặc quyền đầu tiên."}</h2><p>{activated ? "Khám phá những ưu đãi dành riêng cho hội viên." : "Hoàn tất hồ sơ, mở thêm trải nghiệm từ hệ sinh thái Vin."}</p><Pill variant="primary" onClick={() => activated ? go("vouchers") : setActivated(true)}>{activated ? "Khám phá ưu đãi" : "Hoàn tất ngay"}<ChevronRight size={16} /></Pill></Group></Section>
        {section("Quà sẵn sàng dùng", <Group><button className={s.rowLink} onClick={() => go("gifts")}><Row icon={<Ticket size={23}/>} title="Giảm 30.000đ cùng Xanh SM" sub="Còn 2 ngày · Áp dụng cho chuyến từ 80.000đ" chevron/></button></Group>, "Quyền lợi dùng được", () => go("gifts"))}
        <Section variant="page" paddingBottom={false} className={s.section} data-ia="Promo Banner"><button className={s.heroCampaign} onClick={() => go("vouchers")} aria-label="Khám phá mùa đặc quyền"><div><span className={s.microTag}>ĐIỂM NHỎ. TRẢI NGHIỆM LỚN.</span><h2>Có điểm.<br />Có thêm niềm vui.</h2><span className={s.campaignLink}>Khám phá ngay<ArrowUpRight size={15} /></span></div><Art large kind="purple" icon={Gift} /></button></Section>
        {section("Dành riêng cho bạn", <div className={s.offerGrid}>{offers.slice(0,2).map(offerTile)}</div>, "Product Promo #1 / #2", () => go("vouchers"))}

        {section("Chuyện mới trong VinClub", <button className={s.editorial} onClick={() => setDetail(offers[0])}><span className={s.editorialMark}><Plane size={36} strokeWidth={1.1} /></span><div><span className={s.overline}>THE ART OF BELONGING</span><h3>Đi đâu cũng có<br />đặc quyền của bạn.</h3><span>Khám phá câu chuyện<ArrowUpRight size={14} /></span></div></button>, "News and Deals")}
      </>}
      {screen === "membership" && <>
        <Section variant="page" paddingTop={false} paddingBottom={false} className={s.section} data-ia="VPoint and Tier info"><div className={s.memberIntro}><p className={s.overline}>VINCLUB MEMBERSHIP</p><h1>Đặc quyền<br />mang tên bạn.</h1></div><button className={s.memberCard} aria-label="Mở thẻ hội viên Gold" onClick={() => setSheet("code")}><div className={s.cardTop}><Wordmark /><span>GOLD</span></div><span className={s.cardSymbol}><Crown size={68} strokeWidth={.7} /></span><div className={s.cardBottom}><span>THANH LỊCH<small>Hội viên từ 2024</small></span><QrCode size={27} strokeWidth={1.2} /></div></button><div className={s.pointSummary}><div><p>VPoint khả dụng</p><strong>12.500</strong></div><Button variant="secondary" size="32" onClick={() => setSheet("history")}>Lịch sử<ChevronRight size={14} /></Button></div></Section>
        <Section variant="page" paddingBottom={false} className={s.section} data-ia="VPoint Action"><div className={s.twoActions}><Pill variant="primary" onClick={() => go("vouchers")}><Gift size={18} />Đổi quà</Pill><Pill onClick={() => setSheet("code")}><QrCode size={18} />Tích điểm</Pill></div></Section>
        {section("Hành trình tới Platinum", <Group className={s.progressCard}><div className={s.progressTitle}><span>32.500 <small>/ 50.000 điểm xét hạng</small></span><Sparkles size={20} /></div><div className={s.progress} role="progressbar" aria-label="Tiến độ lên hạng Platinum" aria-valuemin={0} aria-valuemax={50000} aria-valuenow={32500}><span /></div><p>Thêm 17.500 điểm để mở một thế giới đặc quyền mới.</p></Group>, "Membership Promo Banner")}
        {section("Hạng của bạn. Quyền lợi của bạn.", <><Tab tabs={["Silver","Gold","Platinum"].map(v => ({ label:v, value:v }))} activeTab={tier} onTabChange={setTier} variant="secondary" className={s.tierTabs} /><Group>{[{icon: Hotel,title:"Nghỉ dưỡng theo cách của bạn",sub:`Ưu đãi đến ${tier === "Platinum" ? "30" : tier === "Gold" ? "20" : "10"}% tại Vinpearl`},{icon: Heart,title:"Chăm sóc điều quan trọng",sub:"Ưu tiên và ưu đãi sức khỏe tại Vinmec"},{icon: Gift,title:"Thêm niềm vui mua sắm",sub:"Ưu đãi riêng tại hệ thống Vincom"},{icon: Car,title:"Mỗi hành trình, thêm giá trị",sub:"Tích điểm trên hành trình cùng Xanh SM"}].map(v => <button className={s.rowLink} key={v.title} onClick={() => setDetail(v.icon === Hotel ? offers[0] : v.icon === Heart ? offers[3] : v.icon === Gift ? offers[2] : offers[1])}><Row icon={<v.icon size={22}/>} title={v.title} sub={v.sub} chevron /></button>)}</Group></>, "Membership Privileges Info")}
      </>}
      {screen === "vouchers" && <>
        <Section variant="page" paddingTop={false} paddingBottom={false} className={s.section}><div className={s.catalogIntro}><h1>Điểm của bạn.<br />Niềm vui của bạn.</h1><Pill sm onClick={() => go("membership")}><Coins size={15} />12.500 VPoint</Pill></div><label className={s.search}><Search size={19}/><input type="search" aria-label="Tìm ưu đãi" placeholder="Tìm điều bạn thích" value={search} onChange={e => setSearch(e.target.value)} /></label></Section>
        {!search && <>
          <Section variant="page" paddingBottom={false} className={s.section} data-ia="Ưu đãi theo thương hiệu"><button className={s.voucherHero} onClick={() => setDetail(offers[0])}><div><span className={s.microTag}>VINCLUB DAYS</span><h2>Đổi điểm.<br />Đổi trải nghiệm.</h2><p>Đặc quyền chỉ từ 300 VPoint</p><span className={s.campaignLink}>Khám phá<ArrowUpRight size={15}/></span></div><span className={s.floatingTicket} aria-hidden="true"><Gift size={34}/><span>MORE<br/>FOR YOU.</span><i/></span></button></Section>
          {section("Gợi ý cho riêng bạn", <div className={s.horizontal}>{offers.slice(0,3).map(offerTile)}</div>, "Recommendation", () => { setCategory("Tất cả"); body.current?.querySelector("[data-catalog]")?.scrollIntoView({ behavior:"smooth",block:"start" }) })}
          {section("Một chuyến đi đáng nhớ", <button className={s.travel} onClick={() => setDetail(offers[0])}><span className={s.overline}>VINPEARL EXPERIENCES</span><h3>Thoát khỏi thường ngày.</h3><p>Đến gần hơn với kỳ nghỉ tiếp theo.</p><Art kind="blue" icon={Plane} large/><span className={s.travelCta}>Tận hưởng đặc quyền<ChevronRight size={16}/></span></button>, "Campaign Voucher Section 1 / N")}
        </>}
        <Section variant="page" paddingBottom={false} className={s.section} data-ia="All Vouchers" data-catalog><div className={s.sectionHeading}><h2>{search ? "Kết quả tìm kiếm" : "Khám phá ưu đãi"}</h2><Button variant="secondary" size="32" className={s.textButton} aria-label="Ưu đãi đã lưu" onClick={() => setSheet("saved")}><Heart size={15}/>{saved.length || "Đã lưu"}</Button></div><div className={s.filter}><Tab variant="secondary" size="32" tabs={["Tất cả","Du lịch","Di chuyển","Mua sắm","Sức khỏe"].map(v=>({label:v,value:v}))} activeTab={category} onTabChange={setCategory}/></div><div className={s.offerGrid}>{filtered.map(offerTile)}</div>{!filtered.length && <Group className={s.empty}><Search size={28}/><h3>Chưa tìm thấy điều bạn muốn?</h3><p>Thử từ khóa hoặc danh mục khác.</p><Pill sm onClick={() => {setSearch("");setCategory("Tất cả")}}>Xóa bộ lọc</Pill></Group>}</Section>
      </>}
      {screen === "gifts" && <>
        <Section variant="page" paddingTop={false} paddingBottom={false} className={s.section} data-ia="Quà đã nhận"><div className={s.catalogIntro}><p className={s.overline}>ĐÃ THUỘC VỀ BẠN</p><h1>Quà của tôi.</h1><p className={s.giftIntro}>Nhận rồi. Dùng thôi.</p></div><Tab variant="secondary" tabs={["Có thể dùng","Đã dùng","Hết hạn"].map(v=>({label:v,value:v}))} activeTab={giftFilter} onTabChange={setGiftFilter}/></Section>
        <Section variant="page" paddingBottom={false} className={s.section} data-ia="Sắp hết hạn"><div className={s.giftList}>{offers.filter(o=>redeemed.includes(o.id)&&(giftFilter==="Có thể dùng"?!used.includes(o.id):giftFilter==="Đã dùng"?used.includes(o.id):false)).map(o=><Group key={o.id} className={s.ownedGift}><div className={s.giftTop}><span className={s.listIcon}><o.icon size={25}/></span><div><p className={s.overline}>{o.brand}</p><h2>{o.benefit}</h2></div></div><p>{o.id==="ride"?"Còn 2 ngày · Hết hạn 02/11/2026":"Còn 30 ngày kể từ khi nhận"}</p><p>{o.id==="ride"?"Chuyến từ 80.000đ. Mỗi chuyến áp dụng một mã.":"Xem điều kiện trước khi sử dụng."}</p><Pill onClick={()=>setActiveGift(o)}>{used.includes(o.id)?"Xem quà đã dùng":"Dùng ngay"}<ChevronRight size={16}/></Pill></Group>)}</div>{!offers.some(o=>redeemed.includes(o.id)&&(giftFilter==="Có thể dùng"?!used.includes(o.id):giftFilter==="Đã dùng"?used.includes(o.id):false))&&<Group className={s.empty}><Gift size={32}/><h3>{giftFilter==="Có thể dùng"?"Quà mới đang chờ bạn.":giftFilter==="Đã dùng"?"Chưa có quà đã dùng.":"Chưa có quà hết hạn."}</h3><p>{giftFilter==="Có thể dùng"?"Khám phá ưu đãi và đổi VPoint để nhận thêm quà.":"Các quà có trạng thái này sẽ xuất hiện tại đây."}</p><Pill onClick={()=>go("vouchers")}>Khám phá ưu đãi</Pill></Group>}</Section>
      </>}
      <div className={s.endSpace}/>
    </main>
    <FixedBottom className={s.bottom}><nav aria-label="Điều hướng VinClub" className={s.bottomNav}>{[{key:"home",name:"Trang chủ",icon:House},{key:"wallet",name:"Ví",icon:Wallet},{key:"membership",name:"Hội viên",icon:Crown},{key:"vouchers",name:"Ưu đãi",icon:Ticket},{key:"gifts",name:"Quà của tôi",icon:Gift}].map(v=><button key={v.key} className={s.navItem} aria-current={screen===v.key?"page":undefined} onClick={()=>v.key==="wallet"?wallet():go(v.key as Screen)}><v.icon size={23} strokeWidth={screen===v.key?2:1.6}/><span>{v.name}</span></button>)}</nav><Indicator/></FixedBottom>
    <BottomSheet open={!!detail} title={detail?.brand} onClose={()=>setDetail(null)} onBack={()=>setDetail(null)} closeIcon="x"><div className={s.sheet}>{detail && <><div className={s.detailArt} data-art={detail.art}><Art kind={detail.art} icon={detail.icon} large/></div><p className={s.overline}>{detail.brand}</p><h2>{detail.title}</h2><p>{detail.benefit}</p><div className={s.sheetPoints}><Coins size={18}/>{detail.points.toLocaleString("vi-VN")} VPoint</div><p className={s.demoNote}>Bản xem trải nghiệm. Thao tác này không trừ điểm thật.</p><Pill onClick={()=>{if(redeemed.includes(detail.id)){setDetail(null);setGiftFilter("Có thể dùng");go("gifts")}else setRedeemed(prev=>[...prev,detail.id])}}>{redeemed.includes(detail.id)?<><Check size={18}/>Xem trong Quà của tôi</>:"Xem trước đổi ưu đãi"}</Pill></>}</div></BottomSheet>
    <BottomSheet open={!!activeGift} title={activeGift?.brand} onClose={()=>setActiveGift(null)} onBack={()=>setActiveGift(null)} closeIcon="x"><div className={s.sheet}>{activeGift&&<><Ticket size={36}/><h2>{activeGift.benefit}</h2><p>{activeGift.id==="ride"?"Áp dụng chuyến từ 80.000đ. Hạn dùng 02/11/2026.":"Áp dụng trong 30 ngày kể từ khi nhận. Không cộng dồn với ưu đãi khác."}</p><div className={s.giftCode}>VIN-DEMO-{activeGift.id.toUpperCase()}</div><p className={s.demoNote}>Mã minh họa trong prototype, không dùng để giao dịch.</p><Pill onClick={()=>{setUsed(prev=>prev.includes(activeGift.id)?prev:[...prev,activeGift.id]);setGiftFilter("Đã dùng");setActiveGift(null)}}>{used.includes(activeGift.id)?"Đóng":"Mô phỏng sử dụng quà"}</Pill></>}</div></BottomSheet>
    <BottomSheet open={!!sheet} title={sheet==="code"?"Thẻ hội viên":sheet==="saved"?"Ưu đãi đã lưu":sheet==="vouchers"?"Voucher của tôi":sheet==="history"?"Lịch sử VPoint":"Thông báo"} onClose={()=>setSheet(null)} onBack={()=>setSheet(null)} closeIcon="x"><div className={s.sheet}>{sheet==="code"?<><Crown size={36}/><h2>Thanh Lịch</h2><p>Hội viên Gold · 12.500 VPoint</p><div className={s.codePlaceholder}><QrCode size={124} strokeWidth={1}/></div><p className={s.demoNote}>Mã hiển thị trong bản xem thử, không dùng để giao dịch.</p></>:sheet==="saved"?<>{saved.length?offers.filter(o=>saved.includes(o.id)).map(o=><button className={s.rowLink} onClick={()=>{setSheet(null);setDetail(o)}} key={o.id}><Row title={o.brand} sub={o.benefit} chevron/></button>):<><Heart size={32}/><h2>Lưu điều bạn thích.</h2><p>Chạm vào biểu tượng tim trên ưu đãi để xem lại tại đây.</p></>}</>:sheet==="vouchers"?<>{redeemed.length?offers.filter(o=>redeemed.includes(o.id)).map(o=><Row key={o.id} icon={<Ticket size={23}/>} title={o.brand} sub={o.benefit}/>):<><Ticket size={32}/><h2>Trải nghiệm đang chờ bạn.</h2><p>Những ưu đãi bạn đổi sẽ được lưu tại đây.</p><Pill onClick={()=>{setSheet(null);go("vouchers")}}>Khám phá ưu đãi</Pill></>}</>:sheet==="history"?<><Row title="Tích điểm từ Vinpearl" sub="28/10/2026" value="+1.500"/><Row title="Đổi ưu đãi Xanh SM" sub="26/10/2026" value="−300"/></>:<><Sparkles size={32}/><h2>Đặc quyền đã sẵn sàng.</h2><p>Khám phá những trải nghiệm được chọn riêng cho bạn hôm nay.</p><Pill onClick={()=>{setSheet(null);go("vouchers")}}>Khám phá ưu đãi</Pill></>}</div></BottomSheet>
  </div>
}

export default function Redesign() {
  const {theme} = usePatternTheme()
  const q=useSearchParams()
  const router=useRouter()
  const requested=q.get("screen")
  const selected=screens.find(v=>v.key===requested)?.key
  const setView=(screen?:Screen)=>router.replace(`/vinclub/layout-study?mode=${theme}${screen?`&screen=${screen}`:""}`,{scroll:false})
  const shown=selected?screens.filter(v=>v.key===selected):screens
  return <div className={`uit-token-scope rev-theme ${s.workspace}`} data-mode={theme} data-layout-study data-style-source="revolut-native-v2">
    <header className={s.boardHeader}><div className={s.boardBrand}><span className={s.monogram}>V</span><div><h1>VinClub, rethought.</h1><p>Revolut foundation · IA đối chiếu MoMo · Concept 03</p></div></div><div className={s.boardTools}><a href="/ui-templates/revolut" target="_blank">Revolut source<ArrowUpRight size={14}/></a><ThemeControl/></div></header>
    <div className={s.boardNav}><nav aria-label="Chọn màn để review"><Button variant="secondary" size="32" aria-pressed={!selected} onClick={()=>setView()}><Layers3 size={15}/>Toàn bộ</Button>{screens.map(v=><Button key={v.key} variant="secondary" size="32" aria-pressed={selected===v.key} onClick={()=>setView(v.key)}>{v.name}</Button>)}</nav><a href="https://www.figma.com/design/MbO97x7PjwPFZQWRDDF8vG/VinClub-Key-Flows?node-id=127-15611" target="_blank" rel="noreferrer">Xem IA<ArrowUpRight size={14}/></a></div>
    <div className={s.gallery} data-single={!!selected}>{shown.map((v,i)=><article className={s.preview} key={`${selected??"all"}:${v.key}`}><div className={s.previewHeading}><span>0{screens.findIndex(x=>x.key===v.key)+1} / {v.name}</span><small>{v.subtitle}</small></div><Product initialScreen={v.key}/><details className={s.coverage}><summary>Khối nội dung theo IA <span>{ia[v.key].length}</span></summary><ol>{ia[v.key].map(item=><li key={item}><Check size={13}/>{item}</li>)}</ol></details></article>)}</div>
    <footer className={s.boardFooter}><span>UI mới từ đầu. Chỉ giữ logo và cấu trúc nghiệp vụ.</span><span>Card · Row · Pill · StatusBar từ Revolut source. Wallet dùng màn hiện có.</span></footer>
  </div>
}
