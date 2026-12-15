"use client";
import {useEffect,useRef,useState,type ReactNode} from "react";
import {Button} from "@vinclub/components/ui/button";
import {ChevronLeft,RotateCcw} from "lucide-react";
import {Header} from "@vinclub/components/ui/header";
import {FixedBottom} from "@vinclub/components/ui/fixed-bottom";
import {MembershipCardFace} from "../visual-10/membership-card-face";
import "../visual-10/gold-home.css";
import "../visual-10/red-shader.css";
import "./envelope.css";
export function MemberCardEnvelopeExperience({tier="Thành viên",embedded=false,homeContent,getCardTarget,onEnter,onComplete}:{tier?:string;embedded?:boolean;homeContent?:ReactNode;getCardTarget?:()=>DOMRect|null;onEnter?:()=>void;onComplete?:()=>void}){
 const [version,setVersion]=useState(0),[reduced,setReduced]=useState(false),[phase,setPhase]=useState<"idle"|"preparing"|"flying"|"done">("idle");
 const [reveal,setReveal]=useState<"closed"|"opening"|"open">("closed");
 const pose=useRef<Animation|null>(null);
 const sourceCard=useRef<HTMLDivElement>(null),flight=useRef<HTMLDivElement>(null),home=useRef<HTMLDivElement>(null),origin=useRef<DOMRect|null>(null);
 const enterHome=()=>{if(phase!=="idle"||reveal!=="open")return;onEnter?.();setPhase("preparing")};
 useEffect(()=>{
  if(reveal!=="opening")return;
  const timer=window.setTimeout(()=>setReveal("open"),reduced?0:2650);
  return()=>window.clearTimeout(timer);
 },[reveal,reduced]);
 useEffect(()=>{
  if(reveal!=="closed"||phase!=="idle")return;
  const timer=window.setTimeout(()=>setReveal("opening"),reduced?0:1000);
  return()=>window.clearTimeout(timer);
 },[reveal,version,reduced,phase]);
 const complete=useRef(onComplete);complete.current=onComplete;
 useEffect(()=>{if(phase==="done")complete.current?.()},[phase]);
 const act=()=>{if(reveal==="open")enterHome()};
 const replay=()=>{setReveal("closed");setVersion(v=>v+1)};
 useEffect(()=>()=>pose.current?.cancel(),[]);
 useEffect(()=>{
  if(phase!=="preparing")return;
  let cancelled=false,frame=0,secondFrame=0;
  const rig=sourceCard.current?.closest<HTMLElement>(".envelope-rig");
  if(rig&&!reduced)pose.current=rig.animate([{transform:getComputedStyle(rig).transform},{transform:"translate3d(0,0,0) scale(.8)"}],{duration:280,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
  const images=Array.from(home.current?.querySelectorAll<HTMLImageElement>(".gold-bank-card img")??[]);
  const timeout=window.setTimeout(()=>{if(!cancelled)ready()},800);
  const ready=()=>{if(cancelled)return;window.clearTimeout(timeout);frame=requestAnimationFrame(()=>{secondFrame=requestAnimationFrame(()=>{if(cancelled)return;origin.current=sourceCard.current?.getBoundingClientRect()??null;setPhase("flying")})})};
  Promise.allSettled([...(pose.current?[pose.current.finished]:[]),...images.map(img=>img.decode())]).then(ready);
  return()=>{cancelled=true;window.clearTimeout(timeout);cancelAnimationFrame(frame);cancelAnimationFrame(secondFrame)};
 },[phase,reduced]);
 useEffect(()=>{
  if(phase!=="flying")return;
  let cancelled=false,frame=0,secondFrame=0;
  let animation:Animation|undefined;
  frame=requestAnimationFrame(()=>{secondFrame=requestAnimationFrame(()=>{
   if(cancelled)return;
   const target=home.current?.querySelector<HTMLElement>(".gold-bank-card"),node=flight.current,from=origin.current;
   if((!target&&!getCardTarget)||!node||!from||reduced){setPhase("done");return}
   const to=getCardTarget?.()??target?.getBoundingClientRect();if(!to){setPhase("done");return}const dx=to.x-from.x,dy=to.y-from.y,sx=to.width/from.width,sy=to.height/from.height;
   Object.assign(node.style,{left:`${from.x}px`,top:`${from.y}px`,width:`${from.width}px`,height:`${from.height}px`,visibility:"visible",transformOrigin:"0 0"});
   animation=node.animate([
    {transform:"translate3d(0,0,0) scale(1)",offset:0},
    {transform:`translate3d(${dx*.12}px,${Math.min(-32,dy*.2)}px,0) scale(1.035)`,offset:.22},
    {transform:`translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`,offset:1}
   ],{duration:1050,easing:"cubic-bezier(.22,.72,.18,1)",fill:"forwards"});
   animation.finished.then(()=>{if(!cancelled)setPhase("done")}).catch(()=>{});
  })});
  return()=>{cancelled=true;cancelAnimationFrame(frame);cancelAnimationFrame(secondFrame);animation?.cancel()};
 },[phase,reduced,getCardTarget]);
 useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const change=()=>setReduced(media.matches);change();media.addEventListener("change",change);return()=>media.removeEventListener("change",change)},[]);
 return <div className="envelope-experience" data-entry={phase} data-embedded={embedded||undefined}>{homeContent&&phase!=="idle"&&<div ref={home} className="envelope-home-stage">{homeContent}</div>}{phase!=="done"&&<main className="envelope-page"><div className="envelope-phone" data-material="silk-wine" data-reveal={reveal} data-exiting={phase==="flying"||undefined} data-reduced={reduced||undefined}><Header variant="large-title" className="envelope-header" largeTitle="Chào mừng bạn đến VinClub." leading={embedded?undefined:<Button variant="secondary" className="envelope-icon" aria-label="Về Home V15" onClick={()=>location.href="/vinclub-home/v15"}><ChevronLeft size={24}/></Button>} trailing={<Button variant="secondary" className="envelope-icon" aria-label="Xem lại mở phong bì" onClick={replay} disabled={reveal==="opening"}><RotateCcw size={20}/></Button>}/>
 <section key={version} className="envelope-sequence" aria-label={`Phong bì mở để lộ thẻ hạng ${tier}`}><div className="envelope-stage"><Button variant="secondary" className="envelope-card-hit" aria-label="Vào VinClub bằng thẻ hội viên" disabled={phase!=="idle"||reveal!=="open"} onClick={act}><span className="sr-only">Vào VinClub bằng thẻ hội viên</span></Button><div className="envelope-floor" aria-hidden/><div className="envelope-anchor"><div className="envelope-rig"><div className="envelope-body"><span className="envelope-inside-rule"/><div ref={sourceCard} className="envelope-card"><MembershipCardFace tier={tier} showPoints={false}/><span className="envelope-card-highlight" aria-hidden/></div><span className="envelope-corner corner-tl"/><span className="envelope-corner corner-tr"/><span className="envelope-corner corner-bl"/><span className="envelope-corner corner-br"/></div><div className="envelope-flap flap-left" aria-hidden><span/></div><div className="envelope-flap flap-right" aria-hidden><span/></div><div className="envelope-flap flap-bottom" aria-hidden/><div className="envelope-flap flap-top" aria-hidden><img className="envelope-inner-mark" src="/vinclub/pattern-lab/logo.svg" alt=""/><span className="envelope-seal"><img src="/vinclub/pattern-lab/logo.svg" alt=""/></span></div></div></div></div>
 </section>
 <FixedBottom className="envelope-action"><Button variant="primary" size="48" className="w-full" disabled={phase!=="idle"||reveal!=="open"} onClick={act}>Vào VinClub</Button></FixedBottom><div className="envelope-bottom" aria-hidden><div className="envelope-home-indicator"/></div></div></main>}{phase==="flying"&&<div ref={flight} className="envelope-flight-card" aria-hidden="true"><MembershipCardFace tier={tier} showPoints={false}/></div>}</div>;
}
