"use client"
import { ChevronLeft, CircleHelp, Info, LockKeyhole, X } from "lucide-react"
import { useGameStyle, styleAsset } from "./game-style"

export function GameIcon({name}:{name:"back"|"help"|"info"|"close"|"lock"}) {
 const style=useGameStyle()
 if(style!=="wireframe"&&style!=="bamboo")return <img className={`ct-game-icon ct-game-icon-${name}`} src={styleAsset(style,`icon-${name}.webp`)} alt="" aria-hidden="true" draggable={false}/>
 const Icon={back:ChevronLeft,help:CircleHelp,info:Info,close:X,lock:LockKeyhole}[name]
 return <Icon size={name==="lock"?16:22}/>
}
