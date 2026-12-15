"use client"
import { useState } from "react"
import { type GameStyle, styleAsset } from "./game-style"

type Action="idle"|"tap"|"win"|"encourage"
type Clip={src:string;durationMs:number}
/** Populate only with reviewed, generated clips. Empty entries deliberately use art. */
export const CHARACTER_CLIPS:Partial<Record<GameStyle,Partial<Record<Action,Clip>>>>={bamboo:{},vinyl:{},jelly:{}}
export const characterClipDuration=(style:GameStyle,action:Action,fallback:number)=>CHARACTER_CLIPS[style]?.[action]?.durationMs??fallback

export function CharacterVideo({style,action,poster,alt}:{style:GameStyle;action:Action;poster:string;alt:string}){
 const [failed,setFailed]=useState<string|null>(null),clip=CHARACTER_CLIPS[style]?.[action]
 const still=styleAsset(style,poster)
 if(!clip||failed===clip.src)return <img className="ct-character-media" src={still} alt={alt} draggable={false}/>
 return <video key={clip.src} className="ct-character-media" aria-label={alt} src={clip.src} poster={still} autoPlay muted playsInline loop={action==="idle"} preload="metadata" onError={()=>setFailed(clip.src)}/>
}
