"use client";
/* Iteration room · Thanh toán (Nạp · Rút · Chuyển · Scan QR) — a DECISION room. Left = feature + state + the 3 decision
   axes (fee layout · micro-interactions · header), centre = a canvas that lays out every option of the selected axis side
   by side (real screens from the prototype COPY on :3411, each a 393×852 iframe with ?fee= / motion= / header= params)
   plus one "Kết hợp" phone with all current picks. Bottom dock = interact / region comment (on Kết hợp) / reload / save
   round; right = Round 1, 2, 3… Rounds store {feature, state, picks:{fee, motion[], header}} + region comments in
   iteration-data/payment.json (API /api/iteration-room/payment). The variants live in the copy's
   app/(core)/(vsp)/core-wallet/flows/_pay-variant.ts + _money-screens.tsx. */
import "../utilities-room/room.css";
import "./room.css";
import "../../vsp-tokens.css";
import {useCallback,useEffect,useRef,useState} from "react";
import {Check,ChevronLeft,ChevronRight,Copy,MessageSquarePlus,MousePointer2,PanelLeftClose,PanelLeftOpen,PanelRightClose,PanelRightOpen,Play,RotateCcw,Save,Trash2,X} from "lucide-react";
import type {Room,RoomComment,RoomOp,RoomRect,RoomRound} from "@core-app/api/iteration-room/[room]/route";
import {FEATURES,type FeatureId,type PayFeature,type PayState} from "./catalog";

const ROOM="payment";
const API=`/api/iteration-room/${ROOM}`;
/** The prototype copy that carries the design options (next dev --webpack -p 3411). */
const COPY="";
const W=393,H=852;

