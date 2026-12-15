"use client"

import { useEffect } from "react"
import { getSvgPath } from "figma-squircle"

const SMOOTHING = 0.6
// Native superellipse fit against figma-squircle's 60% path. Native corner-shape
// paints borders, glass and outer shadows together instead of clipping shadows.
const NATIVE_CURVE = 1.4
const NATIVE_RADIUS_SCALE = 1 // user 05/12 "radius cong quá, cong khác trước đây", "nó vẫn quá cong": giữ đúng bán kính gốc, không phóng 1,25
const CORNERS = ["border-top-left-radius", "border-top-right-radius", "border-bottom-right-radius", "border-bottom-left-radius"] as const
const MANAGED = [...CORNERS, "corner-shape", "clip-path"]
type Saved = { value: string; priority: string }
type Entry = { original: Saved[]; lastStyle: string | null }

// A board has many ShadowRoots. Batch across the entire board, not per phone,
// so a brand swap never alternates layout reads and writes for every screen.
type PreviewBatch = { reset():void; measure():void; paint():void }
const previewBatches = new Map<ShadowRoot|HTMLElement,PreviewBatch>()
let previewBatchFrame=0
function queuePreviewBatch(root:ShadowRoot|HTMLElement,batch:PreviewBatch) {
  previewBatches.set(root,batch)
  if(previewBatchFrame)return
  previewBatchFrame=requestAnimationFrame(()=>{
    previewBatchFrame=0
    const jobs=Array.from(previewBatches.values());previewBatches.clear()
    jobs.forEach(job=>job.reset());jobs.forEach(job=>job.measure());jobs.forEach(job=>job.paint())
  })
}

