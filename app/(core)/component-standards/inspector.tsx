"use client"

/* Inspector (user 2026-11-23 "phải làm cái inspect cho tao check"): bấm vào phần tử để xem component, kích thước,
 * padding, gap, chữ, màu, bo góc và TÊN TOKEN khớp giá trị. Bật trên /component-standards hoặc thêm ?inspect=1 vào màn bất kỳ.
 * Chỉ đọc DOM, không sửa UI. */

import * as React from "react"
import { SPACING_TOKENS } from "./spacing-tokens"
import { PROPS, source, type Source } from "./token-source"

type Box = { x: number; y: number; w: number; h: number }
type Info = {
  el: HTMLElement; box: Box; frame: Box | null; component: string; chain: string[]
  size: string; pad: number[]; margin: number[]; gap: string
  font: { family: string; size: string; line: string; weight: string; spacing: string; align: string } | null
  color: string | null; bg: string | null; radius: string; border: string; classes: string[]
}

type Channels = [number, number, number, number]
let colorContext: CanvasRenderingContext2D | null = null

function channels(value: string): Channels | null {
  if (!value || value === "transparent") return [0, 0, 0, 0]
  const rgb = /^(?:rgba?\(|color\(srgb\s+)([^)]+)\)$/.exec(value)
  if (rgb) {
    const [r, g, b, alpha = 1] = rgb[1].trim().split(/[\s,/]+/).map(Number)
    const scale = value.startsWith("color(") ? 255 : 1
    if ([r, g, b, alpha].every(Number.isFinite)) return [r * scale, g * scale, b * scale, alpha]
  }
  if (typeof document === "undefined" || !CSS.supports("color", value)) return null
  if (!colorContext) {
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 1
    colorContext = canvas.getContext("2d", { willReadFrequently: true })
  }
  if (!colorContext) return null
  colorContext.clearRect(0, 0, 1, 1)
  colorContext.fillStyle = value
  colorContext.fillRect(0, 0, 1, 1)
  const [r, g, b, alpha] = colorContext.getImageData(0, 0, 1, 1).data
  return [r, g, b, alpha / 255]
}

function hex(value: string) {
  const rgba = channels(value)
  if (!rgba) return value
  const solid = "#" + rgba.slice(0, 3).map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("").toUpperCase()
  return rgba[3] < 1 ? `${solid} · ${Math.round(rgba[3] * 100)}%` : solid
}
const isClear = (value: string) => channels(value)?.[3] === 0
const n = (v: string) => Math.round(parseFloat(v) * 10) / 10 || 0

function useTokens(target: HTMLElement | undefined) {
  const [tokens, setTokens] = React.useState(() => ({ color: new Map<string, string[]>(), px: new Map<number, string[]>() }))
  React.useEffect(() => {
    if (!target) return
    const read = () => {
      const style = getComputedStyle(target)
      const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize)
      const color = new Map<string, string[]>(), px = new Map<number, string[]>()
      const probe = document.createElement("span")
      document.body.appendChild(probe)
      for (const name of Array.from(style)) {
        if (!/^--(?:vp|vsp)-/.test(name)) continue
        const raw = style.getPropertyValue(name).trim()
        if (/^(#|rgba?\(|hsla?\(|okl(?:ab|ch)\(|color(?:-mix)?\()/.test(raw) && CSS.supports("color", raw)) {
          probe.style.color = raw
          const key = hex(getComputedStyle(probe).color)
          color.set(key, [...(color.get(key) ?? []), name])
        } else if (/^--(?:vp-space-|vsp-(?:v15-)?space-)/.test(name) && /^-?[\d.]+(?:px|rem)$/.test(raw)) {
          const value = parseFloat(raw) * (raw.endsWith("rem") ? rootSize : 1)
          px.set(value, [...(px.get(value) ?? []), name])
        }
      }
      probe.remove()
      for (const [name, value] of SPACING_TOKENS) {
        const names = px.get(value) ?? []
        if (!names.includes(name)) px.set(value, [...names, name])
      }
      const order = (name: string) => name.startsWith("--vp-") ? 0 : name.startsWith("--vsp-v15-space-") ? 1 : 2
      const rank = (a: string, b: string) => order(a) - order(b) || a.length - b.length
      for (const names of color.values()) names.sort(rank)
      for (const names of px.values()) names.sort(rank)
      setTokens({ color, px })
    }
    read()
    const observer = new MutationObserver(read)
    for (let el: HTMLElement | null = target; el; el = el.parentElement) {
      observer.observe(el, { attributes: true, attributeFilter: ["class", "data-brand", "data-theme"] })
    }
    return () => observer.disconnect()
  }, [target])
  return tokens
}

