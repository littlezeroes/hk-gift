"use client"

/* Xem token như bảng Variables của Figma (user 2026-11-23: "mở file code lên kiểm tra từng phần", designer không đọc code).
 * Đọc thẳng file do máy tạo (packages/tokens/generated/*.ts) và bản xuất từ Figma (docs/dls/figma/global-themes.json). Chỉ đọc. */

import * as React from "react"
import { spacing } from "../../../packages/tokens/generated/tokens"
import { color, colorReferences } from "../../../packages/tokens/generated/color"
import { typography } from "../../../packages/tokens/generated/typography"
import figma from "../../../docs/dls/figma/global-themes.json"

type Tab = "spacing" | "color" | "type"
/* user 2026-11-23: "tạm bỏ qua dark" — chỉ so VSP sáng và GSM. */

export default function Tokens() {
  const [tab, setTab] = React.useState<Tab>("spacing")
  return <main className="tk">
    <style>{CSS}</style>
    <header className="tk-head">
      <h1>Token VSP</h1>
      <p>Đọc trực tiếp từ file code đã publish, so với Figma (file DLS <code>KzwbNKTQUkX6xnRSJhx411</code>).</p>
      <nav className="tk-tabs">{([["spacing", "Spacing"], ["color", "Color"], ["type", "Typography"]] as [Tab, string][]).map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>)}</nav>
    </header>
    {tab === "spacing" && <SpacingTab />}
    {tab === "color" && <ColorTab />}
    {tab === "type" && <TypeTab />}
  </main>
}

function SpacingTab() {
  const rows = Object.entries(spacing as Record<string, number>)
  const core = rows.filter(([k]) => /^space-\d+$/.test(k)), role = rows.filter(([k]) => !/^space-\d+$/.test(k))
  return <section className="tk-sec">
    <h2>Spacing · {rows.length} token</h2>
    <p className="tk-note">File: <code>packages/tokens/generated/tokens.css</code>. Chỉ số chẵn, ngoại lệ 22 (lề màn).</p>
    <h3>Tầng 1 · giá trị nền</h3>
    <table><thead><tr><th>Token</th><th>px</th><th>Nhìn</th></tr></thead><tbody>{core.map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td className="num">{v}</td><td><span className="bar" style={{ width: v * 3 }} /></td></tr>)}</tbody></table>
    <h3>Tầng 2 · theo vai trò</h3>
    <table><thead><tr><th>Token</th><th>px</th><th>Nhìn</th></tr></thead><tbody>{role.map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td className="num">{v}</td><td><span className="bar role" style={{ width: v * 3 }} /></td></tr>)}</tbody></table>
  </section>
}

function ColorTab() {
  const refs = colorReferences as Record<string, Record<string, string>>
  const values = color as Record<string, Record<string, string>>
  const modes = ["vp-light", "vp-dark", "gsm"]
  const roles = ["foreground", "background", "border", "decor", "disabled", "component", "button"]
  return <section className="tk-sec">
    <h2>Color · {Object.keys(refs).length} semantic tokens</h2>
    <p className="tk-note">Prefix CSS: <code>--vp-</code>. Giá trị theo DLS đã giao; dark giữ nguyên, chưa review. Nguồn: <code>packages/tokens/source/color.tokens.json</code>.</p>
    {roles.map(role => <div key={role}>
      <h3>{role}</h3>
      <table><thead><tr><th>Token</th>{modes.map(mode => <th key={mode}>{mode}</th>)}</tr></thead>
        <tbody>{Object.entries(refs).filter(([name]) => name.startsWith(`color-${role}-`)).map(([name, byMode]) => <tr key={name}>
          <td><code>--vp-{name}</code></td>
          {modes.map(mode => <td key={mode}><span className="sw"><i style={{ background: values[mode][name] }} />{values[mode][name]}</span><br /><code>{byMode[mode]}</code></td>)}
        </tr>)}</tbody>
      </table>
    </div>)}
  </section>
}