/** Apply the 60% corner profile to computed radii, including CSS-only surfaces. */
export function SmoothCornersProvider({ root }: { root?: ShadowRoot | HTMLElement } = {}) {
  useEffect(() => {
    if (!root && document.documentElement.dataset.flowPreview) return
    const native = CSS.supports("corner-shape", `superellipse(${NATIVE_CURVE})`)
    const entries = new Map<HTMLElement, Entry>()
    let pending = 0
    const restore = (element: HTMLElement, entry: Entry) => {
      MANAGED.forEach((name, index) => {
        const saved = entry.original[index]
        if (saved.value) element.style.setProperty(name, saved.value, saved.priority)
        else element.style.removeProperty(name)
      })
    }
    const originalProperties = (element: HTMLElement) => MANAGED.map(name => ({ value: element.style.getPropertyValue(name), priority: element.style.getPropertyPriority(name) }))
    const radius = (value: string, width: number, height: number) => {
      const [x, y = x] = value.split(/\s+/)
      const resolve = (part: string, length: number) => part.endsWith("%") ? parseFloat(part) * length / 100 : parseFloat(part) || 0
      return Math.min(resolve(x, width), resolve(y, height))
    }
    type Measurement = {width:number;height:number;radii:number[];boxShadow:string}
    const previewMeasurements=new Map<string,Array<[HTMLElement,Measurement]>>()
    const applyCorners = (element: HTMLElement, measured?: Measurement) => {
      if (!element.isConnected || element.dataset.smoothInherit === "true") return
      let entry = entries.get(element)
      const externalStyle = !!entry && element.getAttribute("style") !== entry.lastStyle
      if (entry && !measured) {
        // Keep author changes made since the last pass; only remove our own values.
        const changed = MANAGED.map(name => ({ value: element.style.getPropertyValue(name), priority: element.style.getPropertyPriority(name) }))
        restore(element, entry)
        if (externalStyle) changed.forEach((saved, index) => {
          if (!saved.value.includes("superellipse") && !CORNERS.includes(MANAGED[index] as typeof CORNERS[number]) && saved.value !== entry!.original[index].value) {
            element.style.setProperty(MANAGED[index], saved.value, saved.priority)
          }
        })
      }
      const width = measured?.width ?? element.offsetWidth, height = measured?.height ?? element.offsetHeight
      if (!width || !height) {
        if (entry) entry.lastStyle = element.getAttribute("style")
        return
      }
      const style = measured ? null : getComputedStyle(element)
      const radii = measured?.radii ?? CORNERS.map(name => radius(style!.getPropertyValue(name), width, height))
      if (!radii.some(Boolean)) {
        if (entry) { entries.delete(element); resize.unobserve(element); delete element.dataset.cornerSmoothing }
        return
      }
      if (!entry) {
        entry = { original: originalProperties(element), lastStyle: element.getAttribute("style") }
        entries.set(element, entry)
        resize.observe(element)
      }
      const limit = Math.min(width, height) / 2
      const pill = radii.every(value => value >= limit)
      // Circles and full pills have no straight-to-corner transition to smooth.
      if (pill) {
        element.dataset.cornerSmoothing = String(SMOOTHING)
        entry.lastStyle = element.getAttribute("style")
        return
      }
      if (native) {
        element.style.setProperty("corner-shape", `superellipse(${NATIVE_CURVE})`)
        radii.forEach((value, index) => element.style.setProperty(CORNERS[index], `${Math.min(value, limit) * NATIVE_RADIUS_SCALE}px`))
      } else if ((measured?.boxShadow ?? style!.boxShadow) === "none") {
        // Exact Figma path on older engines. Shadow-bearing surfaces retain their
        // native radius rather than losing elevation to a clip-path.
        const path = getSvgPath({ width, height, topLeftCornerRadius: radii[0], topRightCornerRadius: radii[1], bottomRightCornerRadius: radii[2], bottomLeftCornerRadius: radii[3], cornerSmoothing: SMOOTHING, preserveSmoothing: true })
        element.style.clipPath = `path("${path}")`
      }
      element.dataset.cornerSmoothing = String(SMOOTHING)
      entry.lastStyle = element.getAttribute("style")
    }
    const apply = (element: HTMLElement) => {
      if (!element.isConnected || element.dataset.smoothInherit === "true") return
      if (!entries.has(element)) {
        const style = getComputedStyle(element)
        if (CORNERS.every(name => !parseFloat(style.getPropertyValue(name)))) return
      }
      if (root) { applyCorners(element); return } // Read-only previews already disable transitions in their scoped stylesheet.
      // Temporarily cancel radius transitions while measuring the author radius.
      // Otherwise transition:all can return an interpolated, already-smoothed
      // radius and compound its extent every time the observer runs.
      const transition = element.style.getPropertyValue("transition")
      const priority = element.style.getPropertyPriority("transition")
      element.style.setProperty("transition", "none", "important")
      applyCorners(element)
      void getComputedStyle(element).borderTopLeftRadius
      if (transition) element.style.setProperty("transition", transition, priority)
      else element.style.removeProperty("transition")
      const entry = entries.get(element)
      if (entry) entry.lastStyle = element.getAttribute("style")
    }
    const resize = new ResizeObserver(records => { if(root){schedule();return} records.forEach(record => apply(record.target as HTMLElement)) })
    const scan = () => {
      pending = 0
      if(!root && document.documentElement.dataset.flowPreview)return
      if (root) {
        const cell=(root instanceof ShadowRoot?root.host:root).closest("[data-flow-cell]")
        if(cell){const box=cell.getBoundingClientRect();if(box.right<0||box.bottom<0||box.left>innerWidth||box.top>innerHeight)return}
        const body=root.querySelector<HTMLElement>(".flow-body")
        const key=(body?.dataset.brand??"vsp")+":"+!!body?.classList.contains("dark")
        const cached=previewMeasurements.get(key)
        if(cached){
          queuePreviewBatch(root,{reset(){},measure(){},paint(){for(const [element,measurement] of cached)if(element.isConnected)applyCorners(element,measurement)}})
          return
        }
        const measurements: Array<[HTMLElement,Measurement]> = []
        queuePreviewBatch(root,{
          reset:()=>entries.forEach((entry,element)=>restore(element,entry)),
          measure:()=>root.querySelectorAll<HTMLElement>("*").forEach(element=>{
            if(!(element instanceof HTMLElement)||["SCRIPT","STYLE","LINK"].includes(element.tagName))return
            const width=element.offsetWidth,height=element.offsetHeight,style=getComputedStyle(element)
            measurements.push([element,{width,height,radii:CORNERS.map(name=>radius(style.getPropertyValue(name),width,height)),boxShadow:style.boxShadow}])
          }),
          paint:()=>{
            previewMeasurements.set(key,measurements)
            for(const [element,measurement] of measurements)applyCorners(element,measurement)
            entries.forEach((entry,element)=>{if(!element.isConnected){resize.unobserve(element);entries.delete(element)}else entry.lastStyle=element.getAttribute("style")})
          }
        })
        return
      }
      // Reading every element covers token utilities, CSS modules and portals.
      ;(root ?? document).querySelectorAll<HTMLElement>(root ? "*" : "body *").forEach(element => {
        if (element instanceof HTMLElement && !["SCRIPT", "STYLE", "LINK"].includes(element.tagName)) apply(element)
      })
      entries.forEach((_, element) => { if (!element.isConnected) { resize.unobserve(element); entries.delete(element) } })
      /* user 2026-11-26 "lag, config không đổi": the style writes above (transition toggle, radii, clip-path) are queued as records
         for our own observer; on pages that restyle in response (e.g. /shopping) they re-scheduled a full scan every frame (3–4 fps,
         same-origin iframes starved with it). Drop the records this scan caused. */
      mutation.takeRecords()
    }
    const schedule = () => { if (!pending) pending = requestAnimationFrame(scan) }
    const mutation = new MutationObserver(records => {
      if (records.some(record => {
        if (record.type === "childList") {previewMeasurements.clear();return true}
        const element = record.target as HTMLElement
        const changed=record.attributeName !== "style" || !entries.has(element) || element.getAttribute("style") !== entries.get(element)!.lastStyle
        if(changed && record.attributeName!=="data-brand" && !element.classList.contains("flow-body"))previewMeasurements.clear()
        return changed
      })) schedule()
    })
    const visibility=root ? new IntersectionObserver(()=>schedule(),{rootMargin:"192px"}) : null
    const cell=root && (root instanceof ShadowRoot?root.host:root).closest("[data-flow-cell]")
    if(cell)visibility?.observe(cell)
    scan()
    mutation.observe(root ?? document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "data-brand", "data-radius-profile", "data-wallet-preview"] })
    return () => {
      cancelAnimationFrame(pending)
      if(root)previewBatches.delete(root)
      mutation.disconnect()
      visibility?.disconnect()
      resize.disconnect()
      entries.forEach((entry, element) => { restore(element, entry); delete element.dataset.cornerSmoothing })
    }
  }, [root])
  return null
}