/* ---------- decision axes ---------- */
type FeeId="a"|"b"|"c"|"d"|"e"|"e1"|"e2";
type MotionId="none"|"feepop"|"count"|"cta"|"press";
type HeaderId="now"|"wallet"|"card";
type SrcId="glass"|"solid"|"text";
type AxisId="fee"|"src"|"motion"|"header";
type Picks={fee:FeeId;src:SrcId;motion:MotionId[];header:HeaderId};
type Option<T extends string>={id:T;title:string;solves:string;ai:string};
/* Rethink 2026-11-14 (4) · đập bỏ màn cũ: 3 màn dựng lại từ đầu (copy /core-wallet/pay-concepts), theo Mobbin Toss · Monzo · Cash App. */
/* 2026-11-14 (5): user chốt Toss + Monzo, phát triển cách chọn nguồn khi có NHIỀU phương thức. */
/* 2026-11-14 (6): user giữ Monzo, 10 cách chọn nguồn ở chỗ “Từ”. */
/* 2026-11-14 (7): user “xóa hết tao cần 1 UI thôi” — chỉ còn 1 UI; user sửa: “nguồn tiền như cũ mà card swipe ngang” → Thẻ nguồn hiện tại (bản cũ: page.tsx.bak-before-onlyrow). */
/* 2026-11-14 (9): user — khúc giữa “chưa ok” → trục Phí, 5 cách hiện phí/tổng trên UI hiện tại (Nạp/Rút, có phí). */
const FEE:Option<FeeId>[]=[
 {id:"a",title:"Hiện tại",solves:"Mốc so sánh: hoá đơn nhỏ dưới số tiền.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: Badge default “+ {phí}đ phí giao dịch” · vạch gạch 200px · “Tổng thanh toán” + tổng typo-title-l; bỏ hàng Tổng dưới thẻ nguồn."},
 {id:"b",title:"Một dòng dưới số tiền",solves:"Gọn nhất: phí và tổng thành 1 dòng mờ, số tiền vẫn nổi bật.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: một dòng typo-body-s foreground-secondary “Phí {phí}đ · Tổng {tổng}đ” dưới số tiền (Cash App), không badge, không vạch; bỏ hàng Tổng dưới thẻ nguồn."},
 {id:"c",title:"Tổng trên nút",solves:"Tổng nằm đúng chỗ bấm, người dùng biết số bị trừ ngay lúc xác nhận.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: dưới số tiền chỉ “Phí giao dịch {phí}đ” typo-body-s foreground-secondary; nút “{nhãn cũ} · {tổng}đ”; bỏ hàng Tổng dưới thẻ nguồn."},
 {id:"d",title:"Dòng tóm tắt trên nút",solves:"Khúc giữa trống, phí + tổng gom 1 hàng ngay trên nút như màn review.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: không gì dưới số tiền; hàng trên nút (Footer secondary): trái “Phí giao dịch {phí}đ” typo-body-s secondary, phải “Tổng {tổng}đ” typo-title-s (Revolut review); bỏ hàng Tổng dưới thẻ nguồn."},
 {id:"e",title:"Số tiền nhận/trả",solves:"User chọn: số tiền căn giữa, bảng 2 dòng Phí / Tổng thẳng cột phải.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: số tiền căn giữa (AmountInput align=center); dưới là bảng 2 dòng full-width nhãn trái / giá trị phải: “Phí giao dịch” typo-body-s foreground-secondary cả 2 cột; “Tổng thanh toán” nhãn secondary, số typo-title-s foreground; bỏ hàng Tổng dưới thẻ nguồn."},
 {id:"e1",title:"E1 · Tổng to",solves:"Tổng là số chính: chữ to đậm, nhìn là thấy số bị trừ.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: số tiền căn giữa (AmountInput align=center); dưới là bảng 2 dòng full-width nhãn trái / giá trị phải: “Phí giao dịch” typo-body-s foreground-secondary cả 2 cột; “Tổng thanh toán” nhãn foreground, số typo-title-l foreground; bỏ hàng Tổng dưới thẻ nguồn."},
 {id:"e2",title:"E2 · Tổng highlight",solves:"Tổng nằm trên nền riêng, màu xanh success, tách khỏi dòng phí.",ai:"Màn số tiền Nạp/Rút y như main (copy core-wallet/flows MoneyScreen, ?feeLayout=). Có phí: số tiền căn giữa (AmountInput align=center); dưới là bảng 2 dòng full-width nhãn trái / giá trị phải: “Phí giao dịch” typo-body-s foreground-secondary cả 2 cột; hàng “Tổng thanh toán” nền bg-secondary radius-12 (px 12, py 8), nhãn foreground, số typo-title-m text-foreground-success; bỏ hàng Tổng dưới thẻ nguồn."},
];
const isConcept=(_f:FeeId)=>true;
/* 2026-11-14 (8): user — phone = đúng UI hiện tại của main (Design Engine cat-draft-deposit / MoneyScreen), chạy trên bản copy; Ca phí “Có phí” → khúc giữa (Badge xám · vạch gạch · Tổng thanh toán). */
const conceptUrl=(c:Config,f:FeeId)=>`${COPY}${stateOf(c).url}${feeCaseParam(c)}&feeLayout=${f}`;
/* Round 2 (2026-11-14): base khoá = Round 1 E2 (Nạp/Rút có phí). Micro-interaction chọn 1, mỗi phone có Phát lại (demo=1: xoá số rồi gõ 5 · 000 · 0). Repo chưa có token motion → giá trị viết tay, ghi rõ ở đây. */
const MOTION:Option<MotionId>[]=[
 {id:"none",title:"Không (hiện tại)",solves:"Mốc so sánh: số và bảng đổi tức thì.",ai:"Không thêm motion."},
 {id:"count",title:"Tổng đếm số",solves:"Tổng thanh toán chạy tới số mới, mắt bắt được tổng vừa đổi.",ai:"useCountTo(totalOf(draft)) (flows/_pay-variant.ts): requestAnimationFrame ~250ms ease-out cubic từ giá trị cũ tới mới, dùng cho số Tổng thanh toán trong bảng E2; tắt khi prefers-reduced-motion."},
 {id:"feepop",title:"Bảng phí trượt vào",solves:"Phí + tổng hiện dần khi vừa nhập tiền, không giật ra đột ngột.",ai:"[data-fee-pop] (bảng Phí/Tổng E2, chỉ mount khi số tiền > 0): keyframe opacity 0→1, translateY 8px→0, 240ms cubic-bezier(.2,.8,.2,1); tắt khi prefers-reduced-motion."},
 {id:"press",title:"Phím nhấn",solves:"Bàn phím có cảm giác bấm thật, giảm gõ nhầm.",ai:"Phím keypad: :active scale(.94) + nền var(--secondary), radius var(--radius-16), vào 80ms; nhả spring transform 320ms cubic-bezier(.34,1.56,.64,1), nền 240ms; tắt khi prefers-reduced-motion."},
];
/* Header khoá (user 2026-11-14): đen = thẻ đen “Tài khoản chính” ở Tiện ích (apps/vinclub/home-kit/react/styles/utilities/visuals.css:1041). Không còn trục Header trong room. */
const HEADER:Option<HeaderId>[]=[
 {id:"card",title:"Đen thẻ Tiện ích",solves:"Header cùng đen với thẻ “Tài khoản chính” ở Tiện ích.",ai:"?header=card: nền phone linear-gradient(var(--vsp-v15-angle-120deg), var(--color-grey-900), var(--color-grey-950) 55%, var(--color-grey-1000)) top / 100% 200px no-repeat trên var(--color-grey-1000); [data-wallet-header] transparent (bỏ vân foil). Không dùng inset 0.5px của thẻ vì header tràn viền."},
 {id:"now",title:"Đen hiện tại",solves:"Header đen + vân của main.",ai:"Giữ header main."},
];
/* Chọn nguồn: chốt 1 chạm như bản cũ (src=seg, mọi nguồn hiện sẵn). Sheet (2 chạm) / vuốt thẻ đã bỏ khỏi room — giữ định nghĩa để Copy cho AI. */
/* Round 2 · Tab header (user 2026-11-14: glass trên header đen “không ổn”). Trục dùng slot src cũ; tham số ?tab= trên bản copy. */
const SRC:Option<SrcId>[]=[
 {id:"glass",title:"Glass hiện tại",solves:"Mốc so sánh: track mờ blur + viên chọn bóng như main.",ai:"Giữ .funding-segment của main (track color-mix background 28% + blur 18px, viên chọn bóng)."},
 {id:"solid",title:"Phẳng",solves:"Bỏ blur/bóng: track mờ phẳng, viên chọn trắng chữ đen, đọc rõ trên nền đen.",ai:"?tab=solid: track background color-mix(in srgb, var(--color-grey-00) 10%, transparent), không border/blur/shadow; viên chọn var(--color-grey-00); tab chọn chữ var(--color-grey-1000), tab còn lại grey-00 70%."},
 {id:"text",title:"Chỉ chữ",solves:"Header nhẹ nhất: không khung, tab chọn trắng đậm có gạch chân.",ai:"?tab=text: không track, không viên chọn; tab chưa chọn var(--color-grey-400) weight 500; tab chọn var(--color-grey-00) weight 600, text-decoration underline 2px offset 6px."},
];
const AXES:{id:AxisId;title:string;hint:string}[]=[
 {id:"src",title:"Tab header",hint:""},
 {id:"motion",title:"Micro-interaction",hint:""},
];
const optionsOf=(a:AxisId)=>(a==="fee"?FEE:a==="src"?SRC:a==="motion"?MOTION:HEADER) as Option<string>[];
const NO_PICKS:Picks={fee:"e2",src:"glass",motion:[],header:"card"};
const paramsOf=(p:Picks,demo=false)=>`${""}${p.motion.length?`&motion=${p.motion.join(",")}`:""}${p.header!=="now"?`&header=${p.header}`:""}${p.src!=="glass"?`&tab=${p.src}`:""}${demo?"&demo=1":""}`;

