"use client"

import { useState } from "react"
import Image from "next/image"
import { Check, ChevronRight, Flower2, Gift, LockKeyhole, Play, Sparkles, Star } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { assumed, doorProgress, doors, isDoorOpen, type DoorId, type GameState } from "./_game"
import { clayMascot, type OptionId } from "./visual-options"

type Props = { state: GameState; active: DoorId; select: (id: DoorId) => void; openBag: () => void; onPlay: () => void; option: OptionId }

export default function OptionsHome({ state, active, select, openBag, onPlay, option }: Props) {
  const [wave, setWave] = useState(0)
  const door = doors.find(d => d.id === active)!
  const progress = doorProgress(state, door)
  const open = isDoorOpen(door, state.day)
  const targets = [door.index % 5, (door.index + 4) % 5]
  const names = ["bánh chưng", "mứt gừng", "trà sen", "hạt dưa", "giò lụa"]
  const heading = progress.complete ? "Bạn gom đầy giỏ rồi!" : open ? option === "kakao" ? "Một ván nhỏ, thêm chút Tết." : `Cửa ${door.index} · ${door.name}` : `Hẹn bạn ngày ${door.opensOn}`
  const subtitle = progress.complete ? "Quà đã ở trong túi Lộc của bạn." : open ? "Qua 3 ván chơi, mang 3 món quà về nhà." : `${door.name} sắp mở. Chọn một cửa đang mở để chơi nhé.`

  function level(i: number) {
    const stage = door.stages[i]
    const finished = state.doneStages.includes(stage.id)
    const current = open && !finished && i === progress.done
    return <Button key={stage.id} variant="secondary" className={`op-level op-level-${i} ${current ? "is-current" : ""} ${finished ? "is-done" : ""}`} aria-label={finished ? `Xem quà ván ${i + 1}` : current ? `Bắt đầu ván ${i + 1}` : `Ván ${i + 1} chưa mở`} disabled={!finished && (!current || state.turns < 1)} onClick={finished ? openBag : onPlay}>
      <span className="op-level-star" aria-hidden="true"><Star size={17} fill={finished ? "currentColor" : "none"}/></span>
      <span className="op-level-face">{finished ? <Check size={27} strokeWidth={3}/> : current ? <Play size={27} fill="currentColor"/> : <LockKeyhole size={23}/>}</span>
      <strong>Ván {i + 1}</strong>
      {current && option === "path" && <span className="op-start-bubble">CHƠI NÀO!</span>}
    </Button>
  }

  const character = <Button variant="secondary" className="op-pet" aria-label="Chào Dê Lộc" onClick={() => setWave(n => n + 1)}><Image unoptimized key={wave} className={wave ? "op-pet-wave" : ""} src={clayMascot} alt="Dê Lộc ôm bánh chưng" width={250} height={250} priority /></Button>

  return <div className={`op-home op-home-${option}`}>
    <section className="op-door-section px-[var(--vp-space-card-padding)]">
      <div className="op-door-heading"><span>HÀNH TRÌNH 5 CỬA TẾT</span><strong>{state.doneStages.length}/15 <span>ván</span></strong></div>
      <div className="op-doors">{doors.map(d => <Button variant="secondary" key={d.id} className={`op-door rounded-14 ${active === d.id ? "is-active" : ""}`} aria-pressed={active === d.id} aria-label={`${d.name}, ${isDoorOpen(d,state.day) ? `${doorProgress(state,d).done}/3 món` : `mở ngày ${d.opensOn}`}`} onClick={() => select(d.id)}><span className="op-door-index">{doorProgress(state,d).complete ? <Check size={12}/> : isDoorOpen(d,state.day) ? d.index : <LockKeyhole size={12}/>}</span><strong>{d.name}</strong></Button>)}</div>
    </section>
    <section className="op-world">
      <div className="op-heading px-[var(--vp-space-card-padding)]" aria-live="polite"><span className="op-chapter">{option === "kakao" ? `Cửa ${door.index} · ${door.name}` : "GOM TẾT CÙNG DÊ LỘC"}</span><h1>{heading}</h1><p>{subtitle}</p></div>
      <div className="op-scene">
        {option === "island" && <><div className="op-island-shadow"/><div className="op-island-floor"/><span className="op-plant op-plant-one" aria-hidden="true"><Flower2 size={33}/></span><span className="op-plant op-plant-two" aria-hidden="true"><Flower2 size={22}/></span><span className="op-cloud" aria-hidden="true"/></>}
        {option === "kakao" && <div className="op-halo"/>}
        {option === "path" && <svg className="op-trail" viewBox="0 0 390 340" preserveAspectRatio="none" aria-hidden="true"><path d="M112 63 C112 132 230 118 230 168 S145 239 145 277"/></svg>}
        {character}
        <span className="op-speech rounded-14" aria-live="polite">{wave ? "Có bạn chơi cùng, vui quá!" : progress.complete ? "Giỏi quá, bạn ơi!" : open ? `Mình chơi ván ${progress.done + 1} nhé!` : "Mình đợi bạn nha!"}</span>
        <div className="op-levels">{door.stages.map((_, i) => level(i))}</div>
      </div>
    </section>
    <section className="op-objective-section px-[var(--vp-space-card-padding)]">
      {option === "kakao" ? <div className="op-today rounded-28"><span>Ván này mình gom</span><div>{targets.map(k => <span key={k}><span className={`pl-food pl-food-${k}`} aria-hidden="true"/><strong>10 <span>{names[k]}</span></strong></span>)}</div><small>Chạm nhóm từ 2 món cùng loại cạnh nhau.</small></div> : <div className="op-prize"><Gift size={19}/><span>Thắng một ván · <strong>+{assumed.locPerStage} Lộc</strong></span><Button variant="secondary" size="32" onClick={openBag} aria-label="Xem túi quà"><ChevronRight size={18}/></Button></div>}
      {option === "kakao" && <Button variant="secondary" size="32" className="op-bag-link" onClick={openBag}><Sparkles size={13}/>{state.items.length ? `${state.items.length}/15 món quà đã gom` : `Thắng một ván nhận quà + ${assumed.locPerStage} Lộc`}<ChevronRight size={13}/></Button>}
    </section>
  </div>
}
