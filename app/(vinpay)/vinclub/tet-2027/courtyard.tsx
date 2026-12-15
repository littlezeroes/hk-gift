"use client"

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
import { Check, Gift, Hand, House, LockKeyhole, Sparkles, Flower2, Trophy } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"
import { HomeIndicator, StatusBar } from "@vinpay/components/ui/device"
import { doors, doorProgress, finishStage, getGameState, getServerGameState, isDoorOpen, setGameState, subscribeGame, pendingBoxes, openBox } from "./_game"
import { adjacent, exchange, matchBoard, swaps, resolveExchange } from "./match-three"
import { collapse, groupAt, teachingBoard, type Board } from "./puzzle-engine"
import { Food, LocCoin } from "./courtyard-art"
import { clearRound, progressKey, readRound, saveRound, tutorialHint, ROUND_CONFIG, MATCH_CONFIG, type RoundSession } from "./round-session"
import { ROUND_CONTENT as rounds, FOOD_NAMES as names, foodQuantity } from "./game-content"
import { RewardArt } from "./reward-art"
import { GameIcon } from "./game-icon"
import { BasketsSheet, BasketLockedSheet, ChestSheet, RewardsSheet } from "./game-sheets"
import MascotStage from "./mascot-stage"
import CampaignMissions from "./campaign-missions"
import HowToPlay from "./how-to-play"
import { usePreviewScale } from "./preview-scale"
import { GameStyleContext, parseGameStyle, styleAsset, type GameStyle } from "./game-style"
import { characterFor } from "./characters"
import StylePicker from "./style-picker"
import { playGameSound, unlockGameAudio, useGameAudio } from "./game-audio"
import ToyPreview from "./game-preview"
import AlipayHome from "./alipay-home"
import ToyGardenHome from "./toy-garden-home"
import LanBanhDoor from "./lan-banh"
const ToyBoard = dynamic(()=>import("./toy-board"),{ssr:false})



const door = doors[0]
const subscribeHydration = () => () => {}
const clientHydrated = () => true
const serverHydrated = () => false