function describe(el: HTMLElement): Info {
  const c = getComputedStyle(el), r = el.getBoundingClientRect()
  const frameEl = el.closest<HTMLElement>("[data-frame],[data-activation-screen],main")
  const fr = frameEl?.getBoundingClientRect()
  const chain: string[] = []; let e: HTMLElement | null = el
  while (e && chain.length < 6) { const slot = e.dataset.slot || e.getAttribute("data-dls") || e.dataset.cs; if (slot) chain.push(slot); e = e.parentElement }
  const textual = Array.from(el.childNodes).some(x => x.nodeType === 3 && x.textContent?.trim())
  return {
    el, box: { x: r.x, y: r.y, w: r.width, h: r.height }, frame: fr ? { x: fr.x, y: fr.y, w: fr.width, h: fr.height } : null,
    component: chain[0] ?? el.tagName.toLowerCase(), chain,
    size: `${n(String(r.width))} × ${n(String(r.height))}`,
    pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(n),
    margin: [c.marginTop, c.marginRight, c.marginBottom, c.marginLeft].map(n),
    gap: c.display.includes("flex") || c.display.includes("grid") ? `${n(c.rowGap)} / ${n(c.columnGap)}` : "—",
    font: textual || el.matches("h1,h2,h3,p,span,label,button,dt,dd") ? { family: c.fontFamily.split(",")[0].replace(/"/g, ""), size: c.fontSize, line: c.lineHeight, weight: c.fontWeight, spacing: c.letterSpacing, align: c.textAlign } : null,
    color: c.color, bg: isClear(c.backgroundColor) ? null : c.backgroundColor,
    radius: c.borderTopLeftRadius === "0px" ? "0" : (parseFloat(c.borderTopLeftRadius) >= 999 ? "pill" : c.borderTopLeftRadius),
    border: c.borderTopWidth === "0px" && c.borderBottomWidth === "0px" ? "—" : `${c.borderTopWidth} ${hex(c.borderTopColor)}`,
    classes: (typeof el.className === "string" ? el.className : "").split(/\s+/).filter(x => /^(typo-|text-|bg-|rounded|p[xytrbl]?-|gap-|vsp-)/.test(x)).slice(0, 8),
  }
}

export function Inspector({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = React.useState(defaultOn)
  const [hover, setHover] = React.useState<Info | null>(null)
  const [pick, setPick] = React.useState<Info | null>(null)
  const tokens = useTokens(on ? pick?.el : undefined)
  React.useEffect(() => { if (new URLSearchParams(location.search).get("inspect") === "1" || location.pathname === "/component-standards") setOn(true) }, [])
  React.useEffect(() => {
    if (!on) { setHover(null); setPick(null); return }
    /* user 2026-11-23 "chỉ inspect trong iframe thôi": trang có khung màn ([data-frame]) thì chỉ soi bên trong khung; màn chạy trong iframe thì cả tài liệu là màn. */
    const framed = !!document.querySelector("[data-frame]")
    const skip = (t: EventTarget | null) => !(t instanceof HTMLElement) || !!t.closest("[data-inspector-ui]") || (framed && !t.closest("[data-frame]"))
    const move = (ev: MouseEvent) => { if (skip(ev.target)) { setHover(null); return } setHover(describe(ev.target as HTMLElement)) }
    const click = (ev: MouseEvent) => { if (skip(ev.target)) return; ev.preventDefault(); ev.stopPropagation(); setPick(describe(ev.target as HTMLElement)) }
    const key = (ev: KeyboardEvent) => { if (ev.key === "Escape") setPick(null); if (ev.key === "ArrowUp" && pick?.el.parentElement) { ev.preventDefault(); setPick(describe(pick.el.parentElement)) } }
    document.addEventListener("mousemove", move, true); document.addEventListener("click", click, true); document.addEventListener("keydown", key)
    return () => { document.removeEventListener("mousemove", move, true); document.removeEventListener("click", click, true); document.removeEventListener("keydown", key) }
  }, [on, pick])
  const tokenPx = (v: number) => v === 0 ? "" : (tokens.px.get(v)?.slice(0, 2).join(" · ") ?? "")
  const tokenColor = (c: string | null, kind: "text" | "bg") => { if (!c) return ""; const l = tokens.color.get(hex(c)) ?? []; const want = kind === "text" ? /foreground|text|ink|content/ : /background|surface|bg|fill/; return (l.filter(x => want.test(x)).slice(0, 2).join(" · ")) || l[0] || "" }
  const show = pick ?? hover
  const [enabled, setEnabled] = React.useState(false)
  React.useEffect(() => { const t = setTimeout(() => setEnabled((new URLSearchParams(location.search).get("inspect") === "1" || location.pathname === "/component-standards") && !document.querySelector("[data-driver-preview]")), 300); return () => clearTimeout(t) }, []) /* trang bọc iframe (Driver Care preview): chỉ Inspector trong khung màn */
  if (!enabled) return null
  return <>
    <button data-inspector-ui type="button" onClick={() => setOn(v => !v)} style={{ position: "fixed", right: "var(--vp-space-stack-lg)", bottom: "var(--vp-space-stack-lg)", zIndex: 2147483646, height: 40, borderRadius: "var(--vp-radius-chip)", border: 0, background: on ? "var(--vp-color-component-playbook-ink)" : "var(--vp-color-background-contextual-white)", color: on ? "var(--vp-color-foreground-white)" : "var(--vp-color-component-playbook-ink)", boxShadow: "0 4px 16px var(--vp-color-component-inspector-shadow)", fontFamily: "var(--vp-type-button-s-family)", fontSize: "var(--vp-type-button-s-size)", fontWeight: "var(--vp-type-button-s-weight)", lineHeight: "var(--vp-type-button-s-line-height)", letterSpacing: "var(--vp-type-button-s-letter-spacing)", cursor: "pointer", padding: "0 var(--vp-space-card-padding)" }}>{on ? "Inspect: bật · Esc bỏ chọn · ↑ lên cha" : "Inspect"}</button>
    {on && show && <Overlay info={show} pinned={!!pick} />}
    {on && pick && <Panel info={pick} tokenPx={tokenPx} tokenColor={tokenColor} onClose={() => setPick(null)} onParent={() => pick.el.parentElement && setPick(describe(pick.el.parentElement))} />}
  </>
}

function Overlay({ info, pinned }: { info: Info; pinned: boolean }) {
  const { box: b, pad: [pt, pr, pb, pl], frame: f } = info
  const tag = `${info.component} · ${info.size}`
  return <div data-inspector-ui style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2147483645 }}>
    <div style={{ position: "absolute", left: b.x, top: b.y, width: b.w, height: b.h, outline: `2px solid ${pinned ? "var(--vp-color-component-inspector-pinned)" : "var(--vp-color-component-inspector-hover)"}`, background: "rgb(from var(--vp-color-component-inspector-hover) r g b / .06)" }}>
      {pt > 0 && <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: pt, background: "rgb(from var(--vp-color-component-inspector-padding) r g b / .25)" }} />}
      {pb > 0 && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: pb, background: "rgb(from var(--vp-color-component-inspector-padding) r g b / .25)" }} />}
      {pl > 0 && <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: pl, background: "rgb(from var(--vp-color-component-inspector-padding) r g b / .25)" }} />}
      {pr > 0 && <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: pr, background: "rgb(from var(--vp-color-component-inspector-padding) r g b / .25)" }} />}
      <span style={{ position: "absolute", left: -2, top: -22, background: pinned ? "var(--vp-color-component-inspector-pinned)" : "var(--vp-color-component-inspector-hover)", color: "var(--vp-color-foreground-white)", font: "500 11px/1 ui-monospace,Menlo,monospace", padding: "var(--vp-space-stack-xs) var(--vp-space-inline-sm)", borderRadius: "var(--vp-radius-surface-corner-small)", whiteSpace: "nowrap" }}>{tag}</span>
    </div>
    {f && <>
      <Ruler x1={f.x} y1={b.y + b.h / 2} x2={b.x} y2={b.y + b.h / 2} label={n(String(b.x - f.x))} />
      <Ruler x1={b.x + b.w} y1={b.y + b.h / 2} x2={f.x + f.w} y2={b.y + b.h / 2} label={n(String(f.x + f.w - b.x - b.w))} />
      <Ruler x1={b.x + b.w / 2} y1={f.y} x2={b.x + b.w / 2} y2={b.y} label={n(String(b.y - f.y))} />
    </>}
  </div>
}
function Ruler({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label: number }) {
  if (label <= 0) return null
  const h = y1 === y2
  return <div style={{ position: "absolute", left: Math.min(x1, x2), top: Math.min(y1, y2), width: h ? Math.abs(x2 - x1) : 0, height: h ? 0 : Math.abs(y2 - y1), borderTop: h ? "1px dashed var(--vp-color-component-inspector-measurement)" : undefined, borderLeft: h ? undefined : "1px dashed var(--vp-color-component-inspector-measurement)" }}>
    <span style={{ position: "absolute", left: h ? "50%" : 4, top: h ? -18 : "50%", transform: h ? "translateX(-50%)" : "translateY(-50%)", background: "var(--vp-color-component-inspector-measurement)", color: "var(--vp-color-foreground-white)", font: "500 10px/1 ui-monospace,Menlo,monospace", padding: "var(--vp-space-detail-gap) var(--vp-space-inline-xs)", borderRadius: "var(--vp-radius-progress-track)" }}>{label}</span>
  </div>
}

