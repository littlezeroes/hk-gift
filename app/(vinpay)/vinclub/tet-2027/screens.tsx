"use client"

/** Chín màn của game Mở Cửa Tết. Mọi khoảng cách và tiến trình lấy từ `_style`. */

import { useState } from "react"
import HubScene from "./hub-scene"
import Image from "next/image"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { Chip } from "@vinpay/components/ui/chip"
import { Check } from "lucide-react"
import { PaymentInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import {
  assumed, boxReward, codeCount, codeSlots, dateOfDay, doorById, doorProgress, doors,
  earnedCodes, isDoorOpen, levelOf, locIntoLevel, pendingBoxes, prizes, suggestedDoor,
  type DoorId, type GameState, type Screen, type Stage,
} from "./_game"
import {
  Assumed, CodeSummary, DemoNote, DoorChecklist, HudBar, LevelTrack, Row, stack,
  streakBroken,
} from "./_style"
import { PaymentGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { HomeIndicator } from "@vinpay/components/ui/device"
import { dockItem, GameButton, GameTitle } from "./_kit"

/** Ảnh Dê Lộc — đổi một dòng này là đổi hướng tạo hình cả game. */
const DE_LOC = "/vinclub/tet-2027/de-loc.png"

export interface GameApi {
  state: GameState
  go: (screen: Screen, params?: { door?: DoorId; stage?: string; level?: string }) => void
  playStage: (stage: Stage) => void
  openBox: (level: number) => void
  freeze: () => void
  realAction: (door: DoorId) => void
  advanceDay: () => void
}

/* ── 01 · Sảnh Tết ───────────────────────────────────────────────────── */

export function Hub({ api }: { api: GameApi }) {
  const { state, go } = api
  const suggested = suggestedDoor(state)
  const outOfTurns = state.turns < 1
  const broken = streakBroken(state)
  const [lockedHint, setLockedHint] = useState<string | null>(null)

  /* Thứ tự đọc: tên chiến dịch → linh vật → năm cửa → nút chơi → thanh dưới.
     Nút chính nằm ngay dưới dãy cửa, không dính đáy màn — đáy là thanh lối vào. */
  return (
    <div className="relative flex h-full min-h-[680px] flex-col">
      {/* 1 · Header */}
      <div className="flex flex-col gap-[var(--vp-space-item-gap-compact)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)]">
        <GameTitle sub="Khám phá 5 cửa · 15/01 – 25/02">Mở Cửa Tết</GameTitle>
        <HudBar state={state} onOpenPass={() => go("pass")} onOpenStreak={() => go("pass")} />
      </div>

      <div className="relative mt-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)]">
        <p className="tet-pill mx-auto w-fit max-w-[340px] typo-caption-s" role="status">
          {lockedHint ?? (broken
            ? "Chuỗi ngày của bạn vừa đứt. Nối lại không?"
            : outOfTurns
              ? "Đã hết lượt hôm nay. Lượt chơi mới được cấp vào {chờ data}."
              : suggested
                ? `Cửa đề xuất: ${suggested.name}`
                : "Đã hoàn thành 5 cửa. Quay thưởng ngày 26/02/2027.")}
        </p>
      </div>
      <HubScene
        state={state}
        suggestedId={suggested?.id}
        onPressGate={id => go("door", { door: id })}
        onPressLocked={id => setLockedHint(`Cửa ${doorById[id].name} mở ngày ${doorById[id].opensOn}.`)}
      />

      {/* 4 · Nút chơi. Lời mời nối chuỗi chen lên trước khi chuỗi vừa đứt. */}
      <div className="flex flex-col gap-[var(--vp-space-item-gap-compact)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
        {broken && (
          <GameButton tone="glow" sub="Tuần này còn 1 lần" onPress={api.freeze}>
            Nối lại chuỗi
          </GameButton>
        )}
        {outOfTurns ? (
          <GameButton tone="secondary" className="w-full" onPress={api.advanceDay}>
            Sang ngày mai · còn {assumed.campaignDays - state.day} ngày
          </GameButton>
        ) : (
          <GameButton
            className="w-full"
            disabled={!suggested}
            onPress={() => suggested && go("door", { door: suggested.id })}
          >
            Chơi hôm nay · {state.turns} lượt
          </GameButton>
        )}
      </div>

      {/* 5 · Thanh lối vào: [VSP] GlassBar của DLS, số đi kèm là badge trên icon */}
      <div className="mt-auto flex justify-center px-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-stack-sm)] pt-[var(--vp-space-section-gap)]">
        <GlassBar
          className="absolute bottom-[calc(var(--vp-space-section-group-gap)_+_var(--vp-space-detail-gap))]"
          activeItem="hub"
          items={[
            dockItem({ icon: "gate", label: "Sảnh", value: "hub", srLabel: "Sảnh Tết" }),
            dockItem({ icon: "pouch", label: "Túi Lộc", value: "bag",
              count: String(state.items.length),
              srLabel: `Túi Lộc, ${state.items.length} vật phẩm trang trí` }),
            dockItem({ icon: "ticket", label: "Mã thưởng", value: "codes",
              count: `${codeCount(state)}/8`,
              srLabel: `Mã dự thưởng, đã nhận ${codeCount(state)} trên tối đa 8` }),
            dockItem({ icon: "scroll", label: "Thể lệ", value: "rules",
              count: "27", srLabel: "Thể lệ và giải thưởng, 27 giải lớn" }),
          ]}
          onItemChange={next => next !== "hub" && go(next as Screen)}
        />
        <HomeIndicator transparent />
      </div>
    </div>
  )
}

/* ── 02 · Cửa ────────────────────────────────────────────────────────── */

export function DoorScreen({ api, doorId }: { api: GameApi; doorId: DoorId }) {
  const { state, go } = api
  const door = doorById[doorId]
  const { done, total, complete } = doorProgress(state, door)
  const didReal = state.realActions.includes(door.id)

  if (!isDoorOpen(door, state.day)) {
    return (
      <Section variant="page" contentClassName={stack.block}>
        <InformMessage hierarchy="warning" body={`Cửa này mở ngày ${door.opensOn}.`} />
        <p className="typo-body-m text-foreground-secondary">{door.tagline}</p>
      </Section>
    )
  }

  return (
    <>
      <Section variant="page" paddingBottom={false} contentClassName={stack.tight}>
        <Badge className="self-start">{door.brand}</Badge>
        <p className="typo-body-m text-foreground-secondary">{door.tagline}</p>
        <span className="typo-caption-m text-foreground-secondary tabular-nums">{done}/{total} màn</span>
      </Section>

      <Section variant="page" title="Các màn" contentClassName={stack.block}>
        {door.stages.map((stage, i) => {
          const stageDone = state.doneStages.includes(stage.id)
          const locked = i > 0 && !state.doneStages.includes(door.stages[i - 1].id)
          return (
            <button
              key={stage.id}
              type="button"
              disabled={stageDone || locked || state.turns < 1}
              onClick={() => go("stage", { door: door.id, stage: stage.id })}
              className="flex items-start gap-[var(--vp-space-inline-lg)] text-left disabled:opacity-55"
            >
              <span className="typo-title-xs text-foreground-secondary tabular-nums">{i + 1}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-detail-gap)]">
                <span className="typo-title-xs">{stage.title}</span>
                <span className="typo-body-s text-foreground-secondary">{stage.task}</span>
              </span>
              {stageDone
                ? <Badge variant="success">Xong</Badge>
                : locked
                  ? <span className="typo-caption-m text-foreground-tertiary">Khoá</span>
                  : <span className="typo-caption-m text-foreground-secondary tabular-nums">+{assumed.locPerStage} Lộc</span>}
            </button>
          )
        })}
        {state.turns < 1 && <InformMessage hierarchy="warning" body="Hết lượt hôm nay. Mai quay lại để giữ chuỗi." />}
      </Section>

      <Section variant="page" title="Bộ sưu tập của cửa" paddingTop={false} contentClassName="flex-row flex-wrap gap-[var(--vp-space-inline-md)]">
        {door.stages.map(stage => (
          <Chip
            key={stage.id}
            disabled
            icon={state.items.includes(stage.item) ? <Check size={14} /> : undefined}
            className={state.items.includes(stage.item) ? "text-foreground-brand" : "text-foreground-tertiary"}
          >
            {stage.item}
          </Chip>
        ))}
      </Section>

      {/* Luật 06 — mỗi cửa kết ở một hành động thật, không khoá sau giao dịch. */}
      <Section variant="page" paddingTop={false} contentClassName={stack.block}>
        <Section title="Hành động thật">
          <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
            <p className="typo-body-s text-foreground">{door.realAction}</p>
            <p className="typo-body-xs text-foreground-secondary">
              Không bắt buộc. Phần thưởng trong game không phụ thuộc vào việc này.
            </p>
            <Button
              variant={complete ? "primary" : "secondary"}
              disabled={didReal}
              onClick={() => api.realAction(door.id)}
            >
              {didReal ? "Đã gửi nhu cầu" : "Để lại nhu cầu"}
            </Button>
          </div>
        </Section>
      </Section>
    </>
  )
}

