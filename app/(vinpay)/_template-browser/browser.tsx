"use client"

import Link from "next/link"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, ExternalLink, Layers, Search, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import type { AppKey, TemplateBrowserProps, UITemplate } from "./types"
import DesignSystemPanel from "./design-system-panel"
import ReferenceOverlay from "./reference-overlay"
import { TemplateThemeControl } from "../ui-templates/_tokens/theme"
import "./browser.css"

const apps: { id: AppKey; name: string; href: string; mark: string }[] = [
  { id: "revolut", name: "Revolut", href: "/ui-templates/revolut", mark: "R" },
  { id: "cashapp", name: "Cash App", href: "/ui-templates/cashapp", mark: "$" },
  { id: "family", name: "Family", href: "/ui-templates/family", mark: "F" },
  { id: "phantom", name: "Phantom", href: "/ui-templates/phantom", mark: "P" },
]

function ScreenPreview({ template, full = false }: { template: UITemplate; full?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(full ? 393 : 236)
  const [visible, setVisible] = useState(full)
  useEffect(() => {
    const el = host.current
    if (!el) return
    const resize = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    resize.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { rootMargin: "250px" })
    observer.observe(el)
    return () => { resize.disconnect(); observer.disconnect() }
  }, [])
  const Screen = template.component
  return <div ref={host} className="tb-preview" aria-label={template.name}>
    <div className="tb-canvas" inert={!full} style={{ transform: `scale(${width / 393})` }}>
      {visible && <Screen />}
    </div>
  </div>
}

export default function TemplateBrowser(props: TemplateBrowserProps) {
  return <Suspense fallback={<div className="tb-loading">Đang tải template…</div>}><BrowserContent {...props} /></Suspense>
}

