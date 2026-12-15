"use client"

import { Check, ChevronRight, Gift, LockKeyhole, Sparkles, Ticket } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { Food, Goat } from "./courtyard-art"
import { doors, doorProgress, isDoorOpen, type GameState } from "./_game"

export const chapterCopy = [
  { title: "Một giỏ Tết đủ đầy", line: "Gom bánh, mứt, trà về nhà.", label: "Sắm Tết", icon: 0 },
  { title: "Lên đường đón Tết", line: "Hành trình mới đang chờ mình.", label: "Lên đường", icon: 2 },
  { title: "Tết là được về nhà", line: "Mở cửa nhà, đón điều bình an.", label: "Về nhà", icon: 5 },
  { title: "Hẹn nhau vui Tết", line: "Thêm tiếng cười cho năm mới.", label: "Vui hội", icon: 3 },
  { title: "Đầu năm đi đâu?", line: "Mang lộc theo những chuyến đi.", label: "Du xuân", icon: 1 },
]
const levelNames = ["Bánh mứt", "Trà đầu năm", "Mâm đủ đầy"]
const rewardIcons = [5, 0, 5]

export default function CourtyardHome({state, selected, onSelect, onStage, onBag, onHelp}: {
  state: GameState
  selected: number
  onSelect: (index:number)=>void
  onStage: (index:number)=>void
  onBag: ()=>void
  onHelp: ()=>void
}) {
  const current = doors[selected], done = doorProgress(state,doors[0]).done
  const unlocked = isDoorOpen(current,state.day)
  const first = selected===0
  const complete = done===3
  return <div className="ct-home-content">
    <section className="ct-home-intro px-[var(--vp-space-card-padding)]">
      <div className="ct-home-heading"><div><div className="ct-eyebrow">TẾT ĐINH MÙI 2027</div><h1>Mở cửa Tết</h1></div><Button variant="secondary" className="ct-home-bag" onClick={onBag} aria-label={`Giỏ Tết, ${state.items.length} vật phẩm`}><Gift size={21}/>{state.items.length>0&&<span className="ct-bag-count">{state.items.length}</span>}</Button></div>
      <p>Qua 5 cửa, gom một năm đủ đầy.</p>
    </section>
    <section className="ct-home-journey px-[var(--vp-space-card-padding)]" aria-label="Chọn cửa Tết">
      <div className="ct-chapter-tabs" role="tablist" aria-label="Năm cửa Tết" onKeyDown={event=>{const key=event.key;if(!["ArrowLeft","ArrowRight","Home","End"].includes(key))return;event.preventDefault();const index=key==="Home"?0:key==="End"?4:(selected+(key==="ArrowRight"?1:4))%5;onSelect(index);document.getElementById(`tet-door-tab-${index}`)?.focus()}}>
        {doors.map((d,i)=><Button key={d.id} variant="secondary" role="tab" id={`tet-door-tab-${i}`} aria-controls="tet-chapter-panel" aria-selected={selected===i} tabIndex={selected===i?0:-1} className={`ct-chapter-tab ${selected===i?"ct-chapter-selected":""} ${doorProgress(state,d).complete?"ct-chapter-finished":""}`} onClick={()=>onSelect(i)}><span className="ct-tab-number">{doorProgress(state,d).complete?<Check size={18}/>:isDoorOpen(d,state.day)?String(i+1).padStart(2,"0"):<LockKeyhole size={16}/>}</span><span className="ct-tab-name">{d.name}</span></Button>)}
      </div>
      <div className={`ct-chapter-card ct-home-chapter-${selected}`} role="tabpanel" id="tet-chapter-panel" aria-labelledby={`tet-door-tab-${selected}`}>
        <div className="ct-chapter-card-top"><span>CỬA {String(selected+1).padStart(2,"0")} / 05</span><span className="ct-chapter-state">{first?complete?<><Check size={11}/> Đã hoàn thành</>:"Đang mở":unlocked?"Sắp có bản chơi":<><LockKeyhole size={10}/> {current.opensOn}</>}</span></div>
        <div className="ct-chapter-hero"><div className="ct-chapter-description"><h2>{chapterCopy[selected].title}</h2><p>{chapterCopy[selected].line}</p></div><div className="ct-home-illustration" aria-hidden="true"><div className="ct-home-sun"/><span className="ct-home-star ct-home-star-a">✦</span><span className="ct-home-star ct-home-star-b">✦</span><Goat className="ct-home-goat"/><Food kind={chapterCopy[selected].icon}/></div></div>
        {first ? <>
          <div className="ct-level-path" aria-label={`Đã xong ${done} trên 3 màn`}>{levelNames.map((name,i)=><Button variant="secondary" key={name} className={`ct-level-stop ${i<done?"ct-level-finished":i===done?"ct-level-current":"ct-level-locked"}`} onClick={()=>onStage(i)} aria-label={`Màn ${i+1}: ${name}, ${i<done?"đã xong":i===done?"chơi tiếp":"chưa mở"}`}><span className="ct-level-disc">{i<done?<Check size={21}/>:i===done?<span>{i+1}</span>:<LockKeyhole size={17}/>}</span><span className="ct-level-label">{name}</span>{i===done&&<span className="ct-level-here">{done===0?"Bắt đầu":"Chơi tiếp"}</span>}</Button>)}</div>
          <div className="ct-chapter-bottom"><span>{complete?<><Check size={14}/> Đã gom đủ 3 giỏ</>:<><Gift size={14}/> Mỗi màn: 40 Lộc + 1 vật phẩm</>}</span><span>{done}/3 màn</span></div>
        </> : <div className="ct-locked-chapter"><LockKeyhole size={20}/><div><strong>{unlocked?"Chưa có trong bản trải nghiệm":"Hẹn mình ngày "+current.opensOn}</strong><p>{unlocked?"Bạn có thể trải nghiệm trọn Cửa Đủ Đầy.":"Cửa mở theo lịch, không cần dùng Lộc để mở."}</p></div></div>}
      </div>
    </section>
    <section className="ct-home-inventory px-[var(--vp-space-card-padding)]">
      <div className="ct-section-heading"><h2>Giỏ Tết của mình</h2><span>{done}/3 món</span></div>
      <Button variant="secondary" className="ct-home-collection" onClick={onBag} aria-label="Xem vật phẩm trong giỏ Tết"><span className="ct-mini-rewards">{doors[0].stages.map((stage,i)=><span className={`ct-mini-reward ${state.doneStages.includes(stage.id)?"ct-mini-earned":""}`} key={stage.id}><Food kind={rewardIcons[i]}/>{state.doneStages.includes(stage.id)?<Check size={10}/>:<LockKeyhole size={10}/>}</span>)}</span><span className="ct-collection-copy"><strong>{done===0?"Món đầu tiên đang chờ":done===3?"Đủ quà cho một cửa Tết!":"Đã mang về "+done+" món Tết"}</strong><small>{done===0?"Thắng màn 1, nhận Phong bao Đủ Đầy":"Vật phẩm và Lộc được lưu trong giỏ"}</small></span><ChevronRight size={17}/></Button>
    </section>
    <section className="ct-home-daily px-[var(--vp-space-card-padding)]">
      <div className="ct-daily-card"><span className="ct-daily-ticket"><Ticket size={20}/></span><div><strong>{state.turns} lượt chơi hôm nay</strong><p>{state.turns===0?"Ngày mới sẽ có thêm 3 lượt.":"Chưa thắng? Chơi lại không mất lượt."}</p></div><Button variant="secondary" size="32" className="ct-daily-help" onClick={onHelp} aria-label="Xem luật lượt chơi">?</Button></div>
    </section>
    {complete&&<section className="ct-home-next px-[var(--vp-space-card-padding)]"><div><Sparkles size={18}/><span><strong>Cửa tiếp theo: Lăn Bánh</strong><small>Mở ngày {doors[1].opensOn} · Một hành trình mới</small></span><Button variant="secondary" size="32" onClick={()=>onSelect(1)}>Xem <ChevronRight size={14}/></Button></div></section>}
  </div>
}
