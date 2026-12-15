"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useEffect, useState } from "react"
import { ArrowDown, ArrowUpRight, Bell, Check, Gift, Heart, Pause, Play, RotateCcw, ScanLine, Sparkles, Ticket } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { SectionedCard as Card } from "@vsp/design-system/components/composite/card/card"
import s from "./study.module.css"

const reference = "https://60fps.design/motion/gusto-by-smith-diction"
const assets = "/vinclub/gusto-style"

function Star({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="m50 0 9 28 26-13-13 26 28 9-28 9 13 26-26-13-9 28-9-28-26 13 13-26L0 50l28-9-13-26 26 13Z" /></svg>
}

function BoardLabel({ number, title, light = false }: { number: string; title: string; light?: boolean }) {
  return <div className={`${s.boardLabel} ${light ? s.lightLabel : ""}`}><span>VINCLUB®</span><span>{number} — {title}</span><span>BRAND EXPLORATION / 2026</span></div>
}

function Bird({ className = "" }: { className?: string }) {
  return <img className={className} src={`${assets}/bird.png`} alt="Chú chim VinClub mang hộp quà đỏ, minh họa nét tay" width="1024" height="1024" />
}

export default function GustoStyleStudy() {
  const [playing, setPlaying] = useState(true)
  const [replay, setReplay] = useState(0)
  const [claimed, setClaimed] = useState(false)
  const [category, setCategory] = useState("Tất cả")
  const [copied, setCopied] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    document.title = "VinClub — Vui hơn mỗi ngày · Gusto style study"
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => { setReduced(media.matches); if (media.matches) setPlaying(false) }
    sync(); media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  return <div className={s.study} data-playing={playing} data-reduced={reduced}>
    <header className={s.toolbar}>
      <a className={s.toolbarBrand} href="#cover">VinClub<span>STYLE STUDY / 01</span></a>
      <nav aria-label="Nội dung concept"><a href="#identity">Nhận diện</a><a href="#campaign">Ứng dụng</a><a href="#motion">Motion</a></nav>
      <Button variant="secondary" size="32" onClick={() => setPlaying(!playing)} leftIcon={playing ? <Pause size={14} /> : <Play size={14} />} aria-pressed={playing}>{playing ? "Dừng motion" : "Bật motion"}</Button>
    </header>

    <main className={s.main}>
      <section className={`${s.board} ${s.cover}`} id="cover" aria-labelledby="cover-title">
        <BoardLabel number="01" title="VUI HƠN MỖI NGÀY" />
        <div className={s.coverContent}>
          <div className={s.coverCopy}><span className={s.eyebrow}><span className={s.dot} /> MỘT CHÚT QUAN TÂM. THÊM NHIỀU NIỀM VUI.</span><h1 id="cover-title">Có VinClub.<br />Ngày thêm <span>vui<Star /></span></h1><p>Những điều bạn thích.<br />Những người bạn thương.<br />Và một thế giới quyền lợi dành cho bạn.</p><a className={s.textLink} href="#identity">Khám phá một VinClub mới <ArrowDown size={18} /></a></div>
          <div className={s.coverArt}><span className={s.orbit} /><span className={s.smallSpark}><Star /></span><Bird className={s.heroBird} /><div className={s.giftTag}><Gift size={18} /><span>Niềm vui đang tới!</span></div><span className={s.handwritten}>gửi bạn một ngày tốt lành.</span><Star className={s.bottomSpark} /></div>
        </div>
        <div className={s.coverBottom}><span>GẦN GŨI HƠN. SINH ĐỘNG HƠN. RẤT VINCLUB.</span><span>CONCEPT INSPIRED BY GUSTO × SMITH & DICTION <ArrowUpRight size={13} /></span></div>
      </section>

      <section className={`${s.board} ${s.identity}`} id="identity" aria-label="Thế giới nhận diện VinClub">
        <BoardLabel number="02" title="MỘT THẾ GIỚI CÓ CÁ TÍNH" />
        <div className={s.bento}>
          <div className={s.mascotTile}><span className={s.tileLabel}>SAY HELLO TO YOUR EVERYDAY PLUS-ONE.</span><Bird /><span className={s.mascotCaption}>Bạn vui.<br /><i>Mình cũng vui.</i></span><Star className={s.mascotStar} /></div>
          <div className={s.wordTile}><span className={s.tileLabel}>A LITTLE MORE JOY.</span><div className={s.movingWords}><span>Vui hơn.</span><span>Gần hơn.</span><span>Cùng nhau.</span></div><Star /><span className={s.tileBottom}>THÊM MỘT CHÚT, THÍCH THÊM NHIỀU.</span></div>
          <div className={s.iconsTile}><img src={`${assets}/icons.png`} alt="Bộ minh họa quà, vé, cà phê, kỳ nghỉ, mặt trời và trái tim có cánh" width="1536" height="1024" /><span className={s.tileBottom}>SMALL THINGS. BIG FEELINGS.</span></div>
          <div className={s.lockupTile}><Star /><strong>VinClub<span>®</span></strong><span>THÊM QUYỀN LỢI. THÊM NIỀM VUI.</span></div>
        </div>
      </section>

      <section className={`${s.board} ${s.typeBoard}`} id="system" aria-labelledby="system-title">
        <BoardLabel number="03" title="CHỮ CÓ GIỌNG. MÀU CÓ HỒN." />
        <div className={s.systemContent}><div className={s.systemIntro}><span className={s.eyebrow}>TỰ TIN, NHƯNG LUÔN THÂN THIỆN.</span><h2 id="system-title">Đậm cá tính.<br /><em>Đầy tình cảm.</em></h2><p>Chữ lớn mở lời. Nét tay mang hơi ấm.<br />Màu sắc làm những điều thường ngày<br />trở nên đáng mong chờ.</p><span className={s.fontNote}>BRICOLAGE GROTESQUE × BE VIETNAM PRO<br />Hỗ trợ đầy đủ dấu tiếng Việt.</span></div><div className={s.typeSamples}><div className={s.displaySample}><small>01 / CHỮ MANG CÁ TÍNH</small><strong>Aa<span>Vui ghê!</span></strong><p>Bricolage Grotesque / 700</p></div><div className={s.bodySample}><small>02 / CHỮ CHO MỖI NGÀY</small><strong>Hôm nay, bạn muốn làm gì?</strong><p>Khám phá quyền lợi, dành thời gian cho mình<br />và chia sẻ niềm vui với người thân.</p><span>Be Vietnam Pro / 400 · 500 · 600</span></div></div></div>
        <div className={s.palette}><div><strong>Đỏ niềm vui</strong><span>Ấm áp, chủ động</span></div><div><strong>Kem dịu dàng</strong><span>Khoảng thở cho mọi trải nghiệm</span></div><div><strong>Xanh đồng hành</strong><span>Tươi mới, an tâm</span></div><div><strong>Hồng quan tâm</strong><span>Một điểm nhấn bất ngờ</span></div><div><strong>Mực nét tay</strong><span>Rõ ràng, chân thật</span></div></div>
      </section>

      <section className={`${s.board} ${s.campaignBoard}`} id="campaign" aria-labelledby="campaign-title">
        <BoardLabel number="04" title="NIỀM VUI ĐI VÀO ĐỜI SỐNG" />
        <div className={s.sectionHead}><h2 id="campaign-title">Mỗi ngày, thêm một điều hay.</h2><p>MỘT HỆ NHẬN DIỆN. NHIỀU CÁCH GỬI NIỀM VUI.</p></div>
        <div className={s.posters}>
          <article className={`${s.poster} ${s.redPoster}`}><strong className={s.posterLogo}>VinClub®</strong><h3>Quà xinh.<br />Ngày <i>xịn.</i></h3><div className={s.posterBird}><Bird /></div><span className={s.posterFoot}>MỘT MÓN QUÀ NHỎ.<br />MỘT NIỀM VUI THẬT TO.</span><Star className={s.posterStar} /></article>
          <article className={`${s.poster} ${s.mintPoster}`}><strong className={s.posterLogo}>VinClub®</strong><span className={s.bigV}>V</span><h3>Đi đâu<br />cũng có<br /><i>nhau.</i></h3><div className={s.ticketArt}><Ticket size={120} strokeWidth={1.5} /><Heart size={42} fill="currentColor" /></div><span className={s.posterFoot}>THÊM TRẢI NGHIỆM.<br />THÊM CHUYỆN ĐỂ KỂ.</span></article>
          <article className={`${s.poster} ${s.pinkPoster}`}><strong className={s.posterLogo}>VinClub®</strong><div className={s.sunFlower}><Star /><span>☺</span></div><h3>Điều tốt<br />đến từ<br /><i>điều nhỏ.</i></h3><span className={s.posterFoot}>TÍCH MỘT CHÚT HÔM NAY.<br />VUI THÊM NHIỀU NGÀY MAI.</span></article>
        </div>
      </section>

      <section className={`${s.board} ${s.productBoard}`} id="product" aria-labelledby="product-title">
        <BoardLabel number="05" title="MỘT CHÚT NIỀM VUI TRONG TỪNG ĐIỂM CHẠM" />
        <div className={s.productGrid}>
          <div className={s.productCopy}><span className={s.eyebrow}>BRAND → PRODUCT</span><h2 id="product-title">Vừa mở app.<br />Đã thấy <i>vui.</i></h2><p>Giữ phần thao tác rõ ràng.<br />Dành sự bất ngờ cho những khoảnh khắc<br />nhận quà, tích điểm và được quan tâm.</p><div className={s.productNotes}><span><Sparkles size={20} /> Minh họa chào bạn, không che nội dung.</span><span><Ticket size={20} /> Quyền lợi nổi bật, dễ tìm, dễ lưu.</span><span><Heart size={20} /> Một nhịp vui khi quà về ví.</span></div><span className={s.demoNote}>Tương tác thử: chọn nhóm quyền lợi rồi lưu quà.<br />Nội dung và số điểm minh họa.</span></div>
          <div className={s.phoneStage}>
            <DeviceFrameSurface profile="payment-display" className={s.phone}>
              <Header title="VinClub" trailing={<Bell size={21} />} />
              <div className={s.phoneContent}>
                <section className={s.phoneWelcome}><span className="typo-body-xs text-foreground-secondary">CHÀO BẠN,</span><h3 className="typo-title-l">Ngày mới, vui mới.</h3><div className={s.welcomeBird}><Bird /></div></section>
                <section className={s.balanceSection}><Card className={`${s.pointCard} rounded-28 border-0 shadow-none gap-0`}><div><span className="typo-body-xs">Điểm của bạn · minh họa</span><strong>12.500 <small>VPoint</small></strong></div><Star /></Card></section>
                <section><div className={s.phoneSectionTitle}><h4 className="typo-title-s">Có gì vui hôm nay?</h4><Sparkles size={18} /></div><div className={s.categories} aria-label="Nhóm quyền lợi">{["Tất cả", "Ẩm thực", "Du lịch"].map(c => <Button key={c} variant="secondary" size="32" className={category === c ? s.activeCategory : ""} onClick={() => { setCategory(c); setClaimed(false) }} aria-pressed={category === c}>{c}</Button>)}</div><Card className={`${s.offerCard} rounded-28 border-0 shadow-none gap-0`}><div className={s.offerArt}>{category === "Du lịch" ? <Ticket size={46} strokeWidth={1.5} /> : <Gift size={46} strokeWidth={1.5} />}<Star /></div><div><span className="typo-caption-s text-foreground-secondary">{category === "Du lịch" ? "TRẢI NGHIỆM" : "DÀNH CHO BẠN"}</span><h4 className="typo-title-s">{category === "Du lịch" ? "Hẹn một chuyến đi vui" : "Một chút ngọt cho ngày mới"}</h4><p className="typo-body-xs text-foreground-secondary">{category === "Du lịch" ? "Gợi ý nghỉ dưỡng từ Vinpearl" : "Khám phá quà tặng ẩm thực"}</p></div></Card></section>
              </div>
              <FixedBottom className={s.phoneBottom} showHomeIndicator><Button variant="primary" className="w-full" onClick={() => setClaimed(true)} leftIcon={claimed ? <Check size={18} /> : <Gift size={18} />}>{claimed ? "Đã lưu quà vào ví" : "Lưu quà vào ví"}</Button></FixedBottom>
              {claimed && <div className={s.phoneToast} role="status"><Check size={18} /><span>Quà đã về ví. Vui ghê!</span><Star /></div>}
            </DeviceFrameSurface>
            <Star className={s.phoneSpark} /><span className={s.phoneAnnotation}>một nhịp vui nho nhỏ ↗</span>
          </div>
          <div className={s.memberCard}><span>VINCLUB / EVERYDAY JOY</span><strong>Vui hơn<br />khi có nhau.</strong><Star /><div className={s.memberCardBottom}><b>VinClub®</b><ScanLine size={31} /></div></div>
        </div>
      </section>

      <section className={`${s.board} ${s.motionBoard}`} id="motion" aria-labelledby="motion-title">
        <BoardLabel number="06" title="CHUYỂN ĐỘNG CŨNG BIẾT QUAN TÂM" light />
        <div className={s.motionHead}><div><span className={s.eyebrow}>NHANH NHẸ. MỀM MẠI. CÓ ĐIỂM DỪNG.</span><h2 id="motion-title">Niềm vui có nhịp riêng.</h2></div><Button variant="secondary" size="40" leftIcon={<RotateCcw size={16} />} onClick={() => { setReplay(replay + 1); setPlaying(true) }}>Xem lại</Button></div>
        <div className={s.motionStage} key={replay}><div className={s.motionGift}><Gift strokeWidth={1.25} /><Star /></div><div className={s.motionMessage}><span>DING! MỘT ĐIỀU TỐT VỪA TỚI.</span><strong>Vui<br /><i>ghê!</i><Star /></strong></div><div className={s.motionBird}><Bird /></div></div>
        <div className={s.motionSpecs}><div><b>01</b><strong>Đến nhẹ nhàng.</strong><span>240ms / ease-out<br />Thẻ xuất hiện, không làm gián đoạn.</span></div><div><b>02</b><strong>Bật một chút vui.</strong><span>480ms / spring nhẹ<br />Quà nhún một nhịp khi được lưu.</span></div><div><b>03</b><strong>Rồi nhường chỗ cho bạn.</strong><span>160ms / settle<br />Dừng lại để nội dung lên tiếng.</span></div></div>
        <span className={s.motionFoot}>TIMING ĐỀ XUẤT CHO CONCEPT VINCLUB · CÓ HỖ TRỢ REDUCED MOTION</span>
      </section>

      <section className={`${s.board} ${s.closing}`} aria-labelledby="closing-title"><BoardLabel number="07" title="VINCLUB / EVERYDAY JOY" /><span className={s.closingEyebrow}>THÊM QUYỀN LỢI LÀ KHỞI ĐẦU.</span><h2 id="closing-title">Thêm niềm vui.<br /><i>Mới là VinClub.</i></h2><div className={s.closingMark}>VinClub<Star />®</div><span className={s.closingNote}>Đỏ ấm · Chữ có cá tính · Nét tay có hồn · Motion có nhịp</span></section>
    </main>
    <footer className={s.footer}><div><strong>VinClub / Vui hơn mỗi ngày.</strong><p>Concept thử nghiệm theo phong cách Gusto × Smith & Diction.<br />Minh họa chim và bộ quà được tạo riêng cho hướng này.</p></div><div><a href={reference} target="_blank" rel="noreferrer">Xem mẫu tham chiếu <ArrowUpRight size={15} /></a><a href="/vinclub">Xem concept VinClub hiện tại <ArrowUpRight size={15} /></a><Button variant="secondary" size="32" onClick={async () => { try { await navigator.clipboard.writeText(window.location.href); setCopied(true) } catch { setCopied(false) } }}>{copied ? "Đã chép link" : "Chép link bản thử"}</Button></div><span>STYLE EXPLORATION · 27.10.2026</span></footer>
  </div>
}
