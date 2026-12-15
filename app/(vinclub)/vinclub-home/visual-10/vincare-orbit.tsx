"use client";
import {useEffect,useRef,type PointerEvent,type KeyboardEvent} from 'react';
import {MembershipCardFace} from './membership-card-face';
import './vincare-orbit.css';

/** DOM adaptation of Colour Orbit Cards: 8s, three 120° turns with reading holds.
 * Source: Native-Cook/native-cook, blocks/cards/colour-orbit-cards/ColourOrbitCards.tsx.
 * VinClub card faces and landscape proportions belong to this app. */
const TIERS=['Thành viên','Vàng','Bạch Kim'];
const smooth=(n:number)=>{const t=Math.min(1,Math.max(0,n));return t*t*t*(10+t*(-15+6*t))};
const segment=(t:number,start:number,end:number)=>smooth((t-start)/(end-start));
const turnAt=(seconds:number)=>120*(segment(seconds,1,2)+segment(seconds,3.1,4.1)+segment(seconds,5.2,6.3));

export function VinCareOrbit({active,reduced}:{active:boolean;reduced:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const cards=useRef<(HTMLDivElement|null)[]>([]);
 const runtime=useRef({time:0,turn:0,offset:0,velocity:0,holdUntil:0,returnStart:0,returnOffset:0,hidden:false});
 const drag=useRef<{id:number;x:number;offset:number;lastX:number;lastTime:number}|null>(null);
 const paint=(turn:number)=>{
  runtime.current.turn=turn;
  if(root.current)root.current.dataset.turn=turn.toFixed(2);
  cards.current.forEach((node,index)=>{
   if(!node)return;
   const angle=(index*120-turn)*Math.PI/180,depth=Math.cos(angle);
   const scale=.72+.28*(depth+1)/2,yaw=.5+.5*Math.abs(depth);
   node.style.transform=`translate(-50%,-50%) translate3d(${Math.sin(angle)*112}px,${-13*depth}px,0) scale(${scale*yaw},${scale}) skewY(${-Math.sin(angle)*6.84}deg) rotate(${Math.sin(angle)*2.5}deg)`;
   node.style.zIndex=String(Math.round((depth+1)*100));
   node.style.filter=`blur(${1.8*Math.max(0,1-depth)}px) brightness(${.72+.28*(depth+1)/2})`;
   node.dataset.front=String(depth>.9);
  });
 };
 useEffect(()=>{
  const s=runtime.current;s.time=0;s.offset=0;s.velocity=0;s.holdUntil=0;s.returnStart=0;paint(0);
  if(!active||reduced)return;
  let frame=0,last=performance.now();
  const visibility=()=>{s.hidden=document.hidden;last=performance.now()};visibility();
  const tick=(now:number)=>{
   const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
   if(!s.hidden){
    if(drag.current||now<s.holdUntil){
     if(!drag.current){s.offset+=s.velocity*dt;s.velocity*=Math.exp(-8*dt)}
    }else if(Math.abs(s.offset)>.01){
     if(!s.returnStart){s.returnStart=now;s.returnOffset=s.offset}
     s.offset=s.returnOffset*(1-smooth((now-s.returnStart)/400));
    }else{s.offset=0;s.returnStart=0;s.time=(s.time+dt)%8}
    paint(turnAt(s.time)+s.offset);
   }
   frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);document.addEventListener('visibilitychange',visibility);
  return()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',visibility);drag.current=null};
 },[active,reduced]);
 const nudge=(direction=1)=>{if(reduced)return;const s=runtime.current;s.offset+=direction*120;s.holdUntil=performance.now()+2000;s.returnStart=0;s.velocity=0;paint(turnAt(s.time)+s.offset)};
 const down=(event:PointerEvent<HTMLDivElement>)=>{
  if(!active||reduced||(event.pointerType==='mouse'&&event.button!==0))return;
  event.stopPropagation();event.currentTarget.setPointerCapture(event.pointerId);
  const s=runtime.current;s.velocity=0;s.returnStart=0;
  drag.current={id:event.pointerId,x:event.clientX,offset:s.offset,lastX:event.clientX,lastTime:event.timeStamp};
 };
 const move=(event:PointerEvent<HTMLDivElement>)=>{
  const d=drag.current;if(!d||d.id!==event.pointerId)return;
  event.stopPropagation();const s=runtime.current;
  s.offset=d.offset-(event.clientX-d.x)*.65;
  s.velocity=Math.max(-360,Math.min(360,-(event.clientX-d.lastX)/Math.max(1,event.timeStamp-d.lastTime)*650));
  d.lastX=event.clientX;d.lastTime=event.timeStamp;paint(turnAt(s.time)+s.offset);
 };
 const up=(event:PointerEvent<HTMLDivElement>)=>{
  const d=drag.current;if(!d||d.id!==event.pointerId)return;event.stopPropagation();drag.current=null;
  if(Math.abs(event.clientX-d.x)<6)nudge();
  else{runtime.current.holdUntil=performance.now()+2000;runtime.current.returnStart=0}
  if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
 };
 const cancel=()=>{drag.current=null;runtime.current.velocity=0;runtime.current.holdUntil=performance.now()+2000};
 const key=(event:KeyboardEvent)=>{if(['Enter',' ','ArrowRight','ArrowLeft'].includes(event.key)){event.preventDefault();event.stopPropagation();nudge(event.key==='ArrowLeft'?-1:1)}};
 return <div ref={root} className="vincare-orbit" role="button" tabIndex={active?0:-1} aria-label="Xoay các mẫu thẻ hội viên VinClub" aria-disabled={reduced||undefined} data-running={active&&!reduced||undefined} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel} onKeyDown={key}>
  <span className="vincare-orbit-shadow" aria-hidden="true"/>
  {TIERS.map((tier,index)=><div key={tier} ref={node=>{cards.current[index]=node}} className="v15ob-card vincare-orbit-card" aria-hidden="true"><MembershipCardFace tier={tier} showPoints={false}/><span className="vincare-orbit-shine"/></div>)}
 </div>;
}
