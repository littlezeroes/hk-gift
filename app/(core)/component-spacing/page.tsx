"use client"

/* Thử spacing theo thứ bậc cho 3 component (user 2026-11-23: "spacing là 1 phần của hierarchy", "ontology cho từng component",
 * "thử 3 component ở 1 page riêng"). Mỗi component: render thật → đo từng quan hệ → so token → kiểm "trong < ngoài".
 * Spec ở cuối mỗi khối là dạng sẽ ghi vào packages/design-system/component-decisions.json (nguồn sinh ontology). Chưa ghi. */

import * as React from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"

type Edge = "left" | "right" | "top" | "bottom"
type Relation = { id: string; label: string; level: 0 | 1 | 2 | 3 | 4 | "khung"; token: string; px: number; a: string; aEdge: Edge; b: string; bEdge: Edge }
type Spec = { component: string; source: string; note: string; relations: Relation[]; order: [string, string][] }

const LEVEL_NAME: Record<string, string> = { "0": "0 · trong phần tử", "1": "1 · trong cụm", "2": "2 · giữa mục cùng nhóm", "3": "3 · giữa nhóm", "4": "4 · giữa section", khung: "Khung màn" }
const LEVEL_COLOR: Record<string, string> = { "0": "var(--vp-color-component-spacing-inspector-level-0)", "1": "var(--vp-color-component-spacing-inspector-level-1)", "2": "var(--vp-color-component-spacing-inspector-level-2)", "3": "var(--vp-color-component-spacing-inspector-level-3)", "4": "var(--vp-color-component-spacing-inspector-level-4)", khung: "var(--vp-color-component-spacing-inspector-level-khung)" }

const SPECS: Spec[] = [
  { component: "Header", source: "packages/design-system/components/ui/header.tsx", note: "Biến thể large-title-28: tên màn và mô tả là một cụm (tầng 1), cách nhau nhỏ nhất.",
    relations: [
      { id: "inset", label: "Mép màn ↔ tiêu đề", level: "khung", token: "space-screen-inset", px: 22, a: "@frame", aEdge: "left", b: "[data-slot=header-large-title] h1", bEdge: "left" },
      { id: "title-desc", label: "Tiêu đề ↔ mô tả", level: 1, token: "space-stack-sm", px: 8, a: "[data-slot=header-large-title] h1", aEdge: "bottom", b: "[data-slot=header-large-title] p", bEdge: "top" },
    ], order: [] },
  { component: "FixedBottom", source: "packages/design-system/components/ui/fixed-bottom.tsx", note: "Nút chính và hành động phụ là một nhóm hành động (tầng 2). Lề trên của vùng nút không nhỏ hơn khoảng cách giữa hai hành động.",
    relations: [
      { id: "inset", label: "Mép màn ↔ nút", level: "khung", token: "space-screen-inset", px: 22, a: "@frame", aEdge: "left", b: "[data-stack] > :first-child", bEdge: "left" },
      { id: "top", label: "Mép trên vùng nút ↔ nút", level: 2, token: "space-12", px: 12, a: "[data-slot=fixed-bottom]", aEdge: "top", b: "[data-stack] > :first-child", bEdge: "top" },
      { id: "action-gap", label: "Nút chính ↔ hành động phụ", level: 2, token: "space-action-gap", px: 12, a: "[data-stack] > :first-child", aEdge: "bottom", b: "[data-stack] > :last-child", bEdge: "top" },
    ], order: [["action-gap", "top"]] },
  { component: "ItemListItem (dòng danh sách)", source: "packages/design-system/components/ui/item-list.tsx", note: "Nhãn và dòng phụ là một cụm (tầng 1). Hai dòng là hai mục cùng nhóm (tầng 2): phải cách xa hơn nhãn ↔ dòng phụ để mắt thấy mỗi dòng là một khối.",
    relations: [
      { id: "prefix-text", label: "Logo ↔ chữ", level: 0, token: "space-inline-lg", px: 12, a: "[data-list] > div > :nth-child(1) > :first-child", aEdge: "right", b: "[data-list] > div > :nth-child(1) > :nth-child(2)", bEdge: "left" },
      { id: "label-sub", label: "Nhãn ↔ dòng phụ", level: 1, token: "space-stack-xs", px: 4, a: "[data-list] > div > :nth-child(1) > :nth-child(2) > :first-child", aEdge: "bottom", b: "[data-list] > div > :nth-child(1) > :nth-child(2) > :nth-child(2)", bEdge: "top" },
      { id: "row-pad", label: "Padding trên/dưới của dòng", level: 2, token: "space-card-padding-compact", px: 12, a: "[data-list] > div > :nth-child(1)", aEdge: "top", b: "[data-list] > div > :nth-child(1) > :nth-child(2)", bEdge: "top" },
      { id: "row-row", label: "Chữ dòng 1 ↔ chữ dòng 2 (nhìn thấy)", level: 2, token: "2 × space-card-padding-compact", px: 24, a: "[data-list] > div > :nth-child(1) > :nth-child(2)", aEdge: "bottom", b: "[data-list] > div > :nth-child(2) > :nth-child(2)", bEdge: "top" },
    ], order: [["label-sub", "row-row"]] },
]

