/* Đọc NGUỒN KHAI BÁO thật của một thuộc tính CSS (user 2026-11-23 "làm sao tao biết padding spacing hay color token; tất cả đều phải là token").
 * Tìm khai báo đang thắng (inline style hoặc rule CSS: !important › không layer › specificity › thứ tự), trả về đúng chữ trong code,
 * rồi phân loại: token của bộ --vp-* (và --vsp-* cũ) / token khác bộ / gõ cứng. Biến được lần theo tới giá trị cuối. Chỉ đọc, không sửa. */

export type Kind = "vsp" | "other" | "literal" | "neutral" | "unknown"
export type Source = { prop: string; text: string; where: string; kind: Kind; chain: string[]; alias?: boolean }

type Rule = { sel: string; style: CSSStyleDeclaration; layered: boolean; order: number; where: string }
let cache: Rule[] | null = null
let cacheKey = 0

function collect(): Rule[] {
  const key = document.styleSheets.length
  if (cache && cacheKey === key) return cache
  const out: Rule[] = []; let order = 0
  const walk = (list: CSSRuleList, layered: boolean, where: string) => {
    for (const r of Array.from(list)) {
      if (r instanceof CSSStyleRule) { out.push({ sel: r.selectorText, style: r.style, layered, order: order++, where }); if (r.cssRules?.length) walk(r.cssRules, layered, where); continue }
      if (r instanceof CSSMediaRule) { if (matchMedia(r.media.mediaText).matches) walk(r.cssRules, layered, where); continue }
      if (typeof CSSLayerBlockRule !== "undefined" && r instanceof CSSLayerBlockRule) { walk(r.cssRules, true, where); continue }
      if ("cssRules" in r && (r as CSSGroupingRule).cssRules) walk((r as CSSGroupingRule).cssRules, layered, where)
    }
  }
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList; try { rules = sheet.cssRules } catch { continue }
    const href = sheet.href ? decodeURIComponent(sheet.href.split("/").pop() ?? "") : (sheet.ownerNode as HTMLElement | null)?.dataset?.nIdx ? "style" : "style"
    walk(rules, false, href)
  }
  cache = out; cacheKey = key
  return out
}

function specificity(sel: string) {
  const s = sel.replace(/::?(before|after|placeholder|selection|marker|backdrop)\b.*/, "").replace(/:(where)\([^)]*\)/g, "")
  const a = (s.match(/#(?:\\.|[\w-])+/g) ?? []).length
  const b = (s.match(/\.(?:\\.|[\w-])+|\[[^\]]+\]|:(?!:)(?:\\.|[\w-])+(?:\([^)]*\))?/g) ?? []).length
  const c = (s.replace(/\[[^\]]+\]|\([^)]*\)|\.(?:\\.|[\w-])+|#(?:\\.|[\w-])+/g, " ").match(/(^|[\s>+~])[a-zA-Z][\w-]*/g) ?? []).length
  return a * 10000 + b * 100 + c
}
function matchSpec(el: Element, sel: string) {
  let best = -1
  for (const part of sel.split(/,(?![^(]*\))/)) { try { if (el.matches(part)) best = Math.max(best, specificity(part)) } catch { /* selector không hợp lệ cho matches() */ } }
  return best
}

/* Khai báo đang thắng cho một trong các tên thuộc tính (longhand trước, shorthand sau). */
export function declared(el: Element, names: string[]): { text: string; where: string } | null {
  let best: { text: string; where: string; rank: number[] } | null = null
  const consider = (text: string, important: boolean, layered: boolean, spec: number, order: number, where: string, nameIdx: number) => {
    if (!text) return
    const rank = [important ? 1 : 0, important ? (layered ? 1 : 0) : (layered ? 0 : 1), spec, order, -nameIdx]
    const cur = best as { rank: number[] } | null
    const better = () => { if (!cur) return true; for (let i = 0; i < rank.length; i++) if (rank[i] !== cur.rank[i]) return rank[i] > cur.rank[i]; return false }
    if (better()) best = { text, where, rank }
  }
  const inline = (el as HTMLElement).style
  names.forEach((name, i) => { if (inline?.getPropertyValue(name)) consider(inline.getPropertyValue(name).trim(), inline.getPropertyPriority(name) === "important", false, 1_000_000, 0, "style inline (component vẽ bằng JS)", i) })
  for (const r of collect()) {
    let spec = -2
    names.forEach((name, i) => { const v = r.style.getPropertyValue(name); if (!v) return; if (spec === -2) spec = matchSpec(el, r.sel); if (spec < 0) return; consider(v.trim(), r.style.getPropertyPriority(name) === "important", r.layered, spec, r.order, `${r.sel.length > 60 ? r.sel.slice(0, 60) + "…" : r.sel} · ${r.where}`, i) })
  }
  return best ? { text: (best as { text: string }).text, where: (best as { where: string }).where } : null
}