/* ---------- config ---------- */
/* Ca phí: ép phí lên mọi phone (?feeAmt= trên bản copy) để xem cùng một phương án khi có phí và khi miễn phí.
   Số phí lấy từ chính prototype: Nạp/Rút/QR 5.000đ (biến thể "paid"), Chuyển ngân hàng 1.100đ. */
type FeeCase="fee"|"free"|"state";
const FEE_AMT:Record<FeatureId,number>={nap:5000,rut:5000,chuyen:1100,qr:5000};
const FEE_CASES:{id:FeeCase;title:string}[]=[{id:"fee",title:"Có phí"},{id:"free",title:"Miễn phí"},{id:"state",title:"Theo state"}];
const feeCaseParam=(c:{feature:FeatureId;feeCase:FeeCase})=>c.feeCase==="fee"?`&feeAmt=${FEE_AMT[c.feature]}`:c.feeCase==="free"?"&feeAmt=0":"";
type Config={feature:FeatureId;state:string;picks:Picks;feeCase:FeeCase};
/* Amount-ready states (with a fee where the feature has one) so the fee options read at once. */
const START:Record<FeatureId,string>={nap:"deposit-ready",rut:"withdraw-ready",chuyen:"amount-ready-bank-fee",qr:"open-fee"};
const featureOf=(id:FeatureId)=>FEATURES.find(f=>f.id===id)??FEATURES[0];
const statesOf=(f:PayFeature)=>f.groups.flatMap(g=>g.states.map(s=>({...s,group:g})));
const startOf=(f:PayFeature)=>statesOf(f).some(s=>s.key===START[f.id])?START[f.id]:f.default;
const stateOf=(c:Config)=>{const f=featureOf(c.feature),all=statesOf(f);return all.find(s=>s.key===c.state)??all.find(s=>s.key===startOf(f))??all[0]};
const DEFAULT:Config={feature:"nap",state:START.nap,picks:NO_PICKS,feeCase:"fee"};
const normalize=(c:Partial<Config>):Config=>{const p=(c.picks??{}) as Partial<Picks>;return {feature:c.feature??DEFAULT.feature,state:c.state??START[c.feature??"nap"],feeCase:c.feeCase==="free"||c.feeCase==="state"?c.feeCase:"fee",picks:{fee:FEE.some(o=>o.id===p.fee)?p.fee!:"e2",src:p.src==="solid"||p.src==="text"?p.src:"glass",motion:Array.isArray(p.motion)?p.motion.filter(m=>m!=="none"&&MOTION.some(o=>o.id===m)).slice(0,1):[],header:p.header==="wallet"?"wallet":"card"}}};
const pickWords=(p:Picks)=>[`Bố cục: ${FEE.find(o=>o.id===p.fee)!.title}`,`Motion: ${p.motion.length?p.motion.map(m=>MOTION.find(o=>o.id===m)!.title).join(" + "):"không"}`,`Header: ${HEADER.find(o=>o.id===p.header)!.title}`];
const summary=(c:Config)=>{const f=featureOf(c.feature),s=stateOf(c);return `${f.label} · ${s.title} · ${FEE_CASES.find(x=>x.id===c.feeCase)!.title} · ${pickWords(c.picks).join(" · ")}`};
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

