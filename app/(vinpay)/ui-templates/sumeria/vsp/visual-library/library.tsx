"use client"

import { VINCLUB_APP_ORIGIN } from "@vinpay/lib/app-origins";
import { useEffect, useRef, useState } from "react"
import { Alignment, Fit, Layout, RuntimeLoader, useRive } from "@rive-app/react-canvas"
import { ChevronLeft, ChevronRight, Moon, PanelLeftClose, PanelLeftOpen, Pause, Play, RotateCcw, Sun, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import data from "./picker-data.json"
import sourceData from "./source-assets.json"
import { SHARED_PROMO_ILLUSTRATIONS } from "@vinpay/lib/brand-visual-config"

type Scope = "vinclub" | "vsmart" | "activation"
type VisualType = "brand" | "reminder" | "illustration" | "icon-service" | "icon-offer" | "icon-other" | "benefit" | "source-image" | "background" | "member-card"
type Item = { id: string; scope: string; type: string; title: string; src: string; rive?: string; brand?: string; proposed?: boolean; folder?: string; size?: string; usedIn?: string[]; live?: boolean }
const sharedFinance: Record<string, { title: string; src: string }> = {
  "soft-saving": { title: "Sinh lời · Kính champagne", src: SHARED_PROMO_ILLUSTRATIONS.saving },
  "vsmart-showroom": { title: "Sinh lời · Kính champagne", src: SHARED_PROMO_ILLUSTRATIONS.saving },
  "soft-loan": { title: "Vay linh hoạt · Kính champagne", src: SHARED_PROMO_ILLUSTRATIONS.loan },
  "vsmart-cafe": { title: "Vay linh hoạt · Kính champagne", src: SHARED_PROMO_ILLUSTRATIONS.loan },
}
const sourceItems: Item[] = sourceData.items.map(item => ({ ...item, scope: "source" }))
const items: Item[] = [...data.items.map(item => sharedFinance[item.id] ? { ...item, ...sharedFinance[item.id], rive: undefined } : item), ...sourceItems]
const SOURCE_TYPES = ["icon-service", "icon-offer", "icon-other", "benefit", "source-image", "background", "member-card"]
const types = [{ id: "brand", label: "Icon brand" }, { id: "reminder", label: "Icon reminder" }, { id: "illustration", label: "Illustration" }, { id: "icon-service", label: "Icon service" }, { id: "icon-offer", label: "Icon ưu đãi" }, { id: "icon-other", label: "Icon khác · theo bộ" }, { id: "benefit", label: "Quyền lợi" }, { id: "source-image", label: "Hình ảnh · VinClub Home" }, { id: "background", label: "Background" }, { id: "member-card", label: "Card thành viên" }] as const
RuntimeLoader.setWasmUrl("/vsp-visual-library/activation/rive.wasm")

function AnimatedArt({ item, paused, onFailure }: { item: Item; paused: boolean; onFailure: () => void }) {
  const [ready, setReady] = useState(false)
  const { rive, RiveComponent } = useRive({ src: item.rive!, artboard: "Hero", stateMachines: "Graphic", autoplay: !paused, layout: new Layout({ fit: Fit.Contain, alignment: Alignment.Center }), onLoad: () => setReady(true), onLoadError: onFailure }, { shouldResizeCanvasToContainer: true })
  useEffect(() => { if (paused) rive?.pause(); else rive?.play("Graphic") }, [rive, paused])
  return <><img src={item.src} alt={item.title} hidden={ready} /><div className="vl-native" data-ready={ready} data-source={item.rive} aria-hidden><RiveComponent /></div></>
}

export default function Library() {
  const [menuOpen, setMenuOpen] = useState(true)
  const [scope, setScope] = useState<Scope>("vsmart")
  const [type, setType] = useState<VisualType>("brand")
  const [brand, setBrand] = useState("original")
  const [dark, setDark] = useState(true)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [motion, setMotion] = useState(true)
  const [paused, setPaused] = useState(false)
  const [replay, setReplay] = useState(0)
  const [reduced, setReduced] = useState(true)
  const [hidden, setHidden] = useState(false)
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [folder, setFolder] = useState("all")
  const dialog = useRef<HTMLDialogElement>(null)
  const availableBrands = [...data.brands, { id: "vinclub-native", label: "VinClub · bộ riêng" }]
  const actualBrand = availableBrands.some(b => b.id === brand) ? brand : availableBrands[0]?.id
  const effectiveScope = type === "illustration" ? scope : type === "brand" && actualBrand === "vinclub-native" ? "vinclub" : "vsmart"
  const illustrationScope = scope
  const isSource = SOURCE_TYPES.includes(type)
  const folders = isSource ? [...new Set(items.filter(i => i.type === type).map(i => i.folder!))].sort() : []
  const filtered = isSource ? items.filter(i => i.type === type && (folder === "all" || i.folder === folder)) : items.filter(i => i.type === type && (type === "illustration" ? i.scope === illustrationScope : type === "reminder" ? true : actualBrand === "vinclub-native" ? i.scope === "vinclub" : i.scope === "vsmart" && i.brand === actualBrand))
  const active = filtered.find(i => i.id === activeId)
  const activeIndex = filtered.findIndex(i => i.id === activeId)
  const scopeLabel = isSource ? `${types.find(t => t.id === type)?.label}${folder !== "all" ? ` · ${folder}` : ""}` : data.scopes.find(s => s.id === effectiveScope)?.label
  const animate = !!active?.rive && motion && !reduced && !failed

  useEffect(() => {
    const q = new URLSearchParams(location.search)
    if (data.scopes.some(s => s.id === q.get("scope"))) setScope(q.get("scope") as Scope)
    if (types.some(t => t.id === q.get("type"))) setType(q.get("type") as VisualType)
    if (availableBrands.some(b => b.id === q.get("brand"))) setBrand(q.get("brand")!)
    if (q.get("folder")) setFolder(q.get("folder")!)
    if (q.get("item")) setActiveId(q.get("item"))
    const saved = localStorage.getItem("vsp-visual-library-theme")
    if (q.has("theme")) setDark(q.get("theme") !== "light")
    else if (saved) setDark(saved === "dark")
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const preference = () => setReduced(media.matches), visibility = () => setHidden(document.hidden)
    preference(); visibility(); media.addEventListener("change", preference); document.addEventListener("visibilitychange", visibility)
    setLoaded(true)
    return () => { media.removeEventListener("change", preference); document.removeEventListener("visibilitychange", visibility) }
  }, [])
  useEffect(() => {
    if (!loaded) return
    localStorage.setItem("vsp-visual-library-theme", dark ? "dark" : "light")
    const q = new URLSearchParams({ scope, type, theme: dark ? "dark" : "light" })
    if (type === "brand" && actualBrand) q.set("brand", actualBrand)
    if (SOURCE_TYPES.includes(type) && folder !== "all") q.set("folder", folder)
    if (activeId) q.set("item", activeId)
    history.replaceState(null, "", `${location.pathname}?${q}`)
  }, [loaded, scope, type, actualBrand, dark, activeId, folder])
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (active && !element.open) element.showModal()
    else if (!active && element.open) element.close()
    if (!active) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => { document.body.style.overflow = previous }
  }, [!!active])
  useEffect(() => { setFailed(false); setPaused(false); setReplay(0) }, [activeId])

  function chooseScope(next: Scope) {
    setScope(next); setActiveId(null)
    if (!items.some(i => i.scope === next && i.type === type)) setType(next === "activation" ? "illustration" : "brand")
  }
  function next(offset: number) { setActiveId(filtered[(activeIndex + offset + filtered.length) % filtered.length]?.id || null) }
  const sourceUrl = isSource ? "/ui-templates/sumeria/vsp" : effectiveScope === "vinclub" ? `${VINCLUB_APP_ORIGIN}/brand-splash/vinclub` : effectiveScope === "activation" ? "/ui-templates/sumeria/vsp?mode=dark#wallet-activation" : "/ui-templates/sumeria/vsp?mode=dark"

  return <main className={`visual-library ${dark ? "dark" : ""}`} data-loaded={loaded} data-menu-open={menuOpen}>
    <header className="vl-header px-[var(--vp-space-screen-inset)]"><div className="vl-header-title"><Button variant="secondary" size="32" aria-label={menuOpen ? "Ẩn menu" : "Hiện menu"} aria-expanded={menuOpen} aria-controls="vl-menu" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <PanelLeftClose size={18}/> : <PanelLeftOpen size={18}/>}</Button><h1>Visual library</h1></div><Button variant="secondary" size="32" onClick={() => setDark(!dark)} aria-label={dark ? "Chuyển cả trang sang sáng" : "Chuyển cả trang sang tối"}>{dark ? <Sun size={16} /> : <Moon size={16} />}{dark ? "Light" : "Dark"}</Button></header>
    <div className="vl-content px-[var(--vp-space-screen-inset)]">
      <aside className="vl-menu" id="vl-menu" hidden={!menuOpen}><nav className="vl-types" aria-label="Loại visual">{types.map(t => <Button key={t.id} variant="secondary" size="40" aria-pressed={type === t.id} onClick={() => { setType(t.id); setActiveId(null); setFolder("all") }}>{t.label}</Button>)}</nav>
      <div className="vl-filters">{type === "illustration" && <div role="group" aria-label="Phạm vi">{data.scopes.map(s => <Button key={s.id} variant="secondary" size="32" aria-pressed={scope === s.id} onClick={() => chooseScope(s.id as Scope)}>{s.label}</Button>)}</div>}{isSource && <label>Thư mục <select aria-label="Thư mục" value={folder} onChange={e => { setFolder(e.target.value); setActiveId(null) }}><option value="all">Tất cả · {items.filter(i => i.type === type).length}</option>{folders.map(f => <option key={f} value={f}>{f} · {items.filter(i => i.type === type && i.folder === f).length}</option>)}</select></label>}{type === "brand" && availableBrands.length > 1 && <label>Bộ icon <select aria-label="Brand nhúng" value={actualBrand} onChange={e => { setBrand(e.target.value); setActiveId(null) }}>{availableBrands.map(b => <option key={b.id} value={b.id}>{b.label}</option>)}</select></label>}</div>
      {type === "illustration" && <p className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]"><a className="underline underline-offset-4" href="/ui-templates/sumeria/vsp/visual-library/styles">Style đã chọn: C · Glass khói · xanh brand →</a></p>}
      </aside><div className="vl-results"><div className="vl-section-title pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]"><h2>{scopeLabel}{type === "brand" && actualBrand && actualBrand !== "original" && effectiveScope === "vsmart" ? ` · ${data.brands.find(b => b.id === actualBrand)?.label}` : ""}</h2><span>{filtered.length} mẫu · click để xem toàn màn hình</span></div>
      <section className={`vl-grid ${type === "illustration" ? "vl-grid-illus" : ""} ${type === "source-image" || type === "benefit" || type === "background" || type === "member-card" ? "vl-grid-source" : ""}`} aria-label="Các visual">{filtered.map(item => <Button key={item.id} variant="secondary" className="vl-tile" aria-label={`Xem ${item.title}`} onClick={() => setActiveId(item.id)}><span className="vl-tile-art"><img src={item.src} srcSet={item.src.includes("@1x.png") ? `${item.src.replace("@1x", "@2x")} 2x, ${item.src.replace("@1x", "@3x")} 3x` : undefined} alt="" loading="lazy" /></span><span className="vl-tile-label"><span>{item.title}{item.folder && <small className="vl-tile-folder">{item.folder}</small>}</span>{item.rive && <small>Rive</small>}{item.live && <small>Đang hiển thị</small>}</span></Button>)}</section>
      {!filtered.length && <p className="vl-empty">Chưa có {type === "reminder" ? "icon reminder" : types.find(t => t.id === type)?.label.toLowerCase()} trong phạm vi {scopeLabel}.</p>}</div>
    </div>
    <footer className="vl-page-footer px-[var(--vp-space-screen-inset)]"><a href={sourceUrl} target="_blank" rel="noreferrer">Mở trang nguồn ↗</a><div className="vl-home-indicator" aria-hidden /></footer>
    <dialog ref={dialog} className={`vl-viewer ${dark ? "dark" : ""}`} aria-label={active?.title || "Xem visual"} onCancel={() => setActiveId(null)} onClose={() => setActiveId(null)} onKeyDown={e => { if (e.key === "ArrowLeft") next(-1); if (e.key === "ArrowRight") next(1) }}>
      {active && <>
        <header className="vl-viewer-header px-[var(--vp-space-screen-inset)]"><Button variant="secondary" size="32" aria-label="Đóng preview" onClick={() => setActiveId(null)}><X size={20} /></Button><div><strong>{active.title}</strong><span>{active.folder ? `${active.src} · ${active.size}` : scopeLabel} · {activeIndex + 1}/{filtered.length}</span>{active.usedIn?.length ? <span>Dùng ở: {active.usedIn.join(" · ")}</span> : null}</div><Button variant="secondary" size="32" aria-label={dark ? "Chuyển cả trang sang sáng" : "Chuyển cả trang sang tối"} onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</Button></header>
        <div className="vl-full-art">{animate ? <AnimatedArt key={active.id + active.rive + replay} item={active} paused={paused || hidden} onFailure={() => setFailed(true)} /> : <img src={active.src} srcSet={active.src.includes("@1x.png") ? `${active.src.replace("@1x", "@3x")} 2x` : undefined} alt={active.title} />}</div>
        <div className="vl-viewer-controls px-[var(--vp-space-screen-inset)]"><Button variant="secondary" size="32" aria-label="Mẫu trước" onClick={() => next(-1)}><ChevronLeft size={20} /></Button><div>{active.rive && <><Button variant="secondary" size="32" aria-pressed={motion} onClick={() => setMotion(!motion)}>{motion ? "Rive" : "Tĩnh"}</Button>{animate && <><Button variant="secondary" size="32" aria-label={paused ? "Phát animation" : "Tạm dừng animation"} onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}</Button><Button variant="secondary" size="32" aria-label="Phát lại animation" onClick={() => { setReplay(n => n + 1); setPaused(false) }}><RotateCcw size={16} /></Button></>}</>}<a href={active.src} download>Tải ảnh ↓</a>{active.rive && <a href={active.rive} download>Tải Rive ↓</a>}</div><Button variant="secondary" size="32" aria-label="Mẫu tiếp theo" onClick={() => next(1)}><ChevronRight size={20} /></Button></div>
        <div className="vl-viewer-home" aria-hidden><div className="vl-home-indicator" /></div>
        {reduced && active.rive && <p className="vl-motion-note">Giảm chuyển động · đang hiển thị ảnh tĩnh.</p>}
        {failed && <p className="vl-motion-note" role="status">Không tải được animation · đang hiển thị ảnh tĩnh.</p>}
      </>}
    </dialog>
  </main>
}
