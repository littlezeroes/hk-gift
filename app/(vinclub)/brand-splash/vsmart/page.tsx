"use client";
import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import {useEffect,useRef,useState} from "react";
import { ClubButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import "../glass-studies.css";
import "./vsmart.css";

/** Standalone VinPay app splash. No VinClub screen or ecosystem icons. */
export default function VinPaySplashPage(){
 const video=useRef<HTMLVideoElement>(null);
 const [ready,setReady]=useState(false),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false);
 const play=()=>{const node=video.current;if(!node)return;node.currentTime=0;node.playbackRate=1.5;setPaused(false);void node.play().catch(()=>setPaused(true));};
 useEffect(()=>{
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  const apply=()=>{setReduced(media.matches);if(media.matches){video.current?.pause();}else{const node=video.current;if(node){node.playbackRate=1.5;void node.play().catch(()=>setPaused(true));}}};
  apply();media.addEventListener("change",apply);return()=>media.removeEventListener("change",apply);
 },[]);
 return <main className="vsmart-preview glass-studies"><DeviceFrameSurface profile="wallet-display" className="vsmart-preview-phone"><section className="glass-phone glass-launch vsmart-launch" data-look="jewel-glass" aria-label="Splash VinPay" data-video-ready={ready} data-reduced={reduced}>
  <header className="glass-phone__status" aria-hidden="true"><span>9:41</span><span>5G ▰</span></header>
  <div className="glass-phone__stage prism-film vsmart-film" aria-label="Logo VinPay kính optical xoay 3D">
   <img className="vsmart-render-poster" src="/brand-splash/vsmart-optical-poster.png" alt="Logo VinPay kính 3D"/>
   <video ref={video} className="vsmart-render-video" src="/brand-splash/vsmart-optical-60fps.mp4" muted playsInline preload="auto" onPlaying={()=>{setReady(true);setPaused(false)}} onError={()=>setPaused(true)} aria-label="Video 3D VinPay"/>
  </div>
  <section className="glass-phone__identity" aria-label="VinPay"><span className="vsmart-wordmark">VinPay</span></section>
  <div className="vsmart-home-indicator" aria-hidden="true"/>
 </section></DeviceFrameSurface><div className="vsmart-preview-controls"><Button variant="secondary" size="32" onClick={play}>{paused?"Phát video 3D":"Xem lại splash VinPay"}</Button><a href="/brand-splash/vsmart-optical-60fps.mp4" download>Tải MP4 3D</a></div></main>;
}