type Measured = Relation & { v: number | null; ok: boolean; box?: { x: number; y: number; w: number; h: number } }

function measure(frame: HTMLElement, spec: Spec): Measured[] {
  const fr = frame.getBoundingClientRect()
  const get = (sel: string) => sel === "@frame" ? frame : frame.querySelector<HTMLElement>(sel)
  return spec.relations.map(r => {
    const A = get(r.a), B = get(r.b)
    if (!A || !B) return { ...r, v: null, ok: false }
    const a = A.getBoundingClientRect(), b = B.getBoundingClientRect()
    const v = Math.round((b[r.bEdge] - a[r.aEdge]) * 2) / 2
    const horizontal = r.aEdge === "left" || r.aEdge === "right"
    const box = horizontal
      ? { x: a[r.aEdge] - fr.left, y: b.top - fr.top + b.height / 2 - 1, w: v, h: 2 }
      : { x: b.left - fr.left + 6, y: a[r.aEdge] - fr.top, w: 2, h: v }
    return { ...r, v, ok: Math.abs(v - r.px) <= 0.5, box }
  })
}

function Block({ spec, children, height }: { spec: Spec; children: React.ReactNode; height: number }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [rows, setRows] = React.useState<Measured[]>([])
  React.useEffect(() => { const t = setTimeout(() => ref.current && setRows(measure(ref.current, spec)), 700); return () => clearTimeout(t) }, [spec])
  const byId = Object.fromEntries(rows.map(r => [r.id, r]))
  const orderChecks = spec.order.map(([inner, outer]) => { const a = byId[inner], b = byId[outer]; return { inner: a?.label, outer: b?.label, a: a?.v, b: b?.v, ok: a?.v != null && b?.v != null && a.v <= b.v } })
  const json = { component: spec.component, governedBy: "rule:spacing-proximity", spacing: spec.relations.map(r => ({ relation: r.label, level: r.level, token: r.token, px: r.px })) }
  const fails = rows.filter(r => !r.ok).length + orderChecks.filter(o => !o.ok).length
  return <section className="cp-block">
    <div className="cp-head"><h2>{spec.component}</h2><span className={fails ? "cp-chip bad" : "cp-chip ok"}>{rows.length ? (fails ? `${fails} chỗ lệch` : "Khớp") : "Đang đo…"}</span></div>
    <p className="cp-note">{spec.note} <code>{spec.source}</code></p>
    <div className="cp-grid">
      <div className="cp-frame" ref={ref} style={{ height }} data-frame>
        {children}
        <div className="cp-overlay" aria-hidden>{rows.map(r => r.box && <div key={r.id} className="cp-mark" style={{ left: r.box.x, top: r.box.y, width: Math.max(2, r.box.w), height: Math.max(2, r.box.h), background: LEVEL_COLOR[String(r.level)] }}><span style={{ background: LEVEL_COLOR[String(r.level)] }}>{r.v}</span></div>)}</div>
      </div>
      <div className="cp-side">
        <table><thead><tr><th>Quan hệ</th><th>Tầng</th><th>Token</th><th>Chuẩn</th><th>Đo</th><th /></tr></thead>
          <tbody>{rows.map(r => <tr key={r.id}><td>{r.label}</td><td><span className="cp-level" style={{ background: LEVEL_COLOR[String(r.level)] }} />{LEVEL_NAME[String(r.level)]}</td><td><code>{r.token}</code></td><td className="num">{r.px}</td><td className="num">{r.v ?? "—"}</td><td><span className={r.ok ? "cp-dot ok" : "cp-dot bad"} /></td></tr>)}</tbody></table>
        {orderChecks.length > 0 && <div className="cp-order"><b>Kiểm thứ bậc (trong ≤ ngoài)</b>{orderChecks.map((o, i) => <p key={i} className={o.ok ? "ok" : "bad"}>{o.ok ? "✓" : "✗"} {o.inner} ({o.a}) ≤ {o.outer} ({o.b})</p>)}</div>}
        <details><summary>Spec cho ontology (sẽ ghi vào component-decisions.json)</summary><pre>{JSON.stringify(json, null, 2)}</pre></details>
      </div>
    </div>
  </section>
}

