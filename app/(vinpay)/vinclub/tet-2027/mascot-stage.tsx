"use client"
import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { type GameStyle } from "./game-style"
import { characterFor } from "./characters"
import { playGameSound } from "./game-audio"
import type { MascotAction } from "./rive-mascot"
const RiveMascot=dynamic(()=>import('./rive-mascot'),{ssr:false})
const options:{action:MascotAction;label:string}[]=[{action:'idle',label:'Đứng chờ'},{action:'tap',label:'Chạm'},{action:'combo',label:'Combo'},{action:'win',label:'Vui'},{action:'sad',label:'Buồn'},{action:'cry',label:'Khóc'},{action:'encourage',label:'Động viên'}]
export default function MascotStage({style,phase,reaction}:{style:GameStyle;phase:string;reaction:number}){
 const [manual,setManual]=useState<MascotAction|null>(null),[combo,setCombo]=useState(false)
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null),character=characterFor(style)
 useEffect(()=>{setManual(null)},[phase,style])
 useEffect(()=>{if(!reaction)return;setCombo(true);const stop=setTimeout(()=>setCombo(false),1500);return()=>clearTimeout(stop)},[reaction])
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 const action=manual??(phase==='won'?'win':phase==='lost'?'encourage':combo?'combo':'idle')
 function show(next:MascotAction){if(timer.current)clearTimeout(timer.current);setManual(next);if(next==='tap'||next==='combo')timer.current=setTimeout(()=>setManual(null),next==='tap'?1200:1500)}
 return <aside className="ct-mascot-stage rounded-28" aria-label="Nhân vật ngoài frame điện thoại">
  <div className="ct-mascot-stage-heading"><span>NHÂN VẬT · RIVE</span><h2>{character.name}</h2><p>{character.trait}</p></div>
  <Button variant="secondary" className="ct-mascot-stage-character" data-game-sound="managed" onClick={()=>{playGameSound('hop');show('tap')}} aria-label="Chạm nhân vật để nhảy"><RiveMascot key={style} style={style} action={action} alt={character.name}/></Button>
  <div className="ct-mascot-state-options" role="group" aria-label="Xem chuyển động nhân vật">{options.map(o=><Button variant="secondary" size="32" key={o.action} aria-pressed={action===o.action} onClick={()=>show(o.action)}>{o.label}</Button>)}</div>
 </aside>
}
