"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDownRight, ArrowUpRight, Check, ChevronRight, Compass, Gift, Home, Maximize, Minimize, Moon, MousePointer2, Move, Pause, Play, Plus, RotateCcw, RotateCw, Sun, Ticket, VolumeX, ZoomIn, ZoomOut } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { SectionedCard as Card } from "@vsp/design-system/components/composite/card/card"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import type { Place, WorldEngine } from "./world-engine"
import s from "./world.module.css"

const places: { id: Place; title: string; icon: typeof Compass; n: string; heading: string; description: string; tag: string }[] = [
  { id: "world", title: "Thế giới", icon: Compass, n: "00", heading: "Một kết nối. Mọi khả năng.", description: "Kéo để dạo quanh thế giới VinClub. Chạm vào cổng V, robot hoặc một điểm đến để khám phá.", tag: "WELCOME TO YOUR WORLD OF MORE" },
  { id: "gate", title: "Cổng V", icon: ArrowUpRight, n: "01", heading: "Bước vào nhiều hơn.", description: "Một chữ V mở ra cả thế giới. Kết nối những điều bạn làm mỗi ngày với những trải nghiệm bạn yêu thích.", tag: "THE V GATEWAY / CONNECTION POINT 01" },
  { id: "robot", title: "VIN-01", icon: Gift, n: "02", heading: "Gặp VIN—01.", description: "Người bạn concierge mang theo một tấm vé, một lời chào và những gợi ý trải nghiệm dành cho bạn.", tag: "YOUR EVERYDAY CONCIERGE / MODEL VIN—01" },
  { id: "stay", title: "Nghỉ dưỡng", icon: Ticket, n: "03", heading: "Đi xa. Nhận nhiều hơn.", description: "Những kỳ nghỉ, những khoảnh khắc thư giãn và một chân trời mới để cùng nhau khám phá.", tag: "VINPEARL / YOUR NEXT DESTINATION" },
  { id: "rewards", title: "VPoint", icon: Plus, n: "04", heading: "Nhỏ hôm nay. Lớn ngày mai.", description: "Mỗi kết nối là một cơ hội tích lũy giá trị. Thử bộ đếm để nhìn những con số chuyển động.", tag: "MEMBER VALUE / COLLECT THE POSSIBILITIES" },
]

