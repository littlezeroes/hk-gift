"use client";
import {useEffect,useRef,type RefObject} from "react";
import {createPortal} from "react-dom";
/** Starts on the splash exit signal, lands as the Home card settles. */
export function GoldLogoHandoff({phone}:{phone:RefObject<HTMLDivElement|null>}){
 const image=useRef<HTMLImageElement>(null);
 useEffect(()=>{
  const host=phone.current;const node=image.current;
  if(!host||!node||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const card=host.querySelector<HTMLElement>('.gold-card-section');
  const face=host.querySelector<HTMLElement>('.gold-bank-card .gold-machined');
  const emblem=face?.querySelector<HTMLImageElement>('.gold-machined-emblem>img');
  if(!card||!face||!emblem)return;
  const frame=host.getBoundingClientRect();const rect=card.getBoundingClientRect();
  const scale=frame.width/host.offsetWidth;
  const height=face.offsetHeight*scale;const width=height*.58*1.044;const endHeight=height*.58;
  const endX=rect.left+rect.width/2-width/2;const endY=rect.top+height*.46-endHeight/2;
  const startSize=Math.min(frame.width*.48,190);const startX=frame.left+(frame.width-startSize)/2;const startY=frame.top+frame.height*.46-startSize/2;
  node.src=emblem.currentSrc||emblem.src;Object.assign(node.style,{left:`${endX}px`,top:`${endY}px`,width:`${width}px`,height:`${endHeight}px`});
  const origin=`translate(${startX-endX}px,${startY-endY}px) scale(${startSize/width},${startSize/endHeight})`;
  const animation=node.animate([
   {transform:origin,opacity:0,offset:0},
   {transform:origin,opacity:.75,offset:.16},
   {transform:'translate(0,0) scale(1)',opacity:1,offset:.82},
   {transform:'translate(0,0) scale(1)',opacity:0,offset:1},
  ],{duration:900,easing:'cubic-bezier(.22,.8,.22,1)',fill:'both'});
  return()=>animation.cancel();
 },[phone]);
 return createPortal(<img ref={image} className="gold-logo-handoff" alt="" aria-hidden="true"/>,document.body);
}
