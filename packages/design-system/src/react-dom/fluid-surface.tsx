"use client";
import {useEffect,useRef,useState} from "react";
import {v15Runtime} from "./runtime";
import {MeshGradient} from "@paper-design/shaders-react";

/** Token colors and visibility-aware animation for the V14 material option. */
export function FluidSurface({tone}:{tone:"gold"|"ruby"|"bronze"|"browngold"|"wineblack"|"brandgold"|"blackgold"}){
 const host=useRef<HTMLSpanElement>(null);
 const [colors,setColors]=useState<string[]>();
 const [moving,setMoving]=useState(false);
 useEffect(()=>{
  const node=host.current;if(!node)return;
  /* browngold: nâu đậm → Gold brand → nâu vừa → nâu sâu (chỉ vàng và nâu, không pha trắng); shader mạnh (speed/distortion/swirl cao hơn) để đọc ra "vàng" thay vì nâu đen */
  /* wineblack: Key Black → Wine Red brand → wine sâu → Key Black (Brand Guideline p.9) */
  /* brandgold: Gold brand chủ đạo, xen gold sâu (gold 78% trên Key Black) để có chuyển động, icon đen */
  /* blackgold: Key Black chủ đạo, ánh gold nhẹ chạy qua */
  const tokens=tone==="blackgold"?["--qr-key-black","--qr-black-gold","--qr-key-black","--qr-key-black"]:tone==="brandgold"?["--vinclub-primary-gold","--qr-gold-deep","--vinclub-primary-gold","--qr-gold-deep2"]:tone==="wineblack"?["--qr-key-black","--qr-wine","--qr-wine-deep","--qr-key-black"]:tone==="browngold"?["--qr-brown-dark","--vinclub-primary-gold","--qr-brown-mid","--qr-brown-deep"]:tone==="bronze"?["--color-grey-1000","--vinclub-primary-gold","--color-grey-1000","--vinclub-primary-gold"]:tone==="ruby"?["--color-grey-1000","--color-red-700","--color-red-600","--color-grey-1000"]:["--gold-highlight","--gold-mid","--gold-shadow","--gold-mid"];
  const probe=document.createElement("span");node.appendChild(probe);
  const canvas=document.createElement("canvas");canvas.width=canvas.height=1;const context=canvas.getContext("2d")!;
  setColors(tokens.map(token=>{probe.style.color=`var(${token})`;context.clearRect(0,0,1,1);context.fillStyle=getComputedStyle(probe).color;context.fillRect(0,0,1,1);const rgb=context.getImageData(0,0,1,1).data;return "#"+Array.from(rgb.slice(0,3)).map(value=>value.toString(16).padStart(2,"0")).join("")}));probe.remove();
  let visible=false;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  /* html[data-fluid-pause]: the page is loading something heavy (e.g. the Tiện ích frame); hold the shader still meanwhile. */
  const root=document.documentElement;
  const sync=()=>setMoving(visible&&!document.hidden&&!reduced.matches&&!root.hasAttribute("data-fluid-pause"));
  const paused=new MutationObserver(sync);paused.observe(root,{attributes:true,attributeFilter:["data-fluid-pause"]});
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});
  observer.observe(node);document.addEventListener("visibilitychange",sync);reduced.addEventListener("change",sync);
  return()=>{observer.disconnect();paused.disconnect();document.removeEventListener("visibilitychange",sync);reduced.removeEventListener("change",sync)};
 },[tone]);
 return <span ref={host} className={`ruby-fluid ruby-fluid-${tone}`} aria-hidden="true">{colors&&<MeshGradient colors={colors} speed={moving?(tone==="browngold"||tone==="wineblack"||tone==="brandgold"||tone==="blackgold"?v15Runtime.fluidSurface.speed.rich:tone!=="gold"?v15Runtime.fluidSurface.speed.colored:v15Runtime.fluidSurface.speed.gold):0} distortion={tone==="browngold"||tone==="wineblack"||tone==="brandgold"||tone==="blackgold"?v15Runtime.fluidSurface.distortion.rich:tone!=="gold"?v15Runtime.fluidSurface.distortion.colored:v15Runtime.fluidSurface.distortion.gold} swirl={tone==="browngold"||tone==="wineblack"||tone==="brandgold"||tone==="blackgold"?v15Runtime.fluidSurface.swirl.rich:tone!=="gold"?v15Runtime.fluidSurface.swirl.colored:v15Runtime.fluidSurface.swirl.gold} grainMixer={0} grainOverlay={0} scale={tone!=="gold"?v15Runtime.fluidSurface.scale.colored:v15Runtime.fluidSurface.scale.gold} rotation={v15Runtime.fluidSurface.rotation} maxPixelCount={tone==="bronze"?v15Runtime.fluidSurface.maxPixelCount.bronze:tone==="ruby"?v15Runtime.fluidSurface.maxPixelCount.ruby:v15Runtime.fluidSurface.maxPixelCount.default}/>}</span>;
}
