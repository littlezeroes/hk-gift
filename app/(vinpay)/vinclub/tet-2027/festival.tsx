"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react"
import Image from "next/image"
import { Check, ChevronLeft, ChevronRight, CircleHelp, Flame, Flower2, Gift, Home, LockKeyhole, Map, ShoppingBasket, Sparkles, Ticket, Trophy, WalletCards, type LucideIcon } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { HomeIndicator, StatusBar } from "@vinpay/components/ui/device"
import {
  assumed, boxReward, codeCount, codeSlots, dateOfDay, doorById, doorProgress, doors, doRealAction,
  earnedCodes, finishStage, freezeWeek, getGameState, getServerGameState, initialState, isDoorOpen,
  levelOf, locIntoLevel, nextDay, openBox, pendingBoxes, prizes, setGameState, streakOf, subscribeGame,
  suggestedDoor, type DoorId, type GameState, type Screen, type Stage,
} from "./_game"
import { streakBroken } from "./_style"

const ART = "/vinclub/tet-2027/festival"
type View = { screen: Screen; door?: DoorId; stage?: string; level?: number }
type Navigation = (view: View) => void
const titles: Record<Screen, string> = { hub: "Phố hội Tết", door: "Cửa Tết", stage: "Màn chơi", reward: "Lộc đến nhà!", pass: "Mùa Tết", bag: "Túi Lộc", codes: "Mã dự thưởng", rules: "Thể lệ", draw: "Quay thưởng" }
const locations = [[49, 65], [24, 48], [75, 40], [29, 29], [72, 20]] as const
const stageLocations = [[19, 39], [54, 49], [83, 42]] as const
const doorIcons: LucideIcon[] = [ShoppingBasket, WalletCards, Home, Sparkles, Flower2]