/* Lần theo biến: tìm khai báo của --x ở chính phần tử hoặc tổ tiên gần nhất (custom property kế thừa). */
function resolveVar(el: Element, name: string): string | null {
  let e: Element | null = el
  while (e) { const d = declared(e, [name]); if (d) return d.text; e = e.parentElement }
  return null
}

const NEUTRAL = /^(0|0px|0%|none|auto|normal|inherit|initial|unset|transparent|currentcolor|100%|start|left|center)$/i
export function classify(text: string): Kind {
  const t = text.trim()
  if (NEUTRAL.test(t)) return "neutral"
  const vars = t.match(/var\(\s*(--[\w-]+)/g)
  if (vars) {
    const literalOutside = t.replace(/var\((?:[^()]|\([^()]*\))*\)/g, "").match(/-?\d*\.?\d+(px|rem|em)\b|#[0-9a-f]{3,8}\b|rgba?\(/i)
    if (literalOutside) return "literal"
    return vars.every(v => /--vs?p-/.test(v)) ? "vsp" : "other"
  }
  if (/calc\(/.test(t) && !/\d/.test(t.replace(/calc\(|\)/g, ""))) return "neutral"
  return "literal"
}

export function source(el: Element, prop: string, names: string[]): Source {
  const d = declared(el, names)
  if (!d) return { prop, text: "(mặc định trình duyệt)", where: "không có khai báo", kind: "neutral", chain: [] }
  const chain: string[] = []
  let cur = d.text
  for (let i = 0; i < 4; i++) { const m = cur.match(/var\(\s*(--[\w-]+)/); if (!m) break; const next = resolveVar(el, m[1]); if (!next) { chain.push(`${m[1]} = (không tìm thấy)`); break } chain.push(`${m[1]} = ${next}`); cur = next }
  let kind = classify(d.text)
  /* var(--component-…) mà cuối cùng ra số gõ cứng trong component (inline/JS) → coi là token khác bộ, ghi rõ giá trị cuối. */
  if (kind === "vsp" && chain.length && classify(chain[chain.length - 1].split(" = ")[1] ?? "") === "literal" && !/--vs?p-/.test(chain[chain.length - 1].split(" = ")[0])) kind = "other"
  /* Alias trỏ về token --vsp-* (vd. --background → --vsp-colors-backgroundSurfacePrimary) vẫn là token của bộ. */
  const alias = kind === "other" && chain.some(c => /^--vs?p-/.test(c) || /var\(\s*--vs?p-/.test(c))
  if (alias) kind = "vsp"
  return { prop, text: d.text, where: d.where, kind, chain, alias }
}

export const PROPS: [string, string, string[]][] = [
  ["Padding trên", "padding-top", ["padding-top", "padding-block-start", "padding-block", "padding"]],
  ["Padding phải", "padding-right", ["padding-right", "padding-inline-end", "padding-inline", "padding"]],
  ["Padding dưới", "padding-bottom", ["padding-bottom", "padding-block-end", "padding-block", "padding"]],
  ["Padding trái", "padding-left", ["padding-left", "padding-inline-start", "padding-inline", "padding"]],
  ["Gap hàng", "row-gap", ["row-gap", "gap"]],
  ["Gap cột", "column-gap", ["column-gap", "gap"]],
  ["Cỡ chữ", "font-size", ["font-size", "font"]],
  ["Dòng chữ", "line-height", ["line-height", "font"]],
  ["Độ đậm", "font-weight", ["font-weight", "font"]],
  ["Letter spacing", "letter-spacing", ["letter-spacing"]],
  ["Màu chữ", "color", ["color"]],
  ["Màu nền", "background-color", ["background-color", "background"]],
  ["Bo góc", "border-top-left-radius", ["border-top-left-radius", "border-start-start-radius", "border-radius"]],
]
