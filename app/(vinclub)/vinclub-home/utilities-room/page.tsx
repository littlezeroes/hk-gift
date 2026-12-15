"use client";
/* Iteration room · Tiện ích. Layout follows Design Engine: left = controls (options / sliders), centre = the real Tiện ích
   screen (live tune via postMessage "wallet-tune"), bottom dock = tools (interact / region comment / reload / save round),
   right = Round 1, 2, 3… history. Each round stores the config; region comments belong to a round and are saved to
   iteration-data/utilities.json (API /api/iteration-room/utilities) so the AI reads and fixes them. */
import "./room.css";
import "../../vsp-tokens.css";
import "../visual-10/red-shader.css";
import {HomeBottomBar} from "@vsp-dls/home-bottom-bar";
import {HomeQrMark} from "@vsp-dls/home-qr-mark";
import {HomeIcon,HomeSolidIcon,DashboardSquareIcon,DashboardSquareSolidIcon,ShoppingBagIcon,ShoppingBagSolidIcon,VoucherIcon,VoucherSolidIcon} from "../december/source-icons";
import {FluidSurface} from "../visual-10/fluid-surface";
import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import {Check,Copy,MessageSquarePlus,MousePointer2,PanelLeftClose,PanelLeftOpen,PanelRightClose,PanelRightOpen,RotateCcw,Save,Trash2,X} from "lucide-react";
import {WALLET_LAYOUTS,WALLET_SKINS,WALLET_TUNE_DEFAULTS,type WalletLayout,type WalletSkin,type WalletTune} from "@vinpay-app/ui-templates/sumeria/vsp/leather-wallet";
import {WALLET_SCHEMES,schemeById} from "@vinpay-app/ui-templates/sumeria/vsp/wallet-schemes";
import {OLD_SCENE_STYLES,SCENE_STYLES,type SceneStyle} from "@vinpay-app/ui-templates/sumeria/vsp/scheme-bg";
import type {Room,RoomComment,RoomOp,RoomRect,RoomRound} from "@core-app/api/iteration-room/[room]/route";

const ROOM="utilities";
const API=`/api/iteration-room/${ROOM}`;
const SCREEN="/ui-templates/sumeria/vsp?host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light&tier=V%C3%A0ng";
const W=393,H=852;

