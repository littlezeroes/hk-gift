"use client"

/* Trang chuẩn component (user 2026-11-23: "đẩy ra 1 page riêng và impl để tao kiểm tra tiêu chuẩn, rồi apply cho toàn bộ").
 * Mỗi khung là màn 390px (chuẩn Figma 390×844) dùng component THẬT (Header, FixedBottom, Button, TextButton, SheetHeader).
 * Bảng cạnh khung tự đo DOM sau khi render và so với token chuẩn. Không vá component ở đây: lệch thì sửa ở DLS. */

import * as React from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { SheetHeader } from "@vsp/design-system/components/composite/sheet-header/sheet-header"

type Check = { label: string; token: string; expected: string; read: (f: HTMLElement) => string | null; ok: (v: string) => boolean }

const px = (n: number) => `${Math.round(n * 10) / 10}`
const rect = (f: HTMLElement, sel: string) => { const e = f.querySelector<HTMLElement>(sel); if (!e) return null; const a = e.getBoundingClientRect(), b = f.getBoundingClientRect(); return { x: a.x - b.x, y: a.y - b.y, w: a.width, h: a.height, el: e } }
const css = (f: HTMLElement, sel: string, prop: string) => { const e = f.querySelector<HTMLElement>(sel); return e ? getComputedStyle(e).getPropertyValue(prop) : null }
const eq = (want: string) => (v: string) => v === want
const near = (want: number, tol = 0.6) => (v: string) => Math.abs(parseFloat(v) - want) <= tol

