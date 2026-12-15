"use client"

import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Html } from "@react-three/drei/web/Html"
import { RoundedBox } from "@react-three/drei/core/RoundedBox"
import { ExtrudeGeometry, MathUtils, Shape, Plane, Vector3, type Group } from "three"
import { Basket, FlowerCanopy, MarketScenery } from "./game3d-scenery"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { Check, LockKeyhole } from "lucide-react"
import { doors, doorProgress, isDoorOpen, type Door } from "./_game"
import type { WorldProps } from "./game3d-types"

type Palette = Record<"sky" | "sand" | "cream" | "red" | "gold" | "jade" | "teal" | "pink" | "ink" | "leaf" | "white", string>
const names = { sky:"--g3-sky", sand:"--g3-sand", cream:"--background", red:"--brand", gold:"--festival-gold", jade:"--festival-jade", teal:"--g3-teal", pink:"--g3-pink", ink:"--foreground", leaf:"--g3-leaf", white:"--brand-foreground" } as const
const places: [number, number, number][] = [[0,0,0],[-3.9,0,-3.3],[3.9,0,-3.3],[-2.9,0,-7],[2.9,0,-7]]

function Brick({ position = [0,0,0], size, color, radius = .08, rotation = [0,0,0], shadow = true }: { position?: [number,number,number]; size: [number,number,number]; color:string; radius?:number; rotation?: [number,number,number]; shadow?:boolean }) {
  return <RoundedBox position={position} args={size} radius={radius} smoothness={3} rotation={rotation} castShadow={shadow} receiveShadow><meshStandardMaterial color={color} roughness={.87} /></RoundedBox>
}
function Ball({ position, scale = [1,1,1], color }: { position:[number,number,number]; scale?:[number,number,number]; color:string }) {
  return <mesh position={position} scale={scale} castShadow><sphereGeometry args={[1,20,14]} /><meshStandardMaterial color={color} roughness={.95} /></mesh>
}
function ClayGoat({ p, position = [2.5,0,2.5], reduced = false }: { p:Palette; position?:[number,number,number]; reduced?:boolean }) {
  const body = useRef<Group>(null)
  useFrame(({clock}) => { if (body.current && !reduced) body.current.rotation.z = Math.sin(clock.elapsedTime * 1.1) * .018 })
  return <group position={position} rotation={[0,-.25,0]} scale={.75} ref={body}>
    <Ball position={[-.22,.22,0]} scale={[.14,.25,.2]} color={p.cream} /><Ball position={[.22,.22,0]} scale={[.14,.25,.2]} color={p.cream} />
    <mesh position={[0,.77,0]} castShadow><cylinderGeometry args={[.27,.48,1.02,24]} /><meshStandardMaterial color={p.red} roughness={.9} /></mesh>
    <Ball position={[0,1.58,0]} scale={[.59,.55,.43]} color={p.cream} />
    <Ball position={[-.58,1.56,0]} scale={[.33,.14,.15]} color={p.cream} /><Ball position={[.58,1.56,0]} scale={[.33,.14,.15]} color={p.cream} />
    <Ball position={[-.58,1.56,.08]} scale={[.21,.065,.1]} color={p.pink} /><Ball position={[.58,1.56,.08]} scale={[.21,.065,.1]} color={p.pink} />
    <Ball position={[0,1.42,.36]} scale={[.27,.19,.13]} color={p.white} />
    <Ball position={[-.2,1.62,.39]} scale={[.058,.075,.042]} color={p.ink} /><Ball position={[.2,1.62,.39]} scale={[.058,.075,.042]} color={p.ink} />
    <Ball position={[0,1.46,.49]} scale={[.065,.042,.025]} color={p.ink} />
    <mesh position={[0,1.99,0]} rotation={[Math.PI/2,0,0]} castShadow><torusGeometry args={[.42,.115,10,32]} /><meshStandardMaterial color={p.red} roughness={.85} /></mesh>
    {[-1,1].map(side => <group key={side} position={[side*.24,2.1,-.02]} rotation={[0,0,side*-.17]}><mesh castShadow><coneGeometry args={[.10,.36,16]} /><meshStandardMaterial color={p.gold} roughness={.85} /></mesh></group>)}
    <Ball position={[-.44,.93,.02]} scale={[.13,.32,.13]} color={p.red} /><Ball position={[.44,.93,.02]} scale={[.13,.32,.13]} color={p.red} />
    <Ball position={[-.47,.65,.04]} scale={[.12,.13,.12]} color={p.cream} /><Ball position={[.47,.65,.04]} scale={[.12,.13,.12]} color={p.cream} />
    <mesh position={[0,.95,.36]}><sphereGeometry args={[.06,10,8]} /><meshStandardMaterial color={p.gold} /></mesh>
  </group>
}
function Blossom({ p, position, pink = false }: { p:Palette; position:[number,number,number]; pink?:boolean }) {
  const bloom = pink ? p.pink : p.gold
  return <group position={position}>
    <mesh position={[0,.25,0]} castShadow><cylinderGeometry args={[.28,.22,.5,16]} /><meshStandardMaterial color={p.red} roughness={1} /></mesh>
    <Brick position={[0,1,0]} size={[.1,1.5,.1]} color={p.ink} radius={.04} />
    <group rotation={[0,0,.5]}><Brick position={[.25,1.4,0]} size={[.06,.7,.06]} color={p.ink} radius={.02}/></group>
    <group rotation={[0,0,-.4]}><Brick position={[-.25,1.4,0]} size={[.06,.7,.06]} color={p.ink} radius={.02}/></group>
    <FlowerCanopy color={bloom}/>
  </group>
}
function archGeometry() {
  const s = new Shape(); s.moveTo(-1.35,0);s.lineTo(-1.35,2.15);s.absarc(0,2.15,1.35,Math.PI,0,true);s.lineTo(1.35,0);s.lineTo(1.01,0);s.lineTo(1.01,2.15);s.absarc(0,2.15,1.01,0,Math.PI,false);s.lineTo(-1.01,0);s.closePath()
  return new ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelSegments:3,bevelSize:.065,bevelThickness:.065,curveSegments:28})
}
function Gateway({ door, index, p, overlay, ...props }: WorldProps & { door:Door; index:number; p:Palette; overlay:RefObject<HTMLDivElement> }) {
  const available = isDoorOpen(door, props.state.day)
  const done = doorProgress(props.state,door).complete
  const active = props.activeDoor === door.id
  const open = active && props.phase !== "lobby"
  const left = useRef<Group>(null), right = useRef<Group>(null)
  const geometry = useMemo(() => archGeometry(),[])
  useEffect(() => () => geometry.dispose(),[geometry])
  useFrame((_,dt) => { const t=props.reduced?1:1-Math.exp(-Math.min(dt,.05)*4);if(left.current) left.current.rotation.y=MathUtils.lerp(left.current.rotation.y,open?-Math.PI*.65:0,t);if(right.current)right.current.rotation.y=MathUtils.lerp(right.current.rotation.y,open?Math.PI*.65:0,t) })
  const colors = [p.red,p.teal,p.jade,p.pink,p.gold]
  const color = available ? colors[index] : p.sand
  const press = () => props.phase === "lobby" && props.onDoor(door.id)
  return <group position={places[index]} scale={index===0?1:.72} name={`gate-${door.id}`} visible={props.phase === "lobby" || props.phase === "entering"}>
    <group onClick={e=>{e.stopPropagation();if(e.delta<8)press()}}>
      <mesh geometry={geometry} castShadow receiveShadow><meshStandardMaterial color={color} roughness={.95} /></mesh>
      <Brick position={[0,.01,.2]} size={[3.15,.16,1.35]} color={p.cream} />
      <group ref={left} position={[-.98,0,.29]}><Brick position={[.48,1.2,0]} size={[.95,2.4,.15]} color={available?p.red:p.cream} /><Ball position={[.82,1.1,.13]} scale={[.055,.055,.055]} color={p.gold} /></group>
      <group ref={right} position={[.98,0,.29]}><Brick position={[-.48,1.2,0]} size={[.95,2.4,.15]} color={available?p.red:p.cream} /><Ball position={[-.82,1.1,.13]} scale={[.055,.055,.055]} color={p.gold} /></group>
      {!available && <Brick position={[0,1.2,.48]} size={[.4,.36,.12]} color={p.gold} radius={.04} />}
      <mesh position={[0,1.5,-.03]}><planeGeometry args={[2,3]} /><meshStandardMaterial color={p.gold} emissive={p.gold} emissiveIntensity={open?.35:0} /></mesh>
      <mesh position={[0,1.5,.2]}><boxGeometry args={[2.8,3.6,.5]} /><meshBasicMaterial visible={false} /></mesh>
    </group>
    {props.phase === "lobby" && <Html position={[0,index>=3?5.3:3.9,0]} center portal={overlay} zIndexRange={[8,1]}><Button variant="secondary" className={`g3-gate-label ${active?"is-active":""}`} aria-label={`Vào cửa ${door.name}${available?"":`, mở ngày ${door.opensOn}`}`} onClick={press}><span>{!available?<LockKeyhole size={12}/>:done?<Check size={13}/>:null}{String(door.index).padStart(2,"0")} · {door.name}</span><small>{!available?`Mở ${door.opensOn}`:done?"Đã hoàn thành":"Chạm để mở cửa"}</small></Button></Html>}
  </group>
}
function Treat({ label, index, p }: { label:string; index:number; p:Palette }) {
  const color = [p.red,p.gold,p.teal,p.pink,p.jade,p.gold][index%6]
  if (/bánh chưng/i.test(label)) return <group><Brick size={[.72,.4,.72]} color={p.jade} radius={.08}/><Brick position={[0,.21,0]} size={[.08,.02,.73]} color={p.cream} radius={.006}/><Brick position={[0,.22,0]} size={[.73,.02,.08]} color={p.cream} radius={.006}/></group>
  if (/trà|rượu/i.test(label)) return <group><Ball position={[0,0,0]} scale={[.32,.3,.32]} color={p.cream}/><mesh position={[0,.30,0]}><cylinderGeometry args={[.10,.18,.05,18]}/><meshStandardMaterial color={p.gold}/></mesh><mesh position={[.25,.08,0]} rotation={[0,0,-.7]}><coneGeometry args={[.10,.43,16]}/><meshStandardMaterial color={p.cream}/></mesh><mesh position={[-.25,.06,0]} rotation={[0,Math.PI/2,0]}><torusGeometry args={[.18,.045,8,20]}/><meshStandardMaterial color={p.cream}/></mesh></group>
  if (/thẻ|point|pay|nửa|toàn bộ/i.test(label)) return <group rotation={[-.3,0,-.05]}><Brick size={[.8,.52,.08]} color={color} radius={.06}/><Brick position={[-.21,.08,.05]} size={[.16,.11,.025]} color={p.gold} radius={.02}/></group>
  if (/mứt|hạt|giò/i.test(label)) return <group><mesh><cylinderGeometry args={[.38,.25,.2,24]}/><meshStandardMaterial color={p.cream}/></mesh>{[-1,0,1].map(i=><Ball key={i} position={[i*.14,.14,0]} scale={[.12,.14,.18]} color={/giò/.test(label)?p.pink:p.gold}/>)}</group>
  return <group><Brick size={[.66,.6,.55]} color={color} radius={.08}/><Brick position={[0,0,.285]} size={[.1,.61,.025]} color={p.gold} radius={.008}/><Brick position={[0,.31,0]} size={[.1,.03,.55]} color={p.gold} radius={.008}/></group>
}
function Envelope({p,open}:{p:Palette;open:boolean}) {
  const flap=useRef<Group>(null)
  const card=useRef<Group>(null)
  useFrame((_,dt)=>{if(flap.current)flap.current.rotation.x=MathUtils.damp(flap.current.rotation.x,open?-2.6:0,7,Math.min(dt,.05));if(card.current)card.current.position.y=MathUtils.damp(card.current.position.y,open?.75:0,6,Math.min(dt,.05))})
  return <group rotation={[-.22,0,0]}>
    <group ref={card}><Brick position={[0,0,-.05]} size={[.65,.8,.04]} color={p.cream} radius={.02}/><mesh position={[0,.07,0]}><circleGeometry args={[.16,24]}/><meshStandardMaterial color={p.gold}/></mesh></group>
    <Brick size={[.8,.85,.07]} color={p.red} radius={.04}/>
    <group ref={flap} position={[0,.42,.05]}><mesh rotation={[0,0,Math.PI]} position={[0,-.16,0]}><coneGeometry args={[.4,.33,3]}/><meshStandardMaterial color={p.red} roughness={.9}/></mesh></group>
    <mesh position={[0,.12,.06]}><circleGeometry args={[.095,20]}/><meshStandardMaterial color={p.gold}/></mesh>
  </group>
}
function Pickable({ label, index, p, overlay, ...props }: WorldProps & { label:string; index:number; p:Palette; overlay:RefObject<HTMLDivElement> }) {
  const selected=props.chosen.includes(label)
  const packing=props.stage?.id==="du-day-2"
  const envelope=props.stage?.kind==="find"
  const item=useRef<Group>(null),base=useRef<Group>(null)
  const small=useThree(s=>s.size.width<600)
  const drag=useRef({on:false,moved:false,point:new Vector3()})
  const plane=useMemo(()=>new Plane(new Vector3(0,1,0),-1.2),[])
  const x=small?(index%2-.5)*2.1:(index%3-1)*1.8
  const z=small?-5.1-Math.floor(index/2)*1.85:-5.9-Math.floor(index/3)*2.05
  useFrame((state,dt)=>{
    if(item.current&&!drag.current.on){item.current.position.lerp(new Vector3(0,selected&&!packing?1.05:.87,0),1-Math.exp(-Math.min(dt,.05)*8));item.current.rotation.y=props.reduced?0:Math.sin(state.clock.elapsedTime*.6+index)*.04}
    if(base.current){const projected=base.current.getWorldPosition(new Vector3()).add(new Vector3(0,.95,0)).project(state.camera);state.gl.domElement.setAttribute(`data-item-${index}`,JSON.stringify({x:(projected.x+1)*state.size.width/2,y:(1-projected.y)*state.size.height/2,label}))}
  })
  const pick=()=>props.onPick(label)
  return <group position={[x,0,z]} ref={base} name={`collectible-${index}`}>
    <group onClick={e=>{e.stopPropagation();if(!packing&&e.delta<8)pick()}}
      onPointerDown={e=>{if(!packing||selected)return;e.stopPropagation();drag.current.on=true;drag.current.moved=false;e.target.setPointerCapture(e.pointerId)}}
      onPointerMove={e=>{if(!packing||!drag.current.on||!item.current||!base.current)return;e.stopPropagation();const hit=e.ray.intersectPlane(plane,drag.current.point);if(!hit)return;const origin=base.current.getWorldPosition(new Vector3());if(Math.abs(hit.x-origin.x)+Math.abs(hit.z-origin.z)>.15)drag.current.moved=true;item.current.position.set(hit.x-origin.x,hit.y-origin.y,hit.z-origin.z)}}
      onPointerUp={e=>{if(!packing||!drag.current.on||!base.current)return;e.stopPropagation();drag.current.on=false;e.target.releasePointerCapture(e.pointerId);const hit=e.ray.intersectPlane(plane,drag.current.point);const zone=base.current.parent!.getWorldPosition(new Vector3());if(hit&&drag.current.moved&&Math.abs(hit.x-zone.x)<1.4&&Math.abs(hit.z-(zone.z-3.35))<1.05)pick()}}>
      <Brick position={[0,.33,0]} size={[1.28,.6,1.15]} color={selected?p.gold:p.cream} radius={.12}/>
      {!selected&&<mesh position={[0,.65,0]} rotation={[-Math.PI/2,0,0]}><torusGeometry args={[.48,.025,8,32]}/><meshStandardMaterial color={p.gold} emissive={p.gold} emissiveIntensity={.35}/></mesh>}
      <group ref={item} position={[0,.87,0]} visible={!packing||!selected}>{envelope?<Envelope p={p} open={selected}/>:<Treat label={label} index={index} p={p}/>}</group>
      <mesh position={[0,1.1,0]}><boxGeometry args={[1.25,1.8,1.2]}/><meshBasicMaterial visible={false}/></mesh>
    </group>
    <Html position={[0,-.10,.55]} center portal={overlay} zIndexRange={[8,1]}><Button variant="secondary" className={`g3-item-label ${selected?"is-selected":""}`} onClick={pick} aria-pressed={selected} aria-label={`Chọn ${label}`}>{selected&&<Check size={13}/>}<span>{envelope&&!selected?`Phong bao ${index+1}`:label}</span></Button></Html>
  </group>
}
function CameraRig({ phase, reduced, activeDoor, onReady }: Pick<WorldProps,"phase"|"reduced"|"activeDoor"|"onReady">) {
  const {invalidate}=useThree()
  const drag=useRef({x:0,start:0,on:false})
  const ready=useRef(false)
  useEffect(()=>{
    const id=setInterval(()=>{if(document.visibilityState==="visible")invalidate()},1000/30)
    return()=>clearInterval(id)
  },[invalidate])
  const gl=useThree(s=>s.gl)
  useEffect(()=>{
    const element=gl.domElement
    const down=(e:PointerEvent)=>{drag.current.on=true;drag.current.start=e.clientX}
    const move=(e:PointerEvent)=>{if(drag.current.on&&!reduced&&phase==="lobby")drag.current.x=MathUtils.clamp((e.clientX-drag.current.start)/250,-.65,.65)}
    const up=()=>{drag.current.on=false}
    element.addEventListener("pointerdown",down);element.addEventListener("pointermove",move);window.addEventListener("pointerup",up)
    return()=>{element.removeEventListener("pointerdown",down);element.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up)}
  },[gl,reduced,phase])
  useFrame((state,delta)=>{
    if(!ready.current&&state.gl.info.render.calls>0){ready.current=true;onReady()}
    const small=state.size.width<600
    if("fov" in state.camera){const fov=small?53:45;if(state.camera.fov!==fov){state.camera.fov=fov;state.camera.updateProjectionMatrix()}}
    const lobby=phase==="lobby"
    const gate=places[doors.findIndex(d=>d.id===activeDoor)]
    const position=lobby?new Vector3(drag.current.x,small?9.5:7.5,small?21:15):new Vector3(gate[0]+drag.current.x,small?8.8:5.4,gate[2]+(small?2:-.4))
    const target=lobby?new Vector3(0,1.1,-1.2):new Vector3(gate[0],.4,gate[2]-6.5)
    const t=reduced?1:1-Math.exp(-Math.min(delta,.05)*3)
    state.camera.position.lerp(position,t)
    state.camera.lookAt(target)
    state.gl.domElement.dataset.phase=phase
    state.gl.domElement.dataset.drawCalls=String(state.gl.info.render.calls)
  })
  return null
}
function World({p,overlay,...props}:WorldProps&{p:Palette;overlay:RefObject<HTMLDivElement>}) {
  const zone=places[doors.findIndex(d=>d.id===props.activeDoor)]
  return <>
    <color attach="background" args={[p.sky]}/><fog attach="fog" args={[p.sky,24,52]}/>
    <CameraRig phase={props.phase} reduced={props.reduced} activeDoor={props.activeDoor} onReady={props.onReady}/>
    <hemisphereLight args={[p.white,p.sand,1.6]}/>
    <directionalLight position={[-6,12,7]} color={p.cream} intensity={2.5} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-bias={-.0003} shadow-normalBias={.035}/>
    <directionalLight position={[8,4,-4]} color={p.white} intensity={1.1}/>
    <mesh position={[0,-.23,-3]} receiveShadow><cylinderGeometry args={[15,15,.4,64]}/><meshStandardMaterial color={p.sand} roughness={1}/></mesh>
    <mesh position={[0,-.012,1.7]} rotation={[-Math.PI/2,0,0]} receiveShadow><planeGeometry args={[3.1,9]}/><meshStandardMaterial color={p.cream} roughness={1}/></mesh>
    <group position={props.phase==="lobby"?[0,0,0]:zone}>
    <Brick position={[0,-.01,-6.4]} size={[8,.16,6]} color={p.cream} radius={.07}/>
    <Brick position={[0,1.1,-9.8]} size={[7.7,2.2,.28]} color={p.pink} radius={.1}/>
    <MarketScenery p={p} lobby={props.phase==="lobby"}/>
    <Brick position={[0,2.25,-9.8]} size={[8,.2,.65]} color={p.red} radius={.08}/>
    </group>
    {doors.map((door,index)=><Gateway key={door.id} door={door} index={index} p={p} overlay={overlay} {...props}/>)}
    <Blossom p={p} position={[-2.4,0,.6]}/><Blossom p={p} position={[2.4,0,.6]} pink/>
    <group position={props.phase==="lobby"?[0,0,0]:zone}>
    <Blossom p={p} position={[-3.3,0,-7]}/><Blossom p={p} position={[3.3,0,-7]} pink/>
    <ClayGoat p={p} reduced={props.reduced} position={props.phase==="lobby"?[2.1,0,3]:[-2.8,0,-4]}/>
    {props.phase==="play"&&props.stage?.id==="du-day-2"&&<>
      <Basket p={p} items={props.chosen.length}>{props.chosen.map((label,i)=><group key={label} position={[(i-1)*.6,.2,0]} scale={.65}><Treat label={label} index={i} p={p}/></group>)}</Basket>
      <Html position={[0,1.05,-3.35]} center portal={overlay} zIndexRange={[8,1]}><span className="g3-basket-tag">Thả vào giỏ · {props.chosen.length}/3</span></Html>
    </>}
    {props.phase==="play"&&props.stage?.options.map((label,index)=><Pickable key={`${props.stage?.id}-${label}`} label={label} index={index} p={p} overlay={overlay} {...props}/>)}
    {props.phase==="reward"&&<group position={[0,1,-6]} scale={1.5}><Treat label="Hộp Lộc" index={0} p={p}/></group>}
    </group>
    {[-1,1].map(side=><group key={side} position={[side*9,0,-4]}><Brick position={[0,1,0]} size={[3,2,3]} color={p.cream}/><mesh position={[0,2.5,0]} rotation={[0,Math.PI/4,0]} castShadow><coneGeometry args={[2.5,1.2,4]}/><meshStandardMaterial color={p.red} roughness={.9}/></mesh></group>)}
  </>
}
export default function GameWorld(props:WorldProps) {
  const root=useRef<HTMLDivElement>(null)
  const overlay=useRef<HTMLDivElement>(null!)
  const [palette,setPalette]=useState<Palette|null>(null)
  useEffect(()=>{
    if(!root.current)return
    const css=getComputedStyle(root.current)
    setPalette(Object.fromEntries(Object.entries(names).map(([k,v])=>[k,css.getPropertyValue(v).trim()])) as Palette)
  },[])
  return <div ref={root} className="g3-world" aria-label="Thế giới Tết 3D">
    {palette&&<Canvas dpr={[1,1.5]} shadows="percentage" frameloop="demand" camera={{position:[0,8,17],fov:45,near:.1,far:70}} gl={{antialias:true,powerPreference:"low-power"}} onCreated={({gl,camera})=>{camera.lookAt(0,1,-1);gl.domElement.addEventListener("webglcontextlost",props.onFailure,{once:true})}}><Suspense fallback={null}><World p={palette} overlay={overlay} {...props}/></Suspense></Canvas>}
    <div className="g3-labels" ref={overlay}/>
  </div>
}