type Design="noir"|"pearl";
type Glass={blur:number;clarity:number};
type WalletState=""|"new"|"inactive";
const STATES:{id:WalletState;label:string}[]=[{id:"",label:"Đang dùng"},{id:"new",label:"Số dư 0"},{id:"inactive",label:"Chưa kích hoạt"}];
/* Per-service state for the Dịch vụ section: true = đã dùng, false = người mới. */
type ServiceKey="bill"|"ins"|"loan"|"train";
const SERVICES:{id:ServiceKey;label:string}[]=[{id:"bill",label:"Hóa đơn"},{id:"ins",label:"Bảo hiểm"},{id:"loan",label:"Vay tiền mặt"},{id:"train",label:"Vé tàu"}];
const ALL_USED:Record<ServiceKey,boolean>={bill:true,ins:true,loan:true,train:true};
type SvcStyle="bento"|"live"|"metal"|"glass"|"line"|"emboss"|"stamp";
const SVC_STYLES:{id:SvcStyle;label:string}[]=[{id:"bento",label:"Bento vật thể lớn"},{id:"live",label:"Giấy + số liệu"},{id:"metal",label:"Kim loại + kính vàng"},{id:"glass",label:"Kính mờ viền sáng"},{id:"line",label:"Nét vàng tự vẽ"},{id:"emboss",label:"Dập nổi"},{id:"stamp",label:"Tem / dấu mộc"}];
type Config={barIcons?:boolean;svcStyle?:SvcStyle;free?:boolean;services?:Record<ServiceKey,boolean>;design:Design;layout?:WalletLayout;shell?:Record<Design,boolean>;pocketActions?:boolean;lightLook?:LightLook;lightCard?:LightCard;lightBg?:LightBg;state?:WalletState;schemes:Record<Design,string>;scenes:Record<Design,SceneStyle|"">;glassColors:Record<Design,string>;glass:Record<Design,Glass>;skins:Record<Design,WalletSkin>};
/* Chosen: light = Option 2, dark = Option 3. Switching theme switches the layout with it. */
const LAYOUT_FOR:Record<Design,WalletLayout>={pearl:"bottom",noir:"colors-bottom"};
type LightLook="locked"|"clear"|"champagne"|"gold"|"ocean";
const LIGHT_LOOKS:[LightLook,string][]=[["locked","Đã khóa"],["clear","Kính trong"],["champagne","Champagne"],["gold","Nút vàng"],["ocean","Nút Deep Ocean"]];
type LightCard="locked"|"pearl"|"platinum"|"champagne"|"wine"|"ocean";
const LIGHT_CARDS:[LightCard,string][]=[["locked","Cũ · trắng vân"],["pearl","Ngọc trai · ĐÃ KHÓA"],["platinum","Platinum"],["champagne","Champagne gold"],["wine","Đỏ rượu vang"],["ocean","Deep Ocean"]];
type LightBg="locked"|"ivory"|"pearl"|"champagne"|"mist"|"blush";
const LIGHT_BGS:[LightBg,string][]=[["locked","Cũ · vàng gold"],["ivory","Ngà trơn"],["pearl","Xám ngọc trai"],["champagne","Champagne toả sáng"],["mist","Sương Deep Ocean · ĐÃ KHÓA"],["blush","Hồng rượu nhạt"]];
const DEFAULT:Config={barIcons:false,lightCard:"pearl",lightBg:"mist",pocketActions:true,design:"pearl",layout:"bottom",shell:{pearl:true,noir:true},state:"",schemes:{pearl:"l6",noir:"d11"},scenes:{pearl:"gold-image" as SceneStyle,noir:"beam"},glassColors:{pearl:"#ffffff",noir:"#000000"},glass:{pearl:{blur:34,clarity:84},noir:{blur:34,clarity:50}},skins:{pearl:"plain",noir:"plain"}};
const GLASS_SWATCHES:Record<Design,{label:string;value:string}[]>={
 pearl:[{label:"Trắng",value:"#ffffff"},{label:"Trắng ngà",value:"#fbf7ef"},{label:"Bạc",value:"#e4e7eb"},{label:"Champagne nhạt",value:"#f6ecd9"},{label:"Xám khói",value:"#c9ced5"}],
 noir:[{label:"Kính đen",value:"#000000"},{label:"Than",value:"#1a1a1c"},{label:"Graphite",value:"#2a2a2e"},{label:"Đồng tối",value:"#2b2219"},{label:"Xanh đêm",value:"#101827"}],
};
/* "gold-image" = the machined gold field as the page (handled in the Tiện ích client). */
const SCENES=[{id:"card-tint" as SceneStyle,label:"Theo màu thẻ (gen)"},{id:"gold-image" as SceneStyle,label:"Vàng gold (theo màu thẻ)"},...OLD_SCENE_STYLES,...SCENE_STYLES];
const tuneOf=(c:Config,d:Design=c.design):WalletTune=>({...WALLET_TUNE_DEFAULTS[d],scheme:c.schemes[d],scene:d==="pearl"&&(c.lightBg??"mist")!=="locked"?("" as SceneStyle):c.scenes[d],bar:"flat",blur:c.glass[d].blur,clarity:c.glass[d].clarity,walletSkin:c.skins[d],glassColor:c.glassColors[d],layout:c.layout??"current",noShell:!(c.shell??DEFAULT.shell!)[d],noTuck:!!c.free,actionsOnPocket:c.pocketActions!==false});
const summary=(c:Config)=>{const d=c.design;return `${WALLET_LAYOUTS.find(l=>l.id===(c.layout??"current"))?.label}${c.state?` · ${STATES.find(x=>x.id===c.state)?.label}`:""} · ${d==="noir"?"Tối":"Sáng"} · ${schemeById(c.schemes[d])?.label??c.schemes[d]} · nền ${SCENES.find(s=>s.id===c.scenes[d])?.label??"trơn"} · mờ ${c.glass[d].blur}px · trong ${Math.round(c.glass[d].clarity*100)}%`};
const uid=()=>Math.random().toString(36).slice(2,10);
const time=(iso:string)=>new Date(iso).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"});
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b);

