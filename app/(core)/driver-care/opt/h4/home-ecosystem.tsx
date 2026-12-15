"use client"

import Link from "next/link"
import { ChevronRight, Crown } from "../../_icons"
import { RANK_CONFIG } from "../../rank-config"
import { SafeImg } from "./home-states"
import styles from "./home.module.css"

type Href = (path: string, extra?: Record<string, string>) => string
const ART = "/driver-care/visuals/gsm-ecosystem"

/* Ưu đãi độc quyền Vingroup (20/10): không còn section riêng.
 *  - NOXH Vinhomes: card ngang ngay trên banner (2 hạng cao nhất: Xuất sắc + Tốt)
 *  - Vinpearl/VinWonders (voucher nghỉ dưỡng) + Khám sức khỏe lưu động: vào "Ưu đãi dành cho bạn", gắn nhãn vương miện */
export const EXCLUSIVE_DEAL_IMAGE = "/nghi-duong.png"
export const KHAM = { id: "kham", label: "Khám sức khỏe lưu động tại Depot", sub: "Đăng ký ngày khám", art: `${ART}/kham-v2.webp`, cat: "suc-khoe" as const }

/** Card ngang NOXH: chữ trái · ảnh phải 128×112 · tên + mô tả viết đủ (không cắt …) · CTA "Khám phá ngay" (cả card bấm được) */
export function NoxhCard({ rank, href }: { rank: number; href: Href; broken?: boolean }) {
  if (rank < 3) return null
  /* 20/10: dạng QUYỀN LỢI đã mở khoá, không phải banner — dòng thấp ~76px · icon 3D nhỏ chuyển động từng khung hình (sprite 4 khung)
   * · trạng thái cá nhân "Dành riêng cho hạng X" · mũi tên thay nút. Giữ viền gradient theo hạng. */
  return <section data-group="noxh" aria-label="Ưu đãi mua nhà ở xã hội" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
    <Link prefetch={false} href={href("/driver-care/opt/h4/noxh", { from: "h4" })}
      data-tier={rank} className={`${styles.rankBorder} flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 p-[var(--vp-space-surface-block-inset)] pr-[var(--vp-space-card-padding-compact)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}>
      <span aria-hidden="true" className="flex size-[56px] shrink-0 items-center justify-center rounded-14 bg-brand-subtle">
        <span className={styles.noxhSprite} />
      </span>
      <span className="min-w-0 flex-1 flex flex-col">
        <span className="typo-caption-m text-foreground-brand">Dành riêng cho hạng {RANK_CONFIG[rank]?.label}</span>
        <span className="typo-title-xs">Mua nhà ở xã hội Vinhomes</span>
        <span className="typo-body-s text-foreground-secondary">Giảm 1,5–3,5% · vay đến 90%</span>
      </span>
      <ChevronRight size={20} aria-hidden="true" className="shrink-0 text-foreground-tertiary" />
    </Link>
  </section>
}

/** Nhãn "riêng": vương miện. dark = trên ảnh (nền tối mờ), light = trên nền trắng */
export function ExclusiveTag({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return <span className={tone === "dark"
    ? "inline-flex h-[24px] items-center gap-[var(--vp-space-inline-xs)] rounded-full bg-grey-1000/70 px-[var(--vp-space-inline-md)] typo-caption-m text-grey-00 backdrop-blur-[6px]"
    : "self-start inline-flex h-[20px] items-center gap-[var(--vp-space-inline-xs)] rounded-full bg-yellow-100 px-[var(--vp-space-inline-sm)] typo-caption-m text-yellow-800"}>
    <Crown size={12} />{children}
  </span>
}
