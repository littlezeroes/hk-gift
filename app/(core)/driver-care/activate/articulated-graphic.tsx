"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@core/lib/utils"
import css from "./brand-graphic.module.css"

type Kind = "identity" | "nfc" | "face" | "complete"
type Part = "card" | "phone" | "scan-corner" | "head" | "torso" | "nfc-wave" | "success-base" | "success-check"
type Sprite = { image: HTMLImageElement; box: [number, number, number, number] }
const ROOT = "/driver-care/activation/parts-champagne-front-v12"
/* Dải quét lấy từ token --vp-color-component-authen-scan-band (canvas cần giá trị màu đã tính). */
const scanBand = () => {
  const hex = getComputedStyle(document.documentElement).getPropertyValue("--vp-color-component-authen-scan-band").trim()
  const m = hex.match(/^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i)
  const [r, g, b] = m ? m.slice(1).map(x => parseInt(x, 16)) : [0, 0, 0]
  return (a: number) => `rgb(${r} ${g} ${b} / ${a})`
}
const REQUIRED: Record<Kind, Part[]> = {
  identity: ["card", "scan-corner"], nfc: ["phone", "card", "nfc-wave"], face: ["head", "torso", "scan-corner"], complete: ["success-base", "success-check"],
}
const cache = new Map<Part, Promise<Sprite>>()

/** Alpha bounds remove only empty sprite padding; original PNG pixels remain untouched. */
function sprite(part: Part): Promise<Sprite> {
  const saved = cache.get(part)
  if (saved) return saved
  const promise = new Promise<Sprite>((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      const c = document.createElement("canvas"); c.width = image.width; c.height = image.height
      const context = c.getContext("2d", { willReadFrequently: true })!
      context.drawImage(image, 0, 0)
      const data = context.getImageData(0, 0, c.width, c.height).data
      let left = c.width, top = c.height, right = 0, bottom = 0
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (data[(y*c.width+x)*4+3] > 24) {
        left = Math.min(left,x); top = Math.min(top,y); right = Math.max(right,x); bottom = Math.max(bottom,y)
      }
      if (left > right) { reject(Error(`Empty sprite: ${part}`)); return }
      resolve({ image, box: [left,top,right-left+1,bottom-top+1] })
    }
    image.onerror = () => { cache.delete(part); reject(Error(`Unable to load sprite: ${part}`)) }
    image.src = `${ROOT}/${part}.png`
  })
  cache.set(part, promise)
  return promise
}
const ease = (value: number) => { const v = Math.max(0, Math.min(1,value)); return v*v*(3-2*v) }
const radians = (value: number) => value*Math.PI/180