/* ---------- centre: canvas of phones ---------- */
type PhoneSpec={id:string;title:string;solves:string;url:string;picked:boolean;combined?:boolean;replay?:boolean};
function Phone({spec,scale,mode,comments,active,onRegion,draft,onPick,onReplay,nonce}:{spec:PhoneSpec;scale:number;mode:"play"|"comment";comments:RoomComment[];active:string|null;onRegion:(rect:RoomRect,anchor:{x:number;y:number})=>void;draft:RoomRect|null;onPick?:()=>void;onReplay?:()=>void;nonce:number}){
 const box=useRef<HTMLDivElement>(null);
 const [drag,setDrag]=useState<{x0:number;y0:number;x:number;y:number}|null>(null);
 const commenting=mode==="comment"&&!!spec.combined;
 const at=(e:React.PointerEvent)=>{const r=box.current!.getBoundingClientRect();return {x:Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y:Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))}};
 const rectOf=(d:{x0:number;y0:number;x:number;y:number}):RoomRect=>({x:Math.min(d.x0,d.x),y:Math.min(d.y0,d.y),w:Math.abs(d.x-d.x0),h:Math.abs(d.y-d.y0)});
 const up=()=>{if(!drag)return;const r=rectOf(drag);setDrag(null);const small=r.w<.03||r.h<.02;const rect=small?{x:Math.max(0,drag.x0-.08),y:Math.max(0,drag.y0-.03),w:.16,h:.06}:r;const b=box.current!.getBoundingClientRect();onRegion(rect,{x:b.left+(rect.x+rect.w)*b.width,y:b.top+(rect.y+rect.h)*b.height})};
 const shown=drag?rectOf(drag):draft;
 return <figure className="pr-phone" data-picked={spec.picked||undefined} data-combined={spec.combined||undefined} style={{width:W*scale}}>
  <figcaption>
   {/* user 2026-11-14: room đơn giản — chỉ tên + 1 dòng giải gì; bấm tên để chọn, không nhãn / nút thêm. */}
   <div className="pr-phone-head"><strong role={onPick?"button":undefined} tabIndex={onPick?0:undefined} onClick={onPick} onKeyDown={e=>{if(onPick&&(e.key==="Enter"||e.key===" ")){e.preventDefault();onPick()}}} style={onPick?{cursor:"pointer"}:undefined}>{spec.title}</strong></div>
   {spec.solves&&<p>{spec.solves}</p>}
   {onReplay&&<div className="pr-phone-actions"><button type="button" className="ir-btn" onClick={onReplay} title="Tải lại và tự gõ 3 phím"><Play size={14}/>Phát lại</button></div>}
  </figcaption>
  <div className="ir-device" style={{width:W*scale,height:H*scale}}>
   <div className="ir-device-inner" style={{width:W,height:H,transform:`scale(${scale})`}}>
    <iframe key={`${spec.url}#${nonce}`} className="pr-frame" title={`${spec.title} — màn thanh toán`} src={spec.url} loading="lazy"/>
   </div>
   {spec.combined&&<div ref={box} className="ir-overlay" data-mode={commenting?"comment":"play"} onPointerDown={e=>{if(!commenting)return;e.currentTarget.setPointerCapture(e.pointerId);const p=at(e);setDrag({x0:p.x,y0:p.y,x:p.x,y:p.y})}} onPointerMove={e=>{if(drag){const p=at(e);setDrag(d=>d&&{...d,x:p.x,y:p.y})}}} onPointerUp={up} onPointerCancel={()=>setDrag(null)}>
    {comments.map((c,i)=><span key={c.id} className="ir-pin" data-status={c.status} data-active={active===c.id||undefined} style={{left:`${c.rect.x*100}%`,top:`${c.rect.y*100}%`,width:`${c.rect.w*100}%`,height:`${c.rect.h*100}%`}}><b>{i+1}</b></span>)}
    {shown&&<span className="ir-pin ir-pin-draft" style={{left:`${shown.x*100}%`,top:`${shown.y*100}%`,width:`${shown.w*100}%`,height:`${shown.h*100}%`}}/>}
   </div>}
  </div>
 </figure>;
}

