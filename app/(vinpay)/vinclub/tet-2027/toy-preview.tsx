"use client"
import { useCallback, useEffect, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import type { Group, OrthographicCamera } from "three"
import { FoodToy, GoatToy, TreasureToy, useToyPalette, type ToyPalette } from "./tet-toys"
import { SceneBoundary } from "./alipay-world"
import { Goat, Food } from "./courtyard-art"
import { useGameStyle } from "./game-style"
import { BakedToyPreview } from "./baked-scene"
import { useWebGL } from "./use-webgl"
function Toys({p,mode,opened,kind,onReady}:{p:ToyPalette;mode:'box'|'win'|'goat';opened:boolean;kind:number;onReady:()=>void}) {
 const {camera,size,invalidate}=useThree(),float=useRef<Group>(null)
 const firstFrame=useRef<number|null>(null)
 useEffect(()=>()=>{if(firstFrame.current!==null)cancelAnimationFrame(firstFrame.current)},[])
 // R3F owns a mutable Three.js camera; fitting it to the canvas is imperative.
  // eslint-disable-next-line react-hooks/immutability
  useEffect(()=>{const c=camera as OrthographicCamera;c.zoom=mode==='goat'?Math.min(size.width/1.35,size.height/2.1):Math.min(size.width/3.4,size.height/2.5);c.lookAt(0,.75,0);c.updateProjectionMatrix();invalidate()},[camera,size,invalidate,mode])
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setInterval(()=>{if(document.visibilityState==='visible')invalidate()},1000/30);return()=>clearInterval(id)},[invalidate])
 useFrame(({clock})=>{if(firstFrame.current===null)firstFrame.current=requestAnimationFrame(onReady);if(float.current&&!matchMedia('(prefers-reduced-motion: reduce)').matches)float.current.position.y=1.1+Math.sin(clock.elapsedTime*2)*.08})
 return <><hemisphereLight args={[p.white,p.wood,1.8]}/><directionalLight position={[-3,6,5]} color={p.cream} intensity={2.8} castShadow shadow-mapSize={[512,512]} shadow-normalBias={.03}/><group rotation={[0,-.16,0]}>{mode==='goat'?<GoatToy p={p}/>:mode==='win'?<><group position={[-.65,0,0]} scale={.82}><GoatToy p={p} excited/></group><group position={[.55,.06,.15]}><TreasureToy p={p} open/></group><group ref={float} position={[.55,1.1,.1]} scale={.62}><FoodToy kind={kind} p={p}/></group></>:<><group scale={1.6} position={[0,.02,0]}><TreasureToy p={p} open={opened}/></group>{opened&&<group ref={float} position={[0,1.1,0]} scale={.85}><FoodToy kind={5} p={p}/></group>}</>}</group><mesh rotation={[-Math.PI/2,0,0]} position={[0,-.04,0]} receiveShadow><circleGeometry args={[2,48]}/><shadowMaterial opacity={.12}/></mesh></>
}
function LiveToyPreview({mode='win',opened=false,kind=0}:{mode?:'box'|'win'|'goat';opened?:boolean;kind?:number}) {
 const available=useWebGL()
 const root=useRef<HTMLDivElement>(null),p=useToyPalette(root),[ready,setReady]=useState(false)
 const callback=useCallback(()=>setReady(true),[])
 const fallback=mode==='goat'?<Goat/>:<Food kind={mode==='box'?5:kind}/>
 return <div className={`aw-toy-preview aw-toy-preview-${mode}`} ref={root} data-toy-ready={ready||available===false}>{!ready&&available!==false&&<div className="aw-toy-fallback" aria-hidden="true">{fallback}</div>}<SceneBoundary fallback={fallback}>{available===false?fallback:p&&available===true&&<Canvas orthographic dpr={[1,1.5]} shadows="percentage" frameloop="demand" camera={{position:[2.8,2.6,6],zoom:90}} gl={{alpha:true,antialias:true}} fallback={fallback}><Toys p={p} mode={mode} opened={opened} kind={kind} onReady={callback}/></Canvas>}</SceneBoundary></div>
}

export default function ToyPreview(props:{mode?:"box"|"win"|"goat";opened?:boolean;kind?:number}) {const style=useGameStyle();return style==="wireframe"?<LiveToyPreview {...props}/>:<BakedToyPreview {...props}/>}
