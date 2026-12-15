"use client"

import Image from "next/image"
import { CarFront, Check, ChevronRight, FerrisWheel, Gift, House, LockKeyhole, ShoppingBasket, Sparkles, Umbrella } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { doorProgress, doors, isDoorOpen, type DoorId, type GameState } from "./_game"

const symbols = [ShoppingBasket, CarFront, House, FerrisWheel, Umbrella]

export default function NightHome({ state, active, select, openBag }: {
  state: GameState
  active: DoorId
  select: (id: DoorId) => void
  openBag: () => void
}) {
  const door = doors.find(d => d.id === active)!
  const complete = doorProgress(state, door).complete
  const open = isDoorOpen(door, state.day)
  return <>
    <section className="nl-world" aria-label="Bản đồ năm cửa Tết">
      <Image className="nl-world-art" src="/vinclub/tet-2027/night/tet-town.webp" alt="" fill sizes="(max-width:760px) 100vw, 414px" priority />
      <div className="nl-world-shade" />
      <div className="nl-heading px-[var(--vp-space-card-padding)]">
        <div className="nl-season"><span><Sparkles size={12} /> TẾT ĐINH MÙI 2027</span><a href="?visual=paper">Bản giấy <ChevronRight size={12} /></a></div>
        <h1>Phố lên đèn.<br /><em>Tết lên hương.</em></h1>
        <p>Qua năm cửa Tết, rước lộc về nhà.</p>
      </div>
      <div className="nl-map">
        <svg className="nl-route" viewBox="0 0 382 300" preserveAspectRatio="none" aria-hidden="true"><path d="M78 242 C195 258 294 219 283 174 S77 190 98 119 S247 140 260 65 S218 42 191 20" /></svg>
        {doors.map((d, i) => {
          const Symbol = symbols[i]
          const unlocked = isDoorOpen(d, state.day)
          const done = doorProgress(state, d).complete
          return <Button variant="secondary" key={d.id} className={`nl-gate nl-gate-${i} ${active === d.id ? "is-active" : ""} ${unlocked ? "is-open" : "is-locked"}`} aria-pressed={active === d.id} aria-label={`${d.name}, ${unlocked ? `${doorProgress(state, d).done}/3 món` : `mở ngày ${d.opensOn}`}`} onClick={() => select(d.id)}>
            <span className="nl-gate-building" aria-hidden="true"><span className="nl-gate-roof" /><span className="nl-gate-arch"><Symbol size={21} strokeWidth={1.7}/></span><span className="nl-gate-step" /></span>
            <span className="nl-gate-label"><span className="nl-gate-index">{done ? <Check size={10}/> : unlocked ? `0${d.index}` : <LockKeyhole size={10}/>}</span><strong>{d.name}</strong><small>{unlocked ? `${doorProgress(state, d).done}/3 món` : d.opensOn}</small></span>
            {active === d.id && unlocked && !done && <span className="nl-you-are-here">KHÁM PHÁ NGAY</span>}
          </Button>
        })}
        <span className="nl-map-caption">✦ NĂM CỬA · MỘT MÙA VUI ✦</span>
      </div>
      <div className="nl-mission px-[var(--vp-space-card-padding)]" aria-live="polite">
        <div className="nl-mission-card rounded-28"><span className="nl-mission-icon"><ShoppingBasket size={25}/></span><div><span className="pl-eyebrow">CỬA 0{door.index} · {door.brand}</span><h2>{complete ? "Đầy giỏ, đầy niềm vui!" : !open ? `Hẹn bạn ngày ${door.opensOn}` : `Một giỏ Tết ${door.name}`}</h2><p>{complete ? "Quà đã về túi Lộc của bạn." : !open ? door.tagline : "Ghép món thân quen · Nhận 40 Lộc"}</p></div></div>
      </div>
    </section>
    <section className="nl-collection px-[var(--vp-space-card-padding)]">
      <div className="pl-section-heading"><h2><Gift size={15}/> Túi Lộc của bạn <small>{state.items.length}/15</small></h2><Button variant="secondary" size="32" className="pl-text-button" onClick={openBag}>Xem quà<ChevronRight size={13}/></Button></div>
      <div className="nl-treasures">{Array.from({ length: 5 }, (_, i) => <div key={i} className={`nl-treasure rounded-14 ${state.items[i] ? "is-filled" : ""}`} title={state.items[i] ?? "Vật phẩm chưa mở"}><span aria-hidden="true" className={`pl-food pl-food-${i === 0 ? 5 : i - 1}`}/>{state.items[i] ? <Check size={11}/> : <LockKeyhole size={10}/>}</div>)}</div>
    </section>
  </>
}
