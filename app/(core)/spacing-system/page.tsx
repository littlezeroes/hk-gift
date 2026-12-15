"use client"

/* Trang thử spacing system (user 2026-11-23: "research và đề xuất hệ thống chuẩn", "cho tao thử" trên các flow Tiện ích).
 * Bên trái: nghiên cứu, thang đề xuất, token vai trò, số liệu thật. Bên phải: chọn màn Tiện ích → đo trong iframe,
 * tô đỏ mọi padding / gap / margin / khoảng cách dọc không nằm trong thang (số chẵn, ngoại lệ 22). Chỉ đọc, không sửa màn. */

import * as React from "react"
import { SCALE, SEMANTIC, EXCEPTION, ALLOWED, RESEARCH, nearest } from "./system"
import { AUDIT } from "./audit-data"

type Issue = { id: number; el: HTMLElement; kind: string; v: number; fix: string; label: string }

const KIND: Record<string, string> = { pad: "padding", gap: "gap", mar: "margin", vgap: "khoảng cách dọc" }
const describeEl = (e: HTMLElement) => { const slot = e.dataset.slot; const cls = typeof e.className === "string" ? e.className.split(/\s+/).find(c => /^(p|px|py|pt|pb|pl|pr|gap|m[tb]?)-\[|^typo-/.test(c)) : ""; const text = (e.innerText || "").trim().replace(/\s+/g, " ").slice(0, 28); return [slot ?? e.tagName.toLowerCase(), cls, text && `“${text}”`].filter(Boolean).join(" · ") }

function audit(doc: Document): Issue[] {
  const out: Issue[] = []; let id = 0
  const win = doc.defaultView!
  const vis = (e: Element) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.right > 0 && r.left < 390 }
  const check = (el: HTMLElement, kind: string, raw: number, side = "") => {
    const v = Math.round(raw * 2) / 2
    if (!(v > 0) || v >= 200 || ALLOWED.has(v)) return
    const n = nearest(v)
    out.push({ id: id++, el, kind, v, fix: `${n.px} (${n.token})`, label: `${KIND[kind]}${side} ${v}` })
  }
  for (const e of Array.from(doc.querySelectorAll<HTMLElement>("body *"))) {
    if (!vis(e) || e.closest("svg,[data-status-bar],[data-spacing-overlay],[data-inspector-ui]")) continue
    const c = win.getComputedStyle(e)
    const sides: [string, string][] = [["Top", " trên"], ["Right", " phải"], ["Bottom", " dưới"], ["Left", " trái"]]
    for (const [s, label] of sides) check(e, "pad", parseFloat(c.getPropertyValue("padding-" + s.toLowerCase())), label)
    for (const s of ["top", "bottom"]) check(e, "mar", parseFloat(c.getPropertyValue("margin-" + s)), s === "top" ? " trên" : " dưới")
    if (/flex|grid/.test(c.display) && e.children.length > 1) { check(e, "gap", parseFloat(c.rowGap)); if (c.columnGap !== c.rowGap) check(e, "gap", parseFloat(c.columnGap)) }
    const kids = Array.from(e.children).filter(k => vis(k) && !/absolute|fixed/.test(win.getComputedStyle(k).position))
    for (let k = 1; k < kids.length; k++) { const a = kids[k - 1].getBoundingClientRect(), b = kids[k].getBoundingClientRect(); if (b.top >= a.bottom - 0.5 && Math.abs(b.left - a.left) < 2) check(kids[k] as HTMLElement, "vgap", b.top - a.bottom) }
  }
  return out
}

