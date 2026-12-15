"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronRight, Gift, Star } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { assumed, dateOfDay, doorProgress, doors, isDoorOpen, type DoorId, type GameState } from "./_game"
import { clayMascot } from "./visual-options"
import { DuoAction, DuoLessonNode, DuoUnitBanner } from "./duo-kit"

type Props = { state: GameState; active: DoorId; select: (id: DoorId) => void; onPlay: () => void; openBag: () => void; openDoors: () => void }

export function KakaoReferenceHome({ state, active, select, onPlay, openDoors }: Props) {
  const door = doors.find(d => d.id === active)!
  const progress = doorProgress(state, door)
  const canPlay = isDoorOpen(door, state.day) && !progress.complete && state.turns > 0
  const all = doors.flatMap(d => d.stages.map(s => ({ door: d, stage: s })))
  return <div className="kr-home">
    <section className="kr-hero px-[var(--vp-space-card-padding)]" aria-label="Bộ sưu tập 15 món Tết"><div className="kr-stamp-grid">{Array.from({ length: 15 }, (_, p) => {
      const index = (2 - Math.floor(p / 5)) * 5 + p % 5
      const entry = all[index]
      const done = state.doneStages.includes(entry.stage.id)
      const next = entry.door.stages.find(s => !state.doneStages.includes(s.id))
      const current = next?.id === entry.stage.id && isDoorOpen(entry.door, state.day)
      return <Button key={entry.stage.id} variant="secondary" className={`kr-stamp ${done ? "is-filled" : ""} ${current ? "is-next" : ""}`} aria-label={done ? `Đã gom ${entry.stage.item}` : current && entry.door.id === active ? `Bắt đầu ván ${progress.done + 1}` : `${entry.door.name}, ván ${entry.door.stages.indexOf(entry.stage) + 1}`} disabled={!done && (!current || state.turns < 1)} onClick={() => done ? openDoors() : entry.door.id === active ? onPlay() : select(entry.door.id)}>{(done || current) && <Image unoptimized src={clayMascot} alt="" width={54} height={64}/>}</Button>
    })}</div></section>
    <section className="kr-activity px-[var(--vp-space-card-padding)]" aria-label="Tiến trình của bạn"><div className="kr-entry"><span>Đã gom</span><strong>{state.items.length}/15 món Tết</strong><div><strong>{state.loc} Lộc</strong><small>Đã tích lũy</small></div></div><div className="kr-entry"><span>{dateOfDay(state.day)}</span><strong>{state.doneStages.length ? `Đang chơi cửa ${door.name}` : "Bắt đầu hành trình đón Tết!"}</strong></div></section>
    <section className="kr-explainer px-[var(--vp-space-card-padding)]"><Image unoptimized src={clayMascot} alt="Dê Lộc chờ bạn" width={102} height={122}/><h1>Thử thách 15 món Tết</h1><p>Gom món cùng Dê Lộc qua năm cửa Tết.</p><Button variant="secondary" className="kr-start" disabled={!canPlay && !progress.complete} onClick={progress.complete ? openDoors : onPlay}>{progress.complete ? "Chọn cửa khác" : !isDoorOpen(door,state.day) ? `Mở ngày ${door.opensOn}` : state.turns < 1 ? "Hẹn bạn ngày mai" : `Chơi ván ${progress.done + 1}`}<ChevronRight size={15}/></Button></section>
  </div>
}

export function DuoReferenceHome({ state, active, select, onPlay, openBag, openDoors }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const currentDoor = doors.find(d => d.id === active)!
  const currentProgress = doorProgress(state, currentDoor)
  const units = doors.slice(doors.indexOf(currentDoor))
  return <div className="dr-home">
    <section className="dr-sticky-unit px-[var(--vp-space-card-padding)]"><DuoUnitBanner chapter={`CỬA ${currentDoor.index}, VÁN ${Math.min(3, currentProgress.done + 1)}`} title={`Gom Tết ${currentDoor.name}`} onOpen={openDoors}/></section>
    {units.map((door, unitIndex) => <section className="dr-unit" key={door.id} aria-label={`Đường màn cửa ${door.name}`}>
      {unitIndex > 0 && <Button variant="secondary" className="dr-next-unit" onClick={() => select(door.id)}>{door.name}: {door.tagline}<ChevronRight size={14}/></Button>}
      <div className="dr-path-field">
        {door.stages.map((stage, i) => {
          const done = state.doneStages.includes(stage.id)
          const current = unitIndex === 0 && !done && i === currentProgress.done && isDoorOpen(door, state.day)
          const locked = !done && !current
          return <div key={stage.id} className={`dr-step dr-step-${i}`}><DuoLessonNode kind={i} current={current} done={done} locked={locked || (current && state.turns < 1)} aria-label={done ? `Xem quà ván ${i + 1}` : current ? `Chọn ván ${i + 1}` : `Ván ${i + 1} chưa mở`} aria-expanded={current ? selected === i : undefined} onClick={done ? openBag : () => setSelected(selected === i ? null : i)}/></div>
        })}
        <div className="dr-companion"><Image unoptimized src={clayMascot} alt="Dê Lộc đồng hành" width={123} height={146}/><span aria-label={`${doorProgress(state,door).done}/3 món đã gom`}>{[0,1,2].map(i=><Star key={i} size={18} fill="currentColor" className={i < doorProgress(state,door).done ? "is-earned" : ""}/>)}</span></div>
        <Button variant="secondary" className={`dr-chest ${doorProgress(state,door).complete ? "is-earned" : ""}`} aria-label={`Túi quà cửa ${door.name}`} onClick={openBag}><Gift size={38} strokeWidth={2.5}/></Button>
        {unitIndex === 0 && selected !== null && <div className={`dr-lesson-popover dr-popover-${selected} rounded-14`}><strong>{door.stages[selected].title}</strong><p>Gom đủ hai món để mang quà về nhà.</p><DuoAction disabled={state.turns < 1} onClick={onPlay}>BẮT ĐẦU +{assumed.locPerStage} LỘC</DuoAction></div>}
      </div>
    </section>)}
  </div>
}
