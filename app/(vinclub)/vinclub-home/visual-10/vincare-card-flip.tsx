"use client";
import {useEffect,useRef,type PointerEvent,type KeyboardEvent} from 'react';
import {MembershipCardFace} from './membership-card-face';
import './vincare-card-flip.css';
const TIERS=['Thành viên','Vàng','Bạch Kim'];
const ease=(n:number)=>{const t=Math.max(0,Math.min(1,n));return t*t*t*(10+t*(-15+6*t))};
/** Revolut Card Flip reference: front card flips downward into the back of the stack.
 * 2.4s per card is an app-authored timing, not a measured reference duration. */
export function VinCareCardFlip({active,reduced}:{active:boolean;reduced:boolean}){
 const root=useRef<HTMLDivElement>(null),cards=useRef<(HTMLDivElement|null)[]>([]);
 const state=useRef({time:0,hold:0,target:null as number|null,from:0,seekStarted:0});
 const drag=useRef<{x:number;time:number;id:number}|null>(null);
 const draw=(time:number)=>{
  const t=((time%7.2)+7.2)%7.2,front=Math.floor(t/2.4),p=ease(((t%2.4)-.8)/1.05);
  if(root.current){root.current.dataset.frontTier=TIERS[front];root.current.dataset.flip=p.toFixed(3)}
  cards.current.forEach((card,i)=>{
   if(!card)return;const rank=(i-front+3)%3;
   let y:number,scale:number,angle=0,z:number,opacity=1;
   if(rank===0){
    if(p<=.55){const out=ease(p/.55);y=8+70*out;scale=1-.12*out;angle=-105*out;z=angle>-80?3:0}
    else{const back=ease((p-.55)/.45);y=78-106*back;scale=.88-.08*back;angle=-105*(1-back);z=0}
   }
   else{y=8-rank*18+p*18;scale=1-rank*.1+p*.1;z=3-rank}
   card.style.transform=`translate(-50%,-50%) perspective(850px) translateY(${y}px) rotateX(${angle}deg) scale(${scale})`;
   card.style.zIndex=String(z);card.style.opacity=String(opacity);

  });
 };
 useEffect(()=>{
  state.current.time=0;state.current.target=null;draw(0);let frame=0,last=performance.now();
  const tick=(now:number)=>{
   const s=state.current;
   if(!document.hidden&&!drag.current){
    if(s.target!==null){const progress=Math.min(1,(now-s.seekStarted)/900);s.time=s.from+(s.target-s.from)*ease(progress);if(progress===1){s.time=s.target;s.target=null;s.hold=now+1500}}
    else if(now>s.hold)s.time+=Math.min(.05,(now-last)/1000);
   }
   last=now;draw(s.time);frame=requestAnimationFrame(tick)
  };
  if(active&&!reduced)frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);drag.current=null};
 },[active,reduced]);
 const seek=(target:number)=>{const s=state.current;s.from=s.time;s.target=target;s.seekStarted=performance.now()};
 const next=(dir=1)=>{if(reduced)return;seek((Math.floor(state.current.time/2.4)+dir)*2.4)};
 const down=(e:PointerEvent<HTMLDivElement>)=>{if(!active||reduced||(e.pointerType==='mouse'&&e.button!==0))return;e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);state.current.target=null;drag.current={x:e.clientX,time:state.current.time,id:e.pointerId}};
 const move=(e:PointerEvent<HTMLDivElement>)=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;e.stopPropagation();state.current.time=d.time-(e.clientX-d.x)/100;draw(state.current.time)};
 const up=(e:PointerEvent<HTMLDivElement>)=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;e.stopPropagation();drag.current=null;if(Math.abs(e.clientX-d.x)<6)next();else seek(Math.round(state.current.time/2.4)*2.4);if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)};
 const key=(e:KeyboardEvent)=>{if(['Enter',' ','ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();e.stopPropagation();next(e.key==='ArrowLeft'?-1:1)}};
 return <div ref={root} className="vincare-card-flip" role="button" aria-label="Lật các mẫu thẻ hội viên VinClub" aria-disabled={reduced||undefined} tabIndex={active?0:-1} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{drag.current=null}} onKeyDown={key}>
  {TIERS.map((tier,i)=><div key={tier} ref={node=>{cards.current[i]=node}} className="v15ob-card vincare-flip-card" aria-hidden="true"><MembershipCardFace tier={tier} showPoints={false}/></div>)}
 </div>;
}