function drawOverlay(doc: Document, issues: Issue[], active: number | null) {
  doc.querySelector("[data-spacing-overlay]")?.remove()
  const layer = doc.createElement("div"); layer.dataset.spacingOverlay = ""
  layer.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none"
  const sx = doc.defaultView!.scrollX, sy = doc.defaultView!.scrollY
  for (const i of issues) {
    const r = i.el.getBoundingClientRect(), on = i.id === active
    const box = doc.createElement("div")
    box.style.cssText = `position:absolute;left:${r.left + sx}px;top:${r.top + sy}px;width:${r.width}px;height:${r.height}px;outline:${on ? 3 : 1.5}px solid ${on ? "var(--vp-color-component-spacing-inspector-active-guide)" : "var(--vp-color-component-spacing-inspector-issue-guide)"};background:${on ? "var(--vp-color-component-spacing-inspector-active-tint)" : "var(--vp-color-component-spacing-inspector-issue-tint)"}`
    const tag = doc.createElement("span"); tag.textContent = `${i.v}→${i.fix.split(" ")[0]}`
    tag.style.cssText = `position:absolute;left:0;top:-14px;font:600 9px/1 ui-monospace,Menlo,monospace;color:var(--vp-color-foreground-white);background:${on ? "var(--vp-color-component-spacing-inspector-active-guide)" : "var(--vp-color-component-spacing-inspector-issue-guide)"};padding:2px 3px;border-radius:var(--vp-radius-badge-compact);white-space:nowrap`
    box.appendChild(tag); layer.appendChild(box)
  }
  doc.body.appendChild(layer)
}

