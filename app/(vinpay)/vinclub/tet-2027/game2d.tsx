"use client"
import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"
import { Check, ChevronLeft, ChevronRight, Flame, Flower2, Gift, RotateCcw, ShoppingBasket, Ticket, X } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { HomeIndicator, StatusBar } from "@vinpay/components/ui/device"
import { assumed, boxReward, doorById, doors, finishStage, getGameState, getServerGameState, initialState, isDoorOpen, levelOf, nextDay, openBox, pendingBoxes, setGameState, streakOf, subscribeGame, suggestedDoor, type DoorId } from "./_game"
import type { Phase } from "./game3d-types"
import GamePanels, { type Panel } from "./game-panels"
import PaintedScene from "./game2d-scene"
function Primary({children,onClick,disabled}:{children:React.ReactNode;onClick:()=>void;disabled?:boolean}){return <Button variant="primary" className="g3-primary" onClick={onClick} disabled={disabled}>{children}</Button>}
function IconButton({label,onClick,children}:{label:string;onClick:()=>void;children:React.ReactNode}){return <Button variant="secondary" className="g3-icon-button" aria-label={label} onClick={onClick}>{children}</Button>}
export default function Game2D(){
  const state=useSyncExternalStore(subscribeGame,getGameState,getServerGameState)
  const [phase,setPhase]=useState<Phase>("lobby")
  const [activeDoor,setActiveDoor]=useState<DoorId>(()=>suggestedDoor(getServerGameState())?.id??doors[0].id)
  const [stageId,setStageId]=useState<string|undefined>()
  const [chosen,setChosen]=useState<readonly string[]>([])
  const [panel,setPanel]=useState<Panel>(null)
  const [message,setMessage]=useState("")
  const [rewardLevel,setRewardLevel]=useState<number|undefined>()
  const [packed,setPacked]=useState<readonly string[]>([])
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
    if(stage.id==="du-day-2")setPacked(nextChosen)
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
  return <div className="g3-preview" data-festival="2027"><DeviceFrameSurface profile="driver-bezel" className="g3-phone-shell"><DeviceFrameSurface profile="driver-display" className="g3-app g2-app" data-tet="2027" data-festival="2027" data-game="2d" data-phase={phase}>
    <div className="g3-mobile-status"><StatusBar os="dynamic-island" transparent/></div>
    <PaintedScene state={state} phase={phase} activeDoor={phase==="lobby"?(suggestion?.id??activeDoor):activeDoor} stage={stage} chosen={chosen} packed={packed} onDoor={start} onPick={pick}/>
    <header className="g3-header px-[var(--vp-space-card-padding)]"><div className="g3-brand"><span>VINCLUB · TẾT 2027</span><h1>Mở Cửa Tết<span>✿</span></h1></div><div className="g3-counters"><Button variant="secondary" onClick={()=>setPanel("season")} aria-label={`Cấp ${levelOf(state.loc)}, xem tiến trình`}><Flower2 size={17}/>Cấp {levelOf(state.loc)}</Button><Button variant="secondary" onClick={()=>setPanel("help")} aria-label={`${state.turns} lượt, xem cách chơi`}><Ticket size={17}/>{state.turns} lượt</Button><Button variant="secondary" onClick={()=>setPanel("season")} aria-label={`Chuỗi ${streakOf(state)} ngày`}><Flame size={17}/>{streakOf(state)}</Button></div></header>
    <div className="g3-tools"><IconButton label="Mở Túi Lộc" onClick={()=>setPanel("bag")}><ShoppingBasket size={22}/>{state.items.length>0&&<Badge className="g3-tool-badge">{state.items.length}</Badge>}</IconButton><IconButton label="Mở vé dự thưởng" onClick={()=>setPanel("codes")}><Ticket size={22}/></IconButton>{phase!=="lobby"&&<IconButton label="Về sảnh" onClick={lobby}><ChevronLeft size={22}/></IconButton>}</div>
    {message&&<div className="g3-message rounded-14" role="status"><span>{message}</span><IconButton label="Đóng thông báo" onClick={()=>setMessage("")}><X size={16}/></IconButton></div>}
    <section className="g3-mission px-[var(--vp-space-card-padding)]" aria-live="polite">
      {phase==="lobby"&&<div className="g3-mission-paper rounded-28"><div><p className="g3-kicker">{state.turns<1?"Hẹn mai lại ghé":suggestion?`Cửa ${suggestion.index} · ${suggestion.name}`:"Hành trình năm cửa"}</p><h2>{state.turns<1?"Hôm nay đã đủ Lộc!":"Mở cửa, nhận Lộc!"}</h2><p>{state.turns<1?"Tiến trình đã lưu. Ngày mai có thêm lượt chơi.":"Mở phong bao, gói một giỏ Tết cho riêng bạn."}</p></div><Primary disabled={!suggestion||state.turns<1} onClick={()=>suggestion&&start(suggestion.id)}>Chơi ngay<ChevronRight size={18}/></Primary></div>}
      {phase==="entering"&&<div className="g3-entering rounded-28" role="status"><Flower2 className="animate-spin" size={20}/>Đang mở cửa {door.name}…</div>}
      {phase==="play"&&stage&&<div className="g3-mission-paper rounded-28"><div><p className="g3-kicker">{door.name} · Màn {door.stages.findIndex(s=>s.id===stage.id)+1}/{door.stages.length}</p><h2>{stage.kind==="find"?`Mở ${stage.need} phong bao`:stage.id==="du-day-2"?"Xếp giỏ Tết nhà bạn":stage.id==="du-day-3"?"Thanh toán giỏ Tết":stage.title}</h2><p>{stage.kind==="find"?"Chạm phong bao để khám phá quyền lợi bên trong.":stage.id==="du-day-2"?"Kéo 3 món bạn thích vào chiếc giỏ phía trước.":stage.task}</p><div className="g3-pick-progress" data-picked={chosen.length}>{Array.from({length:stage.need},(_,i)=><span key={i} className={i<chosen.length?"is-picked":""}>{i<chosen.length?<Check size={18}/>:i+1}</span>)}<strong>{chosen.length}/{stage.need}</strong></div><span className="g3-selection">{chosen.length===stage.need?"Đủ rồi! Đang nhận Lộc…":`Còn ${stage.need-chosen.length} món nữa · Chọn đủ sẽ tự nhận Lộc`}</span></div></div>}
      {phase==="reward"&&<div className="g3-mission-paper g3-reward-card rounded-28"><div><p className="g3-kicker">{stage?`+${assumed.locPerStage} Lộc · Cấp ${levelOf(state.loc)}`:`Hộp Lộc cấp ${rewardLevel}`}</p><h2>{boxWaiting?"Lên cấp! Có thêm Hộp Lộc.":"Lộc đến nhà!"}</h2><p><Check size={16}/>{reward??"Mở hộp để khám phá phần thưởng"}</p><span className="g3-selection">{stage?"Đã thêm vật phẩm vào Túi Lộc.":"Phần thưởng demo theo tệp và hạn mức."}</span></div>{boxWaiting?<Primary onClick={()=>setGameState(current=>openBox(current,rewardLevel!))}>Mở Hộp Lộc<Gift size={18}/></Primary>:<Primary onClick={()=>hasNext?start(activeDoor):lobby()}>{hasNext?"Chơi màn tiếp theo":"Về sảnh"}<ChevronRight size={18}/></Primary>}</div>}
    </section>
    <footer className="g3-footer px-[var(--vp-space-card-padding)]"><span>{phase==="play"?stage?.id==="du-day-2"?"Kéo hoặc chạm món để thêm vào giỏ":"Mở phong bao để nhận quyền lợi":"5 cửa mở theo tuần · 15/01 – 25/02/2027"}</span><Button variant="secondary" size="32" onClick={()=>setPanel("help")}>Cách chơi</Button></footer>
    <div className="g3-home"><HomeIndicator transparent/></div>
    <GamePanels panel={panel} state={state} close={()=>setPanel(null)} onPlay={()=>suggestion&&start(suggestion.id)} openReward={openReward}/>
    <details className="g3-demo"><summary>Demo · ngày {state.day}/{assumed.campaignDays}</summary><div><Button variant="secondary" size="32" onClick={()=>{setGameState(current=>nextDay(current));lobby()}}>Ngày tiếp theo</Button><Button variant="secondary" size="32" onClick={()=>{setGameState(initialState);lobby()}}><RotateCcw size={14}/>Chơi lại</Button></div></details>
  </DeviceFrameSurface></DeviceFrameSurface></div>
}