/* ---------- data ---------- */
function useRoom(){
 const [room,setRoom]=useState<Room>({room:ROOM,rounds:[]});
 const [error,setError]=useState("");
 useEffect(()=>{fetch(API,{cache:"no-store"}).then(r=>r.json()).then(setRoom).catch(()=>setError("Không đọc được dữ liệu room"))},[]);
 const send=useCallback(async(op:RoomOp)=>{try{const r=await fetch(API,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(op)});if(!r.ok)throw new Error();setRoom(await r.json());setError("");return true}catch{setError("Chưa lưu được, thử lại");return false}},[]);
 return {room,send,error};
}

/* ---------- centre: real screen ---------- */
function Device({config,reload,mode,comments,active,onRegion,draft}:{config:Config;reload:number;mode:"play"|"comment";comments:RoomComment[];active:string|null;onRegion:(rect:RoomRect,anchor:{x:number;y:number})=>void;draft:RoomRect|null}){
 const frame=useRef<HTMLIFrameElement>(null);
 const [flowOpen,setFlowOpen]=useState(false);
 const [hostTab,setHostTab]=useState("Tiện ích");
 useEffect(()=>{const on=(e:MessageEvent)=>{if(e.source===frame.current?.contentWindow&&e.data?.type==="vinpay:flow")setFlowOpen(Boolean(e.data.open))};addEventListener("message",on);return()=>removeEventListener("message",on)},[]);
 const stage=useRef<HTMLDivElement>(null);
 const [scale,setScale]=useState(.8);
 const tune=tuneOf(config);
 const latest=useRef(tune);latest.current=tune;
 // eslint-disable-next-line react-hooks/exhaustive-deps
 const url=useMemo(()=>`${SCREEN}&walletDesign=${config.design}${config.state?`&state=${config.state}`:""}&uw=${SERVICES.filter(x=>(config.services??ALL_USED)[x.id]).map(x=>x.id).join(",")||"none"}&us=${config.svcStyle??"live"}&ll=${config.lightLook??"locked"}&lc=${config.lightCard??"pearl"}&lb=${config.lightBg??"mist"}&tune=${encodeURIComponent(JSON.stringify(latest.current))}`,[config.lightLook,config.lightCard,config.lightBg,config.design,config.state,JSON.stringify(config.services),config.svcStyle,reload]);
 const post=useCallback(()=>frame.current?.contentWindow?.postMessage({type:"wallet-tune",tune:latest.current},window.location.origin),[]);
 // eslint-disable-next-line react-hooks/exhaustive-deps
 useEffect(()=>{post()},[JSON.stringify(tune)]);
 useEffect(()=>{const ready=(e:MessageEvent)=>{if(e.origin===location.origin&&e.source===frame.current?.contentWindow&&e.data?.type==="wallet-tune-ready")post()};addEventListener("message",ready);return()=>removeEventListener("message",ready)},[post]);
 useEffect(()=>{const el=stage.current;if(!el)return;const fit=()=>{const cs=getComputedStyle(el);const h=el.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),w=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);setScale(Math.min(1,h/H,w/W))};fit();const ro=new ResizeObserver(fit);ro.observe(el);return()=>ro.disconnect()},[]);
 /* Region tool: drag a box on the device (coordinates stored as 0..1 of the screen). */
 const box=useRef<HTMLDivElement>(null);
 const [drag,setDrag]=useState<{x0:number;y0:number;x:number;y:number}|null>(null);
 const at=(e:React.PointerEvent)=>{const r=box.current!.getBoundingClientRect();return {x:Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))}};
 const rectOf=(d:{x0:number;y0:number;x:number;y:number}):RoomRect=>({x:Math.min(d.x0,d.x),y:Math.min(d.y0,d.y),w:Math.abs(d.x-d.x0),h:Math.abs(d.y-d.y0)});
 const up=(e:React.PointerEvent)=>{if(!drag)return;const r=rectOf(drag);setDrag(null);const small=r.w<.03||r.h<.02;const rect=small?{x:Math.max(0,drag.x0-.08),y:Math.max(0,drag.y0-.03),w:.16,h:.06}:r;const b=box.current!.getBoundingClientRect();onRegion(rect,{x:b.left+(rect.x+rect.w)*b.width,y:b.top+(rect.y+rect.h)*b.height});void e};
 const shown=drag?rectOf(drag):draft;
 return <div className="ir-stage" ref={stage}>
  <div className="ir-device" style={{width:W*scale,height:H*scale}}>
   <div className="ir-device-inner" style={{width:W,height:H,transform:`scale(${scale})`}}>
    <iframe ref={frame} key={url} title="Tiện ích" src={url} onLoad={post} hidden={hostTab!=="Tiện ích"}/>
    {hostTab==="Mua sắm"&&<iframe title="Mua sắm" src="http://localhost:3340/vinclub-home?menus=1&launch=0&tab=events"/>} {/* dls-allow: app-origin-source — app Mua sắm là repo khác (cổng 3340), không nằm trong prototype này */}
    {hostTab==="Trang chủ"&&<iframe title="Trang chủ" src={`/vinclub-home/visual-10?visual=V15&layout=2&bar=${(config.barIcons??false)?"icons":"labels"}`}/>}
    {/* Same bottom bar as Home V15, Tiện ích selected. */}
    <div className="ir-bottombar gold-red-shader" hidden={flowOpen||hostTab==="Trang chủ"}><HomeBottomBar look={(config.barIcons??false)?"icons":"labels"} homeIndicator="auto" value={hostTab} onChange={(v:string)=>setHostTab(v==="Trang chủ"||v==="Tiện ích"||v==="Mua sắm"?v:hostTab)} items={[
     {value:"Trang chủ",label:"Trang chủ",icon:<HomeIcon/>,activeIcon:<HomeSolidIcon/>},
     {value:"Tiện ích",label:"Tiện ích",icon:<DashboardSquareIcon/>,activeIcon:<DashboardSquareSolidIcon/>},
     {value:"Mua sắm",label:"Mua sắm",icon:<ShoppingBagIcon/>,activeIcon:<ShoppingBagSolidIcon/>},
     {value:"VinCare",label:"VinCare",icon:<VoucherIcon/>,activeIcon:<VoucherSolidIcon/>},
    ]} mainItem={{icon:<HomeQrMark labels={["VinPay","VPoint"]}/>,background:<FluidSurface tone="blackgold"/>,style:{"--qr-key-black":"var(--color-grey-1000)","--qr-black-gold":"var(--vinclub-primary-gold)"} as React.CSSProperties,accessibilityLabel:"Quét QR",onPress:()=>{}}}/></div>
   </div>
   <div ref={box} className="ir-overlay" data-mode={mode} onPointerDown={e=>{if(mode!=="comment")return;e.currentTarget.setPointerCapture(e.pointerId);const p=at(e);setDrag({x0:p.x,y0:p.y,x:p.x,y:p.y})}} onPointerMove={e=>{if(drag){const p=at(e);setDrag(d=>d&&{...d,x:p.x,y:p.y})}}} onPointerUp={up} onPointerCancel={()=>setDrag(null)}>
    {comments.map((c,i)=><span key={c.id} className="ir-pin" data-status={c.status} data-active={active===c.id||undefined} style={{left:`${c.rect.x*100}%`,top:`${c.rect.y*100}%`,width:`${c.rect.w*100}%`,height:`${c.rect.h*100}%`}}><b>{i+1}</b></span>)}
    {shown&&<span className="ir-pin ir-pin-draft" style={{left:`${shown.x*100}%`,top:`${shown.y*100}%`,width:`${shown.w*100}%`,height:`${shown.h*100}%`}}/>}
   </div>
  </div>
 </div>;
}

