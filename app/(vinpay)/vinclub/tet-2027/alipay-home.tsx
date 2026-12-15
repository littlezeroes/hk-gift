"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Check, ChevronRight, Gift, LockKeyhole } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { HomeIndicator } from "@vinpay/components/ui/device"
import { doors, doorProgress, pendingBoxes, type GameState } from "./_game"
import { DoorArt, RewardChest, QuestScroll, Food } from "./courtyard-art"
import type { RoundSession } from "./round-session"
const Yard=dynamic(()=>import('./tet-yard'),{ssr:false})
import { BakedYard } from "./baked-scene"
import { GameIcon } from "./game-icon"
import { useGameStyle, styleAsset } from "./game-style"
import { characterFor, characterDialogue } from "./characters"
import { mascotDialogue } from "./mascot-dialogue"
import { ROUND_CONTENT } from "./game-content"
const baskets=ROUND_CONTENT.map(r=>r.basket)
const descriptions=["Chơi 3 màn lấy đồ ăn, giúp Lộc bày mâm Tết.","Chọn xe, trang trí và hẹn ngày lái thử.","Trang trí nhà, khám phá nơi an cư.","Dạo phố hội, khám phá ưu đãi mua sắm.","Chọn điểm đến, lên lịch kỳ nghỉ đầu năm."]
export default function TetHome({state,selected,onSelect,onStage,onBag,onChest,onLevels,onMissions,savedRound,onResume}:{state:GameState;selected:number;onSelect:(i:number)=>void;onStage:(i:number)=>void;onBag:()=>void;onDoors:()=>void;onChest:()=>void;onLevels:()=>void;onMissions:()=>void;savedRound:RoundSession|null;onResume:()=>void}) {
  const style=useGameStyle()
  const done=doorProgress(state,doors[0]).done,current=doors[selected],box=pendingBoxes(state).length>0
  const [dialogueStep,setDialogueStep]=useState(0)
  const lines=mascotDialogue(done,!!savedRound,box)
  const character=characterFor(style)
  const activeLines=style==="wireframe"?lines:characterDialogue(style,done,!!savedRound,box)
  const speech=activeLines[dialogueStep%activeLines.length]
  const actionLabel=selected!==0?'Về cửa Đủ Đầy':savedRound?'Chơi tiếp · Màn '+(savedRound.round+1):done===3?box?'Mở quà Tết':'Chọn màn chơi lại':state.turns<1?'Xem các màn chơi':done===0?'Chơi màn 1':`Chơi màn ${done+1} · ${baskets[done]}`
  function greet(){setDialogueStep(step=>(step+1)%activeLines.length)}
  return <>
    <section className="ct-home-content ty-home" aria-label="Sân Tết của Dê Lộc">
      <div className="ty-heading px-[var(--vp-space-card-padding)]"><span className="ty-chapter-label">MỞ CỬA TẾT · HÀNH TRÌNH 5 CỬA</span><h1>{style!=="wireframe"&&selected===0?<><span className="sr-only">Tết Đủ Đầy</span><img className="ct-home-title-art" src="/vinclub/tet-2027/title-tet-du-day-v1.png" alt=""/></>:<>Cửa {current.name}</>}</h1>{(style==="wireframe"||selected!==0)&&<p>{descriptions[selected]}</p>}</div>
      <nav className="ty-door-map" aria-label="Chọn cửa Tết">{doors.map((d,i)=><Button variant="secondary" key={d.id} className={`ty-door-tile ${selected===i?'ty-door-tile-selected':''} ${i>1?'ty-door-tile-locked':''}`} aria-pressed={selected===i} aria-label={`Cửa ${d.name}${i>1?', mở '+d.opensOn:''}`} onClick={()=>i<=1||style==="wireframe"?onSelect(i):undefined}><span className="ty-door-mini"><DoorArt done={i===0?done:0}/></span><strong>{d.name}</strong><small>{i===0?'Đang mở':i===1?'Chơi thử':<GameIcon name="lock"/>}</small></Button>)}</nav>
      {selected===0?<>{style==="wireframe"?<Yard done={done} onPress={greet}/>:<BakedYard done={done} onPress={greet}/>}<div className="ty-mascot-dialogue" role="status" aria-label="Lời thoại của Lộc"><span className="ty-dialogue-speaker">{style==="wireframe"?"Lộc":character.name}</span><p>{speech}</p><Button variant="secondary" size="32" className="ty-dialogue-next" aria-label="Đọc tiếp lời Lộc" onClick={greet}><ChevronRight size={17}/></Button></div><div className="ty-game-tools" aria-label="Tiện ích trò chơi"><Button variant="secondary" className="ty-game-tool" onClick={onBag} aria-label={`Quà của mình, ${state.items.length+state.openedBoxes.length} phần quà`}><span className="ty-tool-medallion">{style==="wireframe"?<RewardChest/>:<img src={styleAsset(style,"item-5.webp")} alt=""/>}{state.items.length+state.openedBoxes.length>0&&<b>{state.items.length+state.openedBoxes.length}</b>}</span><small>Túi quà</small></Button><Button variant="secondary" className="ty-game-tool" onClick={onMissions} aria-label="Nhiệm vụ dịch vụ"><span className="ty-tool-medallion">{style==="wireframe"?<QuestScroll/>:<img src={styleAsset(style,"mission-medallion.webp")} alt=""/>}</span><small>Nhiệm vụ</small></Button></div></>:<div className="ty-locked-scene"><DoorArt done={0}/><span><LockKeyhole size={16}/>Dự kiến mở {current.opensOn}</span><p>{current.brand}</p><small>Cửa này chưa có bản chơi. Bạn có thể khám phá Tết Đủ Đầy trước.</small></div>}
      {selected===0&&<div className="ty-collection" aria-label="Tiến độ 3 màn chơi"><div className="ty-collection-heading"><span className="ct-collection-title">{style==="wireframe"?"Tiến độ · 3 màn chơi":"Mâm Tết"}</span><Button variant="secondary" size="32" onClick={onLevels} aria-label="Chọn màn chơi"><span>{done}/3 xong</span><ChevronRight size={14}/></Button></div><div className="ty-basket-track">{baskets.map((name,i)=><Button key={name} variant="secondary" className={i<done?"ty-basket-earned":i>done?"ty-basket-locked":"ty-basket-current"} onClick={()=>onStage(i)} aria-label={`${name}, ${i<done?"đã hoàn thành, chơi lại":i===done?"chơi ngay":"chưa mở"}`}><span className="ct-basket-food">{style==="wireframe"?(i<done?<Check size={18}/>:i===done?<Gift size={18}/>:<LockKeyhole size={16}/>):<><Food kind={i===0?0:i===1?2:4}/>{i>done?<GameIcon name="lock"/>:i<done?<Check size={15}/>:null}</>}</span><small>{i+1}. {style==="wireframe"?name:i===0?"Bánh mứt":i===1?"Trà và hạt":"Mâm Tết"}</small></Button>)}</div></div>}
    </section>
    <footer className="ct-footer ty-footer px-[var(--vp-space-card-padding)]">
      <Button aria-label={actionLabel} className="ct-cta ty-play-button" onClick={()=>selected!==0?onSelect(0):savedRound?onResume():done===3?box?onChest():onLevels():state.turns<1?onLevels():onStage(done)}>{style==="wireframe"?actionLabel:selected!==0?"Về cửa Đủ Đầy":savedRound?"Chơi tiếp":done===3?box?"Mở quà Tết":"Chơi lại":state.turns<1?"Chọn màn chơi":"CHƠI"}<ChevronRight size={20}/></Button>
      <HomeIndicator transparent/>
    </footer>
  </>
}