export function ArticulatedGraphic({ name, className, paused = false }: { name: Kind; className?: string; paused?: boolean }) {
  const host = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null)
  const sprites = useRef<Partial<Record<Part, Sprite>>>({})
  const elapsed = useRef(0), frozen = useRef(paused), reduced = useRef(false), visible = useRef(true)
  const [loaded, setLoaded] = useState(false)
  frozen.current = paused

  useEffect(() => {
    let alive = true
    setLoaded(false); elapsed.current = 0
    Promise.all(REQUIRED[name].map(async part => [part, await sprite(part)] as const)).then(parts => {
      if (!alive) return
      sprites.current = Object.fromEntries(parts); setLoaded(true)
    }).catch(() => { /* Keep a static reference if the browser cannot load a layer. */ })
    return () => { alive = false }
  }, [name])

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => { reduced.current = media.matches }
    sync(); media.addEventListener("change",sync)
    const observer = new IntersectionObserver(entries => { visible.current = entries[0].isIntersecting })
    if (host.current) observer.observe(host.current)
    return () => { media.removeEventListener("change",sync); observer.disconnect() }
  }, [])

  useEffect(() => {
    if (!loaded || !canvas.current) return
    const target = canvas.current, context = target.getContext("2d")!
    target.width = target.height = 1024
    const surface = document.createElement("canvas"); surface.width = surface.height = 1024
    const surfaceContext = surface.getContext("2d")!
    let request = 0, previous = performance.now()
    const drawPart = (part: Part, x: number, y: number, width: number, height: number, angle = 0, alpha = 1, pivotY = .5, stretchX = 1, destination = context) => {
      const value = sprites.current[part]
      if (!value) return
      const [sx,sy,sw,sh] = value.box
      const scale = Math.min(width/sw,height/sh), w = sw*scale, h = sh*scale
      destination.save(); destination.globalAlpha = alpha; destination.translate(x,y); destination.rotate(radians(angle)); destination.scale(stretchX,1)
      destination.drawImage(value.image,sx,sy,sw,sh,-w/2,-h*pivotY,w,h)
      destination.restore()
    }
    const render = (now: number) => {
      const active = !frozen.current && !document.hidden && visible.current && !reduced.current
      if (active) elapsed.current += Math.min(now-previous,50)
      previous = now
      const t = reduced.current ? 1800 : elapsed.current, p = (t%4500)/4500
      const capture = ease(p < .2 ? p/.2 : p > .82 ? (1-p)/.18 : 1)
      context.clearRect(0,0,1024,1024)
      if (name === "identity") {
        drawPart("card",512,540+Math.sin(t/1100)*6,760,580)
        for (const [x,y,rotation] of [[160,320,0],[865,760,180]]) {
          drawPart("scan-corner",x+(x<512?-1:1)*(1-capture)*45,y+(y<512?-1:1)*(1-capture)*35,170,170,rotation)
        }
      } else if (name === "nfc") {
        const contact = ease(p < .38 ? p/.38 : p > .78 ? (1-p)/.22 : 1)
        // Card is a separate moving layer, sliding behind the top of the phone.
        drawPart("card",785-contact*145,720-contact*410,450,330)
        drawPart("phone",425,520+Math.sin(t/1300)*4,490,835)
        if (contact > .65) for (let i = 0; i < 3; i++) {
          const wave = ((t/900+i*.27)%1)
          drawPart("nfc-wave",680+i*60,300,60+wave*12,150+i*45+wave*20,0,(1-wave)*.8)
        }
      } else if (name === "complete") {
        const entry = ease(t/650)
        const tickTime = Math.max(0,t-300)/1000
        const spring = 1-Math.exp(-7*tickTime)*Math.cos(12*tickTime)
        const float = Math.sin(t/1050)
        drawPart("success-base",512,530+(1-entry)*120+float*8,780*entry,780*entry,0,entry)
        drawPart("success-check",512,525+(1-spring)*110-float*6,490*Math.max(.01,spring),390*Math.max(.01,spring),-5*(1-spring),ease(tickTime*4))
      } else {
        drawPart("torso",512,1000,620,420,0,1,1)
        // Head rotates around the neck joint; torso and scan brackets remain independent.
        drawPart("head",512,725+Math.sin(t/1050)*4,500,600,Math.sin(t/1050)*1.2,1,1)
        for (const [x,y,rotation] of [[210,220,0],[820,680,180]]) {
          drawPart("scan-corner",x+(x<512?-1:1)*(1-capture)*40,y+(y<512?-1:1)*(1-capture)*30,165,165,rotation)
        }
      }
      // Brand-blue read indicator belongs to the scanner, while the articulated objects move separately.
      if ((name === "identity" || name === "face") && p > .2 && p < .78) {
        const position = (p-.2)/.58
        const top = name === "face" ? 235 : 330, bottom = name === "face" ? 710 : 755
        const y = top + position*(bottom-top), opacity = Math.min(1,position*8,(1-position)*8)
        surfaceContext.clearRect(0,0,1024,1024)
        surfaceContext.globalCompositeOperation = "source-over"
        if (name === "identity") drawPart("card",512,540+Math.sin(t/1100)*6,760,580,0,1,.5,1,surfaceContext)
        else drawPart("head",512,725+Math.sin(t/1050)*4,500,600,Math.sin(t/1050)*1.2,1,1,1,surfaceContext)
        // The original scanner is a soft band clipped to the object surface, not a free-floating laser.
        surfaceContext.globalCompositeOperation = "source-in"
        const band = surfaceContext.createLinearGradient(0,y-20,0,y+20)
        const tone = scanBand()
        band.addColorStop(0,tone(0))
        band.addColorStop(.35,tone(.15))
        band.addColorStop(.5,tone(1))
        band.addColorStop(.65,tone(.15))
        band.addColorStop(1,tone(0))
        surfaceContext.fillStyle = band; surfaceContext.fillRect(0,0,1024,1024)
        surfaceContext.globalCompositeOperation = "source-over"
        context.save(); context.globalAlpha = opacity; context.drawImage(surface,0,0); context.restore()
      }
      target.dataset.rigTime = String(Math.round(t))
      if (!document.hidden && visible.current) request = requestAnimationFrame(render)
      else request = window.setTimeout(() => { previous = performance.now(); render(previous) }, 180)
    }
    request = requestAnimationFrame(render)
    return () => { cancelAnimationFrame(request); clearTimeout(request) }
  }, [loaded,name])

  return <figure ref={host} className={cn(css.graphic,className)} data-graphic={name} data-renderer="articulated-sprites" data-rig-ready={loaded} data-parts={REQUIRED[name].join(",")} aria-hidden="true">
    {!loaded && <img src={name === "complete" ? `${ROOT}/success-base.png` : `/driver-care/activation/graphics-library-v4/${name}.png`} alt=""/>}
    <canvas ref={canvas} style={{ display: loaded ? "block" : "none", width: "100%", height: "100%" }}/>
  </figure>
}
