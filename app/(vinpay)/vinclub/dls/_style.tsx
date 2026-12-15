"use client"

/**
 * Style chuẩn cho mọi màn VinClub dựng theo IA v1.1.
 * Màn mới KHÔNG tự đặt khoảng cách, radius hay cách hiện trạng thái — import từ đây.
 * Nhịp: Section variant="page" lo pt-24/pb-24 + px-16; trong khối dùng gap 16 → 12 → 8.
 */

import type { ReactNode } from "react"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { Chip } from "@vinpay/components/ui/chip"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { PaymentInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"

/** Khoảng cách dùng lại — không viết số lẻ trong màn. */
export const stack = {
  page: "gap-[var(--vp-space-item-gap)]",
  block: "gap-[var(--vp-space-inline-lg)]",
  tight: "gap-[var(--vp-space-inline-md)]",
} as const

/** Card chuẩn: Section variant="card" + cột dọc. */
export const cardClass = "flex flex-col gap-[var(--vp-space-stack-md)]"

/** Hàng nhãn — giá trị trong card chi tiết. */
export function Row({ label, value, tone }: { label: string; value: ReactNode; tone?: "danger" | "success" }) {
  return <div className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]">
    <span className="typo-body-s text-foreground-secondary">{label}</span>
    <span className={`min-w-0 text-right typo-title-xs ${tone === "danger" ? "text-foreground-danger" : tone === "success" ? "text-foreground-success" : ""}`}>{value}</span>
  </div>
}

/** Tông của một trạng thái IA — dùng chung cho Badge và InformMessage. */
export type StateTone = "neutral" | "info" | "success" | "warning" | "error"

export function toneOf(state: string): StateTone {
  const s = state.toLowerCase()
  if (/(thành công|đã chấp nhận|đủ điều kiện|hợp lệ|đã cấp|hoàn thành|đã xác minh|đã giải quyết|còn hiệu lực|đang hoạt động|có thể nhận|đã ghi có|nâng hạng|mã hợp lệ)/.test(s)) return "success"
  if (/(thất bại|từ chối|lỗi|không khớp|hết hạn|đã hủy|thu hồi|không hợp lệ|không đủ|thiếu|hết vé|hết chỗ|hết quota|bị giới hạn|đã ngừng|không hỗ trợ|không đọc được)/.test(s)) return "error"
  if (/(đang xử lý|chờ|đang xác minh|đang cấp|đang quét|đang làm|tạm dừng|cần|sắp|giữ)/.test(s)) return "warning"
  if (/(đã dùng|đã đọc|đã nhận|đã gửi|đã đăng ký|đang tích lũy|giữ hạng)/.test(s)) return "info"
  return "neutral"
}

const badgeVariant: Record<StateTone, "default" | "info" | "success" | "warning" | "danger"> = {
  neutral: "default", info: "info", success: "success", warning: "warning", error: "danger",
}
const informVariant: Record<StateTone, "secondary" | "primary" | "success" | "warning" | "error"> = {
  neutral: "secondary", info: "primary", success: "success", warning: "warning", error: "error",
}

export function StateBadge({ state }: { state: string }) {
  return <Badge variant={badgeVariant[toneOf(state)]}>{state}</Badge>
}

/** Giải thích trạng thái đang xem, đặt ngay dưới tiêu đề màn. */
export function StateNote({ state, children }: { state: string; children: ReactNode }) {
  return <InformMessage variant={informVariant[toneOf(state)]}>{children}</InformMessage>
}

/**
 * Bộ chuyển trạng thái demo. Mọi màn IA phải thiết kế đủ state,
 * nên mỗi màn mở bằng hàng chip này để xem được từng state.
 */
export function StateSwitch({ states, value, onChange }: { states: readonly string[]; value: string; onChange: (state: string) => void }) {
  return <Section variant="page" paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-md)]">
    <span className="typo-caption-m text-foreground-secondary">Trạng thái</span>
    <div className="flex snap-x gap-[var(--vp-space-inline-md)] overflow-x-auto pb-[var(--vp-space-stack-xs)]">
      {states.map(state => <Chip key={state} selected={state === value} onPress={() => onChange(state)} className="shrink-0 snap-start">{state}</Chip>)}
    </div>
  </Section>
}

/** Nhắc đây là bản trải nghiệm, không có giao dịch thật. */
export function DemoNote({ children = "Dữ liệu minh họa. Bản trải nghiệm không thực hiện giao dịch thật." }: { children?: ReactNode }) {
  return <p className="typo-body-xs text-foreground-secondary">{children}</p>
}

/** Đầu màn: mã IA + mục đích, giữ mọi màn cùng một nhịp mở. */
export function ScreenIntro({ ia, purpose }: { ia: string; purpose: string }) {
  return <Section variant="page" paddingBottom={false} contentClassName={stack.tight}>
    <Badge>{ia}</Badge>
    <p className="typo-body-m text-foreground-secondary">{purpose}</p>
  </Section>
}
