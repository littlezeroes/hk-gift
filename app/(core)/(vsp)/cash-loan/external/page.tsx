"use client"

import Link from "next/link"
import { SECTIONS } from "./_kit/registry"
import { FLOW_BASE } from "./_kit/nav"

const FIGMA = "https://www.figma.com/design/B59vkwL2oTi5tjhBfNij3p/?node-id="

/** Mục lục toàn bộ màn Cash Loan External, nhóm theo section Figma. */
export default function CashLoanExternalIndex() {
  return (
    <main className="mx-auto min-h-dvh max-w-[960px] bg-background px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-section-display-gap)] text-foreground">
      {/* dls-allow: raw-heading-header — trang mục lục dev (danh sách màn + link Figma), không phải màn sản phẩm */}
      <h1 className="typo-heading-m pt-[var(--vp-space-section-break-spacious)]">Cash Loan · External</h1>
      <p className="typo-body-s pt-[var(--vp-space-stack-sm)] text-foreground-secondary">Dựng theo Figma “[Financial] Cash Loan (External)”, dùng component và token VSP DLS. Bấm một màn để mở trong khung iPhone.</p>
      {SECTIONS.map((section) => (
        <section key={section.id} className="pt-[var(--vp-space-section-group-gap)]">
          {/* dls-allow: raw-heading-header — tiêu đề nhóm trong trang mục lục dev, không phải màn sản phẩm */}
          <h2 className="typo-title-m pb-[var(--vp-space-stack-md)]">{section.title} <span className="text-foreground-tertiary">· {section.screens.length}</span></h2>
          {section.screens.length === 0 ? (
            <p className="typo-body-s text-foreground-tertiary">Chưa có màn.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-[var(--vp-space-inline-md)] sm:grid-cols-2">
              {section.screens.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)]">
                  <Link href={`${FLOW_BASE}/${s.id}`} className="typo-title-xs min-w-0 flex-1 truncate">{s.title}</Link>
                  <a href={`${FIGMA}${s.figmaNode.replace(":", "-")}`} target="_blank" rel="noreferrer" className="typo-caption-m shrink-0 text-foreground-tertiary">{s.figmaNode}</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </main>
  )
}
