"use client";
import {useEffect,useId,useState} from "react";

type Lens={id:string;map:string;width:number;height:number};
/** Edge-localized refraction: neutral map in the centre, curved displacement at the rim. */
function lensMap(width:number,height:number,radius:number){
 const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext("2d");if(!ctx)return "";
 const pixels=ctx.createImageData(width,height),cx=width/2,cy=height/2;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const qx=Math.abs(x-cx)-(cx-radius),qy=Math.abs(y-cy)-(cy-radius);
  const ox=Math.max(qx,0),oy=Math.max(qy,0),length=Math.hypot(ox,oy);
  const distance=length+Math.min(Math.max(qx,qy),0)-radius;
  const depth=-distance,band=14;
  const strength=depth>=0&&depth<band?Math.sin(Math.PI*depth/band):0;
  let nx=0,ny=0;
  if(length>0){nx=ox/length*Math.sign(x-cx);ny=oy/length*Math.sign(y-cy)}
  else if(qx>qy)nx=Math.sign(x-cx);else ny=Math.sign(y-cy);
  const i=(y*width+x)*4;pixels.data[i]=128+nx*strength*100;pixels.data[i+1]=128+ny*strength*100;pixels.data[i+2]=128;pixels.data[i+3]=255;
 }
 ctx.putImageData(pixels,0,0);return canvas.toDataURL();
}
export function WalletLiquidOptics({enabled,selector=".vh-pocket,.vh-actions"}:{enabled:boolean;selector?:string}){
 const prefix=useId().replace(/:/g,"");const [lenses,setLenses]=useState<Lens[]>([]);
 useEffect(()=>{
  if(!enabled)return;
  const nodes=[...document.querySelectorAll<HTMLElement>(selector)];
  const supported=/Chrome|Chromium|Edg\//.test(navigator.userAgent);
  if(!supported)return;
  const saved=nodes.map(node=>({node,filter:node.style.getPropertyValue("backdrop-filter"),priority:node.style.getPropertyPriority("backdrop-filter")}));
  const update=()=>{setLenses(nodes.map((node,index)=>{const width=Math.max(1,Math.round(node.clientWidth)),height=Math.max(1,Math.round(node.clientHeight)),radius=parseFloat(getComputedStyle(node).getPropertyValue("--radius-28"))||28,id=`wallet-lens-${prefix}-${index}`;node.style.setProperty("backdrop-filter",`url(#${id}) blur(${node.matches(".gold-tabs")?8:node.matches(".gold-poster-footer")?4:2}px) saturate(1.08)`,"important");node.dataset.liquidGlass="refraction";return {id,width,height,map:lensMap(width,height,radius)}}))};
  const observer=new ResizeObserver(update);nodes.forEach(node=>observer.observe(node));update();
  return()=>{observer.disconnect();saved.forEach(({node,filter,priority})=>{if(filter)node.style.setProperty("backdrop-filter",filter,priority);else node.style.removeProperty("backdrop-filter");delete node.dataset.liquidGlass})};
 },[enabled,prefix,selector]);
 return <svg width="0" height="0" aria-hidden="true" focusable="false" className="wallet-liquid-defs"><defs>{lenses.map(lens=><filter key={lens.id} id={lens.id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB"><feImage href={lens.map} x="0" y="0" width={lens.width} height={lens.height} result="lens" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="lens" scale="10" xChannelSelector="R" yChannelSelector="G"/></filter>)}</defs></svg>;
}
