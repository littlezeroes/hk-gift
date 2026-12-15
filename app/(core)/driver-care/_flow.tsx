"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft, X } from "./_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { useDC, type Lv } from "./_ui"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * 3 module độc lập — mỗi module có entry riêng, nhận `from` và trả về đúng nơi gọi:
 *   A. Onboarding  /driver-care/ob      consent → Home Driver Care (lv=l1)
 *   B. eKYC        /driver-care/ekyc    gọi khi cần (tài chính, việc cần làm) → lv=l2
 *   C. Link ví/NH  /driver-care/link    cần eKYC trước; gọi khi nạp/rút/thanh toán tự động
 */

export const RETURN_TO: Record<string, { path: string; label: string }> = {
  home: { path: "/driver-care/home", label: "Về Driver Care" },
  "ung-luong": { path: "/driver-care/home/ung-luong", label: "Tiếp tục ứng lương" },
  link: { path: "/driver-care/link", label: "Tiếp tục liên kết ngân hàng" },
}

export function useFlow() {
  const dc = useDC()
  const from = useSearchParams().get("from") ?? "home"
  const ret = RETURN_TO[from] ?? RETURN_TO.home
  /** href for the module exit, upgrading the level */
  const exit = (lv: Lv) => dc.href(ret.path, { lv }).replace(/([?&])from=[^&]*&?/, "$1").replace(/[?&]$/, "")
  return { ...dc, from, ret, exit }
}

export function FlowScreen({
  title, step, children, cta, close, confirmExit,
}: {
  title?: string
  /** e.g. "Bước 1/3" — shown under the title */
  step?: string
  children: React.ReactNode
  cta?: React.ReactNode
  /** X instead of back (module entry screens) */
  close?: boolean
  /** Show "Thoát quá trình xác thực?" before leaving */
  confirmExit?: boolean
}) {
  const router = useRouter()
  const { exit, lv } = useFlow()
  const [ask, setAsk] = React.useState(false)
  const leave = () => (confirmExit ? setAsk(true) : router.back())

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <Header hostTypography
        title={title}
        leading={
          <SurfaceIconButton type="button" aria-label={close ? "Đóng" : "Quay lại"} onClick={leave} glyphSize="large">
            {close ? <X /> : <ChevronLeft />}
          </SurfaceIconButton>
        }
        trailing={step ? <span className="typo-caption-m-subtle text-foreground-secondary">{step}</span> : undefined}
      />
      <div className={cta ? "flex-1 overflow-y-auto pb-[var(--vp-layout-clearance-glass-navigation-content)]" : "flex-1 overflow-y-auto pb-[var(--vp-space-section-break)]"}>{children}</div>
      {cta ? (
        <FixedBottom showHomeIndicator>{cta}</FixedBottom>
      ) : (
        <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>
      )}
      <Dialog
        open={ask}
        onClose={() => setAsk(false)}
        iconType="warning"
        type="icon"
        title="Thoát quá trình xác thực?"
        description="Tiến trình hiện tại chưa hoàn tất. Bạn vẫn dùng được ưu đãi Driver Care, có thể xác thực lại bất cứ lúc nào."
        className="self-center"
        primaryLabel="Thoát"
        secondaryLabel="Ở lại"
        footerProps={{ primaryProps: { intent: "danger", onClick: () => router.push(exit(lv)) }, secondaryProps: { onClick: () => setAsk(false) } }}
      />
    </div>
  )
}

/** Camera / illustration placeholder */
export function Frame({ label, className = "h-[220px]" }: { label: string; className?: string }) {
  return (
    <div className={`mx-[var(--vp-space-item-gap)] rounded-28 bg-secondary flex items-center justify-center typo-body-s text-foreground-tertiary ${className}`}>
      {label}
    </div>
  )
}

export function Steps({ items, current }: { items: string[]; current: number }) {
  return (
    <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-md)]">
      {items.map((s, i) => (
        <div key={s} className="flex items-center gap-[var(--vp-space-inline-lg)]">
          <span className={`size-[32px] rounded-full flex items-center justify-center typo-title-xs ${i < current ? "bg-success-subtle text-foreground-success" : i === current ? "bg-brand text-brand-foreground" : "bg-secondary text-foreground-secondary"}`}>{i + 1}</span>
          <span className="typo-body-m">{s}</span>
        </div>
      ))}
    </div>
  )
}

export { Link }
