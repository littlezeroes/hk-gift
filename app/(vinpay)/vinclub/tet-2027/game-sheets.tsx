"use client"
import { RewardArt } from "./reward-art"
import { GameIcon } from "./game-icon"
import ToyPreview from "./game-preview"
import { Check, Gift, LockKeyhole, Sparkles } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { boxReward, doors, pendingBoxes, type GameState } from "./_game"
import { Food } from "./courtyard-art"
import { ROUND_CONTENT, foodQuantity } from "./game-content"
import { useGameStyle, styleAsset } from "./game-style"
import { ROUND_CONFIG } from "./round-session"

const door=doors[0]

export function ChestSheet({state,opened,onOpen}:{state:GameState;opened:number|null;onOpen:()=>void}) {
  const style=useGameStyle()
  const available=pendingBoxes(state)[0]
  const complete=door.stages.every(s=>state.doneStages.includes(s.id))
  return <div className="ct-sheet-content aw-box-sheet ct-chest-panel">
    {style!=="wireframe"&&<img className="ct-state-title-art" src={styleAsset(style,"chest-title.webp")} alt=""/>}
    <ToyPreview mode="box" opened={opened!==null}/>
    {opened!==null?<><span className="aw-box-caption">QUÀ MINH HỌA · HỘP LỘC {opened-1}</span><h2>{boxReward(opened).label}</h2><p>Đã lưu vào Quà của mình. Đây là quà minh họa, chưa phải voucher hoặc VPoint dùng thật.</p></>:available!==undefined?<><h2>Bạn có một Hộp Lộc!</h2><p>Bạn đã gom đủ 100 Lộc. Mở hộp để xem quà minh họa bên trong. Mỗi hộp chỉ mở một lần.</p><Button data-game-sound="managed" className="ct-stage-detail-action ct-art-button" onClick={onOpen}>Mở Hộp Lộc</Button></>:<><h2>{complete?"Bạn đã mở hết hộp của cửa này":"Thắng 3 màn để mở Hộp Lộc"}</h2><p>{complete?"Quà đã mở được giữ ở đây. Bạn vẫn có thể chơi lại các màn miễn phí.":`Bạn đang có ${state.loc} Lộc. Mỗi màn thắng lần đầu nhận 40 Lộc.`}</p></>}
    {opened===null&&state.openedBoxes.map(level=><div className="ct-inventory" key={level}><Gift size={18}/><span>{boxReward(level).label}</span><Check size={16}/></div>)}
  </div>
}
export function BasketsSheet({done,onStage}:{done:number;onStage:(index:number)=>void}) {
  return <div className="ct-sheet-content aw-level-sheet"><p>Chơi lần lượt từ màn 1 đến màn 3. Màn đã hoàn thành có thể chơi lại miễn phí, không nhận thêm Lộc hoặc quà.</p>{ROUND_CONTENT.map((r,i)=><Button variant="secondary" key={r.title} className="aw-level-row" onClick={()=>onStage(i)}><span className={i<done?"aw-level-earned":""}>{i<done?<Check size={18}/>:i===done?i+1:<LockKeyhole size={16}/>}</span><span><strong>Màn {i+1} · {r.basket}</strong><small>{i<done?"Đã hoàn thành · Chơi lại miễn phí":i===done?`${foodQuantity(r.targets[0],ROUND_CONFIG[i].goal)} + ${foodQuantity(r.targets[1],ROUND_CONFIG[i].goal)}`:`Hoàn thành màn ${i} để mở`}</small></span></Button>)}</div>
}
export function BasketLockedSheet({selected,done,onBag}:{selected:number;done:number;onBag:()=>void}) {
  const earned=selected<done,exhausted=selected===done
  return <div className="ct-sheet-content ct-stage-detail"><Food kind={ROUND_CONTENT[selected].targets[0]}/><h2>{earned?"Màn này đã hoàn thành":exhausted?"Bạn chưa có vé để nhận quà":"Màn này chưa mở"}</h2><p>{earned?`Bạn đã nhận ${door.stages[selected].item}. Chơi lại màn này sẽ không cộng thêm Lộc hoặc quà.`:exhausted?"Bạn vẫn có thể chơi lại các màn đã hoàn thành miễn phí. Vé chỉ dùng khi thắng một màn mới.":`Hoàn thành màn ${selected} trước, rồi chơi màn ${selected+1}. Bạn không cần dùng Lộc để mở màn.`}</p><Button variant="secondary" className="ct-stage-detail-action" onClick={onBag}>{earned?"Xem quà đã nhận":"Về sân nhà"}</Button></div>
}
export function RewardsSheet({state,onFirstBasket}:{state:GameState;onFirstBasket:()=>void}) {
  return <div className="ct-sheet-content ct-gift-collection"><p>{state.items.length?"Quà bạn đã nhận khi thắng các màn chơi.":"Thắng màn 1 để nhận món quà đầu tiên."}</p>
    <div className="ct-gift-grid">{door.stages.map((stage,index)=>{const earned=state.items.includes(stage.item);return <article className={`ct-gift-card rounded-14 ${earned?"ct-gift-earned":"ct-gift-unearned"}`} key={stage.id}><div className="ct-gift-illustration"><RewardArt index={index}/></div><h3>{stage.item}</h3><span className="ct-gift-status">{earned?<><Check size={16}/>Đã nhận</>:<><GameIcon name="lock"/>Thắng màn {index+1}</>}</span></article>})}</div>
    {state.openedBoxes.length>0&&<><h3 className="ct-box-rewards-title">Quà từ Hộp Lộc</h3><div className="ct-gift-grid">{state.openedBoxes.map(level=><article className="ct-gift-card ct-gift-earned rounded-14" key={`box-${level}`}><div className="ct-gift-illustration"><RewardArt index={2}/></div><h3>{boxReward(level).label}</h3><span className="ct-gift-status"><Check size={16}/>Đã nhận · Quà minh họa</span></article>)}</div></>}
    {!state.items.length&&state.turns>0&&<Button className="ct-stage-detail-action ct-art-button" onClick={onFirstBasket}>Chơi màn 1</Button>}
    <div className="ct-total"><Sparkles size={20}/><strong>{state.loc} Lộc</strong><span>đã tích lũy</span></div>
    <small className="ct-demo-caption">Quà minh họa trong bản chơi thử.</small>
  </div>
}