function BrowserContent({ app, appName, templates, snapshot }: TemplateBrowserProps) {
  const params = useSearchParams()
  const requested = params.get("template") ?? params.get("only")
  const [flow, setFlow] = useState(params.get("flow") ?? "")
  const [category, setCategory] = useState("")
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<UITemplate | null>(()=>templates.find(template=>template.id===params.get("review"))??null)
  const [compare, setCompare] = useState(false)
  const [overlay, setOverlay] = useState(params.get("overlay") === "1")
  const [overlayOpacity, setOverlayOpacity] = useState(50)
  const [overlayVisible, setOverlayVisible] = useState(true)
  const [designSystemOpen, setDesignSystemOpen] = useState(params.get("panel") === "design-system")
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => { container.current?.setAttribute("data-ready", "true") }, [])
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const flowMap = new Map<string, { name: string; count: number }>()
  for (const template of templates) for (const f of template.flows) {
    const previous = flowMap.get(f.id)
    flowMap.set(f.id, { name: f.name, count: (previous?.count ?? 0) + 1 })
  }
  const flows = [...flowMap.entries()].sort((a, b) => a[1].name.localeCompare(b[1].name))
  const categories = [...new Set(templates.map(t => t.category))]
  const filtered = templates.filter(t => (!flow || t.flows.some(f => f.id === flow)) && (!category || t.category === category) &&
    `${t.name} ${t.category} ${t.description ?? ""} ${t.flows.map(f => f.name).join(" ")}`.toLocaleLowerCase().includes(query.toLocaleLowerCase().trim()))
    .sort((a, b) => flow ? (a.flows.find(f => f.id === flow)?.position ?? 0) - (b.flows.find(f => f.id === flow)?.position ?? 0) : 0)
  const chosenFlow = flowMap.get(flow)

  useEffect(() => {
    const syncFlow = () => setFlow(new URLSearchParams(window.location.search).get("flow") ?? "")
    window.addEventListener("popstate", syncFlow)
    return () => window.removeEventListener("popstate", syncFlow)
  }, [])

  function chooseFlow(id: string) {
    setFlow(id)
    setCategory("")
    const url = new URL(window.location.href)
    if (id) url.searchParams.set("flow", id); else url.searchParams.delete("flow")
    window.history.replaceState(null, "", url)
  }
  function setDesignSystem(open: boolean) {
    setDesignSystemOpen(open)
    const url = new URL(window.location.href)
    if (open) url.searchParams.set("panel", "design-system"); else url.searchParams.delete("panel")
    window.history.replaceState(null, "", url)
  }
  function close() { setSelected(null); setCompare(false); setOverlay(false) }
  function open(template: UITemplate) {
    trigger.current = document.activeElement as HTMLElement
    setSelected(template)
    setCompare(false)
    setOverlay(false)
    setOverlayVisible(true)
  }
  useEffect(() => {
    if (selected) {
      if (!dialog.current?.open) dialog.current?.showModal()
    } else if (dialog.current?.open) {
      dialog.current.close()
      trigger.current?.focus()
    }
  }, [selected])
  useEffect(() => {
    if (!selected) return
    const key = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
      const index = filtered.findIndex(t => t.id === selected.id)
      if (event.key === "ArrowRight" && index < filtered.length - 1) { event.preventDefault(); setSelected(filtered[index + 1]) }
      if (event.key === "ArrowLeft" && index > 0) { event.preventDefault(); setSelected(filtered[index - 1]) }
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  }, [selected, filtered])

  useEffect(() => {
    const back = () => {
      if (selected) { close(); return }
      if (requested) {
        const url = new URL(window.location.href)
        url.searchParams.delete("template"); url.searchParams.delete("only")
        window.location.assign(url.href)
      }
    }
    window.addEventListener("ui-template-back", back)
    return () => window.removeEventListener("ui-template-back", back)
  }, [selected, requested])

  if (requested) {
    const template = templates.find(t => t.id === requested || t.sourceId === requested)
    if (!template) return <div className="tb-loading">Không tìm thấy template. <Link href={`/ui-templates/${app}`}>Về thư viện</Link></div>
    const Screen = template.component
    return <div ref={container} className={`tb-only tb-app-${app}`}><Screen /></div>
  }

  const selectedIndex = selected ? filtered.findIndex(t => t.id === selected.id) : -1
  return <div ref={container} className={`tb-library tb-app-${app}`}>
    <aside className="tb-sidebar">
      <Link className="tb-wordmark" href="/ui-templates"><Layers size={21} /><strong>UI templates</strong></Link>
      <nav aria-label="Ứng dụng" className="tb-apps">{apps.map(a => <Link key={a.id} href={a.href} aria-current={a.id === app ? "page" : undefined}>
        <span className={`tb-app-mark tb-mark-${a.id}`}>{a.mark}</span>{a.name}<ChevronRight size={14} />
      </Link>)}</nav>
      <div className="tb-sidebar-label">Thư viện {appName}</div>
      <Button variant="secondary" size="32" className="tb-all" aria-pressed={!flow && !category} onClick={() => { chooseFlow(""); setQuery("") }}>
        Tất cả template <span>{templates.length}</span>
      </Button>
      <div className="tb-sidebar-label">Lọc theo flow <span>{flows.length}</span></div>
      <nav aria-label="Flow" className="tb-flows">{flows.map(([id, f]) => <button key={id} className="tb-flow" aria-pressed={id === flow} onClick={() => chooseFlow(id)}>
        <span>{f.name}</span><small>{f.count}</small>
      </button>)}</nav>
    </aside>
    <main className="tb-main">
      <header className="tb-header">
        <div><p className="tb-eyebrow">iOS · template dựng bằng code</p><h1>{appName}</h1><p className="tb-intro">Mỗi bố cục một màn đại diện. Khám phá template qua các flow.</p></div>
        <a className="tb-snapshot" href={snapshot.sourceUrl} target="_blank" rel="noreferrer"><span>Nguồn Mobbin</span><strong>{snapshot.date || "Chưa xác minh ngày"}</strong><ExternalLink size={13} /></a>
      </header>
      {!snapshot.verified && <p className="tb-source-note">{snapshot.note ?? "Đã đối chiếu phiên bản của các màn nguồn; chưa xác nhận đây là phiên bản mới nhất trong toàn bộ Mobbin."}</p>}
      <div className="tb-toolbar">
        <label className="tb-search"><Search size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm template hoặc flow…" aria-label="Tìm template hoặc flow" />{query && <button aria-label="Xoá tìm kiếm" onClick={() => setQuery("")}><X size={14} /></button>}</label>
        <select className="tb-flow-select" aria-label="Chọn flow" value={flow} onChange={e => chooseFlow(e.target.value)}><option value="">Tất cả flow</option>{flows.map(([id, f]) => <option key={id} value={id}>{f.name} ({f.count})</option>)}</select>
        <select className="tb-category" aria-label="Loại bố cục" value={category} onChange={e => setCategory(e.target.value)}><option value="">Mọi bố cục</option>{categories.map(c => <option key={c}>{c}</option>)}</select>
        <TemplateThemeControl />
        <Button variant="secondary" size="32" className="tb-ds-open" onClick={() => setDesignSystem(true)} leftIcon={<Layers size={15} />}>Design system</Button>
        <span className="tb-result-count">{filtered.length} template</span>
      </div>
      {chosenFlow && <div className="tb-active-flow"><span>Flow: <strong>{chosenFlow.name}</strong></span><Button variant="secondary" size="32" onClick={() => chooseFlow("")} leftIcon={<X size={13} />}>Bỏ lọc</Button></div>}
      <section className="tb-grid" aria-label="Template UI">
        {filtered.map((template, index) => <article className="tb-card" data-template-id={template.id} key={template.id}>
          <div className="tb-card-top"><span>{String(index + 1).padStart(2, "0")}</span><span>{template.category}</span></div>
          <div className="tb-screen-wrap"><ScreenPreview template={template} /><button className="tb-open-screen" onClick={() => open(template)} aria-label={`Xem template ${template.name}`} /></div>
          <button className="tb-card-name" onClick={() => open(template)}>{template.name}<ChevronRight size={15} /></button>
          {template.description && <p className="tb-description">{template.description}</p>}
          <div className="tb-card-flows">{template.flows.slice(0, 2).map(f => <button key={f.id} onClick={() => chooseFlow(f.id)}>{f.name}</button>)}{template.flows.length > 2 && <span>+{template.flows.length - 2} flow</span>}</div>
        </article>)}
      </section>
      {!filtered.length && <div className="tb-empty"><Search size={28} /><h2>Không tìm thấy template</h2><p>Thử từ khoá khác hoặc xoá bộ lọc.</p><Button variant="secondary" onClick={() => { chooseFlow(""); setCategory(""); setQuery("") }}>Xoá bộ lọc</Button></div>}
    </main>
    <DesignSystemPanel app={app} templates={templates} sampleId={selected?.id || filtered[0]?.id} open={designSystemOpen} onClose={() => setDesignSystem(false)} />
    <dialog ref={dialog} className="tb-dialog" onKeyDown={event=>{if(overlay&&event.key.toLowerCase()==="b"&&!event.metaKey&&!event.ctrlKey&&!event.altKey&&!(event.target instanceof HTMLElement&&event.target.closest("input,textarea,select,[contenteditable=true]"))){event.preventDefault();setOverlayVisible(value=>!value)}}} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} aria-labelledby="tb-dialog-title">
      {selected && <div className="tb-dialog-body">
        <header className="tb-dialog-head"><div><p className="tb-eyebrow">{appName} · {selected.category}</p><h2 id="tb-dialog-title">{selected.name}</h2></div><Button variant="secondary" size="32" onClick={close} aria-label="Đóng" leftIcon={<X size={17} />} /></header>
        <div className="tb-dialog-controls"><Button variant="secondary" size="32" onClick={() => setDesignSystem(true)} leftIcon={<Layers size={14} />}>Design system</Button><Button variant="secondary" size="32" onClick={() => {setCompare(!compare);setOverlay(false)}}>{compare ? "Ẩn ảnh gốc" : "Đối chiếu ảnh gốc"}</Button><Button variant="secondary" size="32" aria-pressed={overlay} onClick={()=>{setOverlay(!overlay);setCompare(false);setOverlayVisible(true)}} leftIcon={<Layers size={14}/>}>Overlay ảnh gốc</Button><a href={`https://mobbin.com/screens/${selected.sourceId}`} target="_blank" rel="noreferrer">Mở nguồn trên Mobbin <ExternalLink size={13} /></a><span>{selectedIndex + 1} / {filtered.length}</span></div>
        {overlay&&<div className="tb-overlay-controls" role="region" aria-label="Điều khiển overlay"><label htmlFor="tb-overlay-opacity">Độ trong suốt ảnh gốc <output htmlFor="tb-overlay-opacity">{overlayOpacity}%</output></label><input id="tb-overlay-opacity" type="range" min="0" max="100" step="5" value={overlayOpacity} onChange={event=>setOverlayOpacity(Number(event.target.value))}/><Button variant="secondary" size="32" aria-pressed={overlayVisible} onClick={()=>setOverlayVisible(!overlayVisible)}>{overlayVisible?"Ẩn lớp ảnh":"Hiện lớp ảnh"} · B</Button><p>Cùng khung 393 × 852 · cắt footer Mobbin, không tự căn dịch ảnh. 0% = React, 100% = ảnh nguồn. Dùng Product theme để đối chiếu; ảnh nguồn không đổi theo theme.</p></div>}
        <div className="tb-dialog-previews"><figure><div className="tb-full-preview"><ScreenPreview key={selected.id} template={selected} full />{overlay&&<ReferenceOverlay app={app} sourceId={selected.sourceId} name={selected.name} opacity={overlayOpacity} visible={overlayVisible}/>}</div><figcaption>{overlay?"React + lớp đối chiếu ảnh gốc":"UI dựng bằng React"}</figcaption></figure>{compare && <figure><div className="tb-source-preview"><Image src={`/${app}-ref/${selected.sourceId}.webp`} alt={`Ảnh nguồn Mobbin của ${selected.name}`} width={393} height={892} unoptimized /></div><figcaption>Ảnh gốc · Mobbin</figcaption></figure>}</div>
        <footer className="tb-dialog-footer"><Button variant="secondary" size="32" disabled={selectedIndex <= 0} onClick={() => setSelected(filtered[selectedIndex - 1])} leftIcon={<ChevronLeft size={16} />}>Trước</Button><div>{selected.flows.map(f => <button key={f.id} onClick={() => { chooseFlow(f.id); close() }}>{f.name}</button>)}</div><Button variant="secondary" size="32" disabled={selectedIndex >= filtered.length - 1} onClick={() => setSelected(filtered[selectedIndex + 1])}>Sau <ChevronRight size={16} /></Button></footer>
      </div>}
    </dialog>
  </div>
}
