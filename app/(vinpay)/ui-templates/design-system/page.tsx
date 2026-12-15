"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Check, ChevronLeft, ExternalLink, Layers } from "lucide-react"
import { SearchBar } from "@vinpay/components/ui/search-bar"
import { Chip } from "@vinpay/components/ui/chip"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import manifest from "../_dls/manifest.json"
import { DLSThemeControl, useDLSTheme } from "../_dls/theme"
import apiData from "./api.json"
import { ComponentSample, liveSamples } from "./samples"
import "./styles.css"

type ComponentEntry = { id: string; file: string; figmaNode?: string; variants?: Record<string, (string | boolean)[]>; props?: string[]; rules?: string[] }
type SourceAPI = { variants: Record<string, string[]>; interfaces: { name: string; extends: string; properties: { name: string; type: string; optional: boolean }[] }[]; signatures: string[] }
const entries = manifest.components as ComponentEntry[]
const sourceAPI = apiData as Record<string, SourceAPI>
const componentHashes = manifest.componentHashes as Record<string, string>
const categories = [...new Set(manifest.tokens.map(token => token.category))]
const appLinks = [{ name: "Revolut", route: "revolut" }, { name: "Cash App", route: "cashapp" }, { name: "Family", route: "family" }, { name: "Phantom", route: "phantom" }]
function previewStyle(name: string): CSSProperties { return { "--ds-token": `var(${name})` } as CSSProperties }

