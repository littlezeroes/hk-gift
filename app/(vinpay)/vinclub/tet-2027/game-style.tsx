"use client"
import { createContext, useContext } from "react"
export const GAME_STYLES = [
  {id:"vinyl",name:"Vinyl Festival",description:"Lộc An · Điềm tĩnh, tận tâm",reference:"01-vinyl-festival.png"},
  {id:"jelly",name:"Translucent Jelly",description:"Lộc Mây · Tò mò, mê khám phá",reference:"03-translucent-jelly.png"},
] as const
export type GameStyle = typeof GAME_STYLES[number]["id"] | "bamboo" | "wireframe"
/** Character assignment is independent of the surrounding UI skin. */
export const characterStyle=(style:GameStyle):GameStyle=>style==='bamboo'?'vinyl':style==='vinyl'?'bamboo':style==='wireframe'?'vinyl':style
export const parseGameStyle=(value:string|null|undefined):GameStyle=>value==="jelly"||value==="wireframe"?value:"vinyl"
export const GameStyleContext=createContext<GameStyle>("wireframe")
export const useGameStyle=()=>useContext(GameStyleContext)
export const styleAsset=(style:GameStyle,file:string)=>`/vinclub/tet-2027/styles/${style}/${file}`
