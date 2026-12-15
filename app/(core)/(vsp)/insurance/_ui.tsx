"use client"

/* Khối dùng chung cụm Bảo hiểm — compose từ VSP DLS (@core/components/ui).
   Luật áp dụng (vsp-design-os/principles + vsp-design-kit/pipeline/RULES.md):
   - Icon chỉ qua Hugeicons (P-CONS-04), back = ArrowLeft01 (chevron).
   - Trục nội dung 22px; section chia bằng khoảng cách, không fill/border/divider (P-HIER-04).
   - Nút chỉ dùng Button/TextButton (P-CONS-03); một primary mỗi màn (P-HIER-01).
   - Màu/khoảng cách/radius/shadow qua token; lưới 4px, 14px chỉ ở field padX (Figma field). */

import { type ReactNode } from "react"
import { IslandBar } from "../../../(vinpay)/ui-templates/sumeria/vsp/gsm-island-bar"
import { Stepper } from "@vsp/design-system/components/composite/stepper/stepper"
import { Icon as DlsIcon, type IconSvg } from "@vsp/design-system/components/base/icon/icon"
import { ContractsIcon, HelpCircleIcon, SecurityCheckIcon, Tick02Icon } from "@hugeicons/core-free-icons"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { cn } from "@core/lib/utils"
import { STATUS_LABEL, type ContractStatus } from "./_store"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* Icon atom — Hugeicons stroke 1.5, màu theo currentColor. */
export function Icon({ icon, size = 24, className, label }: { icon: IconSvg; size?: number; className?: string; label?: string }) {
  return <DlsIcon icon={icon} size={size} strokeWidth={1.5} className={cn("shrink-0", className)} aria-hidden={label ? undefined : true} aria-label={label} />
}

/* Header leading = DLS IconButton (back: pl 8, glyph 24) trong hàng Header pl 6 → nét chevron ở x=22 (gate align-check R1).
   Giữ tên HeaderBack để mọi màn Bảo hiểm gọi 1 chỗ; close = Cancel01 (hub Bảo hiểm đóng về Home). */
export function HeaderBack({ onClick, close = false }: { onClick: () => void; close?: boolean }) {
  return <IconButton icon={close ? "close" : "back"} label={close ? "Đóng" : "Quay lại"} tone="default" onClick={onClick} />
}

/* Khung điện thoại: rộng theo máy (Design Engine chụp 393), tối đa 430. */
export function PhoneShell({ children, className }: { children: ReactNode; className?: string }) {
  return <div lang="vi" className="min-h-dvh bg-secondary text-foreground">
    <div data-insurance-screen className={cn("mx-auto relative w-full max-w-[430px] h-dvh bg-background flex flex-col overflow-hidden sm:shadow-card", className)}>{children}</div>
  </div>
}

/* [VSP] Section v2 = DLS Section variant="page" (title Title/S, action TextButton 24, pt/pb 24, gap 12).
   Trục nội dung 22 (screen inset ALIGNMENT) thay cho px-16 mặc định của slot. */
export function ScreenSection({ title, action, children, paddingTop = true, paddingBottom = false, className, id }: { title?: string; action?: { label: string; onClick: () => void }; children: ReactNode; paddingTop?: boolean; paddingBottom?: boolean; className?: string; id?: string }) {
  /* Review 30/11 "button xanh dương" (nút "Xem tất cả" đang đen): action section = TextButton variant secondary (foreground-info) của DLS. */
  return <Section id={id} data-section-variant="page" title={title} paddingTop={paddingTop} paddingBottom={paddingBottom} className={cn("[&>div]:px-[var(--vp-space-screen-inset)]", className)}
    action={action ? <TextButton data-slot="section-action" variant="secondary" size="24" className="shrink-0" onClick={action.onClick}>{action.label}</TextButton> : undefined}>
    <div>{children}</div>
  </Section>
}

const STATUS_VARIANT: Record<ContractStatus, "warning" | "info" | "success" | "danger"> = { pending: "warning", issuing: "info", active: "success", expired: "danger" }
export function StatusBadge({ status }: { status: ContractStatus }) {
  return <Badge variant={STATUS_VARIANT[status]}>{STATUS_LABEL[status]}</Badge>
}

/* Hàng label ↔ value: label Body/M, value Title/S, căn dòng đầu (ALIGNMENT: label/value first-line). */
export function InfoRow({ label, value }: { label: string; value: ReactNode }) {
  return <div className="flex items-start justify-between gap-[var(--vp-space-item-gap)] py-[var(--vp-space-stack-sm)]">
    <span className="vp-type-body-m shrink-0">{label}</span>
    <span className="vp-type-title-s text-right break-words min-w-0">{value}</span>
  </div>
}

