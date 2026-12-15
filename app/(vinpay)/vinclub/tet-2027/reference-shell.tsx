"use client"

import { ChevronLeft, ChevronDown, DoorOpen, Flame, Gem, Gift, Grid2X2, Heart, House, List, MoreHorizontal, Settings, Shield, Ticket, Trophy, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { streakOf, type GameState } from "./_game"
import { DuoCounter } from "./duo-kit"

type Actions = { onHome: () => void; onDoors: () => void; onBag: () => void; onSeason: () => void; onCodes: () => void; onHelp: () => void }

export function ReferenceHeader({ visual, state, home, progress, ...actions }: Actions & { visual: "kakao" | "path"; state: GameState; home: boolean; progress: number }) {
  if (visual === "path" && home) return <header className="dk-hud px-[var(--vp-space-card-padding)]"><DuoCounter icon={<DoorOpen size={24}/>} value={5} tone="blue" label="Chọn cửa Tết" onClick={actions.onDoors}/><DuoCounter icon={<Flame size={24} fill="currentColor"/>} value={streakOf(state)} tone="orange" label="Chuỗi ngày chơi" onClick={actions.onSeason}/><DuoCounter icon={<Gem size={24} fill="currentColor"/>} value={state.loc} tone="cyan" label="Lộc của bạn" onClick={actions.onSeason}/><DuoCounter icon={<Heart size={24} fill="currentColor"/>} value={state.turns} tone="pink" label="Lượt chơi còn lại" onClick={actions.onSeason}/></header>
  if (visual === "path" && !home) return <header className="dk-round-header px-[var(--vp-space-card-padding)]"><Button variant="secondary" className="rf-icon" aria-label="Về nhà" onClick={actions.onHome}><X size={24}/></Button><progress value={progress} max={20} aria-label="Tiến độ ván chơi"/><span><Heart size={21} fill="currentColor"/>{state.turns}</span></header>
  return <header className="rf-kakao-header px-[var(--vp-space-card-padding)]"><Button variant="secondary" className="rf-icon" aria-label={home ? "Về các thiết kế" : "Về nhà"} onClick={home ? () => window.location.assign("/vinclub/tet-2027/options") : actions.onHome}><ChevronLeft size={24}/></Button><Button variant="secondary" className="rf-title" aria-label="Chọn cửa Tết" onClick={actions.onDoors}>15 món Tết <span aria-hidden="true">👏</span><ChevronDown size={12}/></Button><Button variant="secondary" className="rf-icon" aria-label="Cách chơi" onClick={actions.onHelp}><Settings size={22}/></Button></header>
}

export function ReferenceBottomNav({ visual, ...actions }: Actions & { visual: "kakao" | "path" }) {
  const items = visual === "path" ? [
    { label: "Sân chơi", Icon: House, action: actions.onHome, tone: "home" },
    { label: "Túi quà", Icon: Gift, action: actions.onBag, tone: "gold" },
    { label: "Hành trình", Icon: Shield, action: actions.onSeason, tone: "purple" },
    { label: "Mã dự thưởng", Icon: Trophy, action: actions.onCodes, tone: "pink" },
    { label: "Năm cửa Tết", Icon: Grid2X2, action: actions.onDoors, tone: "cyan" },
    { label: "Cách chơi", Icon: MoreHorizontal, action: actions.onHelp, tone: "purple" },
  ] : [
    { label: "Sân chơi", Icon: House, action: actions.onHome, tone: "home" },
    { label: "Túi quà", Icon: Gift, action: actions.onBag, tone: "muted" },
    { label: "Hành trình", Icon: List, action: actions.onSeason, tone: "muted" },
    { label: "Thể lệ", Icon: MoreHorizontal, action: actions.onHelp, tone: "muted" },
  ]
  return <nav className={`rf-bottom-nav rf-bottom-${visual} px-[var(--vp-space-card-padding)]`} aria-label="Điều hướng game">{items.map(({ label, Icon, action, tone }, i) => <Button variant="secondary" key={label} className={`rf-tab rf-tab-${tone} ${i === 0 ? "is-active" : ""}`} aria-label={label} aria-current={i === 0 ? "page" : undefined} onClick={action}><Icon size={visual === "path" ? 28 : 23} strokeWidth={visual === "path" ? 2.8 : 2.5}/>{visual === "kakao" && <span>{label}</span>}</Button>)}</nav>
}