/* ── 03 · Màn chơi ───────────────────────────────────────────────────── */

export function StageScreen({ api, doorId, stageId }: { api: GameApi; doorId: DoorId; stageId: string }) {
  const door = doorById[doorId]
  const stage = door.stages.find(s => s.id === stageId)
  const [chosen, setChosen] = useState<readonly string[]>([])

  if (!stage) return <Section variant="page"><InformMessage hierarchy="error" body="Không tìm thấy màn này." /></Section>

  const enough = chosen.length >= stage.need
  const toggle = (option: string) =>
    setChosen(current =>
      current.includes(option)
        ? current.filter(item => item !== option)
        : current.length >= stage.need ? current : [...current, option]
    )

  return (
    <>
      <Section variant="page" paddingBottom={false} contentClassName={stack.tight}>
        <Badge className="self-start">{door.name}</Badge>
        <h2 className="typo-title-l">{stage.title}</h2>
        <p className="typo-body-m text-foreground-secondary">{stage.task}</p>
        <span className="typo-caption-m text-foreground-secondary tabular-nums">
          Đã chọn {chosen.length}/{stage.need}
        </span>
      </Section>

      {stage.kind === "find" ? (
        /* find — các điểm nằm rải trên cảnh, chạm để tìm. */
        <Section variant="page" contentClassName="gap-[var(--vp-space-inline-md)]">
          <div className="grid grid-cols-2 gap-[var(--vp-space-inline-md)]">
            {stage.options.map(option => {
              const found = chosen.includes(option)
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggle(option)}
                  className={`flex min-h-[88px] items-end rounded-14 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding-compact)] text-left typo-body-s ${
                    found ? "bg-brand text-brand-foreground" : "bg-[var(--vc-stone)] text-foreground"
                  }`}
                >
                  {found ? option : "Chạm để tìm"}
                </button>
              )
            })}
          </div>
        </Section>
      ) : (
        /* pick — chọn từ mẫu có sẵn. */
        <Section variant="page" contentClassName="flex-row flex-wrap gap-[var(--vp-space-inline-md)]">
          {stage.options.map(option => (
            <Chip key={option} selected={chosen.includes(option)} onPress={() => toggle(option)}>
              {option}
            </Chip>
          ))}
        </Section>
      )}

      <Section variant="page" paddingTop={false} contentClassName={stack.tight}>
        <Button variant="primary" disabled={!enough} onClick={() => api.playStage(stage)}>
          {enough ? `Nhận ${assumed.locPerStage} Lộc` : `Chọn đủ ${stage.need}`}
        </Button>
        <DemoNote>Xong màn này bạn nhận vật phẩm “{stage.item}”.</DemoNote>
      </Section>
    </>
  )
}

