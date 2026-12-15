"use client"

import * as React from "react"
import { ResultShader } from "./background"
import Image from "next/image"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { HomeIndicator } from "@core/components/ui/device"
import { cn } from "@core/lib/utils"
import css from "./history.module.css"
import { usePhoneOverlayFocus } from "@registry/hooks/use-phone-overlay-focus"
import { HistoryStatusBar } from "./status-bar"

const A = "/core-wallet/history/"

export function HistoryFrame({ title, children, onBack, trailing, tabs, footer, close = false, detail = false, scenarioId, hideBack = false, height, result = false, earn = false, overlay, className, plainHeader = false, onScroll }: {
  title: string; children: React.ReactNode; onBack: () => void; trailing?: React.ReactNode; tabs?: React.ReactNode; footer?: React.ReactNode; close?: boolean; detail?: boolean; scenarioId: string; hideBack?: boolean; height?: number | string; result?: boolean; earn?: boolean; overlay?: React.ReactNode; className?: string
  /** DLS Header exactly as the component draws it (left title, no centring / font overrides) — history list (Figma k8O7 40027461:15909). */
  onScroll?: () => void
  plainHeader?: boolean
}) {
  const frame = React.useRef<HTMLDivElement>(null)
  usePhoneOverlayFocus(frame, Boolean(overlay))
  /* Result header is black (Home backdrop): ask the embedding host for a light status bar while it shows. */
  React.useEffect(() => {
    if (!result || window.parent === window) return
    const target = document.referrer ? new URL(document.referrer).origin : window.location.origin
    window.parent.postMessage({ type: "vsp:status-ink", light: true }, target)
    return () => window.parent.postMessage({ type: "vsp:status-ink", light: false }, target)
  }, [result])
  return <div ref={frame} className={cn(css.screen, close && css.filterFrame, detail && css.detail, result&&css.result,earn&&css.earn, className)} style={height ? { height } : undefined} data-core-phone data-scenario={scenarioId} data-history-source>
    <div className="contents" inert={overlay ? true : undefined} aria-hidden={overlay ? true : undefined}>
    {detail && <Image unoptimized loading="eager" src={`${A}66cb6.png`} alt="" width={390} height={356} className={css.detailPattern} />}
    {result ? <header data-result-header className={css.resultHeader}><ResultShader /><HistoryStatusBar inverse />{/* eslint-disable-next-line @next/next/no-img-element */}<span className={css.resultLogo} data-vinpay-logo>{/* Huy 15/12 "logo là logo vinpay đã chốt", "full thay đổi cho logo vinpay", "sao mày đổi màu logo": logo ngang VinPay trắng (giữ màu chữ cũ) (bộ VinClub-VinPay-Logo 2) cho mọi brand, header đen như VCL */}<img src="/brand/vinpay-2026/vinpay-horizontal-gold.svg" alt="VinPay" width={138} height={40} />{/* Huy 15/12 "header logo sai … logo color": logo ngang màu (vàng, bộ 2026) */}</span></header> : <header className={css.header}>
      <HistoryStatusBar />
      <Header hostTypography showStatusBar={false} background={false} title={title}
        leading={hideBack ? <span className="size-[44px] block" /> : <IconButton icon={close ? "close" : "back"} label={close ? "Đóng bộ lọc" : "Quay lại"} onClick={onBack} />}
        trailing={trailing ?? (plainHeader ? undefined : <span className="size-[44px] block" />)} />
      {tabs}
    </header>}
    <div className={cn(css.scroll,result&&css.resultBody)} data-result-body={result||undefined} data-core-scroll onScroll={onScroll}>{children}</div>
    {footer || detail || result ? <div className={css.footer} data-core-footer>{footer}<div className={css.homeBar} /></div> : <div className={css.homeIndicatorDock} data-history-bottom-mask aria-hidden="true"><Image src={`${A}a0034.png`} alt="" width={134} height={5} className={css.indicator} /><HomeIndicator transparent className={css.darkHomeIndicator} /></div>}
    </div>
    {overlay}
  </div>
}