export default function WorldOfMore3D() {
  const host = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null)
  const engine = useRef<WorldEngine | null>(null)
  const [selected, setSelected] = useState<Place>("world")
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [orbit, setOrbit] = useState(true)
  const [day, setDay] = useState(false)
  const [saved, setSaved] = useState(false)
  const [points, setPoints] = useState(12500)
  const [fullscreen, setFullscreen] = useState(false)
  const [reduced, setReduced] = useState(false)
  const current = places.find(p => p.id === selected)!

  useEffect(() => {
    let cancelled = false
    document.title = "VinClub — World of More / Live 3D"
    const reducedMedia = matchMedia("(prefers-reduced-motion: reduce)")
    const syncReduced = () => { setReduced(reducedMedia.matches);engine.current?.setReduced(reducedMedia.matches); if(reducedMedia.matches) { setPlaying(false); setOrbit(false); engine.current?.setPlaying(false); engine.current?.setOrbit(false) } }
    syncReduced(); reducedMedia.addEventListener("change",syncReduced)
    const fullscreenChanged = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange",fullscreenChanged)
    const launch = async () => {
      await document.fonts.ready
      const { createWorld } = await import("./world-engine")
      if(cancelled || !host.current) return
      engine.current = createWorld(host.current, { reduced: reducedMedia.matches, onReady: () => { if(!cancelled)setLoaded(true) }, onSelect: id => { if(!cancelled){setSelected(id);setSaved(false);setOrbit(false)} }, onInteract: () => { if(!cancelled)setOrbit(false) }, onError: () => { if(!cancelled)setFailed(true) } })
    }
    launch().catch(() => { if(!cancelled)setFailed(true) })
    return () => { cancelled=true; reducedMedia.removeEventListener("change",syncReduced);document.removeEventListener("fullscreenchange",fullscreenChanged);engine.current?.dispose();engine.current=null }
  }, [])

  function select(id:Place) { setSelected(id);setSaved(false);setOrbit(false);engine.current?.focus(id) }
  function togglePlaying() { const v=!playing;setPlaying(v);engine.current?.setPlaying(v);if(!v){setOrbit(false);engine.current?.setOrbit(false)} }
  function toggleOrbit() { const v=!orbit;setOrbit(v);engine.current?.setOrbit(v) }
  function toggleDay() { const v=!day;setDay(v);engine.current?.setDay(v) }
  function primaryAction() {
    if(selected==="stay"){setSaved(true);return}
    if(selected==="rewards"){setPoints(p=>p+100);setSaved(true);return}
    select(places[(places.findIndex(p=>p.id===selected)+1)%places.length].id)
  }
  async function toggleFullscreen() { try { if(document.fullscreenElement)await document.exitFullscreen();else await root.current?.requestFullscreen() } catch { setFullscreen(false) } }

  return <div ref={root} className={s.world} data-place={selected} data-loaded={loaded} data-playing={playing} data-reduced={reduced} data-day={day}>
    <div ref={host} className={s.canvasHost} data-three-world aria-busy={!loaded && !failed} />
    {failed && <div className={s.fallback}><img src="/vinclub/machinex-style/world.png" alt="Phối cảnh thế giới VinClub" /><span role="status">Trình duyệt chưa mở được 3D. Bạn vẫn có thể khám phá các điểm đến bên dưới.</span></div>}
    <div className={s.vignette} aria-hidden="true" />
    <header className={s.header}>
      <Header className={s.headerComponent} title="VINCLUB" trailing={<div className={s.headerActions}><Button variant="secondary" size="32" className={s.headerIcon} onClick={toggleDay} aria-label={day?"Chuyển sang hoàng hôn":"Chuyển sang ban ngày"} leftIcon={day?<Moon size={16}/>:<Sun size={16}/>}><span className={s.optionalText}>{day?"Hoàng hôn":"Ban ngày"}</span></Button><Button variant="secondary" size="32" className={s.headerIcon} onClick={togglePlaying} aria-label={playing?"Dừng chuyển động":"Bật chuyển động"} aria-pressed={playing} leftIcon={playing?<Pause size={15}/>:<Play size={15}/>}><span className={s.optionalText}>{playing?"Dừng":"Tiếp tục"}</span></Button><Button variant="secondary" size="32" className={`${s.headerIcon} ${s.fullscreenButton}`} onClick={toggleFullscreen} aria-label={fullscreen?"Thoát toàn màn hình":"Mở toàn màn hình"}>{fullscreen?<Minimize size={16}/>:<Maximize size={16}/>}</Button></div>} />
      <span className={s.headerSignature}>WORLD OF MORE™<br /><i>AN INTERACTIVE VINCLUB EXPERIENCE</i></span>
    </header>

    <main className={s.main}>
      <section className={s.editorial} aria-labelledby="world-title"><span className={s.eyebrow}><i /> YOUR NEXT POSSIBILITY, IN EVERY DIRECTION.</span><h1 id="world-title">Một thế giới.<br /><em>Nhiều hơn.</em></h1><p>Một kết nối. Những trải nghiệm mới.<br />Cả một thế giới đang chờ bạn.</p><div className={s.editorialFoot}><span>HUMAN CONNECTION.<br />EXTRAORDINARY POSSIBILITIES.</span><ArrowDownRight size={33}/></div></section>

      <aside className={s.memberWidget} aria-label="Giá trị thành viên minh họa"><div><span>VINCLUB / MEMBER VALUE</span><span className={s.connected}><i /> CONNECTED</span></div><div className={s.counter} key={points} aria-label={`${points.toLocaleString("vi-VN")} VPoint minh họa`}>{points.toString().padStart(6,"0").split("").map((d,i)=><span key={i}>{d}<i /></span>)}<small>VPoint</small></div><span className={s.widgetFoot}>VC—002026 <span>SỐ ĐIỂM MINH HỌA</span></span></aside>

      {!loaded && !failed && <div className={s.loading} role="status"><span className={s.loadingRing}/><span>Đang mở thế giới của bạn…</span><small>BUILDING YOUR WORLD OF MORE</small></div>}

      <div className={s.sceneControls} role="group" aria-label="Điều khiển góc nhìn 3D"><Button variant="secondary" size="32" onClick={()=>select("world")} aria-label="Về toàn cảnh"><Home size={17}/></Button><Button variant="secondary" size="32" onClick={()=>engine.current?.zoom(1)} aria-label="Phóng to"><ZoomIn size={17}/></Button><Button variant="secondary" size="32" onClick={()=>engine.current?.zoom(-1)} aria-label="Thu nhỏ"><ZoomOut size={17}/></Button><Button variant="secondary" size="32" onClick={toggleOrbit} aria-label={orbit?"Dừng tự xoay":"Tự xoay thế giới"} aria-pressed={orbit}><RotateCw size={17}/></Button></div>

      <div className={s.coordinate}><span>21°01′ N / 105°51′ E</span><span>V / 002 &nbsp; WORLD OF MORE</span></div>

      <aside className={s.detail} aria-live="polite"><Card className={`${s.detailCard} rounded-28 border-0 shadow-none gap-0`}><div className={s.detailTop}><span>{current.n} / EXPLORE</span><Compass size={17}/></div><h2>{current.heading}</h2><p>{current.description}</p><span className={s.detailTag}>{current.tag}</span>{saved&&<div className={s.savedMessage} role="status"><Check size={15}/><span>{selected==="stay"?"Đã lưu trải nghiệm nghỉ dưỡng.":"Đã cộng 100 điểm minh họa."}</span></div>}</Card></aside>
      <div className={s.help}><MousePointer2 size={12}/><span>Kéo để xoay</span><span>·</span><Move size={13}/><span>Cuộn để phóng to</span></div>
    </main>

    <FixedBottom className={s.dock} showHomeIndicator><div className={s.dockRow}><div className={s.dockIntro}><span>CHỌN MỘT HƯỚNG.</span><strong>Mở một thế giới.</strong></div><nav className={s.places} aria-label="Khám phá thế giới VinClub">{places.map(place=><Button key={place.id} variant="secondary" size="32" className={selected===place.id?s.activePlace:""} onClick={()=>select(place.id)} aria-pressed={selected===place.id} leftIcon={<place.icon size={15}/>}><span>{place.title}</span></Button>)}</nav><Button variant="primary" size="48" className={s.primary} onClick={primaryAction} leftIcon={saved?<Check size={17}/>:undefined}>{selected==="stay"?(saved?"Đã lưu":"Lưu trải nghiệm"):selected==="rewards"?"Thử cộng 100 điểm":selected==="world"?"Bắt đầu khám phá":"Điểm tiếp theo"}<ChevronRight size={16}/></Button></div></FixedBottom>
    <span className={s.demoNote}>CONCEPT 3D · NỘI DUNG MINH HỌA</span>
  </div>
}