function Action({ children, onClick, disabled, secondary = false, className = "" }: { children: ReactNode; onClick?: () => void; disabled?: boolean; secondary?: boolean; className?: string }) {
  return <Button variant={secondary ? "secondary" : "primary"} disabled={disabled} onClick={onClick} className={`festival-action ${secondary ? "is-secondary" : ""} ${className}`}>{children}</Button>
}
function Round({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return <Button variant="secondary" aria-label={label} onClick={onClick} className="festival-round">{children}</Button>
}
function Meter({ value, max = assumed.locPerLevel, label }: { value: number; max?: number; label: string }) {
  return <progress className="festival-meter" value={value} max={max} aria-label={label} />
}
function Scene({ market = false, softened = false }: { market?: boolean; softened?: boolean }) {
  return <div className={`festival-scenery ${market ? "is-market" : ""} ${softened ? "is-softened" : ""}`} aria-hidden="true"><Image src={`${ART}/${market ? "market" : "world"}.webp`} alt="" fill sizes="(max-width: 480px) 100vw, 430px" priority className="object-cover" /></div>
}
function Caption({ children }: { children: ReactNode }) { return <p className="festival-eyebrow">{children}</p> }
function Paper({ children, className = "" }: { children: ReactNode; className?: string }) { return <div className={`festival-paper rounded-28 ${className}`}>{children}</div> }
function Empty({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: ReactNode }) {
  return <Paper className="festival-empty"><span className="festival-seal"><Icon size={32} strokeWidth={1.4} /></span><h3>{title}</h3><p>{children}</p></Paper>
}

function WorldMap({ state, go }: { state: GameState; go: Navigation }) {
  const [selectedId, setSelectedId] = useState<DoorId>(() => suggestedDoor(state)?.id ?? doors[0].id)
  const selected = doorById[selectedId]
  const open = isDoorOpen(selected, state.day)
  const progress = doorProgress(state, selected)
  const broken = streakBroken(state)
  return <section className="festival-world" aria-label="Bản đồ Phố hội Tết">
    <Scene />
    <div className="festival-world-heading px-[var(--vp-space-card-padding)]">
      <div><Caption>VinClub · Đinh Mùi 2027</Caption><h1>Mở Cửa<br />Tết<span aria-hidden="true">✿</span></h1></div>
      <div className="festival-hud">
        <Button variant="secondary" className="festival-hud-pill" aria-label={`Cấp ${levelOf(state.loc)}, xem Mùa Tết`} onClick={() => go({ screen: "pass" })}><Flower2 size={16} /><span>Cấp {levelOf(state.loc)}</span><Meter value={locIntoLevel(state.loc)} label="Tiến trình cấp" /></Button>
        <div className="flex gap-[var(--vp-space-inline-sm)]">
          <Button variant="secondary" className="festival-hud-pill" aria-label={`${state.turns} lượt chơi, xem thể lệ`} onClick={() => go({ screen: "rules" })}><Ticket size={15} />{state.turns} lượt</Button>
          <Button variant="secondary" className="festival-hud-pill" aria-label={`Chuỗi ${streakOf(state)} ngày`} onClick={() => go({ screen: "pass" })}><Flame size={15} />{streakOf(state)}</Button>
        </div>
      </div>
    </div>
    <div className="festival-map-locations" role="group" aria-label="Năm cửa Tết">
      {doors.map((door, index) => {
        const available = isDoorOpen(door, state.day)
        const complete = doorProgress(state, door).complete
        return <Button key={door.id} variant="secondary" aria-pressed={selectedId === door.id} aria-label={`Chọn cửa ${door.name}${available ? "" : `, mở ngày ${door.opensOn}`}`} className={`festival-location ${selectedId === door.id ? "is-selected" : ""} ${available ? "is-open" : ""}`} style={{ "--map-x": `${locations[index][0]}%`, "--map-y": `${locations[index][1]}%` } as CSSProperties} onClick={() => setSelectedId(door.id)}>
          <span className="festival-location-name">{complete ? <Check size={13} /> : available ? <Map size={13} /> : <LockKeyhole size={12} />}{door.name}</span>
          <span className="festival-location-sub">{available ? complete ? "Đã khám phá" : "Đang mở" : door.opensOn}</span>
        </Button>
      })}
    </div>
    <div className="festival-world-bottom px-[var(--vp-space-card-padding)]">
      {broken && <div className="festival-notice"><Flame size={16} /><span>Chuỗi ngày vừa đứt.</span><Button variant="secondary" size="32" onClick={() => setGameState(current => freezeWeek(current))}>Nối lại chuỗi</Button></div>}
      <Paper className="festival-destination" key={selected.id}>
        <div className="festival-destination-art" aria-hidden="true">{(() => { const Icon = doorIcons[selected.index - 1]; return <Icon size={30} strokeWidth={1.3} /> })()}</div>
        <div className="min-w-0 flex-1"><Caption>Cửa {String(selected.index).padStart(2, "0")} · {open ? `${progress.done}/${progress.total} màn` : `Mở ${selected.opensOn}`}</Caption><h2>{selected.name}</h2><p>{selected.tagline}</p></div>
        <Action onClick={() => go({ screen: "door", door: selected.id })} disabled={!open}>{open ? "Vào cửa" : "Chưa mở"}{open && <ChevronRight size={16} />}</Action>
      </Paper>
      <nav className="festival-dock rounded-28" aria-label="Menu Phố hội">
        {[{ screen: "bag" as const, icon: ShoppingBasket, title: "Túi Lộc", count: state.items.length }, { screen: "pass" as const, icon: Flower2, title: "Mùa Tết", count: pendingBoxes(state).length }, { screen: "codes" as const, icon: Ticket, title: "Mã thưởng", count: codeCount(state) }].map(({ screen, icon: Icon, title, count }) => <Button key={screen} variant="secondary" className="festival-dock-item" onClick={() => go({ screen })}><span className="relative"><Icon size={26} strokeWidth={1.4} />{count > 0 && <Badge variant="warning" className="festival-count">{count}</Badge>}</span><span>{title}</span></Button>)}
      </nav>
    </div>
  </section>
}

function Market({ state, doorId, go }: { state: GameState; doorId: DoorId; go: Navigation }) {
  const door = doorById[doorId]
  const progress = doorProgress(state, door)
  const [selectedIndex, setSelectedIndex] = useState(() => Math.max(0, door.stages.findIndex(stage => !state.doneStages.includes(stage.id))))
  const stage = door.stages[selectedIndex]
  const done = state.doneStages.includes(stage.id)
  const locked = selectedIndex > 0 && !state.doneStages.includes(door.stages[selectedIndex - 1].id)
  const sent = state.realActions.includes(doorId)
  if (!isDoorOpen(door, state.day)) return <section className="festival-page"><Empty icon={LockKeyhole} title={`Mở cửa ngày ${door.opensOn}`}>{door.tagline}</Empty></section>
  return <section className="festival-market" aria-label={`Khám phá ${door.name}`}>
    <Scene market />
    <div className="festival-market-caption px-[var(--vp-space-card-padding)]"><Badge>{door.brand}</Badge><span>{progress.done}/{progress.total} màn đã khám phá</span></div>
    <div className="festival-stations" role="group" aria-label="Các quầy nhiệm vụ">
      {door.stages.map((item, i) => {
        const complete = state.doneStages.includes(item.id)
        const waiting = i > 0 && !state.doneStages.includes(door.stages[i - 1].id)
        return <Button key={item.id} variant="secondary" className={`festival-station ${i === selectedIndex ? "is-selected" : ""}`} aria-label={`Màn ${i + 1}: ${item.title}${complete ? ", đã xong" : waiting ? ", đang khoá" : ""}`} aria-pressed={i === selectedIndex} style={{ "--map-x": `${stageLocations[i][0]}%`, "--map-y": `${stageLocations[i][1]}%` } as CSSProperties} onClick={() => setSelectedIndex(i)}>{complete ? <Check size={18} /> : waiting ? <LockKeyhole size={17} /> : <Gift size={18} />}<span>{i + 1}</span></Button>
      })}
    </div>
    <div className="festival-scene-bottom px-[var(--vp-space-card-padding)]">
      <Paper className="festival-mission" key={stage.id}>
        <Caption>Màn {selectedIndex + 1} / {door.stages.length} · {done ? "Đã hoàn thành" : `+${assumed.locPerStage} Lộc`}</Caption>
        <h2>{stage.title}</h2><p>{stage.task}</p>
        {progress.complete ? <><span className="festival-inline-success"><Check size={17} />Đã khám phá trọn cửa {door.name}</span><p>{door.realAction}</p><Action disabled={sent} onClick={() => setGameState(current => doRealAction(current, doorId))}>{sent ? "Đã gửi nhu cầu" : "Để lại nhu cầu"}</Action><small>Không bắt buộc mua hàng. Chỉ gửi khi bạn đồng ý.</small></> : <Action disabled={done || locked || state.turns < 1} onClick={() => go({ screen: "stage", door: door.id, stage: stage.id })}>{done ? "Đã nhận Lộc" : locked ? "Hoàn thành màn trước" : state.turns < 1 ? "Mai quay lại nhé" : "Bắt đầu khám phá"}{!done && !locked && state.turns > 0 && <ChevronRight size={18} />}</Action>}
      </Paper>
    </div>
  </section>
}

const foods = ["Bánh chưng", "Mứt gừng", "Trà sen", "Hạt dưa", "Giò lụa", "Rượu nếp"]
function ItemIcon({ name }: { name: string }) {
  const food = foods.indexOf(name)
  if (food >= 0) return <span aria-hidden="true" className="festival-food" style={{ backgroundPosition: `${(food % 3) * 50}% ${Math.floor(food / 3) * 100}%` }} />
  const Icon = /trà|nước|rượu|thực|ẩm|mứt|bánh|giò|hạt/i.test(name) ? ShoppingBasket : /thẻ|point|trả|sạc|điện/i.test(name) ? WalletCards : /nhà|căn|phòng|ở|vườn/i.test(name) ? Home : /hoa|mai|xuân|cây/i.test(name) ? Flower2 : Gift
  return <Icon size={32} strokeWidth={1.3} aria-hidden="true" />
}
function Play({ state, doorId, stageId, complete }: { state: GameState; doorId: DoorId; stageId: string; complete: (stage: Stage) => void }) {
  const stage = doorById[doorId].stages.find(item => item.id === stageId)
  const [chosen, setChosen] = useState<readonly string[]>([])
  if (!stage) return <section className="festival-page"><Empty icon={CircleHelp} title="Không tìm thấy màn chơi">Quay lại cửa để tiếp tục khám phá.</Empty></section>
  const done = state.doneStages.includes(stage.id)
  const canFinish = chosen.length === stage.need && state.turns > 0 && !done
  const toggle = (option: string) => setChosen(current => current.includes(option) ? current.filter(item => item !== option) : current.length < stage.need ? [...current, option] : current)
  return <section className={`festival-play ${stage.kind === "find" ? "is-find" : ""}`} aria-label={stage.title}>
    <Scene market />
    {stage.kind === "find" && <div className="festival-find-points" aria-label="Các điểm khám phá">{stage.options.map((option, index) => <Button key={option} variant="secondary" className={`festival-find-point ${chosen.includes(option) ? "is-found" : ""}`} style={{ "--map-x": `${[20, 71, 44, 81, 25, 60][index % 6]}%`, "--map-y": `${[36, 40, 54, 58, 63, 30][index % 6]}%` } as CSSProperties} onClick={() => toggle(option)} aria-pressed={chosen.includes(option)} aria-label={`Khám phá ${option}`}>{chosen.includes(option) ? <Check size={20} /> : <Sparkles size={20} />}<span>{chosen.includes(option) ? option : "Khám phá"}</span></Button>)}</div>}
    <div className="festival-scene-bottom px-[var(--vp-space-card-padding)]">
      <Paper className="festival-mission">
        <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><Caption>{doorById[doorId].name} · +{assumed.locPerStage} Lộc</Caption><Badge>{chosen.length}/{stage.need}</Badge></div>
        <h2>{stage.title}</h2><p>{stage.task}</p>
        {stage.kind === "pick" ? <div className="festival-choices">{stage.options.map(option => <Button key={option} variant="secondary" className={`festival-choice rounded-14 ${chosen.includes(option) ? "is-chosen" : ""}`} aria-pressed={chosen.includes(option)} onClick={() => toggle(option)}><span className="festival-choice-icon"><ItemIcon name={option} /></span><span>{option}</span><span className="festival-choice-radio">{chosen.includes(option) && <Check size={12} />}</span></Button>)}</div> : <div className="festival-found-items" aria-live="polite">{chosen.length > 0 ? chosen.map(item => <Badge key={item} variant="success">{item}</Badge>) : <span>Chạm những điểm sáng trong phố để khám phá.</span>}</div>}
        <Action disabled={!canFinish} onClick={() => complete(stage)}>{done ? "Đã hoàn thành" : state.turns < 1 ? "Hết lượt hôm nay" : canFinish ? `Nhận ${assumed.locPerStage} Lộc` : `Chọn đủ ${stage.need}`}{canFinish && <Sparkles size={18} />}</Action>
        <small>Vật phẩm nhận được: {stage.item}</small>
      </Paper>
    </div>
  </section>
}

function Reward({ state, view, go }: { state: GameState; view: View; go: Navigation }) {
  const stage = doors.flatMap(door => door.stages).find(item => item.id === view.stage)
  const level = view.level
  const opened = level !== undefined && state.openedBoxes.includes(level)
  const box = level !== undefined ? boxReward(level) : undefined
  const hasBox = level !== undefined && pendingBoxes(state).includes(level)
  return <section className="festival-reward" aria-label="Phần thưởng">
    <Scene market softened />
    <div className="festival-reward-heading px-[var(--vp-space-card-padding)]"><Caption>{stage ? "Một chút Lộc, thêm niềm vui" : `Hộp Lộc · Cấp ${level}`}</Caption><h1>{hasBox ? "Lộc đang đợi!" : "Lộc đến nhà!"}</h1>{stage && <span className="festival-reward-points">+{assumed.locPerStage} Lộc</span>}<div className="festival-reward-track"><span>Cấp {levelOf(state.loc)}</span><Meter value={locIntoLevel(state.loc)} label="Lộc tích lũy trong cấp" /><span>{locIntoLevel(state.loc)}/{assumed.locPerLevel}</span></div></div>
    <div className={`festival-reward-object ${opened ? "is-opened" : ""}`}><Image src={`/vinclub/tet-2027/kit/box-${opened || !hasBox ? "open" : "closed"}.png`} alt={hasBox ? "Hộp Lộc chờ mở" : "Hộp Lộc đã mở"} width={270} height={270} priority /><span className="festival-reward-sparkle"><Flower2 size={48} strokeWidth={1} /></span></div>
    <div className="festival-scene-bottom px-[var(--vp-space-card-padding)]"><Paper className="festival-mission"><div className="festival-earned"><span className="festival-seal"><ItemIcon name={opened && box ? box.label : stage?.item ?? "Hộp Lộc"} /></span><div><Caption>{opened && box ? box.kind === "voucher" ? "Voucher nhận từ hộp" : "Vật phẩm nhận từ hộp" : "Vật phẩm sưu tập"}</Caption><h2>{opened && box ? box.label : stage?.item ?? `Hộp Lộc cấp ${level}`}</h2><span className="festival-inline-success"><Check size={15} />{hasBox ? "Lên cấp! Có thêm một Hộp Lộc." : "Đã thêm vào Túi Lộc"}</span></div></div>{hasBox ? <Action onClick={() => setGameState(current => openBox(current, level!))}>Mở Hộp Lộc<Gift size={18} /></Action> : <Action onClick={() => go({ screen: "hub" })}>Về phố hội<ChevronRight size={18} /></Action>}{stage && <Button variant="secondary" size="32" onClick={() => go({ screen: "door", door: view.door })}>Tiếp tục khám phá {view.door ? doorById[view.door].name : "cửa"}</Button>}</Paper></div>
  </section>
}

function Season({ state, go }: { state: GameState; go: Navigation }) {
  const level = levelOf(state.loc)
  return <section className="festival-page"><div className="festival-page-intro"><Caption>15/01 – 25/02/2027</Caption><h1>Mùa Tết<br />đầy Lộc.</h1><p>Mỗi ngày một khám phá. Mỗi cấp một niềm vui.</p></div><Paper className="festival-progress-card"><div className="flex items-center justify-between"><h2>Cấp {level}</h2><Flower2 size={28} /></div><Meter value={locIntoLevel(state.loc)} label="Lộc tới cấp sau" /><p>{locIntoLevel(state.loc)}/{assumed.locPerLevel} Lộc tới cấp sau · tổng {state.loc} Lộc</p></Paper>
    {pendingBoxes(state).length > 0 && <div className="festival-section"><h2>Quà đang đợi</h2>{pendingBoxes(state).map(n => <Button variant="secondary" className="festival-list-action" key={n} onClick={() => go({ screen: "reward", level: n })}><Gift size={21} /><span>Hộp Lộc cấp {n}</span><ChevronRight size={16} /></Button>)}</div>}
    <div className="festival-section"><h2>Hành trình 30 cấp</h2><div className="festival-levels">{Array.from({ length: assumed.maxLevel }, (_, i) => i + 1).map(n => <span key={n} className={`festival-level ${n <= level ? "is-earned" : ""} ${[10,20,30].includes(n) ? "is-milestone" : ""}`} aria-label={`Cấp ${n}${n <= level ? ", đã đạt" : ""}`}>{[10,20,30].includes(n) ? <Ticket size={18} /> : n}</span>)}</div><p>Cấp 10, 20 và 30: mỗi mốc nhận 1 mã dự thưởng.</p></div>
    <div className="festival-section"><h2>Năm cửa, một mùa Tết</h2>{doors.map((door, index) => { const Icon = doorIcons[index]; const p = doorProgress(state, door); return <Button variant="secondary" key={door.id} className="festival-list-action" onClick={() => go({ screen: "door", door: door.id })}><Icon size={22} /><span>{door.name}<small>{isDoorOpen(door, state.day) ? `${p.done}/${p.total} màn` : `Mở ${door.opensOn}`}</small></span>{p.complete ? <Check size={18} /> : <ChevronRight size={16} />}</Button> })}</div>
    <div className="festival-section"><h2>Chuỗi ngày</h2><Paper className="festival-progress-card"><div className="flex items-center gap-[var(--vp-space-inline-md)]"><Flame size={22} /><h3>{streakOf(state)} ngày khám phá</h3></div><p>Tuần hợp lệ khi chơi đủ {assumed.daysForValidWeek} ngày (giả định chờ chốt).</p>{streakBroken(state) && <Action secondary onClick={() => setGameState(current => freezeWeek(current))}>Nối lại chuỗi · một lần mỗi tuần</Action>}</Paper></div>
  </section>
}
function Collection({ state, go }: { state: GameState; go: Navigation }) {
  const vouchers = state.openedBoxes.map(n => ({ ...boxReward(n), n })).filter(r => r.kind === "voucher")
  const boxItems = state.openedBoxes.map(boxReward).filter(r => r.kind === "item").map(r => r.label)
  const items = [...state.items, ...boxItems]
  return <section className="festival-page"><div className="festival-page-intro"><Caption>Bộ sưu tập của bạn</Caption><h1>Gói ghém<br />niềm vui.</h1><p>{items.length} vật phẩm mang về từ phố hội.</p></div>{items.length === 0 ? <><Empty icon={ShoppingBasket} title="Túi Lộc đang chờ">Khám phá một màn chơi để mang món quà đầu tiên về nhà.</Empty><Action onClick={() => go({ screen: "hub" })}>Dạo phố nhận Lộc</Action></> : <div className="festival-collection">{items.map(item => <Paper key={item} className="festival-collectible"><span className="festival-collectible-art"><ItemIcon name={item} /></span><span>{item}</span><Check size={14} /></Paper>)}</div>}<div className="festival-section"><h2>Voucher của bạn</h2>{vouchers.length ? vouchers.map(v => <Paper key={v.n} className="festival-voucher"><Ticket size={28} /><div><h3>{v.label}</h3><p>Điều kiện và nơi dùng hiện trong VinClub.</p></div><Badge>Chưa dùng</Badge></Paper>) : <Empty icon={Ticket} title="Quà từ Hộp Lộc">Lên cấp và mở Hộp Lộc để khám phá voucher.</Empty>}<p>Voucher theo tệp và hạn mức. Phần thưởng hộp hiện là dữ liệu demo.</p></div></section>
}
function Tickets({ state, go }: { state: GameState; go: Navigation }) {
  const earned = earnedCodes(state)
  return <section className="festival-page"><div className="festival-page-intro"><Caption>Hẹn ngày 26/02/2027</Caption><h1>Tết thêm<br />hy vọng.</h1><p>Mỗi mã là một cơ hội trong lượt quay 27 giải lớn.</p></div><Paper className="festival-ticket-summary"><Ticket size={40} strokeWidth={1.2} /><strong>{codeCount(state)}<span>/8 mã</span></strong><p>Số mã đã nhận</p></Paper><div className="festival-section"><h2>Tám cơ hội của bạn</h2><div className="festival-ticket-grid">{codeSlots.map((slot, i) => <Paper key={slot.id} className={`festival-ticket ${earned[slot.id] ? "is-earned" : ""}`}><span>{earned[slot.id] ? <Check size={18} /> : <LockKeyhole size={16} />}<small>{String(i + 1).padStart(2,"0")}</small></span><h3>{slot.condition}</h3><p>{earned[slot.id] ? "Đã có mã" : slot.group}</p></Paper>)}</div></div><Action onClick={() => go({ screen: "draw" })}>Xem lịch quay thưởng<ChevronRight size={18} /></Action><Button variant="secondary" onClick={() => go({ screen: "rules" })}>Giải thưởng và thể lệ</Button></section>
}
function Rules() {
  return <section className="festival-page"><div className="festival-page-intro"><Caption>Mở Cửa Tết · VinClub</Caption><h1>Một mùa Tết.<br />27 niềm vui lớn.</h1><p>Tham gia miễn phí, không bắt buộc mua hàng.</p></div><div className="festival-section"><h2>27 giải lớn</h2>{prizes.map((prize, i) => { const Icon = [Home, WalletCards, Flower2][i]; return <Paper key={prize.name} className="festival-prize"><span className="festival-seal"><Icon size={28} /></span><div><Caption>{prize.count} giải</Caption><h3>{prize.name}</h3><p>Giá trị kế hoạch {prize.value}</p></div></Paper> })}</div><div className="festival-section"><h2>Cách khám phá phố hội</h2>{["Chọn cửa đang mở, khám phá các màn trong cửa.", `Hoàn thành một màn nhận ${assumed.locPerStage} Lộc và một vật phẩm.`, "Tích Lộc lên cấp, mở Hộp Lộc và giữ chuỗi ngày.", "Nhận tối đa 8 mã từ cấp, năm cửa, tuần hợp lệ và hoạt động hai tháng."].map((s, i) => <div className="festival-rule" key={s}><span>{i+1}</span><p>{s}</p></div>)}</div><div className="festival-section"><h2>Lịch mở năm cửa</h2>{doors.map(d => <div className="festival-row" key={d.id}><span>{d.name}</span><strong>{d.opensOn}</strong></div>)}<div className="festival-row"><span>Kết thúc</span><strong>25/02/2027</strong></div><div className="festival-row"><span>Quay thưởng</span><strong>26/02/2027</strong></div></div><div className="festival-section"><h2>Quyền lợi và sự đồng ý</h2><p>Voucher theo tệp và hạn mức. Chỉ chuyển nhu cầu tư vấn khi bạn yêu cầu và đồng ý chia sẻ dữ liệu. Mua hàng hay nạp tiền không làm tăng số mã.</p><p>Mức Lộc, lượt/ngày, điều kiện tuần hợp lệ và phần thưởng hộp đang là giả định cho bản trải nghiệm. Tên thương hiệu theo poster; PRD khác ở cửa 03 và 04, chờ chốt.</p></div></section>
}
function Draw({ state, go }: { state: GameState; go: Navigation }) {
  return <section className="festival-page"><div className="festival-page-intro"><Caption>26/02/2027</Caption><h1>Hẹn một ngày<br />may mắn.</h1><p>{state.day >= assumed.campaignDays ? "Chiến dịch đã kết thúc. Kết quả sẽ hiện sau khi quay, kèm cách nhận giải." : `Còn ${assumed.campaignDays - state.day} ngày. Tích mã tới ${dateOfDay(assumed.campaignDays)}.`}</p></div><Paper className="festival-ticket-summary"><Trophy size={44} strokeWidth={1.2} /><strong>{codeCount(state)}<span>/8 mã</span></strong><p>Đã sẵn sàng cho lượt quay</p></Paper><Action onClick={() => go({ screen: "codes" })}>Xem mã của tôi</Action></section>
}

export default function Festival() {
  const state = useSyncExternalStore(subscribeGame, getGameState, getServerGameState)
  const [history, setHistory] = useState<readonly View[]>([{ screen: "hub" }])
  const view = history[history.length - 1]
  const content = useRef<HTMLElement>(null)
  const sceneScreen = ["hub", "door", "stage", "reward"].includes(view.screen)
  const go = useCallback<Navigation>(next => setHistory(current => next.screen === "hub" ? [next] : [...current, next]), [])
  const back = () => setHistory(current => current.length > 1 ? current.slice(0,-1) : [{screen:"hub"}])
  useEffect(() => { document.title = `${titles[view.screen]} · Mở Cửa Tết`; content.current?.scrollTo({ top:0 }) }, [view])
  const complete = (stage: Stage) => {
    if (state.doneStages.includes(stage.id) || state.turns < 1) return
    const next = finishStage(state, stage.id, stage.item)
    setGameState(next)
    const box = pendingBoxes(next).find(n => !pendingBoxes(state).includes(n))
    go({ screen: "reward", door: view.door, stage: stage.id, level: box })
  }
  const title = view.door && ["door","stage"].includes(view.screen) ? doorById[view.door].name : titles[view.screen]
  return <div className="festival-preview" data-tet="2027" data-festival="2027" lang="vi"><div className="festival-preview-label"><Flower2 size={15} /><span>VINCLUB</span><span>PHỐ HỘI TẾT · 2027</span></div><DeviceFrameSurface profile="festival-bezel" className="festival-device"><DeviceFrameSurface profile="festival-display" className={`festival-app ${sceneScreen ? "has-scene" : "has-paper"}`}>
    <header className={`festival-header ${view.screen === "hub" ? "is-world" : ""}`}><StatusBar transparent os="dynamic-island" />{view.screen !== "hub" && <div className="festival-navbar px-[var(--vp-space-card-padding)]"><Round label="Quay lại" onClick={back}><ChevronLeft size={23} /></Round><span className="festival-navbar-title">{title}</span>{sceneScreen && view.screen !== "reward" ? <Button variant="secondary" className="festival-hud-pill" aria-label="Xem Mùa Tết" onClick={() => go({ screen:"pass" })}><Flower2 size={16} />Cấp {levelOf(state.loc)}</Button> : <Round label="Về phố hội" onClick={() => go({screen:"hub"})}><Home size={20} /></Round>}</div>}</header>
    <main ref={content} className={`festival-main ${sceneScreen ? "is-scene" : "is-scroll"}`} key={`${view.screen}-${view.door ?? ""}-${view.stage ?? ""}-${view.level ?? ""}`}>
      {view.screen === "hub" && <WorldMap state={state} go={go} />}
      {view.screen === "door" && view.door && <Market state={state} doorId={view.door} go={go} />}
      {view.screen === "stage" && view.door && view.stage && <Play state={state} doorId={view.door} stageId={view.stage} complete={complete} />}
      {view.screen === "reward" && <Reward state={state} view={view} go={go} />}
      {view.screen === "pass" && <Season state={state} go={go} />}
      {view.screen === "bag" && <Collection state={state} go={go} />}
      {view.screen === "codes" && <Tickets state={state} go={go} />}
      {view.screen === "rules" && <Rules />}
      {view.screen === "draw" && <Draw state={state} go={go} />}
    </main><footer className="festival-home"><HomeIndicator transparent /></footer>
  </DeviceFrameSurface></DeviceFrameSurface><details className="festival-demo"><summary>Bản trải nghiệm · Ngày {state.day} / {assumed.campaignDays}</summary><div><Button variant="secondary" size="32" onClick={() => setGameState(current => nextDay(current))} disabled={state.day >= assumed.campaignDays}>Sang ngày tiếp theo</Button><Button variant="secondary" size="32" onClick={() => { setGameState(initialState); go({screen:"hub"}) }}>Chơi lại từ đầu</Button></div><p>Dữ liệu chỉ lưu trên thiết bị. Không có giao dịch thật.</p></details></div>
}
