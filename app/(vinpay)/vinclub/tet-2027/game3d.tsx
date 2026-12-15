"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import dynamic from "next/dynamic"
import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { Check, ChevronLeft, ChevronRight, Flame, Flower2, Gift, LockKeyhole, RotateCcw, ShoppingBasket, Ticket, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"
import { HomeIndicator, StatusBar } from "@vinpay/components/ui/device"
import { assumed, boxReward, codeCount, codeSlots, doorById, doorProgress, doors, earnedCodes, finishStage, freezeWeek, getGameState, getServerGameState, initialState, isDoorOpen, levelOf, locIntoLevel, nextDay, openBox, pendingBoxes, setGameState, streakOf, subscribeGame, suggestedDoor, type DoorId, type GameState } from "./_game"
import { streakBroken } from "./_style"
import type { Phase } from "./game3d-types"

const World = dynamic(()=>import("./game3d-world"),{ssr:false,loading:()=> <div className="g3-loading" role="status"><Flower2 className="animate-spin" size={32}/><p>Đang mở phố hội…</p></div>})
type Panel="bag"|"season"|"codes"|"help"|null
class RenderBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{
  state={failed:false}
  static getDerivedStateFromError(){return{failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
function Primary({children,onClick,disabled}:{children:ReactNode;onClick:()=>void;disabled?:boolean}) {return <Button variant="primary" className="g3-primary" onClick={onClick} disabled={disabled}>{children}</Button>}
function IconButton({label,onClick,children}:{label:string;onClick:()=>void;children:ReactNode}) {return <Button variant="secondary" className="g3-icon-button" aria-label={label} onClick={onClick}>{children}</Button>}
function Panels({panel,state,close,onPlay,openReward}:{panel:Panel;state:GameState;close:()=>void;onPlay:()=>void;openReward:(level:number)=>void}){
  const title=panel==="bag"?"Túi Lộc":panel==="season"?"Tiến trình mùa Tết":panel==="codes"?"Vé dự thưởng":"Cách chơi"
  const earned=earnedCodes(state)
  const items=[...state.items,...state.openedBoxes.map(boxReward).filter(r=>r.kind==="item").map(r=>r.label)]
  return <BottomSheet open={panel!==null} onClose={close} title={title} onBack={close} closeIcon="x" className="g3-sheet" height="hug">
    <div className="g3-panel-content">
      {panel==="bag"&&<><p className="g3-panel-sub">Vật phẩm bạn đã mang về từ các màn chơi.</p>{items.length?<div className="g3-inventory">{items.map(item=><div key={item} className="g3-inventory-item rounded-14"><Gift size={28}/><span>{item}</span><Check size={14}/></div>)}</div>:<div className="g3-empty"><ShoppingBasket size={44} strokeWidth={1.2}/><h3>Chơi màn đầu, nhận món Lộc đầu.</h3><p>Hoàn thành một màn nhận một vật phẩm và {assumed.locPerStage} Lộc.</p><Primary onClick={onPlay}>Mở cửa chơi ngay<ChevronRight size={18}/></Primary></div>}<h3>Voucher đã mở</h3>{state.openedBoxes.filter(n=>boxReward(n).kind==="voucher").map(n=><div className="g3-voucher" key={n}><Ticket size={24}/><span>{boxReward(n).label}</span><Badge>Chưa dùng</Badge></div>)}<p className="g3-panel-sub">Voucher theo tệp và hạn mức. Nội dung Hộp Lộc hiện là dữ liệu demo.</p></>}
      {panel==="season"&&<><div className="g3-season-top"><Flower2 size={32}/><h3>Cấp {levelOf(state.loc)}</h3><strong>{state.loc} Lộc</strong></div><progress className="festival-meter" max={assumed.locPerLevel} value={locIntoLevel(state.loc)} aria-label="Lộc tới cấp sau"/><p className="g3-panel-sub">{locIntoLevel(state.loc)}/{assumed.locPerLevel} Lộc tới cấp sau. Mỗi lần lên cấp nhận một Hộp Lộc.</p>{pendingBoxes(state).map(level=><Button variant="secondary" className="g3-voucher" onClick={()=>openReward(level)} key={level}><Gift size={20}/>Mở Hộp Lộc cấp {level}<ChevronRight size={16}/></Button>)}<div className="g3-milestones">{[10,20,30].map(n=><div key={n} className="rounded-14"><Ticket size={22}/><strong>Cấp {n}</strong><span>{levelOf(state.loc)>=n?"Đã có mã":"1 mã dự thưởng"}</span></div>)}</div><h3>Hành trình năm cửa</h3>{doors.map(d=><div className="g3-progress-row" key={d.id}><span>{d.index}. {d.name}</span><strong>{isDoorOpen(d,state.day)?`${doorProgress(state,d).done}/${d.stages.length} màn`:`Mở ${d.opensOn}`}</strong></div>)}<div className="g3-progress-row"><span><Flame size={15}/> Chuỗi ngày</span><strong>{streakOf(state)} ngày</strong></div>{streakBroken(state)&&<Button variant="secondary" onClick={()=>setGameState(current=>freezeWeek(current))}>Nối lại chuỗi · một lần mỗi tuần</Button>}</>}
      {panel==="codes"&&<><div className="g3-season-top"><Ticket size={32}/><h3>{codeCount(state)}/8 mã</h3></div><p>Quay thưởng ngày 26/02/2027 · 27 giải lớn.</p><div className="g3-code-slots">{codeSlots.map(slot=><div key={slot.id} className={`rounded-14 ${earned[slot.id]?"is-earned":""}`}>{earned[slot.id]?<Check size={19}/>:<LockKeyhole size={17}/>}<span>{slot.condition}</span><small>{earned[slot.id]?"Đã nhận mã":"Chưa đạt"}</small></div>)}</div><p className="g3-panel-sub">1 nhà Vinhomes · 6 xe VinFast · 20 kỳ nghỉ Vinpearl. Không bắt buộc mua hàng. Mã được tích từ tiến trình và hoạt động chơi.</p></>}
      {panel==="help"&&<><h3>Mở cửa. Chọn đồ. Nhận Lộc.</h3><ol><li>Chạm cửa đang mở hoặc nhấn “Chơi hôm nay”.</li><li>Chạm vật phẩm 3D để chọn; chạm lại để bỏ chọn.</li><li>Chọn đủ số lượng, tự nhận {assumed.locPerStage} Lộc và một vật phẩm.</li><li>Lên cấp để mở Hộp Lộc. Mai quay lại chơi tiếp.</li></ol><p>Kéo ngang trong cảnh để nhìn nhẹ sang hai bên. Nút tên dưới vật phẩm cũng chọn được bằng bàn phím.</p><p className="g3-panel-sub">Lượt/ngày, Lộc/màn, điều kiện tuần hợp lệ và nội dung hộp là giả định cho bản thử. Tiến trình chỉ lưu trên thiết bị, không có giao dịch thật.</p></>}
    </div>
  </BottomSheet>
}
export default function Game3D(){
  const state=useSyncExternalStore(subscribeGame,getGameState,getServerGameState)
  const [phase,setPhase]=useState<Phase>("lobby")
  const [activeDoor,setActiveDoor]=useState<DoorId>(()=>suggestedDoor(getServerGameState())?.id??doors[0].id)
  const [stageId,setStageId]=useState<string|undefined>()
  const [chosen,setChosen]=useState<readonly string[]>([])
  const [panel,setPanel]=useState<Panel>(null)
  const [message,setMessage]=useState("")
  const [rewardLevel,setRewardLevel]=useState<number|undefined>()
  const [failed,setFailed]=useState(false)
  const [ready,setReady]=useState(false)
  const [reduced,setReduced]=useState(false)
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null)
  const finishing=useRef(false)
  const stage=doorById[activeDoor].stages.find(s=>s.id===stageId)
  const suggestion=suggestedDoor(state)
  const door=doorById[activeDoor]
  useEffect(()=>{
    const media=matchMedia("(prefers-reduced-motion: reduce)")
    const change=()=>setReduced(media.matches)
    change();media.addEventListener("change",change)
    return()=>{media.removeEventListener("change",change);if(timer.current)clearTimeout(timer.current)}
  },[])
  useEffect(()=>{const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")setPanel(null)};window.addEventListener("keydown",escape);return()=>window.removeEventListener("keydown",escape)},[])
  const lobby=()=>{finishing.current=false;if(timer.current)clearTimeout(timer.current);setPhase("lobby");setChosen([]);setPanel(null);setMessage("")}
  const start=useCallback((id:DoorId)=>{
    const d=doorById[id]
    if(!isDoorOpen(d,state.day)){setMessage(`Cửa ${d.name} mở ngày ${d.opensOn}. Hôm nay hãy chơi cửa ${suggestion?.name??"đang mở"}.`);return}
    if(state.turns<1){setMessage("Đã hết lượt hôm nay. Mai quay lại nhận lượt mới.");return}
    const next=d.stages.find(s=>!state.doneStages.includes(s.id))
    if(!next){setMessage(`Bạn đã hoàn thành cửa ${d.name}. Cửa tiếp theo mở theo lịch tuần.`);return}
    finishing.current=false
    setActiveDoor(id);setStageId(next.id);setChosen([]);setMessage("");setPanel(null);setRewardLevel(undefined);setPhase("entering")
    if(timer.current)clearTimeout(timer.current)
    timer.current=setTimeout(()=>setPhase("play"),reduced?50:1100)
  },[state,suggestion,reduced])
  const pick=useCallback((item:string)=>{
    if(phase!=="play"||!stage||finishing.current)return
    const nextChosen=chosen.includes(item)?chosen.filter(v=>v!==item):chosen.length<stage.need?[...chosen,item]:chosen
    setChosen(nextChosen)
    if(nextChosen.length===stage.need){
      finishing.current=true
      timer.current=setTimeout(()=>{
        const next=finishStage(state,stage.id,stage.item)
        setRewardLevel(pendingBoxes(next).find(n=>!pendingBoxes(state).includes(n)))
        setGameState(next);setPhase("reward");setChosen([])
        finishing.current=false
      },reduced?50:stage.kind==="find"?1200:900)
    }
  },[phase,stage,chosen,state,reduced])
  const boxWaiting=rewardLevel!==undefined&&pendingBoxes(state).includes(rewardLevel)
  const reward=rewardLevel!==undefined&&state.openedBoxes.includes(rewardLevel)?boxReward(rewardLevel).label:stage?.item
  const hasNext=state.turns>0&&door.stages.some(s=>!state.doneStages.includes(s.id))
  const openReward=(level:number)=>{setPanel(null);setRewardLevel(level);setStageId(undefined);setPhase("reward")}
  const failure=<div className="g3-failure"><h2>Thiết bị chưa mở được cảnh 3D.</h2><p>Thử tải lại hoặc dùng trình duyệt có WebGL 2.</p><Button variant="primary" onClick={()=>location.reload()}>Tải lại</Button><a href="?view=illustrated">Mở bản minh hoạ 2D</a></div>
  return <div className="g3-preview" data-festival="2027"><DeviceFrameSurface profile="driver-bezel" className="g3-phone-shell"><DeviceFrameSurface profile="driver-display" className="g3-app" data-tet="2027" data-festival="2027" data-game="3d" data-phase={phase} data-ready={ready}>
    <div className="g3-mobile-status"><StatusBar os="dynamic-island" transparent/></div>
    {failed?failure:<RenderBoundary fallback={failure}><World state={state} phase={phase} activeDoor={activeDoor} stage={stage} chosen={chosen} reduced={reduced} onDoor={start} onPick={pick} onFailure={()=>setFailed(true)} onReady={()=>setReady(true)}/></RenderBoundary>}
    {!ready&&!failed&&<div className="g3-loading g3-warmup" role="status"><Flower2 className="animate-spin" size={30}/><p>Đang dựng sân chơi 3D…</p></div>}
    <header className="g3-header px-[var(--vp-space-card-padding)]"><div className="g3-brand"><span>VINCLUB · TẾT 2027</span><h1>Mở Cửa Tết<span>✿</span></h1></div><div className="g3-counters"><Button variant="secondary" onClick={()=>setPanel("season")} aria-label={`Cấp ${levelOf(state.loc)}, xem tiến trình`}><Flower2 size={17}/>Cấp {levelOf(state.loc)}</Button><Button variant="secondary" onClick={()=>setPanel("help")} aria-label={`${state.turns} lượt, xem cách chơi`}><Ticket size={17}/>{state.turns} lượt</Button><Button variant="secondary" onClick={()=>setPanel("season")} aria-label={`Chuỗi ${streakOf(state)} ngày`}><Flame size={17}/>{streakOf(state)}</Button></div></header>
    <div className="g3-tools"><IconButton label="Mở Túi Lộc" onClick={()=>setPanel("bag")}><ShoppingBasket size={22}/>{state.items.length>0&&<Badge className="g3-tool-badge">{state.items.length}</Badge>}</IconButton><IconButton label="Mở vé dự thưởng" onClick={()=>setPanel("codes")}><Ticket size={22}/></IconButton>{phase!=="lobby"&&<IconButton label="Về sảnh" onClick={lobby}><ChevronLeft size={22}/></IconButton>}</div>
    {message&&<div className="g3-message rounded-14" role="status"><span>{message}</span><IconButton label="Đóng thông báo" onClick={()=>setMessage("")}><X size={16}/></IconButton></div>}
    <section className="g3-mission px-[var(--vp-space-card-padding)]" aria-live="polite">
      {phase==="lobby"&&<div className="g3-mission-paper rounded-28"><div><p className="g3-kicker">{state.turns<1?"Hẹn mai lại ghé":suggestion?`Cửa ${suggestion.index} · ${suggestion.name}`:"Hành trình năm cửa"}</p><h2>{state.turns<1?"Hôm nay đã đủ Lộc!":"Mở cửa, nhận Lộc!"}</h2><p>{state.turns<1?"Tiến trình đã lưu. Ngày mai có thêm lượt chơi.":"Mở phong bao → xếp giỏ Tết → nhận Lộc."}</p></div><Primary disabled={!suggestion||state.turns<1} onClick={()=>suggestion&&start(suggestion.id)}>Chơi ngay<ChevronRight size={18}/></Primary></div>}
      {phase==="entering"&&<div className="g3-entering rounded-28" role="status"><Flower2 className="animate-spin" size={20}/>Đang mở cửa {door.name}…</div>}
      {phase==="play"&&stage&&<div className="g3-mission-paper rounded-28"><div><p className="g3-kicker">{door.name} · Màn {door.stages.findIndex(s=>s.id===stage.id)+1}/{door.stages.length}</p><h2>{stage.kind==="find"?`Mở ${stage.need} phong bao`:stage.id==="du-day-2"?"Xếp giỏ Tết nhà bạn":stage.id==="du-day-3"?"Thanh toán giỏ Tết":stage.title}</h2><p>{stage.kind==="find"?"Chạm phong bao để khám phá quyền lợi bên trong.":stage.id==="du-day-2"?"Kéo 3 món bạn thích vào chiếc giỏ phía trước.":stage.task}</p><div className="g3-pick-progress" data-picked={chosen.length}>{Array.from({length:stage.need},(_,i)=><span key={i} className={i<chosen.length?"is-picked":""}>{i<chosen.length?<Check size={18}/>:i+1}</span>)}<strong>{chosen.length}/{stage.need}</strong></div><span className="g3-selection">{chosen.length===stage.need?"Đủ rồi! Đang nhận Lộc…":`Còn ${stage.need-chosen.length} món nữa · Chọn đủ sẽ tự nhận Lộc`}</span></div></div>}
      {phase==="reward"&&<div className="g3-mission-paper g3-reward-card rounded-28"><div><p className="g3-kicker">{stage?`+${assumed.locPerStage} Lộc · Cấp ${levelOf(state.loc)}`:`Hộp Lộc cấp ${rewardLevel}`}</p><h2>{boxWaiting?"Lên cấp! Có thêm Hộp Lộc.":"Lộc đến nhà!"}</h2><p><Check size={16}/>{reward??"Mở hộp để khám phá phần thưởng"}</p><span className="g3-selection">{stage?"Đã thêm vật phẩm vào Túi Lộc.":"Phần thưởng demo theo tệp và hạn mức."}</span></div>{boxWaiting?<Primary onClick={()=>setGameState(current=>openBox(current,rewardLevel!))}>Mở Hộp Lộc<Gift size={18}/></Primary>:<Primary onClick={()=>hasNext?start(activeDoor):lobby()}>{hasNext?"Chơi màn tiếp theo":"Về sảnh"}<ChevronRight size={18}/></Primary>}</div>}
    </section>
    <footer className="g3-footer px-[var(--vp-space-card-padding)]"><span>{phase==="play"?stage?.id==="du-day-2"?"Kéo đồ vào giỏ · hoặc chạm tên để thêm":"Mở phong bao để nhận quyền lợi":"5 cửa mở theo tuần · 15/01 – 25/02/2027"}</span><Button variant="secondary" size="32" onClick={()=>setPanel("help")}>Cách chơi</Button></footer>
    <div className="g3-home"><HomeIndicator transparent/></div>
    <Panels panel={panel} state={state} close={()=>setPanel(null)} onPlay={()=>suggestion&&start(suggestion.id)} openReward={openReward}/>
    <details className="g3-demo"><summary>Demo · ngày {state.day}/{assumed.campaignDays}</summary><div><Button variant="secondary" size="32" onClick={()=>{setGameState(current=>nextDay(current));lobby()}}>Ngày tiếp theo</Button><Button variant="secondary" size="32" onClick={()=>{setGameState(initialState);lobby()}}><RotateCcw size={14}/>Chơi lại</Button></div></details>
  </DeviceFrameSurface></DeviceFrameSurface></div>
}
