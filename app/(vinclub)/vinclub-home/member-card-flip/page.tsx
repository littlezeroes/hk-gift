"use client";
import {useEffect,useRef,useState} from "react";
import {Button} from "@vinclub/components/ui/button";
import {BatteryFull,ChevronLeft,ChevronRight,Pause,Play,Signal,Wifi} from "lucide-react";
import {MembershipCardFace} from "../visual-10/membership-card-face";
import "../visual-10/gold-home.css";
import "../visual-10/red-shader.css";
import "./screen.css";
const TIERS=["Vàng","Bạch Kim","Kim Cương","Thành viên"];
const AMBIENT=[{core:"217 176 111",edge:"160 105 43"},{core:"219 211 217",edge:"144 164 192"},{core:"178 156 113",edge:"119 137 180"},{core:"46 178 186",edge:"17 106 126"}];
export default function MemberCardFlip(){
 const [playing,setPlaying]=useState(true),[reduced,setReduced]=useState(false),[busy,setBusy]=useState(false);
 const nodes=useRef(new Map<string,HTMLDivElement>()),stage=useRef<HTMLDivElement>(null),ambient=useRef<HTMLDivElement>(null),drag=useRef<number|null>(null);
 const timeline=useRef({time:0,target:0,playing:true,reduced:false});
 useEffect(()=>{timeline.current.playing=playing},[playing]);
 useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const update=()=>{timeline.current.reduced=media.matches;setReduced(media.matches);if(media.matches)setPlaying(false)};update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[]);
 useEffect(()=>{
  let raf=0,last=0;

  const tick=(now:number)=>{const delta=last?Math.min((now-last)/1000,.05):0;last=now;const clock=timeline.current;
   if(!clock.reduced&&!document.hidden){if(clock.playing)clock.time+=delta/1.45;else if(clock.time<clock.target)clock.time=Math.min(clock.target,clock.time+delta/1.45)}
   const t=clock.reduced?clock.target:clock.time;const index=((Math.floor(t+.5)%TIERS.length)+TIERS.length)%TIERS.length;
   const scale=(stage.current?.clientWidth??309)/334;
   // Tangent planes on one cylinder: R > half card height prevents intersections.
   // Periodic speed shaping has matching position and velocity at every cycle seam.
   const eased=t-.045*Math.sin(t*Math.PI*2),radius=128*scale;
   const phase=((eased%TIERS.length)+TIERS.length)%TIERS.length;
   ambient.current?.querySelectorAll<HTMLElement>("[data-glow]").forEach((node,i)=>{const distance=Math.min(Math.abs(phase-i),TIERS.length-Math.abs(phase-i));const weight=Math.max(0,1-distance);node.style.opacity=String(weight*weight*(3-2*weight));});
   TIERS.forEach((tier,i)=>{const node=nodes.current.get(tier);if(!node)return;const angle=(eased-i)*Math.PI/2,y=radius*Math.sin(angle),z=radius*Math.cos(angle)-radius+38*scale,rx=-angle*180/Math.PI;node.style.transform=`translate3d(0,${y}px,${z}px) rotateX(${rx}deg)`;node.style.removeProperty("z-index");node.style.setProperty("--face-shade",String(.06+.18*(1-Math.abs(Math.cos(angle)))));node.style.setProperty("--reflection-x",`${50+Math.sin(angle)*65}%`);node.style.setProperty("--reflection-strength",String(.18+.32*Math.pow(1-Math.abs(Math.cos(angle)),1.5)));node.style.setProperty("--metal-brightness",String(.88+.18*Math.abs(Math.cos(angle+.35))));node.setAttribute("aria-hidden",String(i!==index))});
   const moving=!clock.playing&&clock.time<clock.target;setBusy(moving);raf=requestAnimationFrame(tick)
  };raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)
 },[]);
 const manual=()=>{setPlaying(false);const clock=timeline.current;clock.playing=false;clock.target=Math.floor(clock.time+1.001);if(clock.reduced)clock.time=clock.target};
 return <main className="mcf-stage"><div className="mcf-phone"><header><div className="mcf-status"><span>9:41</span><span><Signal size={16}/><Wifi size={16}/><BatteryFull size={22}/></span></div><nav><Button variant="secondary" aria-label="Về Home V15" onClick={()=>location.href="/vinclub-home/v15"}><ChevronLeft size={24}/></Button><span>VINCLUB</span><Button variant="secondary" aria-label={playing?"Dừng chuyển động":"Phát chuyển động"} aria-pressed={playing} disabled={reduced} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={19}/>:<Play size={19}/>}</Button></nav></header>
 <section className="mcf-heading"><h1>Thẻ hội viên</h1></section>
 <section className="mcf-showcase" aria-label="Khám phá các hạng thẻ"><div ref={ambient} className="mcf-ambient" aria-hidden="true">{AMBIENT.map((color,i)=><span key={TIERS[i]} data-glow={TIERS[i]} style={{"--ambient-core":color.core,"--ambient-edge":color.edge,opacity:i===0?1:0} as React.CSSProperties}/>)}</div><div ref={stage} className="mcf-deck" data-busy={busy||undefined} onPointerDown={e=>{drag.current=e.clientY}} onPointerUp={e=>{if(drag.current!==null&&Math.abs(e.clientY-drag.current)>25)manual();drag.current=null}}>{TIERS.map((tier,depth)=><div className="mcf-card" key={tier} ref={node=>{if(node)nodes.current.set(tier,node);else nodes.current.delete(tier)}} style={{"--depth":depth} as React.CSSProperties} aria-hidden={depth!==0}>{[0,1,2,3,4,5,6,7,8].map(slice=><span key={slice} className="mcf-card-rim" data-tier={tier} aria-hidden="true" style={{"--slice":slice} as React.CSSProperties}/>)}<span className="mcf-side mcf-side-top" aria-hidden="true"/><span className="mcf-side mcf-side-bottom" aria-hidden="true"/><span className="mcf-side mcf-side-left" aria-hidden="true"/><span className="mcf-side mcf-side-right" aria-hidden="true"/><div className="mcf-card-front"><MembershipCardFace tier={tier} showPoints={false}/></div><div className="mcf-card-back"><MembershipCardFace tier={tier} showPoints={false}/></div></div>)}</div></section>
 <footer className="mcf-bottom"><Button variant="primary" onClick={()=>location.href="/vinclub-home/v15"}>Khám phá VinClub<ChevronRight size={18}/></Button><div className="mcf-home-indicator"/></footer></div></main>;
}
