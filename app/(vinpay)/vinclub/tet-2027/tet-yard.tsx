"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import type { OrthographicCamera } from "three"
import { SceneBoundary, TetTree } from "./alipay-world"
import { Ball, Block, FoodToy, GoatToy, useToyPalette, type ToyPalette } from "./tet-toys"
import { useWebGL } from "./use-webgl"
import { useGameStyle } from "./game-style"
import { BakedYard } from "./baked-scene"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { Goat } from "./courtyard-art"

function Yard({p,done,onReady,onLost,onPress}:{p:ToyPalette;done:number;onReady:()=>void;onLost:()=>void;onPress:()=>void}) {
  const {camera,size,invalidate,gl}=useThree()
  const firstFrame=useRef<number|null>(null)
  useEffect(()=>()=>{if(firstFrame.current!==null)cancelAnimationFrame(firstFrame.current)},[])
  // R3F owns a mutable Three.js camera; fitting it to the canvas is imperative.
  // eslint-disable-next-line react-hooks/immutability
  useEffect(()=>{const c=camera as OrthographicCamera;c.zoom=Math.min(size.width/5.6,size.height/6.9);c.lookAt(0,.9,0);c.updateProjectionMatrix();invalidate()},[camera,size,invalidate])
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    const id=reduced?null:window.setInterval(()=>{if(document.visibilityState==='visible')invalidate()},1000/30)
    const lost=(e:Event)=>{e.preventDefault();onLost()}
    gl.domElement.addEventListener('webglcontextlost',lost)
    return()=>{if(id)clearInterval(id);gl.domElement.removeEventListener('webglcontextlost',lost)}
  },[gl,invalidate,onLost])
  useFrame(()=>{gl.domElement.setAttribute('data-draw-calls',String(gl.info.render.calls));if(firstFrame.current===null)firstFrame.current=requestAnimationFrame(onReady)})
  return <>
    <hemisphereLight args={[p.white,p.grass,1.65]}/>
    <directionalLight position={[-5,8,6]} color={p.cream} intensity={2.6} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-normalBias={.04}/>
    <directionalLight position={[4,3,-4]} color={p.white} intensity={.55}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.05,0]} receiveShadow><circleGeometry args={[4.8,64]}/><meshStandardMaterial color={p.ground} roughness={1}/></mesh>
    <group position={[0,0,-2]} name="cua-du-day">
      <Block at={[0,.08,0]} size={[3.3,.16,1]} color={p.stone} radius={.06}/>
      <Block at={[0,2.9,0]} size={[3.4,.2,.72]} color={p.red} radius={.05}/>
      <Block at={[0,2.66,0]} size={[3.05,.3,.5]} color={p.redDark} radius={.04}/>
      <Block at={[0,2.52,.28]} size={[2.9,.05,.04]} color={p.gold} shadow={false}/>
      {[-1,1].map(side=><group key={side}>
        <Block at={[side*1.26,1.35,0]} size={[.25,2.5,.38]} color={p.red} radius={.035}/>
        <Block at={[side*1.26,1.35,.205]} size={[.055,1.9,.025]} color={p.gold} shadow={false}/>
        <group position={[side*1.1,.18,.05]} rotation={[0,side*.7,0]}>
          <Block at={[-side*.47,1.1,0]} size={[.94,2.2,.12]} color={p.red} radius={.035}/>
          <Block at={[-side*.47,1.1,.075]} size={[.77,1.97,.03]} color={p.redDark} radius={.025}/>
          <Ball at={[-side*.83,1.05,.13]} scale={[.07,.07,.045]} color={p.gold}/>
        </group>
        <Ball at={[side*1.56,2.25,0]} scale={[.18,.25,.18]} color={p.red}/>
        <Block at={[side*1.56,1.9,0]} size={[.04,.2,.04]} color={p.gold} shadow={false}/>
      </group>)}
    </group>
    <TetTree p={p} at={[-2.15,0,-.9]}/><TetTree p={p} at={[2.15,0,-.9]} pink/>
    <group position={[0,.04,.45]} rotation={[-.08,0,0]} scale={1.5}><GoatToy p={p} onPress={onPress} excited={done===3}/></group>
    <group position={[0,0,2.6]} name="mam-tet">
      <mesh position={[0,.12,0]} castShadow receiveShadow><cylinderGeometry args={[1.46,1.41,.18,48]}/><meshStandardMaterial color={p.wood} roughness={.8}/></mesh>
      <mesh position={[0,.22,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[1.36,.05,8,48]}/><meshStandardMaterial color={p.gold}/></mesh>
      {[-.84,0,.84].map((x,i)=><group key={i} position={[x,.24,0]}>
        <mesh receiveShadow><cylinderGeometry args={[.38,.3,.04,28]}/><meshStandardMaterial color={p.cream}/></mesh>
        {i<done?<group position={[0,.25,0]} scale={.7}><FoodToy kind={i===0?0:i===1?2:4} p={p}/></group>:<mesh position={[0,.03,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.14,.17,24]}/><meshBasicMaterial color={p.gold}/></mesh>}
      </group>)}
    </group>
    {[-1,1].map(s=><group key={s} position={[s*2.5,.04,1.65]}><Ball scale={[.4,.16,.3]} color={p.leaf}/><Ball at={[s*.2,.03,.13]} scale={[.24,.17,.24]} color={p.grass}/><Ball at={[0,.18,0]} scale={[.07,.07,.07]} color={p.gold} shadow={false}/></group>)}
    <Block at={[0,-.02,-.1]} size={[2.2,.08,3.8]} color={p.stone} radius={.2} shadow={false}/>
  </>
}
function LiveYard({done,onPress}:{done:number;onPress:()=>void}) {
  const available=useWebGL()
  const root=useRef<HTMLDivElement>(null),p=useToyPalette(root),[ready,setReady]=useState(false),[lost,setLost]=useState(false)
  const onReady=useMemo(()=>()=>setReady(true),[]),onLost=useMemo(()=>()=>setLost(true),[])
  const fallback=<div className="ty-yard-fallback"><Goat className="ty-fallback-goat"/></div>
  return <div className="ty-yard" ref={root} data-yard-ready={ready&&!lost}>
    {p&&available===true&&!lost?<SceneBoundary fallback={fallback}><Canvas orthographic shadows="percentage" frameloop="demand" dpr={[1,1.5]} camera={{position:[0,5.5,11],zoom:70,near:.1,far:50}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} fallback={fallback}><Yard p={p} done={done} onReady={onReady} onLost={onLost} onPress={onPress}/></Canvas></SceneBoundary>:lost||available===false?fallback:null}
    <Button variant="secondary" className="ty-greet" aria-label="Chào Dê Lộc" onClick={onPress}><span className="sr-only">Chào Lộc</span></Button>
    {!ready&&!lost&&available!==false&&<div className="ty-yard-loading" role="status">{fallback}<span>Lộc đang đợi bạn…</span></div>}
  </div>
}

export default function TetYard(props:{done:number;onPress:()=>void}) {const style=useGameStyle();return style==="wireframe"?<LiveYard {...props}/>:<BakedYard {...props}/>}