const HEADER_LARGE: Check[] = [
  { label: "Status bar cao", token: "--vp-layout-status-bar", expected: "54", read: f => { const r = rect(f, "[data-status-bar]"); return r && px(r.h) }, ok: near(54) },
  { label: "Nav bar cao", token: "--vp-layout-nav-bar", expected: "56", read: f => { const r = rect(f, "[data-slot=header-row]"); return r && px(r.h) }, ok: near(56) },
  { label: "Nút quay lại x", token: "--vp-space-header-back-inset", expected: "6", read: f => { const r = rect(f, "[data-slot=header-row] button"); return r && px(r.x) }, ok: near(6) },
  { label: "Nút quay lại vùng bấm", token: "--vp-size-touch-target", expected: "44×44", read: f => { const r = rect(f, "[data-slot=header-row] button"); return r && `${px(r.w)}×${px(r.h)}` }, ok: eq("44×44") },
  { label: "Tiêu đề lớn x", token: "--vp-space-screen-inset", expected: "22", read: f => { const r = rect(f, "[data-slot=header-large-title] h1"); return r && px(r.x) }, ok: near(22) },
  { label: "Tiêu đề lớn cỡ chữ", token: "--vp-type-title-xl", expected: "28px/40px", read: f => { const s = css(f, "[data-slot=header-large-title] h1", "font-size"), l = css(f, "[data-slot=header-large-title] h1", "line-height"); return s && `${s}/${l}` }, ok: eq("28px/40px") },
  { label: "Tiêu đề lớn đậm", token: "--vp-type-title-xl", expected: "600", read: f => css(f, "[data-slot=header-large-title] h1", "font-weight"), ok: eq("600") },
  { label: "Căn tiêu đề", token: "Quy tắc: căn trái", expected: "start", read: f => css(f, "[data-slot=header-large-title] h1", "text-align"), ok: v => v === "start" || v === "left" },
  { label: "Mô tả cỡ chữ", token: "--vp-type-body-m", expected: "16px/24px", read: f => { const s = css(f, "[data-slot=header-large-title] p", "font-size"), l = css(f, "[data-slot=header-large-title] p", "line-height"); return s && `${s}/${l}` }, ok: eq("16px/24px") },
  { label: "Tiêu đề ↔ mô tả", token: "--vp-space-stack-sm", expected: "8px", read: f => css(f, "[data-slot=header-large-title]", "row-gap"), ok: eq("8px") },
]
const HEADER_DEFAULT: Check[] = [
  { label: "Nav bar cao", token: "--vp-layout-nav-bar", expected: "56", read: f => { const r = rect(f, "[data-slot=header-row]"); return r && px(r.h) }, ok: near(56) },
  { label: "Không có khối tiêu đề", token: "variant=default", expected: "không", read: f => f.querySelector("[data-slot=header-large-title]") ? "có" : "không", ok: eq("không") },
  { label: "Chỉ 1 nút bên trái", token: "Quy tắc: không X cạnh ←", expected: "1", read: f => String(f.querySelectorAll("[data-slot=header-row] button").length), ok: eq("1") },
]
const FIXED: (disabled: boolean) => Check[] = disabled => [
  { label: "Lề ngang", token: "--vp-space-screen-inset", expected: "22px", read: f => css(f, "[data-slot=fixed-bottom]", "padding-left"), ok: eq("22px") },
  { label: "Lề trên", token: "--vp-space-stack-md", expected: "12px", read: f => css(f, "[data-slot=fixed-bottom]", "padding-top"), ok: eq("12px") },
  { label: "Lề dưới (có Home indicator)", token: "pb-[calc(var(--vp-layout-clearance-glass-navigation)_+_var(--vp-space-stack-xs))] → 0", expected: "0px", read: f => css(f, "[data-slot=fixed-bottom]", "padding-bottom"), ok: eq("0px") },
  { label: "Viền trên", token: "DLS 17/11: không viền", expected: "0px", read: f => css(f, "[data-slot=fixed-bottom]", "border-top-width"), ok: eq("0px") },
  { label: "Bóng", token: "DLS 17/11: không bóng", expected: "none", read: f => css(f, "[data-slot=fixed-bottom]", "box-shadow"), ok: eq("none") },
  { label: "Nút cao", token: "--vp-size-control-lg", expected: "48", read: f => { const r = rect(f, "[data-slot=fixed-bottom] button"); return r && px(r.h) }, ok: near(48) },
  { label: "Nút rộng", token: "390 − 2 × --vp-space-screen-inset", expected: "346", read: f => { const r = rect(f, "[data-slot=fixed-bottom] button"); return r && px(r.w) }, ok: near(346) },
  { label: "Chữ nút", token: "label large", expected: "16px · 600", read: f => { const s = css(f, "[data-slot=fixed-bottom] button", "font-size"), w = css(f, "[data-slot=fixed-bottom] button", "font-weight"); return s && `${s} · ${w}` }, ok: eq("16px · 600") },
  { label: "Bo góc", token: "--vp-radius-button-primary", expected: "pill", read: f => { const v = css(f, "[data-slot=fixed-bottom] button .vsp-button-bg", "border-top-left-radius"); return v && (parseFloat(v) >= 999 ? "pill" : v) }, ok: eq("pill") },
  { label: "Màu nền nút", token: disabled ? "--vp-color-disabled-background" : "--vp-color-button-primary-background", expected: disabled ? "rgb(229, 229, 229)" : "rgb(237, 187, 98)", read: f => css(f, "[data-slot=fixed-bottom] button .vsp-button-bg", "background-color"), ok: eq(disabled ? "rgb(229, 229, 229)" : "rgb(237, 187, 98)") },
  { label: "Home indicator", token: "--vp-size-home-indicator-width × height", expected: "139×5", read: f => { const fb = f.querySelector<HTMLElement>("[data-slot=fixed-bottom]"); const bar = fb?.lastElementChild?.firstElementChild as HTMLElement | null; if (!bar) return null; const r = bar.getBoundingClientRect(); return `${px(r.width)}×${px(r.height)}` }, ok: eq("139×5") },
]
const NO_FIXED: Check[] = [
  { label: "Không render vùng đáy", token: "Quy tắc: không có hành động thì không có Fixed Bottom", expected: "không", read: f => f.querySelector("[data-slot=fixed-bottom]") ? "có" : "không", ok: eq("không") },
]
const SHEET = (icon: "close" | "back"): Check[] => [
  { label: "Icon bên trái", token: icon === "close" ? "Sheet mở đầu: X" : "Sheet lồng: <", expected: icon === "close" ? "Đóng" : "Quay lại", read: f => { const b = f.querySelector<HTMLElement>("[data-sheet-frame] button"); return b && (b.getAttribute("aria-label") ?? b.textContent ?? "") }, ok: v => icon === "close" ? /đóng|close/i.test(v) : /quay lại|back/i.test(v) },
]