function Canvas({config,axis,setPicks,reload,mode,comments,active,onRegion,draft}:{config:Config;axis:AxisId;setPicks:(p:Picks)=>void;reload:number;mode:"play"|"comment";comments:RoomComment[];active:string|null;onRegion:(rect:RoomRect,anchor:{x:number;y:number})=>void;draft:RoomRect|null}){
 const stage=useRef<HTMLDivElement>(null);
 const [scale,setScale]=useState(.6);
 const [nonces,setNonces]=useState<Record<string,number>>({});
 const [demo,setDemo]=useState<Record<string,boolean>>({});
 /* Fit every phone of the axis + Kết hợp in view when possible (height and width), never below .4 — then scroll sideways. */
 const count=optionsOf(axis).length;
 useEffect(()=>{const el=stage.current;if(!el)return;const fit=()=>{const h=(el.clientHeight-88-20-122)/H,w=(el.clientWidth-48-count*24-25)/(count*W);setScale(Math.max(.4,Math.min(.8,h,w)))};fit();const ro=new ResizeObserver(fit);ro.observe(el);return()=>ro.disconnect()},[count]);
 const s=stateOf(config),p=config.picks;
 const base=`${COPY}${s.url}${feeCaseParam(config)}&feeLayout=${p.fee}`;
 const replay=(id:string)=>{setDemo(d=>({...d,[id]:true}));setNonces(n=>({...n,[id]:(n[id]??0)+1}))};
 const specs:PhoneSpec[]=axis==="fee"?FEE.map(o=>({id:`fee-${o.id}`,title:o.title,solves:o.solves,url:conceptUrl(config,o.id),picked:p.fee===o.id}))
  :axis==="src"?SRC.map(o=>({id:`src-${o.id}`,title:o.title,solves:o.solves,url:base+paramsOf({...p,src:o.id}),picked:p.src===o.id}))
  :axis==="header"?HEADER.map(o=>({id:`header-${o.id}`,title:o.title,solves:o.solves,url:base+paramsOf({...p,header:o.id}),picked:p.header===o.id}))
  :MOTION.map(o=>({id:`motion-${o.id}`,title:o.title,solves:o.solves,url:base+paramsOf({...p,motion:o.id==="none"?[]:[o.id]},true),picked:o.id==="none"?!p.motion.length:p.motion.includes(o.id),replay:true}));
 const combined:PhoneSpec={id:"combined",title:"Kết hợp",solves:"",url:isConcept(p.fee)?conceptUrl(config,p.fee):base+paramsOf(p,!!demo.combined),picked:true,combined:true,replay:p.motion.length>0};
 const pick=(id:string)=>{if(axis==="src")setPicks({...p,src:id as SrcId});else if(axis==="fee")setPicks({...p,fee:id as FeeId});else if(axis==="header")setPicks({...p,header:id as HeaderId});else{const m=id as MotionId;setPicks({...p,motion:m==="none"?[]:[m]})}};
 return <div className="pr-canvas" ref={stage}>
  <div className="pr-row">
   {specs.map(sp=><Phone key={sp.id} spec={sp} scale={scale} mode={mode} comments={[]} active={null} onRegion={()=>{}} draft={null} nonce={(nonces[sp.id]??0)+reload} onPick={()=>pick(sp.id.replace(/^[a-z]+-/,""))} onReplay={sp.replay?()=>replay(sp.id):undefined}/>)}
  </div>
 </div>;
}

/* ---------- left: controls ---------- */
function Controls({config,set,axis,setAxis}:{config:Config;set:(c:Config)=>void;axis:AxisId;setAxis:(a:AxisId)=>void}){
 const f=featureOf(config.feature);
 const all=statesOf(f);
 const cur=stateOf(config);
 const idx=all.findIndex(s=>s.key===cur.key);
 const step=(d:number)=>{const n=all[(idx+d+all.length)%all.length];set({...config,state:n.key})};
 const p=config.picks;
 const choose=(a:AxisId,id:string)=>{setAxis(a);if(a==="src")set({...config,picks:{...p,src:id as SrcId}});else if(a==="fee")set({...config,picks:{...p,fee:id as FeeId}});else if(a==="header")set({...config,picks:{...p,header:id as HeaderId}});else{const m=id as MotionId;set({...config,picks:{...p,motion:m==="none"?[]:[m]}})}};
 const on=(a:AxisId,id:string)=>a==="fee"?p.fee===id:a==="src"?p.src===id:a==="header"?p.header===id:id==="none"?!p.motion.length:p.motion.includes(id as MotionId);
 return <aside className="ir-left" aria-label="Điều khiển">
  <div className="ir-heading">Tính năng</div>
  <div className="ir-seg ir-seg-grid" role="group" aria-label="Tính năng">{FEATURES.map(x=><button key={x.id} type="button" aria-pressed={config.feature===x.id} onClick={()=>set({...config,feature:x.id,state:startOf(x)})}>{x.label}</button>)}</div>
  <div className="ir-field">
   <span>State · {idx+1}/{all.length}</span>
   <div className="pr-state-nav">
    <button type="button" className="ir-btn" aria-label="State trước" onClick={()=>step(-1)}><ChevronLeft size={16}/></button>
    <select aria-label="State" value={cur.key} onChange={e=>set({...config,state:e.target.value})}>{f.groups.map(g=><optgroup key={g.id} label={`${g.code} · ${g.title}`}>{g.states.map(s=><option key={s.key} value={s.key}>{s.title}</option>)}</optgroup>)}</select>
    <button type="button" className="ir-btn" aria-label="State sau" onClick={()=>step(1)}><ChevronRight size={16}/></button>
   </div>
  </div>
  <div className="ir-field">
   <span>Ca phí</span>
   <div className="ir-seg" role="group" aria-label="Ca phí">{FEE_CASES.map(x=><button key={x.id} type="button" aria-pressed={config.feeCase===x.id} onClick={()=>set({...config,feeCase:x.id})}>{x.title}</button>)}</div>
  </div>
  <div className="ir-heading ir-heading-sub">Quyết định</div>
  {AXES.map(a=><section key={a.id} className="pr-axis" data-on={axis===a.id||undefined}>
   <button type="button" className="pr-axis-head" aria-pressed={axis===a.id} onClick={()=>setAxis(a.id)}><span>{a.title}</span></button>
   <ul className="pr-options">{optionsOf(a.id).map(o=><li key={o.id}>
    <button type="button" role="radio" aria-checked={on(a.id,o.id)} onClick={()=>choose(a.id,o.id)}>
     <span className="pr-mark"  aria-hidden/>
     <span><b>{o.title}</b></span>
    </button>
   </li>)}</ul>
  </section>)}
 </aside>;
}

