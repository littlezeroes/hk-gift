"use client"

import { useEffect, useMemo, useState } from "react"
import { Check, ChevronDown, Copy } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { COLOR_KITS, FAMILIES, GLOBAL_NEGATIVE, MATERIAL_KITS, THEMES, type Asset, type Family, type Kit, type Theme } from "./data"

const GROUPS = [
  { id: "all", label: "Tất cả" },
  { id: "background", label: "Background / Image" },
  { id: "illustration", label: "Illustration" },
  { id: "icon", label: "Icon" },
  { id: "logo", label: "Logo" },
] as const
const STORE = "vinclub-visual-system:v1"
type Saved = { kits: Record<string, string>; pick: Record<string, { material?: string; color?: string }> }

function useCopy() {
  const [done, setDone] = useState("")
  return { done, copy: (key: string, text: string) => { navigator.clipboard?.writeText(text); setDone(key); setTimeout(() => setDone(d => d === key ? "" : d), 1200) } }
}

export default function VisualSystem() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]["id"]>("all")
  const [theme, setTheme] = useState<Theme>("app")
  const [saved, setSaved] = useState<Saved>({ kits: {}, pick: {} })
  const [ready, setReady] = useState(false)
  const [kitsOpen, setKitsOpen] = useState(false)
  const { done, copy } = useCopy()
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const [allOpen, setAllOpen] = useState(false)
  const isOpen = (k: string) => open[k] ?? allOpen
  const toggle = (k: string) => setOpen(o => ({ ...o, [k]: !isOpen(k) }))
  const setAll = (v: boolean) => { setAllOpen(v); setOpen({}) }

  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(STORE) || "null"); if (s) setSaved(s) } catch {} setReady(true) }, [])
  useEffect(() => { if (ready) localStorage.setItem(STORE, JSON.stringify(saved)) }, [saved, ready])

  const kitText = (k: Kit) => saved.kits[k.id] ?? k.text
  const mat = (f: Family) => MATERIAL_KITS.find(k => k.id === (saved.pick[f.id]?.material ?? f.material))
  const col = (f: Family) => COLOR_KITS.find(k => k.id === (saved.pick[f.id]?.color ?? f.color))
  const master = (f: Family) => f.group === "logo" ? "Không gen — dùng logo gốc." :
    [`${f.useCase}: {SUBJECT}.`, mat(f) && kitText(mat(f)!), col(f) && kitText(col(f)!), f.format, GLOBAL_NEGATIVE].filter(Boolean).join("\n")
  const prompt = (f: Family, a: Asset) => a.src === "" || f.group === "logo" ? a.subject : master(f).replace("{SUBJECT}", a.subject)
  const pick = (f: Family, key: "material" | "color", value: string) => setSaved(s => ({ ...s, pick: { ...s.pick, [f.id]: { ...s.pick[f.id], [key]: value } } }))

  const inTheme = FAMILIES.filter(f => (f.theme ?? "app") === theme)
  const shown = inTheme.filter(f => group === "all" || f.group === group)
  const kitsFor = (kits: Kit[]) => kits.filter(k => (k.theme ?? "app") === theme)
  const tabs = GROUPS.filter(g => g.id === "all" || inTheme.some(f => f.group === g.id))
  const stats = useMemo(() => ({ fam: inTheme.length, assets: inTheme.reduce((n, f) => n + f.assets.length, 0), warn: inTheme.filter(f => f.status === "warn").length }), [theme])
  const exportAll = () => inTheme.filter(f => f.group !== "logo").map(f => `## ${f.name}\nMASTER:\n${master(f)}\n\n` + f.assets.filter(a => a.src).map(a => `### ${a.where} (${a.src})\n${prompt(f, a)}`).join("\n\n")).join("\n\n---\n\n")

  return <main className="vs">
    <header className="vs-head">
      <div><h1>VinClub · Visual system</h1><p>{stats.assets} asset đang hiển thị · {stats.fam} nhóm · {stats.warn > 0 ? <b>{stats.warn} nhóm lệch chuẩn</b> : "đồng bộ"} · crawl từ prototype 03/11</p></div>
      <div className="vs-actions">
        <Button variant="secondary" size="32" onClick={() => setKitsOpen(o => !o)}>{kitsOpen ? "Ẩn kit màu & chất liệu" : "Sửa kit màu & chất liệu"}</Button>
        <Button variant="secondary" size="32" onClick={() => setAll(!allOpen)}><ChevronDown size={14} className={allOpen ? "rotate-180" : ""}/>{allOpen ? "Thu gọn tất cả prompt" : "Mở tất cả prompt"}</Button>
        <Button variant="secondary" size="32" onClick={() => copy("all", exportAll())}>{done === "all" ? <Check size={14}/> : <Copy size={14}/>} Copy toàn bộ prompt</Button>
      </div>
    </header>

    <nav className="vs-themes" aria-label="Theme">{THEMES.map(t => <button key={t.id} type="button" aria-pressed={theme === t.id} onClick={() => { setTheme(t.id); setGroup("all") }}><strong>{t.label}</strong><span>{t.note}</span><small>{FAMILIES.filter(f => (f.theme ?? "app") === t.id).reduce((n, f) => n + f.assets.length, 0)} asset</small></button>)}</nav>

    <section className="vs-formula">
      <strong>Công thức prompt chung</strong>
      <code>[Use case]: [SUBJECT] + [MATERIAL KIT] + [COLOR KIT] + [Format] + [Negative]</code>
      <span>Sửa 1 kit → mọi prompt dùng kit đó đổi theo. Mỗi nhóm chọn kit riêng ở dropdown. Lưu trên máy (localStorage).</span>
    </section>

    {kitsOpen && <section className="vs-kits">
      {[["Color kit", kitsFor(COLOR_KITS)], ["Material kit", kitsFor(MATERIAL_KITS)]].map(([title, kits]) => <div key={title as string}><h3>{title as string}</h3>
        {(kits as Kit[]).map(k => <label key={k.id} className="vs-kit"><span>{k.label}{saved.kits[k.id] !== undefined && <button onClick={() => setSaved(s => { const n = { ...s.kits }; delete n[k.id]; return { ...s, kits: n } })}>reset</button>}</span>
          <textarea value={kitText(k)} rows={4} onChange={e => setSaved(s => ({ ...s, kits: { ...s.kits, [k.id]: e.target.value } }))} /></label>)}
      </div>)}
      <div className="vs-neg"><h3>Negative chung</h3><p>{GLOBAL_NEGATIVE}</p></div>
    </section>}

    <nav className="vs-tabs">{tabs.map(g => <Button key={g.id} variant="secondary" size="32" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.label} <small>{g.id === "all" ? inTheme.length : inTheme.filter(f => f.group === g.id).length}</small></Button>)}</nav>

    {shown.map(f => <section key={f.id} className="vs-family" id={f.id}>
      <div className="vs-fam-head">
        <div>
          <h2>{f.name} <em data-status={f.status}>{f.status === "warn" ? "Lệch chuẩn" : "Đồng bộ"}</em></h2>
          <p className="vs-meta">{f.where} · {f.size} · {f.assets.length} asset</p>
          <p className="vs-note">{f.note}</p>
        </div>
        {f.group !== "logo" && <div className="vs-pickers">
          <label>Material<select value={mat(f)?.id} onChange={e => pick(f, "material", e.target.value)}>{kitsFor(MATERIAL_KITS).map(k => <option key={k.id} value={k.id}>{k.label}</option>)}</select></label>
          <label>Color<select value={col(f)?.id} onChange={e => pick(f, "color", e.target.value)}>{kitsFor(COLOR_KITS).map(k => <option key={k.id} value={k.id}>{k.label}</option>)}</select></label>
        </div>}
      </div>
      {f.group !== "logo" && <div className="vs-master" data-open={isOpen(f.id)}>
        <button type="button" className="vs-toggle" aria-expanded={isOpen(f.id)} onClick={() => toggle(f.id)}><ChevronDown size={16}/><span>Master prompt</span><small>{mat(f)?.label} · {col(f)?.label}</small></button>
        <Button variant="secondary" size="32" onClick={() => copy(f.id, master(f))}>{done === f.id ? <Check size={14}/> : <Copy size={14}/>} Copy</Button>
        {isOpen(f.id) && <pre>{master(f)}</pre>}
      </div>}
      <div className={`vs-grid vs-grid-${f.group}`}>
        {f.assets.map(a => <article key={a.id} className="vs-asset">
          <div className="vs-art">{a.src ? <><img src={a.src} alt={a.where} loading="lazy" />{a.alt?.map(s => <img key={s} src={s} alt="" loading="lazy" />)}</> : <span className="vs-shader" />}</div>
          <strong>{a.where}</strong>
          <small title={a.src}>{a.src ? a.src.split("/").slice(-2).join("/") : "code"}</small>
          <p>{a.subject}</p>
          {f.group !== "logo" && a.src && <div className="vs-asset-actions">
            <button type="button" className="vs-toggle vs-toggle-sm" aria-expanded={isOpen(f.id + a.id)} onClick={() => toggle(f.id + a.id)}><ChevronDown size={14}/>Prompt</button>
            <Button variant="secondary" size="32" aria-label="Copy prompt" onClick={() => copy(f.id + a.id, prompt(f, a))}>{done === f.id + a.id ? <Check size={14}/> : <Copy size={14}/>}</Button>
          </div>}
          {f.group !== "logo" && a.src && isOpen(f.id + a.id) && <pre className="vs-asset-prompt">{prompt(f, a)}</pre>}
        </article>)}
      </div>
    </section>)}
  </main>
}
