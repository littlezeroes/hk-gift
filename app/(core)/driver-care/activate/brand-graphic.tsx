"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Alignment, Fit, Layout, RuntimeLoader, useRive } from "@rive-app/react-canvas"
import { cn } from "@core/lib/utils"
import { graphicTexture, tokenRgb, type GraphicTexture } from "./graphic-texture"
import css from "./brand-graphic.module.css"
import { ArticulatedGraphic } from "./articulated-graphic"

RuntimeLoader.setWasmUrl("/driver-care/activation/graphics-library-v4/rive.wasm")
export type GraphicName = "identity" | "nfc" | "face" | "bank" | "complete" | "pending" | "failed" | "unsupported"
const ROOT="/driver-care/activation/graphics-library-v4"

function NativeGraphic({ name, texture, paused, onReady }: { name: GraphicName; texture: GraphicTexture; paused: boolean; onReady: (ready: boolean) => void }) {
  const [resolution, setResolution] = useState(2)
  useEffect(() => setResolution(Math.min(3, Math.max(2, window.devicePixelRatio))), [])
  const { rive, RiveComponent }=useRive({
    src:`${ROOT}/${name}.riv`, artboard:"Hero", stateMachines:"Graphic", autoplay:!paused,
    layout:new Layout({fit:Fit.Contain,alignment:Alignment.Center}),
    assetLoader:(asset)=>{ if(!asset.isImage)return false; asset.decode(texture.bytes);return true },
    onLoad:()=>onReady(true),onLoadError:()=>onReady(false),
  },{shouldResizeCanvasToContainer:true,useDevicePixelRatio:true,customDevicePixelRatio:resolution})
  useEffect(()=>{if(paused)rive?.pause();else rive?.play()},[rive,paused])
  return <RiveComponent className={css.canvas} aria-hidden="true" tabIndex={-1} />
}
/** Native Rive timelines, high-resolution material render, and live ecosystem colour. */
function LegacyBrandGraphic({ name, className, paused=false }: { name: GraphicName; className?: string; paused?: boolean }) {
  const node=useRef<HTMLElement>(null)
  const [texture,setTexture]=useState<GraphicTexture|null>(null)
  const [native,setNative]=useState(false)
  const [reduced,setReduced]=useState(true)
  const [visible,setVisible]=useState(false)
  const [hidden,setHidden]=useState(false)
  const [colour,setColour]=useState("")
  const tone=name==="failed"?"danger":name==="pending"||name==="unsupported"?"warning":"brand"
  const onReady=useCallback((ready:boolean)=>setNative(ready),[])
  useEffect(()=>{
    let active=true
    const update=()=>{
      if(!node.current)return
      const rgb=tokenRgb(node.current,"--graphic-accent")
      setColour(rgb.join(","));setNative(false)
      void graphicTexture(`${ROOT}/${name}.png`,rgb).then(value=>{if(active)setTexture(value)}).catch(()=>{})
    }
    update()
    const observer=new MutationObserver(update)
    observer.observe(document.documentElement,{attributes:true,attributeFilter:["class","data-brand","style"]})
    return()=>{active=false;observer.disconnect()}
  },[name])
  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)")
    const motion=()=>setReduced(media.matches), visibility=()=>setHidden(document.hidden)
    motion();visibility();media.addEventListener("change",motion);document.addEventListener("visibilitychange",visibility)
    const observer=new IntersectionObserver(entries=>setVisible(entries[0].isIntersecting),{rootMargin:"40px"})
    if(node.current)observer.observe(node.current)
    return()=>{media.removeEventListener("change",motion);document.removeEventListener("visibilitychange",visibility);observer.disconnect()}
  },[])
  const animate=!reduced&&visible&&texture!==null
  return <figure ref={node} className={cn(css.graphic,className)} data-graphic={name} data-tone={tone} data-native={native&&animate} data-rive-colour={colour} data-rive-paused={paused||hidden} aria-hidden="true">
    <img src={texture?.url||`${ROOT}/${name}.png`} width={1254} height={1254} alt="" draggable={false} decoding="async" />
    {animate&&<NativeGraphic key={name+colour} name={name} texture={texture} paused={paused||hidden} onReady={onReady} />}
  </figure>
}

export function BrandGraphic(props: { name: GraphicName; className?: string; paused?: boolean }) {
  if (props.name === "identity" || props.name === "nfc" || props.name === "face" || props.name === "complete") return <ArticulatedGraphic name={props.name} className={props.className} paused={props.paused}/>;
  return <LegacyBrandGraphic {...props}/>;
}