/* ---------- right: rounds ---------- */
const aiText=(r:RoomRound)=>{const c=normalize(r.config as Partial<Config>);const s=stateOf(c);const p=c.picks;
 const fee=FEE.find(o=>o.id===p.fee)!,header=HEADER.find(o=>o.id===p.header)!;
 return [`# Iteration room · Thanh toán · Round ${r.n}${r.label?` · ${r.label}`:""}`,`File: iteration-data/${ROOM}.json (round id ${r.id})`,
  `Màn: ${featureOf(c.feature).label} · ${s.group.code} ${s.group.title} › ${s.title} (${s.key})`,`Xem: ${COPY}${s.url}${feeCaseParam(c)}${paramsOf(p)}`,
  `Áp cho màn số tiền của cả 4 tính năng (Nạp/Rút flow=F01|F05, Chuyển /core-wallet/transfer, QR amount) — file app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx, _ui.tsx, ../_parts.tsx, flows.module.css. Chỉ dùng DLS (Badge, Chip, Button, typo-*, token). Nội dung / số liệu giữ nguyên. Bản mẫu đã chạy trong prototype copy (flows/_pay-variant.ts): làm cho nó thành mặc định, bỏ tham số URL.`,
  "",`## Bố cục màn: ${fee.title}`,`- ${fee.ai}`,
  "",`## Chọn nguồn: ${SRC.find(o=>o.id===p.src)!.title}`,`- ${SRC.find(o=>o.id===p.src)!.ai}`,
  "",`## Micro-interaction: ${p.motion.length?p.motion.map(m=>MOTION.find(o=>o.id===m)!.title).join(" + "):"không thêm"}`,...p.motion.map(m=>`- ${MOTION.find(o=>o.id===m)!.title}: ${MOTION.find(o=>o.id===m)!.ai}`),...(p.motion.length?["- Tôn trọng prefers-reduced-motion (tắt animation, số nhảy thẳng). Giữ hiệu ứng số trượt lên hiện có."]:[]),
  "",`## Header: ${header.title}`,`- ${header.ai}`,
  ...(r.comments.length?["","## Comment vùng (trên phone Kết hợp)",...r.comments.map((x,i)=>`${i+1}. [${x.status==="done"?"đã sửa":"cần sửa"}] vùng x${Math.round(x.rect.x*W)} y${Math.round(x.rect.y*H)} ${Math.round(x.rect.w*W)}×${Math.round(x.rect.h*H)}px (khung ${W}×${H}): ${x.text}`)]:[])].join("\n")};

