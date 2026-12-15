"use client"

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Pencil, Moon, Sun, PanelsTopLeft, LayoutGrid } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletStyleEditor, editableColor, validWalletStyle, type WalletStyle } from "./_style-editor"
import { useBrand } from "@core/components/providers/brand-provider"
import { BRAND_DEFINITIONS, parseBrand } from "@core/lib/brands"
import { useWalletPreviewTheme } from "./_preview-theme"
import { WalletSourceBrowser } from "./_source-browser"
import { WALLET_SOURCES } from "./_sources"
import css from "./catalog.module.css"

// Reference screens: 40026531:7910 (entry), 40026556:66628 (QR).
export default function CoreWalletPage() {
  const [theme, setTheme] = useWalletPreviewTheme()
  const [brand, setBrand] = useBrand()
  const router = useRouter()
  const pathname = usePathname()
  const search = useSearchParams()
  const selected = BRAND_DEFINITIONS.find(item => item.id === brand) ?? BRAND_DEFINITIONS[0]
  const selectBrand = (value: string) => {
    const next = parseBrand(value)
    if (!next) return
    setBrand(next)
    const params = new URLSearchParams(search.toString())
    params.set("brand", next)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }
  const selectTheme = (value: string) => {
    setTheme(value)
    const params = new URLSearchParams(search.toString())
    params.set("theme", value)
    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }
  const preview = React.useRef<HTMLDivElement>(null)
  const [overrides, setOverrides] = React.useState<Record<string, WalletStyle>>({})
  const [editor, setEditor] = React.useState<{ brand: string; value: WalletStyle } | null>(null)
  const styleKey = `${brand}:${theme}`
  const custom = overrides[styleKey]
  const openEditor = () => {
    const frame = preview.current?.querySelector<HTMLIFrameElement>("iframe[data-source-preview]")
    const screen = preview.current?.querySelector<HTMLElement>("[data-wallet-screen], [data-core-phone]")
      ?? frame?.contentDocument?.querySelector<HTMLElement>("[data-wallet-screen], [data-core-phone], main")
      ?? preview.current
    if (!screen) return
    const button = screen.querySelector<HTMLElement>('[data-slot="button"][data-variant="primary"]')
    const style = screen.ownerDocument.defaultView!.getComputedStyle(screen)
    setEditor({ brand: styleKey, value: custom ?? {
      primary: editableColor(style.getPropertyValue("--brand")),
      secondary: editableColor(style.getPropertyValue("--wallet-header-color") || style.getPropertyValue("--brand")),
      opacity: Number.isFinite(parseFloat(style.getPropertyValue("--wallet-header-opacity"))) ? String(parseFloat(style.getPropertyValue("--wallet-header-opacity"))) : "100",
      radius: String(parseFloat(button ? screen.ownerDocument.defaultView!.getComputedStyle(button).borderTopLeftRadius : style.getPropertyValue("--btn-radius")) || 0),
    } })
  }
  const changeStyle = (value: WalletStyle) => {
    setEditor({ brand: styleKey, value })
    if (validWalletStyle(value)) setOverrides(previous => ({ ...previous, [styleKey]: value }))
  }
  const resetStyle = () => {
    setOverrides(previous => { const next = { ...previous }; delete next[styleKey]; return next })
    setEditor(null)
  }
  const customTokens = custom ? {
    "--wallet-editor-primary": custom.primary,
    "--wallet-editor-secondary": custom.secondary,
    "--wallet-editor-opacity": `${custom.opacity}%`,
    "--wallet-editor-radius": `${custom.radius}px`,
  } as React.CSSProperties : undefined
  const [homeServices, setHomeServices] = React.useState("2")
  const [homeActions, setHomeActions] = React.useState("4")
  const [homeReminders, setHomeReminders] = React.useState("2")
  const [homeDemo, setHomeDemo] = React.useState({ bal: "5m", earn: "off", loan: "off", otp: "off" })
  const controls = <div className={css.brandToolbar}>
    <div className={css.brandRow}>
      <span className={css.controlLabel}>Thương hiệu</span>
      <div className={css.brandChoices} role="group" aria-label="Thương hiệu">
        {BRAND_DEFINITIONS.map(item => <Button key={item.id} variant="secondary" size="32" aria-pressed={brand === item.id}
          onClick={() => selectBrand(item.id)} className={css.brandChoice}>{item.label}</Button>)}
      </div>
    </div>
    <div className={css.toolsRow}>
      <div className={css.themeChoices} role="group" aria-label="Giao diện">
        {(["light", "dark"] as const).map(mode => <Button key={mode} variant="secondary" size="32" aria-pressed={theme === mode}
          leftIcon={mode === "light" ? <Sun size={14} /> : <Moon size={14} />}
          onClick={() => selectTheme(mode)} className={css.themeChoice}>{mode === "light" ? "Sáng" : "Tối"}</Button>)}
      </div>
      <Button variant="secondary" size="32" leftIcon={<Pencil size={14} />} onClick={openEditor} className={css.styleButton}>Sửa style</Button>
      <span className={css.presetNote}>{selected.status === "dls" ? "Theme DLS" : "Preset đề xuất"}{theme === "dark" && brand === "gsm" ? " · Dark mode đề xuất" : ""}</span>
      {(search.get("category") === "home" || !search.get("category")) && <details className={css.homeOptions}><summary>Tùy chọn Home</summary>
        <div role="group" aria-label="Tùy chọn Home VinPay" className={css.homePanel}>
          <TextField label="Số dịch vụ Home" type="number" min={1} max={12} value={homeServices}
            onChange={event => setHomeServices(String(Math.min(12, Math.max(1, Number(event.target.value) || 1))))} />
          <div><p className="typo-body-s mb-[var(--vp-space-stack-sm)]">Thao tác Nạp / Rút</p><div className="flex gap-[var(--vp-space-inline-xs)]">{[1,2,3,4,5].map(n => <Button key={n} variant="secondary" size="32" aria-pressed={homeActions === String(n)} onClick={() => setHomeActions(String(n))}>{n}</Button>)}</div></div>
          <div><p className="typo-body-s mb-[var(--vp-space-stack-sm)]">Nhắc nhở Home</p><div className="flex gap-[var(--vp-space-inline-xs)]">{[1,2].map(n => <Button key={n} variant="secondary" size="32" aria-pressed={homeReminders === String(n)} onClick={() => setHomeReminders(String(n))}>{n}</Button>)}</div></div>
        </div>
      </details>}
    </div>
  </div>
  return (
    <main className={css.shell}>
      <header className={css.appHeader} aria-label="Header chính">
        <a className={css.identity} href={`/core-wallet?${search}`}><span className={css.appIcon}><PanelsTopLeft size={20} /></span><span>Core Wallet<span className={css.identityCaption}>Design workspace</span></span></a>
        <nav className={css.headerMenu} aria-label="Menu chính"><a href={`/core-wallet?${search}`} aria-current="page"><LayoutGrid size={16} />Thư viện màn hình</a></nav>
        <div className={css.headerMeta}><span className={css.libraryCount}>{WALLET_SOURCES.length} màn hình</span><span className={css.currentBrand}>{selected.label}</span></div>
      </header>
      <div ref={preview} data-wallet-customized={!!custom} style={customTokens} className={css.previewRoot}>
        <WalletSourceBrowser brand={brand} theme={theme} tokens={customTokens} controls={controls}
          home={{ services: homeServices, actions: homeActions, reminders: homeReminders, ...homeDemo }}
          onHomeChange={next => { setHomeServices(next.services); setHomeActions(next.actions); setHomeReminders(next.reminders); setHomeDemo({ bal: next.bal, earn: next.earn, loan: next.loan, otp: next.otp }) }} />
      </div>
      {editor?.brand === styleKey && <aside className={css.editorPanel} aria-label="Bảng chỉnh style"><WalletStyleEditor label={selected.label} value={editor.value}
        onChange={changeStyle} onReset={resetStyle} onClose={() => setEditor(null)} /></aside>}
    </main>
  )
}