/* Card tóm tắt hợp đồng (Card tone primary, inner padding 12, elevation soft). */
export function ContractSummary({ title, provider, status, plan = "1 năm", period, onBenefits }: { title: string; provider: string; status: ContractStatus; plan?: string; period: string; onBenefits?: () => void }) {
  return <div className="mx-[var(--vp-space-screen-inset)] mt-[var(--vp-space-stack-sm)] rounded-[var(--vp-radius-card-compact)] bg-background shadow-soft p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-lg)]">
    <div className="flex items-start gap-[var(--vp-space-inline-lg)]">
      <div className="flex-1 min-w-0"><p className="vp-type-title-m">{title}</p><p className="vp-type-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">Cung cấp bởi {provider}</p></div>
      <ProductArt product={title} className="size-[64px]" />
    </div>
    <div>
      <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]"><span className="vp-type-body-s">Trạng thái</span><StatusBadge status={status} /></div>
      <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]"><span className="vp-type-body-s">Gói bảo hiểm</span><span className="vp-type-title-xs">{plan}</span></div>
      <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]"><span className="vp-type-body-s shrink-0">Thời hạn bảo hiểm</span><span className="vp-type-title-xs text-right">{period}</span></div>
    </div>
    {onBenefits && <TextButton size="24" className="self-start" onClick={onBenefits}>Xem quyền lợi bảo hiểm</TextButton>}
  </div>
}

/* FixedBottom (CTA + Home Indicator), nằm trong khung 390 nên dùng static thay vì fixed. */
export function CtaBar({ children, className }: { children: ReactNode; className?: string }) {
  return <FixedBottom showHomeIndicator className={cn("static z-auto shrink-0 px-[var(--vp-space-screen-inset)]", className)}>{children}</FixedBottom>
}

/* [Modal] Provider info. */
export function ProviderSheet({ open, onClose, name, about }: { open: boolean; onClose: () => void; name: string; about: string }) {
  return <BottomSheet open={open} onClose={onClose} title="" onBack={onClose} closeIcon="x" className="max-w-[430px] bg-background">
    {/* sheetHeader X như mọi sheet Core Wallet; slot BottomSheet px 22 = trục nội dung */}
    <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
      <PartnerMark name={name} size={64} />
      <p className="vp-type-title-m">{name}</p>
      <p className="vp-type-body-s">{about}</p>
      <Button variant="primary" className="w-full mt-[var(--vp-space-stack-sm)]" onClick={onClose}>Đóng</Button>
    </div>
  </BottomSheet>
}

/* Insurance bottom navigation bar — pill glass nổi (Elevation/Sheet). */
export type HubTab = "products" | "contracts" | "faq"
const NAV: { id: HubTab; label: string; icon: IconSvg }[] = [
  { id: "products", label: "Sản phẩm", icon: SecurityCheckIcon },
  { id: "contracts", label: "Hợp đồng", icon: ContractsIcon },
  { id: "faq", label: "Hỏi đáp", icon: HelpCircleIcon },
]
/* Thanh dưới Bảo hiểm = thanh island của Home (kính, thumb, ô 72, ôm nội dung — user 30/11 "không scale cho nó dài ra"), cả 2 brand.
   Tab đang chọn dùng icon solid đúng Figma (1:14983 · 1:15051 · 3:22720, "Nav item: Active ON — Icon swap"), tab khác icon nét Hugeicons. */
const NAV_SOLID: Record<HubTab, string> = { products: "/insurance/nav/products-solid.svg", contracts: "/insurance/nav/contracts-solid.svg", faq: "/insurance/nav/faq-solid.svg" }
export function InsuranceNav({ active, onChange }: { active: HubTab; onChange: (tab: HubTab) => void }) {
  // eslint-disable-next-line @next/next/no-img-element
  const solid = (id: HubTab) => <span className="size-[24px] shrink-0 flex items-center justify-center"><img src={NAV_SOLID[id]} alt="" aria-hidden /></span>
  const items = NAV.map(n => ({ value: n.id, label: n.label, icon: <Icon icon={n.icon} />, activeIcon: solid(n.id) }))
  return <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none [&_[role=tablist]]:pointer-events-auto">
    <IslandBar items={items} value={active} onChange={v => onChange(v as HubTab)} />
  </div>
}

