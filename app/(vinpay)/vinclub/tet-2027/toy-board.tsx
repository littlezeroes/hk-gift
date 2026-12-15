"use client"
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { MathUtils, type Group, type OrthographicCamera } from "three"
import { Block, FoodToy, useToyPalette, type ToyPalette } from "./tet-toys"
import { SceneBoundary } from "./alipay-world"
import { useWebGL } from "./use-webgl"
import type { Board, Tile } from "./puzzle-engine"
type Cell={x:number;y:number;size:number}
function Piece({tile,cell,p,clearing,reduced}:{tile:Tile;cell:Cell;p:ToyPalette;clearing:boolean;reduced:boolean}) {
 const ref=useRef<Group>(null),{invalidate}=useThree()
 useEffect(()=>{invalidate()},[cell,clearing,invalidate])
 useFrame((_,dt)=>{const g=ref.current;if(!g)return;const target=clearing?.04:1;g.position.x=reduced?cell.x:MathUtils.damp(g.position.x,cell.x,20,Math.min(dt,.05));g.position.y=reduced?cell.y:MathUtils.damp(g.position.y,cell.y,20,Math.min(dt,.05));const s=reduced?target:MathUtils.damp(g.scale.x,target,19,Math.min(dt,.05));g.scale.setScalar(s);if(Math.abs(g.position.y-cell.y)>.002||Math.abs(s-target)>.002)invalidate()})
 const colors=[p.tileA,p.tileB,p.tileC,p.tileD,p.tileE]
 return <group ref={ref} position={[cell.x,cell.y+(reduced?0:.35),0]}><Block size={[cell.size,cell.size,.16]} color={colors[tile.kind]} radius={.14} shadow={false}/><group position={[0,-.04,.26]} rotation={[.58,-.22,0]} scale={cell.size*(tile.kind===4?.68:.88)}><FoodToy kind={tile.kind} p={p} shadow={false}/></group></group>
}
function BoardScene({board,clearing,p,root,onReady,onLost}:{board:Board;clearing:number[];p:ToyPalette;root:RefObject<HTMLDivElement|null>;onReady:(v:boolean)=>void;onLost:()=>void}) {
 const {camera,size,gl,invalidate}=useThree(),[cells,setCells]=useState<Cell[]>([])
 const firstFrame=useRef<number|null>(null)
 useEffect(()=>()=>{if(firstFrame.current!==null)cancelAnimationFrame(firstFrame.current)},[])
 const reduced=useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[])
 // R3F owns a mutable Three.js camera; fitting it to the canvas is imperative.
 // eslint-disable-next-line react-hooks/immutability
 useLayoutEffect(()=>{const c=camera as OrthographicCamera;c.zoom=size.width/6.6;c.lookAt(0,0,0);c.updateProjectionMatrix();const el=root.current;if(!el)return;const bounds=el.getBoundingClientRect(),ratio=6.6/size.width;setCells(Array.from(el.parentElement?.querySelectorAll<HTMLElement>('[data-index]')??[]).map(t=>{const b=t.getBoundingClientRect();return{x:(b.x+b.width/2-bounds.x-size.width/2)*ratio,y:(size.height/2-(b.y+b.height/2-bounds.y))*ratio,size:b.width*ratio}}));invalidate()},[camera,size,root,invalidate])
 useEffect(()=>{const lost=(e:Event)=>{e.preventDefault();onReady(false);onLost()};gl.domElement.addEventListener('webglcontextlost',lost);return()=>{gl.domElement.removeEventListener('webglcontextlost',lost);onReady(false)}},[gl,onReady,onLost])
 useFrame(()=>{gl.domElement.setAttribute('data-draw-calls',String(gl.info.render.calls));if(cells.length===36&&firstFrame.current===null)firstFrame.current=requestAnimationFrame(()=>onReady(true))})
 return <><ambientLight intensity={1.6} color={p.white}/><directionalLight position={[-4,6,9]} color={p.cream} intensity={2.8}/>{cells.length===36&&board.map((tile,i)=><Piece key={tile.id} tile={tile} cell={cells[i]} p={p} clearing={clearing.includes(i)} reduced={reduced}/>)}</>
}
export default function ToyBoard({board,clearing,onReady}:{board:Board;clearing:number[];onReady:(v:boolean)=>void}) {
 const available=useWebGL()
 const root=useRef<HTMLDivElement>(null),p=useToyPalette(root),[lost,setLost]=useState(false)
 const lostCallback=useMemo(()=>()=>setLost(true),[])
 return <div className="aw-board-canvas" ref={root} aria-hidden="true">{p&&available===true&&!lost&&<SceneBoundary fallback={null}><Canvas orthographic dpr={[1,1.5]} frameloop="demand" camera={{position:[0,0,10],zoom:50,near:.1,far:30}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} fallback={null}><BoardScene board={board} clearing={clearing} p={p} root={root} onReady={onReady} onLost={lostCallback}/></Canvas></SceneBoundary>}</div>
}