export default function SpacingSystem() {
  const flows = React.useMemo(() => Array.from(new Set(AUDIT.cases.map(c => c.flow as string))), [])
  const [flow, setFlow] = React.useState<string>(flows[0])
  const list = AUDIT.cases.filter(c => (c.flow as string) === flow)
  const [caseId, setCaseId] = React.useState<string | undefined>(list[0]?.id)
  const current = AUDIT.cases.find(c => (c.id as string) === caseId) ?? list[0]
  const frame = React.useRef<HTMLIFrameElement>(null)
  const [issues, setIssues] = React.useState<Issue[] | null>(null)
  const [active, setActive] = React.useState<number | null>(null)
  const src = current ? current.url + (current.url.includes("?") ? "&" : "?") + "preview=frozen&embedded=1" : "about:blank"

  const run = React.useCallback(() => {
    const doc = frame.current?.contentDocument; if (!doc?.body) return
    doc.documentElement.dataset.framed = "1"
    const found = audit(doc); setIssues(found); setActive(null); drawOverlay(doc, found, null)
  }, [])
  /* Chờ iframe tải xong (onLoad có thể bắn trước khi React hydrate), rồi đợi màn vẽ xong mới đo. */
  React.useEffect(() => {
    setIssues(null); let done = false
    const t = setInterval(() => { const d = frame.current?.contentDocument; if (!done && d?.readyState === "complete" && d.location.href !== "about:blank") { done = true; clearInterval(t); setTimeout(run, 2500) } }, 300)
    return () => clearInterval(t)
  }, [src, run])
  React.useEffect(() => { const doc = frame.current?.contentDocument; if (doc && issues) drawOverlay(doc, issues, active) }, [active, issues])

  const grouped = React.useMemo(() => { const m = new Map<string, Issue[]>(); for (const i of issues ?? []) { const k = `${i.v}`; m.set(k, [...(m.get(k) ?? []), i]) } return [...m.entries()].sort((a, b) => b[1].length - a[1].length) }, [issues])
  const total = AUDIT.values.reduce((s, r) => s + r.n, 0)
  const onScale = AUDIT.values.filter(r => ALLOWED.has(r.v)).reduce((s, r) => s + r.n, 0)

  return <main className="ss">
    <style>{CSS}</style>
    <div className="ss-left">
      <header className="ss-head">
        <p className="ss-eyebrow">Đề xuất · bản nháp 23/11/2026</p>
        <h1>Spacing system VSP</h1>
        <p className="ss-lead">Hai tầng: <b>thang nền</b> chỉ gồm số chẵn, và <b>token vai trò</b> dùng trong màn. <b>22</b> là ngoại lệ duy nhất, chỉ dùng cho lề màn. Dựa trên số đo thật của {AUDIT.screens} màn Tiện ích và cách các design system lớn làm.</p>
        <div className="ss-stat"><b>{Math.round(onScale / total * 1000) / 10}%</b> khoảng cách đang có trên {AUDIT.screens} màn đã nằm trong thang đề xuất ({onScale.toLocaleString("vi")}/{total.toLocaleString("vi")}).</div>
      </header>

      <section><h2>1 · Các hệ lớn làm thế nào</h2>
        <div className="ss-tbl"><table><thead><tr><th>Hệ</th><th>Đơn vị</th><th>Cách đặt tên</th><th>Ghi chú</th></tr></thead><tbody>{RESEARCH.map(r => <tr key={r.system}><td><b>{r.system}</b></td><td>{r.unit}</td><td>{r.naming}</td><td>{r.note}</td></tr>)}</tbody></table></div>
        <ul className="ss-points">
          <li>Hệ nào cũng có <b>hai tầng</b>: thang nền và token theo vai trò. Màn dùng token vai trò.</li>
          <li>Thang dày ở bậc nhỏ (2, 4, 6, 8…) vì UI mobile cần khe nhỏ, thưa dần ở bậc lớn.</li>
          <li>Có 2 cách đặt tên: theo <b>hệ số</b> (Atlassian, Polaris, Carbon) hoặc theo <b>px</b> (Primer <code>base-size-12</code>). VSP chọn <b>theo px</b>: dễ đọc, khớp số trong Figma; kỷ luật nằm ở chỗ chỉ giá trị trong thang mới có token.</li>
        </ul>
      </section>

      <section><h2>2 · Thang nền (chỉ số chẵn)</h2>
        <p className="ss-note">Tên theo px (đã chốt): <code>space-12</code> = 12. Chỉ giá trị trong thang mới có token.</p>
        <div className="ss-scale">{SCALE.map(s => { const row = AUDIT.values.find(r => (r.v as number) === s.px); return <div key={s.token} className="ss-step"><code>{s.token}</code><span className="ss-px">{s.px}</span><span className="ss-bar" style={{ width: s.px * 3 }} /><span className="ss-use">{s.use}</span><span className="ss-count">{row ? `${row.n} lần · ${row.screens} màn` : "chưa dùng"}</span></div> })}
          <div className="ss-step ss-exc"><code>{EXCEPTION.token}</code><span className="ss-px">22</span><span className="ss-bar" style={{ width: 66 }} /><span className="ss-use">{EXCEPTION.use}</span><span className="ss-count">{AUDIT.values.find(r => (r.v as number) === 22)?.n ?? 0} lần</span></div>
        </div>
      </section>

      <section><h2>3 · Token vai trò (màn chỉ dùng tầng này)</h2>
        <div className="ss-tbl"><table><thead><tr><th>Token</th><th>Trỏ tới</th><th>px</th><th>Dùng cho</th></tr></thead><tbody>{SEMANTIC.map(s => <tr key={s.token}><td><code>{s.token}</code></td><td><code>{s.ref}</code></td><td className="num">{s.px}</td><td>{s.use}</td></tr>)}</tbody></table></div>
      </section>

      <section><h2>4 · Số liệu thật trên {AUDIT.screens} màn Tiện ích</h2>
        <p className="ss-note">Mỗi giá trị padding, gap, margin, khoảng cách dọc đo được. Đỏ: ngoài thang, gộp về bậc gần nhất.</p>
        <div className="ss-tbl"><table><thead><tr><th>px</th><th>Số lần</th><th>Số màn</th><th>padding / gap / margin / dọc</th><th>Kết luận</th></tr></thead><tbody>{AUDIT.values.map(r => { const ok = ALLOWED.has(r.v); return <tr key={r.v} className={ok ? "" : "bad"}><td className="num">{r.v}</td><td className="num">{r.n}</td><td className="num">{r.screens}</td><td className="num">{r.pad} / {r.gap} / {r.mar} / {r.vgap}</td><td>{ok ? <code>{ALLOWED.get(r.v)}</code> : <>Gộp về <code>{nearest(r.v).token}</code> ({nearest(r.v).px})</>}</td></tr> })}</tbody></table></div>
      </section>
    </div>

    <aside className="ss-right">
      <h2>Thử trên màn Tiện ích</h2>
      <div className="ss-pick">
        <label>Flow<select value={flow} onChange={e => { setFlow(e.target.value); const first = AUDIT.cases.find(c => (c.flow as string) === e.target.value); setCaseId(first?.id) }}>{flows.map(f => <option key={f}>{f}</option>)}</select></label>
        <label>Màn<select value={current?.id} onChange={e => setCaseId(e.target.value)}>{list.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}</select></label>
      </div>
      <div className="ss-phone"><iframe key={src} ref={frame} src={src} title="Màn Tiện ích đang thử" /></div>
      <div className="ss-result">
        {issues == null ? <p className="ss-note">Đang đo màn…</p> : issues.length === 0 ? <p className="ss-ok">Màn này không có khoảng cách nào ngoài thang.</p> : <>
          <p><b className="ss-badnum">{issues.length}</b> khoảng cách ngoài thang. Bấm một dòng để tô xanh trên màn.</p>
          {grouped.map(([v, items]) => <details key={v} open={grouped.length <= 3}><summary><b>{v}px</b> · {items.length} chỗ → gộp về {items[0].fix}</summary>
            <ul>{items.map(i => <li key={i.id}><button type="button" className={active === i.id ? "on" : ""} onClick={() => { setActive(i.id); i.el.scrollIntoView({ block: "center" }) }}>{i.label} · {describeEl(i.el)}</button></li>)}</ul></details>)}
        </>}
        <button type="button" className="ss-rerun" onClick={run}>Đo lại</button>
      </div>
    </aside>
  </main>
}

