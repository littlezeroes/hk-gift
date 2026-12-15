"use client";
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import './signup-utilities-scene.css';

const SERVICES=[
 {label:'Thanh toán',art:'scan'},
 {label:'Chuyển tiền',art:'transfer'},
 {label:'Hóa đơn',art:'bill'},
 {label:'Điện nước',art:'electricity'},
 {label:'Internet',art:'internet'},
 {label:'Nạp / rút',art:'deposit'},
];
/** Signup illustration only. Uses the existing 3D V-Smart render and option2 service artwork. */
export function SignupUtilitiesScene({active,reduced}:{active:boolean;reduced:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const video=useRef<HTMLVideoElement>(null);
 const [videoReady,setVideoReady]=useState(false);
 useEffect(()=>{const sync=()=>{const node=video.current;if(!node)return;if(!active||reduced||document.hidden){node.pause();return}void node.play().catch(()=>setVideoReady(false))};sync();document.addEventListener("visibilitychange",sync);return()=>{document.removeEventListener("visibilitychange",sync);video.current?.pause()}},[active,reduced]);
 const nodes=useRef<(HTMLDivElement|null)[]>([]);
 const size=useRef({width:350,height:332});
 const paint=(elapsed:number)=>{
  const {width,height}=size.current;
  const rx=width*.37,ry=height*.385;
  if(root.current)root.current.dataset.orbitTime=elapsed.toFixed(2);
  nodes.current.forEach((node,index)=>{
   if(!node)return;
   const a=-Math.PI/2+index*Math.PI/3+elapsed*Math.PI*2/30;
   node.style.transform=`translate3d(${rx*Math.cos(a)}px,${ry*Math.sin(a)}px,0)`;
  });
 };
 useEffect(()=>{
  let frame=0,elapsed=0,last=performance.now();
  const resize=()=>{if(root.current)size.current={width:root.current.clientWidth,height:root.current.clientHeight};paint(elapsed)};resize();const observer=new ResizeObserver(resize);if(root.current)observer.observe(root.current);
  const tick=(now:number)=>{if(!document.hidden)elapsed+=Math.min(.05,(now-last)/1000);last=now;paint(elapsed);frame=requestAnimationFrame(tick)};
  if(active&&!reduced)frame=requestAnimationFrame(tick);
  return()=>{cancelAnimationFrame(frame);observer.disconnect()};
 },[active,reduced]);
 return <div ref={root} className="signup-utilities-scene" role="img" aria-label="Logo V-Smart 3D ở giữa, xung quanh là Thanh toán, Chuyển tiền, Hóa đơn, Điện nước, Internet và Nạp rút" data-running={active&&!reduced||undefined}>
  <div className="signup-utilities-ring" aria-hidden="true"/>
  <div className="signup-utilities-logo" aria-hidden="true" data-video-ready={videoReady&&!reduced||undefined}><img src="/signup/vsmart-option2/poster.png" alt="" draggable={false}/><video ref={video} src="/signup/vsmart-option2/loop-60fps.mp4" poster="/signup/vsmart-option2/poster.png" muted playsInline loop preload="auto" onPlaying={()=>setVideoReady(true)} onError={()=>setVideoReady(false)}/></div>
  {SERVICES.map((service,index)=><div key={service.art} ref={node=>{nodes.current[index]=node}} className="signup-utilities-service" style={{'--service-index':index} as CSSProperties} aria-hidden="true"><img src={`/vinclub-assets/payment-icons/2/${service.art}.webp`} alt="" draggable={false}/><span>{service.label}</span></div>)}
 </div>;
}
