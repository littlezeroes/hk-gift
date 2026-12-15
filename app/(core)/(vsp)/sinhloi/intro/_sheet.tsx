"use client"


import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useEffect, type ReactNode } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { IcXmark } from "./_icons"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Private copy of [VSP] bottomSheet chrome as used in Figma 40027140:64675:
 * sheetHeader (8px grabber spacer + navigation px-22 py-10, xmark on the LEFT, Title/M centred),
 * Slot, fixedBottom (CTA px-22 pt-12 pb-16 + home indicator). The shared BottomSheet only offers a
 * ChevronLeft back on the left and px-16 — reported as a DS gap instead of editing it.
 */
/* Figma 40027140:64675 renders every layer in Inter (also in GreenSM mode) — scoped override, matched 1:1. */
const INTER = "font-[family-name:var(--font-inter)] [--font-title-family:var(--font-inter)] [--font-body-family:var(--font-inter)] [--font-caption-family:var(--font-inter)]"

export function EarnSheet({ open, title, onClose, cta = "Đóng", children }: { open: boolean; title: string; onClose: () => void; cta?: string; children: ReactNode }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = prev }
  }, [open])
  if (!open) return null
  return (
    <div className={`fixed inset-0 z-[60] flex justify-center ${INTER}`} onClick={onClose}>
      <div className="absolute inset-0 bg-overlay backdrop-blur-[5px]" aria-hidden />
      <div className="relative flex h-full w-full max-w-[390px] flex-col justify-end pt-[var(--vp-space-section-break)]">
        <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="flex max-h-full w-full flex-col overflow-hidden rounded-t-[var(--vp-radius-card)] bg-background-muted">
          <div className="shrink-0 pt-[var(--vp-space-stack-sm)]">
            <div className="px-[var(--vp-space-screen-inset)] py-[var(--vp-space-surface-block-inset)]">
              <div className="relative h-[36px]">
                <h2 className="typo-title-m absolute left-1/2 top-[6px] -translate-x-1/2 whitespace-nowrap tracking-[-0.018px] text-foreground">{title}</h2>
                <SurfaceIconButton type="button" aria-label="Đóng" onClick={onClose} className="absolute left-0 top-[6px] size-[24px] text-foreground"><IcXmark /></SurfaceIconButton>
              </div>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto py-[var(--vp-space-stack-lg)]">{children}</div>
          <div className="shrink-0 bg-background">
            <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-md)]"><Button variant="primary" className="w-full" onClick={onClose}>{cta}</Button></div>
            <div className="flex h-[21px] items-center justify-center" aria-hidden><HomeIndicatorBar /></div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Badge "secondary" 19.2px (numbered step dot) ── */
function Dot({ n, className }: { n: number; className?: string }) {
  return <span className={`flex size-[19.2px] items-center justify-center rounded-full bg-foreground font-caption text-[8px] font-medium uppercase leading-[12.8px] text-inverse-foreground ${className ?? ""}`}>{n}</span>
}

const I = "/sinhloi/intro/"
type Tile = { coin: "gold" | "empty" | "silver"; amount?: boolean; date: string; active?: boolean }
const TILES: Tile[] = [
  { coin: "gold", amount: true, date: "12/03" },
  { coin: "gold", date: "12/03" },
  { coin: "empty", date: "12/03" },
  { coin: "gold", amount: true, date: "12/03" },
  { coin: "gold", amount: true, date: "12/03", active: true },
  { coin: "silver", date: "13/03" },
]