/* ---------- left: controls ---------- */
function Controls({config,set}:{config:Config;set:(c:Config)=>void}){
 const d=config.design;
 const patch=(key:"schemes"|"scenes"|"glassColors"|"glass"|"skins",value:unknown)=>set({...config,[key]:{...config[key],[d]:value}} as Config);
 const g=config.glass[d];
 const schemes=WALLET_SCHEMES.filter(s=>s.dark===(d==="noir"));
 return <aside className="ir-left" aria-label="Điều khiển">
  <div className="ir-heading">Điều khiển</div>
  <div className="ir-field"><span>Giao diện · {d==="noir"?"thẻ kim loại":"thẻ bạc"}</span><div className="ir-seg">{(["pearl","noir"] as const).map(x=><button key={x} type="button" aria-pressed={d===x} onClick={()=>set({...config,design:x,layout:LAYOUT_FOR[x]})}>{x==="pearl"?"Sáng":"Tối"}</button>)}</div></div>
  {/* One layout: light = Option 2 (silver main card), dark = Option 3 (metal cards); it follows Giao diện. */}
  {d==="pearl"&&<label className="ir-field"><span>Nền trang · Sáng</span><select value={config.lightBg??"mist"} onChange={e=>set({...config,lightBg:e.target.value as LightBg})}>{LIGHT_BGS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>}
   {d==="pearl"&&<label className="ir-field"><span>Thẻ Tài khoản chính · Sáng</span><select value={config.lightCard??"pearl"} onChange={e=>set({...config,lightCard:e.target.value as LightCard})}>{LIGHT_CARDS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>}
   {d==="pearl"&&<label className="ir-field"><span>Nút thao tác · Sáng</span><select value={config.lightLook??"locked"} onChange={e=>set({...config,lightLook:e.target.value as LightLook})}>{LIGHT_LOOKS.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>}
  <div className="ir-field"><span>Trạng thái ví</span><div className="ir-seg ir-seg-tight">{STATES.map(x=><button key={x.id||"on"} type="button" aria-pressed={(config.state??"")===x.id} onClick={()=>set({...config,state:x.id})}>{x.label}</button>)}</div></div>
   <details className="ir-more"><summary className="ir-heading ir-heading-sub" style={{cursor:"pointer"}}>Tuỳ chỉnh khác</summary>
  <div className="ir-field"><span>Bottom bar</span><div className="ir-seg">{([[false,"Có label"],[true,"Chỉ icon"]] as const).map(([v,l])=><button key={l} type="button" aria-pressed={(config.barIcons??false)===v} onClick={()=>set({...config,barIcons:v})}>{l}</button>)}</div></div>
  <div className="ir-field"><span>Vỏ ví</span><div className="ir-seg">{([[true,"Có"],[false,"Không"]] as const).map(([v,l])=><button key={l} type="button" aria-pressed={(config.shell??DEFAULT.shell!)[d]===v} onClick={()=>set({...config,shell:{...(config.shell??DEFAULT.shell!),[d]:v}})}>{l}</button>)}</div></div>
  <div className="ir-field"><span>Nút thao tác</span><div className="ir-seg">{([[false,"Trên thẻ"],[true,"Mặt trước ví"]] as const).map(([v,l])=><button key={l} type="button" disabled={v&&!(config.shell??DEFAULT.shell!)[d]} title={v&&!(config.shell??DEFAULT.shell!)[d]?"Cần bật Vỏ ví":undefined} aria-pressed={!!config.pocketActions===v} onClick={()=>set({...config,pocketActions:v})}>{l}</button>)}</div></div>
  <label className="ir-field"><span>Phối màu</span><select value={config.schemes[d]} onChange={e=>patch("schemes",e.target.value)}>{schemes.map(s=><option key={s.id} value={s.id}>{s.id.toUpperCase()} · {s.label}</option>)}</select></label>
  <div className="ir-field"><span>Màu kính</span><div className="ir-swatches">{GLASS_SWATCHES[d].map(c=><button type="button" key={c.value} title={c.label} aria-label={c.label} aria-pressed={config.glassColors[d]===c.value} style={{background:c.value}} onClick={()=>patch("glassColors",c.value)}/>)}<label className="ir-color" title="Màu tuỳ chọn"><input type="color" value={config.glassColors[d]} onChange={e=>patch("glassColors",e.target.value)}/></label></div></div>
  <label className="ir-field"><span>Nền trang</span><select value={config.scenes[d]} onChange={e=>patch("scenes",e.target.value)}><option value="">{d==="noir"?"Đen trơn 100%":"Trơn"}</option>{SCENES.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
  <label className="ir-field"><span>Nền của ví</span><select value={config.skins[d]} onChange={e=>patch("skins",e.target.value as WalletSkin)}>{WALLET_SKINS.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
  <label className="ir-range"><span>Độ mờ kính<b>{g.blur}px</b></span><input type="range" min={0} max={48} value={g.blur} onChange={e=>patch("glass",{...g,blur:Number(e.target.value)})}/></label>
  <label className="ir-range"><span>Độ trong của ví<b>{Math.round(g.clarity*100)}%</b></span><input type="range" min={0} max={100} value={Math.round(g.clarity*100)} onChange={e=>patch("glass",{...g,clarity:Number(e.target.value)/100})}/></label>
  {/* Dịch vụ: a separate section — each service toggles between người mới and đã dùng. */}
  <div className="ir-heading ir-heading-sub">Dịch vụ</div>
  <label className="ir-field"><span>Style minh hoạ</span><select value={config.svcStyle??"live"} onChange={e=>set({...config,svcStyle:e.target.value as SvcStyle})}>{SVC_STYLES.map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
  <div className="ir-field"><div className="ir-seg">{([["new","Tất cả mới"],["used","Tất cả đã dùng"]] as const).map(([v,l])=><button key={v} type="button" aria-pressed={SERVICES.every(x=>(config.services??ALL_USED)[x.id]===(v==="used"))} onClick={()=>set({...config,services:{bill:v==="used",ins:v==="used",loan:v==="used",train:v==="used"}})}>{l}</button>)}</div></div>
  {SERVICES.map(x=><div className="ir-field ir-row" key={x.id}><span>{x.label}</span><div className="ir-seg ir-seg-tight">{([[false,"Mới"],[true,"Đã dùng"]] as const).map(([v,l])=><button key={l} type="button" aria-pressed={(config.services??ALL_USED)[x.id]===v} onClick={()=>set({...config,services:{...(config.services??ALL_USED),[x.id]:v}})}>{l}</button>)}</div></div>)}
   </details>
  <button type="button" className="ir-btn ir-btn-ghost" onClick={()=>set({...DEFAULT,design:d,layout:LAYOUT_FOR[d]})}><RotateCcw size={14}/>Về mặc định</button>
 </aside>;
}

/* ---------- right: rounds ---------- */
const aiText=(r:RoomRound)=>[`# Iteration room · Tiện ích · Round ${r.n}${r.label?` · ${r.label}`:""}`,`File: iteration-data/${ROOM}.json (round id ${r.id})`,`Cấu hình: ${summary(r.config as Config)}`,"",...r.comments.map((c,i)=>`${i+1}. [${c.status==="done"?"đã sửa":"cần sửa"}] vùng x${Math.round(c.rect.x*W)} y${Math.round(c.rect.y*H)} ${Math.round(c.rect.w*W)}×${Math.round(c.rect.h*H)}px (khung ${W}×${H}): ${c.text}`)].join("\n");

function Rounds({room,selected,dirty,onSelect,send,focus,setFocus}:{room:Room;selected:string|null;dirty:boolean;onSelect:(r:RoomRound)=>void;send:(op:RoomOp)=>Promise<boolean>;focus:string|null;setFocus:(id:string|null)=>void}){
 const [copied,setCopied]=useState<string|null>(null);
 const copy=async(r:RoomRound)=>{try{await navigator.clipboard.writeText(aiText(r));setCopied(r.id);setTimeout(()=>setCopied(null),1500)}catch{}};
 const rounds=[...room.rounds].sort((a,b)=>b.n-a.n);
 return <aside className="ir-right" aria-label="Rounds">
  <div className="ir-heading">Rounds <span className="ir-count">{room.rounds.length}</span></div>
  {!rounds.length&&<p className="ir-muted">Chưa có round. Chỉnh bên trái rồi bấm <b>Lưu round</b>, hoặc khoanh vùng để comment (tự tạo Round 1).</p>}
  <ol className="ir-rounds">{rounds.map(r=>{const on=r.id===selected;const open=r.comments.filter(c=>c.status==="open").length;return <li key={r.id} data-on={on||undefined}>
   <button type="button" className="ir-round-head" onClick={()=>onSelect(r)} aria-expanded={on}>
    <strong>Round {r.n}</strong><small>{time(r.at)}</small>
    {r.comments.length>0&&<span className="ir-chip" data-open={open>0||undefined}>{open>0?`${open} cần sửa`:"Đã sửa hết"}</span>}
    {on&&dirty&&<span className="ir-chip ir-chip-dirty">Đang chỉnh</span>}
   </button>
   <p className="ir-round-sum">{summary(r.config as Config)}</p>
   {on&&<>
    <ol className="ir-comments">{r.comments.map((c,i)=><li key={c.id} data-status={c.status} data-focus={focus===c.id||undefined} onMouseEnter={()=>setFocus(c.id)} onMouseLeave={()=>setFocus(null)}>
     <span className="ir-num">{i+1}</span>
     <div><p>{c.text}</p>{c.reply&&<p className="ir-reply">AI: {c.reply}</p>}<small>{time(c.at)} · {Math.round(c.rect.w*W)}×{Math.round(c.rect.h*H)}px</small></div>
     <span className="ir-comment-actions">
      <button type="button" title={c.status==="done"?"Mở lại":"Đánh dấu đã sửa"} aria-label={c.status==="done"?"Mở lại":"Đánh dấu đã sửa"} aria-pressed={c.status==="done"} onClick={()=>send({op:"comment-update",round:r.id,id:c.id,patch:{status:c.status==="done"?"open":"done"}})}><Check size={14}/></button>
      <button type="button" title="Xoá" aria-label="Xoá comment" onClick={()=>send({op:"comment-delete",round:r.id,id:c.id})}><Trash2 size={14}/></button>
     </span>
    </li>)}</ol>
    {!r.comments.length&&<p className="ir-muted">Chưa có comment. Bấm <b>Khoanh vùng</b> ở dưới rồi kéo trên màn.</p>}
    <div className="ir-round-actions">
     <button type="button" className="ir-btn" onClick={()=>copy(r)} disabled={!r.comments.length}><Copy size={14}/>{copied===r.id?"Đã copy":"Copy cho AI"}</button>
    </div>
   </>}
  </li>})}</ol>
  <p className="ir-file">Lưu tại <code>iteration-data/{ROOM}.json</code></p>
 </aside>;
}

/* ---------- page ---------- */
export default function UtilitiesRoom(){
 const {room,send,error}=useRoom();
 const [config,setConfig]=useState<Config>(DEFAULT);
 const [selected,setSelected]=useState<string|null>(null);
 const [mode,setMode]=useState<"play"|"comment">("play");
 const [reload,setReload]=useState(0);
 const [composer,setComposer]=useState<{rect:RoomRect;x:number;y:number}|null>(null);
 const [text,setText]=useState("");
 const [focus,setFocus]=useState<string|null>(null);
 const [toast,setToast]=useState("");
 const initial=useRef(false);
 /* Collapsible side panels (remembered per browser). [ / ] toggle left / right, \ toggles both. */
 const [panels,setPanels]=useState({left:true,right:true});
 useEffect(()=>{try{const v=JSON.parse(localStorage.getItem("ir-panels")||"null");if(v&&typeof v.left==="boolean")setPanels(v)}catch{}},[]);
 const togglePanel=useCallback((side:"left"|"right"|"both")=>setPanels(p=>{const next=side==="both"?{left:!(p.left||p.right),right:!(p.left||p.right)}:{...p,[side]:!p[side]};try{localStorage.setItem("ir-panels",JSON.stringify(next))}catch{}return next}),[]);
 /* Open on the latest round. */
 useEffect(()=>{if(initial.current||!room.rounds.length)return;initial.current=true;const last=[...room.rounds].sort((a,b)=>b.n-a.n)[0];setSelected(last.id);setConfig({...DEFAULT,...(last.config as Config)})},[room.rounds]);
 const current=room.rounds.find(r=>r.id===selected)??null;
 const dirty=!!current&&!same(current.config,config);
 const flash=(m:string)=>{setToast(m);setTimeout(()=>setToast(""),1600)};
 const saveRound=async()=>{const round:RoomRound={id:uid(),n:0,at:new Date().toISOString(),config,comments:[]};if(await send({op:"round-add",round})){setSelected(round.id);flash("Đã lưu round mới")}return round.id};
 const select=(r:RoomRound)=>{setSelected(r.id);setConfig({...DEFAULT,...(r.config as Config)});setComposer(null)};
 const submit=async()=>{if(!composer||!text.trim())return;let id=selected;if(!id||dirty)id=await saveRound();const comment:RoomComment={id:uid(),at:new Date().toISOString(),author:"Bạn",text:text.trim(),rect:composer.rect,status:"open"};if(await send({op:"comment-add",round:id,comment})){setText("");setComposer(null);flash("Đã gửi comment")}};
 useEffect(()=>{const key=(e:KeyboardEvent)=>{const t=e.target as HTMLElement;if(/input|textarea|select/i.test(t.tagName))return;if(e.key==="c"||e.key==="C")setMode(m=>m==="comment"?"play":"comment");if(e.key==="Escape"){setComposer(null);setMode("play")}if(e.key==="[")togglePanel("left");if(e.key==="]")togglePanel("right");if(e.key==="\\")togglePanel("both")};addEventListener("keydown",key);return()=>removeEventListener("keydown",key)},[]);
 const pins=current&&!dirty?current.comments:[];
 return <div className="ir-app">
  <header className="ir-top">
   <button type="button" className="ir-icon" onClick={()=>togglePanel("left")} aria-pressed={panels.left} aria-label={panels.left?"Ẩn điều khiển":"Hiện điều khiển"} title={`${panels.left?"Ẩn":"Hiện"} điều khiển ( [ )`}>{panels.left?<PanelLeftClose size={18}/>:<PanelLeftOpen size={18}/>}</button>
   <strong className="ir-brand">Iteration Room</strong>
   <span className="ir-title">Tiện ích · Ví</span>
   <span className="ir-sub">{current?`Round ${current.n}${dirty?" · đang chỉnh (chưa lưu)":""}`:"Bản nháp"}</span>
   <span className="ir-grow"/>
   {error&&<span className="ir-error" role="alert">{error}</span>}
   <a className="ir-btn ir-btn-ghost" href={`${SCREEN}&walletDesign=${config.design}`} target="_blank" rel="noreferrer">Mở màn gốc ↗</a>
   <button type="button" className="ir-icon" onClick={()=>togglePanel("right")} aria-pressed={panels.right} aria-label={panels.right?"Ẩn Rounds":"Hiện Rounds"} title={`${panels.right?"Ẩn":"Hiện"} Rounds ( ] )`}>{panels.right?<PanelRightClose size={18}/>:<PanelRightOpen size={18}/>}{!panels.right&&room.rounds.length>0&&<span className="ir-icon-badge">{room.rounds.length}</span>}</button>
  </header>
  <div className="ir-work" data-left={panels.left||undefined} data-right={panels.right||undefined}>
   {panels.left&&<Controls config={config} set={setConfig}/>}
   <main className="ir-main">
    <Device config={config} reload={reload} mode={mode} comments={pins} active={focus} draft={composer?.rect??null} onRegion={(rect,a)=>{setComposer({rect,x:a.x,y:a.y});setText("")}}/>
    {composer&&<form className="ir-composer" style={{left:Math.min(composer.x,innerWidth-340),top:Math.min(composer.y+8,innerHeight-190)}} onSubmit={e=>{e.preventDefault();void submit()}}>
     <textarea autoFocus value={text} onChange={e=>setText(e.target.value)} placeholder="Cần AI sửa gì ở vùng này?" rows={3} maxLength={2000} onKeyDown={e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();void submit()}}}/>
     <div><small>{current&&!dirty?`Gắn vào Round ${current.n}`:"Sẽ lưu thành round mới"}</small><button type="button" className="ir-btn ir-btn-ghost" onClick={()=>setComposer(null)} aria-label="Huỷ"><X size={14}/></button><button type="submit" className="ir-btn ir-btn-primary" disabled={!text.trim()}>Gửi</button></div>
    </form>}
    <div className="ir-dock" role="toolbar" aria-label="Công cụ">
     <div className="ir-seg ir-seg-dock" role="tablist">
      <button type="button" role="tab" aria-selected={mode==="play"} onClick={()=>{setMode("play");setComposer(null)}}><MousePointer2 size={15}/>Tương tác</button>
      <button type="button" role="tab" aria-selected={mode==="comment"} onClick={()=>setMode("comment")} title="Phím C"><MessageSquarePlus size={15}/>Khoanh vùng</button>
     </div>
     <span className="ir-dock-div"/>
     <button type="button" className="ir-btn ir-btn-ghost" onClick={()=>setReload(r=>r+1)}><RotateCcw size={15}/>Tải lại</button>
     <button type="button" className="ir-btn ir-btn-primary" onClick={()=>void saveRound()}><Save size={15}/>Lưu round {Math.max(0,...room.rounds.map(r=>r.n))+1}</button>
    </div>
    {toast&&<div className="ir-toast" role="status">{toast}</div>}
   </main>
   {panels.right&&<Rounds room={room} selected={selected} dirty={dirty} onSelect={select} send={send} focus={focus} setFocus={setFocus}/>}
  </div>
 </div>;
}
