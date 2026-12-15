"use client"

import dynamic from "next/dynamic"
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { Check, Copy, Download, Layers, Search, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { TemplateThemeControl, useTemplateTheme } from "../ui-templates/_tokens/theme"
import manifestJSON from "../ui-templates/_tokens/panel-manifest.json"
import type { AppKey, UITemplate } from "./types"
import "./design-system-panel.css"

type Declaration = { selector: string; value: string; source: string; line?: number }
type Token = { name: string; category: string; level: string; declarations: Declaration[]; references: string[]; usageCount: number; usedBy: string[] }
type ComponentProp = string | { name: string; type?: string; optional?: boolean }
type ComponentVariant = string | { prop: string; type?: string }
type Component = { name: string; kind?: string; variants?: ComponentVariant[]; source: string; props?: ComponentProp[]; examples?: string[] }
const formatProp = (prop: ComponentProp) => typeof prop === "string" ? prop : `${prop.name}${prop.optional ? "?" : ""}: ${prop.type || "unknown"}`
const formatVariant = (variant: ComponentVariant) => typeof variant === "string" ? variant : `${variant.prop}: ${variant.type || "unknown"}`
type Product = { name: string; prefix: string; cssText: string; tokens: Token[]; components: Component[] }
const manifest = manifestJSON as unknown as { generatedAt: string; products: Record<string, Product> }
const showcases = {
  cashapp: dynamic(() => import("../ui-templates/cashapp/design-system")),
  family: dynamic(() => import("../ui-templates/family/design-system")),
  phantom: dynamic(() => import("../ui-templates/phantom/design-system")),
  revolut: dynamic(() => import("../ui-templates/revolut/design-system")),
}
const modes = ["native", "light", "dark"] as const
const categoryLabel: Record<string, string> = { color: "Màu sắc", typography: "Typography", spacing: "Spacing", radius: "Radius", font: "Font", alignment: "Alignment", dimension: "Kích thước", shadow: "Shadow", effects: "Effects", motion: "Motion", border: "Border", opacity: "Opacity" }
const tabs = [{ id: "tokens", label: "Design tokens" }, { id: "components", label: "Components" }, { id: "hierarchy", label: "Token hierarchy" }] as const

export default function DesignSystemPanel({ app, templates, sampleId, open, onClose }: { app: AppKey; templates: UITemplate[]; sampleId?: string; open: boolean; onClose: () => void }) {
  const product = manifest.products[app]
  const { mode } = useTemplateTheme()
  const dialog = useRef<HTMLDialogElement>(null)
  const source = useRef<HTMLDivElement>(null)
  const probe = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const [tab, setTab] = useState<string>("tokens")
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [scope, setScope] = useState("product")
  const [example, setExample] = useState(sampleId || templates[0]?.id || "")
  const [values, setValues] = useState<Record<string, Record<string, string>>>({})
  const [copied, setCopied] = useState("")
  const template = templates.find(t => t.id === example) || templates[0]
  const Screen = template?.component
  const Showcase = showcases[app]
  const tokens = product?.tokens || []
  const categories = [...new Set(tokens.map(t => t.category))].sort()
  const filtered = useMemo(() => tokens.filter(t => (scope === "all" || (scope === "product" ? t.name.startsWith(product.prefix) : !t.name.startsWith(product.prefix))) && (category === "all" || t.category === category) && `${t.name} ${t.declarations.map(d => d.value).join(" ")}`.toLowerCase().includes(query.toLowerCase().trim())), [tokens, product, scope, category, query])

  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) {
      previousFocus.current = document.activeElement as HTMLElement
      dialog.current.showModal()
    } else if (!open && dialog.current?.open) {
      dialog.current.close()
      previousFocus.current?.focus()
    }
  }, [open])
  useEffect(() => { if (open && sampleId) setExample(sampleId) }, [open, sampleId])
  useEffect(() => {
    if (!open || !product || !source.current || !probe.current) return
    let cancelled = false
    setValues({})
    const measure = async () => {
      await document.fonts.ready
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
      if (cancelled || !probe.current || !source.current?.firstElementChild) return
      const shadow = probe.current.shadowRoot || probe.current.attachShadow({ mode: "open" })
      shadow.replaceChildren()
      const css = document.createElement("style")
      css.textContent = product.cssText.replace(/:root\b/g, ":host")
      shadow.append(css)
      const measured: Record<string, Record<string, string>> = {}
      for (const variant of modes) {
        const container = document.createElement("div")
        container.className = "uit-token-scope"
        container.setAttribute("data-ui-mode", variant)
        container.setAttribute("data-ui-system", variant === "native" ? "product" : "vsp")
        const clone = source.current.firstElementChild.cloneNode(true) as HTMLElement
        for (const theme of [clone, ...clone.querySelectorAll<HTMLElement>(".rev-theme")]) {
          if (theme.classList.contains("rev-theme")) theme.setAttribute("data-mode", variant === "native" ? "dark" : variant)
        }
        container.append(clone)
        shadow.append(container)
        const element = clone.matches(".ca-screen,.fam-screen,.ph-screen,[data-rev]") ? clone : clone.querySelector(".ca-screen,.fam-screen,.ph-screen,[data-rev]") || clone
        const computed = getComputedStyle(element)
        measured[variant] = Object.fromEntries(tokens.map(token => [token.name, computed.getPropertyValue(token.name).trim()]))
      }
      // The rendered sample is authoritative for the active mode. The isolated
      // clones supply the remaining modes without changing the application theme.
      const actualRoot = source.current.firstElementChild as HTMLElement
      const actualElement = actualRoot.matches(".ca-screen,.fam-screen,.ph-screen,[data-rev]") ? actualRoot : actualRoot.querySelector(".ca-screen,.fam-screen,.ph-screen,[data-rev]") || actualRoot
      const actualStyle = getComputedStyle(actualElement)
      measured[mode] = Object.fromEntries(tokens.map(token => [token.name, actualStyle.getPropertyValue(token.name).trim()]))
      if (!cancelled) setValues(measured)
    }
    void measure()
    return () => { cancelled = true }
  }, [open, app, example, mode, product, tokens])

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : event.key === "ArrowLeft" ? (index + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1
    if (next < 0) return
    event.preventDefault()
    setTab(tabs[next].id)
    dialog.current?.querySelector<HTMLButtonElement>(`#dsp-tab-${tabs[next].id}`)?.focus()
  }
  async function copy(token: Token) {
    try { await navigator.clipboard.writeText(`${token.name}: ${values[mode]?.[token.name] || token.declarations[0]?.value || ""};`); setCopied(token.name) }
    catch { setCopied("Copy unavailable; select the token text instead") }
  }
  function download() {
    const data = { product: product.name, mode, measuredTemplate: template?.id, generatedAt: manifest.generatedAt, source: "Local coded UI definitions and computed CSS values; not an inferred original product DS", tokens: filtered.map(token => ({ ...token, resolved: Object.fromEntries(modes.map(m => [m, values[m]?.[token.name] || null])) })), components: product.components }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }))
    const link = document.createElement("a"); link.href = url; link.download = `${app}-design-system-${mode}.json`; link.click(); URL.revokeObjectURL(url)
  }
  if (!product) return null
  return <dialog ref={dialog} className={`dsp-dialog tb-app-${app}`} aria-labelledby="dsp-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dsp-shell">
      <header className="dsp-head"><div><p className="dsp-eyebrow"><Layers size={14} /> PRODUCT FOUNDATIONS</p><h2 id="dsp-title">{product.name} <span>Design system</span></h2><p>Shared foundations · Native product identity</p></div><Button variant="secondary" size="32" aria-label="Đóng Design system" onClick={onClose} leftIcon={<X size={18} />} /></header>
      <div className="dsp-controls"><TemplateThemeControl /><Button variant="secondary" size="32" onClick={download} leftIcon={<Download size={15} />}>Export JSON</Button></div>
      <div className="dsp-stats"><span><strong>{tokens.filter(t => t.name.startsWith(product.prefix)).length}</strong> product tokens</span><span><strong>{tokens.filter(t => !t.name.startsWith(product.prefix)).length}</strong> shared tokens</span><span><strong>{product.components.length}</strong> component definitions</span></div>
      <div className="dsp-tabs" role="tablist" aria-label="Design system sections">{tabs.map((item, index) => <button type="button" role="tab" key={item.id} id={`dsp-tab-${item.id}`} aria-controls={`dsp-content-${item.id}`} aria-selected={tab === item.id} tabIndex={tab === item.id ? 0 : -1} onKeyDown={event => moveTab(event, index)} onClick={() => setTab(item.id)}>{item.label}</button>)}</div>
      <div className="dsp-body" role="region" aria-label="Nội dung Design system" tabIndex={0}>
        <section role="tabpanel" id="dsp-content-tokens" aria-labelledby="dsp-tab-tokens" hidden={tab !== "tokens"}>
          <div className="dsp-filter"><label className="dsp-search"><Search size={15} /><input aria-label="Tìm design token" placeholder="Tìm token hoặc giá trị…" value={query} onChange={event => setQuery(event.target.value)} /></label><label><span className="dsp-label">Nhóm token</span><select aria-label="Nhóm design token" value={category} onChange={event => setCategory(event.target.value)}><option value="all">Tất cả nhóm</option>{categories.map(item => <option key={item} value={item}>{categoryLabel[item] || item}</option>)}</select></label><label><span className="dsp-label">Phạm vi</span><select aria-label="Phạm vi design token" value={scope} onChange={event => setScope(event.target.value)}><option value="product">Product</option><option value="shared">Shared foundations</option><option value="all">Tất cả</option></select></label></div>
          <label className="dsp-sample"><span>Mẫu dùng để resolve token</span><select aria-label="Màn tham chiếu token" value={template?.id} onChange={event => setExample(event.target.value)}>{templates.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
          <p className="dsp-note">Mode hiện tại đo từ mẫu render thật; các mode còn lại đo trong CSS được cô lập. Token artwork và optical offset được giữ riêng; tên vai trò không được suy ra chỉ từ tần suất màu.</p>
          <div className="dsp-token-list" role="region" aria-label="Bảng design token" tabIndex={0}><table><thead><tr><th>Token / hierarchy</th>{modes.map(m => <th key={m}>{m === "native" ? "UI gốc" : m}</th>)}<th><span className="dsp-sr-only">Copy token</span></th></tr></thead><tbody>{filtered.map(token => <tr key={token.name}><th scope="row"><code>{token.name}</code><small>{token.level} · {categoryLabel[token.category] || token.category}</small><details><summary>Source & bindings</summary>{token.references.length > 0 && <p>→ {token.references.join(" → ")}</p>}<p>{token.usageCount} references in local code</p>{token.declarations.map((declaration, index) => <p key={index}><code>{declaration.selector}</code><br />{declaration.value}<br /><small>{declaration.source}{declaration.line ? `:${declaration.line}` : ""}</small></p>)}</details></th>{modes.map(m => { const value = values[m]?.[token.name]; const color = value && token.category === "color" && CSS.supports("color", value); return <td key={m}>{color && <span className="dsp-swatch" aria-hidden="true" style={{ "--dsp-value": value } as CSSProperties} />}<code>{value || (values[m] ? "Chưa resolve" : "Đang đo…")}</code></td> })}<td><Button variant="secondary" size="32" aria-label={`Copy ${token.name}`} onClick={() => void copy(token)} leftIcon={copied === token.name ? <Check size={14} /> : <Copy size={14} />} /></td></tr>)}</tbody></table>{!filtered.length && <p className="dsp-empty">Không có token khớp bộ lọc.</p>}</div><p className="dsp-note" aria-live="polite">{filtered.length} token · {copied.startsWith("Copy unavailable") ? copied : copied ? `Copied ${copied}` : "Chọn source để xem selector và alias."}</p>
        </section>
        <section role="tabpanel" id="dsp-content-components" aria-labelledby="dsp-tab-components" hidden={tab !== "components"}><h3>Basic components</h3><p className="dsp-note">Preview dùng chính component của product, cùng font và semantic tokens. Tương tác trong phạm vi template; không giả lập giao dịch thật.</p>{open && tab === "components" && <Showcase />}<h3 className="dsp-component-heading">Component inventory</h3><div className="dsp-components">{product.components.map(component => <details key={`${component.source}:${component.name}`}><summary>{component.name}<span>{component.kind || "local component"}</span></summary><p className="dsp-note">{component.source}</p>{component.props?.length ? <p>Props: <code>{component.props.map(formatProp).join(", ")}</code></p> : null}<p>Variants: {component.variants?.length ? component.variants.map(formatVariant).join(", ") : "Chưa có variant set được khai báo"}</p></details>)}</div></section>
        <section role="tabpanel" id="dsp-content-hierarchy" aria-labelledby="dsp-tab-hierarchy" hidden={tab !== "hierarchy"}><h3>Primitive → Foundation → Product</h3><div className="dsp-hierarchy"><article><span>01 / Primitive</span><strong>Giá trị nền tảng</strong><p>Giữ giá trị màu, spacing, radius và optical offset có nguồn rõ ràng.</p><code>--uit-primitive-*</code></article><article><span>02 / Foundation</span><strong>Cấu trúc dùng chung</strong><p>Font Inter, typography, spacing và alignment được nối qua alias chung.</p><code>--uit-*</code></article><article><span>03 / Product</span><strong>Bản sắc từng app</strong><p>Semantic surface, foreground, action và state giữ palette và composition của {product.name}.</p><code>{product.prefix}*</code></article></div><p className="dsp-note">Panel mô tả design system của code hiện tại. Không khẳng định đã khôi phục đầy đủ DS gốc, motion hoặc các state chưa có trong bộ template.</p></section>
      </div>
      {open && Screen && <div className="dsp-measure" aria-hidden="true" inert><div ref={source}><Screen /></div><div ref={probe} /></div>}
    </div>
  </dialog>
}
