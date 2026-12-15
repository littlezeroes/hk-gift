"use client"

import { useRef, useState, type CSSProperties, type PointerEvent } from "react"
import Image from "next/image"
import { Check, ChevronRight, Flower2, Gift, LockKeyhole, WalletCards } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { doors, isDoorOpen, doorProgress, type DoorId, type GameState, type Stage } from "./_game"
import type { Phase } from "./game3d-types"

const foodNames=["Bánh chưng","Mứt gừng","Trà sen","Hạt dưa","Giò lụa","Rượu nếp"]
function Food({name}:{name:string}){
  const i=foodNames.indexOf(name)
  return i<0?<Gift size={36} strokeWidth={1.3}/>:<span className="g2-food-art" aria-hidden="true" style={{backgroundPosition:`${i%3*50}% ${Math.floor(i/3)*100}%`}}/>
}
function Basket({items,dropRef}:{items:readonly string[];dropRef?:React.RefObject<HTMLDivElement|null>}){
  return <div className="g2-basket" ref={dropRef} data-basket="true" aria-label={`Giỏ Tết, ${items.length}/3 món`}><span className="g2-basket-handle" aria-hidden="true"/><div className="g2-basket-slots">{[0,1,2].map(i=><span key={i} className={items[i]?"is-filled":""}>{items[i]?<Food name={items[i]}/>:<span>{i+1}</span>}</span>)}</div><div className="g2-basket-weave"/><span className="g2-basket-label">{items.length===3?"Giỏ Tết của bạn":"Giỏ Tết"} · {items.length}/3</span></div>
}
interface Props{state:GameState;phase:Phase;activeDoor:DoorId;stage?:Stage;chosen:readonly string[];packed:readonly string[];onDoor:(id:DoorId)=>void;onPick:(item:string)=>void}
export default function PaintedScene({state,phase,activeDoor,stage,chosen,packed,onDoor,onPick}:Props){
  const root=useRef<HTMLElement>(null)
  const basket=useRef<HTMLDivElement>(null)
  const pointer=useRef({x:0,y:0})
  const [drag,setDrag]=useState<{label:string;x:number;y:number}|null>(null)
  const coords=(e:PointerEvent)=>{const r=root.current!.getBoundingClientRect();return{x:e.clientX-r.x,y:e.clientY-r.y}}
  const down=(e:PointerEvent<HTMLButtonElement>,label:string)=>{pointer.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);setDrag({label,...coords(e)})}
  const up=(e:PointerEvent<HTMLButtonElement>,label:string)=>{e.currentTarget.releasePointerCapture(e.pointerId);const r=basket.current?.getBoundingClientRect();const tap=Math.hypot(e.clientX-pointer.current.x,e.clientY-pointer.current.y)<8;setDrag(null);if(tap||(r&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom))onPick(label)}
  const packing=stage?.id==="du-day-2"
  const payment=stage?.id==="du-day-3"
  return <section ref={root} className={`g2-scene ${phase==="play"?"is-playing":""} ${phase==="reward"?"is-reward":""}`} aria-label="Sân chơi Tết 2D">
    <div className="g2-backdrop" aria-hidden="true"><Image src="/vinclub/tet-2027/painted/courtyard.webp" alt="" fill sizes="(max-width:480px) 100vw, 390px" priority/></div>
    {phase==="lobby"&&<>
      <nav className="g2-doors px-[var(--vp-space-card-padding)]" aria-label="Lịch mở năm cửa">{doors.map(d=>{const open=isDoorOpen(d,state.day);const done=doorProgress(state,d).complete;return <Button key={d.id} variant="secondary" className={`g2-door-stop ${d.id===activeDoor?"is-current":""}`} onClick={()=>onDoor(d.id)} aria-label={`Cửa ${d.name}${open?"":`, mở ${d.opensOn}`}`}><span>{done?<Check size={14}/>:open?String(d.index).padStart(2,"0"):<LockKeyhole size={12}/>}</span><strong>{d.name}</strong><small>{open?done?"Đã xong":"Đang mở":d.opensOn}</small></Button>})}</nav>
      <Button variant="secondary" className="g2-enter-door" onClick={()=>onDoor(activeDoor)} aria-label={`Vào cửa ${doors.find(d=>d.id===activeDoor)?.name}`}><span className="g2-door-invite">Mở cửa {doors.find(d=>d.id===activeDoor)?.name}<ChevronRight size={14}/></span></Button>
    </>}
    {phase==="entering"&&<div className="g2-entry-light"/>}
    {phase==="play"&&stage&&<div className={`g2-play-area px-[var(--vp-space-card-padding)] ${packing?"is-packing":""} ${payment?"is-payment":""}`}>
      <div className="g2-step-caption"><span>{stage.kind==="find"?"KHÁM PHÁ QUYỀN LỢI":packing?"GÓI TẾT THEO CÁCH CỦA BẠN":payment?"SẮP XONG RỒI!":"KHÁM PHÁ CỬA TẾT"}</span><Flower2 size={15}/></div>
      {stage.kind==="find"?<div className="g2-envelopes">{stage.options.map((item,i)=><Button variant="secondary" key={item} className={`g2-envelope ${chosen.includes(item)?"is-open":""}`} onClick={()=>onPick(item)} aria-label={`Mở phong bao ${i+1}: ${item}`} aria-pressed={chosen.includes(item)}><span className="g2-envelope-card"><Flower2 size={25}/><strong>{chosen.includes(item)?item:`Phong bao ${i+1}`}</strong>{chosen.includes(item)&&<small>Đã khám phá</small>}</span><span className="g2-envelope-pocket"><span className="g2-envelope-flap"/><span className="g2-envelope-seal">{chosen.includes(item)?<Check size={17}/>:<Flower2 size={22}/>}</span></span></Button>)}</div>
      :packing?<><div className="g2-foods">{stage.options.map(item=><Button variant="secondary" key={item} className={`g2-food ${chosen.includes(item)?"is-packed":""} ${drag?.label===item?"is-dragged":""}`} aria-label={`Thêm ${item} vào giỏ`} aria-pressed={chosen.includes(item)} onPointerDown={e=>down(e,item)} onPointerMove={e=>{if(drag?.label===item)setDrag({label:item,...coords(e)})}} onPointerUp={e=>up(e,item)} onPointerCancel={()=>setDrag(null)} onClick={e=>{if(e.detail===0)onPick(item)}}><Food name={item}/><span>{item}</span>{chosen.includes(item)&&<span className="g2-packed-check"><Check size={12}/></span>}</Button>)}</div><Basket items={chosen} dropRef={basket}/></>
      :payment?<><Basket items={packed}/><div className="g2-payments">{stage.options.map((item,i)=><Button variant="secondary" key={item} className={`g2-payment ${chosen.includes(item)?"is-chosen":""}`} onClick={()=>onPick(item)} aria-label={`Chọn thanh toán: ${item}`}><WalletCards size={28} strokeWidth={1.3}/><span>{i===0?"VPoint":i===1?"VPoint + Thẻ":"VinPay"}</span><small>{item}</small></Button>)}</div></>
      :<div className="g2-foods">{stage.options.map(item=><Button variant="secondary" className={`g2-food ${chosen.includes(item)?"is-packed":""}`} key={item} onClick={()=>onPick(item)} aria-pressed={chosen.includes(item)}><Food name={item}/><span>{item}</span></Button>)}</div>}
    </div>}
    {phase==="reward"&&<div className="g2-reward-art"><span className="g2-reward-sun"/><div className="g2-paper-petals" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{"--petal-x":`${9+(i*31)%80}%`,"--petal-y":`${8+(i*23)%75}%`,"--petal-turn":`${i*32}deg`,"--petal-delay":`${i*35}ms`} as CSSProperties}/>)}</div>{packed.length?<Basket items={packed}/>:<div className="g2-gift"><span className="g2-gift-lid"/><span className="g2-gift-body"/><span className="g2-gift-ribbon"/><span className="g2-gift-flower"><Flower2 size={72} strokeWidth={1.2}/></span></div>}</div>}
    {drag&&<div className="g2-drag-ghost" style={{left:drag.x,top:drag.y}}><Food name={drag.label}/></div>}
  </section>
}
