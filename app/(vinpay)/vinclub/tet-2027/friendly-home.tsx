"use client"

import { useState } from "react"
import Image from "next/image"
import { Check, ChevronRight, Gift, LockKeyhole, Play, Star } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { assumed, doorProgress, doors, isDoorOpen, type DoorId, type GameState } from "./_game"

export default function FriendlyHome({ state, active, select, openBag, onPlay }: {
  state: GameState
  active: DoorId
  select: (id: DoorId) => void
  openBag: () => void
  onPlay: () => void
}) {
  const [wave, setWave] = useState(0)
  const door = doors.find(d => d.id === active)!
  const open = isDoorOpen(door, state.day)
  const done = doorProgress(state, door).done
  const complete = doorProgress(state, door).complete
  return <>
    <section className="cf-journey px-[var(--vp-space-card-padding)]">
      <div className="pl-section-heading"><h2>Năm cửa đón xuân</h2><span>{state.doneStages.length}/15 ván</span></div>
      <div className="cf-doors">{doors.map(d => {
        const unlocked = isDoorOpen(d, state.day)
        const finished = doorProgress(state, d).complete
        return <Button variant="secondary" key={d.id} className={`cf-door rounded-14 ${active === d.id ? "is-active" : ""}`} aria-pressed={active === d.id} aria-label={`${d.name}, ${unlocked ? `${doorProgress(state, d).done}/3 món` : `mở ngày ${d.opensOn}`}`} onClick={() => select(d.id)}>
          <span className="cf-door-symbol">{finished ? <Check size={18}/> : unlocked ? <span>{d.index}</span> : <LockKeyhole size={16}/>}</span><strong>{d.name}</strong><small>{unlocked ? `${doorProgress(state, d).done}/3 món` : d.opensOn}</small>
        </Button>
      })}</div>
    </section>
    <section className="cf-level-world" aria-label={`Sân chơi cửa ${door.name}`}>
      <span className="cf-cloud cf-cloud-one" aria-hidden="true"/><span className="cf-cloud cf-cloud-two" aria-hidden="true"/>
      <span className="cf-sun" aria-hidden="true">✳</span>
      <div className="cf-level-title px-[var(--vp-space-card-padding)]" aria-live="polite"><h1>{complete ? "Giỏ Tết đầy rồi nè!" : open ? `Gom giỏ Tết ${door.name}` : `Hẹn bạn ngày ${door.opensOn}`}</h1><p>{complete ? "Mình qua cửa mới khám phá nhé!" : open ? "Qua 3 ván chơi, rước 3 món quà về." : `Cửa ${door.name} sắp mở. Chơi cửa Đủ Đầy trước nhé!`}</p></div>
      <span className="cf-speech rounded-14" aria-live="polite">{complete ? "Bạn giỏi quá!" : wave ? "Có bạn chơi cùng, vui quá!" : open ? `Chơi ván ${done + 1} với mình nhé!` : "Mình đợi bạn ở đây nha!"}</span>
      <Button variant="secondary" className="cf-pet" aria-label="Chào Dê Lộc" onClick={() => setWave(n => n + 1)}><Image unoptimized key={wave} className={wave ? "cf-wave" : ""} src="/vinclub/tet-2027/friendly/de-loc.webp" alt="Dê Lộc ôm bánh chưng" width={220} height={220} priority /></Button>
      <div className="cf-ground" aria-hidden="true"/>
      <svg className="cf-level-path" viewBox="0 0 390 130" preserveAspectRatio="none" aria-hidden="true"><path d="M66 44 Q126 44 195 97 Q265 44 324 44"/></svg>
      <div className="cf-stages">{door.stages.map((stage, i) => {
        const finished = state.doneStages.includes(stage.id)
        const current = open && !finished && i === done
        return <Button key={stage.id} variant="secondary" className={`cf-stage cf-stage-${i} ${current ? "is-current" : ""} ${finished ? "is-done" : ""}`} aria-label={finished ? `Xem quà ván ${i + 1}` : current ? `Bắt đầu ván ${i + 1}` : `Ván ${i + 1} chưa mở`} disabled={!finished && (!current || state.turns < 1)} onClick={finished ? openBag : onPlay}>
          <span className="cf-stage-star" aria-hidden="true"><Star size={19} fill={finished ? "currentColor" : "none"}/></span><span className="cf-stage-orb">{finished ? <Check size={25} strokeWidth={3}/> : current ? <Play size={25} fill="currentColor"/> : <LockKeyhole size={23}/>}</span><strong>Ván {i + 1}</strong>
        </Button>
      })}</div>
      <span className="cf-ground-flower cf-ground-flower-one" aria-hidden="true">✳</span><span className="cf-ground-flower cf-ground-flower-two" aria-hidden="true">✳</span>
    </section>
    <section className="cf-prize-strip px-[var(--vp-space-card-padding)]">
      <Button variant="secondary" className="cf-prize-button" aria-label="Xem túi quà" onClick={openBag}><Gift size={19}/><span>{state.items.length ? `Đã gom ${state.items.length}/15 món quà` : `Thắng ván · Nhận quà + ${assumed.locPerStage} Lộc`}</span><ChevronRight size={16}/></Button>
    </section>
  </>
}
