"use client";
import { useEffect, useRef, useState, memo } from "react";
import { MeshGradient } from "@paper-design/shaders-react";
export const ShaderSurface = memo(function ShaderSurface({tone="champagne",variant=1}:{tone?:string;variant?:number}){
 const ref=useRef<HTMLSpanElement>(null);const [colors,setColors]=useState<string[]>();const [moving,setMoving]=useState(false);
 useEffect(()=>{const node=ref.current;if(!node)return;const css=getComputedStyle(node);setColors([1,2,3,4].map(i=>css.getPropertyValue(`--s${i}`).trim()));let inView=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setMoving(inView&&!document.hidden&&!reduced.matches);const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;update()});observer.observe(node);document.addEventListener('visibilitychange',update);reduced.addEventListener('change',update);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);reduced.removeEventListener('change',update)}},[tone]);
 useEffect(()=>{const sync=()=>{const node=ref.current;if(!node)return;const css=getComputedStyle(node);setColors([1,2,3,4].map(i=>css.getPropertyValue(`--s${i}`).trim()))};const observer=new MutationObserver(sync);observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-v10"]});const frame=requestAnimationFrame(sync);return()=>{observer.disconnect();cancelAnimationFrame(frame)}},[tone]);
 return <span ref={ref} className={`s20-shader s20-shader-${tone}`} aria-hidden="true">{colors&&<MeshGradient className="s20-shader-canvas" colors={colors} speed={moving ? 0.16 : 0} distortion={.7} swirl={.6} grainMixer={.08} grainOverlay={.04} scale={variant===2?1.5:1.05} rotation={variant*35} maxPixelCount={180000}/>}</span>;
});