function TypeTab() {
  const styles = (figma as { textStyles: { n: string; f: string; s: number; lh: number; ls: string }[] }).textStyles
  const code = typography as Record<string, { fontSize: number; lineHeight: number; fontWeight: number; letterSpacing: number }>
  const weight = (f: string) => /Semi Bold/.test(f) ? 600 : /Medium/.test(f) ? 500 : /Bold/.test(f) ? 700 : 400
  const lsPx = (ls: string, size: number) => ls.endsWith("%") ? Math.round(parseFloat(ls) / 100 * size * 1000) / 1000 : parseFloat(ls) || 0
  const key = (n: string) => "type-" + n.toLowerCase().replace("/", "-")
  const native = Object.keys(code).filter(k => k.endsWith("-native")).length
  return <section className="tk-sec">
    <h2>Typography · Figma {styles.length} kiểu</h2>
    <p className="tk-note">So từng kiểu chữ Figma với token web trong code. Code có {native} kiểu "native"; chỉ xuất bộ web. Prefix CSS: --vp-. File: <code>packages/tokens/generated/typography.css</code>.</p>
    <table><thead><tr><th>Kiểu Figma</th><th>Figma (cỡ / dòng / đậm / spacing)</th><th>Code</th><th>Mẫu</th><th /></tr></thead>
      <tbody>{styles.map(s => { const c = code[key(s.n)]; const w = weight(s.f), ls = lsPx(s.ls, s.s)
        const diff = !c ? ["chưa có token"] : [c.fontSize !== s.s && "cỡ", c.lineHeight !== s.lh && "dòng", c.fontWeight !== w && "đậm", Math.abs((c.letterSpacing ?? 0) - ls) > 0.005 && `spacing (Figma ${s.ls} ≈ ${ls}px, code ${c.letterSpacing}px)`].filter(Boolean) as string[]
        return <tr key={s.n}><td><b>{s.n}</b></td><td className="num">{s.s} / {s.lh} / {w} / {s.ls}</td><td className="num">{c ? `${c.fontSize} / ${c.lineHeight} / ${c.fontWeight} / ${c.letterSpacing}px` : "—"}</td>
          <td><span style={{ fontSize: Math.min(s.s, 28), lineHeight: `${Math.min(s.lh, 40)}px`, fontWeight: w, letterSpacing: ls, fontFamily: "Inter, system-ui, sans-serif" }}>Liên kết ngân hàng</span></td>
          <td>{diff.length ? <span className="bad">❌ {diff.join(", ")}</span> : <span className="ok">✅</span>}</td></tr> })}</tbody></table>
  </section>
}

const CSS = `
.tk{min-height:100vh;height:100vh;overflow:auto;background:var(--vp-color-component-token-browser-canvas);color:var(--vp-color-component-token-browser-ink);font:14px/1.5 Inter,system-ui,sans-serif;padding:var(--vp-space-section-heading-inset) max(var(--vp-space-section-gap),env(safe-area-inset-left,0px)) calc(2 * var(--vp-space-section-break))}
.tk-head{display:flex;flex-direction:column;gap:var(--vp-space-stack-sm);margin-bottom:var(--vp-space-stack-xl)}.tk h1{font-size:28px;margin:0}.tk h2{font-size:20px;margin:0 0 var(--vp-space-detail-stack)}.tk h3{font-size:15px;margin:var(--vp-space-stack-xl) 0 var(--vp-space-stack-sm)}
.tk-head p,.tk-note{color:var(--vp-color-component-token-browser-supporting-ink);margin:0 0 var(--vp-space-stack-sm)}
.tk-tabs{display:flex;gap:var(--vp-space-detail-stack);margin-top:var(--vp-space-detail-stack)}.tk-tabs button{height:34px;padding:0 var(--vp-space-stack-lg);border-radius:var(--vp-radius-action-pill);border:1px solid var(--vp-color-component-token-browser-panel-edge);background:var(--vp-color-background-contextual-white);cursor:pointer;font:500 14px Inter,system-ui,sans-serif}.tk-tabs button.on{background:var(--vp-color-component-token-browser-ink);color:var(--vp-color-foreground-white);border-color:var(--vp-color-component-token-browser-ink)}
.tk-sec{background:var(--vp-color-background-contextual-white);border:1px solid var(--vp-color-component-token-browser-panel-edge);border-radius:var(--vp-radius-list-group);padding:var(--vp-space-stack-xl);max-width:1200px}
.tk table{border-collapse:collapse;width:100%;font-size:13px}.tk th,.tk td{text-align:left;padding:var(--vp-space-stack-sm) var(--vp-space-item-gap-compact);border-bottom:1px solid var(--vp-color-component-token-browser-row-divider);vertical-align:middle}
.tk th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--vp-color-component-token-browser-supporting-ink);background:var(--vp-color-component-playbook-heading-surface)}
.tk td.num{font-family:ui-monospace,Menlo,monospace;white-space:nowrap}
.tk code{font-family:ui-monospace,Menlo,monospace;font-size:12px;background:var(--vp-color-component-token-browser-code-surface);padding:var(--vp-space-detail-gap) var(--vp-space-detail-stack);border-radius:var(--vp-radius-surface-corner-small)}
.bar{display:inline-block;height:10px;background:var(--vp-color-component-token-browser-primitive-scale-bar);border-radius:var(--vp-radius-progress-mark)}.bar.role{background:var(--vp-color-component-playbook-spacing-exception-bar)}
.sw{display:inline-flex;align-items:center;gap:var(--vp-space-detail-stack);font-family:ui-monospace,Menlo,monospace;font-size:12px}.sw i{width:18px;height:18px;border-radius:var(--vp-radius-surface-corner-small);border:1px solid var(--vp-color-component-token-browser-sample-edge);display:inline-block}
.chg{margin-left:var(--vp-space-stack-sm);font-size:11px;font-weight:600;color:var(--vp-color-component-inspector-warning-ink);background:var(--vp-color-component-token-browser-change-surface);padding:var(--vp-space-detail-gap) var(--vp-space-stack-sm);border-radius:var(--vp-radius-chip)}.ok{color:var(--vp-color-component-token-browser-resolved-ink)}.bad{color:var(--vp-color-component-playbook-error-ink)}.muted{color:var(--vp-color-component-playbook-metadata);font-size:12px}
`
