"use client"

import { useLayoutEffect, useRef } from "react"
import { Object3D, type InstancedMesh } from "three"

type Palette=Record<string,string>
function Box({at,size,color}:{at:[number,number,number];size:[number,number,number];color:string}){return <mesh position={at} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={.95}/></mesh>}
function Repeated({points,size,color}:{points:[number,number,number][];size:[number,number,number];color:string}){
  const ref=useRef<InstancedMesh>(null)
  useLayoutEffect(()=>{if(!ref.current)return;const dummy=new Object3D();points.forEach((p,i)=>{dummy.position.set(...p);dummy.rotation.y=Math.sin(i*5)*.015;dummy.updateMatrix();ref.current!.setMatrixAt(i,dummy.matrix)});ref.current.instanceMatrix.needsUpdate=true},[points])
  return <instancedMesh ref={ref} args={[undefined,undefined,points.length]} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={1}/></instancedMesh>
}
export function FlowerCanopy({color}:{color:string}){
  const ref=useRef<InstancedMesh>(null)
  useLayoutEffect(()=>{if(!ref.current)return;const d=new Object3D();for(let i=0;i<90;i++){const angle=i*2.39996;const radius=.22+Math.sqrt(i/90)*.43;const x=Math.cos(angle)*radius,z=Math.sin(angle)*radius,y=1.55+Math.sin(i*1.7)*.34;d.position.set(x,y,z);d.scale.set(.08,.045,.08);d.rotation.set(i*.4,angle,.4);d.updateMatrix();ref.current.setMatrixAt(i,d.matrix)}ref.current.instanceMatrix.needsUpdate=true},[])
  return <instancedMesh ref={ref} args={[undefined,undefined,90]} castShadow><sphereGeometry args={[1,8,6]}/><meshStandardMaterial color={color} roughness={.95}/></instancedMesh>
}
function Shop({p,at,side=1}:{p:Palette;at:[number,number,number];side?:number}){
  const stripes=Array.from({length:9},(_,i)=>[-1.2+i*.3,2.15,.35] as [number,number,number])
  return <group position={at} rotation={[0,side*.18,0]}>
    <Box at={[0,1.1,-.55]} size={[2.8,2.2,.18]} color={p.pink}/>
    <Box at={[-1.38,1.1,0]} size={[.12,2.2,1.4]} color={p.ink}/><Box at={[1.38,1.1,0]} size={[.12,2.2,1.4]} color={p.ink}/>
    <Box at={[0,.45,.25]} size={[2.9,.85,1.3]} color={p.jade}/><Box at={[0,.91,.25]} size={[3,.13,1.4]} color={p.cream}/>
    <group rotation={[.16,0,0]}><Repeated points={stripes} size={[.28,.09,1.65]} color={p.red}/><Repeated points={stripes.filter((_,i)=>i%2===0)} size={[.28,.1,1.65]} color={p.cream}/></group>
    <Box at={[0,1.28,-.42]} size={[2.6,.08,.34]} color={p.cream}/><Box at={[0,1.65,-.42]} size={[2.6,.08,.34]} color={p.cream}/>
    {[-.9,-.45,0,.45,.9].map((x,i)=><group key={x}><Box at={[x,1.45,-.4]} size={[.28,.26,.18]} color={i%2?p.gold:p.red}/><Box at={[x,.98,.25]} size={[.3,.18,.3]} color={i%2?p.jade:p.gold}/></group>)}
    {[-1,1].map(x=><group key={x} position={[x*1.3,1.8,.1]}><mesh castShadow><sphereGeometry args={[.18,16,12]}/><meshStandardMaterial color={p.gold} emissive={p.gold} emissiveIntensity={.18}/></mesh><Box at={[0,-.2,0]} size={[.08,.06,.08]} color={p.red}/></group>)}
  </group>
}
export function MarketScenery({p,lobby}:{p:Palette;lobby:boolean}){
  const stones=Array.from({length:72},(_,i)=>[(i%8-3.5)*.93,.015,-3.1-Math.floor(i/8)*.8] as [number,number,number])
  const trim=Array.from({length:18},(_,i)=>[-3.85+i*.45,.08,-10.2] as [number,number,number])
  return <group>
    <Repeated points={stones.filter((_,i)=>i%3!==0)} size={[.88,.10,.75]} color={p.sand}/><Repeated points={stones.filter((_,i)=>i%3===0)} size={[.88,.10,.75]} color={p.cream}/>
    <Repeated points={trim} size={[.4,.16,.45]} color={p.red}/>
    <Shop p={p} at={[-3.6,0,lobby?-5.5:-7.1]} side={1}/><Shop p={p} at={[3.6,0,lobby?-5.5:-7.1]} side={-1}/>
    <group position={[0,3.3,-9.9]}>
      <Box at={[0,0,0]} size={[8,.03,.03]} color={p.ink}/>
      {Array.from({length:13},(_,i)=><mesh key={i} position={[-3.65+i*.61,-.12-Math.sin(i/12*Math.PI)*.3,0]} rotation={[0,0,Math.PI]}><coneGeometry args={[.19,.32,3]}/><meshStandardMaterial color={[p.red,p.gold,p.teal][i%3]} roughness={1}/></mesh>)}
    </group>
    <Box at={[0,2.8,-10.0]} size={[8.4,.18,1.1]} color={p.red}/>
    <Repeated points={Array.from({length:20},(_,i)=>[-3.95+i*.42,2.95,-10.0] as [number,number,number])} size={[.33,.16,1.2]} color={p.red}/>
  </group>
}
export function Basket({p,items,children}:{p:Palette;items:number;children?:React.ReactNode}){
  const rods=Array.from({length:9},(_,i)=>-.88+i*.22)
  return <group position={[0,.7,-3.35]} name="gift-basket">
    <Box at={[0,-.16,0]} size={[2.1,.1,1.25]} color={p.gold}/>
    {[-1,1].map(side=><group key={side}><Box at={[0,.03,side*.65]} size={[2.2,.44,.07]} color={p.gold}/><Box at={[side*1.08,.03,0]} size={[.07,.44,1.3]} color={p.gold}/>{rods.map(x=><Box key={x} at={[x,.04,side*.70]} size={[.04,.46,.02]} color={p.cream}/>)}</group>)}
    <mesh position={[0,.28,0]}><torusGeometry args={[1.05,.055,8,32,Math.PI]}/><meshStandardMaterial color={p.gold} roughness={.9}/></mesh>
    {items===0&&<mesh rotation={[-Math.PI/2,0,0]} position={[0,-.2,0]}><ringGeometry args={[.7,.77,40]}/><meshBasicMaterial color={p.red}/></mesh>}
    {children}
  </group>
}