function Rounds({room,selected,dirty,onSelect,send,focus,setFocus}:{room:Room;selected:string|null;dirty:boolean;onSelect:(r:RoomRound)=>void;send:(op:RoomOp)=>Promise<boolean>;focus:string|null;setFocus:(id:string|null)=>void}){
 const [copied,setCopied]=useState<string|null>(null);
 const copy=async(r:RoomRound)=>{try{await navigator.clipboard.writeText(aiText(r));setCopied(r.id);setTimeout(()=>setCopied(null),1500)}catch{}};
 const rounds=[...room.rounds].sort((a,b)=>b.n-a.n);
 return <aside className="ir-right" aria-label="Rounds">
  <div className="ir-heading">Rounds <span className="ir-count">{room.rounds.length}</span></div>
  {!rounds.length&&<p className="ir-muted">Chưa có round. Chọn phương án ở mỗi trục rồi bấm <b>Lưu round</b>, hoặc khoanh vùng trên phone <b>Kết hợp</b> để comment (tự tạo Round 1).</p>}
  <ol className="ir-rounds">{rounds.map(r=>{const on=r.id===selected;const open=r.comments.filter(c=>c.status==="open").length;return <li key={r.id} data-on={on||undefined}>
   <button type="button" className="ir-round-head" onClick={()=>onSelect(r)} aria-expanded={on}>
    <strong>Round {r.n}</strong><small>{time(r.at)}</small>
    {r.comments.length>0&&<span className="ir-chip" data-open={open>0||undefined}>{open>0?`${open} cần sửa`:"Đã sửa hết"}</span>}
    {on&&dirty&&<span className="ir-chip ir-chip-dirty">Đang chỉnh</span>}
   </button>
   <p className="ir-round-sum">{summary(normalize(r.config as Partial<Config>))}</p>
   {on&&<>
    <ol className="ir-comments">{r.comments.map((c,i)=><li key={c.id} data-status={c.status} data-focus={focus===c.id||undefined} onMouseEnter={()=>setFocus(c.id)} onMouseLeave={()=>setFocus(null)}>
     <span className="ir-num">{i+1}</span>
     <div><p>{c.text}</p>{c.reply&&<p className="ir-reply">AI: {c.reply}</p>}<small>{time(c.at)} · {Math.round(c.rect.w*W)}×{Math.round(c.rect.h*H)}px</small></div>
     <span className="ir-comment-actions">
      <button type="button" title={c.status==="done"?"Mở lại":"Đánh dấu đã sửa"} aria-label={c.status==="done"?"Mở lại":"Đánh dấu đã sửa"} aria-pressed={c.status==="done"} onClick={()=>send({op:"comment-update",round:r.id,id:c.id,patch:{status:c.status==="done"?"open":"done"}})}><Check size={14}/></button>
      <button type="button" title="Xoá" aria-label="Xoá comment" onClick={()=>send({op:"comment-delete",round:r.id,id:c.id})}><Trash2 size={14}/></button>
     </span>
    </li>)}</ol>
    {!r.comments.length&&<p className="ir-muted">Chưa có comment. Bấm <b>Khoanh vùng</b> ở dưới rồi kéo trên phone Kết hợp.</p>}
    <div className="ir-round-actions">
     <button type="button" className="ir-btn" onClick={()=>copy(r)}><Copy size={14}/>{copied===r.id?"Đã copy":"Copy cho AI"}</button>
    </div>
   </>}
  </li>})}</ol>
  <p className="ir-file">Lưu tại <code>iteration-data/{ROOM}.json</code></p>
 </aside>;
}

