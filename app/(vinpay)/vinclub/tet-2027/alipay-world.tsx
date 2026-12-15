"use client"

import { Component, useEffect, useMemo, useRef, useState, useLayoutEffect, type RefObject, type ReactNode } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { ExtrudeGeometry, Shape, Object3D, Vector3, type Group, type InstancedMesh, type OrthographicCamera } from "three"
import { Check, LockKeyhole } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { doors, doorProgress, isDoorOpen, pendingBoxes, type GameState } from "./_game"
import { Ball, Block, FoodToy, GoatToy, Rod, TreasureToy, useToyPalette, type ToyPalette, type V3 } from "./tet-toys"

const sites:V3[] = [[0,0,-.7],[-2.25,0,-4.1],[2.25,0,-4.1],[-2.6,0,2.8],[2.65,0,2.8]]
export class SceneBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
function Rhythm({onReady,onLost}:{onReady:()=>void;onLost:()=>void}) {
  const {camera,size,invalidate,gl}=useThree()
  useEffect(()=>{const c=camera as OrthographicCamera;c.zoom=Math.min(size.width/9.2,size.height/15.7);c.lookAt(0,.3,0);c.updateProjectionMatrix();invalidate()},[camera,size,invalidate])
  useEffect(()=>{
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
    const id=reduced?null:window.setInterval(()=>{if(document.visibilityState==='visible')invalidate()},1000/30)
    const lost=(event:Event)=>{event.preventDefault();onLost()}
    gl.domElement.addEventListener('webglcontextlost',lost)
    onReady()
    return()=>{if(id)clearInterval(id);gl.domElement.removeEventListener('webglcontextlost',lost)}
  },[gl,invalidate,onReady,onLost])
  useFrame(()=>{gl.domElement.dataset.drawCalls=String(gl.info.render.calls);gl.domElement.dataset.triangles=String(gl.info.render.triangles)})
  return null
}
function Roof({p}:{p:ToyPalette}) {
  const geometry=useMemo(()=>{const s=new Shape();s.moveTo(-.9,0);s.lineTo(0,.45);s.lineTo(.9,0);s.closePath();return new ExtrudeGeometry(s,{depth:2.2,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:1,steps:1})},[])
  useEffect(()=>()=>geometry.dispose(),[geometry])
  return <group position={[0,1.35,0]}><mesh geometry={geometry} position={[-1.1,0,0]} rotation={[0,Math.PI/2,0]} castShadow><meshStandardMaterial color={p.roof} roughness={.82}/></mesh>{Array.from({length:9},(_,i)=><group key={i}><Rod at={[(i-4)*.26,.225,.45]} radius={.04} height={1.03} rotation={[2.03,0,0]} color={i%2?p.roof:p.red}/><Rod at={[(i-4)*.26,.225,-.45]} radius={.04} height={1.03} rotation={[1.11,0,0]} color={i%2?p.roof:p.red}/></group>)}</group>
}

