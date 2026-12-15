"use client"
import { Gift } from "lucide-react"
import { useGameStyle, styleAsset } from "./game-style"
export function RewardArt({index=0}:{index?:number}) {
 const style=useGameStyle()
 if(style==="wireframe")return <Gift size={32}/>
 const file=["reward-envelope.webp","reward-basket.webp","reward-card.webp"][index]??"chest-hero.webp"
 return <img className="ct-reward-art" src={styleAsset(style,file)} alt="" draggable={false}/>
}
