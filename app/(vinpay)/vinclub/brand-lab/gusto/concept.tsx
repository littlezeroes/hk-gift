"use client"

import { useState } from "react"
import { ArrowDown, ArrowUpRight, Check, ChevronLeft, ChevronRight, Coins, Crown, Gift, Heart, QrCode, Ticket } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { SectionedCard as Card } from "@vsp/design-system/components/composite/card/card"
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import s from "./study.module.css"
import MotionReel from "./reel-player"

const asset = "/vinclub/brand-lab/gusto"
const screens = ["Trang chủ", "Ưu đãi", "Chi tiết", "Thẻ thành viên"] as const
type Screen = typeof screens[number]
function Logo({ className = "" }: { className?: string }) {
  // Official PDF artwork; the plate provides quiet contrast without recoloring it.
  return <span className={`${s.logoPlate} ${className}`}><img src="/vinclub/brand-lab/logo/vinclub-official.png" width="140" height="88" alt="VinClub — logo chính thức" /></span>
}
function Star({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden="true"><path d="m50 0 10 27 25-12-12 25 27 10-27 10 12 25-25-12-10 27-10-27-25 12 12-25L0 50l27-10-12-25 25 12Z" /></svg>
}
function Bird({ className = "" }: { className?: string }) {
  return <img src={`${asset}/bird.png`} className={className} width="1280" height="1200" alt="Chú chim mang quà — nhân vật minh họa, tách biệt với logo VinClub" />
}
function Label({ number, title }: { number: string; title: string }) {
  return <div className={s.label}><span>{number} / {title}</span><span>VINCLUB — BRAND EXPLORATION</span></div>
}
function OfferArt({ className = "" }: { className?: string }) {
  return <div className={`${s.offerArt} ${className}`}><Ticket size={64} strokeWidth={1.5} /><Star /><span>MEMBER DAY</span></div>
}

function ProductProof() {
  const [screen, setScreen] = useState<Screen>("Trang chủ")
  const [saved, setSaved] = useState(false)
  const [filter, setFilter] = useState("Tất cả")
  const [showCode, setShowCode] = useState(false)
  const [notice, setNotice] = useState("")
  const title = screen === "Trang chủ" ? "Ngày mới, vui mới." : screen
  return <div className={s.proofGrid}>
    <div className={s.proofCopy}><span className={s.eyebrow}>TỪ NHẬN DIỆN ĐẾN TRẢI NGHIỆM</span><h2>Mở app.<br />Mở <i>niềm vui.</i></h2><p>Ấm áp ở lời chào. Rõ ràng ở quyền lợi. Một chút bất ngờ khi điều tốt đến.</p><div className={s.screenTabs} role="tablist" aria-label="Bốn màn UI VinClub">{screens.map((name, index) => <Button key={name} role="tab" id={`gusto-tab-${index}`} aria-controls="gusto-ui-proof" aria-selected={screen === name} variant="secondary" className={screen === name ? s.selectedTab : ""} onClick={() => {setScreen(name); setNotice("")}}><span>0{index + 1}</span>{name}<ChevronRight size={18} /></Button>)}</div><span className={s.footnote}>Bản thử tương tác · dữ liệu theo UI VinClub hiện hành.<br />Các thao tác lưu và mã chỉ chạy trong bản thử.</span></div>
    <div className={`${s.phone} rounded-28`} id="gusto-ui-proof" role="tabpanel" aria-labelledby={`gusto-tab-${screens.indexOf(screen)}`}>
      <Header title={title} leading={screen !== "Trang chủ" ? <Button variant="secondary" size="32" aria-label="Về trang chủ" onClick={() => setScreen("Trang chủ")}><ChevronLeft size={18} /></Button> : undefined} trailing={<Logo className={s.phoneLogo} />} />
      <div className={s.phoneContent}>
        {screen === "Trang chủ" && <><section className={s.welcome}><div><small>CHÀO BẠN, TRẦN THANH LỊCH</small><h3>Điều hay<br />đang chờ bạn.</h3></div><Bird /></section><section className={s.uiSection}><Card className={`${s.balanceCard} rounded-28 border-0 shadow-none`}><div><small>VPoint khả dụng</small><strong>300 <span>VPoint</span></strong></div><Coins size={30} /></Card></section><section className={s.uiSection}><h4>Ưu đãi dành cho bạn</h4><Card className={`${s.uiOffer} rounded-28 border-0 shadow-none`}><OfferArt /><div><small>ĐẶC QUYỀN MEMBER DAY</small><h3>Thêm niềm vui.<br />Chỉ từ 4 VPoint.</h3><p>Mở khóa đặc quyền mua voucher với 4 VPoint.</p></div></Card></section></>}
        {screen === "Ưu đãi" && <><section className={s.uiSection}><h4>Tìm một điều bạn thích</h4><div className={s.filters}>{["Tất cả", "Ẩm thực", "Nghỉ dưỡng"].map(name => <Button key={name} size="32" variant="secondary" aria-pressed={filter === name} onClick={() => setFilter(name)} className={filter === name ? s.activeFilter : ""}>{name}</Button>)}</div></section><section className={s.uiSection}><Card className={`${s.uiOffer} rounded-28 border-0 shadow-none`}><OfferArt /><div><small>{filter === "Tất cả" ? "MEMBER DAY" : filter.toLocaleUpperCase("vi-VN")}</small><h3>{filter === "Nghỉ dưỡng" ? "Hẹn một kỳ nghỉ cùng Vinpearl" : filter === "Ẩm thực" ? "Thưởng thức một ngày thật vui" : "Đặc quyền dành riêng cho bạn"}</h3><p>{filter === "Tất cả" ? "Voucher chỉ từ 4 VPoint." : "Khám phá quyền lợi trong hệ sinh thái VinClub."}</p><Button variant="secondary" size="32" onClick={() => setScreen("Chi tiết")}>Xem quyền lợi<ChevronRight size={16} /></Button></div></Card></section></>}
        {screen === "Chi tiết" && <><section className={s.uiSection}><OfferArt className={s.detailArt} /><small className={s.detailEyebrow}>ĐẶC QUYỀN MEMBER DAY</small><h3 className={s.detailTitle}>Điều vui đến từ<br />những đặc quyền.</h3><p>Mở khóa đặc quyền mua voucher chỉ với 4 VPoint.</p></section><section className={s.uiSection}><h4>Quyền lợi thành viên</h4><p>Khám phá voucher giải trí và trải nghiệm trong hệ sinh thái VinClub.</p><div className={s.detailNote}><Ticket size={22} /><span>Ưu đãi trong bản thử. Xem điều kiện áp dụng tại ứng dụng VinClub.</span></div></section></>}
        {screen === "Thẻ thành viên" && <><section className={s.uiSection}><div className={`${s.digitalCard} rounded-28`}><Logo /><Crown className={s.cardCrown} size={34} /><div><small>THÀNH VIÊN VINCLUB</small><h3>Trần Thanh Lịch</h3><span>GOLD</span></div></div></section><section className={s.uiSection}><h4>Mỗi trải nghiệm, thêm giá trị</h4><Card className={`${s.balanceCard} rounded-28 border-0 shadow-none`}><div><small>VPoint khả dụng</small><strong>300 <span>VPoint</span></strong></div><Heart size={28} /></Card><p className={s.memberHint}>3 voucher trong ví của bạn.</p>{showCode && <div className={s.codePanel} role="status"><QrCode size={72} /><span>Mã đồ họa minh họa<br />Không dùng để giao dịch</span></div>}</section></>}
      </div>
      <FixedBottom className={s.phoneBottom} showHomeIndicator><Button variant="primary" className="w-full" onClick={() => {if (screen === "Trang chủ" || screen === "Ưu đãi") setScreen("Chi tiết"); else if (screen === "Chi tiết") {setSaved(true);setNotice("Đã lưu quyền lợi trong bản thử.")} else setShowCode(!showCode)}} leftIcon={screen === "Thẻ thành viên" ? <QrCode size={18} /> : saved && screen === "Chi tiết" ? <Check size={18} /> : <Gift size={18} />}>{screen === "Thẻ thành viên" ? showCode ? "Ẩn mã minh họa" : "Xem mã thành viên" : screen === "Chi tiết" ? saved ? "Đã lưu quyền lợi" : "Lưu quyền lợi" : "Khám phá đặc quyền"}</Button></FixedBottom>
      {notice && <div className={s.toast} role="status"><Check size={16} />{notice}</div>}
    </div>
    <Star className={s.proofStar} />
  </div>
}


export default function GustoBrandConcept() {
  return <div className={s.study}>
    <header className={s.toolbar}><a href="/vinclub/brand-lab" className={s.backLink}><ChevronLeft size={17} /> Brand lab</a><span>01 / GUSTO × SMITH & DICTION</span><nav aria-label="Đi đến nội dung"><a href="#identity">Nhận diện</a><a href="#applications">Ứng dụng</a><a href="#product">UI</a><a href="#motion">Motion <ArrowUpRight size={14} /></a></nav></header>
    <main>
      <section className={s.hero}>
        <Label number="01" title="EVERYDAY, A LITTLE MORE JOY" />
        <div className={s.heroGrid}><div className={s.heroCopy}><Logo /><span className={s.eyebrow}>MỘT THẾ GIỚI QUYỀN LỢI. THÊM NHIỀU NIỀM VUI.</span><h1>Có VinClub.<br />Ngày thêm<br /><i>vui.</i><Star /></h1><p>Kết nối giá trị · Trải nghiệm tinh hoa</p><a className={s.textLink} href="#identity">Khám phá concept<ArrowDown size={18} /></a></div><div className={s.heroArt}><span className={s.heroCircle} /><Bird /><Star className={s.topStar} /><div className={s.heroTag}><Gift size={19} /><span>Gửi bạn một điều tốt.</span></div><span className={s.artCaption}>một chút quan tâm.<br />thêm nhiều niềm vui.</span></div></div>
        <div className={s.heroFoot}><span>VINCLUB / HUMAN WARMTH, EVERYDAY VALUE.</span><a href="https://60fps.design/motion/gusto-by-smith-diction" target="_blank" rel="noreferrer">Reference / Gusto × Smith & Diction<ArrowUpRight size={14} /></a></div>
      </section>
      <section className={s.statement}><span>QUYỀN LỢI LÀ KHỞI ĐẦU.</span><h2>Thêm một chút.<br /><i>Thích thêm nhiều.</i></h2><Star /><p>Một VinClub gần gũi, sinh động và đầy tình cảm.</p></section>
      <section className={s.identity} id="identity"><Label number="02" title="THE JOY SYSTEM" /><div className={s.sectionHeading}><h2>Chữ có giọng.<br /><i>Màu có hồn.</i></h2><p>Phông chữ giàu cá tính kết hợp nét vẽ thủ công.<br />Các mảng màu phẳng tạo nên một thế giới dễ gần.</p></div><div className={s.brandGrid}><article className={s.typeTile}><small>01 / DISPLAY TYPE</small><strong>Aa<span>Vui ghê!</span></strong><p>Bricolage Grotesque — 700<br />Tiếng Việt có đầy đủ dấu.</p></article><article className={s.bodyTile}><small>02 / EVERYDAY TYPE</small><h3>Hôm nay,<br />bạn muốn làm gì?</h3><p>Khám phá quyền lợi, dành thời gian cho mình và chia sẻ niềm vui với người thân.</p><span>Be Vietnam Pro / 400 · 500 · 700</span></article><article className={s.illustrationTile}><img src={`${asset}/icons.png`} alt="Hệ minh họa nét tay: quà, vé, cà phê, kỳ nghỉ, mặt trời, trái tim" width="1536" height="1024" /><small>03 / LITTLE THINGS, BIG FEELINGS</small></article><article className={s.logoTile}><Logo /><p>Logo chính thức.<br />Giữ nguyên hình thể và màu sắc.</p><Star /></article></div><div className={s.palette}>{["VinClub Gold · Primary", "Kem ấm áp", "Xanh đồng hành", "Hồng quan tâm", "Mực nét tay"].map((label, index) => <div key={label}><span>0{index+1}</span><strong>{label}</strong></div>)}</div></section>
      <section className={s.applications} id="applications"><Label number="03" title="JOY, IN REAL LIFE" /><div className={s.sectionHeading}><h2>Niềm vui.<br /><i>Ở mọi điểm chạm.</i></h2><p>Thẻ thành viên · Voucher · Poster sự kiện · Social tile</p></div><div className={s.applicationGrid}>
        <article className={s.cardApplication}><span className={s.appLabel}>01 / THẺ THÀNH VIÊN</span><div className={`${s.printCard} rounded-28`}><Logo /><Star /><h3>Trần Thanh Lịch</h3><div><span>GOLD MEMBER</span><QrCode size={32} /></div></div><p>Thêm trải nghiệm.<br />Thêm chuyện để kể.</p></article>
        <article className={s.voucherApplication}><span className={s.appLabel}>02 / VOUCHER</span><Logo /><h3>Một chút<br /><i>đặc quyền.</i></h3><div className={`${s.paperVoucher} rounded-14`}><Ticket size={38} /><div><strong>Member Day</strong><span>Mở khóa voucher từ 4 VPoint.</span></div></div><Star /><p>CHO NHỮNG ĐIỀU BẠN YÊU THÍCH.</p></article>
        <article className={s.eventApplication}><span className={s.appLabel}>03 / POSTER SỰ KIỆN</span><Logo /><h3>Hẹn nhau.<br /><i>Vui hết mình.</i></h3><div className={s.eventStar}><Star /><span>8<br />WONDER</span></div><div className={s.eventBottom}><strong>8WONDER<br />WINTER FESTIVAL</strong><span>500–1.000 VPOINT<br />BẢN THỬ THIẾT KẾ</span></div></article>
        <article className={s.socialApplication}><span className={s.appLabel}>04 / SOCIAL TILE</span><Logo /><h3>Có nhau.<br /><i>Vui hơn.</i></h3><Bird /><span className={s.socialFoot}>KẾT NỐI GIÁ TRỊ · TRẢI NGHIỆM TINH HOA</span></article>
      </div></section>
      <section className={s.product} id="product"><Label number="04" title="A BRAND YOU CAN TOUCH" /><ProductProof /></section>
      <section className={s.motion} id="motion"><Label number="05" title="MADE TO MOVE" /><MotionReel /></section>
      <section className={s.closing}><Logo /><span>VINCLUB / EVERYDAY JOY</span><h2>Thêm niềm vui.<br /><i>Mới là VinClub.</i></h2><Star /></section>
    </main>
    <footer className={s.footer}><div><strong>VinClub — Gusto exploration.</strong><p>Reference: Gusto × Smith & Diction, qua 60fps.design.<br />Concept thử nghiệm; primary vàng theo logo; màu phụ và typography khám phá theo reference. Logo gốc giữ nguyên.</p></div><a href="/vinclub/brand-lab">Xem các concept<ArrowUpRight size={16} /></a></footer>
  </div>
}
