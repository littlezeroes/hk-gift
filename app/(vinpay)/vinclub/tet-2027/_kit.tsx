"use client"

/**
 * UI kit của game Mở Cửa Tết.
 *
 * Mọi mảnh ở đây là một miếng art do Codex vẽ, cắt nền xanh, rồi bọc lại thành
 * component. Màn game chỉ được dùng các component trong file này — không màn nào
 * tự trỏ thẳng vào file ảnh, để đổi art chỉ phải sửa một chỗ.
 *
 * Nút và thanh ngang co giãn bằng `border-image`: hai đầu viên nhộng được cắt ra
 * và giữ nguyên, chỉ phần giữa kéo dài. Bề rộng viền luôn bằng nửa chiều cao nút
 * nên tỉ lệ hai đầu không bao giờ méo.
 */

import type { ReactNode } from "react"
import Image from "next/image"
import { PaymentBadgeIndicator as BadgeIndicator } from "@vsp/design-system/components/base/badge/badge"

export const KIT = "/vinclub/tet-2027/kit"

/* ── Nút ─────────────────────────────────────────────────────────────── */

export type ButtonTone = "primary" | "secondary" | "glow"

export function GameButton({
  children, sub, tone = "primary", height = 56, disabled, onPress, className = "",
}: {
  children: ReactNode
  /** Dòng phụ nhỏ bên trong nút, như "Tiến độ hôm nay 1/3" ở ref 同程旅行. */
  sub?: ReactNode
  tone?: ButtonTone
  /** Chiều cao tối thiểu của nút, px. */
  height?: number
  disabled?: boolean
  onPress?: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onPress}
      style={{ ["--tet-btn-h" as string]: `${height}px` }}
      className={`tet-btn tet-btn-${tone} ${className}`}
    >
      <span className="tet-btn-label typo-title-xs">{children}</span>
      {sub && <span className="tet-btn-sub typo-caption-2xs">{sub}</span>}
    </button>
  )
}

export function RoundButton({
  children, label, size = 48, onPress,
}: { children: ReactNode; label: string; size?: number; onPress?: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onPress}
      style={{ width: size, height: size }}
      className="tet-btn-round grid place-items-center"
    >
      {children}
    </button>
  )
}

/* ── HUD ─────────────────────────────────────────────────────────────── */

export function HudPill({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return (
    <span className="tet-pill inline-flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-s-caps font-semibold tabular-nums">
      {icon}
      {children}
    </span>
  )
}

/** Thanh tiến trình: rãnh là art, phần đầy là gradient vàng. */
export function GameBar({ percent, height = 18 }: { percent: number; height?: number }) {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <span
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ ["--tet-bar-h" as string]: `${height}px` }}
      className="tet-bar"
    >
      <span className="tet-bar-fill" style={{ width: `${clamped}%` }} />
    </span>
  )
}

/* ── Hộp chứa ────────────────────────────────────────────────────────── */

/** Tấm khung chạm — dùng cho khối nội dung trên nền tranh. */
export function GamePanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`tet-frame ${className}`}>{children}</div>
}

/** Tên chiến dịch hoặc tên màn: chữ trắng đậm trên gradient, không dùng biển chạm. */
export function GameTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)] text-center">
      <h1 className="tet-title typo-heading-m">{children}</h1>
      {sub && <p className="tet-title typo-caption-m opacity-95">{sub}</p>}
    </div>
  )
}

/** Thẻ trắng nổi, bo lớn — dùng cho hộp thoại và màn thưởng. */
export function GameDialog({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="tet-dialog">
      {title && <p className="pb-[var(--vp-space-stack-md)] text-center typo-title-s text-foreground">{title}</p>}
      {children}
    </div>
  )
}

/* ── Vật thể ─────────────────────────────────────────────────────────── */

export function LocBox({ open = false, size = 176 }: { open?: boolean; size?: number }) {
  return (
    <Image
      src={`${KIT}/${open ? "box-open" : "box-closed"}.png`}
      alt=""
      width={size}
      height={size}
      className="object-contain"
      style={{ width: size, height: "auto" }}
    />
  )
}