export default function CourtyardGame({ homeVisual, initialStyle="vinyl", appearance }: { homeVisual?: "toy-garden"; initialStyle?: GameStyle; appearance?: "vinclub" } = {}) {
  const [gameStyle,setGameStyle]=useState<GameStyle>(initialStyle)
  const {soundOn,toggleSound}=useGameAudio()
  function selectStyle(style:GameStyle){setGameStyle(style);const url=new URL(window.location.href);url.searchParams.set("style",style);window.history.replaceState(null,"",url)}
  useEffect(()=>{const sync=()=>setGameStyle(parseGameStyle(new URL(window.location.href).searchParams.get("style")));window.addEventListener("popstate",sync);return()=>window.removeEventListener("popstate",sync)},[])
  const previewScale = usePreviewScale(gameStyle!=="wireframe")
  const character=characterFor(gameStyle)
  const hydrated = useSyncExternalStore(subscribeHydration, clientHydrated, serverHydrated)
  useEffect(()=>{
    if(!hydrated||appearance!=="vinclub"||window.parent===window)return
    let cancelled=false
    const send=(progress:number)=>{if(!cancelled)window.parent.postMessage({type:"tet-game:progress",progress},window.location.origin)}
    send(25)
    const typography=document.fonts.ready.then(()=>send(55))
    const images=Array.from(document.querySelectorAll<HTMLImageElement>(".ct-phone img")).map(image=>image.decode().catch(()=>{}))
    Promise.all([typography,...images]).then(()=>{send(85);requestAnimationFrame(()=>requestAnimationFrame(()=>send(100)))})
    return()=>{cancelled=true}
  },[hydrated,appearance])

  const state = useSyncExternalStore(subscribeGame, getGameState, getServerGameState)
  const [phase, setPhase] = useState<"loading" | "home" | "play" | "won" | "lost">("home")
  const [round, setRound] = useState(0)
  const [savedRound, setSavedRound] = useState<RoundSession | null>(() => readRound(getGameState()))
  const [replay, setReplay] = useState(false)
  const [board, setBoard] = useState<Board>([])
  const isMatch3=gameStyle!=="wireframe"
  const [mascotReaction,setMascotReaction]=useState(0)
  const [selectedTile,setSelectedTile]=useState<number|null>(null)
  const gesture=useRef<{index:number;x:number;y:number}|null>(null)
  const ignoreClickUntil=useRef(0)
  const [guideStep,setGuideStep] = useState(-1)
  const [settling,setSettling] = useState(false)
  const [moves, setMoves] = useState(20)
  const [counts, setCounts] = useState<number[]>([0,0,0,0,0])
  const [hint, setHint] = useState<number[]>([])
  const [clearing, setClearing] = useState<number[]>([])
  const [message, setMessage] = useState("")
  const [burst, setBurst] = useState<{kind: number; count: number; index: number} | null>(null)
  const [sheet, setSheet] = useState<"help" | "bag" | "doors" | "stage" | "levels" | "box" | "missions" | "intro" | null>(null)
  const [firstGuide,setFirstGuide]=useState(false)
  const [boardReady,setBoardReady] = useState(false)
  const [boxOpened,setBoxOpened] = useState<number|null>(null)
  const [selectedChapter, setSelectedChapter] = useState(0)
  const [lanBanhOpen, setLanBanhOpen] = useState(false)
  useEffect(() => {
    const sync = () => { const open = new URL(window.location.href).searchParams.get("door") === "lan-banh"; setLanBanhOpen(open); if (open) setSelectedChapter(1) }
    sync(); window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [])
  /* VinClub: home game là Cửa 1 "Tết đủ đầy"; Cửa 2 chưa mở, chạm vào báo đang phát triển. */
  const [devNote, setDevNote] = useState(0)
  useEffect(() => { if (!devNote) return; const t = window.setTimeout(() => setDevNote(0), 2200); return () => window.clearTimeout(t) }, [devNote])
  function selectChapter(index: number) {
    if (index === 1 && new URL(window.location.href).searchParams.get("appearance") === "vinclub") { setDevNote(Date.now()); return }
    setSelectedChapter(index)
    if (index === 1) { setLanBanhOpen(true); const url=new URL(window.location.href);url.searchParams.set("door","lan-banh");window.history.replaceState(null,"",url) }
  }
  const [selectedStage, setSelectedStage] = useState(0)
  const busy = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const burstTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const positions = useRef(new Map<number, {x:number;y:number}>())
  const done = doorProgress(state, door).done
  const targets = rounds[round].targets
  const goal = (isMatch3?MATCH_CONFIG:ROUND_CONFIG)[round].goal
  const guideActive = guideStep >= 0 && guideStep < 2
  const pointed=hint.find(i=>i!==selectedTile)??hint[0]
  const pointer = hint.length ? {x:(pointed%6+.5)/6*100,y:(Math.floor(pointed/6)+.5)/6*100} : null

  function understand(){try{localStorage.setItem("vinclub-match3-play-guide-seen","yes")}catch{}setFirstGuide(false);setSheet(null)}
  function closeSheet(){if(firstGuide){understand();return}setSheet(null)}

  function start(index: number, first = false) {
    const current = getGameState()
    const alreadyWon = current.doneStages.includes(door.stages[index]?.id)
    const nextStage = doorProgress(current, door).done
    if (index < 0 || index > 2 || (!alreadyWon && (current.turns < 1 || index !== nextStage)) || !isDoorOpen(door, current.day)) return
    clearRound(); setSavedRound(null); setReplay(alreadyWon)
    if (timer.current) clearTimeout(timer.current)
    if (burstTimer.current) clearTimeout(burstTimer.current)
    busy.current = false
    positions.current.clear()
    setBoardReady(false);setGuideStep(first?0:-1);setSettling(false)
    setSelectedTile(null);setRound(index); setBoard(isMatch3?matchBoard(rounds[index].targets[0]):teachingBoard(rounds[index].targets)); setMoves((isMatch3?MATCH_CONFIG:ROUND_CONFIG)[index].moves)
    setCounts([0,0,0,0,0]); setClearing([]); setBurst(null)
    setHint(first ? isMatch3?[1,7]:[12,13,14,15,18,19,20,21] : [])
    setMessage(isMatch3?(first?"Chạm món đang được bàn tay chỉ để chọn.":"Lấy đủ hai loại món ghi ở trên trước khi hết lượt."):first ? "Chạm 1 chiếc bánh có bàn tay để lấy cả nhóm đang sáng. Không cần kéo hay xoay." : "Lấy đủ 2 loại món ở trên để thắng. Chạm 1 món trong nhóm giống nhau.")
    setPhase("play")
    if(isMatch3){let seen=false;try{seen=localStorage.getItem("vinclub-match3-play-guide-seen")==="yes"}catch{}if(!seen){setFirstGuide(true);setSheet("help")}}
  }
  useEffect(() => {
    if (phase !== "play" || settling || board.length !== 36 || moves < 1) return
    const session: RoundSession = { version: 1, round, board, moves, counts, guideStep, replay, progress: progressKey(state), day: state.day, mechanic:isMatch3?"match3":undefined }
    saveRound(session)
  }, [phase, settling, round, board, moves, counts, guideStep, replay, state, isMatch3])

  useEffect(() => {
    if (phase === "won") {successRef.current?.focus({preventScroll:true});playGameSound("win")}
    if (phase === "lost") playGameSound("lose")
  }, [phase])

  function resume() {
    const session = readRound(getGameState())
    if (!session) { start(done, done === 0); return }
    positions.current.clear(); setBoardReady(false)
    const migrated=isMatch3&&session.mechanic!=="match3"
    setSelectedTile(null);setRound(session.round); setBoard(isMatch3&&session.mechanic!=="match3"?matchBoard(rounds[session.round].targets[0]):session.board); setMoves(isMatch3?Math.min(session.moves,MATCH_CONFIG[session.round].moves):session.moves); setCounts(session.counts)
    setGuideStep(migrated?-1:session.guideStep); setReplay(session.replay); setSettling(false); busy.current = false
    setHint(migrated?[]:tutorialHint(session.board, session.guideStep,session.mechanic)); setClearing([]); setBurst(null)
    setMessage("Tiếp tục màn đang chơi nhé! Món đã lấy và số lượt đều được giữ lại."); setPhase("play")
    if(isMatch3){let seen=false;try{seen=localStorage.getItem("vinclub-match3-play-guide-seen")==="yes"}catch{}if(!seen){setFirstGuide(true);setSheet("help")}}
  }

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
    if (burstTimer.current) clearTimeout(burstTimer.current)
  }, [])
  useEffect(() => {
    if (!sheet) return
    const previous = document.activeElement as HTMLElement | null
    const dialog = document.querySelector<HTMLElement>('.ct-app [role="dialog"]')
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a, [tabindex="0"]') ?? [])
    focusable()[0]?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheet(null)
      if (event.key !== "Tab") return
      const items = focusable(), first = items[0], last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener("keydown", onKey)
    return () => { document.removeEventListener("keydown", onKey); previous?.focus() }
  }, [sheet])
  useLayoutEffect(() => {
    const next = new Map<number, {x:number;y:number}>()
    boardRef.current?.querySelectorAll<HTMLElement>("[data-tile-id]").forEach(tile => {
      const id = Number(tile.dataset.tileId), y = tile.offsetTop, x=tile.offsetLeft, old = positions.current.get(id)
      if (old !== undefined && (old.y !== y||old.x!==x) && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tile.animate([{transform: `translate(${old.x-x}px,${old.y-y}px)`}, {transform: "translateY(0)"}], {duration: 260, easing: "cubic-bezier(.2,.8,.3,1)"})
      }
      next.set(id,{x,y})
    })
    positions.current = next
  }, [board])

  function performExchange(a:number,b:number) {
    if(busy.current||phase!=="play"||sheet)return
    const result=resolveExchange(board,a,b)
    setSelectedTile(null)
    if(!result){playGameSound("invalid");setMessage("Chưa tạo được hàng 3 món. Bạn không mất lượt; thử nước đổi khác nhé.");return}
    busy.current=true;setSettling(true);setHint([]);setMoves(moves-1)
    const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches
    const next=[...counts];let waveIndex=0
    function finish(){
      setBoard(result!.board);setClearing([]);setCounts(next);setGuideStep(2)
      busy.current=false;setSettling(false)
      if(targets.every(k=>next[k]>=goal)){
        const stage=door.stages[round];if(!replay)setGameState(current=>finishStage(current,stage.id,stage.item))
        clearRound();setSavedRound(null);setPhase("won")
      }else if(moves===1){clearRound();setSavedRound(null);setPhase("lost")}
      else setMessage(result!.shuffled?"Bàn đã tự xếp lại vì hết nước đi. Bạn không mất thêm lượt.":result!.waves.length>1?`Combo ${result!.waves.length} lần! Chỉ dùng 1 lượt. Tiếp tục tìm hàng 3 món nhé.`:"Đã lấy món trong hàng vừa ghép. Tìm nước đổi tiếp theo nhé!")
    }
    function animateWave(){
      const wave=result!.waves[waveIndex];setBoard(wave.board)
      timer.current=setTimeout(()=>{
        setClearing(wave.removed);playGameSound("collect");if(waveIndex>0)setMascotReaction(pulse=>pulse+1)
        for(let k=0;k<5;k++)next[k]=Math.min(720,next[k]+wave.counts[k])
        setCounts([...next]);const kind=wave.counts.findIndex(n=>n>0)
        setBurst({kind,count:wave.removed.length,index:wave.removed[0]})
        if(burstTimer.current)clearTimeout(burstTimer.current)
        burstTimer.current=setTimeout(()=>setBurst(null),900)
        timer.current=setTimeout(()=>{
          setClearing([]);setBoard(wave.next);waveIndex++
          timer.current=setTimeout(()=>waveIndex<result!.waves.length?animateWave():finish(),reduced?0:180)
        },reduced?0:200)
      },reduced?0:160)
    }
    animateWave()
  }
  function pickMatch(index:number){
    if(selectedTile===index){setSelectedTile(null);setMessage("Đã bỏ chọn. Chọn món khác để tìm nước đổi nhé.");playGameSound("tap");return}
    if(guideActive&&!hint.includes(index)){playGameSound("invalid");setMessage("Thử đổi chỗ hai ô đang sáng trước nhé. Bạn chưa mất lượt.");return}
    if(selectedTile===null||!adjacent(selectedTile,index)){
      setSelectedTile(selectedTile===index?null:index);playGameSound("tap")
      setMessage(guideActive?"Giờ chạm ô sáng còn lại để đổi chỗ. Ba chiếc bánh sẽ nằm cùng hàng.":"Đã chọn món. Chạm món cạnh nó để đổi chỗ, hoặc chạm lại để bỏ chọn.")
    }else performExchange(selectedTile,index)
  }

  function pick(index: number) {
    if (busy.current || phase !== "play" || sheet || performance.now()<ignoreClickUntil.current) return
    if(isMatch3){pickMatch(index);return}
    if(guideActive&&!hint.includes(index)) { playGameSound("invalid");setMessage(guideStep===0?"Chạm vào nhóm bánh đang sáng. Các món khác mình gom sau nhé.":"Bước 2/2: Chạm 1 món mứt đang sáng để lấy cả nhóm.");return }
    const group = groupAt(board, index)
    if (group.length < 2) { playGameSound("invalid");setMessage("Món này đứng một mình. Chọn nhóm từ 2 món giống nhau nhé. Bạn chưa mất lượt chạm."); setHint([]); return }
    playGameSound("collect")
    busy.current = true;setSettling(true)
    setHint([]); setClearing(group)
    const kind = board[index].kind, next = [...counts]
    next[kind] += group.length
    setBurst({kind, count: group.length, index})
    if (burstTimer.current) clearTimeout(burstTimer.current)
    burstTimer.current = setTimeout(() => setBurst(null), 900)
    const left = Math.max(0, goal-next[kind])
    setMessage(targets.includes(kind)
      ? `Đã gom ${foodQuantity(kind,group.length)}. ${left ? `Còn ${left} món nữa là đủ loại này.` : "Đã đủ loại này rồi!"}`
      : `Đã dọn ${group.length} món để mở chỗ. Giỏ cần ${targets.map(k=>names[k].toLowerCase()).join(" và ")}.`)
    const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches
    timer.current = setTimeout(() => {
      const nextBoard=collapse(board,group)
      // The first lesson ends with an available pair in newly refilled cells.
      if(guideStep===1&&!nextBoard.some((tile,i)=>tile.kind===0&&groupAt(nextBoard,i).length>=2)) {
        nextBoard[0]={...nextBoard[0],kind:0};nextBoard[1]={...nextBoard[1],kind:0}
      }
      setCounts(next);setMoves(moves-1);setBoard(nextBoard);setClearing([])
      if(targets.every(k=>next[k]>=goal)) {
        const stage=door.stages[round]
        if (!replay) setGameState(current=>finishStage(current,stage.id,stage.item))
        clearRound(); setSavedRound(null)
        busy.current=false;setSettling(false);setPhase("won")
      } else if(moves===1) {
        clearRound(); setSavedRound(null)
        busy.current=false;setSettling(false);setPhase("lost")
      } else {
        if(guideStep>=0&&guideStep<2) {
          const step=guideStep+1;setGuideStep(step)
          const desired=step===1?1:targets.find(k=>next[k]<goal)
          const groups=nextBoard.map((_,i)=>groupAt(nextBoard,i)).filter(g=>g.length>=2)
          const best=groups.filter(g=>nextBoard[g[0]].kind===desired).sort((a,b)=>b.length-a.length)[0]
          setHint(best??[])
          setMessage(step===1?`Đã gom ${foodQuantity(0,next[0])}. Bước 2/2: Chạm 1 món mứt đang sáng.`:desired!==undefined?`Đúng rồi! Giờ tự chọn nhóm để lấy nốt ${foodQuantity(desired,goal-next[desired])}.`:"Giỏ gần đầy rồi!")
        }
        if(reduced){busy.current=false;setSettling(false)}
        else timer.current=setTimeout(()=>{busy.current=false;setSettling(false)},200)
      }
    },reduced?0:230)
  }

  function showStage(index: number) {
    if (!isMatch3 && index === 0 && done === 0 && getGameState().turns > 0) { setSheet("intro"); return }
    if (index < done || (index === done && getGameState().turns > 0)) { start(index, getGameState().doneStages.length === 0); return }
    setSelectedStage(index); setSheet("stage")
  }
  function home() {
    if (timer.current) clearTimeout(timer.current)
    busy.current = false;setSettling(false);setClearing([]);setBurst(null)
    setSelectedTile(null);setSavedRound(readRound(getGameState())); setPhase("home")
  }
  function suggest() {
    if(guideActive)return
    if(isMatch3){
      const options=swaps(board),score=(move:typeof options[number])=>{const swapped=exchange(board,move.a,move.b);return move.match.filter(i=>targets.includes(swapped[i].kind)&&counts[swapped[i].kind]<goal).length}
      const best=options.sort((a,b)=>score(b)-score(a))[0]
      setSelectedTile(null);setHint(best?[best.a,best.b]:[]);setMessage(best?"Đổi chỗ hai ô đang sáng để tạo hàng từ 3 món giống nhau.":"Không còn nước đổi. Bàn sẽ được xếp lại.");return
    }
    const groups = board.map((_, i) => groupAt(board, i)).filter(g => g.length >= 2)
    const best = groups.filter(g => targets.includes(board[g[0]].kind) && counts[board[g[0]].kind] < goal).sort((a,b) => b.length-a.length)[0] ?? groups[0]
    setHint(best ?? []); setMessage(best ? `Chạm vào nhóm ${names[board[best[0]].kind].toLowerCase()} đang sáng để gom ${best.length} món.` : "Chọn nhóm từ 2 món giống nhau để dọn chỗ cho món cần gom.")
  }
  function showChest() { setBoxOpened(null); setSheet("box") }
  function claimBox() {
    const current=getGameState(),level=pendingBoxes(current)[0]
    if(level===undefined)return
    setGameState(openBox(current,level));setBoxOpened(level);playGameSound("chest")
  }
  if (lanBanhOpen) return <GameStyleContext.Provider value={gameStyle}><LanBanhDoor state={state} gameStyle={gameStyle} previewScale={previewScale} onStyle={selectStyle} soundOn={soundOn} onSound={toggleSound} onHome={()=>{setLanBanhOpen(false);setSelectedChapter(0);const url=new URL(window.location.href);url.searchParams.delete("door");window.history.replaceState(null,"",url)}}/></GameStyleContext.Provider>
  return <GameStyleContext.Provider value={gameStyle}><main onClickCapture={event=>{
      const target=(event.target as Element).closest<HTMLElement>('button,a,[role="tab"]')
      if(!target||target.hasAttribute('disabled')||target.dataset.gameSound==='silent'||target.closest('.ct-tile,.ct-baked-mascot-hit,.ct-baked-toy-hit,.ct-practice-tile')||target.dataset.gameSound==='managed')return
      playGameSound('tap')
    }} onPointerDownCapture={unlockGameAudio} onKeyDownCapture={e=>{if(e.key==="Enter"||e.key===" ")unlockGameAudio()}} data-game-style={gameStyle} data-appearance={appearance} className="ct-app" data-tet-prototype="courtyard" data-world="alipay" data-home-visual={homeVisual} data-fixed-frame>
    <StylePicker value={gameStyle} onChange={selectStyle} soundOn={soundOn} onSound={toggleSound}/>
    <div className="ct-frame-mount" style={{width:390*previewScale,height:844*previewScale}}>
    <div className="ct-phone" style={{transform:`scale(${previewScale})`}} data-phase={hydrated ? phase : "loading"}>
      {devNote > 0 && <div className="ct-dev-note" role="status" key={devNote}>Tính năng đang được phát triển</div>}
      <header>
        <div className="ct-status"><StatusBar transparent /></div>
        {phase === "home" ? <nav className="ct-nav ct-home-nav" aria-label="Điều hướng mùa Tết">{appearance === "vinclub" && <Button variant="secondary" size="32" className="ct-vinclub-back ct-icon" aria-label="Quay lại VinClub" onClick={() => { if (window.parent !== window) window.parent.postMessage({ type: "tet-game:close" }, window.location.origin); else window.location.assign("/vinclub-home"); }}><GameIcon name="back" /></Button>}{homeVisual === "toy-garden" ? <span className="tg-season-brand"><strong>VinClub</strong><span>TẾT 2027</span></span> : <span className="ty-season"><Flower2 size={17}/>Tết 2027</span>}<div><Button variant="secondary" size="32" className="ty-resource-counter" onClick={showChest} aria-label={`${state.loc} Lộc, xem Hộp Lộc`}><LocCoin/><strong>{state.loc}</strong><small>Lộc</small></Button><Button variant="secondary" size="32" className="ct-icon ct-audio-toggle" data-game-sound="silent" aria-label={soundOn ? "Tắt âm thanh" : "Bật âm thanh"} aria-pressed={soundOn} onClick={toggleSound}><img className="ct-game-icon" src="/vinclub/tet-2027/icon-speaker-v1.png" alt=""/>{!soundOn && <span className="ct-audio-muted" aria-hidden="true">/</span>}</Button><Button variant="secondary" className="ct-icon" aria-label="Cách chơi" onClick={()=>setSheet("help")}><GameIcon name="info"/></Button></div></nav> : <nav className="ct-nav" aria-label="Điều hướng trò chơi">
          <Button variant="secondary" className="ct-icon" aria-label="Về sân nhà" disabled={settling} onClick={home}><GameIcon name="back"/></Button>
          <Button variant="secondary" size="32" className="ct-icon ct-audio-toggle" data-game-sound="silent" aria-label={soundOn ? "Tắt âm thanh" : "Bật âm thanh"} aria-pressed={soundOn} onClick={toggleSound}><img className="ct-game-icon" src="/vinclub/tet-2027/icon-speaker-v1.png" alt=""/>{!soundOn && <span className="ct-audio-muted" aria-hidden="true">/</span>}</Button><span className="ct-chapter">{replay ? "CHƠI LẠI · " : ""}Màn {round+1} / 3</span>
          <Button variant="secondary" className="ct-icon" aria-label="Cách chơi" onClick={() => setSheet("help")}><GameIcon name="help"/></Button>
        </nav>}
      </header>
      {!hydrated || phase === "loading" ? <section className="ct-loading" aria-live="polite">Đang mở cửa Tết…</section> : phase === "play" ? <>
        <section className="ct-play-intro px-[var(--vp-space-card-padding)]">
          <h1>{(gameStyle==="wireframe"||gameStyle==="bamboo")?rounds[round].title:<><span className="sr-only">{rounds[round].title}</span><img className="ct-round-title-art" src={styleAsset(gameStyle,`round-title-${round}.webp`)} alt=""/></>}</h1>

        </section>
        <section className="ct-game px-[var(--vp-space-card-padding)]" aria-label="Bàn gom món Tết">
          <div className="ct-objective-labels"><span>CÒN THIẾU</span><span>LƯỢT CÒN</span></div><div className="ct-objectives">
            <div className="ct-goals">{targets.map(k => <div className={`ct-goal ${counts[k] >= goal ? "ct-goal-done" : ""}`} key={k}><Food kind={k}/><span><small>{names[k]}</small><strong data-goal={goal} data-collected={Math.min(goal,counts[k])} aria-label={`${names[k]}: ${Math.min(goal,counts[k])} trên ${goal}`}>{counts[k] >= goal ? <Check size={20}/> : `Còn ${Math.max(0,goal-counts[k])}`}</strong></span></div>)}</div>
            <div className={`ct-moves ${moves <= 5 ? "ct-moves-low" : ""}`}><strong data-moves={moves}>{moves}</strong><small>Lượt còn</small></div>
          </div>
          <div className="ct-board-wrap">
            <div data-renderer={gameStyle==="wireframe"?"webgl":"generated-images"} className={`ct-board ${gameStyle==="wireframe"&&boardReady?"aw-board-ready":""} ${guideActive?"ty-guided":""}`} ref={boardRef} aria-busy={settling} data-guide-step={guideStep} data-mechanic={isMatch3?"match3":"blast"}>{board.map((tile,index) => <Button variant="secondary" key={tile.id} data-tile-id={tile.id} data-index={index} data-kind={tile.kind} onPointerDown={event=>{gesture.current={index,x:event.clientX,y:event.clientY}}} onPointerCancel={()=>{gesture.current=null}} onPointerUp={event=>{
              const start=gesture.current;gesture.current=null
              if(!isMatch3||!start||busy.current||sheet)return
              const dx=event.clientX-start.x,dy=event.clientY-start.y
              if(Math.max(Math.abs(dx),Math.abs(dy))<18)return
              const to=start.index+(Math.abs(dx)>Math.abs(dy)?dx>0?1:-1:dy>0?6:-6)
              ignoreClickUntil.current=performance.now()+300
              if(adjacent(start.index,to)&&(!guideActive||(hint.includes(start.index)&&hint.includes(to))))performExchange(start.index,to)
            }} onClick={() => pick(index)} aria-pressed={isMatch3?selectedTile===index:undefined} aria-label={`${names[tile.kind]}, hàng ${Math.floor(index/6)+1}, cột ${index%6+1}`} className={`ct-tile ct-kind-${tile.kind} ${hint.includes(index) ? "ct-hint" : ""} ${selectedTile===index?"ct-selected":""} ${clearing.includes(index) ? "ct-clearing" : ""}`}><Food kind={tile.kind}/></Button>)}{gameStyle==="wireframe"&&<ToyBoard board={board} clearing={clearing} onReady={setBoardReady}/>}</div>
            {guideActive&&pointer&&hint.length>0&&<span className="ty-tap-pointer" style={{left:`${pointer.x}%`,top:`${pointer.y}%`}} aria-hidden="true"><Hand size={32}/></span>}
            {burst && <span key={`${moves}-${burst.index}`} className={`ct-burst ct-burst-${burst.index%6}`} aria-hidden="true"><Food kind={burst.kind}/>+{burst.count}</span>}
          </div>
        </section>
        <section className="ct-companion px-[var(--vp-space-card-padding)]">
          <div className="aw-companion-3d"><ToyPreview mode="goat" reaction={mascotReaction}/></div>
          <div className="ct-speech" role="status">{gameStyle==="wireframe"?<small className="ct-dialogue-speaker">Lộc</small>:guideActive?<strong className="ct-guide-title">{character.name} gợi ý</strong>:<Button variant="secondary" size="32" className="ct-guide-action" onClick={suggest} disabled={settling}><Sparkles size={16}/> Gợi ý</Button>}<span>{gameStyle!=="wireframe"&&message.startsWith("Món này đứng một mình")?"Món đứng lẻ, chưa mất lượt. Chọn nhóm từ 2 món nhé.":message}</span></div>
        </section>
      </> : phase === "home" ? <>
        {homeVisual === "toy-garden" ? <ToyGardenHome state={state} selected={selectedChapter} onSelect={selectChapter} onStage={showStage} onBag={()=>setSheet("bag")} onChest={showChest} onLevels={()=>setSheet("levels")} savedRound={savedRound} onResume={resume}/> : <AlipayHome state={state} selected={selectedChapter} onSelect={selectChapter} onStage={showStage} onBag={()=>setSheet("bag")} onDoors={()=>setSheet("doors")} onChest={showChest} onLevels={()=>setSheet("levels")} onMissions={()=>setSheet("missions")} savedRound={savedRound} onResume={resume}/>}
      </> : phase === "won" ? <>
        {gameStyle!=="wireframe"&&<><img className="ct-state-title-art ct-win-title" src={styleAsset(gameStyle,"win-title.webp")} alt=""/><section className="ct-scene aw-result-scene" aria-label="Dê Lộc chúc mừng bạn"><ToyPreview mode="goat" variant="win"/></section></>}
        <section className="ct-result-intro ct-victory px-[var(--vp-space-card-padding)]" aria-live="polite">
          <div className="ct-victory-confetti" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i}/>)}</div>
          <span className="ct-victory-medal" aria-hidden="true"><Trophy size={38}/></span>
          <span className="ct-result-badge"><Check size={16}/> {round===2&&!replay?"HOÀN THÀNH CỬA ĐỦ ĐẦY":"THÀNH CÔNG"}</span>
          <h1 ref={successRef} tabIndex={-1}>{round===2&&!replay?"Bạn đã thắng cả 3 màn!":`Bạn đã thắng màn ${round+1}!`}</h1>
          <p>{replay?(gameStyle==="wireframe"?"Bạn đã lấy đủ món. Chơi lại không cộng thêm quà.":"Bạn đã lấy đủ món!"):gameStyle==="wireframe"?rounds[round].story:character.win}</p>
          <div className="ct-victory-progress" aria-label={`Đã hoàn thành ${done} trên 3 màn`}>{[0,1,2].map(i=><span key={i} className={i<done?"ct-victory-complete":""}>{i<done&&<Check size={14}/>} Màn {i+1}</span>)}</div>
        </section>
        {gameStyle==="wireframe"&&<section className="ct-scene aw-result-scene" aria-label="Dê Lộc chúc mừng bạn"><ToyPreview mode="goat" variant="win"/></section>}
        <section className="ct-reward px-[var(--vp-space-card-padding)]"><div className="ct-reward-card rounded-28"><span className="ct-reward-icon">{gameStyle==="wireframe"?<Gift size={24}/>:<RewardArt index={round}/>}</span><div><small>{replay ? "QUÀ ĐÃ NHẬN" : "ĐÃ LƯU VÀO TÚI QUÀ"}</small><h2>{door.stages[round].item}</h2><p>{replay ? <>Quà đã có trong Túi quà.<br/>Chơi lại miễn phí.</> : <><strong className="ct-victory-loc">+40 Lộc</strong><span>Đã cộng vào số Lộc của bạn</span></>}</p></div></div></section>
      </> : <section className="ct-lost px-[var(--vp-space-card-padding)]" aria-live="polite">
        {gameStyle!=="wireframe"&&<img className="ct-state-title-art" src={styleAsset(gameStyle,"lose-title.webp")} alt=""/>}<ToyPreview mode="goat" variant="encourage"/><div className="ct-eyebrow">CHƯA ĐỦ MÓN</div><h1>Hết lượt chạm rồi</h1><p>{gameStyle==="wireframe"?<>Bạn còn thiếu {targets.filter(k=>counts[k]<goal).map(k=>foodQuantity(k,goal-counts[k])).join(" và ")}. Thử ưu tiên nhóm món này ở lần chơi tiếp nhé.</>:character.lost}</p><div className="ct-loss-targets">{targets.filter(k=>counts[k]<goal).map(k=><div key={k}><Food kind={k}/><strong>Còn {goal-counts[k]}</strong><small>{names[k]}</small></div>)}</div><span>Chơi lại miễn phí · Không trừ vé</span>
      </section>}
      {phase!=="home"&&<footer className="ct-footer px-[var(--vp-space-card-padding)]">
        {phase === "play" ? <div className="ct-play-footer"><span>{guideActive?"Làm theo bàn tay đang chỉ nhé":"Đổi chỗ, ghép hàng từ 3 món"}</span><Button variant="secondary" size="32" onClick={suggest} disabled={settling||guideActive}><Sparkles size={16}/> Gợi ý</Button></div> : phase === "won" ? <Button className="ct-cta" onClick={round===2&&!replay&&pendingBoxes(state).length?showChest:home}>{round===2&&!replay&&pendingBoxes(state).length?"Mở quà Tết":"Về sân nhà"} {round===2&&!replay?<Gift size={18}/>:<House size={18}/>}</Button> : phase === "lost" ? <Button className="ct-cta" onClick={() => start(round)}>Chơi lại màn này</Button> : null}
        <HomeIndicator transparent/>
      </footer>}

      <BottomSheet className={`ct-game-sheet ct-sheet-${sheet??"closed"}`} open={sheet!==null} onClose={closeSheet} title={sheet==="intro"?"Hướng dẫn chơi":sheet==="missions"?"Nhiệm vụ Tết":sheet==="levels"?"Chọn màn chơi":sheet==="box"?"Hộp Lộc của mình":sheet === "help" ? "Cách chơi" : sheet === "bag" ? "Quà của mình" : sheet === "stage" ? `Màn ${selectedStage+1} · ${rounds[selectedStage].basket}` : "5 cửa, một mùa Tết"} headerRight={firstGuide?undefined:<Button variant="secondary" className="ct-icon" aria-label="Đóng" onClick={closeSheet}><GameIcon name="close"/></Button>}>
        {sheet === "intro" ? <HowToPlay onStart={()=>{setSheet(null);start(0,true)}}/> : sheet === "missions" ? <CampaignMissions/> : sheet === "box" ? <ChestSheet state={state} opened={boxOpened} onOpen={claimBox}/> : sheet === "levels" ? <BasketsSheet done={done} onStage={i=>{setSheet(null);showStage(i)}}/> : sheet === "help" ? <HowToPlay round={phase==="play"?round:0} onUnderstand={understand}/> : sheet === "stage" ? <BasketLockedSheet selected={selectedStage} done={done} onBag={()=>setSheet(selectedStage<done?"bag":null)}/> : sheet === "bag" ? <RewardsSheet state={state} onFirstBasket={()=>showStage(0)}/> : <div className="ct-sheet-content"><p>Mỗi cửa là một trải nghiệm Tết. Cửa Đủ Đầy hiện có 3 màn để bạn chơi thử.</p>{doors.map((d,i)=><Button variant="secondary" className={`ty-door-row ${selectedChapter===i?"ty-door-selected":""}`} key={d.id} onClick={()=>{setSelectedChapter(i);setSheet(i===0?"levels":null)}}><span className="ct-door-number">0{d.index}</span><span><strong>{d.name}</strong><small>{i===0?`${done}/3 màn · Chọn màn chơi`:isDoorOpen(d,state.day)?"Chưa có bản chơi":`Mở ${d.opensOn}`}</small></span>{i===0?<House size={18}/>:<LockKeyhole size={16}/>}</Button>)}</div>}
      </BottomSheet>
    </div>
    </div>
    {isMatch3&&<MascotStage style={gameStyle} phase={phase} reaction={mascotReaction}/>}
  </main></GameStyleContext.Provider>
}