const CHIP: Record<string, [string, string, string]> = { vsp: ["Token", "var(--vp-color-component-playbook-pass-surface)", "var(--vp-color-component-playbook-pass-ink)"], other: ["Token khác bộ", "var(--vp-color-component-inspector-warning-surface)", "var(--vp-color-component-inspector-warning-ink)"], literal: ["Gõ cứng", "var(--vp-color-component-inspector-error-surface)", "var(--vp-color-component-playbook-error-ink)"] }
function TokenAudit({ el, tokenPx, tokenColor }: { el: HTMLElement; tokenPx: (v: number) => string; tokenColor: (c: string | null, kind: "text" | "bg") => string }) {
  const rows = React.useMemo(() => {
    const c = getComputedStyle(el)
    const textual = Array.from(el.childNodes).some(x => x.nodeType === 3 && x.textContent?.trim())
    return PROPS.filter(([, prop]) => {
      const v = c.getPropertyValue(prop)
      if (/^(font|line|letter|color)/.test(prop)) return textual
      if (prop === "background-color") return !isClear(v)
      if (/gap/.test(prop)) return /flex|grid/.test(c.display) && v !== "normal" && v !== "0px"
      return v !== "0px" && v !== "normal"
    }).map(([label, prop, names]) => ({ label, prop, computed: c.getPropertyValue(prop), src: source(el, prop, names) }))
  }, [el])
  const counted = rows.filter(r => r.src.kind !== "neutral")
  const ok = counted.filter(r => r.src.kind === "vsp").length
  const suggest = (r: { prop: string; computed: string }) => /color/.test(r.prop) ? tokenColor(r.computed, r.prop === "color" ? "text" : "bg") : /padding|gap|radius/.test(r.prop) ? tokenPx(parseFloat(r.computed)) : ""
  return <div style={{ marginTop: "var(--vp-space-stack-md)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--vp-space-inline-md)" }}>
      <b>Token hay gõ cứng?</b>
      <span style={{ fontSize: 12, fontWeight: 600, padding: "var(--vp-space-detail-gap) var(--vp-space-inline-md)", borderRadius: "var(--vp-radius-chip)", background: ok === counted.length ? "var(--vp-color-component-playbook-pass-surface)" : "var(--vp-color-component-inspector-error-surface)", color: ok === counted.length ? "var(--vp-color-component-playbook-pass-ink)" : "var(--vp-color-component-playbook-error-ink)" }}>{counted.length ? `${ok}/${counted.length} dùng token` : "Không có giá trị cần token"}</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-sm)", marginTop: "var(--vp-space-stack-sm)" }}>
      {counted.map(r => { const [name, bg, fg] = CHIP[r.src.kind] ?? ["?", "var(--vp-color-component-inspector-unresolved-surface)", "var(--vp-color-component-inspector-unresolved-ink)"]; const hint = r.src.kind !== "vsp" ? suggest(r) : ""; return <div key={r.prop} style={{ border: "1px solid var(--vp-color-component-playbook-divider)", borderRadius: "var(--vp-radius-control-option)", padding: "var(--vp-space-stack-sm) var(--vp-space-surface-block-inset)", display: "flex", flexDirection: "column", gap: "var(--vp-space-detail-gap)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--vp-space-inline-md)" }}><span style={{ color: "var(--vp-color-component-playbook-muted-ink)" }}>{r.label} <span style={{ color: "var(--vp-color-component-playbook-ink)", fontFamily: "ui-monospace,Menlo,monospace" }}>{/color/.test(r.prop) ? hex(r.computed) : r.computed}</span></span><span style={{ fontSize: 11, fontWeight: 600, padding: "var(--vp-space-detail-gap) var(--vp-space-inline-md)", borderRadius: "var(--vp-radius-chip)", background: bg, color: fg, whiteSpace: "nowrap" }}>{name}{r.src.alias ? " · qua alias" : ""}</span></div>
        <code style={{ fontFamily: "ui-monospace,Menlo,monospace", fontSize: 11.5, overflowWrap: "anywhere" }}>{r.src.text}</code>
        {r.src.chain.map((c, i) => <code key={i} style={{ fontFamily: "ui-monospace,Menlo,monospace", fontSize: 11, color: "var(--vp-color-component-playbook-muted-ink)", overflowWrap: "anywhere" }}>↳ {c}</code>)}
        <span style={{ fontSize: 11, color: "var(--vp-color-component-playbook-metadata)", overflowWrap: "anywhere" }}>từ {r.src.where}</span>
        {hint && <span style={{ fontSize: 11, color: "var(--vp-color-component-inspector-hover)", overflowWrap: "anywhere" }}>Nên dùng: {hint}</span>}
      </div> })}
    </div>
  </div>
}

