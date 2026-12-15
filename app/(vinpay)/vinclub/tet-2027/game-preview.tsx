"use client"
import dynamic from "next/dynamic"
import { useGameStyle } from "./game-style"
import { BakedToyPreview } from "./baked-scene"
const LivePreview=dynamic(()=>import('./toy-preview'),{ssr:false})
/** Raster scenes are immediately available; live WebGL is loaded only for the wireframe. */
export default function GamePreview(props:{mode?:'box'|'win'|'goat';opened?:boolean;kind?:number;variant?:'idle'|'win'|'encourage';reaction?:number}){
 const style=useGameStyle()
 return style==='wireframe'?<LivePreview {...props}/>:<BakedToyPreview {...props}/>
}