export default function DesignSystemExplorer() {
  const { mode } = useDLSTheme()
  const root = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [componentQuery, setComponentQuery] = useState("")
  const [selectedId, setSelectedId] = useState("button")
  const [computed, setComputed] = useState<Record<string, { value: string; color: boolean }>>({})
  const [copied, setCopied] = useState("")
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!root.current) return
      const styles = getComputedStyle(root.current)
      const values: Record<string, { value: string; color: boolean }> = {}
      for (const token of manifest.tokens) {
        const value = styles.getPropertyValue(token.name).trim()
        values[token.name] = { value, color: !!value && CSS.supports("color", value) }
      }
      setComputed(values)
    })
    return () => cancelAnimationFrame(frame)
  }, [mode])
  const filteredTokens = manifest.tokens.filter(token => (category === "all" || token.category === category) && `${token.name} ${token.light} ${token.dark}`.toLowerCase().includes(query.toLowerCase().trim()))
  const filteredComponents = entries.filter(entry => `${entry.id} ${entry.props?.join(" ") ?? ""} ${sourceAPI[entry.id]?.interfaces.map(api => `${api.name} ${api.properties.map(property => property.name).join(" ")}`).join(" ")} ${JSON.stringify(sourceAPI[entry.id]?.variants ?? {})}`.toLowerCase().includes(componentQuery.toLowerCase().trim()))
  const selected = entries.find(entry => entry.id === selectedId) ?? entries[0]
  const selectedAPI = sourceAPI[selected.id]
  const selectedVariants = Object.keys(selectedAPI?.variants ?? {}).length ? selectedAPI.variants : selected.variants
  const radiusTokens = manifest.tokens.filter(token => token.category === "Radius")
  async function copy(name: string) {
    try { await navigator.clipboard.writeText(`var(${name})`); setCopied(name) } catch { setCopied("") }
  }
  return <div ref={root} className="ds-explorer">
    <header className="ds-topbar"><Link className="ds-brand" href="/ui-templates"><Layers size={22}/><span>VSP · Design System</span></Link><nav aria-label="Template libraries">{appLinks.map(app => <Link key={app.route} href={`/ui-templates/${app.route}`}>{app.name}</Link>)}</nav><DLSThemeControl/></header>
    <main className="ds-main">
      <section className="ds-intro"><p className="typo-caption-m-caps text-foreground-secondary">VSP DLS · Source of truth</p><h1 className="typo-heading-l">One system. Every screen.</h1><p className="typo-body-m text-foreground-secondary">Explore the complete VSP token export, typography and component API. Every live example uses the same components as the UI template libraries.</p><div className="ds-stats"><a href="#tokens"><b>{manifest.tokens.length}</b><span>tokens</span></a><a href="#typography"><b>{manifest.typography.length}</b><span>text styles</span></a><a href="#components"><b>{entries.length}</b><span>registered components</span></a><a href="#components"><b>{liveSamples.length}</b><span>live examples</span></a></div><div className="ds-inline"><a className="ds-link" href={`https://www.figma.com/design/${manifest.figmaFile}/VSP-DLS`} target="_blank" rel="noreferrer">Open Figma DLS <ExternalLink size={14}/></a><span className="typo-body-s text-foreground-secondary">Current mode: {mode}</span></div></section>
      <nav className="ds-section-links" aria-label="Design system sections"><a href="#tokens">All tokens</a><a href="#foundations">Spacing & radius</a><a href="#typography">Typography</a><a href="#components">Components</a><a href="#provenance">Source verification</a></nav>

      <section id="tokens" className="ds-section"><div className="ds-section-heading"><div><h2 className="typo-title-xl">All design tokens</h2><p className="typo-body-s text-foreground-secondary">Light and dark definitions, plus the resolved value in the current browser theme.</p></div><span className="typo-caption-m" data-token-count>{filteredTokens.length} / {manifest.tokens.length}</span></div><div className="ds-filter-row"><SearchBar aria-label="Search design tokens" placeholder="Search token name or value" value={query} onChange={setQuery}/><label className="ds-select-label">Category<select aria-label="Token category" value={category} onChange={event => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map(name => <option key={name}>{name}</option>)}</select></label></div><div className="ds-table-scroll"><table className="ds-token-table"><thead><tr><th>Token</th><th>Light definition</th><th>Dark definition</th><th>Computed · {mode}</th></tr></thead><tbody>{filteredTokens.map(token => <tr key={token.name} data-token={token.name}><td><button className="ds-copy" title="Copy CSS variable" onClick={() => copy(token.name)}>{copied === token.name && <Check size={13}/>}<code>{token.name}</code></button><small>{token.category}</small></td><td><code>{token.light || "—"}</code></td><td><code>{token.dark || "—"}</code></td><td><div className="ds-computed">{computed[token.name]?.color && <span className="ds-swatch" style={previewStyle(token.name)} aria-label={`Color preview ${token.name}`}/>}<code>{computed[token.name]?.value || "Not resolved in this context"}</code></div></td></tr>)}</tbody></table></div>{!filteredTokens.length && <p className="typo-body-m text-foreground-secondary">No tokens match these filters.</p>}</section>

      <section id="foundations" className="ds-section"><h2 className="typo-title-xl">Spacing & radius</h2><p className="typo-body-m text-foreground-secondary">Screen content uses 16px side padding. Section titles use 24px above and 12px below. Use named radius tokens.</p><div className="ds-foundation-grid"><Section title="Spacing scale"><div className="ds-stack">{manifest.spacing.map(size => <div className="ds-space-row" key={size}><code>{size}</code><span className="ds-space-bar" style={{ "--ds-space": `var(--vsp-space-${size})` } as CSSProperties}/><code>--vsp-space-{size}</code></div>)}</div></Section><Section title="Radius tokens"><div className="ds-radius-grid">{radiusTokens.map(token => <div className="ds-radius-item" key={token.name}><span className="ds-radius-preview" style={previewStyle(token.name)}/><code>{token.name}</code><small>{computed[token.name]?.value || token.light}</small></div>)}</div></Section></div></section>

      <section id="typography" className="ds-section"><h2 className="typo-title-xl">Typography · {manifest.typography.length} styles</h2><p className="typo-body-s text-foreground-secondary">Canonical VSP type utilities. Font families follow the shared theme.</p><div className="ds-type-list">{manifest.typography.map(style => <article key={style.name} className="ds-type-row" data-type-style={style.name}><div><code>{style.name}</code><p className="typo-body-xs text-foreground-secondary">{style["font-size"]} / {style["line-height"]} · weight {style["font-weight"]} · tracking {"letter-spacing" in style ? style["letter-spacing"] : "0"}</p></div><p className={style.name}>Make every moment count.</p></article>)}</div></section>

      <section id="components" className="ds-section"><div className="ds-section-heading"><div><h2 className="typo-title-xl">Component library · {entries.length}</h2><p className="typo-body-s text-foreground-secondary">Complete registry index with API extracted from the canonical TypeScript source.</p></div></div><SearchBar aria-label="Search components" placeholder="Search component or prop" value={componentQuery} onChange={setComponentQuery}/><div className="ds-components-layout"><nav className="ds-component-index" aria-label="Components">{filteredComponents.map(entry => <button key={entry.id} aria-pressed={selectedId === entry.id} onClick={() => setSelectedId(entry.id)}><span>{entry.id}</span><small>{entry.id === "card" ? "Legacy" : liveSamples.includes(entry.id) ? "Live" : "API"}</small></button>)}</nav><div className="ds-component-detail"><div className="ds-section-heading"><h3 className="typo-title-l">{selected.id}</h3>{selected.figmaNode && <a className="ds-link" href={`https://www.figma.com/design/${manifest.figmaFile}/VSP-DLS?node-id=${selected.figmaNode.split(" ")[0].replace(":", "-")}`} target="_blank" rel="noreferrer">Figma <ExternalLink size={13}/></a>}</div>{selected.id === "card" ? <Section><p className="typo-body-m">Legacy code-only Card</p><p className="typo-body-s text-foreground-secondary">This shadcn-derived component is retained in the registry for compatibility. Use Section for template surfaces; Card is not promoted as a VSP DLS component.</p></Section> : <div className="ds-live-sample" data-live-component={selected.id}><ComponentSample key={selected.id} id={selected.id}/></div>}
        {selectedVariants && <div className="ds-stack"><h4 className="typo-title-s">Source variants</h4>{Object.entries(selectedVariants).map(([name, values]) => <div className="ds-inline" key={name}><code>{name}</code>{values.map(value => <Chip key={String(value)} size="sm">{String(value)}</Chip>)}</div>)}</div>}
        <div className="ds-stack"><h4 className="typo-title-s">Source API</h4><code className="ds-source-file">{selected.file}</code>{selectedAPI?.interfaces.map(api => <div key={api.name}><p className="typo-title-xs">{api.name}</p>{api.extends && <p className="ds-api-inheritance"><code>{api.extends}</code></p>}<div className="ds-table-scroll"><table className="ds-api-table"><thead><tr><th>Prop</th><th>Type</th></tr></thead><tbody>{api.properties.map(property => <tr key={property.name}><td><code>{property.name}{property.optional ? "?" : ""}</code></td><td><code>{property.type}</code></td></tr>)}</tbody></table></div></div>)}{!selectedAPI?.interfaces.length && selectedAPI?.signatures.map(signature => <pre className="ds-signature" key={signature}>{signature}</pre>)}</div><details><summary className="typo-title-xs">Component source hash</summary><code className="ds-hash">{componentHashes[selected.file.split("/").at(-1) ?? ""]}</code></details></div></div></section>
      <section id="provenance" className="ds-section"><h2 className="typo-title-xl">Source verification</h2><Section><p className="typo-body-m">{manifest.source}</p><p className="typo-body-s text-foreground-secondary">The manifest contains every exported token and all 37 registered components. Live examples import the canonical library directly. Registry documentation can contain older prop names; the API tables above come from the actual TypeScript definitions. Layout policy uses 16px content padding, superseding older registry notes that mention 22px.</p><details><summary className="typo-title-s">Canonical token source SHA-256</summary><code className="ds-hash">{manifest.sourceHash}</code></details></Section></section>
    </main>
    <footer className="ds-footer"><Link className="ds-link" href="/ui-templates"><ChevronLeft size={16}/> UI template libraries</Link><span className="typo-body-s text-foreground-secondary">VSP · Light and dark</span></footer>
  </div>
}