const back = <IconButton icon="back" label="Quay lại" onClick={() => {}} />

export default function ComponentSpacing() {
  return <main className="cp">
    <style>{CSS}</style>
    <header className="cp-top">
      <p className="cp-eyebrow">Spacing theo thứ bậc · thử 3 component</p>
      <h1>Gần nhau là liên quan nhau</h1>
      <p className="cp-lead">Mỗi khoảng cách trong component là một <b>quan hệ</b>, gắn một <b>tầng thứ bậc</b> và một <b>token vai trò</b>. Luật: tầng càng ra ngoài thì khoảng cách càng lớn. Trang đo trên component thật (khung 390) và kiểm cả token lẫn thứ bậc.</p>
      <div className="cp-legend">{Object.entries(LEVEL_NAME).map(([k, v]) => <span key={k}><i style={{ background: LEVEL_COLOR[k] }} />{v}</span>)}</div>
    </header>
    <Block spec={SPECS[0]} height={220}>
      <Header hostTypography variant="large-title-28" background={false} leading={back} largeTitle="Liên kết ngân hàng" description="Liên kết tài khoản ngân hàng chính chủ để sử dụng Chuyển tiền." />
    </Block>
    <Block spec={SPECS[1]} height={210}>
      <div style={{ height: 40 }} />
      <FixedBottom showHomeIndicator><div data-stack style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--vp-space-stack-md)" }}><Button className="w-full" size="48">Thử lại</Button><TextButton size="24">Để sau</TextButton></div></FixedBottom>
    </Block>
    <Block spec={SPECS[2]} height={190}>
      <div style={{ padding: "var(--vp-space-card-padding) var(--vp-space-screen-inset)" }} data-list>
        <ItemList>
          <ItemListItem prefixType="avatar" label="Techcombank" subtitle="Tài khoản •••• 1234" prefix={<img src="/vsp-dls/bank-logos/techcombank.svg" width={40} height={40} alt="" />} showChevron />
          <ItemListItem prefixType="avatar" label="Vietcombank" subtitle="Tài khoản •••• 5678" prefix={<img src="/vsp-dls/bank-logos/vietcombank.svg" width={40} height={40} alt="" />} showChevron />
        </ItemList>
      </div>
    </Block>
  </main>
}

