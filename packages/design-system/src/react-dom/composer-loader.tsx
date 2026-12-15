"use client";
/* Port của BoardUI "Composer Loader" (https://www.boardui.com/components/composer-loader), bỏ phụ thuộc cx/template-copy.
   Dải sáng ánh ngũ sắc chạy quanh viền pill với tốc độ đều (dash trên stroke SVG pathLength-normalized), 3 lớp: bloom rộng, glow sát, vạch sắc dẫn đầu.
   `active` fade toàn bộ hiệu ứng 450ms. `surface=false` khi pill đã tự vẽ nền (ô search V15). */
import {useEffect,useId,useRef,useState,type CSSProperties,type ReactNode} from "react";
import "./styles/home/composer-loader.css";
import {v15Runtime} from "./runtime";
export interface ComposerLoaderProps{children?:ReactNode;active?:boolean;colors?:[string,string,string,string];speed?:number;intensity?:number;bloom?:number;bloomStrength?:number;arc?:number;reverse?:boolean;radius?:number;line?:number;bloomOnly?:boolean;surface?:boolean;taper?:number;blend?:CSSProperties["mixBlendMode"];offset?:number;className?:string}
const DEFAULT_COLORS:[string,string,string,string]=v15Runtime.composerDefaultColors as [string,string,string,string];
const hexTriplet=(hex:string)=>[parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)];
export function ComposerLoader({children,active=true,colors=DEFAULT_COLORS,speed=v15Runtime.composer.speed,intensity=v15Runtime.composer.intensity,bloom=v15Runtime.composer.bloom,bloomStrength=v15Runtime.composer.bloomStrength,arc=v15Runtime.composer.arc,reverse=false,radius,line=v15Runtime.composer.line,bloomOnly=false,surface=true,taper=0,blend,offset=0,className}:ComposerLoaderProps){
 const gradientId=`bui-cl-${useId().replace(/[^a-zA-Z0-9]/g,"")}`;
 const clipRef=useRef<HTMLSpanElement>(null);
 const [box,setBox]=useState(v15Runtime.composer.initialBox);
 useEffect(()=>{const el=clipRef.current;if(!el)return;const observer=new ResizeObserver(()=>setBox({w:Math.max(1,el.clientWidth),h:Math.max(1,el.clientHeight)}));observer.observe(el);return()=>observer.disconnect()},[]);
 const [c0,c1,c2,c3]=colors;
 const mid=`rgb(${hexTriplet(c1).map((v,i)=>Math.round((v+hexTriplet(c2)[i])/2)).join(",")})`;
 const band=(arc/360)*100;
 const rx=radius??box.h/2;
 const cornerRadius=radius??"var(--vp-radius-chip)";
 const direction=reverse?"reverse":"normal";
 const cornerR=Math.min(rx,box.w/2,box.h/2);
 const perimeter=Math.max(1,2*(box.w+box.h)-8*cornerR+2*Math.PI*cornerR);
 const pxUnits=(px:number)=>(px*100)/perimeter;
 const dashPhase=(len:number,backPx:number)=>(reverse?pxUnits(backPx):len-band+pxUnits(backPx))-offset*100;
 const TAPER_STEPS=v15Runtime.composer.taperSteps;
 const CRISP_BLUR=taper>0?Math.max(0.5,line*0.8):0.5;
 const stroke=(width:number,blur:number,opacity:number,dashLen:number,backPx:number)=>{const copies=taper>0?TAPER_STEPS:1;return Array.from({length:copies},(_,index)=>{const len=dashLen*(1-(taper*index)/copies);const phase=dashPhase(dashLen,backPx)-(dashLen-len)/2;return <rect key={index} x={0} y={0} width={box.w} height={box.h} rx={rx} pathLength={100} fill="none" stroke={`url(#${gradientId})`} strokeWidth={width} strokeLinecap="round" strokeDasharray={`${len} ${100-len}`} className="bui-composer-loader-rect" filter={blur>0?`url(#${gradientId}-b${String(blur).replace(".","_")})`:undefined} style={{opacity:opacity/copies,animation:`bui-composer-loader-dash ${speed}s linear ${(phase*speed)/100}s infinite ${direction}`}}/>})};
 const blurFilter=(r:number)=><filter key={r} id={`${gradientId}-b${String(r).replace(".","_")}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={r}/></filter>;
 return <div className={["bui-composer-loader",className].filter(Boolean).join(" ")}>
  {surface&&<span aria-hidden className="absolute inset-0 shadow-xs" style={{position:"absolute",inset:0,borderRadius:cornerRadius,backgroundColor:"var(--vp-color-background-surface-primary)"}}/>}
  <span ref={clipRef} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",borderRadius:cornerRadius,opacity:active?1:0,transition:v15Runtime.composer.transition,mixBlendMode:blend}}>
   <svg width="100%" height="100%" viewBox={`0 0 ${box.w} ${box.h}`} preserveAspectRatio="none" style={{opacity:intensity,display:"block"}}>
    <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={c0}/><stop offset="30%" stopColor={c1}/><stop offset="50%" stopColor={mid}/><stop offset="70%" stopColor={c2}/><stop offset="100%" stopColor={c3}/></linearGradient>{[14,6,CRISP_BLUR].map(blurFilter)}</defs>
    {bloom>0&&stroke(bloom*2,14,bloomStrength,band*0.9,bloom+16)}
    {!bloomOnly&&stroke(line*3.2,6,0.8,band*0.95,10)}
    {!bloomOnly&&stroke(line,CRISP_BLUR,1,band,0)}
   </svg>
  </span>
  {children!==undefined&&<div className="relative" style={{position:"relative"}}>{children}</div>}
 </div>;
}