/* ── 04 · Mở Hộp Lộc ─────────────────────────────────────────────────── */

export function RewardScreen({ api, level }: { api: GameApi; level: number }) {
  const [opened, setOpened] = useState(false)
  const reward = boxReward(level)
  return (
    <Section variant="page" contentClassName="gap-[var(--vp-space-section-gap)] items-center">
      <Badge variant="warning">Cấp {level}</Badge>
      <div className="flex size-[200px] items-center justify-center rounded-28 bg-brand">
        {opened
          ? <Image src={DE_LOC} alt="Dê Lộc" width={140} height={140} className="h-[140px] w-[140px] object-contain" />
          : <span className="typo-heading-l text-brand-foreground">Hộp Lộc</span>}
      </div>
      {opened ? (
        <div className="flex w-full flex-col items-center gap-[var(--vp-space-stack-sm)]">
          <span className="typo-caption-m-caps text-foreground-secondary">
            {reward.kind === "voucher" ? "Voucher" : "Vật phẩm trang trí"}
          </span>
          <p className="typo-title-m text-foreground">{reward.label}</p>
          <Button variant="primary" className="mt-[var(--vp-space-stack-lg)] w-full" onClick={() => api.go("hub")}>Về sảnh</Button>
        </div>
      ) : (
        <Button
          variant="primary"
          className="w-full"
          onClick={() => { api.openBox(level); setOpened(true) }}
        >
          Mở Hộp Lộc
        </Button>
      )}
    </Section>
  )
}

