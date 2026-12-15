"use client"

import type * as React from "react"
import { Header, type HeaderProps } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { cn } from "@core/lib/utils"
import home from "../driver-home/home.module.css"
import css from "./page-header.module.css"

/** Shared header for the current wallet payment and activation screens. */
export function WalletPageHeader({ title, subtitle, eyebrow, onBack, close = false, trailing, headerContent }: {
  title?: string; subtitle?: string; eyebrow?: string; onBack: () => void; close?: boolean; trailing?: React.ReactNode; headerContent?: React.ReactNode
}) {
  /* Bỏ nút Home "Về VinClub" khi nhúng trong VinClub (04/11): chỉ còn nút Quay lại. */
  return <WalletDlsHeader title={title} description={subtitle} eyebrow={eyebrow} painted={false} headerContent={headerContent} trailing={trailing}
    leading={<IconButton icon={close ? "close" : "back"} label={close ? "Đóng xác thực" : "Quay lại"} tone="white" onClick={onBack} />} />
}

/** Keep existing DLS slots/actions while applying the current wallet header composition. */
export function WalletDlsHeader({ title, largeTitle, description, eyebrow, leading, className, painted, background, headerContent, ...props }: HeaderProps & { eyebrow?: string; painted?: boolean; headerContent?: React.ReactNode }) {
  const label = largeTitle ?? title
  if (!eyebrow && !description && !headerContent && (typeof label === "string" || label == null)) return <Header hostTypography {...props} variant="default" title={label} leading={leading} background={false} textTheme="white"
    className={cn(className, home.hero, css.header, (painted ?? background !== false) && css.painted)}
    data-wallet-header="home" data-wallet-header-layout="standard" />
  return <Header hostTypography {...props} variant="default" background={false} textTheme="white"
    className={cn(className, home.hero, css.header, (painted ?? background !== false) && css.painted)}
    data-wallet-header="home" data-wallet-header-layout="standard"
    leading={<div className={css.leading}>{leading}<div className={css.copy}>
      {eyebrow && <p className="[font-family:var(--vp-type-caption-s-caps-family)] [font-size:var(--vp-type-caption-s-caps-size)] [line-height:var(--vp-type-caption-s-caps-line-height)] [font-weight:var(--vp-type-caption-s-caps-weight)] [letter-spacing:var(--vp-type-caption-s-caps-letter-spacing)] uppercase text-foreground-secondary truncate">{eyebrow}</p>}
      {headerContent && <div className={css.center}>{headerContent}</div>}
      {/* dls-allow: raw-heading-header — title + subtitle stack inside the DLS Header leading slot (Header has no subtitle/eyebrow prop) */}
      {!headerContent && label && <h2 className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)] truncate">{label}</h2>}
      {description && <p className="[font-family:var(--vp-type-caption-2xs-family)] [font-size:var(--vp-type-caption-2xs-size)] [line-height:var(--vp-type-caption-2xs-line-height)] [font-weight:var(--vp-type-caption-2xs-weight)] [letter-spacing:var(--vp-type-caption-2xs-letter-spacing)] text-foreground-secondary truncate">{description}</p>}
    </div></div>} />
}
