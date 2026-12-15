"use client";
/* Taste Lab · chấm mù 7 nhánh (A đối chứng · B Anthropic frontend-design · C Impeccable · D taste-skill · E VinPay DESIGN.md ·
   F taste.md · G DESIGN.md + taste.md + detector) trên 2 màn: Nhập số tiền (có đáp án) và Kết quả giao dịch (holdout).
   Màn do Codex dựng trong bản chép :3411 (core-wallet/lab/<nhánh>/<màn>). Nhãn 1–7 xáo cố định theo màn, chỉ lộ sau khi lưu.
   Lưu vào iteration-data/taste-lab.json qua /api/iteration-room/taste-lab: {screen, ranking:[nhánh…], reasons:{nhánh:lý do}}. */
import "../utilities-room/room.css";
import {useEffect,useMemo,useState} from "react";
import type {Room,RoomRound} from "@core-app/api/iteration-room/[room]/route";

const COPY="http://localhost:3411";
const ARMS=["A","B","C","D","E","F","G"] as const;
type Arm=typeof ARMS[number];
const NAMES:Record<Arm,string>={A:"Đối chứng",B:"Anthropic frontend-design",C:"Impeccable",D:"taste-skill",E:"VinPay DESIGN.md",F:"taste.md",G:"DESIGN.md + taste.md + detector"};
type Screen="amount"|"result";
const SCREENS:{id:Screen;title:string}[]=[{id:"amount",title:"Nhập số tiền"},{id:"result",title:"Kết quả giao dịch"}];
/* Xáo cố định (khác nhau giữa 2 màn) để không đoán nhãn theo vị trí. */
const ORDER:Record<Screen,Arm[]>={amount:["E","A","G","C","F","D","B"],result:["C","F","B","G","A","E","D"]};
const W=393,H=852,S=.5;

export default function TasteLab(){
 const [screen,setScreen]=useState<Screen>("amount");
 const [rank,setRank]=useState<Arm[]>([]);
 const [why,setWhy]=useState<Partial<Record<Arm,string>>>({});
 const [room,setRoom]=useState<Room>({room:"taste-lab",rounds:[]});
 const [reveal,setReveal]=useState(false);
 const [nonce,setNonce]=useState(0);
 /* Nhánh chưa dựng xong → "Đang dựng…" thay cho trang 404; kiểm lại mỗi 20s. */
 const [ready,setReady]=useState<Record<string,Record<string,number>>>({});
 useEffect(()=>{let on=true;const tick=()=>fetch("/api/taste-lab-status",{cache:"no-store"}).then(r=>r.json()).then(d=>{if(on)setReady(d)}).catch(()=>{});tick();const t=setInterval(tick,20000);return()=>{on=false;clearInterval(t)}},[]);
 useEffect(()=>{fetch("/api/iteration-room/taste-lab",{cache:"no-store"}).then(r=>r.json()).then(setRoom).catch(()=>{})},[]);
 useEffect(()=>{setRank([]);setWhy({});setReveal(false)},[screen]);
 const order=ORDER[screen];
 const saved=useMemo(()=>room.rounds.filter(r=>(r.config as {screen?:string})?.screen===screen),[room,screen]);
 const toggle=(a:Arm)=>setRank(r=>r.includes(a)?r.filter(x=>x!==a):[...r,a]);
 const save=async()=>{const round:RoomRound={id:Math.random().toString(36).slice(2,10),n:0,at:new Date().toISOString(),config:{screen,ranking:rank,reasons:why,order},comments:[]};
  const r=await fetch("/api/iteration-room/taste-lab",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({op:"round-add",round})});if(r.ok){setRoom(await r.json());setReveal(true)}};
 return <div className="ir-app">
  <header className="ir-top">
   <strong className="ir-brand">Taste Lab</strong>
   <div className="ir-seg" role="tablist">{SCREENS.map(s=><button key={s.id} type="button" role="tab" aria-selected={screen===s.id} onClick={()=>setScreen(s.id)}>{s.title}</button>)}</div>
   <span className="ir-sub">Chạm “Chọn” theo thứ tự thích nhất → kém nhất</span>
   <span className="ir-grow"/>
   <button type="button" className="ir-btn ir-btn-ghost" onClick={()=>setNonce(n=>n+1)}>Tải lại</button>
   <button type="button" className="ir-btn ir-btn-primary" disabled={rank.length<2} onClick={()=>void save()}>Lưu xếp hạng ({rank.length}/7)</button>
  </header>
  <main style={{flex:1,overflow:"auto",padding:"20px 24px"}}>
   <div style={{display:"flex",gap:20,width:"max-content",margin:"0 auto"}}>
    {order.map((a,i)=>{const r=rank.indexOf(a);return <figure key={a} style={{margin:0,display:"flex",flexDirection:"column",gap:8,width:W*S}}>
     <figcaption style={{display:"flex",alignItems:"center",gap:8}}>
      <strong style={{fontSize:16}}>{i+1}</strong>
      {reveal&&<span style={{fontSize:12,color:"var(--ir-muted)"}}>{a} · {NAMES[a]}</span>}
      <span className="ir-grow"/>
      <button type="button" className={`ir-btn ${r>=0?"":"ir-btn-primary"}`} disabled={ready[a]?.[screen]!==200} onClick={()=>toggle(a)}>{r>=0?`Hạng ${r+1}`:"Chọn"}</button>
     </figcaption>
     <div className="ir-device" style={{width:W*S,height:H*S}}>
      <div className="ir-device-inner" style={{width:W,height:H,transform:`scale(${S})`}}>
       {ready[a]?.[screen]!==200?<div style={{width:W,height:H,display:"flex",alignItems:"center",justifyContent:"center",background:"var(--ir-stage)",color:"var(--ir-muted)",fontSize:28}}>{ready[a]?"Đang dựng…":"Đang kiểm…"}</div>:
       <iframe key={`${a}-${screen}-${nonce}-${ready[a]?.[screen]}`} title={`Phương án ${i+1}`} src={`${COPY}/core-wallet/lab/${a}/${screen}`} style={{width:W,height:H,border:0,background:"#fff",display:"block"}} loading="lazy"/>}
      </div>
     </div>
     <textarea placeholder="Vì sao?" rows={2} value={why[a]??""} onChange={e=>setWhy(w=>({...w,[a]:e.target.value}))} style={{width:"100%",resize:"vertical",background:"var(--ir-panel)",border:"1px solid var(--ir-line)",borderRadius:8,padding:"6px 8px",fontSize:12}}/>
    </figure>})}
   </div>
   {saved.length>0&&<section style={{maxWidth:900,margin:"24px auto 0",fontSize:13,color:"var(--ir-muted)"}}>
    <div style={{color:"var(--ir-fg)",fontWeight:600,marginBottom:6}}>Đã lưu ({saved.length})</div>
    {saved.map(r=>{const c=r.config as {ranking:Arm[];reasons:Record<string,string>};return <p key={r.id} style={{margin:"0 0 6px"}}>{new Date(r.at).toLocaleString("vi-VN")}: {c.ranking.map((a,i)=>`${i+1}. ${a} ${NAMES[a]}${c.reasons?.[a]?` — “${c.reasons[a]}”`:""}`).join(" · ")}</p>})}
   </section>}
  </main>
 </div>;
}
