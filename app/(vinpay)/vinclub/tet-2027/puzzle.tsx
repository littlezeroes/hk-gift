"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import { Check, ChevronLeft, ChevronRight, Flower2, Gift, House, Info, LockKeyhole, RotateCcw, Sparkles, Ticket } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"
import { HomeIndicator, StatusBar } from "@vinpay/components/ui/device"
import { assumed, codeCount, dateOfDay, doorProgress, doors, finishStage, getGameState, getServerGameState, initialState, isDoorOpen, nextDay, openBox, setGameState, subscribeGame, type DoorId } from "./_game"
import NightHome from "./night-home"
import FriendlyHome from "./friendly-home"
import OptionsHome from "./options-home"
import { DuoReferenceHome, KakaoReferenceHome } from "./reference-home"
import { ReferenceHeader, ReferenceBottomNav } from "./reference-shell"
import { clayMascot, visualOptions, type TetVisual } from "./visual-options"
import GamePanels, { type Panel } from "./game-panels"
import { collapse, groupAt, makeBoard, type Board } from "./puzzle-engine"

const names = ["Bánh chưng", "Mứt gừng", "Trà sen", "Hạt dưa", "Giò lụa"]
const goal = 10
const movesPerRound = 20
function Food({ kind }: { kind: number }) { return <span aria-hidden="true" className={`pl-food pl-food-${kind}`} /> }

