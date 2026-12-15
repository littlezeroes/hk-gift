"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Check, ChevronRight, Gift, LockKeyhole, Sparkles, Ticket } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { HomeIndicator } from "@vinpay/components/ui/device"
import { doors, doorProgress, pendingBoxes, type GameState } from "./_game"
import type { RoundSession } from "./round-session"

const baskets = ["Bánh & mứt", "Trà đầu năm", "Mâm đủ đầy"]

function Treat({ kind, className = "" }: { kind: number; className?: string }) {
  return <span aria-hidden="true" className={`tg-treat tg-treat-${kind} ${className}`} />
}

export default function ToyGardenHome({ state, selected, onSelect, onStage, onBag, onChest, onLevels, savedRound, onResume }: {
  state: GameState; selected: number; onSelect: (index: number) => void; onStage: (index: number) => void
  onBag: () => void; onChest: () => void; onLevels: () => void; savedRound: RoundSession | null; onResume: () => void
}) {
  const done = doorProgress(state, doors[0]).done
  const current = doors[selected]
  const [greeting, setGreeting] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  function greet() {
    setGreeting(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setGreeting(false), 2400)
  }
  function play() {
    if (selected !== 0) { onSelect(0); return }
    if (savedRound) { onResume(); return }
    if (done === 3) { pendingBoxes(state).length ? onChest() : onLevels(); return }
    if (state.turns < 1) { onLevels(); return }
    onStage(done)
  }
  const label = selected !== 0 ? "Về sân Đủ Đầy" : savedRound ? "Chơi tiếp cùng Lộc" : done === 3 ? "Mở mâm quà Tết" : state.turns < 1 ? "Xem mâm Tết của mình" : "Chơi cùng Lộc"

  return <>
    <section className="tg-home" aria-label="Sân Tết đồ chơi">
      <div className="tg-heading">
        <span className="tg-overline"><span /> MỞ CỬA TẾT 2027 <span /></span>
        <h1>Gom vị Tết,<br /><em>đón lộc về nhà.</em></h1>
        <p>Một chút sum vầy. Một năm đủ đầy.</p>
      </div>

      <nav className="tg-journey" aria-label="Hành trình năm cửa Tết">
        {doors.map((door, index) => <Button key={door.id} variant="secondary" className={`tg-chapter ${selected === index ? "tg-chapter-active" : ""}`} aria-pressed={selected === index} onClick={() => onSelect(index)} aria-label={`Cửa ${door.name}${index > 0 ? `, mở ${door.opensOn}` : ""}`}>
          <span className="tg-chapter-mark">{index === 0 && done === 3 ? <Check size={13} /> : String(index + 1).padStart(2, "0")}</span>
          <span>{door.name}</span>
        </Button>)}
      </nav>

      <div className={`tg-scene ${greeting ? "tg-scene-greeting" : ""}`}>
        <div className="tg-ground-shadow" aria-hidden="true" />
        <div className="tg-welcome" role="status">{greeting ? <>Lộc chào bạn!<br />Mình gom quà nhé.</> : <>Nhà mình<br /><strong>sắp có Tết!</strong></>}</div>
        <Button variant="secondary" className="tg-mascot" aria-label="Chào Dê Lộc" onClick={greet}>
          <Image src="/vinclub/tet-2027/toy-garden/mascot.png" alt="Dê Lộc mặc áo dài đỏ, cầm phong bao và vẫy tay" width={1024} height={1024} priority unoptimized />
        </Button>
        <Button variant="secondary" className="tg-scene-food tg-scene-food-left" aria-label="Giỏ bánh và mứt" onClick={() => onStage(0)}><Treat kind={0} /></Button>
        <Button variant="secondary" className="tg-scene-food tg-scene-food-right" aria-label="Giỏ trà đầu năm" onClick={() => onStage(1)}><Treat kind={2} /></Button>
        <Button variant="secondary" className="tg-gift-shortcut" onClick={onBag} aria-label={`Quà của mình, ${state.items.length} vật phẩm`}><span><Gift size={19} /></span><small>Quà của mình</small>{state.items.length > 0 && <b>{state.items.length}</b>}</Button>
      </div>

      {selected === 0 ? <section className="tg-collection" aria-label="Tiến trình mâm Tết">
        <div className="tg-collection-title"><h2>Mâm Tết của mình</h2><Button variant="secondary" size="32" onClick={onLevels} aria-label="Xem ba giỏ Tết"><span>{done}<span className="tg-fraction">/3 giỏ</span></span><ChevronRight size={13} /></Button></div>
        <div className="tg-baskets">{baskets.map((basket, index) => <Button key={basket} variant="secondary" className={`tg-basket ${index < done ? "tg-basket-done" : ""}`} onClick={() => onStage(index)} aria-label={`${basket}, ${index < done ? "đã hoàn thành" : index === done ? "chơi ngay" : "chưa mở"}`}>
          <Treat kind={index === 0 ? 0 : index === 1 ? 2 : 5} /><span>{basket}</span><span className="tg-basket-state">{index < done ? <Check size={12} /> : index === done ? <ArrowUpRight size={12} /> : <LockKeyhole size={11} />}</span>
        </Button>)}</div>
      </section> : <section className="tg-coming" aria-live="polite"><span><LockKeyhole size={15} /></span><div><h2>Cửa {current.name}</h2><p>Hẹn bạn ngày {current.opensOn} · {current.brand}</p></div></section>}
    </section>

    <footer className="ct-footer tg-footer px-[var(--vp-space-card-padding)]">
      <div className="tg-play-meta"><span><Ticket size={14} /><strong>{state.turns}</strong> lượt chơi hôm nay</span><Button variant="secondary" size="32" onClick={onChest} aria-label={`Hộp Lộc, ${state.loc} Lộc`}><Sparkles size={13} /><strong>{state.loc}</strong> Lộc</Button></div>
      <Button className="ct-cta tg-play" onClick={play}><span className="tg-play-copy">{label}</span><span className="tg-play-arrow"><ChevronRight size={22} /></span></Button>
      <p className="tg-footer-note">Gom ba giỏ quà, bày đầy một mùa vui.</p>
      <HomeIndicator transparent />
    </footer>
  </>
}