/* Ảnh sản phẩm theo tên hợp đồng (asset Figma Entry point 307:18122). */
/* Vật chất xe ô tô: xe VinFast gen riêng (user 01/12 "Xe gen hình xe Vin bỏ vào", docs/imagegen/insurance-vcx-v1.md) — cùng ảnh ở thẻ sản phẩm và hợp đồng. */
const PRODUCT_ART: [RegExp, string][] = [[/xe máy/i, "/insurance/products/moto-green-v13.png"], [/vật chất/i, "/insurance/products/vinfast-material.webp"], [/./, "/insurance/products/car-tnds.png"]]
export const productArt = (product: string) => PRODUCT_ART.find(([re]) => re.test(product))![1]
export function ProductArt({ product, className }: { product: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={productArt(product)} alt="" aria-hidden className={cn("shrink-0 object-contain", className)} />
}

/* Banner hub Bảo hiểm (tab Sản phẩm). DLS chưa có Banner/Carousel cho VinPay → khối riêng của cụm Bảo hiểm (không phải component DLS).
   Khung = khung carousel Figma 1:14983 (f899e463 / 05fcd838): trong lề màn, cao 151px, bo radius-card-compact; 1 banner nên không phân trang.
   user 01/12 15:27 "banner sai rồi, giữ size cũ — background dùng của brand guideline": nền VCL = ảnh nền trang 2 VinClub Brand Guideline 18/07/2024
   (Wine Red + đường cung + hoạ tiết, cắt từ PDF, public/insurance/banner/vinclub-brand-bg.webp) trên token color-extra-background-insurance-banner (= Wine Red);
   GSM chưa có nền brand guideline → chỉ màu token (cyan đậm GSM), ẩn ảnh nền VinClub. Chữ trắng, ảnh minh hoạ riêng (docs/imagegen/insurance-vcx-v1.md) góc phải dưới. */
export function InsuranceHeroBanner({ title, body, art }: { title: string; body: string; art: string }) {
  return <section aria-label="Banner" className="pt-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)]">
    <div data-insurance-banner className="relative isolate h-[151px] w-full overflow-hidden rounded-[var(--vp-radius-card-compact)] bg-[var(--vp-color-extra-background-insurance-banner)] p-[var(--vp-space-card-padding-compact)] flex flex-col justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/insurance/banner/vinclub-brand-bg.webp" alt="" aria-hidden className="absolute left-0 top-0 size-full -z-10 object-cover pointer-events-none [[data-brand=gsm]_&]:hidden" />
      <div className="relative z-10 max-w-[176px] flex flex-col gap-[var(--vp-space-stack-xs)] text-[var(--vp-color-foreground-white)]">
        <p className="vp-type-title-m">{title}</p>
        <p className="vp-type-body-s">{body}</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={art} alt="" aria-hidden className="absolute right-0 bottom-0 h-[144px] w-auto max-w-none object-contain pointer-events-none" />
    </div>
  </section>
}

/* Logo đối tác: chưa có logo thật → ô giữ chỗ xám đúng Figma ([VSP] Image placeholder ở 1:14983 · 1:14672 — user 30/11 "icon đối tác không đúng"). */
export function PartnerMark({ size = 32, fill = false }: { name?: string; size?: 32 | 48 | 64; fill?: boolean }) {
  return <span aria-hidden className={cn("shrink-0 block bg-secondary", fill ? "size-full" : cn("rounded-[var(--vp-radius-surface-compact)]", size === 64 ? "size-[64px]" : size === 48 ? "size-[48px]" : "size-[32px]"))} />
}

/* Ô ảnh chờ ([VSP] Image placeholder): nền Surface/Secondary + radius token. ImageFrame không có src sẽ báo lỗi ảnh nên không dùng cho placeholder. */
export function ImagePlaceholder({ className, radius = "rounded-8" }: { className?: string; radius?: "rounded-8" | "rounded-14" }) {
  return <span aria-hidden className={cn("block aspect-square bg-secondary shrink-0", radius === "rounded-14" ? "rounded-[var(--vp-radius-surface-inset)]" : "rounded-[var(--vp-radius-surface-compact)]", className)} />
}

export function HomeIndicator() {
  return <div className="h-[21px] shrink-0 flex items-center justify-center" aria-hidden><HomeIndicatorBar /></div>
}

/* ToastBar nổi trong khung 390 (spec ToastBar: lề 22). bottom: 136 trên GlassBar hub (Figma 1:15050 / 1:15063), 112 trên CtaBar (1:15031). */
export function ScreenToast({ message, type = "default", onClose, bottom = 112, actionLabel, onAction }: { message: string | null; type?: "default" | "error" | "success"; onClose: () => void; bottom?: 112 | 136; actionLabel?: string; onAction?: () => void }) {
  if (!message) return null
  return <div role="status" className={cn("absolute left-[var(--vp-space-screen-inset)] right-[var(--vp-space-screen-inset)] z-30", bottom === 136 ? "bottom-[136px]" : "bottom-[calc(var(--vp-space-section-display-gap)_+_var(--vp-space-section-break-spacious))]")}>
    <ToastBar type={type} body={message} onClose={onClose} actionLabel={actionLabel} onAction={onAction} />
  </div>
}

/** Compatibility export: both insurance journeys use the canonical DLS Stepper. */
export function InsuranceStepper(props:{steps:readonly string[];current:number;variant:"numbers"|"labeled"}){return <Stepper {...props} aria-label="Tiến trình mua bảo hiểm"/>}