export type KitIconName =
  | "coin" | "turn" | "flame" | "freeze"
  | "pouch" | "ticket" | "scroll" | "trophy"
  | "gate"

/** Icon cắt ra từ sheet 2x2 nên cả bộ cùng một chất liệu vàng. */
export function KitIcon({ name, size = 20 }: { name: KitIconName; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 bg-contain bg-center bg-no-repeat"
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${KIT}/${name === "gate" ? "gate-open" : `icon-${name}`}.png)`,
      }}
    />
  )
}

/* ── Thanh lối vào dưới sảnh ─────────────────────────────────────────── */

/**
 * Thanh lối vào dùng [VSP] GlassBar của DLS, không tự dựng.
 * GlassBar chỉ có icon + label, nên con số đi kèm được gắn thành BadgeIndicator
 * ngay trên icon: "Túi Lộc" là label, "12" là badge.
 */
export function dockItem({
  icon, label, value, count, srLabel,
}: { icon: KitIconName; label: string; value: string; count?: string; srLabel?: string }) {
  return {
    value,
    label,
    icon: (
      <span className="relative inline-flex size-6 items-center justify-center">
        <KitIcon name={icon} size={24} />
        {count && (
          <BadgeIndicator
            type="label"
            outline
            className="absolute -right-[var(--vp-space-inline-md)] -top-[var(--vp-space-detail-stack)]"
            aria-hidden="true"
          >
            {count}
          </BadgeIndicator>
        )}
        <span className="sr-only">{srLabel ?? label}</span>
      </span>
    ),
  }
}

/* ── Mảnh clone từ ref Alipay 理财周 và 同程旅行 ───────────────────────── */

/**
 * Ô token sưu tập. Nhãn nằm DƯỚI thẻ, không nằm trong — thẻ chỉ chứa hình,
 * nên cùng một ô dùng được cho vật phẩm, mã dự thưởng và thẻ bộ sưu tập.
 */
export function TokenCard({
  label, icon, owned = false, badge, onPress,
}: { label: string; icon?: ReactNode; owned?: boolean; badge?: number; onPress?: () => void }) {
  const Tag = onPress ? "button" : "div"
  return (
    <Tag
      {...(onPress ? { type: "button", onClick: onPress } : {})}
      className="flex min-w-0 flex-col items-center gap-[var(--vp-space-detail-stack)]"
    >
      <span className={`relative grid aspect-square w-full place-items-center ${owned ? "tet-token" : "tet-token-empty"}`}>
        {owned ? icon : <span className="typo-caption-2xs text-foreground-tertiary">chưa có</span>}
        {badge !== undefined && badge > 0 && (
          <span className="tet-token-badge grid place-items-center typo-caption-2xs">{badge}</span>
        )}
      </span>
      <span className={`truncate text-center typo-caption-2xs ${owned ? "text-foreground" : "text-foreground-tertiary"}`}>
        {label}
      </span>
    </Tag>
  )
}

/** Đồng hồ tiến trình đóng khung: rãnh + số, nhãn cấp nằm ngay dưới. */
export function Gauge({
  percent, value, level,
}: { percent: number; value: string; level: string }) {
  return (
    <div className="tet-gauge flex flex-col items-center gap-[var(--vp-space-detail-stack)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
      <div className="flex w-full items-center gap-[var(--vp-space-item-gap-compact)]">
        <span className="min-w-0 flex-1"><GameBar percent={percent} height={12} /></span>
        <span className="typo-caption-s font-semibold tabular-nums">{value}</span>
      </div>
      <span className="typo-caption-s-caps font-semibold">{level}</span>
    </div>
  )
}

/** Dải nút tròn bám mép phải của sảnh: thể lệ, âm thanh, quà. */
export function SideRail({ children }: { children: ReactNode }) {
  return <div className="tet-rail">{children}</div>
}