/* ── 05 · Thanh mùa Tết ──────────────────────────────────────────────── */

export function PassScreen({ api }: { api: GameApi }) {
  const { state } = api
  const level = levelOf(state.loc)
  const pending = pendingBoxes(state)
  return (
    <>
      <Section variant="page" paddingBottom={false} contentClassName={stack.block}>
        <div className="flex items-baseline gap-[var(--vp-space-inline-md)]">
          <span className="typo-heading-m">Cấp {level}</span>
          <span className="typo-body-s text-foreground-secondary tabular-nums">
            {locIntoLevel(state.loc)}/{assumed.locPerLevel} Lộc tới cấp sau
          </span>
        </div>
        <LevelTrack level={level} tall />
        <p className="typo-body-s text-foreground-secondary">
          Ba cổng vé vàng ở cấp 10, 20 và 30 — mỗi cổng đổi một mã dự thưởng.
        </p>
      </Section>

      {pending.length > 0 && (
        <Section variant="page" title="Hộp Lộc chờ mở" contentClassName={stack.tight}>
          {pending.map(boxLevel => (
            <Button key={boxLevel} variant="secondary" onClick={() => api.go("reward", { level: String(boxLevel) })}>
              Mở hộp cấp {boxLevel}
            </Button>
          ))}
        </Section>
      )}

      <Section variant="page" title="Tiến trình 5 cửa" paddingTop={pending.length === 0} contentClassName={stack.block}>
        <DoorChecklist state={state} />
      </Section>

      <Section variant="page" title="Mốc trong mùa" paddingTop={false} contentClassName={stack.tight}>
        <Row label="Cấp 10 · 20 · 30" value={`${[10, 20, 30].filter(gate => level >= gate).length}/3 mã`} />
        <Row label="Hoàn thành 5 cửa" value={doors.every(door => doorProgress(state, door).complete) ? "Đã có mã" : "Chưa"} />
        <Row label="Tổng Lộc đã tích" value={`${state.loc} Lộc`} />
      </Section>
    </>
  )
}

/* ── 06 · Túi Lộc ────────────────────────────────────────────────────── */

export function BagScreen({ api }: { api: GameApi }) {
  const { state } = api
  const vouchers = state.openedBoxes
    .map(level => boxReward(level))
    .filter(reward => reward.kind === "voucher")
  return (
    <>
      <Section variant="page" title="Vật phẩm trang trí" paddingBottom={false} contentClassName="flex-row flex-wrap gap-[var(--vp-space-inline-md)]">
        {state.items.length === 0
          ? <p className="typo-body-s text-foreground-secondary">Chưa có vật phẩm nào. Xong một màn là có cái đầu tiên.</p>
          : state.items.map(item => (
            <Chip key={item} disabled icon={<Check size={14} />} className="text-foreground-brand">{item}</Chip>
          ))}
      </Section>

      <Section variant="page" title="Voucher đã nhận" contentClassName={stack.tight}>
        {vouchers.length === 0
          ? <p className="typo-body-s text-foreground-secondary">Voucher nằm trong Hộp Lộc, mở hộp khi lên cấp.</p>
          : vouchers.map((voucher, i) => (
            <div key={`${voucher.label}-${i}`} className="flex items-center gap-[var(--vp-space-inline-lg)]">
              <span className="flex-1 typo-body-s">{voucher.label}</span>
              <Badge variant="info">Chưa dùng</Badge>
            </div>
          ))}
        <DemoNote>Voucher theo tệp và hạn mức. Điều kiện cùng nơi dùng hiện trong VinClub.</DemoNote>
      </Section>
    </>
  )
}

/* ── 07 · Mã dự thưởng ───────────────────────────────────────────────── */

