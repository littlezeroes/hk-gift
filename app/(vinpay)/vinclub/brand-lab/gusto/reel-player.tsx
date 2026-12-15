"use client"

import { useEffect, useState } from "react"
import { Coins, Crown, Gift, Heart, Pause, Play, RotateCcw, Sparkles, Ticket } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import s from "./study.module.css"
const asset = "/vinclub/brand-lab/gusto"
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

export default function MotionReel() {
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => { setReduced(media.matches); setPlaying(!media.matches) }
    sync(); media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setElapsed(previous => Math.min(16, previous + .1)), 100)
    return () => window.clearInterval(timer)
  }, [playing])
  function replay() {setRun(previous => previous + 1);setElapsed(0);setPlaying(true)}
  return <>
    <div className={s.reelHeading}><div><span className={s.eyebrow}>16 GIÂY / MỘT THẾ GIỚI NIỀM VUI</span><h2>Niềm vui<br />có <i>chuyển động.</i></h2></div><div className={s.reelControls}><Button variant="secondary" size="40" aria-label={playing ? "Tạm dừng reel" : "Phát reel"} onClick={() => elapsed >= 16 ? replay() : setPlaying(!playing)} leftIcon={playing ? <Pause size={17} /> : <Play size={17} />}>{playing ? "Tạm dừng" : "Phát"}</Button><Button variant="secondary" size="40" onClick={replay} leftIcon={<RotateCcw size={17} />}>Xem lại</Button></div></div>
    <div className={s.reel} data-playing={playing} data-reduced={reduced} key={run} aria-label="Reel chuyển động VinClub dài 16 giây">
      <div className={`${s.scene} ${s.sceneOne}`}><Logo /><span className={s.reelKicker}>KẾT NỐI GIÁ TRỊ</span><strong>Hôm nay,<br />thêm <i>một niềm vui.</i></strong><Star className={s.reelStar} /></div>
      <div className={`${s.scene} ${s.sceneTwo}`}><div><span className={s.reelKicker}>QUYỀN LỢI ĐỒNG HÀNH</span><strong>Điều tốt<br /><i>đang tới!</i></strong></div><Bird /><svg className={s.animatedGift} viewBox="0 0 140 150" aria-hidden="true"><g className={s.giftDrawing} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path className={s.giftFill} d="M27 68h86v65H27Z" /><path d="M70 69v63" fill="none"/><g className={s.giftLid}><path className={s.giftFill} d="M20 48h100v23H20Z"/><path className={s.ribbonFill} d="M69 48C31 49 29 12 46 17c18 5 23 31 23 31Zm2 0c38 1 40-36 23-31C76 22 71 48 71 48Z"/><path d="M70 49v21" fill="none"/></g></g><path className={s.giftRay} d="m15 22-7-5m117 5 7-5M70 8V1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg><Star className={s.reelSpark} /></div>
      <div className={`${s.scene} ${s.sceneThree}`}><div className={s.reelIconGrid}>{[Gift, Heart, Ticket, Crown, Coins, Sparkles].map((Icon, index) => <div key={index}><Icon size={70} strokeWidth={1.35} /></div>)}</div><strong>Vui từ những<br /><i>điều nhỏ.</i></strong><div className={s.reelUiCards}><article><small>VINCLUB / TRANG CHỦ</small><h3>Điều hay<br />đang chờ.</h3><div><Coins size={20}/><b>300</b><span>VPoint khả dụng</span></div></article><article><small>QUYỀN LỢI THÀNH VIÊN</small><h3>Member<br />Day.</h3><div><Ticket size={20}/><b>4 VPoint</b><span>Mở khóa voucher</span></div></article><article><small>THẺ THÀNH VIÊN</small><h3>Có nhau.<br />Vui hơn.</h3><div><Crown size={20}/><b>GOLD</b><span>Trần Thanh Lịch</span></div></article></div></div>
      <div className={`${s.scene} ${s.sceneFour}`}><Logo /><strong>Kết nối giá trị.<br /><i>Trải nghiệm tinh hoa.</i></strong><span>THÊM QUYỀN LỢI. THÊM NIỀM VUI.</span><Star /></div>
      <div className={s.reelEndTimer} onAnimationEnd={() => {setPlaying(false);setElapsed(16)}} aria-hidden="true" />
    </div>
    <div className={s.reelTimeline}><span>{Math.floor(elapsed).toString().padStart(2, "0")} / 16s</span><progress max="16" value={elapsed} aria-label="Tiến độ reel" /><span>CSS / SVG · Không âm thanh</span></div>
    <div className={s.motionNotes}><p><b>01 — Đưa tin vui</b>Nhân vật tiến vào cùng nhịp nhún. Quà được vẽ từ nét viền, lên màu và bật nắp. Logo giữ nguyên hình thể.</p><p><b>02 — Mở rộng thế giới</b>Các ô biểu tượng xuất hiện lệch nhịp, phát triển thành một hệ sinh thái.</p><p><b>03 — Chữ có giọng</b>Cụm chữ lướt theo chiều ngang, dừng để đọc rồi nhường chỗ cho cảnh tiếp.</p></div><p className={s.footnote}><a href="/vinclub/brand-lab/gusto/reel-master-60fps.mp4" target="_blank" rel="noreferrer">Mở video 60fps ↗</a> · <a href="/vinclub/brand-lab/gusto/reel-review.mp4" target="_blank" rel="noreferrer">Video review 25fps ↗</a><br />Master 1920×1080 / 60fps được xuất từng frame bằng trình duyệt offline. Tốc độ tương tác thực tế phụ thuộc thiết bị.</p>
  </>
}