export default function TetPuzzle({ visual = "kakao", embed = false }: { visual?: TetVisual; embed?: boolean }) {
  const night = visual === "night"
  const option = visual === "kakao" || visual === "path" || visual === "island" ? visual : null
  const friendly = visual === "friendly" || option !== null
  const reference = visual === "kakao" || visual === "path"
  const mascot = option ? clayMascot : "/vinclub/tet-2027/friendly/de-loc.webp"
  const state = useSyncExternalStore(subscribeGame, getGameState, getServerGameState)
  const [active, setActive] = useState<DoorId>("du-day")
  const [phase, setPhase] = useState<"home" | "play" | "won" | "lost">("home")
  const [board, setBoard] = useState<Board>([])
  const [moves, setMoves] = useState(movesPerRound)
  const [counts, setCounts] = useState([0, 0, 0, 0, 0])
  const [clearing, setClearing] = useState<number[]>([])
  const [hint, setHint] = useState<number[]>([])
  const [message, setMessage] = useState("")
  const [burst, setBurst] = useState<{ count: number; kind: number; index: number; key: number } | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const positions = useRef(new Map<number, number>())
  const [panel, setPanel] = useState<Panel>(null)
  const [help, setHelp] = useState(false)
  const [doorsOpen, setDoorsOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const [stageId, setStageId] = useState("")
  const busy = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const door = doors.find(d => d.id === active)!
  const stage = door.stages.find(s => s.id === stageId)
  const targets = [door.index % 5, (door.index + 4) % 5]
  const complete = doorProgress(state, door).complete
  const progress = targets.reduce((n, k) => n + Math.min(goal, counts[k]), 0)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  useEffect(() => {
    if (!panel && !help && !doorsOpen) return
    const previous = document.activeElement as HTMLElement | null
    const dialog = document.querySelector('.pl-app [role="dialog"]')
    const elements = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex="0"]') ?? [])
    elements()[0]?.focus()
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setPanel(null); setHelp(false); setDoorsOpen(false) }
      if (event.key === "Tab") {
        const items = elements(), first = items[0], last = items[items.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener("keydown", keydown)
    return () => { document.removeEventListener("keydown", keydown); previous?.focus() }
  }, [panel, help, doorsOpen])
  useEffect(() => {
    if (!burst) return
    const timeout = setTimeout(() => setBurst(null), 850)
    return () => clearTimeout(timeout)
  }, [burst])
  useLayoutEffect(() => {
    if (!friendly || !boardRef.current) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    const nextPositions = new Map<number, number>()
    boardRef.current.querySelectorAll<HTMLElement>("[data-tile-id]").forEach(tile => {
      const id = Number(tile.dataset.tileId)
      const current = tile.offsetTop
      const previous = positions.current.get(id)
      if (!reduced && previous !== undefined && Math.abs(previous - current) > 2) {
        tile.animate([{ transform: `translateY(${previous - current}px)` }, { transform: "translateY(0)" }], { duration: 240, easing: "cubic-bezier(.2,.8,.3,1)" })
      }
      nextPositions.set(id, current)
    })
    positions.current = nextPositions
  }, [board, friendly])
  function start() {
    const current = getGameState()
    const next = door.stages.find(s => !current.doneStages.includes(s.id))
    if (!next || !isDoorOpen(door, current.day) || current.turns < 1) return
    setBurst(null); positions.current.clear()
    const nextBoard = makeBoard()
    const firstHint = friendly && current.doneStages.length === 0
      ? nextBoard.map((_, i) => groupAt(nextBoard, i)).find(g => g.length >= 2 && targets.includes(nextBoard[g[0]].kind)) ?? []
      : []
    setStageId(next.id); setBoard(nextBoard); setMoves(movesPerRound); setCounts([0, 0, 0, 0, 0]); setClearing([]); setHint(firstHint)
    setMessage(firstHint.length ? "Chạm nhóm đang sáng để gom món đầu tiên nhé!" : "Chạm nhóm từ 2 món giống nhau để thu thập."); setPhase("play"); busy.current = false
  }
  function pick(index: number) {
    if (phase !== "play" || busy.current) return
    const group = groupAt(board, index)
    setHint([])
    if (group.length < 2) { setMessage("Món này đứng một mình. Tìm nhóm từ 2 món cạnh nhau nhé."); return }
    busy.current = true
    if (friendly) setBurst({ count: group.length, kind: board[index].kind, index, key: Date.now() })
    const nextCounts = [...counts]
    nextCounts[board[index].kind] += group.length
    const nextMoves = moves - 1
    setClearing(group); setMessage(group.length >= 5 ? `Tuyệt! Thu được ${group.length} ${names[board[index].kind].toLowerCase()}.` : `+${group.length} ${names[board[index].kind].toLowerCase()} vào giỏ!`)
    timer.current = setTimeout(() => {
      setBoard(collapse(board, group)); setClearing([]); setCounts(nextCounts); setMoves(nextMoves); busy.current = false
      if (targets.every(k => nextCounts[k] >= goal)) {
        setGameState(current => finishStage(current, stageId, stage!.item)); setPhase("won")
      } else if (nextMoves === 0) setPhase("lost")
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240)
  }
  function suggest() {
    const groups = board.map((_, i) => groupAt(board, i)).filter(g => g.length >= 2)
    groups.sort((a, b) => {
      const value = (g: number[]) => g.length + (targets.includes(board[g[0]].kind) && counts[board[g[0]].kind] < goal ? 20 : 0)
      return value(b) - value(a)
    })
    setHint(groups[0] ?? []); setMessage("Thử nhóm đang sáng. Gợi ý không tốn nước đi.")
  }
  function home() { if (timer.current) clearTimeout(timer.current); busy.current = false; setPhase("home"); setMessage(""); setBurst(null) }
  function selectDoor(id: DoorId) { home(); setActive(id); setDoorsOpen(false); mainRef.current?.scrollTo({ top: 0 }) }
  const referenceActions = { onHome: home, onDoors: () => { home(); setDoorsOpen(true) }, onBag: () => setPanel("bag"), onSeason: () => setPanel("season"), onCodes: () => setPanel("codes"), onHelp: () => setHelp(true) }
  const referenceProps = { state, active, select: selectDoor, onPlay: start, openBag: () => setPanel("bag"), openDoors: referenceActions.onDoors }
  const isHome = phase === "home"
  const canPlay = isDoorOpen(door, state.day) && !complete && state.turns > 0
  return <div className="pl-preview" data-festival="2027" data-tet-visual={visual} data-tet-family={friendly ? "friendly" : undefined} data-embed={embed || undefined}>
    <aside className="pl-editorial"><span className="pl-eyebrow">MỞ CỬA TẾT / ĐINH MÙI 2027</span><h2>{friendly ? <>Một ván nhỏ.<br/>Một niềm vui.</> : night ? <>Đi chơi Tết.<br/>Rước lộc về.</> : <>Một chút khéo tay.<br/>Một nhà đầy Tết.</>}</h2><p>{friendly ? <>Chạm những món ngon quen thuộc.<br/>Cùng Dê Lộc gom một giỏ Tết.</> : night ? <>Một phố nhỏ lên đèn.<br/>Năm cánh cửa chờ bạn khám phá.</> : <>Ghép những điều thân quen,<br/>mang từng chút Tết về nhà.</>}</p><div className="cf-compare"><a href="/vinclub/tet-2027/options">So sánh 3 option</a>{visualOptions.map(o => <a key={o.id} href={`?visual=${o.id}`} aria-current={visual === o.id ? "page" : undefined}>{o.letter} · {o.name}</a>)}</div><div className="pl-editorial-line"/><span className="pl-eyebrow">MỞ CỬA TẾT</span><p className="pl-editorial-small">5 cửa trải nghiệm · 1 hành trình đón xuân<br/>15.01 — 25.02.2027</p><Flower2 className="pl-editorial-flower" size={150} strokeWidth={.7}/></aside>
    <DeviceFrameSurface profile="showcase-frame" className="pl-device"><DeviceFrameSurface profile="wallet-display" className="pl-app" data-game="puzzle" data-phase={phase}>
      <div className="pl-status"><StatusBar os="dynamic-island" transparent/></div>
      {reference ? <ReferenceHeader visual={visual as "kakao" | "path"} state={state} home={isHome} progress={progress} {...referenceActions}/> : <header className="pl-nav px-[var(--vp-space-card-padding)]"><Button variant="secondary" className="pl-icon" aria-label={isHome ? "Cách chơi" : "Về nhà"} onClick={isHome ? () => setHelp(true) : home}>{isHome ? <Info size={20}/> : <ChevronLeft size={22}/>}</Button><div className="pl-nav-brand"><span className="op-game-wordmark">Mở cửa Tết <strong>2027</strong></span></div><Button variant="secondary" className="pl-icon" aria-label="Túi quà" onClick={() => setPanel("bag")}><Gift size={20}/></Button></header>}
      <main className="pl-main" ref={mainRef}>
      {isHome ? visual === "kakao" ? <KakaoReferenceHome key={active} {...referenceProps}/> : visual === "path" ? <DuoReferenceHome key={active} {...referenceProps}/> : option ? <OptionsHome state={state} active={active} select={setActive} openBag={() => setPanel("bag")} onPlay={start} option={option} /> : friendly ? <FriendlyHome state={state} active={active} select={setActive} openBag={() => setPanel("bag")} onPlay={start} /> : night ? <NightHome state={state} active={active} select={setActive} openBag={() => setPanel("bag")} /> : <>
        <section className="pl-hero"><div className="pl-hero-art"/><div className="pl-hero-copy px-[var(--vp-space-card-padding)]"><span className="pl-eyebrow">MỞ CỬA TẾT</span><h1>Ghép vị Tết.<br/><em>Kết lộc nhà.</em></h1><p>Gom chút thân quen,<br/>đón một Tết đủ đầy.</p></div><span className="pl-hero-tag"><Flower2 size={12}/> Đinh Mùi · 2027</span></section>
        <section className="pl-collection px-[var(--vp-space-card-padding)]"><div className="pl-section-heading"><h2><House size={16}/> Góc Tết của bạn <small>{state.items.length}/15</small></h2><Button variant="secondary" size="32" className="pl-text-button" onClick={() => setPanel("bag")}>Mở sổ<ChevronRight size={13}/></Button></div><div className="pl-shelf">{Array.from({length: Math.max(5, state.items.length)}, (_, n) => <div key={n} title={state.items[n]} className={state.items.length > n ? "is-filled" : ""}>{<><Food kind={n === 0 ? 5 : (n - 1) % 5}/>{state.items.length > n ? <Check className="pl-collected-check" size={12}/> : <span className="pl-collection-number">0{n + 1}</span>}</>}<span>{state.items.length > n ? state.items[n] : "Chưa mở"}</span></div>)}</div></section>
        <section className="pl-journey px-[var(--vp-space-card-padding)]"><div className="pl-section-heading"><h2>Năm cửa đón xuân</h2><span>Mở dần mỗi tuần</span></div><div className="pl-doors">{doors.map(d => <Button variant="secondary" key={d.id} className={`pl-door ${active === d.id ? "is-active" : ""}`} aria-pressed={active === d.id} onClick={() => setActive(d.id)}><span className="pl-door-petal" aria-hidden="true">✳</span><span className="pl-door-number">{doorProgress(state,d).complete ? <Check size={18}/> : isDoorOpen(d,state.day) ? `0${d.index}` : <LockKeyhole size={16}/>}</span><strong>{d.name}</strong><small>{isDoorOpen(d,state.day) ? `${doorProgress(state,d).done}/3 món` : d.opensOn}</small></Button>)}</div></section>
        <section className="pl-invite px-[var(--vp-space-card-padding)]" data-compact={canPlay}><div><span className="pl-eyebrow">CỬA 0{door.index} · {door.brand}</span><h2>{complete ? "Cửa này đã đầy Tết!" : !isDoorOpen(door,state.day) ? `Hẹn bạn ngày ${door.opensOn}` : `Gom một giỏ ${door.name}`}</h2><p>{complete ? "Vật phẩm đã ở trong góc Tết của bạn." : !isDoorOpen(door,state.day) ? door.tagline : "Chạm nhóm cùng loại. Gom đủ món. Mang quà về nhà."}</p></div><span className="pl-invite-mark"><Food kind={isDoorOpen(door,state.day) ? 0 : 5}/></span></section>
      </> : phase === "play" ? <>
        <section className="pl-play-heading px-[var(--vp-space-card-padding)]"><span className="pl-eyebrow">CỬA 0{door.index} · VÁN {door.stages.findIndex(s=>s.id===stageId)+1}/3</span><h1>{friendly ? option ? "Gom đủ 10 món mỗi loại nhé!" : "Cùng gom đủ hai món nhé!" : night ? "Gom một giỏ, rước đầy Lộc" : "Gom vị Tết về nhà"}</h1><div className="pl-objectives">{targets.map(k => <div className="pl-objective rounded-14" key={k}><Food kind={k}/><div><span>{names[k]}</span><strong key={counts[k]}>{Math.min(goal, counts[k])}<small>/{goal}</small>{counts[k] >= goal && <Check size={16}/>}</strong><progress value={Math.min(goal, counts[k])} max={goal} aria-label={`${names[k]} đã gom`}/></div></div>)}<div className="pl-moves rounded-14" data-low={moves <= 5}><strong>{moves}</strong><span>nước đi</span></div></div></section>
        <section className="pl-board-section px-[var(--vp-space-card-padding)]" aria-label="Bàn ghép Tết"><div className="pl-board-label"><span>✳</span> MÂM TẾT ĐỦ ĐẦY <span>✳</span></div><div className="cf-board-wrap"><div className="pl-board rounded-28" ref={boardRef}>{board.map((tile, i) => <Button variant="secondary" key={tile.id} className={`pl-tile rounded-8 ${clearing.includes(i) ? "is-clearing" : ""} ${hint.includes(i) ? "is-hint" : ""}`} aria-label={`${names[tile.kind]}, hàng ${Math.floor(i/6)+1}, cột ${i%6+1}`} data-kind={tile.kind} data-index={i} data-tile-id={tile.id} onClick={() => pick(i)}><Food kind={tile.kind}/></Button>)}</div>{friendly && burst && <span key={burst.key} className="cf-pop" style={{left: `${Math.max(16, Math.min(84, (burst.index % 6 + .5) / 6 * 100))}%`, top: `${(Math.floor(burst.index / 6) + .5) / 6 * 100}%`}}><strong>+{burst.count}</strong><Food kind={burst.kind}/><Sparkles size={22}/></span>}</div><div className="pl-board-caption"><span>{friendly ? "Chạm từ 2 món cùng loại cạnh nhau" : "Nhóm càng lớn, gom càng nhanh"}</span><Button variant="secondary" size="32" onClick={suggest} disabled={clearing.length > 0}><Sparkles size={14}/> Gợi ý</Button></div></section>
        <section className="pl-round-progress px-[var(--vp-space-card-padding)]"><div><span>Giỏ Tết của bạn</span><strong>{progress}/{goal * 2} món</strong></div><progress max={goal * 2} value={progress} aria-label="Món đã gom"/><p role="status">{message}</p></section>
      </> : <section className="pl-result px-[var(--vp-space-card-padding)]">{friendly && phase === "won" && <div className="cf-celebration" aria-hidden="true">{Array.from({length:12}, (_, i) => <span key={i}/>)}</div>}<span className="pl-eyebrow">{phase === "won" ? "THÊM MỘT CHÚT TẾT" : "THÊM MỘT CHÚT KHÉO"}</span><div className="pl-result-art"><div className="pl-result-rays" aria-hidden="true"/>{friendly ? <Image unoptimized className="cf-result-pet" src={mascot} alt="Dê Lộc chờ bạn" width={220} height={220}/> : phase === "won" ? <><Food kind={targets[0]}/><Food kind={targets[1]}/><Sparkles size={42}/></> : <Flower2 size={100} strokeWidth={1}/>}</div><h1>{phase === "won" ? "Tết đã về nhà!" : "Suýt đầy giỏ rồi!"}</h1><p>{phase === "won" ? `${stage?.item} đã được thêm vào bộ sưu tập của bạn.` : `Bạn đã gom ${progress}/{goal * 2} món. Thử ưu tiên những nhóm lớn có món cần tìm nhé.`}</p><div className="pl-result-summary rounded-28">{phase === "won" ? <><span><Flower2 size={18}/> +{assumed.locPerStage} Lộc</span><span><Check size={18}/> Đã lưu vật phẩm</span></> : <span><RotateCcw size={18}/> Chơi lại không mất lượt</span>}</div><Button variant="secondary" onClick={() => setPanel("bag")}><Gift size={17}/> Xem túi quà</Button></section>}
      </main>
      <footer className="pl-fixed px-[var(--vp-space-card-padding)]" data-ref-nav={isHome && reference || undefined}>
        {isHome && reference ? <ReferenceBottomNav visual={visual as "kakao" | "path"} {...referenceActions}/> : isHome ? <><div className="pl-bottom-meta"><Button variant="secondary" size="32" onClick={() => setPanel("season")}><Ticket size={14}/>{state.turns} lượt · {state.loc} Lộc</Button><Button variant="secondary" size="32" onClick={() => setPanel("codes")}>{codeCount(state)}/8 mã dự thưởng<ChevronRight size={13}/></Button></div><Button variant="primary" className="pl-primary" disabled={!canPlay} onClick={start}>{complete ? "Đã hoàn thành cửa này" : !isDoorOpen(door,state.day) ? `Mở ngày ${door.opensOn}` : state.turns < 1 ? "Hẹn bạn ngày mai" : friendly ? `Chơi ván ${doorProgress(state, door).done + 1}` : "Ghép Tết ngay"}{canPlay && <ChevronRight size={18}/>}</Button><p className="pl-footnote">{friendly ? "Chạm nhóm cùng loại · Gom đủ món · Nhận quà" : night ? "✦ Ghép món ngon · Gom Lộc vàng · Đón Tết vui" : "Ván ngắn · Không cần mua hàng"}</p></> : phase === "play" ? <><div className="pl-short-feedback"><div><span>Giỏ Tết của bạn</span><strong>{progress}/{goal * 2} món</strong></div><p role="status">{message}</p></div><div className="pl-play-tip">{friendly ? <><Image unoptimized src={mascot} alt="" width={36} height={36}/><p role="status">{message}</p></> : <><Info size={18}/><p>Chạm <strong>từ 2 món giống nhau</strong> cạnh nhau. Gom đủ hai món mục tiêu trong {movesPerRound} nước.</p></>}</div><span className="pl-footnote">Chỉ tính một lượt khi hoàn thành ván</span></> : <Button variant="primary" className="pl-primary" onClick={phase === "lost" ? start : home}>{phase === "lost" ? "Thử lại một ván" : "Mang Tết về nhà"}<ChevronRight size={18}/></Button>}
        <HomeIndicator transparent/>
      </footer>
      <GamePanels panel={panel} state={state} close={() => setPanel(null)} onPlay={() => {setPanel(null);start()}} openReward={(level) => {setGameState(current => openBox(current, level));setPanel("bag")}}/>
      <BottomSheet open={doorsOpen} onClose={() => setDoorsOpen(false)} onBack={() => setDoorsOpen(false)} closeIcon="x" title="Năm cửa Tết" height="hug"><div className="rf-door-picker px-[var(--vp-space-card-padding)]">{doors.map(d => <Button key={d.id} variant="secondary" className="rf-door-choice rounded-14" aria-pressed={active === d.id} onClick={() => selectDoor(d.id)}><span><strong>{d.index}. {d.name}</strong><small>{isDoorOpen(d,state.day) ? `${doorProgress(state,d).done}/3 món đã gom` : `Mở ngày ${d.opensOn}`}</small></span>{active === d.id ? <Check size={20}/> : <ChevronRight size={20}/>}</Button>)}</div></BottomSheet>
      <BottomSheet open={help} onClose={() => setHelp(false)} title="Một ván ghép, một chút Tết" onBack={() => setHelp(false)} closeIcon="x" height="hug"><div className="pl-help px-[var(--vp-space-card-padding)]"><p>1. Chạm nhóm từ 2 món cùng loại cạnh nhau theo chiều ngang hoặc dọc.</p><p>2. Món được gom vào giỏ, món phía trên rơi xuống. Nhóm lớn giúp bạn tiết kiệm nước đi.</p><p>3. Gom 10 món của mỗi loại mục tiêu trong 20 nước để mang vật phẩm và 40 Lộc về nhà.</p><p>Thua có thể thử lại miễn phí. Thắng dùng 1 trong 3 lượt mỗi ngày. Các cửa mở theo lịch tuần.</p><p className="pl-footnote">Bản thử nghiệm: mục tiêu, lượt, Lộc và quà là giả định; chưa kết nối nhận thưởng thật.</p></div></BottomSheet>
    </DeviceFrameSurface></DeviceFrameSurface>
    <aside className="pl-side-note"><span className="pl-eyebrow">CHẠM · GHÉP · MANG TẾT VỀ</span><p>{friendly ? <>Gom từng món.<br/><em>Vui từng chút.</em></> : night ? <>Đèn đã lên.<br/><em>Lộc đang chờ.</em></> : <>Gom từng chút nhỏ.<br/><em>Đủ một mùa vui.</em></>}</p><div className="pl-side-objects" aria-hidden="true"><Food kind={0}/><Food kind={5}/><Food kind={2}/></div><div className="pl-demo"><span>Bản trải nghiệm · {dateOfDay(state.day)}</span><Button variant="secondary" size="32" onClick={() => {setGameState(current => nextDay(current));home()}}>Ngày tiếp theo<ChevronRight size={14}/></Button><Button variant="secondary" size="32" onClick={() => {setGameState(initialState);home()}}><RotateCcw size={13}/> Đặt lại demo</Button></div></aside>
  </div>
}