const CSS = `
.ss{display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:var(--vp-space-section-heading-inset);height:100vh;overflow:hidden;background:var(--vp-color-component-playbook-canvas);color:var(--vp-color-component-playbook-ink);font:14px/1.55 Inter,system-ui,sans-serif}
.ss-left{overflow:auto;padding:var(--vp-space-section-group-gap) var(--vp-space-stack-sm) calc(2 * var(--vp-space-section-break)) max(var(--vp-space-section-gap),env(safe-area-inset-left,0px));display:flex;flex-direction:column;gap:var(--vp-space-section-group-gap)}
.ss-right{overflow:auto;background:var(--vp-color-background-contextual-white);border-left:1px solid var(--vp-color-component-playbook-edge);padding:var(--vp-space-section-gap);display:flex;flex-direction:column;gap:var(--vp-space-item-content-gap)}
.ss h1{font-size:30px;line-height:1.2;margin:0}.ss h2{font-size:18px;margin:0 0 var(--vp-space-item-gap-compact)}
.ss-eyebrow{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--vp-color-component-playbook-muted-ink);font-weight:600;margin:0}
.ss-lead{color:var(--vp-color-component-playbook-supporting-copy);max-width:72ch;margin:var(--vp-space-stack-sm) 0 0}.ss-note{color:var(--vp-color-component-playbook-muted-ink);margin:0 0 var(--vp-space-item-gap-compact)}
.ss-stat{margin-top:var(--vp-space-stack-md);padding:var(--vp-space-stack-md) var(--vp-space-item-content-gap);border-radius:var(--vp-radius-surface-inset);background:var(--vp-color-component-playbook-pass-surface);color:var(--vp-color-component-playbook-spacing-stat-ink)}
.ss-tbl{overflow-x:auto;border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-x-table-compact-surface-radius);background:var(--vp-color-background-contextual-white)}
.ss table{border-collapse:collapse;width:100%;font-size:13px}.ss th,.ss td{text-align:left;padding:var(--vp-space-stack-sm) var(--vp-space-item-gap-compact);border-bottom:1px solid var(--vp-color-component-playbook-divider);vertical-align:top}
.ss th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--vp-color-component-playbook-muted-ink);background:var(--vp-color-component-playbook-heading-surface)}.ss td.num{font-family:ui-monospace,Menlo,monospace;white-space:nowrap}
.ss tr.bad td{background:var(--vp-color-component-playbook-spacing-invalid-row)}.ss tr.bad td:first-child{color:var(--vp-color-component-playbook-error-ink);font-weight:600}
.ss code{font-family:ui-monospace,Menlo,monospace;font-size:12px;background:var(--vp-color-component-playbook-code-surface);padding:var(--vp-space-detail-gap) var(--vp-space-detail-stack);border-radius:var(--vp-radius-surface-corner-small)}
.ss-points{margin:var(--vp-space-stack-md) 0 0;padding-left:calc(var(--vp-space-card-padding) + var(--vp-space-detail-gap));display:flex;flex-direction:column;gap:var(--vp-space-detail-stack)}
.ss-scale{display:flex;flex-direction:column;gap:var(--vp-space-detail-stack);background:var(--vp-color-background-contextual-white);border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-x-table-compact-surface-radius);padding:var(--vp-space-stack-md)}
.ss-step{display:grid;grid-template-columns:150px 34px 200px minmax(0,1fr) 140px;gap:var(--vp-space-item-gap-compact);align-items:center;font-size:13px}
.ss-px{font-family:ui-monospace,Menlo,monospace;text-align:right}.ss-bar{height:10px;background:var(--vp-color-component-playbook-spacing-scale-bar);border-radius:var(--vp-radius-progress-mark);justify-self:start}
.ss-use{color:var(--vp-color-component-playbook-supporting-copy)}.ss-count{color:var(--vp-color-component-playbook-metadata);font-size:12px;text-align:right}.ss-exc{border-top:1px dashed var(--vp-color-component-playbook-edge);padding-top:var(--vp-space-stack-sm)}.ss-exc .ss-bar{background:var(--vp-color-component-playbook-spacing-exception-bar)}
.ss-pick{display:flex;gap:var(--vp-space-item-gap-compact)}.ss-pick label{display:flex;flex-direction:column;gap:var(--vp-space-stack-xs);font-size:12px;color:var(--vp-color-component-playbook-muted-ink);flex:1;min-width:0}
.ss-pick select{height:36px;border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-radius-surface-compact);padding:0 var(--vp-space-stack-sm);font:13px Inter,system-ui,sans-serif;max-width:100%}
.ss-phone{width:390px;height:844px;border-radius:var(--vp-radius-card);overflow:hidden;outline:8px solid var(--vp-color-component-playbook-ink);flex-shrink:0;align-self:center;transform:scale(.9);transform-origin:top center;margin-bottom:calc(var(--vp-layout-tab-bar) + var(--vp-space-stack-xl))}
.ss-phone iframe{width:390px;height:844px;border:0;display:block;background:var(--vp-color-background-contextual-white)}
.ss-result{display:flex;flex-direction:column;gap:var(--vp-space-stack-sm)}.ss-result details{border:1px solid var(--vp-color-component-playbook-divider);border-radius:var(--vp-radius-surface-compact);padding:var(--vp-space-detail-stack) var(--vp-space-item-gap-compact)}
.ss-result summary{cursor:pointer}.ss-result ul{list-style:none;margin:var(--vp-space-detail-stack) 0 0;padding:0;display:flex;flex-direction:column;gap:var(--vp-space-detail-gap)}
.ss-result li button{all:unset;cursor:pointer;display:block;font-size:12px;padding:var(--vp-space-stack-xs) var(--vp-space-detail-stack);border-radius:var(--vp-radius-surface-corner);overflow-wrap:anywhere}
.ss-result li button:hover{background:var(--vp-color-component-playbook-canvas)}.ss-result li button.on{background:var(--vp-color-component-playbook-selected-result)}
.ss-badnum{color:var(--vp-color-component-playbook-error-ink)}.ss-ok{color:var(--vp-color-component-playbook-pass-ink);font-weight:600}
.ss-rerun{align-self:flex-start;height:32px;padding:0 var(--vp-space-stack-md);border-radius:var(--vp-radius-surface-compact);border:1px solid var(--vp-color-component-playbook-edge);background:var(--vp-color-background-contextual-white);cursor:pointer}
@media(max-width:1100px){.ss{grid-template-columns:1fr;height:auto;overflow:visible}.ss-step{grid-template-columns:120px 30px 1fr;}.ss-use,.ss-count{grid-column:1/-1}}
`
