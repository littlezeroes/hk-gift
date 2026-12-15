"use client"

/**
 * Style chuẩn cho mọi màn của game Mở Cửa Tết.
 * Màn mới KHÔNG tự đặt khoảng cách, radius hay cách vẽ tiến trình — import từ đây.
 * Nhịp: Section variant="page" lo pt-24/pb-24 + px-16; trong khối dùng gap 16 → 12 → 8.
 */

import type { ReactNode } from "react"
import Image from "next/image"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { Chip } from "@vinpay/components/ui/chip"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { GameBar, HudPill, KitIcon } from "./_kit"
import {
  assumed, codeSlots, dateOfDay, doorProgress, doors, earnedCodes, isDoorOpen,
  levelOf, locIntoLevel, pendingBoxes, streakOf, weekOf,
  type Door, type GameState,
} from "./_game"

/** Khoảng cách dùng lại — không viết số lẻ trong màn. */
export const stack = {
  page: "gap-[var(--vp-space-item-gap)]",
  block: "gap-[var(--vp-space-inline-lg)]",
  tight: "gap-[var(--vp-space-inline-md)]",
} as const

/** Nhắc đây là bản trải nghiệm, không có giao dịch thật. */
export function DemoNote({ children = "Dữ liệu minh họa. Bản trải nghiệm không thực hiện giao dịch thật." }: { children?: ReactNode }) {
  return <p className="typo-body-xs text-foreground-secondary">{children}</p>
}

/** Nhãn cho con số chưa có trong poster hay PRD. */
export function Assumed({ children }: { children: ReactNode }) {
  return <span className="typo-caption-2xs text-foreground-warning">{children}</span>
}

/* ── Thanh mùa Tết — luật 03: một thanh xuyên suốt làm xương sống ─────── */

export function SeasonBar({ state, onOpen }: { state: GameState; onOpen: () => void }) {
  const level = levelOf(state.loc)
  const into = locIntoLevel(state.loc)
  const pending = pendingBoxes(state).length
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full shrink-0 px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] text-left bg-secondary"
      aria-label="Mở Thanh mùa Tết"
    >
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
        <div className="flex items-baseline gap-[var(--vp-space-inline-md)]">
          <span className="typo-title-s text-foreground">Cấp {level}</span>
          <span className="flex-1 typo-caption-m text-foreground-secondary tabular-nums">
            {into}/{assumed.locPerLevel} Lộc
          </span>
          {pending > 0 && <Badge variant="warning" dot>{pending} Hộp Lộc chờ mở</Badge>}
        </div>
        <LevelTrack level={level} />
      </div>
    </button>
  )
}

