"use client"

import { useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowUpRight, Bell, Car, Check, ChevronLeft, ChevronRight, Coins, Crown, Gift, Heart, House, Hotel, QrCode, Search, ShieldCheck, Sparkles, Ticket, Wallet, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { PaymentGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { PaymentTab as Tab } from "@vsp/design-system/components/composite/tab/tab"
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"
import { Card as RevolutCard, Row as RevolutRow, Pill as RevolutPill, StatusBar as RevolutStatusBar } from "@vinpay-app/ui-templates/revolut/native/kit"
import { ThemeControl, usePatternTheme } from "@vinpay-app/revolut-patterns/theme"
import s from "./study.module.css"

type Screen = "home" | "membership" | "vouchers"
const refs = {
  home: { title: "Trang chủ", app: "Everyday Rewards", file: "home.webp", url: "https://mobbin.com/screens/c0d07517-325a-4d5c-8663-575ade1f2f00", reason: "Thông tin hội viên ở đầu → kích hoạt quyền lợi → lối tắt → banner → nội dung khám phá.", mapping: ["Member & Wallet info", "Action to Activate key moments", "Promo Banner", "Product Promo #1 / #2", "PnL Services", "News and Deals"] },
  membership: { title: "VPoint & Hội viên", app: "Setel · Membership", file: "membership.webp", url: "https://mobbin.com/screens/6bc23aa5-0fde-4109-b439-e6e634ecf6af", reason: "Hero hội viên → thẻ hạng và tiến độ → thao tác điểm → quyền lợi theo hạng.", mapping: ["VPoint and Tier info", "VPoint Action", "Membership Promo Banner", "Membership Privileges Info"] },
  vouchers: { title: "Voucher", app: "Setel · Rewards", file: "vouchers.webp", url: "https://mobbin.com/screens/6c74906c-242f-4169-9b6b-50b3df22cf7a", reason: "Số điểm sẵn có → đề xuất → các nhóm chiến dịch → catalog ưu đãi theo danh mục.", mapping: ["PnL Deals", "Recommendation", "Campaign Voucher Section 1 / N", "All Vouchers"] },
}
const tiers = ["Silver", "Gold", "Platinum"]
const offers = [
  { id: "stay", brand: "Vinpearl", title: "Một kỳ nghỉ, nhiều đặc quyền", sub: "Giảm 20% giá phòng tại Vinpearl", points: 1500, category: "Du lịch", image: "/vinclub/lacquer-stay.png", logo: "/vinclub/dls/brand-vinpearl.png" },
  { id: "ride", brand: "Xanh SM", title: "Đi xanh, nhận thêm niềm vui", sub: "Giảm 30.000đ cho chuyến đi tiếp theo", points: 300, category: "Di chuyển", image: "/vinclub/dls/brand-xanh-sm.png", logo: "/vinclub/dls/brand-xanh-sm.png" },
  { id: "shop", brand: "Vincom", title: "Hẹn một ngày mua sắm", sub: "Ưu đãi đến 15% tại cửa hàng đối tác", points: 500, category: "Mua sắm", image: "/vinclub/dls/banner.png", logo: "/vinclub/dls/brand-vincom.png" },
  { id: "care", brand: "Vinmec", title: "Chăm sóc điều quý giá", sub: "Đặc quyền khám sức khỏe cho hội viên", points: 1000, category: "Sức khỏe", image: "/vinclub/dls/brand-vinmec.png", logo: "/vinclub/dls/brand-vinmec.png" },
]

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) { return <div className={`${s.panel} ${className}`}><RevolutCard pad>{children}</RevolutCard></div> }
function Headline({ title, onMore }: { title: string; onMore?: () => void }) { return <div className={s.heading}><h2 className="typo-title-s">{title}</h2>{onMore && <Button variant="secondary" size="32" className={s.textAction} onClick={onMore}>Xem tất cả <ChevronRight size={14} /></Button>}</div> }

export default function Study() {
  const { theme } = usePatternTheme()
  const q = useSearchParams()
  const router = useRouter()
  const requested = q.get("screen")
  const screen: Screen = requested === "membership" || requested === "vouchers" ? requested : "home"
  const ref = refs[screen]
  const [showReference, setShowReference] = useState(false)
  const [tier, setTier] = useState("Gold")
  const [category, setCategory] = useState("Tất cả")
  const [search, setSearch] = useState("")
  const [detail, setDetail] = useState<(typeof offers)[number] | null>(null)
  const [saved, setSaved] = useState<string[]>([])
  const [activated, setActivated] = useState(false)
  const [redeemed, setRedeemed] = useState<string[]>([])
  const [showCode, setShowCode] = useState(false)
  const content = useRef<HTMLElement>(null)
  const go = (next: Screen) => { router.replace(`/vinclub/layout-study?screen=${next}&mode=${theme}`, { scroll: false }); content.current?.scrollTo(0, 0) }
  const wallet = () => { window.location.assign("/driver-home?brand=new-brand-1&bar=0") }
  const selectedOffers = offers.filter(o => (category === "Tất cả" || o.category === category) && `${o.title} ${o.brand} ${o.sub}`.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi")))
  const action = (Icon: typeof Wallet, label: string, onClick: () => void) => <div className={s.shortcut} key={label}><Button variant="secondary" className={s.shortcutButton} aria-label={label} onClick={onClick}><Icon size={24} strokeWidth={1.6} /></Button><span className="typo-caption-m">{label}</span></div>
  const offerCard = (offer: (typeof offers)[number]) => <article className={s.offer} key={offer.id}>
    <button className={s.offerOpen} onClick={() => setDetail(offer)} aria-label={`Xem ${offer.sub}`}><img className={s.offerImage} src={offer.image} alt="" /><div className={s.offerCopy}><p className="typo-caption-m text-foreground-secondary">{offer.brand}</p><h3 className="typo-title-xs">{offer.sub}</h3><p className={s.offerPoints}><Coins size={14} /> {offer.points.toLocaleString("vi-VN")} VPoint</p></div></button>
    <Button variant="secondary" size="32" className={s.save} aria-label={saved.includes(offer.id) ? `Bỏ lưu ${offer.brand}` : `Lưu ${offer.brand}`} aria-pressed={saved.includes(offer.id)} onClick={() => setSaved(previous => previous.includes(offer.id) ? previous.filter(id => id !== offer.id) : [...previous, offer.id])}><Heart size={16} fill={saved.includes(offer.id) ? "currentColor" : "none"} /></Button>
  </article>

  return <div className={`uit-token-scope rev-theme ${s.workspace}`} data-mode={theme} data-layout-study data-style-source="revolut-native">
    <aside className={s.sidebar}>
      <a href="/vinclub/ia" className={s.back}><ChevronLeft size={16} /> Kiến trúc thông tin</a>
      <p className={s.eyebrow}>VINCLUB / REVOLUT</p><h1>Mọi đặc quyền.<br />Một nơi.</h1><p className={s.description}>IA VinClub với theme, card và thao tác của Revolut từ source hiện có. Wallet giữ bản đang có.</p><div className={s.themeControl}><ThemeControl /></div>
      <nav aria-label="Chọn màn để review" className={s.screenPicker}>{(Object.keys(refs) as Screen[]).map((key, i) => <Button key={key} variant="secondary" className={s.screenChoice} aria-pressed={screen === key} onClick={() => go(key)}><span className={s.number}>0{i + 1}</span><span>{refs[key].title}<small>{refs[key].app}</small></span><ChevronRight size={16} /></Button>)}</nav>
      <div className={s.sourceNote}><span className={s.eyebrow}>LAYOUT SOURCE</span><a href={ref.url} target="_blank" rel="noreferrer">{ref.app}<ArrowUpRight size={16} /></a><p>{ref.reason}</p><Button variant="secondary" size="32" onClick={() => setShowReference(!showReference)}>{showReference ? "Ẩn ảnh nguồn" : "So với ảnh nguồn"}</Button></div>
      <a className={s.iaLink} href="https://www.figma.com/design/MbO97x7PjwPFZQWRDDF8vG/VinClub-Key-Flows?node-id=127-15611" target="_blank" rel="noreferrer">Mở IA trong Figma <ArrowUpRight size={14} /></a>
    </aside>
    <div className={s.reviewArea}>
      <div className={s.reviewLabel}><span>VINCLUB / REVOLUT THEME</span><span>390 × 844 · {theme.toUpperCase()}</span></div>
      <div className={s.previews}>
        <div className={s.phone} data-study-phone data-rev="">
          <RevolutStatusBar />
          <Header showStatusBar={false} variant="vp-header" title={screen === "home" ? undefined : ref.title} leading={screen === "home" ? <img src="/vinclub/pattern-lab/logo.svg" alt="VinClub" width={76} height={46} /> : <Button variant="secondary" aria-label="Về trang chủ" className={s.iconButton} onClick={() => go("home")}><ChevronLeft size={22} /></Button>} trailing={<Button variant="secondary" className={s.iconButton} aria-label={screen === "vouchers" ? "Voucher đã đổi" : "Mã hội viên"} onClick={() => setShowCode(true)}>{screen === "vouchers" ? <Ticket size={22} /> : <QrCode size={22} />}</Button>} className={s.header} />
          <main ref={content} className={s.content} aria-label={ref.title} key={screen}>
            {screen === "home" && <>
              <Section variant="page" paddingTop={false} paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-lg)]" data-ia="Member & Wallet info">
                <div className={s.greeting}><div><p className="typo-body-s text-foreground-secondary">Chào buổi sáng, Thanh Lịch</p></div><Button variant="secondary" className={s.iconButton} aria-label="Xem thông báo" onClick={() => setShowCode(true)}><Bell size={21} /></Button></div>
                <div className={s.balanceLine}><p className="rev-meta">VPoint khả dụng</p><h2 className="rev-amt">12.500</h2><RevolutPill sm onClick={() => go("membership")}><Crown size={14} />Gold <ChevronRight size={14} /></RevolutPill></div>
                <div className={s.shortcuts}>{action(QrCode, "Thẻ hội viên", () => setShowCode(true))}{action(Coins, "VPoint", () => go("membership"))}{action(Ticket, "Voucher", () => go("vouchers"))}{action(Crown, "Đặc quyền", () => go("membership"))}</div>
                <Panel><button className={s.walletRow} onClick={wallet} aria-label="Mở ví VinPay"><RevolutRow icon={<Wallet size={22} />} title="Ví VinPay" value="2.450.000đ" chevron /></button></Panel>
              </Section>
              <Section variant="page" paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-lg)]" data-ia="Action to Activate key moments"><Panel><div className={s.mission}><span className={s.missionIcon}><ShieldCheck size={26} /></span><div><h3 className="typo-title-xs">{activated ? "Đã sẵn sàng nhận quyền lợi" : "Mở khóa đặc quyền của bạn"}</h3><p className="typo-body-xs text-foreground-secondary">{activated ? "Khám phá ưu đãi đầu tiên ngay hôm nay." : "Hoàn tất hồ sơ để nhận thêm ưu đãi."}</p></div></div><Button variant="primary" size="40" className="mt-[var(--vp-space-stack-md)] w-full" onClick={() => activated ? go("vouchers") : setActivated(true)}>{activated ? "Khám phá ưu đãi" : "Hoàn tất ngay"}<ChevronRight size={16} /></Button></Panel></Section>
              <Section variant="page" paddingBottom={false} data-ia="Promo Banner"><button className={s.campaign} onClick={() => go("vouchers")} aria-label="Khám phá mùa đặc quyền"><img src="/vinclub/dls/banner.png" alt="VinClub và Giovanni — đẳng cấp phong cách Ý, tinh hoa đặc quyền Việt" /></button></Section>
              <Section variant="page" title="Dành riêng cho bạn" paddingBottom={false} data-ia="Product Promo #1 / #2"><div className={s.offerGrid}>{offers.slice(0, 2).map(offerCard)}</div></Section>
              <Section variant="page" title="Khám phá hệ sinh thái" paddingBottom={false} data-ia="PnL Services"><div className={s.services}>{[[Car, "VinFast"], [Hotel, "Vinpearl"], [House, "Vinhomes"], [Heart, "Vinmec"]].map(([Icon, label]) => { const I = Icon as typeof Car; return action(I, label as string, () => { setCategory(label === "Vinpearl" ? "Du lịch" : label === "Vinmec" ? "Sức khỏe" : "Tất cả"); go("vouchers") }) })}</div></Section>
              <Section variant="page" title="Tin và ưu đãi" data-ia="News and Deals"><button className={s.news} onClick={() => setDetail(offers[0])}><img src="/vinclub/dls/news-feature.png" alt="" /><div><p className="typo-caption-m text-foreground-secondary">VINCLUB LIFESTYLE</p><h3 className="typo-title-s">Những trải nghiệm xứng tầm, dành riêng cho bạn</h3><p className="typo-body-s text-foreground-secondary">Khám phá thêm <ChevronRight size={15} /></p></div></button></Section>
            </>}
            {screen === "membership" && <>
              <div className={s.memberHero} data-ia="VPoint and Tier info"><span className={s.heroCrown}><Crown size={50} strokeWidth={1.1} /></span><p className="typo-caption-m">ĐẶC QUYỀN THUỘC VỀ BẠN</p><h2 className="typo-heading-m">Mỗi trải nghiệm.<br />Thêm giá trị.</h2></div>
              <Section variant="page" paddingTop={false} paddingBottom={false} className={s.overlap}><Panel><div className={s.tierInfo}><div><p className="typo-body-s text-foreground-secondary">Hạng hội viên hiện tại</p><h3 className="typo-title-l">Gold <Crown size={18} /></h3></div><span className={s.tierBadge}><Crown size={22} /></span></div><div className={s.progress} role="progressbar" aria-label="Tiến độ lên hạng Platinum" aria-valuenow={65} aria-valuemin={0} aria-valuemax={100}><span /></div><p className="typo-body-xs text-foreground-secondary">Còn 7.500 điểm xét hạng để chạm Platinum</p><div className={s.pointsRow}><div><p className="typo-body-xs text-foreground-secondary">VPoint khả dụng</p><strong className="typo-title-l">12.500</strong></div><Button variant="secondary" size="32" onClick={() => setShowCode(true)}>Lịch sử <ChevronRight size={14} /></Button></div></Panel></Section>
              <Section variant="page" paddingBottom={false} data-ia="VPoint Action"><div className={s.pointActions}><Button variant="primary" size="40" onClick={() => go("vouchers")}><Gift size={18} />Đổi quà</Button><Button variant="secondary" size="40" onClick={() => setShowCode(true)}><QrCode size={18} />Tích điểm</Button></div></Section>
              <Section variant="page" paddingBottom={false} data-ia="Membership Promo Banner"><Panel className={s.memberPromo}><Sparkles size={28} /><div><h3 className="typo-title-s">Thêm một bậc, thêm đặc quyền</h3><p className="typo-body-s text-foreground-secondary">Tích lũy trải nghiệm cùng hệ sinh thái Vin.</p></div></Panel></Section>
              <Section variant="page" title="Quyền lợi theo hạng" data-ia="Membership Privileges Info"><Tab tabs={tiers.map(t => ({ value: t, label: t }))} activeTab={tier} onTabChange={setTier} className={s.tierTabs} /><Panel className={s.benefits}>{[{ title: "Nghỉ dưỡng xứng tầm", sub: `Ưu đãi đến ${tier === "Platinum" ? "30" : tier === "Gold" ? "20" : "10"}% tại Vinpearl`, logo: "vinpearl" }, { title: "Đặc quyền chăm sóc", sub: tier === "Silver" ? "Ưu đãi gói khám sức khỏe Vinmec" : "Ưu tiên đặt lịch và ưu đãi gói khám", logo: "vinmec" }, { title: "Mua sắm mỗi ngày", sub: "Ưu đãi riêng tại hệ thống Vincom", logo: "vincom" }, { title: "Đi xanh, sống trọn", sub: "Tích VPoint trên mỗi hành trình Xanh SM", logo: "xanh-sm" }].map(b => <div className={s.benefit} key={b.title}><img src={`/vinclub/dls/brand-${b.logo}.png`} alt="" /><div><h3 className="typo-title-xs">{b.title}</h3><p className="typo-body-xs text-foreground-secondary">{b.sub}</p></div><Check size={17} /></div>)}</Panel><p className="typo-caption-m text-foreground-secondary">Thông tin quyền lợi minh họa cho bản xem layout.</p></Section>
            </>}
            {screen === "vouchers" && <>
              <Section variant="page" paddingTop={false} paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-lg)]"><div className={s.catalogTop}><div><p className="typo-body-xs text-foreground-secondary">VPoint của bạn</p><p className="typo-title-l">12.500 <span className="typo-caption-m">VPoint</span></p></div><Button variant="secondary" size="32" onClick={() => setShowCode(true)}>Voucher của tôi <Ticket size={16} /></Button></div><label className={s.search}><Search size={19} /><input aria-label="Tìm ưu đãi" placeholder="Tìm thương hiệu, ưu đãi..." value={search} onChange={e => setSearch(e.target.value)} /></label></Section>
              <Section variant="page" paddingBottom={false} data-ia="PnL Deals"><Panel className={s.dealBanner}><Gift size={28} /><div><h2 className="typo-title-s">Ngày hội đặc quyền VinClub</h2><p className="typo-body-xs text-foreground-secondary">Đổi trải nghiệm yêu thích chỉ từ 300 VPoint.</p></div></Panel></Section>
              <Section variant="page" paddingBottom={false} data-ia="Recommendation"><Headline title="Dành cho bạn" /><div className={s.horizontal}>{offers.slice(0, 3).map(offerCard)}</div></Section>
              <Section variant="page" paddingBottom={false} data-ia="Campaign Voucher Section 1"><Headline title="Đi xa, tận hưởng nhiều hơn" /><button className={s.travelBanner} onClick={() => setDetail(offers[0])}><img src="/vinclub/lacquer-stay.png" alt="" /><div><p className="typo-caption-m">ĐẶC QUYỀN NGHỈ DƯỠNG</p><h3 className="typo-title-l">Một kỳ nghỉ.<br />Nhiều niềm vui.</h3><span className="typo-body-xs">Khám phá Vinpearl <ChevronRight size={14} /></span></div></button></Section>
              <Section variant="page" paddingBottom={false} data-ia="Campaign Voucher Section N"><Headline title="Chạm đến điều bạn thích" /><div className={s.offerGrid}>{offers.slice(2).map(offerCard)}</div></Section>
              <Section variant="page" title="Tất cả ưu đãi" data-ia="All Vouchers"><div className={s.filterTabs}><Tab variant="secondary" size="32" tabs={["Tất cả", "Du lịch", "Di chuyển", "Mua sắm", "Sức khỏe"].map(c => ({ label: c, value: c }))} activeTab={category} onTabChange={setCategory} /></div><div className={s.offerGrid}>{selectedOffers.map(offerCard)}</div>{!selectedOffers.length && <Panel><p className="typo-body-s text-foreground-secondary">Chưa tìm thấy ưu đãi phù hợp. Thử từ khóa hoặc danh mục khác.</p><Button variant="secondary" className="mt-[var(--vp-space-stack-md)]" onClick={() => { setSearch(""); setCategory("Tất cả") }}>Xóa bộ lọc</Button></Panel>}</Section>
            </>}
          </main>
          <FixedBottom showHomeIndicator className={s.bottom}><GlassBar className={s.tabbar} activeItem={screen} onItemChange={value => value === "wallet" ? wallet() : go(value as Screen)} items={[{ value: "home", label: "Trang chủ", icon: <House size={21} /> }, { value: "wallet", label: "Ví", icon: <Wallet size={21} /> }, { value: "membership", label: "Hội viên", icon: <Crown size={21} /> }, { value: "vouchers", label: "Ưu đãi", icon: <Ticket size={21} /> }]} /></FixedBottom>
          <BottomSheet open={!!detail} title={detail?.brand ?? "Ưu đãi"} onClose={() => setDetail(null)} onBack={() => setDetail(null)} closeIcon="x">{detail && <div className={s.sheetContent}><img src={detail.image} alt="" /><h2 className="typo-title-l">{detail.title}</h2><p className="typo-body-m text-foreground-secondary">{detail.sub}</p><p className="typo-body-s">{detail.points.toLocaleString("vi-VN")} VPoint · Nội dung minh họa, không có giao dịch thật.</p><Button variant="secondary" onClick={() => setRedeemed(prev => prev.includes(detail.id) ? prev : [...prev, detail.id])}>{redeemed.includes(detail.id) ? <><Check size={18} />Đã thêm vào voucher của tôi</> : "Xem trước đổi ưu đãi"}</Button></div>}</BottomSheet>
          <BottomSheet open={showCode} title={screen === "vouchers" ? "Voucher của tôi" : "Thẻ hội viên VinClub"} onClose={() => setShowCode(false)} onBack={() => setShowCode(false)} closeIcon="x"><div className={s.sheetContent}>{screen === "vouchers" ? <><p className="typo-body-m">{redeemed.length ? `${redeemed.length} voucher đã thêm trong phiên xem thử.` : "Bạn chưa thêm voucher nào trong phiên xem thử."}</p>{offers.filter(o => redeemed.includes(o.id)).map(o => <p key={o.id} className="typo-title-xs">{o.brand} · {o.sub}</p>)}</> : <><Crown size={36} /><h2 className="typo-title-l">Thanh Lịch · Gold</h2><img className={s.qr} src="/vinclub/member-code.svg" alt="Mã hội viên minh họa" /><p className="typo-body-s text-foreground-secondary">Xuất trình mã hội viên khi sử dụng quyền lợi.</p></>}</div></BottomSheet>
        </div>
        {showReference && <div className={s.reference}><div className={s.referenceTop}><span>NGUỒN MOBBIN · {ref.app}</span><Button variant="secondary" size="32" aria-label="Đóng ảnh nguồn" onClick={() => setShowReference(false)}><X size={15} /></Button></div><img src={`/vinclub/layout-study/${ref.file}`} alt={`Layout nguồn ${ref.app}`} /><a href={ref.url} target="_blank" rel="noreferrer">Mở nguồn trên Mobbin <ArrowUpRight size={14} /></a></div>}
      </div>
    </div>
    <aside className={s.mapping}><span className={s.eyebrow}>IA COVERAGE</span><h2>{ref.title}</h2><ol>{ref.mapping.map((item, i) => <li key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>)}</ol><div className={s.mappingFoot}><ShieldCheck size={20} /><p>Theme: Revolut có sẵn trong source.<br />Dùng lại Card, Row, Pill và StatusBar.</p><small>Mobbin dùng tham khảo cấu trúc nội dung. Bản này áp dụng theme Revolut vào IA VinClub; không phải bản sao pixel-perfect của app nguồn.</small></div></aside>
  </div>
}
