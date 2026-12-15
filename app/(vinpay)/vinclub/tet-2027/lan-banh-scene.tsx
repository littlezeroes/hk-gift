"use client"
import { useEffect, useRef } from "react"
import { artAsset, carAsset, type Design } from "./lan-banh-engine"
import { characterStyle, type GameStyle } from "./game-style"
import RiveMascot from "./rive-mascot"

const images=new Map<string,Promise<HTMLImageElement>>()
export function loadArt(src:string) {
  if(!images.has(src))images.set(src,new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>{images.delete(src);reject(new Error(`Không tải được ${src}`))};img.src=src}))
  return images.get(src)!
}
export type Placement={x:number;y:number}
export const DEFAULT_PLACEMENT:Placement={x:.46,y:.57}
export async function drawCarScene(ctx:CanvasRenderingContext2D,design:Design,placement:Placement,width:number,height:number,paintStroke?:{x:number;y:number}[],gameStyle:GameStyle="vinyl",mascot=true) {
  const [scene,car,unpainted,decal,accessory,wheel,goat]=await Promise.all([
    loadArt(artAsset("showroom")),loadArt(carAsset(design)),loadArt(carAsset({...design,paint:"white"})),
    design.decal!=="none"?loadArt(artAsset(design.decal)):null,
    design.accessory!=="none"?loadArt(artAsset(design.accessory)):null,
    design.wheel==="sport"?loadArt(artAsset("wheels")):null,
    mascot?loadArt(`/vinclub/tet-2027/styles/${characterStyle(gameStyle)}/character-v2.webp`):null,
  ])
  ctx.clearRect(0,0,width,height)
  const scale=width/346
  ctx.drawImage(scene,0,scene.height*.3,scene.width,scene.height*.65,0,0,width,height)
  const box={x:width*.005,y:height*.24,w:width*.79,h:height*.70}
  function fit(img:HTMLImageElement){const ratio=Math.min(box.w/img.width,box.h/img.height);return {x:box.x+(box.w-img.width*ratio)/2,y:box.y+(box.h-img.height*ratio)/2,w:img.width*ratio,h:img.height*ratio}}
  const rect=fit(car)
  if(design.painted||!paintStroke)ctx.drawImage(car,rect.x,rect.y,rect.w,rect.h)
  else {
    const base=fit(unpainted);ctx.drawImage(unpainted,base.x,base.y,base.w,base.h)
    if(paintStroke.length){ctx.save();ctx.beginPath();paintStroke.forEach(p=>{ctx.moveTo(p.x*width+26*scale,p.y*height);ctx.arc(p.x*width,p.y*height,26*scale,0,Math.PI*2)});ctx.clip();ctx.drawImage(car,rect.x,rect.y,rect.w,rect.h);ctx.restore()}
  }
  if(wheel){const size=height*.16;ctx.drawImage(wheel,width*.155,height*.69,size,size);ctx.drawImage(wheel,width*.565,height*.69,size,size)}
  if(decal){const size=design.decal==="decal"?width*.22:width*.17;ctx.save();ctx.translate(placement.x*width,placement.y*height);ctx.rotate(-.1);ctx.drawImage(decal,-size/2,-size/2,size,size);ctx.restore()}
  if(accessory){const rack=design.accessory==="rack",size=rack?width*.35:width*.15;ctx.drawImage(accessory,rack?width*.18:width*.59,rack?height*.17:height*.5,size,rack?size*.62:size)}
  if(goat){const ratio=Math.min(width*.26/goat.width,height*.60/goat.height),w=goat.width*ratio,h=goat.height*ratio;ctx.drawImage(goat,width*.74+(width*.26-w)/2,height*.88-h,w,h)}
}

export function CarScene({design,placement,onPlacement,painting,onPaint,paintProgress,onProgress,label,gameStyle="vinyl"}:{design:Design;placement:Placement;onPlacement?:(point:Placement)=>void;painting?:boolean;onPaint?:()=>void;paintProgress:number;onProgress?:(n:number)=>void;label?:string;gameStyle?:GameStyle}) {
  const canvas=useRef<HTMLCanvasElement>(null),strokes=useRef<{x:number;y:number}[]>([]),drawing=useRef(false),cells=useRef(new Set<string>()),revision=useRef(0)
  const draw=useRef(()=>{})
  const current=useRef({design,placement});current.current={design,placement}
  useEffect(()=>{strokes.current=[];cells.current.clear();onProgress?.(design.painted?100:0)},[design.model,design.paint]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(()=>{
    let disposed=false
    draw.current=()=>{const el=canvas.current,ctx=el?.getContext("2d");if(!el||!ctx)return;const id=++revision.current;const temp=document.createElement("canvas");temp.width=el.width;temp.height=el.height;const t=temp.getContext("2d")!;drawCarScene(t,current.current.design,current.current.placement,el.width,el.height,painting&&!current.current.design.painted?strokes.current:undefined,gameStyle,false).then(()=>{if(!disposed&&id===revision.current)ctx.drawImage(temp,0,0)}).catch(()=>{if(!disposed)el.setAttribute("data-load-error","true")})}
    draw.current();return()=>{disposed=true}
  },[design,placement,painting,gameStyle])
  function point(event:React.PointerEvent<HTMLCanvasElement>){const r=event.currentTarget.getBoundingClientRect();return {x:Math.max(.12,Math.min(.86,(event.clientX-r.left)/r.width)),y:Math.max(.26,Math.min(.76,(event.clientY-r.top)/r.height))}}
  function move(event:React.PointerEvent<HTMLCanvasElement>){
    if(!drawing.current)return
    const p=point(event)
    if(painting&&!design.painted){
      strokes.current.push(p)
      for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)cells.current.add(`${Math.round(p.x*16)+x},${Math.round(p.y*12)+y}`)
      const progress=Math.min(100,Math.round(cells.current.size/80*100));onProgress?.(progress);draw.current()
      if(progress>=100){drawing.current=false;onPaint?.()}
    }else if(onPlacement)onPlacement(p)
  }
  return <div className="lb-live-scene"><canvas ref={canvas} width={1038} height={660} role="img" aria-label={label??`Xem trước ${design.model.toUpperCase()} đã trang trí`} data-painted={design.painted} data-paint-progress={paintProgress} tabIndex={painting||onPlacement?0:undefined} onPointerDown={event=>{if(!painting&&!onPlacement)return;if(painting&&!design.painted){onPaint?.();return}drawing.current=true;event.currentTarget.setPointerCapture(event.pointerId);move(event)}} onPointerMove={move} onPointerUp={()=>{drawing.current=false}} onPointerCancel={()=>{drawing.current=false}} onKeyDown={e=>{if(e.key==="ArrowLeft"&&onPlacement){e.preventDefault();onPlacement({...placement,x:Math.max(.12,placement.x-.03)})}if(e.key==="ArrowRight"&&onPlacement){e.preventDefault();onPlacement({...placement,x:Math.min(.86,placement.x+.03)})}if((e.key==="Enter"||e.key===" ")&&painting){e.preventDefault();onPaint?.()}}}/><div className="lb-scene-goat" aria-hidden="true"><RiveMascot style={gameStyle} action={design.painted?"win":"idle"} alt="Dê Lộc bên xe"/></div>{painting&&!design.painted&&<span className="lb-paint-hint" aria-hidden><span className="lb-brush-cue">🖌️</span></span>}</div>
}
