"use client"
import { useEffect, useRef, useState } from "react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { useGameStyle, styleAsset } from "./game-style"
import dynamic from "next/dynamic"
const RiveMascot=dynamic(()=>import("./rive-mascot"),{ssr:false})
import { characterFor } from "./characters"
import { playGameSound } from "./game-audio"
/** Generated puppet parts driven by a Rive state machine. */
export function BakedYard({done,onPress}:{done:number;onPress:()=>void}) {
 const style=useGameStyle(),[hopping,setHopping]=useState(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 function jump(){onPress();playGameSound('hop');setHopping(false);requestAnimationFrame(()=>setHopping(true));if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setHopping(false),1200)}
 return <div className="ty-yard ct-baked-yard" data-yard-ready="true" data-renderer="rive-state-machine" data-completed={done}>
  <Button variant="secondary" className={`ct-baked-mascot-hit ${hopping?'ct-mascot-hopping':''}`} aria-label="Chạm Dê Lộc để nhảy" onClick={jump}><RiveMascot key={style} style={style} action={hopping?"tap":"idle"} alt={`${characterFor(style).name} · ${characterFor(style).trait}`}/></Button>
 </div>
}
export function BakedToyPreview({mode='win',opened=false,kind=0,variant='idle',reaction=0}:{mode?:'box'|'win'|'goat';opened?:boolean;kind?:number;variant?:'idle'|'win'|'encourage';reaction?:number}){
 const style=useGameStyle(),[hopping,setHopping]=useState(false),[combo,setCombo]=useState(false),timer=useRef<ReturnType<typeof setTimeout>|null>(null)
 useEffect(()=>{if(!reaction)return;setCombo(true);const stop=setTimeout(()=>setCombo(false),1500);return()=>clearTimeout(stop)},[reaction])
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 function hop(){playGameSound(mode==='box'?'tap':'hop');setHopping(false);requestAnimationFrame(()=>setHopping(true));if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setHopping(false),1200)}
 return <div className={`aw-toy-preview ct-baked-preview ct-baked-preview-${mode} ${hopping?'ct-mascot-hopping':''}`} data-toy-ready="true"><Button variant="secondary" className="ct-baked-toy-hit" onClick={hop} aria-label={mode==='box'?'Chạm hộp quà':'Chạm Dê Lộc để nhảy'}>{mode==='box'?<img src={styleAsset(style,'chest-hero.webp')} alt="Hộp quà Tết"/>:<RiveMascot key={style} style={style} action={hopping?"tap":combo?"combo":variant==='idle'?"idle":variant} alt={characterFor(style).name}/>}</Button>{(mode==='win'||opened)&&variant==='idle'&&<img className="ct-baked-win-item" src={styleAsset(style,`item-${kind}.webp`)} alt=""/>}</div>
}