function Panel({ info, tokenPx, tokenColor, onClose, onParent }: { info: Info; tokenPx: (v: number) => string; tokenColor: (c: string | null, kind: "text" | "bg") => string; onClose: () => void; onParent: () => void }) {
  const row = (k: string, v: React.ReactNode, t?: string) => <tr><td style={{ color: "var(--vp-color-component-playbook-muted-ink)", padding: "var(--vp-space-stack-xs) var(--vp-space-inline-md) var(--vp-space-stack-xs) 0", whiteSpace: "nowrap", verticalAlign: "top" }}>{k}</td><td style={{ padding: "var(--vp-space-stack-xs) 0", fontFamily: "ui-monospace,Menlo,monospace" }}>{v}{t && t.split("\n").map((line, i) => <div key={i} style={{ color: /không khớp/.test(line) ? "var(--vp-color-component-inspector-pinned)" : "var(--vp-color-component-inspector-hover)", fontSize: 11, overflowWrap: "anywhere" }}>{line}</div>)}</td></tr>
  const sides = (v: number[]) => v.every(x => x === v[0]) ? `${v[0]}` : v.join(" ")
  const padTok = Array.from(new Set(info.pad.filter(Boolean))).map(v => `${v} → ${tokenPx(v) || "không khớp token"}`).join("\n")
  const f = info.font, fr = info.frame, b = info.box
  return <aside data-inspector-ui style={{ position: "fixed", top: 16, right: 16, width: 320, maxHeight: "calc(100vh - 96px)", overflow: "auto", zIndex: 2147483646, background: "var(--vp-color-background-contextual-white)", color: "var(--vp-color-component-playbook-ink)", border: "1px solid var(--vp-color-component-playbook-edge)", borderRadius: "var(--vp-radius-list-group)", boxShadow: "0 12px 40px var(--vp-color-component-inspector-shadow)", font: "13px/1.4 Inter,system-ui,sans-serif", padding: "var(--vp-space-card-padding)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--vp-space-inline-md)", alignItems: "flex-start" }}>
      <div style={{ minWidth: 0 }}><div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: ".06em", color: "var(--vp-color-component-playbook-muted-ink)", fontWeight: 600 }}>Component</div><div style={{ fontWeight: 700, fontSize: 15, overflowWrap: "anywhere" }}>{info.component}</div>{info.chain.length > 1 && <div style={{ color: "var(--vp-color-component-playbook-muted-ink)", fontSize: 12, overflowWrap: "anywhere" }}>trong {info.chain.slice(1).join(" › ")}</div>}</div>
      <div style={{ display: "flex", gap: "var(--vp-space-inline-sm)" }}><button type="button" onClick={onParent} style={btn}>↑ Cha</button><button type="button" onClick={onClose} style={btn} aria-label="Đóng">✕</button></div>
    </div>
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "var(--vp-space-stack-md)" }}><tbody>
      {row("Kích thước", info.size)}
      {fr && row("Vị trí trong màn", `x ${n(String(b.x - fr.x))} · y ${n(String(b.y - fr.y))} · phải ${n(String(fr.x + fr.w - b.x - b.w))}`)}
    </tbody></table>
    <TokenAudit el={info.el} tokenPx={tokenPx} tokenColor={tokenColor} />
  </aside>
}
const btn: React.CSSProperties = { height: 28, borderRadius: "var(--vp-radius-surface-key)", border: "1px solid var(--vp-color-component-playbook-edge)", background: "var(--vp-color-background-contextual-white)", cursor: "pointer", fontFamily: "var(--vp-type-caption-m-family)", fontSize: "var(--vp-type-caption-m-size)", fontWeight: "var(--vp-type-caption-m-weight)", lineHeight: "var(--vp-type-caption-m-line-height)", letterSpacing: "var(--vp-type-caption-m-letter-spacing)", padding: "0 var(--vp-space-surface-block-inset)" }
function Swatch({ c }: { c: string }) { return <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--vp-space-inline-sm)" }}><span style={{ width: 14, height: 14, borderRadius: "var(--vp-radius-surface-corner-small)", background: c, border: "1px solid var(--vp-color-component-playbook-edge)" }} />{hex(c)}</span> }
