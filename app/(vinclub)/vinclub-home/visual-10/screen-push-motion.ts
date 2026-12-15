"use client";
import {useCallback,useLayoutEffect,useRef} from "react";

/** Shared push/pop motion for full-screen web previews. Both screens stay mounted. */
export const screenPushMotion={duration:420,easing:"cubic-bezier(.22,.61,.36,1)",underlayOffset:"-25%"};
export function useScreenPush(active:boolean,onClosed:()=>void){
 const layer=useRef<HTMLDivElement>(null),animations=useRef<Animation[]>([]),closing=useRef(false),alive=useRef(false),callback=useRef(onClosed);
 callback.current=onClosed;
 useLayoutEffect(()=>{
  if(!active||!layer.current)return;
  alive.current=true;closing.current=false;
  const node=layer.current,underlay=document.querySelector<HTMLElement>(".gold-phone"),reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wasInert=underlay?.inert;
  if(underlay)underlay.inert=true;
  node.dataset.motionPhase="opening";
  const options:KeyframeAnimationOptions={duration:reduced?0:screenPushMotion.duration,easing:screenPushMotion.easing,fill:"both"};
  const incoming=node.animate([{transform:"translateX(100%)"},{transform:"translateX(0)"}],options);
  const list=[incoming];
  if(underlay){const base=getComputedStyle(underlay).transform;const transform=base==="none"?"":base+" ";list.push(underlay.animate([{transform:transform+"translateX(0)",filter:"brightness(1)"},{transform:transform+`translateX(${screenPushMotion.underlayOffset})`,filter:"brightness(.82)"}],options));}
  animations.current=list;
  incoming.finished.then(()=>{if(alive.current&&!closing.current)node.dataset.motionPhase="open"}).catch(()=>{});
  return()=>{alive.current=false;list.forEach(a=>a.cancel());animations.current=[];if(underlay)underlay.inert=wasInert??false;};
 },[active]);
 const close=useCallback(()=>{
  if(closing.current)return;closing.current=true;
  if(layer.current)layer.current.dataset.motionPhase="closing";
  const list=animations.current;
  if(!list.length||matchMedia("(prefers-reduced-motion: reduce)").matches){callback.current();return;}
  list.forEach(a=>a.reverse());
  Promise.all(list.map(a=>a.finished.catch(()=>{}))).then(()=>{if(alive.current)callback.current();});
 },[]);
 return {layer,close};
}