function Frame({ id, title, note, checks, height = 852, children }: { id: string; title: string; note: string; checks: Check[]; height?: number; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [rows, setRows] = React.useState<{ c: Check; v: string | null; pass: boolean }[]>([])
  React.useEffect(() => {
    const run = () => { const f = ref.current; if (!f) return; setRows(checks.map(c => { const v = c.read(f); return { c, v, pass: v != null && c.ok(v) } })) }
    const t = setTimeout(run, 600); return () => clearTimeout(t)
  }, [checks])
  const failed = rows.filter(r => !r.pass).length
  return <section id={id} className="cs-row">
    <div className="cs-frame" ref={ref} style={{ height }} data-frame={id}>{children}</div>
    <div className="cs-spec">
      <div className="cs-spec-head"><h2>{title}</h2><span className={failed ? "cs-chip bad" : "cs-chip ok"}>{rows.length ? (failed ? `${failed} lệch / ${rows.length}` : `Khớp ${rows.length}/${rows.length}`) : "Đang đo…"}</span></div>
      <p className="cs-note">{note}</p>
      <table className="cs-table"><thead><tr><th>Phần</th><th>Token / quy tắc</th><th>Chuẩn</th><th>Đo thật</th><th /></tr></thead>
        <tbody>{rows.map(({ c, v, pass }) => <tr key={c.label}><td>{c.label}</td><td><code>{c.token}</code></td><td className="num">{c.expected}</td><td className="num">{v ?? "—"}</td><td><span className={pass ? "cs-dot ok" : "cs-dot bad"} aria-label={pass ? "khớp" : "lệch"} /></td></tr>)}</tbody>
      </table>
    </div>
  </section>
}

const back = <IconButton icon="back" label="Quay lại" onClick={() => {}} />
const body = <div className="cs-body"><div className="cs-placeholder">Nội dung màn</div></div>

export default function ComponentStandards() {
  return <main className="cs-page">
    <style>{STYLE}</style>
    <header className="cs-top">
      <p className="cs-eyebrow">Chuẩn component · bản chạy thật</p>
      <h1>Header & Fixed Bottom</h1>
      <p className="cs-lead">Mỗi khung là màn 390px (chuẩn Figma 390×844) render bằng component thật trong <code>apps/core/components/ui</code>. Bảng bên phải tự đo DOM và so với token. Duyệt xong trang này thì áp cùng cách dùng cho mọi màn onboarding.</p>
      <nav className="cs-toc"><a href="#h-large">Header · có tiêu đề</a><a href="#h-default">Header · màn kết quả</a><a href="#h-sheet">Header của sheet</a><a href="#f-one">Fixed · 1 nút</a><a href="#f-disabled">Fixed · nút khoá</a><a href="#f-two">Fixed · 2 hành động</a><a href="#f-none">Fixed · không có nút</a></nav>
    </header>

    <h2 className="cs-section">1 · Header</h2>
    <Frame id="h-large" title="Header · large-title-28" note="Màn trong luồng có tên màn (S04, S09, S10). Chỉ nút quay lại. Tiêu đề và mô tả căn trái, mép 22px." checks={HEADER_LARGE} height={360}>
      <Header hostTypography variant="large-title-28" background={false} leading={back} largeTitle="Liên kết ngân hàng" description="Liên kết tài khoản ngân hàng chính chủ để sử dụng Chuyển tiền." />
      {body}
    </Frame>
    <Frame id="h-default" title="Header · default (màn kết quả)" note="Màn kết quả: Header chỉ có nút quay lại, tiêu đề nằm trong nội dung (FeedbackState)." checks={HEADER_DEFAULT} height={200}>
      <Header hostTypography variant="default" background={false} leading={back} />
      {body}
    </Frame>
    <Frame id="h-sheet" title="Header của sheet · mở đầu dùng X" note="Sheet mở đầu (S03, S05, S08) dùng X. Chỉ sheet lồng (Dữ liệu chia sẻ, Tỉnh → Phường) dùng <." checks={SHEET("close")} height={200}>
      <div className="cs-dim" /><div className="cs-sheet" data-sheet-frame><SheetHeader type="full" leftIcon="close" title="Sẵn sàng mở ví VinPay" onLeftPress={() => {}} /></div>
    </Frame>
    <Frame id="h-sheet-nested" title="Header của sheet lồng · dùng <" note="Sheet mở từ sheet khác (bước tiếp theo)." checks={SHEET("back")} height={200}>
      <div className="cs-dim" /><div className="cs-sheet" data-sheet-frame><SheetHeader type="full" leftIcon="back" title="Dữ liệu chia sẻ" onLeftPress={() => {}} /></div>
    </Frame>

    <h2 className="cs-section">2 · Fixed Bottom</h2>
    <Frame id="f-one" title="Fixed Bottom · 1 nút chính" note="Một nút chính, hết chiều ngang, size 48, có Home indicator. Không viền, không bóng." checks={FIXED(false)} height={300}>
      {body}<FixedBottom showHomeIndicator><Button className="w-full" size="48">Bắt đầu</Button></FixedBottom>
    </Frame>
    <Frame id="f-disabled" title="Fixed Bottom · nút khoá" note="Khoá tới khi đủ điều kiện (tích đủ điều khoản, nhập đủ số tài khoản). Không ẩn nút." checks={FIXED(true)} height={300}>
      {body}<FixedBottom showHomeIndicator><Button className="w-full" size="48" disabled>Đồng ý và mở ví</Button></FixedBottom>
    </Frame>
    <Frame id="f-two" title="Fixed Bottom · nút chính + hành động phụ" note="Hành động phụ là TextButton dưới nút chính, cách 12px (Thử lại / Để sau)." checks={FIXED(false)} height={340}>
      {body}<FixedBottom showHomeIndicator><div className="cs-stack"><Button className="w-full" size="48">Thử lại</Button><TextButton size="24">Để sau</TextButton></div></FixedBottom>
    </Frame>
    <Frame id="f-none" title="Màn không có hành động ở đáy" note="Ví dụ S09 Chọn ngân hàng: bấm vào từng ngân hàng, không có nút đáy, nên không render Fixed Bottom." checks={NO_FIXED} height={240}>
      <Header hostTypography variant="default" background={false} leading={back} />{body}
    </Frame>
  </main>
}

const STYLE = `
.cs-page{min-height:100vh;background:var(--vp-color-component-playbook-canvas);color:var(--vp-color-component-playbook-ink);padding:var(--vp-space-section-group-gap) max(var(--vp-space-stack-lg),env(safe-area-inset-left,0px)) calc(2 * var(--vp-space-section-break));font-family:Inter,system-ui,sans-serif;display:flex;flex-direction:column;gap:var(--vp-space-section-heading-inset);max-width:1180px;margin:0 auto;overflow:auto;height:100vh}
.cs-top{display:flex;flex-direction:column;gap:var(--vp-space-stack-sm)}
.cs-top h1{font-size:30px;line-height:1.2;font-weight:700;margin:0}
.cs-eyebrow{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--vp-color-component-playbook-muted-ink);font-weight:600;margin:0}
.cs-lead{color:var(--vp-color-component-playbook-muted-ink);max-width:72ch;margin:0}
.cs-toc{display:flex;flex-wrap:wrap;gap:var(--vp-space-stack-sm);margin-top:var(--vp-space-stack-sm)}
.cs-toc a{font-size:13px;padding:var(--vp-space-stack-xs) var(--vp-space-item-gap-compact);border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-radius-action-pill);color:var(--vp-color-component-playbook-ink);text-decoration:none;background:var(--vp-color-background-contextual-white)}
.cs-section{font-size:20px;font-weight:700;margin:var(--vp-space-stack-md) 0 0}
.cs-row{display:grid;grid-template-columns:390px minmax(0,1fr);gap:var(--vp-space-section-heading-inset);align-items:start;background:var(--vp-color-background-contextual-white);border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-radius-card-compact);padding:var(--vp-space-stack-xl)}
@media(max-width:900px){.cs-row{grid-template-columns:1fr}}
.cs-frame{position:relative;width:390px;max-width:100%;overflow:hidden;border-radius:var(--vp-radius-card-feature);outline:1px solid var(--vp-color-component-playbook-edge);background:var(--background,var(--vp-color-background-contextual-white));transform:translateZ(0);display:flex;flex-direction:column}
.cs-body{flex:1;padding:var(--vp-space-stack-lg) var(--vp-space-screen-inset)}
.cs-placeholder{height:100%;min-height:80px;border-radius:var(--vp-radius-surface-inset);background:repeating-linear-gradient(135deg,transparent 0 8px,var(--vp-color-component-playbook-code-surface) 8px 9px);display:flex;align-items:center;justify-content:center;color:var(--vp-color-component-playbook-metadata);font-size:13px}
.cs-dim{position:absolute;inset:0;background:var(--vp-color-component-inspector-scrim)}
.cs-sheet{position:absolute;left:0;right:0;bottom:0;background:var(--background,var(--vp-color-background-contextual-white));border-radius:var(--vp-radius-sheet) var(--vp-radius-sheet) 0 0;padding-bottom:var(--vp-space-section-gap)}
.cs-stack{display:flex;flex-direction:column;align-items:center;gap:var(--vp-space-stack-md)}
.cs-spec{display:flex;flex-direction:column;gap:var(--vp-space-item-gap-compact);min-width:0}
.cs-spec-head{display:flex;justify-content:space-between;gap:var(--vp-space-stack-md);align-items:center;flex-wrap:wrap}
.cs-spec h2{font-size:17px;font-weight:600;margin:0}
.cs-note{color:var(--vp-color-component-playbook-muted-ink);font-size:14px;margin:0}
.cs-chip{font-size:12px;font-weight:600;padding:var(--vp-space-detail-gap) var(--vp-space-item-gap-compact);border-radius:var(--vp-radius-chip)}
.cs-chip.ok{background:var(--vp-color-component-playbook-pass-surface);color:var(--vp-color-component-playbook-pass-ink)}.cs-chip.bad{background:var(--vp-color-component-inspector-error-surface);color:var(--vp-color-component-playbook-error-ink)}
.cs-table{border-collapse:collapse;width:100%;font-size:13px}
.cs-table th,.cs-table td{text-align:left;padding:var(--vp-space-stack-sm) var(--vp-space-item-gap-compact);border-bottom:1px solid var(--vp-color-component-playbook-divider);vertical-align:top}
.cs-table th{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--vp-color-component-playbook-muted-ink);background:var(--vp-color-component-playbook-heading-surface)}
.cs-table td.num{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;white-space:nowrap}
.cs-table code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;background:var(--vp-color-component-playbook-code-surface);padding:var(--vp-space-detail-gap) var(--vp-space-detail-stack);border-radius:var(--vp-radius-surface-corner-small)}
.cs-dot{display:inline-block;width:10px;height:10px;border-radius:50%}.cs-dot.ok{background:var(--vp-color-component-inspector-pass-indicator)}.cs-dot.bad{background:var(--vp-color-component-inspector-pinned)}
code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px}
`
