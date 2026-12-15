"use client"

import { useEffect, useRef, useState, type RefObject } from "react"
import { RoundedBox } from "@react-three/drei/core/RoundedBox"
import { useFrame } from "@react-three/fiber"
import type { Group } from "three"

const tokens = {cream:"--aw-cream",white:"--aw-white",red:"--aw-red",redDark:"--aw-red-dark",gold:"--aw-gold",leaf:"--aw-leaf",leafDark:"--aw-leaf-dark",pink:"--aw-pink",ink:"--aw-ink",wood:"--aw-wood",grass:"--aw-grass",ground:"--aw-ground",sky:"--aw-sky",blue:"--aw-blue",roof:"--aw-roof",stone:"--aw-stone",lilac:"--aw-lilac",tileA:"--ct-tile-a",tileB:"--ct-tile-b",tileC:"--ct-tile-c",tileD:"--ct-tile-d",tileE:"--ct-tile-e"} as const
export type ToyPalette = Record<keyof typeof tokens,string>
export type V3 = [number,number,number]
export function useToyPalette(ref:RefObject<HTMLElement|null>) {
  const [palette,setPalette]=useState<ToyPalette|null>(null)
  useEffect(()=>{if(!ref.current)return;const style=getComputedStyle(ref.current);setPalette(Object.fromEntries(Object.entries(tokens).map(([key,token])=>[key,style.getPropertyValue(token).trim()])) as ToyPalette)},[ref])
  return palette
}
export function Block({at=[0,0,0],size,color,radius=.06,rotation=[0,0,0],shadow=true}:{at?:V3;size:V3;color:string;radius?:number;rotation?:V3;shadow?:boolean}) {
  return <RoundedBox position={at} args={size} radius={Math.min(radius,...size.map(x=>x*.38))} smoothness={2} rotation={rotation} castShadow={shadow} receiveShadow={shadow}><meshStandardMaterial color={color} roughness={.78}/></RoundedBox>
}
export function Ball({at=[0,0,0],scale=[1,1,1],color,shadow=true}:{at?:V3;scale?:V3;color:string;shadow?:boolean}) {
  return <mesh position={at} scale={scale} castShadow={shadow}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color={color} roughness={.72}/></mesh>
}
export function Rod({at=[0,0,0],radius=.05,height=.5,color,rotation=[0,0,0],shadow=true}:{at?:V3;radius?:number;height?:number;color:string;rotation?:V3;shadow?:boolean}) {
  return <mesh position={at} rotation={rotation} castShadow={shadow}><cylinderGeometry args={[radius,radius,height,12]}/><meshStandardMaterial color={color} roughness={.8}/></mesh>
}
export function FoodToy({kind,p,shadow=true}:{kind:number;p:ToyPalette;shadow?:boolean}) {
  if(kind===0)return <group rotation={[0,-.2,0]}><Block size={[.72,.55,.64]} color={p.leaf} radius={.08} shadow={shadow}/><Block at={[0,.29,0]} size={[.09,.025,.66]} color={p.gold} shadow={false}/><Block at={[0,0,.33]} size={[.09,.56,.025]} color={p.gold} shadow={false}/><Block at={[0,.29,0]} size={[.73,.025,.09]} color={p.gold} shadow={false}/><Block at={[.37,0,0]} size={[.02,.56,.09]} color={p.gold} shadow={false}/></group>
  if(kind===1||kind===3)return <group><mesh castShadow={shadow}><cylinderGeometry args={[.41,.28,.28,18]}/><meshStandardMaterial color={p.red} roughness={.7}/></mesh><mesh position={[0,.15,0]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.37,18]}/><meshStandardMaterial color={p.redDark}/></mesh>{[-1,0,1].map((x,i)=><group key={x} position={[x*.21,.22,i%2*.1]} rotation={[0,0,x*.28]}><Ball scale={kind===1?[.14,.2,.14]:[.08,.17,.065]} color={kind===1?p.gold:p.ink} shadow={false}/>{kind===3&&<Block at={[0,0,.063]} size={[.018,.18,.01]} color={p.cream} shadow={false}/>}</group>)}</group>
  if(kind===2)return <group><Ball scale={[.36,.3,.32]} color={p.leaf} shadow={shadow}/><mesh position={[0,.28,0]} castShadow={shadow}><cylinderGeometry args={[.22,.28,.07,16]}/><meshStandardMaterial color={p.leafDark}/></mesh><Ball at={[0,.36,0]} scale={[.07,.06,.07]} color={p.leafDark} shadow={false}/><mesh position={[.36,.02,0]} rotation={[0,0,-.4]} castShadow={shadow}><coneGeometry args={[.12,.45,12]}/><meshStandardMaterial color={p.leaf}/></mesh><mesh position={[-.35,.04,0]} rotation={[0,0,0]}><torusGeometry args={[.2,.055,6,16]}/><meshStandardMaterial color={p.leafDark}/></mesh></group>
  if(kind===4)return <group rotation={[0,0,-.2]}><mesh rotation={[Math.PI/2,0,0]} castShadow={shadow}><cylinderGeometry args={[.28,.28,.65,18]}/><meshStandardMaterial color={p.leafDark}/></mesh><mesh position={[0,0,.333]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.23,.23,.015,18]}/><meshStandardMaterial color={p.pink}/></mesh><mesh position={[.27,-.12,.48]} rotation={[.5,0,0]} castShadow={shadow}><cylinderGeometry args={[.27,.27,.1,18]}/><meshStandardMaterial color={p.pink}/></mesh></group>
  return <group rotation={[-.2,0,-.1]}><Block size={[.55,.75,.08]} color={p.red} radius={.05} shadow={shadow}/><mesh position={[0,.03,.05]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.13,.13,.025,16]}/><meshStandardMaterial color={p.gold} metalness={.15} roughness={.4}/></mesh><Block at={[0,.28,.05]} size={[.45,.025,.015]} color={p.gold} shadow={false}/></group>
}
export function GoatToy({p,excited=false,onPress}:{p:ToyPalette;excited?:boolean;onPress?:()=>void}) {
  const body=useRef<Group>(null),head=useRef<Group>(null),bounce=useRef(0),age=useRef(0)
  const reduced=useRef(false)
  useEffect(()=>{reduced.current=matchMedia('(prefers-reduced-motion: reduce)').matches},[])
  useFrame((_,dt)=>{age.current+=Math.min(dt,.05);bounce.current=Math.max(0,bounce.current-dt*2);if(body.current&&!reduced.current){body.current.position.y=Math.sin(age.current*2)*.035+Math.sin(bounce.current*Math.PI)*.3;if(excited)body.current.rotation.y=Math.sin(age.current*4)*.1}if(head.current&&!reduced.current)head.current.rotation.z=Math.sin(age.current*1.8)*.035})
  return <group ref={body} onClick={event=>{event.stopPropagation();bounce.current=1;onPress?.()}} name="de-loc-3d">
    <Block at={[0,.48,0]} size={[.64,.74,.5]} color={p.red} radius={.23}/>
    <Ball at={[-.2,.1,.06]} scale={[.2,.12,.27]} color={p.redDark}/><Ball at={[.2,.1,.06]} scale={[.2,.12,.27]} color={p.redDark}/>
    <group ref={head} position={[0,1.21,0]}>
      <Ball scale={[.47,.44,.37]} color={p.cream}/>
      {[-1,1].map(s=><group key={s}><group position={[s*.31,.35,-.06]} rotation={[0,0,s===1?-.3:Math.PI+.3]}><mesh><torusGeometry args={[.18,.064,8,18,Math.PI*1.3]}/><meshStandardMaterial color={p.gold} roughness={.65}/></mesh></group><group position={[s*.46,.05,0]} rotation={[0,0,s*.3]}><Ball scale={[.19,.1,.13]} color={p.cream}/><Ball at={[s*.015,.015,.09]} scale={[.12,.055,.025]} color={p.pink}/></group><Ball at={[s*.16,.01,.342]} scale={[.037,.055,.025]} color={p.ink} shadow={false}/><Ball at={[s*.28,-.12,.29]} scale={[.073,.047,.027]} color={p.pink} shadow={false}/></group>)}
      <Ball at={[0,-.13,.32]} scale={[.19,.14,.09]} color={p.white}/><Ball at={[0,-.1,.409]} scale={[.052,.034,.025]} color={p.ink} shadow={false}/>
      <mesh position={[0,-.18,.405]} rotation={[0,0,Math.PI]}><torusGeometry args={[.06,.012,6,12,Math.PI]}/><meshStandardMaterial color={p.ink}/></mesh>
      <mesh position={[0,.07,.12]}><torusGeometry args={[.4,.045,8,24,Math.PI]}/><meshStandardMaterial color={p.red}/></mesh>
      <Ball at={[0,.4,.02]} scale={[.13,.07,.14]} color={p.cream}/>
    </group>
    <Block at={[0,.75,.25]} size={[.36,.1,.05]} color={p.gold}/>
    <group position={[0,.57,.42]} scale={.5}><FoodToy kind={0} p={p}/></group>
    <Ball at={[-.32,.61,.24]} scale={[.13,.17,.14]} color={p.cream}/><Ball at={[.32,.61,.24]} scale={[.13,.17,.14]} color={p.cream}/>
  </group>
}
export function TreasureToy({p,open=false}:{p:ToyPalette;open?:boolean}) {
  const lid=useRef<Group>(null)
  useFrame((_,dt)=>{if(lid.current)lid.current.rotation.x+=( (open?-.8:0)-lid.current.rotation.x)*Math.min(1,dt*7)})
  return <group><Block at={[0,.25,0]} size={[.92,.5,.66]} color={p.red} radius={.07}/><Block at={[0,.25,.35]} size={[.13,.5,.025]} color={p.gold}/><group ref={lid} position={[0,.49,-.31]}><Block at={[0,.07,.31]} size={[.98,.2,.71]} color={p.red} radius={.08}/><Block at={[0,.18,.31]} size={[.13,.025,.71]} color={p.gold}/></group><Block at={[0,.41,.37]} size={[.2,.2,.06]} color={p.gold}/></group>
}
