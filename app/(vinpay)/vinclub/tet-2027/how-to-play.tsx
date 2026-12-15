"use client"
import { useState } from "react"
import { ArrowRight, Check, Hand } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { Food } from "./courtyard-art"
import { ROUND_CONTENT, foodQuantity } from "./game-content"
import { ROUND_CONFIG, MATCH_CONFIG } from "./round-session"
import { playGameSound } from "./game-audio"
import { useGameStyle } from "./game-style"
import { characterFor } from "./characters"
import GamePreview from "./game-preview"
export default function HowToPlay({round=0,onStart,onUnderstand}:{round?:number;onStart?:()=>void;onUnderstand?:()=>void}) {
 const [tried,setTried]=useState(false)
 const style=useGameStyle(),character=characterFor(style)
 const config=(style==="wireframe"?ROUND_CONFIG:MATCH_CONFIG)[round],kinds=ROUND_CONTENT[round].targets
 const sample=[kinds[0],kinds[0],(kinds[0]+1)%5,(kinds[0]+2)%5,kinds[1],(kinds[0]+3)%5,(kinds[0]+2)%5,(kinds[0]+4)%5,kinds[1]]
 if(style!=="wireframe"){
  const demo=[0,1,0,2,0,3,4,2,3]
  return <div className="ct-instructions ct-quick-guide">
   <p className="ct-quick-caption">Đổi 2 món cạnh nhau<br/>để ghép hàng 3 món giống nhau.</p>
   <div className="ct-auto-lesson" role="img" aria-label="Animation: đổi chỗ ô mứt ở giữa với ô bánh bên dưới, tạo hàng ngang gồm 3 bánh chưng">
    <div className="ct-auto-grid">{demo.map((kind,i)=><span key={i} className={`ct-lesson-cell ct-lesson-cell-${i}`}><Food kind={kind}/></span>)}<Hand className="ct-lesson-hand" size={40} aria-hidden="true"/></div>
   </div>
   <p className="ct-quick-goal">Gom đủ món trước khi hết lượt.</p>
   {onUnderstand&&<Button className="ct-intro-start ct-understood" onClick={onUnderstand}>Đã hiểu<Check size={18}/></Button>}
  </div>
 }

 return <div className="ct-instructions ct-illustrated-instructions">
  <p className="ct-game-purpose">Chơi 3 màn lấy đồ ăn, giúp Lộc bày mâm Tết.</p>
  <h2 className="ct-practice-heading">Chạm 1 món,<br/>lấy cả nhóm.</h2>
  <p className="ct-mechanic-note">Không kéo, không xoay, không cần xếp thành hàng.</p>
  <div className="ct-practice" aria-label="Chạm thử, không tính vào màn chơi">
   <strong>{tried?"Đúng rồi! Một chạm lấy được cả 2 món.":"Chạm một món đang sáng để thử"}</strong>
   <div className="ct-practice-grid">{sample.map((kind,i)=>i<2?<Button key={i} variant="secondary" className="ct-practice-tile" aria-label={`Chạm thử món ${i+1}`} onClick={()=>{setTried(true);playGameSound('collect')}} disabled={tried}>{tried?<Check size={30}/>:<Food kind={kind}/>}</Button>:<span className="ct-practice-other" key={i}><Food kind={kind}/></span>)}{!tried&&<Hand size={48} className="ct-practice-hand" aria-hidden="true"/>}{tried&&<span className="ct-practice-earned" aria-hidden="true">+2</span>}</div>
   <p role="status">{tried?"Bạn lấy được 2 món và dùng 1 lượt. Ô trống sẽ tự được lấp bằng món mới.":"Tìm từ 2 món giống nhau sát nhau theo chiều ngang hoặc dọc. Chạm vào một món để lấy cả nhóm."}</p>
   {tried&&<Button variant="secondary" size="32" onClick={()=>setTried(false)}>Thử lại</Button>}
  </div>
  {style!=="wireframe"&&<div className="ct-instruction-companion"><GamePreview mode="goat"/><p><strong>{character.name}</strong>Lấy đủ số món ghi bên dưới trước khi hết lượt để thắng màn này.</p></div>}
  <div className="ct-instruction-step ct-brief-goal"><h3>Mục tiêu màn {round+1} · {config.moves} lượt</h3><div className="ct-instruction-art ct-target-example">{kinds.map(k=><span key={k}><Food kind={k}/><span><strong>{config.goal}</strong><small>{foodQuantity(k,config.goal).replace(/^\d+ /,"")}</small></span></span>)}</div></div>
  <p className="ct-how-reward">Thắng mỗi màn lần đầu: nhận 1 món quà và 40 Lộc. Thắng đủ 3 màn để mở Hộp Lộc.</p>
  <small className="ct-demo-caption">Bản chơi thử · Quà chỉ để minh họa.</small>
  {onStart&&<Button className="ct-intro-start" onClick={onStart}>Chơi màn {round+1}<ArrowRight size={18}/></Button>}
 </div>
}
