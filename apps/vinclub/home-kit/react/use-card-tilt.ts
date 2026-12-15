"use client";
import {v15Runtime} from "./runtime";
import {useEffect, useRef, useState, type PointerEvent} from "react";
type PermissionOrientation = typeof DeviceOrientationEvent & {requestPermission?:()=>Promise<"granted"|"denied">};
const clamp=(n:number)=>Math.max(-v15Runtime.cardTilt.maxAngle,Math.min(v15Runtime.cardTilt.maxAngle,n));
export function useCardTilt(){
 const card=useRef<HTMLButtonElement>(null);
 const target=useRef({x:0,y:0});
 const reduced=useRef(false);
 const active=useRef(false);
 const baseline=useRef<{beta:number;gamma:number}|null>(null);
 const wake=useRef<()=>void>(()=>{});
 const [motion,setMotion]=useState<"off"|"on"|"denied"|"unsupported"|"https">("off");
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  reduced.current=preference.matches;
  const preferenceChange=()=>{reduced.current=preference.matches;if(preference.matches)target.current={x:0,y:0};wake.current()};
  preference.addEventListener('change',preferenceChange);
  let frame=0;let x=0,y=0;
  const paint=()=>{
   const tx=reduced.current?0:target.current.x,ty=reduced.current?0:target.current.y;
   x+=(tx-x)*v15Runtime.cardTilt.smoothing;y+=(ty-y)*v15Runtime.cardTilt.smoothing;
   card.current?.style.setProperty('--tilt-x',`${x.toFixed(3)}deg`);
   card.current?.style.setProperty('--tilt-y',`${y.toFixed(3)}deg`);
   card.current?.style.setProperty('--shine-x',`${50+y*v15Runtime.cardTilt.shineGain}%`);
   card.current?.style.setProperty('--shine-y',`${50-x*v15Runtime.cardTilt.shineGain}%`);
   card.current?.style.setProperty('--shine-opacity',`${Math.min(.2,(Math.abs(x)+Math.abs(y))*.012)}`);
   /* Đứng yên thì dừng vòng lặp (trước đây chạy 60fps mãi, đổi 5 CSS var mỗi frame → lag trên iPhone); có input thì wake() chạy lại. */
   if(Math.abs(tx-x)<.01&&Math.abs(ty-y)<.01){frame=0;return}
   frame=requestAnimationFrame(paint);
  };
  wake.current=()=>{if(!frame)frame=requestAnimationFrame(paint)};
  frame=requestAnimationFrame(paint);
  const orientation=(event:DeviceOrientationEvent)=>{
   if(!active.current||reduced.current||document.hidden||event.beta===null||event.gamma===null)return;
   if(!baseline.current)baseline.current={beta:event.beta,gamma:event.gamma};
   const beta=event.beta-baseline.current.beta,gamma=event.gamma-baseline.current.gamma;
   const angle=(screen.orientation?.angle??0)*Math.PI/180;
   target.current={x:clamp(-(beta*Math.cos(angle)+gamma*Math.sin(angle))*.45),y:clamp((gamma*Math.cos(angle)-beta*Math.sin(angle))*.45)};wake.current();
  };
  const reset=()=>{baseline.current=null;target.current={x:0,y:0};wake.current()};
  window.addEventListener('deviceorientation',orientation);
  screen.orientation?.addEventListener('change',reset);
  document.addEventListener('visibilitychange',reset);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('deviceorientation',orientation);screen.orientation?.removeEventListener('change',reset);document.removeEventListener('visibilitychange',reset);preference.removeEventListener('change',preferenceChange)};
 },[]);
 const enable=async()=>{
  if(active.current){active.current=false;baseline.current=null;target.current={x:0,y:0};wake.current();setMotion('off');return}
  if(!window.isSecureContext){setMotion('https');return}
  if(typeof DeviceOrientationEvent==='undefined'){setMotion('unsupported');return}
  try{
   const api=DeviceOrientationEvent as PermissionOrientation;
   if(api.requestPermission&&await api.requestPermission()!=='granted'){setMotion('denied');return}
   active.current=true;baseline.current=null;setMotion('on');
  }catch{setMotion('denied')}
 };
 const move=(event:PointerEvent<HTMLButtonElement>)=>{
  if(event.pointerType!=='mouse'||active.current||reduced.current)return;
  const rect=event.currentTarget.getBoundingClientRect();
  target.current={x:clamp(-(event.clientY-rect.top-rect.height/2)/rect.height*20),y:clamp((event.clientX-rect.left-rect.width/2)/rect.width*20)};wake.current();
 };
 const leave=()=>{if(!active.current){target.current={x:0,y:0};wake.current()}};
 return {card,move,leave,enable,motion};
}
