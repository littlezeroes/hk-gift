import type { ComponentType } from "react"

/** Một màn trong flow Cash Loan External (Figma B59vkwL2oTi5tjhBfNij3p). */
export interface ScreenDef {
  /** slug duy nhất toàn flow, dạng `<section>-<tên>` — dùng làm URL /cash-loan/external/<id> */
  id: string
  /** tên màn tiếng Việt, hiện ở trang mục lục */
  title: string
  /** node id Figma gốc, ví dụ "206:75804" */
  figmaNode: string
  Component: ComponentType
}

export interface SectionDef {
  id: string
  title: string
  screens: ScreenDef[]
}