/* ---------- page ---------- */
export default function PaymentRoom(){
 const {room,send,error}=useRoom();
 const [config,setConfig]=useState<Config>(DEFAULT);
 const [axis,setAxis]=useState<AxisId>("src");
 const [selected,setSelected]=useState<string|null>(null);
 const [mode,setMode]=useState<"play"|"comment">("play");
 const [reload,setReload]=useState(0);
 const [composer,setComposer]=useState<{rect:RoomRect;x:number;y:number}|null>(null);
 const [text,setText]=useState("");
 const [focus,setFocus]=useState<string|null>(null);
 const [toast,setToast]=useState("");
 const initial=useRef(false);
 /* Collapsible side panels (remembered per browser, own key). [ / ] toggle left / right, \ toggles both. */
 const [panels,setPanels]=useState({left:true,right:true});
 useEffect(()=>{try{const v=JSON.parse(localStorage.getItem("pr-panels")||"null");if(v&&typeof v.left==="boolean")setPanels(v)}catch{}},[]);
 const togglePanel=useCallback((side:"left"|"right"|"both")=>setPanels(p=>{const next=side==="both"?{left:!(p.left||p.right),right:!(p.left||p.right)}:{...p,[side]:!p[side]};try{localStorage.setItem("pr-panels",JSON.stringify(next))}catch{}return next}),[]);
 /* Open on the latest round. */
 useEffect(()=>{if(initial.current||!room.rounds.length)return;initial.current=true;const last=[...room.rounds].sort((a,b)=>b.n-a.n)[0];setSelected(last.id);setConfig(normalize(last.config as Partial<Config>))},[room.rounds]);
 const current=room.rounds.find(r=>r.id===selected)??null;
 const dirty=!!current&&!same(normalize(current.config as Partial<Config>),config);
 const state:PayState=stateOf(config);
 const flash=(m:string)=>{setToast(m);setTimeout(()=>setToast(""),1600)};
 const saveRound=async()=>{const round:RoomRound={id:uid(),n:0,at:new Date().toISOString(),config,comments:[]};if(await send({op:"round-add",round})){setSelected(round.id);flash("Đã lưu round mới")}return round.id};
 const select=(r:RoomRound)=>{setSelected(r.id);setConfig(normalize(r.config as Partial<Config>));setComposer(null)};
 const submit=async()=>{if(!composer||!text.trim())return;let id=selected;if(!id||dirty)id=await saveRound();const comment:RoomComment={id:uid(),at:new Date().toISOString(),author:"Bạn",text:text.trim(),rect:composer.rect,status:"open"};if(await send({op:"comment-add",round:id,comment})){setText("");setComposer(null);flash("Đã gửi comment")}};
 useEffect(()=>{const key=(e:KeyboardEvent)=>{const t=e.target as HTMLElement;if(/input|textarea|select/i.test(t.tagName))return;if(e.key==="c"||e.key==="C")setMode(m=>m==="comment"?"play":"comment");if(e.key==="Escape"){setComposer(null);setMode("play")}if(e.key==="[")togglePanel("left");if(e.key==="]")togglePanel("right");if(e.key==="\\")togglePanel("both")};addEventListener("keydown",key);return()=>removeEventListener("keydown",key)},[togglePanel]);
 const pins=current&&!dirty?current.comments:[];
 return <div className="ir-app">
  <header className="ir-top">
   <button type="button" className="ir-icon" onClick={()=>togglePanel("left")} aria-pressed={panels.left} aria-label={panels.left?"Ẩn điều khiển":"Hiện điều khiển"} title={`${panels.left?"Ẩn":"Hiện"} điều khiển ( [ )`}>{panels.left?<PanelLeftClose size={18}/>:<PanelLeftOpen size={18}/>}</button>
   <strong className="ir-brand">Iteration Room</strong>
   <span className="ir-title">Thanh toán · {featureOf(config.feature).label}</span>
   <span className="ir-sub">{`Round ${Math.max(0,...room.rounds.map(r=>r.n))+1}`}{current?` · từ Round ${current.n}${dirty?" · đang chỉnh":""}`:""}</span>
   <span className="ir-grow"/>
   {error&&<span className="ir-error" role="alert">{error}</span>}
   <a className="ir-btn ir-btn-ghost" href={`${COPY}${state.url}${feeCaseParam(config)}&feeLayout=${config.picks.fee}${paramsOf(config.picks)}`} target="_blank" rel="noreferrer">Mở màn ↗</a>
   <button type="button" className="ir-icon" onClick={()=>togglePanel("right")} aria-pressed={panels.right} aria-label={panels.right?"Ẩn Rounds":"Hiện Rounds"} title={`${panels.right?"Ẩn":"Hiện"} Rounds ( ] )`}>{panels.right?<PanelRightClose size={18}/>:<PanelRightOpen size={18}/>}{!panels.right&&room.rounds.length>0&&<span className="ir-icon-badge">{room.rounds.length}</span>}</button>
  </header>
  <div className="ir-work" data-left={panels.left||undefined} data-right={panels.right||undefined}>
   {panels.left&&<Controls config={config} set={setConfig} axis={axis} setAxis={setAxis}/>}
   <main className="ir-main">
    <Canvas config={config} axis={axis} setPicks={picks=>setConfig(c=>({...c,picks}))} reload={reload} mode={mode} comments={pins} active={focus} draft={composer?.rect??null} onRegion={(rect,a)=>{setComposer({rect,x:a.x,y:a.y});setText("")}}/>
    {composer&&<form className="ir-composer" style={{left:Math.min(composer.x,innerWidth-340),top:Math.min(composer.y+8,innerHeight-190)}} onSubmit={e=>{e.preventDefault();void submit()}}>
     <textarea autoFocus value={text} onChange={e=>setText(e.target.value)} placeholder="Cần AI sửa gì ở vùng này?" rows={3} maxLength={2000} onKeyDown={e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();void submit()}}}/>
     <div><small>{current&&!dirty?`Gắn vào Round ${current.n}`:"Sẽ lưu thành round mới"}</small><button type="button" className="ir-btn ir-btn-ghost" onClick={()=>setComposer(null)} aria-label="Huỷ"><X size={14}/></button><button type="submit" className="ir-btn ir-btn-primary" disabled={!text.trim()}>Gửi</button></div>
    </form>}
    <div className="ir-dock" role="toolbar" aria-label="Công cụ">
     <div className="ir-seg ir-seg-dock" role="tablist">
      <button type="button" role="tab" aria-selected={mode==="play"} onClick={()=>{setMode("play");setComposer(null)}}><MousePointer2 size={15}/>Tương tác</button>
      <button type="button" role="tab" aria-selected={mode==="comment"} onClick={()=>setMode("comment")} title="Phím C — khoanh trên phone Kết hợp"><MessageSquarePlus size={15}/>Khoanh vùng</button>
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