/* Figma "Image 1" timeline — the streak instance is drawn at 1.25× (tile 63×72, gap 4). */
function Timeline() {
  return (
    <div className="relative mx-auto h-[145px] w-[312px]">
      <div className="absolute left-[8px] top-[11.8px] h-[91.2px] w-[296px] overflow-hidden rounded-[var(--vp-radius-card-medium)] border-[0.8px] border-border bg-background">
        <div className="absolute left-[-111.6px] top-[9.6px] flex gap-[var(--vp-space-inline-xs)]">
          {TILES.map((t, i) => (
            <div key={i} className={`relative flex h-[72px] w-[63px] flex-col items-center overflow-hidden rounded-[var(--vp-radius-surface-key)] pt-[var(--vp-space-detail-stack)] ${t.active ? "border-[1.5px] border-border-brand bg-background shadow-[0_5px_10px_color-mix(in_srgb,var(--foreground)_5%,transparent)]" : t.coin === "silver" ? "bg-background-muted" : "bg-brand-subtle"}`}>
              {t.active && <span aria-hidden className="absolute left-0 top-[36.5px] h-[79px] w-[60px] rounded-[50%] bg-brand/20 blur-[25px]" />}
              <div className={`relative flex h-[59px] w-full flex-col items-center ${t.active ? "justify-between" : "justify-center gap-[var(--vp-space-detail-gap)]"}`}>
                <img src={t.coin === "gold" ? "/ui-templates/sumeria/vsp/earn/coin-gold.webp?v=earn-green-gold-v1" : `${I}coin-${t.coin}.webp`} alt="" width={24} height={24} decoding="async" className="size-[24px]" />
                <div className="flex h-[32px] w-full flex-col items-center justify-end whitespace-nowrap text-center font-caption">
                  {t.amount && <span className="text-[10px] font-semibold leading-[16px] text-foreground-success">+4.000đ</span>}
                  <span className="text-[10px] font-medium uppercase leading-[16px] text-foreground">{t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* ④ curve + badge */}
      <svg className="absolute left-[141px] top-[9px] text-foreground" width="92.36" height="47.58" viewBox="0 0 92.3591 47.5762" fill="none" aria-hidden><path d="M0.359082 47.4L18.1553 11.1406C21.382 4.56619 28.0677 0.4 35.3912 0.4H92.3591" stroke="currentColor" strokeWidth="0.8" /></svg>
      <Dot n={4} className="absolute left-[224px] top-0" />
      {/* ① ② ③ stems + badges */}
      {[{ n: 1, stem: "left-[61.2px]", dot: "left-[52px]" }, { n: 2, stem: "left-[128.2px]", dot: "left-[119px]" }, { n: 3, stem: "left-[199.2px]", dot: "left-[190px]" }].map(({ n, stem, dot }) => (
        <div key={n} className="contents">
          <span aria-hidden className={`absolute top-[88px] h-[40px] w-[0.8px] bg-foreground ${stem}`} />
          <Dot n={n} className={`absolute top-[125.7px] ${dot}`} />
        </div>
      ))}
    </div>
  )
}

export function SheetLai({ open, onClose }: { open: boolean; onClose: () => void }) {
  const cap = "font-caption text-[12px] font-semibold leading-[20px] text-foreground"
  const op = "absolute font-title text-[16px] font-medium leading-[24px] text-foreground"
  return (
    <EarnSheet open={open} title="Công thức tính lợi nhuận" onClose={onClose}>
      {/* user 02/12 "bỏ cái này": bỏ hình đồng xu + chú thích 1–4, chỉ giữ công thức. */}
      <p className="typo-body-s px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)] text-foreground">Lợi nhuận hàng ngày được tính theo công thức sau:</p>
      <section className="px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-md)]">
        <div className="rounded-[var(--vp-radius-input)] bg-brand-subtle px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]">
          <div className="relative h-[72px] w-[347px]">
            <p className={`${cap} absolute left-0 top-[12px] w-[126px]`}>Lợi nhuận mỗi ngày tạm tính (VND)</p>
            <span className={`${op} left-[126px] top-[23px]`}>=</span>
            <p className={`${cap} absolute left-[149px] top-0 w-[95px]`}>Số dư<br />sinh lời (VND) *</p>
            <span className={`${op} left-[250px] top-[8px] w-[10px]`}>x</span>
            <p className={`${cap} absolute left-[268px] top-0 w-[79px]`}>Tỷ suất<br />lợi nhuận (%)</p>
            <span aria-hidden className="absolute left-[149px] top-[44px] h-[2px] w-[191px] bg-foreground" />
            <p className={`${cap} absolute left-[223px] top-[52px] w-[64px] text-center`}>365 ngày</p>
          </div>
        </div>
      </section>
      <section className="px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-md)]">
        <div className="rounded-[var(--vp-radius-input)] bg-brand-subtle px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)]">
          {/* user 2026-11-27 "lệch so với bên cạnh": cùng cột với hàng trên — dấu = ở 126, vế phải 149→347 căn giữa như phân số */}
          <div className="relative h-[40px] w-[347px]">
            <p className={`${cap} absolute left-0 top-0 w-[126px]`}>Lợi nhuận tháng (VND)</p>
            <span className={`${op} left-[126px] top-[8px]`}>=</span>
            <p className={`${cap} absolute left-[149px] top-0 w-[198px] text-center`}>Tổng lợi nhuận mỗi ngày tạm tính trong tháng (VND)</p>
          </div>
        </div>
      </section>
    </EarnSheet>
  )
}