function Lantern({p,at}:{p:ToyPalette;at:V3}) {
  return <group position={at}><Rod at={[0,.13,0]} radius={.012} height={.28} color={p.wood} shadow={false}/><Ball at={[0,-.08,0]} scale={[.14,.17,.13]} color={p.red}/><Rod at={[0,-.25,0]} radius={.027} height={.1} color={p.gold} shadow={false}/><Rod at={[0,-.37,0]} radius={.012} height={.13} color={p.red} shadow={false}/></group>
}
function Home({p,small=false}:{p:ToyPalette;small?:boolean}) {
  return <group scale={small?.8:1}>
    <Block at={[0,.11,0]} size={[2.14,.22,1.94]} color={p.stone}/><Block at={[0,.28,.93]} size={[1.17,.15,.45]} color={p.cream}/>
    <Block at={[0,.8,0]} size={[1.78,1.18,1.45]} color={small?p.pink:p.cream} radius={.08}/><Roof p={p}/>
    <Block at={[0,.67,.738]} size={[.48,.9,.05]} color={p.leafDark} radius={.07}/><Block at={[.08,.7,.77]} size={[.18,.78,.05]} color={p.leaf}/>
    {[-1,1].map(s=><group key={s}><Block at={[s*.6,.92,.75]} size={[.3,.38,.07]} color={p.leaf}/><Block at={[s*.61,.92,.8]} size={[.025,.36,.02]} color={p.cream}/><Block at={[s*.32,.7,.79]} size={[.1,.72,.04]} color={p.red}/><Block at={[s*.32,.7,.82]} size={[.018,.45,.01]} color={p.gold} shadow={false}/><Lantern at={[s*.8,1.29,1.03]} p={p}/></group>)}
    {!small&&<><Block at={[.9,.43,1.12]} size={[.7,.12,.48]} color={p.wood}/><Rod at={[.68,.2,1.12]} height={.4} radius={.04} color={p.wood}/><Rod at={[1.12,.2,1.12]} height={.4} radius={.04} color={p.wood}/><group position={[.92,.67,1.1]} scale={.5}><FoodToy kind={2} p={p}/></group></>}
  </group>
}
function Van({p}:{p:ToyPalette}) {
  return <group rotation={[0,.28,0]}><Block at={[0,.48,0]} size={[1.7,.65,.92]} color={p.blue} radius={.15}/><Block at={[-.43,.95,0]} size={[.73,.48,.89]} color={p.cream} radius={.12}/><Block at={[-.8,.99,.02]} size={[.06,.27,.65]} color={p.leafDark}/>{[-1,1].flatMap(x=>[-1,1].map(z=><mesh position={[x*.53,.24,z*.48]} rotation={[Math.PI/2,0,0]} key={`${x}${z}`} castShadow><cylinderGeometry args={[.24,.24,.13,16]}/><meshStandardMaterial color={p.ink}/></mesh>))}<Block at={[.36,.9,0]} size={[.7,.22,.65]} color={p.gold}/><Block at={[.36,1.04,0]} size={[.08,.06,.65]} color={p.red}/></group>
}
function Festival({p}:{p:ToyPalette}) {
  return <group><mesh position={[0,.1,0]} receiveShadow><cylinderGeometry args={[1.05,1.12,.2,28]}/><meshStandardMaterial color={p.stone}/></mesh>{[-1,1].map(s=><group key={s}><Rod at={[s*.83,.94,0]} radius={.055} height={1.7} color={p.red}/><Block at={[s*.58,1.6,0]} size={[.5,.32,.05]} color={s<0?p.gold:p.blue}/></group>)}<Block at={[0,1.74,0]} size={[1.9,.14,.15]} color={p.red}/><mesh position={[0,.65,.13]} castShadow><cylinderGeometry args={[.46,.4,.7,20]}/><meshStandardMaterial color={p.red}/></mesh><mesh position={[0,1.01,.13]}><cylinderGeometry args={[.44,.44,.06,20]}/><meshStandardMaterial color={p.cream}/></mesh><mesh position={[0,.88,.45]} rotation={[.4,0,-.6]}><cylinderGeometry args={[.025,.025,.8,10]}/><meshStandardMaterial color={p.gold}/></mesh></group>
}
function Travel({p}:{p:ToyPalette}) {
  return <group><Block at={[0,.09,0]} size={[2,.16,1.7]} color={p.blue} radius={.35}/><Block at={[0,.25,0]} size={[1.2,.18,.64]} color={p.wood}/>{[-1,1].map(s=><group key={s}><Rod at={[s*.55,.7,0]} radius={.07} height={.85} color={p.red}/><Rod at={[s*.56,.54,.32]} radius={.035} height={.5} color={p.gold}/></group>)}<Block at={[0,1.18,0]} size={[1.55,.18,.7]} color={p.leaf}/><Block at={[0,1.33,0]} size={[1.1,.14,.62]} color={p.leafDark}/><Ball at={[-.7,.7,-.54]} scale={[.32,.5,.3]} color={p.leaf}/><Rod at={[-.7,.3,-.54]} height={.5} radius={.05} color={p.wood}/></group>
}
function Tree({p,at,pink=false}:{p:ToyPalette;at:V3;pink?:boolean}) {
  const ref=useRef<InstancedMesh>(null)
  useEffect(()=>{if(!ref.current)return;const d=new Object3D();for(let i=0;i<32;i++){const a=i*2.4,r=.18+Math.sqrt(i/32)*.45;d.position.set(Math.cos(a)*r,1.3+Math.sin(i*1.8)*.42,Math.sin(a)*r);d.scale.set(.11,.08,.11);d.updateMatrix();ref.current.setMatrixAt(i,d.matrix)}ref.current.instanceMatrix.needsUpdate=true},[])
  return <group position={at}><mesh position={[0,.16,0]} castShadow><cylinderGeometry args={[.27,.19,.33,16]}/><meshStandardMaterial color={p.redDark}/></mesh><Rod at={[0,.75,0]} radius={.07} height={1.2} color={p.wood}/>{[-1,1].map(s=><Rod key={s} at={[s*.16,1,0]} radius={.035} height={.65} rotation={[0,0,s*-.55]} color={p.wood}/>)}<instancedMesh ref={ref} args={[undefined,undefined,32]} castShadow><sphereGeometry args={[1,7,5]}/><meshStandardMaterial color={pink?p.pink:p.gold} roughness={.8}/></instancedMesh></group>
}
function Pavers({p}:{p:ToyPalette}) {
  const ref=useRef<InstancedMesh>(null)
  const points=useMemo(()=>{const a:V3[]=[];for(let row=0;row<12;row++)for(let col=0;col<5;col++){if(row<2&&col!==2)continue;a.push([(col-2)*.43,.04,(row-4)*.44])}for(const side of [-1,1])for(let j=0;j<5;j++){a.push([side*(.65+j*.35),.03,-1.8-j*.34]);a.push([side*(.65+j*.35),.03,2+j*.23])}return a},[])
  useEffect(()=>{if(!ref.current)return;const d=new Object3D();points.forEach((at,i)=>{d.position.set(...at);d.updateMatrix();ref.current!.setMatrixAt(i,d.matrix)});ref.current.instanceMatrix.needsUpdate=true},[points])
  return <instancedMesh ref={ref} args={[undefined,undefined,points.length]} receiveShadow><boxGeometry args={[.39,.07,.4]}/><meshStandardMaterial color={p.stone} roughness={.9}/></instancedMesh>
}
function Location({index,p,state,selected,onSelect}:{index:number;p:ToyPalette;state:GameState;selected:number;onSelect:(i:number)=>void}) {
  const d=doors[index],open=isDoorOpen(d,state.day),done=doorProgress(state,d),ref=useRef<Group>(null)
  const active=selected===index
  useFrame((_,dt)=>{if(ref.current)ref.current.position.y+=( (active?.08:0)-ref.current.position.y)*Math.min(1,dt*8)})
  return <group position={sites[index]} rotation={[0,index===1?.2:index===2?-.2:0,0]}>
    <group ref={ref} onClick={e=>{e.stopPropagation();if(e.delta<8)onSelect(index)}} name={`door-${d.id}`}>
      {active&&<mesh rotation={[-Math.PI/2,0,0]} position={[0,.015,.3]}><ringGeometry args={[1.18,1.27,48]}/><meshBasicMaterial color={p.gold}/></mesh>}
      {index===0?<Home p={p}/>:index===1?<Van p={p}/>:index===2?<Home p={p} small/>:index===3?<Festival p={p}/>:<Travel p={p}/>}
      <mesh position={[0,.65,0]}><boxGeometry args={[2.1,1.5,1.8]}/><meshBasicMaterial visible={false}/></mesh>
    </group>

  </group>
}
function Village({p,state,selected,onSelect,onMascot,onChest,onReady,onLost,overlays}:{p:ToyPalette;state:GameState;selected:number;onSelect:(i:number)=>void;onMascot:()=>void;onChest:()=>void;onReady:()=>void;onLost:()=>void;overlays:RefObject<HTMLDivElement|null>}) {
  const box=pendingBoxes(state).length>0
  return <>
    <Rhythm onReady={onReady} onLost={onLost}/><ProjectLabels overlays={overlays}/>
    <hemisphereLight args={[p.white,p.grass,1.7]}/><directionalLight position={[-6,10,6]} intensity={2.3} color={p.cream} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={9} shadow-camera-bottom={-8} shadow-normalBias={.045} shadow-bias={-.0001}/><directionalLight position={[5,3,-5]} intensity={.6} color={p.white}/>
    <group rotation={[0,-.04,0]}>
      <mesh position={[0,-.13,0]} scale={[4.25,.14,5.85]} receiveShadow><sphereGeometry args={[1,32,16]}/><meshStandardMaterial color={p.grass} roughness={1}/></mesh>
      <Ball at={[-3.1,.1,-6.5]} scale={[2.1,.7,1.8]} color={p.blue} shadow={false}/><Ball at={[3.1,.1,-6.5]} scale={[2.1,.9,1.8]} color={p.leaf} shadow={false}/><Pavers p={p}/>
      {doors.map((d,i)=><Location key={d.id} index={i} p={p} state={state} selected={selected} onSelect={onSelect}/>)}
      <group position={[-.42,.08,1.6]} rotation={[-.18,.08,0]} scale={1.2}><GoatToy p={p} excited={doorProgress(state,doors[0]).complete} onPress={onMascot}/></group>
      <Tree p={p} at={[-1.85,0,-.8]}/><Tree p={p} at={[1.85,0,-.8]} pink/>
      <group position={[1.2,.1,1.6]} rotation={[0,-.25,0]} onClick={e=>{e.stopPropagation();onChest()}}><TreasureToy p={p} open={box}/></group>
      <group position={[-.2,.16,3.22]} scale={.65}><FoodToy kind={0} p={p}/></group>
      {Array.from({length:7},(_,i)=><group position={[-3.1+i*1.05,0,-5.4]} key={i}><Rod at={[0,.34,0]} radius={.035} height={.68} color={p.cream}/><Block at={[0,.44,0]} size={[1.05,.06,.06]} color={p.cream} shadow={false}/><Block at={[0,.24,0]} size={[1.05,.06,.06]} color={p.cream} shadow={false}/></group>)}
      {[-1,1].flatMap(s=>[-2,0,2,4].map((z,i)=><group key={`${s}${z}`} position={[s*3.7,.1,z]}><Ball scale={[.36,.18,.29]} color={p.leaf}/><Ball at={[.22,.02,.14]} scale={[.23,.16,.22]} color={p.leafDark}/>{i%2===0&&<Ball at={[0,.22,0]} scale={[.09,.07,.09]} color={p.gold} shadow={false}/>}</group>))}
    </group>
  </>
}
function ProjectLabels({overlays}:{overlays:RefObject<HTMLDivElement|null>}) {
  const {camera,size}=useThree()
  const anchors=useMemo(()=>[...sites.map((at,i)=>({id:`door-${i}`,point:new Vector3(at[0]+(i===2?-.3:0),i===0?2.28:i===2?1.93:1.63,at[2])})),{id:"speech",point:new Vector3(-.4,2.85,1.6)},{id:"chest",point:new Vector3(1.2,1,1.6)}].map(a=>({...a,point:a.point.applyAxisAngle(new Vector3(0,1,0),-.04)})),[])
  const projected=useMemo(()=>new Vector3(),[])
  const update=()=>{for(const a of anchors){const el=overlays.current?.querySelector<HTMLElement>(`[data-anchor="${a.id}"]`);if(!el)continue;projected.copy(a.point).project(camera);const transform=`translate3d(${(projected.x+1)*size.width/2}px,${(1-projected.y)*size.height/2}px,0)`;if(el.style.transform!==transform)el.style.transform=transform;el.style.visibility="visible"}}
  useLayoutEffect(update,[camera,size,anchors,overlays])
  useFrame(update)
  return null
}
export default function AlipayWorld(props:{state:GameState;selected:number;onSelect:(i:number)=>void;onMascot:()=>void;onChest:()=>void;speech:string}) {
  const root=useRef<HTMLDivElement>(null),overlays=useRef<HTMLDivElement>(null),p=useToyPalette(root)
  const [ready,setReady]=useState(false),[lost,setLost]=useState(false)
  const readyCallback=useMemo(()=>()=>setReady(true),[]),lostCallback=useMemo(()=>()=>setLost(true),[])
  const fallback=<div className="aw-fallback"><p>Chọn một cửa để khám phá</p>{doors.map((d,i)=><Button variant="secondary" key={d.id} onClick={()=>props.onSelect(i)}>{d.name} {i===0?"· Chơi ngay":`· ${d.opensOn}`}</Button>)}</div>
  return <div ref={root} className="aw-world" data-scene-ready={ready&&!lost?"true":"false"}>
    {p&&!lost?<SceneBoundary fallback={fallback}><Canvas orthographic shadows="percentage" dpr={[1,1.5]} frameloop="demand" camera={{position:[0,13,10],zoom:40,near:.1,far:100}} gl={{antialias:true,alpha:true,powerPreference:"high-performance"}} fallback={fallback}><Village {...props} overlays={overlays} p={p} onReady={readyCallback} onLost={lostCallback}/></Canvas></SceneBoundary>:lost?fallback:null}
    {p&&!lost&&<div className="aw-world-labels" ref={overlays}>{doors.map((d,i)=>{const open=isDoorOpen(d,props.state.day),progress=doorProgress(props.state,d);return <div className="aw-anchor" key={d.id} data-anchor={`door-${i}`}><Button variant="secondary" className={`aw-place ${props.selected===i?"aw-place-selected":""} ${!open?"aw-place-locked":""}`} onClick={()=>props.onSelect(i)} aria-label={`Cửa ${d.name}${open?i===0?`, ${progress.done}/3 màn`:', xem trước':`, mở ngày ${d.opensOn}`}`}><span className="aw-place-name">{!open&&<LockKeyhole size={10}/>} {d.name}{progress.complete&&<Check size={12}/>}</span><small>{i===0?`${progress.done}/3 màn`:open?'Xem trước':d.opensOn}</small></Button></div>})}<div className="aw-anchor" data-anchor="speech"><div className="aw-speech" role="status">{props.speech}</div></div><div className="aw-anchor" data-anchor="chest"><Button variant="secondary" className={`aw-chest-label ${pendingBoxes(props.state).length?'aw-chest-ready':''}`} onClick={props.onChest} aria-label={pendingBoxes(props.state).length?'Mở Hộp Lộc':'Xem Hộp Lộc'}>{pendingBoxes(props.state).length?'Mở quà!':'Hộp Lộc'}</Button></div></div>}
    {!ready&&!lost&&<div className="aw-world-loading" role="status"><span/>Đang mở xóm Tết…</div>}
  </div>
}

export { Home as TetHouse, Tree as TetTree }
