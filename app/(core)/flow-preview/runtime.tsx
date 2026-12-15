"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { SmoothCornersProvider } from "@core/components/providers/smooth-corners-provider"
import { PreviewRouteContext } from "@registry/lib/preview-navigation"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"
import { SearchParamsContext, PathnameContext, PathParamsContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime"
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime"
import earnStyle from "../(vsp)/sinhloi/layout.module.css"
import { setBrand } from "@core/components/providers/brand-provider"

const WIDTH = 393, HEIGHT = 852
function screenUrl(raw: string, id: string) {
  const url = new URL(raw, location.origin)
  if (url.pathname === "/vas/saved" && !/^(phone|empty-phone)/.test(url.searchParams.get("state")??"")) {
    url.pathname="/vas/home"; if(!url.searchParams.has("state") || url.searchParams.get("state")==="bill-tab")url.searchParams.set("state","saved")
  }
  if (id === "T-bills") { url.pathname="/vas/home"; url.searchParams.set("embedded","1"); url.searchParams.set("hostCanvas","sumeria") }
  if (id === "U-vpoint") url.searchParams.set("reviewUtil", '.lw-card[data-kind="vpoint"]')
  if (url.pathname === "/vinclub-home/visual-10") {
    url.pathname = "/ui-templates/sumeria/vsp"
    if (!url.searchParams.has("walletDesign")) url.searchParams.set("walletDesign","noir")
    for (const [key,value] of Object.entries({host:"vinclub",header:"glass",walletLook:"whiteglass",homeUI:"v15",reminders:"0",embedded:"1",hostBack:"1",hostTab:"1",mode:"light",previewHostBar:"1"})) url.searchParams.set(key,value)
    const extra = new URLSearchParams(url.searchParams.get("reviewUtilQuery") ?? "")
    for (const [key,value] of extra) url.searchParams.set(key,value)
  }
  if (url.pathname === "/ui-templates/sumeria/vsp") {
    for (const [key,value] of Object.entries({host:"vinclub",header:"glass",walletLook:"whiteglass",homeUI:"v15",reminders:"0",embedded:"1",hostBack:"1",hostTab:"1",mode:"light"})) if(!url.searchParams.has(key))url.searchParams.set(key,value)
  }
  return url
}
const fixtureKey = (cell: Cell) => { const u = new URL(cell.url, location.origin); for (const key of ["brand","theme","lang"]) u.searchParams.delete(key); return cell.key + ":" + u.pathname + u.search }
interface Cell { key: string; id: string; url: string; x: number; y: number; width: number; height: number; radius?:number }
interface Scene { view?: {z:number;tx:number;ty:number}; cells: Cell[]; prefs: { brand: "vsp" | "gsm"; theme: string; lang: string } }
let activePrefs: Scene["prefs"] = {brand:"vsp",theme:"light",lang:"vi"}
const mountedScreens = new Map<string,{url:URL;body:HTMLElement}>()
function applyScreenPrefs(screen:{url:URL;body:HTMLElement}, prefs:Scene["prefs"]) {
  for(const [key,value] of Object.entries(prefs))screen.url.searchParams.set(key,value)
  for(const style of screen.body.querySelectorAll<HTMLStyleElement>("style[data-flow-vsp-only]"))style.media=prefs.brand==="gsm"?"not all":"all"
  screen.body.classList.toggle("dark",prefs.theme==="dark")
  if(prefs.brand==="vsp")delete screen.body.dataset.brand;else screen.body.dataset.brand=prefs.brand
}
const sheets = new Set<ShadowRoot>()
let sharedSheet: CSSStyleSheet | undefined
let adaptCssText: ((css: string) => string) | undefined
let cssPending: Promise<void> | undefined
const cssSources=new Map<string,Promise<string>>()
// Adapting ~2MB of dev CSS takes ~150ms. Cache by source text so each cell's
// syncCss() only re-adapts a stylesheet that actually changed.
const adaptedSources=new Map<string,string>()
function adaptedCss(raw:string):string {
  let css=adaptedSources.get(raw)
  if(css===undefined){css=adaptCssText!(raw);adaptedSources.set(raw,css);if(adaptedSources.size>64)adaptedSources.delete(adaptedSources.keys().next().value!)}
  return css
}
let cssVersion = ""
let cssFrame = 0
function scheduleCss() { cancelAnimationFrame(cssFrame); cssFrame = requestAnimationFrame(() => { void syncCss().catch(error=>console.warn("Preview CSS refresh",error)) }) }

/** Each page keeps its own CSS and 393×852 viewport, without a browser per screen.
 * Constructed stylesheets are shared by all cells; a CSS/HMR update replaces one sheet. */
function retainedCss(rules:CSSRuleList):string {
  return Array.from(rules).map(rule=>{
    const styled=rule as CSSStyleRule
    if(styled.style){
      // Longhands preserve masks when a dev build has retired a loaded CSS URL.
      const declarations=Array.from(styled.style).map(name=>`${name}:${styled.style.getPropertyValue(name)}${styled.style.getPropertyPriority(name)?"!important":""};`).join("")
      const header=rule instanceof CSSStyleRule?rule.selectorText:rule.cssText.slice(0,rule.cssText.indexOf("{"))
      return `${header}{${declarations}}`
    }
    if("cssRules" in rule)return rule.cssText.slice(0,rule.cssText.indexOf("{"))+"{"+retainedCss((rule as CSSGroupingRule).cssRules)+"}"
    return rule.cssText
  }).join("\n")
}
async function previewCss() {
  // Transform declaration values only. Rewriting units inside Tailwind selectors
  // such as max-h-[calc(100dvh-44px)] invalidates the selector and drops its rule.
  const viewport = (s: string) => s.replace(/([;{]\s*(?:--)?[-\w]+\s*:\s*)([^;{}]+)/g,
    (_, property, value: string) => property + value.replace(/(-?[\d.]+)(dvh|svh|lvh|vh|dvw|svw|lvw|vw)\b/g,
      (_, n, unit) => unit.endsWith("h") ? `calc(var(--flow-native-height,852px) * ${Number(n)/100})` : `${Number(n)*WIDTH/100}px`))
  const media = (s: string) => s.replace(/\((min-|max-)?(width|height)\s*:\s*([\d.]+)(px|rem|em)\)/g, (_, op, axis, n, unit) => {
    const value=Number(n)*(unit==="px"?1:16),viewport=axis==="width"?WIDTH:HEIGHT
    return (op==="min-"?viewport>=value:op==="max-"?viewport<=value:viewport===value)?"(min-width:0px)":"(min-width:999999px)"
  }).replace(/\((width|height)\s*(>=|>|<=|<)\s*([\d.]+)(px|rem|em)\)/g, (_, axis, op, n, unit) => {
    const value=Number(n)*(unit==="px"?1:16),viewport=axis==="width"?WIDTH:HEIGHT
    return (op===">="?viewport>=value:op===">"?viewport>value:op==="<="?viewport<=value:viewport<value)?"(min-width:0px)":"(min-width:999999px)"
  }).replace(/\(orientation:\s*(portrait|landscape)\)/g,(_,orientation)=>orientation==="portrait"?"(min-width:0px)":"(min-width:999999px)")
  // Preserve original declarations. CSSOM serialization drops mask-image when
  // combined with mask-composite, turning a thin toggle ring into a filled disc.
  // Lookbehind anchors each rule header right after "{" / "}". Without it the engine retried "[^{}]+" from every
  // character inside declaration blocks: 2.6s of main-thread work on 1.8MB of CSS (froze big charts on open). Now ~8ms.
  adaptCssText ??= raw => viewport(raw.replace(/(?<=^|[{}])([^{}]+)\{/g, (all, header: string) => {
    if(header.trimStart().startsWith("@media"))return media(header)+"{"
    if(header.trimStart().startsWith("@"))return all
    return header.replace(/(^|[\s,>+~(])(html|body)\b/g,"$1.flow-body").replace(/:root\b/g,".flow-body").replace(/\.flow-body\s+\.flow-body/g,".flow-body")+"{"
  }))
  const sources=await Promise.all(Array.from(document.querySelectorAll<HTMLLinkElement|HTMLStyleElement>('link[rel="stylesheet"],style')).filter(node=>!node.hasAttribute("data-flow-chrome")).map(async node=>{
    if(node instanceof HTMLStyleElement)return node.textContent??""
    let source=cssSources.get(node.href)
    if(!source){
      source=fetch(node.href,{cache:"no-cache"}).then(response=>{if(!response.ok){
        if(node.sheet)return retainedCss(node.sheet.cssRules)
        if(!node.isConnected)return ""
        throw Error("Preview stylesheet failed: "+node.href)
      }return response.text()})
      cssSources.set(node.href,source)
      source.catch(()=>cssSources.delete(node.href))
    }
    return source
  }))
  return sources.map(adaptedCss).join("\n") + `
:host{display:block;width:393px;height:var(--flow-native-height,852px);overflow:hidden;isolation:isolate}
.flow-body{position:relative!important;transform:translateZ(0);width:393px!important;height:var(--flow-native-height,852px)!important;min-height:var(--flow-native-height,852px)!important;overflow:hidden!important;margin:0!important;padding:0!important}
.flow-body *, .flow-body *::before, .flow-body *::after{animation:none!important;transition:none!important;caret-color:transparent!important}
.flow-body [data-core-workspace]{width:393px;min-height:852px}
.flow-body [data-core-phone]{height:var(--flow-native-height,852px);max-height:var(--flow-native-height,852px)}
.flow-body [data-framed]{height:852px}
`
}
function syncCss(): Promise<void> {
  if(cssPending)return cssPending
  cssPending=(async()=>{
    const css = await previewCss()
    if (css !== cssVersion) {
      cssVersion = css
      sharedSheet ??= new CSSStyleSheet()
      sharedSheet.replaceSync(css)
    }
    // Reassigning adoptedStyleSheets restyles every screen; only attach new roots.
    for (const root of sheets) if(sharedSheet&&root.adoptedStyleSheets[0]!==sharedSheet)root.adoptedStyleSheets = [sharedSheet]
  })().finally(()=>{cssPending=undefined})
  return cssPending
}

class Boundary extends React.Component<{ children: React.ReactNode; id: string; previewKey: string }, { error: string }> {
  state = { error: "" }
  static getDerivedStateFromError(error: Error) { return { error: error.message } }
  componentDidCatch(error: Error) { window.parent.postMessage({ type: "de:flow-cell", key: this.props.previewKey, id: this.props.id, error: error.message }, location.origin) }
  render() { return this.state.error ? <p data-preview-error>{this.state.error}</p> : this.props.children }
}
export type PreviewRouteProps = { url: URL }
const RouteRendererContext = React.createContext<React.ComponentType<PreviewRouteProps> | null>(null)
function Route({ url }: PreviewRouteProps) {
  const Renderer = React.useContext(RouteRendererContext)
  if (!Renderer) throw Error("Missing live preview route renderer")
  return <Renderer url={url} />
}
function Ready({cell, root, url}: {cell: Pick<Cell,"key"|"id">; root: ShadowRoot; url: URL}) {
  React.useEffect(() => {
    let cancelled = false
    const report = async () => {
      // A lazy route can add its stylesheet after its React component commits.
      await Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 1200))])
      await syncCss()
      const waitFor = async (selector: string) => {
        const end = performance.now()+10000
        while (performance.now()<end && !cancelled) {
          const node = root.querySelector<HTMLElement>(selector)
          if (node) return node
          await new Promise(resolve=>setTimeout(resolve,40))
        }
        throw Error("Missing fixture target: "+selector)
      }
      const tap = async (selector: string) => {
        // GSM opens the same history from Recent Transactions; its header has no history button.
        if (selector.startsWith('.vh-host-tab-history') && activePrefs.brand === 'gsm') {
          await waitFor('.vh-recent')
          const more = Array.from(root.querySelectorAll<HTMLButtonElement>('.vh-recent button')).find(node => node.textContent?.trim() === 'Xem tất cả')
          if (!more) throw Error('Missing GSM history entry')
          more.click(); await new Promise(resolve => setTimeout(resolve, 30)); return
        }
        if(selector.startsWith(".vh-history-tabs")) {
          const label=selector.includes("(3)")?"VPoint":"Tất cả"
          await waitFor('.vh-history [role="tab"]')
          const tab=Array.from(root.querySelectorAll<HTMLElement>('.vh-history [role="tab"]')).find(node=>node.textContent?.trim()===label)
          if(!tab)throw Error("Missing history tab: "+label)
          tab.click();return
        }
        (await waitFor(selector)).click(); await new Promise(resolve=>setTimeout(resolve,30)) }
      try {
        if (url.searchParams.has("reviewUtil")) for (const step of (url.searchParams.get("reviewUtil")??"").split("|").filter(Boolean)) await tap(step)
        const earn = url.searchParams.get("reviewEarn")
        if (url.pathname === "/ui-templates/sumeria/vsp" && earn) {
          await tap('.lw-card[data-kind="earn"]')
          if (earn==="masked") await tap('.wd-card[data-kind="earn"] .wd-card-eye')
          if (earn==="benefits") await tap('[data-earn-benefit-summary]')
        }
        if (earn === "cancel-dialog") {
          const button = Array.from(root.querySelectorAll("button")).find(n=>n.textContent?.includes("Xác nhận hủy")); if(button)button.click(); else throw Error("Missing cancel confirmation")
        }
      } catch(error) {
        if (!cancelled) window.parent.postMessage({type:"de:flow-cell",key:cell.key,id:cell.id,error:String(error)},location.origin)
        return
      }
      await new Promise(resolve => setTimeout(resolve, 50))
      if (cancelled) return
      await syncCss()
      window.parent.postMessage({type: "de:flow-cell", key: cell.key, id: cell.id, error: root.querySelector("[data-preview-error]")?.textContent ?? null}, location.origin)
    }
    report().catch(error=>{if(!cancelled)window.parent.postMessage({type:"de:flow-cell",key:cell.key,id:cell.id,error:String(error)},location.origin)})
    return () => {cancelled = true}
  }, [cell.key, cell.id, root])
  return null
}
function CellView({ cell, prefs }: { cell: Cell; prefs: Scene["prefs"] }) {
  const mount = React.useRef<HTMLDivElement>(null)
  const [root, setRoot] = React.useState<ShadowRoot | null>(null)
  const url = React.useMemo(() => screenUrl(cell.url,cell.id), [cell.url,cell.id])
  const nativeHeight = Math.max(HEIGHT,Math.min(3000,Number(url.searchParams.get("previewHeight"))||HEIGHT))
  React.useLayoutEffect(() => {
    const shadow = mount.current!.shadowRoot ?? mount.current!.attachShadow({ mode: "open" })
    sheets.add(shadow); if (sharedSheet) shadow.adoptedStyleSheets = [sharedSheet]
    let disposed=false
    void syncCss().then(()=>{if(!disposed)setRoot(shadow)}).catch(error=>window.parent.postMessage({type:"de:flow-cell",key:cell.key,id:cell.id,error:String(error)},location.origin))
    const converted = new WeakMap<HTMLStyleElement,string>()
    const localStyles = () => {
      if (!adaptCssText) return
      for (const style of shadow.querySelectorAll("style")) {
        if(converted.get(style) === style.textContent)continue
        try { const css=adaptCssText(style.textContent??""); if(css){converted.set(style,css);style.textContent=css} } catch {}
      }
    }
    const observer = new MutationObserver(localStyles)
    observer.observe(shadow,{subtree:true,childList:true,characterData:true})
    return () => { disposed=true; observer.disconnect(); sheets.delete(shadow) }
  }, [])
  return <div data-flow-cell={cell.key} data-case={cell.id} style={{ position: "absolute", left: cell.x, top: cell.y, width: cell.width, height: cell.height, borderRadius:cell.radius??0, overflow: "hidden", contentVisibility:"auto", containIntrinsicSize:`${cell.width}px ${cell.height}px` }}>
    <div ref={mount} style={{ transform: `scale(${cell.width / WIDTH},${cell.height / nativeHeight})`, transformOrigin: "0 0", width: WIDTH, height: nativeHeight, ["--flow-native-height" as string]:`${nativeHeight}px` }} />
    {root && createPortal(<ScreenContent sourceUrl={url.href} id={cell.id} cellKey={cell.key} root={root} prefs={prefs}/>, root)}
  </div>
}
const ScreenContent = React.memo(function ScreenContent({sourceUrl,id,cellKey,root,prefs}: {sourceUrl:string;id:string;cellKey:string;root:ShadowRoot;prefs:Scene["prefs"]}) {
  const url = React.useMemo(()=>new URL(sourceUrl),[sourceUrl])
  const cell = React.useMemo(()=>({id,key:cellKey}),[id,cellKey])
  const router = React.useMemo(() => ({ back() {}, forward() {}, refresh() {}, push() {}, replace() {}, prefetch: async () => {} }), [])
  const params = React.useMemo(() => {
    const parts = url.pathname.split("/"); return { id: parts.at(-1)!, type: parts.at(-1)!, step: parts.at(-1)! }
  }, [url])
  return (<div ref={body=>{if(body){const screen={url,body};mountedScreens.set(cellKey,screen);applyScreenPrefs(screen,activePrefs)}else mountedScreens.delete(cellKey)}} className={`flow-body ${prefs.theme === "dark" ? "dark" : ""}`} data-brand={prefs.brand === "vsp" ? undefined : prefs.brand} data-framed="true" data-radius-profile={url.pathname.startsWith("/core-wallet") ? "revolut" : undefined} inert>
      <PreviewRouteContext.Provider value={{search:url.searchParams,pathname:url.pathname,params}}><SearchParamsContext.Provider value={url.searchParams as never}><PathnameContext.Provider value={url.pathname}><PathParamsContext.Provider value={params}><AppRouterContext.Provider value={router}>
        <SmoothCornersProvider root={root}/><ReadOnlyPreviewContext.Provider value={true}><Boundary id={cell.id} previewKey={cell.key}><React.Suspense fallback={<span data-preview-loading />}><div className={url.pathname.startsWith("/sinhloi") ? earnStyle.flow : undefined} data-vinpay-earn={url.pathname.startsWith("/sinhloi") || undefined}><Route url={url} /></div><Ready cell={cell} root={root} url={url} /></React.Suspense></Boundary></ReadOnlyPreviewContext.Provider>
      </AppRouterContext.Provider></PathParamsContext.Provider></PathnameContext.Provider></SearchParamsContext.Provider></PreviewRouteContext.Provider>
    </div>)
})
export default function FlowPreviewRuntime({ renderRoute }: { renderRoute: React.ComponentType<PreviewRouteProps> }) {
  const world = React.useRef<HTMLDivElement>(null)
  const scale = React.useRef<HTMLDivElement>(null)
  const paintedZoom = React.useRef(1)
  const lastPrefs = React.useRef("")
  const [scene, setScene] = React.useState<Scene>({ cells: [], prefs: { brand: "vsp", theme: "light", lang: "vi" } })
  React.useLayoutEffect(() => {
    document.documentElement.dataset.flowPreview = "true"
    document.documentElement.dataset.framed = "1"
    let settleTimer: ReturnType<typeof setTimeout>
    const paintView = (view: {z:number;tx:number;ty:number}) => {
      if(view && world.current && scale.current) {
        world.current.style.transform=`translate3d(${view.tx}px,${view.ty}px,0)`
        clearTimeout(settleTimer)
        if(view.z === paintedZoom.current) {
          scale.current.style.transform="none"
          scale.current.dataset.paintZoom=String(view.z)
          return
        }
        scale.current.style.transform=`scale(${view.z/paintedZoom.current})`
        const commitZoom=()=>{
          if((window as unknown as {__deFlowMoving?:boolean}).__deFlowMoving){settleTimer=setTimeout(commitZoom,160);return}
          if(!scale.current)return
          // Commit a real layout zoom after the gesture: fonts and SVG repaint at
          // their final resolution, rather than magnifying a retained GPU bitmap.
          scale.current.style.zoom=String(view.z)
          scale.current.style.transform="none"
          scale.current.dataset.paintZoom=String(view.z)
          paintedZoom.current=view.z
        }
        settleTimer=setTimeout(commitZoom,160)
      }
    }
    const cameraWindow = window as unknown as {__deFlowView?: typeof paintView}
    cameraWindow.__deFlowView = paintView
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== window.parent) return
      const view = event.data?.type === "de:flow-view" ? event.data.view : event.data?.scene?.view
      if(view)paintView(view)
      if(event.data?.type !== "de:flow-scene")return
      const next = event.data.scene as Scene
      if(lastPrefs.current!==JSON.stringify(next.prefs)) {
        lastPrefs.current=JSON.stringify(next.prefs)
        activePrefs=next.prefs
        for(const screen of mountedScreens.values())applyScreenPrefs(screen,next.prefs)
        setBrand(next.prefs.brand)
        document.documentElement.classList.toggle("dark", next.prefs.theme === "dark")
        document.documentElement.lang = next.prefs.lang
      }
      setScene(previous => {
        const same = previous.cells.length===next.cells.length && previous.cells.every((cell,index)=>{
          const incoming=next.cells[index]
          return fixtureKey(cell)===fixtureKey(incoming)&&cell.x===incoming.x&&cell.y===incoming.y&&cell.width===incoming.width&&cell.height===incoming.height
        })
        // Brand changes update CSS variables in place; do not re-render every screen.
        return same ? previous : next
      })
    }
    window.addEventListener("message", receive)
    const observer = new MutationObserver(records=>{
      for(const record of records)if(record.target instanceof HTMLLinkElement)cssSources.delete(record.target.href)
      scheduleCss()
    })
    observer.observe(document.head, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter:["href"] })
    document.head.addEventListener("load", syncCss, true)
    window.parent.postMessage({ type: "de:flow-ready" }, location.origin)
    return () => { delete cameraWindow.__deFlowView; clearTimeout(settleTimer); window.removeEventListener("message", receive); observer.disconnect(); document.head.removeEventListener("load", syncCss, true); delete document.documentElement.dataset.flowPreview }
  }, [])
  return <RouteRendererContext.Provider value={renderRoute}><style data-flow-chrome>{`html,body{margin:0!important;padding:0!important;width:100%;height:100%;overflow:hidden!important;background:transparent!important;color-scheme:normal!important}body>main{background:transparent!important}`}</style><main data-flow-runtime><div ref={world} data-flow-world style={{position:"absolute",left:0,top:0,transformOrigin:"0 0"}}><div ref={scale} data-flow-scale style={{position:"absolute",left:0,top:0,transformOrigin:"0 0"}}>{scene.cells.map(cell => <CellView key={fixtureKey(cell)} cell={cell} prefs={scene.prefs} />)}</div></div></main></RouteRendererContext.Provider>
}