const CSS = `
.cp{min-height:100vh;height:100vh;overflow:auto;background:var(--vp-color-component-playbook-canvas);color:var(--vp-color-component-playbook-ink);font:14px/1.55 Inter,system-ui,sans-serif;padding:var(--vp-space-section-group-gap) max(var(--vp-space-section-gap),env(safe-area-inset-left,0px)) calc(2 * var(--vp-space-section-break));display:flex;flex-direction:column;gap:var(--vp-space-section-gap)}
.cp-top{display:flex;flex-direction:column;gap:var(--vp-space-stack-sm);max-width:1100px}
.cp h1{font-size:30px;line-height:1.2;margin:0}.cp h2{font-size:18px;margin:0}
.cp-eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--vp-color-component-playbook-muted-ink);font-weight:600;margin:0}
.cp-lead{color:var(--vp-color-component-playbook-supporting-copy);max-width:75ch;margin:0}
.cp-legend{display:flex;flex-wrap:wrap;gap:var(--vp-space-detail-stack) var(--vp-space-stack-lg);font-size:12.5px;color:var(--vp-color-component-playbook-supporting-copy)}.cp-legend i{display:inline-block;width:10px;height:10px;border-radius:var(--vp-radius-progress-mark);margin-right:var(--vp-space-detail-stack);vertical-align:-1px}
.cp-block{background:var(--vp-color-background-contextual-white);border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-radius-card-compact);padding:var(--vp-space-stack-xl);display:flex;flex-direction:column;gap:var(--vp-space-item-gap-compact);max-width:1100px}
.cp-head{display:flex;justify-content:space-between;align-items:center;gap:var(--vp-space-stack-md)}
.cp-note{color:var(--vp-color-component-playbook-muted-ink);margin:0}.cp code{font-family:ui-monospace,Menlo,monospace;font-size:11.5px;background:var(--vp-color-component-playbook-code-surface);padding:var(--vp-space-detail-gap) var(--vp-space-detail-stack);border-radius:var(--vp-radius-surface-corner-small)}
.cp-chip{font-size:12px;font-weight:600;padding:var(--vp-space-detail-gap) var(--vp-space-item-gap-compact);border-radius:var(--vp-radius-chip)}.cp-chip.ok{background:var(--vp-color-component-playbook-pass-surface);color:var(--vp-color-component-playbook-pass-ink)}.cp-chip.bad{background:var(--vp-color-component-inspector-error-surface);color:var(--vp-color-component-playbook-error-ink)}
.cp-grid{display:grid;grid-template-columns:390px minmax(0,1fr);gap:var(--vp-space-section-gap);align-items:start}
@media(max-width:900px){.cp-grid{grid-template-columns:1fr}}
.cp-frame{position:relative;width:390px;overflow:hidden;border-radius:var(--vp-radius-card-medium);outline:1px solid var(--vp-color-component-playbook-edge);background:var(--background,var(--vp-color-background-contextual-white));transform:translateZ(0);display:flex;flex-direction:column;justify-content:flex-start}
.cp-overlay{position:absolute;inset:0;pointer-events:none;z-index:60}
.cp-mark{position:absolute;opacity:.9}.cp-mark span{position:absolute;left:4px;top:50%;transform:translateY(-50%);color:var(--vp-color-foreground-white);font:600 10px/1 ui-monospace,Menlo,monospace;padding:var(--vp-space-detail-gap) var(--vp-space-stack-xs);border-radius:var(--vp-radius-badge-compact);white-space:nowrap}
.cp-side{display:flex;flex-direction:column;gap:var(--vp-space-stack-md);min-width:0}
.cp table{border-collapse:collapse;width:100%;font-size:13px}.cp th,.cp td{text-align:left;padding:var(--vp-space-stack-sm) var(--vp-space-stack-sm);border-bottom:1px solid var(--vp-color-component-playbook-divider);vertical-align:top}
.cp th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--vp-color-component-playbook-muted-ink);background:var(--vp-color-component-playbook-heading-surface)}.cp td.num{font-family:ui-monospace,Menlo,monospace}
.cp-level{display:inline-block;width:8px;height:8px;border-radius:var(--vp-radius-progress-mark);margin-right:var(--vp-space-detail-stack)}
.cp-dot{display:inline-block;width:10px;height:10px;border-radius:50%}.cp-dot.ok{background:var(--vp-color-component-inspector-pass-indicator)}.cp-dot.bad{background:var(--vp-color-component-playbook-missing-edge)}
.cp-order{border:1px solid var(--vp-color-component-playbook-divider);border-radius:var(--vp-x-table-compact-surface-radius);padding:var(--vp-space-item-gap-compact) var(--vp-space-stack-md)}.cp-order p{margin:var(--vp-space-stack-xs) 0 0}.cp-order .ok{color:var(--vp-color-component-playbook-pass-ink)}.cp-order .bad{color:var(--vp-color-component-playbook-error-ink)}
.cp pre{font:11.5px/1.5 ui-monospace,Menlo,monospace;background:var(--vp-color-component-playbook-heading-surface);border-radius:var(--vp-radius-surface-compact);padding:var(--vp-space-item-gap-compact);overflow:auto;margin:var(--vp-space-stack-sm) 0 0}
.cp details summary{cursor:pointer;color:var(--vp-color-component-playbook-supporting-copy)}
`