export function CodesScreen({ api }: { api: GameApi }) {
  const { state } = api
  const earned = earnedCodes(state)
  return (
    <>
      <Section variant="page" paddingBottom={false} contentClassName={stack.tight}>
        <span className="typo-heading-m tabular-nums">{codeCount(state)}/8</span>
        <p className="typo-body-s text-foreground-secondary">
          Tối đa 8 mã một người, từ bốn nguồn. Quay thưởng ngày 26/02/2027.
        </p>
      </Section>
      <Section variant="page" contentClassName={stack.block}>
        <CodeSummary state={state} />
      </Section>
      <Section variant="page" title="Tuần hợp lệ" paddingTop={false} contentClassName={stack.tight}>
        {[2, 4, 6].map(week => (
          <Row
            key={week}
            label={`Tuần ${week}`}
            value={earned[`week-${week}` as keyof typeof earned] ? "Hợp lệ" : "Chưa đủ ngày chơi"}
          />
        ))}
        <Assumed>Giả định: tuần hợp lệ khi chơi đủ {assumed.daysForValidWeek} ngày. Chờ định nghĩa chính thức.</Assumed>
      </Section>
    </>
  )
}

/* ── 08 · Giải thưởng và thể lệ ──────────────────────────────────────── */

export function RulesScreen() {
  return (
    <>
      <Section variant="page" title="27 giải lớn" paddingBottom={false} contentClassName={stack.block}>
        {prizes.map(prize => (
          <div key={prize.name} className="flex items-baseline gap-[var(--vp-space-inline-lg)]">
            <span className="typo-heading-m text-foreground-brand tabular-nums">{prize.count}</span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="typo-title-xs">{prize.name}</span>
              <span className="typo-body-s text-foreground-secondary">Giá trị kế hoạch {prize.value}</span>
            </span>
          </div>
        ))}
      </Section>

      <Section variant="page" title="Cách nhận mã" contentClassName={stack.tight}>
        {codeSlots.map(slot => <Row key={slot.id} label={slot.condition} value="1 mã" />)}
      </Section>

      <Section variant="page" title="Quyền lợi thật, nhu cầu thật" paddingTop={false} contentClassName={stack.block}>
        {[
          ["Voucher theo tệp và hạn mức", "Xem quà, điều kiện và nơi sử dụng ngay trong VinClub."],
          ["Tư vấn khi bạn đồng ý", "Chỉ chuyển nhu cầu khi bạn yêu cầu và đồng ý chia sẻ dữ liệu."],
          ["Trải nghiệm dịch vụ thật", "Xem thông tin, lưu lựa chọn, đặt dịch vụ nếu có."],
          ["Không bắt buộc mua hàng", "Miễn phí tham gia. Mua hàng hay nạp tiền không làm tăng số mã."],
        ].map(([title, body]) => (
          <div key={title} className="flex flex-col gap-[var(--vp-space-detail-gap)]">
            <span className="typo-title-xs">{title}</span>
            <span className="typo-body-s text-foreground-secondary">{body}</span>
          </div>
        ))}
      </Section>

      <Section variant="page" title="Lịch mở cửa" paddingTop={false} contentClassName={stack.tight}>
        {doors.map(door => (
          <Row key={door.id} label={`${String(door.index).padStart(2, "0")} · ${door.name}`} value={`Từ ${door.opensOn}`} />
        ))}
        <Row label="Kết thúc" value="25/02/2027" />
        <Row label="Quay thưởng" value="26/02/2027" />
        <DemoNote>
          Tên thương hiệu theo poster. PRD đang ghi khác ở cửa 03 và 04 — chờ chốt.
        </DemoNote>
      </Section>
    </>
  )
}

/* ── 09 · Kết quả quay thưởng ────────────────────────────────────────── */

export function DrawScreen({ api }: { api: GameApi }) {
  const { state } = api
  const count = codeCount(state)
  const ended = state.day >= assumed.campaignDays
  return (
    <Section variant="page" contentClassName="gap-[var(--vp-space-item-gap)]">
      <Badge variant={ended ? "success" : "warning"}>{ended ? "Đã kết thúc" : "Đang diễn ra"}</Badge>
      <h2 className="typo-heading-m">Quay thưởng 26/02/2027</h2>
      {ended ? (
        <p className="typo-body-m text-foreground-secondary">
          Bạn mang {count} mã vào lượt quay. Kết quả hiện ở đây sau khi quay, kèm cách nhận giải.
        </p>
      ) : (
        <p className="typo-body-m text-foreground-secondary">
          Còn {assumed.campaignDays - state.day} ngày. Bạn đang có {count}/8 mã — tích tiếp tới ngày {dateOfDay(assumed.campaignDays)}.
        </p>
      )}
      <Button variant="secondary" onClick={() => api.go("codes")}>Xem mã của tôi</Button>
    </Section>
  )
}