/** Đường 30 cấp với ba cổng vé vàng ở mốc 10 · 20 · 30. */
export function LevelTrack({ level, tall = false }: { level: number; tall?: boolean }) {
  const pct = Math.min(100, ((level - 1) / (assumed.maxLevel - 1)) * 100)
  return (
    <div className={`relative w-full ${tall ? "h-[14px]" : "h-[8px]"}`}>
      <div className="absolute inset-0 rounded-full bg-tertiary" />
      <div className="absolute inset-y-0 left-0 rounded-full bg-brand" style={{ width: `${pct}%` }} />
      {[10, 20, 30].map(gate => (
        <span
          key={gate}
          className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 ${tall ? "size-[18px]" : "size-[12px]"} ${
            level >= gate ? "border-brand bg-[var(--vc-gold)]" : "border-border bg-background"
          }`}
          style={{ left: `${((gate - 1) / (assumed.maxLevel - 1)) * 100}%` }}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

/* ── Chuỗi ngày — luật 04: thẻ đóng băng phải nhìn thấy được ──────────── */

export function StreakStrip({ state, onFreeze }: { state: GameState; onFreeze: () => void }) {
  const week = weekOf(state.day)
  const firstDayOfWeek = (week - 1) * 7 + 1
  const frozen = state.frozenWeeks.includes(week)
  const streak = streakOf(state)
  return (
    <Section variant="page" paddingTop={false} paddingBottom={false} contentClassName={stack.tight}>
      <div className="flex items-center gap-[var(--vp-space-inline-md)]">
        <div className="flex flex-1 gap-[var(--vp-space-inline-sm)]" role="img" aria-label={`Chuỗi ${streak} ngày`}>
          {Array.from({ length: 7 }, (_, i) => {
            const day = firstDayOfWeek + i
            const played = state.playedDays.includes(day)
            const future = day > state.day
            return (
              <span
                key={day}
                className={`size-[10px] rounded-full ${
                  played ? "bg-brand" : future ? "bg-tertiary" : "bg-border"
                }`}
              />
            )
          })}
        </div>
        <span className="typo-caption-m text-foreground-secondary tabular-nums">Chuỗi {streak} ngày</span>
      </div>
      <div className="flex items-center gap-[var(--vp-space-inline-md)]">
        <span className="typo-caption-s text-foreground-tertiary">Tuần {week} · ngày {dateOfDay(state.day)}</span>
        <span className="flex-1" />
        <Chip selected={frozen} onPress={frozen ? undefined : onFreeze} disabled={frozen}>
          {frozen ? "Đã đóng băng tuần này" : "Băng Lộc ×1"}
        </Chip>
      </div>
    </Section>
  )
}

/* ── Lớp HUD của sảnh — luật 01: UI nổi trên tranh, không chiếm thành dải ─ */

const KIT = "/vinclub/tet-2027/kit"

/** Thẻ cấp ở góc trái. Bấm vào mở Thanh mùa Tết. */
export function HudSeason({ state, onOpen }: { state: GameState; onOpen: () => void }) {
  const level = levelOf(state.loc)
  const pct = (locIntoLevel(state.loc) / assumed.locPerLevel) * 100
  return (
    <button type="button" onClick={onOpen} aria-label="Mở Thanh mùa Tết" className="tet-pill flex items-center gap-[var(--vp-space-inline-md)]">
      <span className="typo-caption-s-caps font-semibold tabular-nums">Cấp {level}</span>
      <span className="block w-[76px]">
        <GameBar percent={pct} height={10} />
      </span>
    </button>
  )
}

/** Thẻ lượt ở góc phải. */
export function HudTurns({ state }: { state: GameState }) {
  return (
    <HudPill icon={<KitIcon name="turn" size={16} />}>
      <span aria-hidden="true">{state.turns}</span>
      <span className="sr-only">Còn {state.turns} lượt chơi hôm nay</span>
    </HudPill>
  )
}

/** Một cổng đứng trên bệ đá trong tranh. Ba trạng thái là ba bức vẽ riêng. */
export function Gate({
  door, state, suggested, onPress,
}: { door: Door; state: GameState; suggested: boolean; onPress: () => void }) {
  const open = isDoorOpen(door, state.day)
  const { done, total, complete } = doorProgress(state, door)
  const art = !open ? "gate-locked" : complete ? "gate-done" : "gate-open"
  return (
    <button
      type="button"
      onClick={open ? onPress : undefined}
      disabled={!open}
      aria-label={open ? `Vào cửa ${door.name}` : `Cửa ${door.name} mở ngày ${door.opensOn}`}
      className="relative flex min-w-0 flex-1 flex-col items-center gap-[var(--vp-space-detail-gap)]"
    >
      {suggested && (
        <span className="tet-pill absolute -top-[var(--vp-space-stack-sm)] z-10 px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-2xs">
          Hôm nay
        </span>
      )}
      <Image
        src={`${KIT}/${art}.png`}
        alt=""
        width={180}
        height={240}
        className={`h-[92px] w-auto object-contain ${suggested ? "scale-[1.14]" : ""}`}
      />
      <span className="tet-on-art typo-caption-s">{door.name}</span>
      <span className="tet-on-art typo-caption-2xs tabular-nums">
        {open ? `${done}/${total}` : door.opensOn}
      </span>
    </button>
  )
}

/** Chuỗi ngày, gọn một chip. Bảy chấm của tuần nằm trong sheet, không ở mặt tiền. */
export function HudStreak({ state, onOpen }: { state: GameState; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} aria-label={`Chuỗi ${streakOf(state)} ngày, xem chi tiết`} className="tet-pill flex items-center gap-[var(--vp-space-inline-sm)]">
      <KitIcon name="flame" size={16} />
      <span className="typo-caption-s-caps font-semibold tabular-nums">{streakOf(state)}</span>
    </button>
  )
}

/**
 * Hàng chỉ số trên đầu sảnh: ĐÚNG ba chỉ số, một dòng.
 *
 * Thẻ giữ chuỗi từng nằm ở đây và đó là lỗi IA: ba chip kia trả lời "tôi đang ở đâu",
 * còn nó là một vật phẩm tiêu được, tức là một hành động. Lại hiện cả lúc chuỗi đang
 * đẹp nên 90% thời gian nó vô nghĩa và không ai đoán được nó làm gì. Giờ nó chỉ xuất
 * hiện đúng lúc chuỗi đứt, dưới dạng một nút nói đúng việc: "Nối lại chuỗi".
 */
export function HudBar({
  state, onOpenPass, onOpenStreak,
}: { state: GameState; onOpenPass: () => void; onOpenStreak: () => void }) {
  return (
    <div className="flex items-center gap-[var(--vp-space-inline-md)]">
      <HudSeason state={state} onOpen={onOpenPass} />
      <span className="flex-1" />
      <HudTurns state={state} />
      <HudStreak state={state} onOpen={onOpenStreak} />
    </div>
  )
}

/** Chuỗi vừa đứt và tuần này còn lượt nối: hỏi ngay, không bắt đi tìm vật phẩm. */
export function streakBroken(state: GameState) {
  return state.day > 1
    && streakOf(state) === 0
    && !state.frozenWeeks.includes(weekOf(state.day))
    && state.playedDays.length > 0
}

/* ── Mã dự thưởng — luật 05: vé là vật phẩm, không phải con số ────────── */

export function TicketSlot({ slot, earned }: { slot: (typeof codeSlots)[number]; earned: boolean }) {
  return (
    <div
      className={`flex min-h-[92px] flex-col justify-between rounded-14 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding-compact)] ${
        earned ? "bg-brand text-brand-foreground" : "bg-secondary"
      }`}
    >
      <span className={`typo-caption-2xs ${earned ? "text-brand-foreground" : "text-foreground-tertiary"}`}>
        {slot.group}
      </span>
      <span className={`typo-caption-s ${earned ? "text-brand-foreground" : "text-foreground-secondary"}`}>
        {earned ? "Đã có mã" : slot.condition}
      </span>
    </div>
  )
}

export function CodeSummary({ state }: { state: GameState }) {
  const earned = earnedCodes(state)
  const count = Object.values(earned).filter(Boolean).length
  return (
    <div className="grid grid-cols-2 gap-[var(--vp-space-inline-md)]">
      {codeSlots.map(slot => <TicketSlot key={slot.id} slot={slot} earned={earned[slot.id]} />)}
      <p className="col-span-2 typo-caption-m text-foreground-secondary tabular-nums">
        {count}/8 mã · quay thưởng 26/02/2027
      </p>
    </div>
  )
}

/* ── Dùng chung ──────────────────────────────────────────────────────── */

/** Hàng nhãn — giá trị trong card chi tiết. */
export function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]">
      <span className="typo-body-s text-foreground-secondary">{label}</span>
      <span className="min-w-0 text-right typo-title-xs">{value}</span>
    </div>
  )
}

/** Tổng quan tiến trình cả chiến dịch, dùng ở Thanh mùa Tết và Thể lệ. */
export function DoorChecklist({ state }: { state: GameState }) {
  return (
    <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
      {doors.map(door => {
        const { done, total, complete } = doorProgress(state, door)
        const open = isDoorOpen(door, state.day)
        return (
          <div key={door.id} className="flex items-center gap-[var(--vp-space-inline-md)]">
            <span className="flex-1 typo-body-s text-foreground">
              {String(door.index).padStart(2, "0")} · {door.name}
            </span>
            {complete
              ? <Badge variant="success">Xong</Badge>
              : open
                ? <span className="typo-caption-m text-foreground-secondary tabular-nums">{done}/{total}</span>
                : <span className="typo-caption-m text-foreground-tertiary">Mở {door.opensOn}</span>}
          </div>
        )
      })}
    </div>
  )
}
