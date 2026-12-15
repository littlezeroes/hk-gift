"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — section 64:314623 "Quản lý khoản vay": mảnh dùng chung ≥ 2 màn.
 *   DebtCard     — "[Component] Thanh toán dư nợ" 217:46761 (11 state: chờ hoàn tất · đang duyệt · thất bại · từ chối ·
 *                  chưa đến hạn · đến hạn · thanh toán một phần · đã thanh toán · quá hạn …). Dùng ở Danh sách khoản vay.
 *   LoanNav      — "[VSP] Bottom navigation bar" 64:368638 (Khoản vay / Lịch sử / Hỏi đáp) → DLS <GlassBar>.
 *   PaymentNoti  — noti in-app khi nhận tiền (64:314733 / 64:314730 / 64:314736) → DLS <ToastBar type="success">.
 *   ContractLink — "Xem hợp đồng vay" (Lịch sử khoản vay 294:57472 · Chi tiết khoản vay 1452:52302).
 *   LoanCard     — bề mặt thẻ trắng bo 16, shadow-soft, padding 12 (lề màn 22).
 * Nguồn: GSM Driver → map sang token/component VSP DLS (không teal GSM).
 */

import type { ReactNode } from "react"
import Image from "next/image"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { Clock03Icon, HelpCircleIcon, InformationCircleIcon, Invoice03Icon, MoneyBag01Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { cn } from "@core/lib/utils"
import { useFlow } from "../_kit/nav"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


export const QL_ASSET = "/cash-loan/external/quan-ly"
const TT_ASSET = "/cash-loan/external/trang-thai"

export const icon = (svg: IconSvgElement, size = 24) => <HugeiconsIcon icon={svg} size={size} strokeWidth={1.5} color="currentColor" />

/** Dữ liệu mẫu chung của khoản vay (Figma) */
export const LOAN = {
  code: "123***346",
  amount: "12.000.000đ",
  tenor: "6 tháng",
  contract: "Hợp đồng 123456",
  due: 2_355_300,
  total: 14_059_300,
  min: 10_000,
}

export const vnd = (n: number) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}đ`

/* ── LoanCard — bề mặt thẻ trắng của khu Quản lý khoản vay ───────────────── */
export function LoanCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("flex flex-col rounded-16 bg-background p-[var(--vp-space-card-padding-compact)] shadow-soft", className)}>{children}</section>
}

/* ── ContractLink — "Xem hợp đồng vay" (TextButton màu brand + chevron) ───── */
export function ContractLink({ className }: { className?: string }) {
  const { go } = useFlow()
  return (
    <ItemListItem
      label="Xem hợp đồng vay"
      showChevron
      className={cn("border-t border-border-secondary py-[var(--vp-space-surface-block-inset)] [&_p]:text-foreground-brand-secondary", className)}
      onPress={() => go("quan-ly-contract")}
    />
  )
}

/* ── DebtCard ────────────────────────────────────────────────────────────── */
export type DebtState =
  | "incomplete"
  | "reviewing"
  | "failed"
  | "rejected"
  | "upcoming"
  | "due"
  | "partial"
  | "paid"
  | "overdue"
  | "overdue-due"

interface Metric {
  label: string
  value: string
  danger?: boolean
}

interface DebtConfig {
  title: string
  tone: "info" | "danger"
  illus: string
  left: Metric
  right?: Metric
  /** hàng "Xem chi tiết khoản vay" → id màn */
  detailTo?: string
  message?: { tone: "primary" | "error"; text: string }
  cta?: { label: string; variant: "primary" | "secondary"; to: string }
}

const AMOUNT: Metric = { label: "Số tiền vay", value: LOAN.amount }
const INSTALLMENT: Metric = { label: "Trả mỗi kỳ · 6 kỳ", value: "2.440.352đ" }
const PAY_NOW = { label: "Thanh toán ngay", variant: "primary" as const }

export const DEBT_CARDS: Record<DebtState, DebtConfig> = {
  incomplete: {
    title: "Hồ sơ chờ hoàn tất",
    tone: "info",
    illus: `${QL_ASSET}/card-incomplete.png`,
    left: AMOUNT,
    right: INSTALLMENT,
    cta: { label: "Tiếp tục đăng ký", variant: "primary", to: "bo-sung-form" },
  },
  reviewing: {
    title: "Đang phê duyệt hồ sơ",
    tone: "info",
    illus: `${QL_ASSET}/card-reviewing.png`,
    left: AMOUNT,
    right: INSTALLMENT,
    message: { tone: "primary", text: "Khoản vay của bạn đang chờ phê duyệt, vui lòng chờ trong 5 phút" },
  },
  failed: {
    title: "Đăng ký không thành công",
    tone: "danger",
    illus: `${QL_ASSET}/card-failed.png`,
    left: AMOUNT,
    message: { tone: "error", text: "Hệ thống đang được cập nhật. Bạn vui lòng thử lại sau ít phút." },
    cta: { label: "Đăng ký lại", variant: "primary", to: "offering-main" },
  },
  rejected: {
    title: "Hồ sơ bị từ chối",
    tone: "danger",
    illus: `${QL_ASSET}/card-rejected.png`,
    left: AMOUNT,
    message: { tone: "error", text: "Hồ sơ chưa đáp ứng điều kiện của gói vay hiện tại. Bạn có thể thử lại sau." },
  },
  upcoming: {
    title: "Chưa đến hạn thanh toán",
    tone: "info",
    illus: `${TT_ASSET}/loans-money-bag.png`,
    left: { label: "Dư nợ trong kỳ", value: vnd(LOAN.due) },
    right: { label: "Hạn thanh toán", value: "12/11/2026" },
    detailTo: "quan-ly-detail",
    cta: { label: "Thanh toán trước hạn", variant: "secondary", to: "quan-ly-pay" },
  },
  due: {
    title: "Đến hạn thanh toán",
    tone: "info",
    illus: `${QL_ASSET}/card-due.png`,
    left: { label: "Dư nợ đến hạn", value: vnd(LOAN.due) },
    right: { label: "Hạn thanh toán", value: "12/11/2026" },
    detailTo: "quan-ly-detail",
    cta: { ...PAY_NOW, to: "quan-ly-pay" },
  },
  partial: {
    title: "Đã thanh toán một phần",
    tone: "info",
    illus: `${QL_ASSET}/card-partial.png`,
    left: { label: "Dư nợ đến hạn", value: "2.000.000đ" },
    right: { label: "Hạn thanh toán", value: "12/10/2025" },
    detailTo: "quan-ly-detail",
    cta: { ...PAY_NOW, to: "quan-ly-pay" },
  },
  paid: {
    title: "Đã thanh toán dư nợ",
    tone: "info",
    illus: `${QL_ASSET}/card-paid.png`,
    left: { label: "Dư nợ đến hạn", value: "0đ" },
    right: { label: "Hạn thanh toán", value: "12/12/2026" },
    // Figma 285:41927: mũi tên từ hàng chi tiết → "Thanh toán khoản vay" chỉ còn Tất toán / Số tiền khác (285:41929)
    detailTo: "quan-ly-pay-settle",
  },
  overdue: {
    title: "Quá hạn thanh toán 5 ngày",
    tone: "danger",
    illus: `${QL_ASSET}/card-overdue.png`,
    left: { label: "Dư nợ quá hạn", value: "500.000đ" },
    right: { label: "Ngày đến hạn", value: "12/11/2026", danger: true },
    detailTo: "quan-ly-detail",
    cta: { ...PAY_NOW, to: "quan-ly-pay-overdue" },
  },
  "overdue-due": {
    title: "Quá hạn thanh toán 5 ngày",
    tone: "danger",
    illus: `${QL_ASSET}/card-overdue.png`,
    left: { label: "Khoản quá hạn", value: vnd(LOAN.due) },
    right: { label: "Ngày đến hạn", value: "12/07/2026", danger: true },
    detailTo: "quan-ly-detail",
    cta: { ...PAY_NOW, to: "quan-ly-pay-overdue-due" },
  },
}

function MetricBlock({ m, align }: { m: Metric; align: "start" | "end" }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-[var(--vp-space-stack-xs)]", align === "end" && "items-end text-right")}>
      <p className="typo-title-xs-subtle truncate text-foreground-tertiary">{m.label}</p>
      <p className={cn("typo-title-l tabular-nums", m.danger ? "text-foreground-danger" : "text-foreground-secondary")}>{m.value}</p>
    </div>
  )
}

/** Card dư nợ theo trạng thái — dải tiêu đề (cyan / danger subtle) + ảnh 80 nổi, thẻ trắng chồng lên 16px. */
export function DebtCard({ state }: { state: DebtState }) {
  const { go } = useFlow()
  const c = DEBT_CARDS[state]
  return (
    <div className="relative">
      <div
        className={cn(
          "flex h-[60px] items-start rounded-t-16 px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-card-padding-compact)]",
          c.tone === "danger" ? "bg-danger-subtle" : "bg-decor-cyan-subtle",
        )}
      >
        <p className={cn("typo-title-xs-subtle truncate pr-[calc(2_*_var(--vp-space-section-break))]", c.tone === "danger" && "text-foreground-danger")}>{c.title}</p>
      </div>
      <Image src={c.illus} alt="" width={80} height={80} className="absolute right-[12px] top-[-16px] size-[80px] object-contain" />

      <div className="relative -mt-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)] rounded-16 bg-background px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-surface-inline-inset)] shadow-soft">
        <div className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]">
          <MetricBlock m={c.left} align="start" />
          {c.right && <MetricBlock m={c.right} align="end" />}
        </div>

        {c.message && (
          <InformMessage
            hierarchy={c.message.tone}
            icon={icon(InformationCircleIcon, 20)}
            body={c.message.text}
            data-align-exempt="InformMessage lồng trong card (pad 12 + 14) — gate đo theo spec inform"
          />
        )}

        {c.detailTo && (
          <div
            className="rounded-12 border border-border px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xs)]"
            data-align-exempt="ô viền lồng trong card (pad 12 + viền 1) — gate xếp nhầm là dialog vì ô căn giữa màn"
          >
            <ItemListItem
              label="Xem chi tiết khoản vay"
              prefix={icon(Invoice03Icon)}
              prefixType="icon"
              showChevron
              className="py-[var(--vp-space-stack-sm)]"
              onPress={() => go(c.detailTo!)}
            />
          </div>
        )}

        {c.cta && (
          <Button variant={c.cta.variant} size="40" className="w-full" onClick={() => go(c.cta!.to)}>
            {c.cta.label}
          </Button>
        )}
      </div>
    </div>
  )
}

/* ── LoanNav — bottom nav 3 tab (Khoản vay / Lịch sử / Hỏi đáp) ────────────── */
export type LoanTab = "loan" | "history" | "faq"

const TAB_TO: Record<LoanTab, string> = { loan: "trang-thai-loans", history: "quan-ly-history", faq: "quan-ly-faq" }

const solid = (svg: IconSvgElement) => <span className="[&_path]:fill-current">{icon(svg)}</span>

export function LoanNav({ active }: { active: LoanTab }) {
  const { go } = useFlow()
  return (
    <div className="absolute inset-x-0 bottom-0 z-40 flex flex-col items-center bg-gradient-to-b from-masker-top to-masker-bottom to-90%">
      {/* .rounded-full có mask-image (smooth corners) nên cắt shadow của GlassBar — đặt shadow ở wrapper */}
      <div className="m-[var(--vp-space-item-gap)] rounded-[var(--vp-radius-chip)] shadow-sheet">
        <GlassBar
          className="static translate-x-0"
          activeItem={active}
          onItemChange={(v) => v !== active && go(TAB_TO[v as LoanTab])}
          items={[
            { value: "loan", label: "Khoản vay", icon: icon(MoneyBag01Icon), activeIcon: solid(MoneyBag01Icon) },
            // Hugeicons free không có bản solid cho clock / help: tab đang chọn giữ nét stroke, đậm màu theo GlassBar
            { value: "history", label: "Lịch sử", icon: icon(Clock03Icon) },
            { value: "faq", label: "Hỏi đáp", icon: icon(HelpCircleIcon) },
          ]}
        />
      </div>
      <div data-home-indicator className="flex h-[21px] items-center justify-center">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

/* ── PaymentNoti — noti in-app "Đã thanh toán …" nổi trên màn đang mở ─────── */
export function PaymentNoti({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-x-0 top-[var(--vp-layout-status-bar)] z-50 px-[var(--vp-space-screen-inset)]" data-align-exempt="noti in-app nổi trên màn (ToastBar DLS)">
      <ToastBar
        type="success"
        title={`Đã thanh toán ${vnd(LOAN.due)}`}
        body={`Khoản vay ${LOAN.code}`}
        onClose={onClose}
        className="shadow-sheet"
      />
    </div>
  )
}
