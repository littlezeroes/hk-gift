"use client"
import { useEffect, useState, useSyncExternalStore } from "react"
import { Alignment, Fit, Layout, RuntimeLoader, useRive, useViewModel, useViewModelInstance, useViewModelInstanceNumber } from "@rive-app/react-canvas"
import { type GameStyle, styleAsset, characterStyle } from "./game-style"

RuntimeLoader.setWasmUrl("/vinclub/tet-2027/rive/rive.wasm")
export type MascotAction="idle"|"tap"|"combo"|"win"|"encourage"|"sad"|"cry"
const moods:Record<MascotAction,number>={idle:0,tap:1,combo:2,win:3,encourage:4,sad:5,cry:6}
const subscribeMotion=(listener:()=>void)=>{const media=matchMedia('(prefers-reduced-motion: reduce)');media.addEventListener('change',listener);return()=>media.removeEventListener('change',listener)}
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const serverReduced=()=>true

/** Script-free Rive file with distinct happy, sad and crying expressions. */
export default function RiveMascot({style,action="idle",alt}:{style:GameStyle;action?:MascotAction;alt:string}){
 const sourceStyle=characterStyle(style)
 const reduce=useSyncExternalStore(subscribeMotion,reduced,serverReduced)
 const [loaded,setLoaded]=useState(false),[failed,setFailed]=useState(false)
 const {rive,RiveComponent}=useRive({src:styleAsset(sourceStyle,'mascot.riv'),artboard:'TetMascot',stateMachines:'Mascot',autoplay:!reduce,layout:new Layout({fit:Fit.Contain,alignment:Alignment.Center}),onLoad:()=>setLoaded(true),onLoadError:()=>setFailed(true)},{shouldResizeCanvasToContainer:true})
 const model=useViewModel(rive,{name:'MascotState'})
 const instance=useViewModelInstance(model,{useDefault:true,rive})
 const {setValue}=useViewModelInstanceNumber('mood',instance)
 useEffect(()=>{setValue(moods[action])},[action,setValue])
 const still=action==='sad'?'character-sad.webp':action==='cry'?'character-cry.webp':action==='win'?'character-win.webp':action==='encourage'?'character-encourage.webp':'character-v2.webp'
 const active=loaded&&!failed&&!reduce
 return <span className="ct-rive-mascot" data-rive-ready={active} data-motion={action} data-rive-mood={moods[action]} data-rive-renderer={failed?'poster':reduce?'reduced-motion':'canvas'} role="img" aria-label={alt}>
  {!active&&<img className="ct-rive-poster" src={styleAsset(sourceStyle,still)} alt="" draggable={false}/>}
  {!failed&&!reduce&&<RiveComponent className={`ct-rive-canvas ${active?'ct-rive-visible':''}`} aria-hidden="true" tabIndex={-1}/>}
 </span>
}
