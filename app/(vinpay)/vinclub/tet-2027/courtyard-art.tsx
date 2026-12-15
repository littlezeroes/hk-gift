"use client"
import { useGameStyle, styleAsset } from "./game-style"
/** One vector language: solid silhouettes, two flat tones, no lighting or textures. */
export function Food({kind}: {kind:number}) {
  const style=useGameStyle()
  if(style!=="wireframe")return <span aria-hidden="true" className={`ct-food ct-food-${kind}`}><img src={styleAsset(style,`item-${kind}.webp`)} alt="" draggable={false}/></span>
  return <span aria-hidden="true" className={`ct-food ct-food-${kind}`}><svg viewBox="0 0 64 64" fill="none">
    {kind===0 ? <><path d="m12 18 27-7 14 11v29l-29 7-12-11Z" className="ct-art-leaf-dark"/><path d="m12 18 29-6v29l-29 7Z" className="ct-art-leaf"/><path d="m41 12 12 10v29L41 41Z" className="ct-art-leaf-dark"/><path d="m24 15 5-1v30l-5 1Z" className="ct-art-yellow"/><path d="m12 29 29-6v5l-29 6Z" className="ct-art-yellow"/><path d="m41 23 12 10v5L41 28Z" className="ct-art-gold"/><path d="m27 15 12-3 5 4-13 3Z" className="ct-art-yellow"/></> : kind===1 ? <><path d="M10 33h44l-6 18a7 7 0 0 1-7 5H23a7 7 0 0 1-7-5Z" className="ct-art-red"/><ellipse cx="32" cy="33" rx="22" ry="7" className="ct-art-red-dark"/><path d="M16 28c-5-12 9-18 14-6 1-13 16-13 15-1 12-3 16 9 5 13l-28 1Z" className="ct-art-yellow"/><path d="m24 22 2 7m10-10-1 10m11-3-4 5" className="ct-art-line ct-art-sugar"/></> : kind===2 ? <><path d="M17 28 7 22v8l10 12" className="ct-art-leaf-dark"/><path d="M46 24h4c12 0 12 19 0 19h-5" className="ct-art-line ct-art-handle"/><path d="M17 27h30v16c0 15-30 15-30 0Z" className="ct-art-leaf"/><ellipse cx="32" cy="27" rx="16" ry="5" className="ct-art-leaf-dark"/><path d="M21 25c0-12 22-12 22 0Z" className="ct-art-leaf"/><rect x="28" y="13" width="8" height="6" rx="3" className="ct-art-leaf-dark"/><path d="M15 55h35" className="ct-art-line ct-art-table"/></> : kind===3 ? <><path d="M10 32h44l-5 16c-3 11-31 11-34 0Z" className="ct-art-red"/><ellipse cx="32" cy="32" rx="22" ry="7" className="ct-art-red-dark"/>{[[21,24,-22],[31,22,13],[42,24,30],[26,31,-35],[37,30,35]].map(([x,y,r],i)=><g key={i} transform={`rotate(${r} ${x} ${y})`}><path d={`M${x} ${y-8}q-9 11 0 16 9-5 0-16`} className="ct-art-ink"/><path d={`m${x} ${y-4}v8`} className="ct-art-line ct-art-seed"/></g>)}</> : kind===4 ? <><path d="m21 10 25 11v28L21 39Z" className="ct-art-leaf-dark"/><ellipse cx="21" cy="25" rx="11" ry="15" className="ct-art-leaf"/><ellipse cx="21" cy="25" rx="8" ry="11" className="ct-art-pink"/><path d="m39 33 13 8v12l-13 5-13-8V39Z" className="ct-art-pink-dark"/><ellipse cx="39" cy="42" rx="14" ry="11" className="ct-art-pink"/><g className="ct-art-red"><circle cx="17" cy="22" r="1.5"/><circle cx="24" cy="28" r="1.5"/><circle cx="35" cy="39" r="1.5"/><circle cx="44" cy="44" r="1.5"/><circle cx="35" cy="46" r="1.5"/></g></> : <><rect x="15" y="8" width="35" height="49" rx="4" className="ct-art-red"/><path d="m15 13 17 13 18-13" className="ct-art-line ct-art-envelope"/><path d="m32 31 10 10-10 10-10-10Z" className="ct-art-yellow"/><path d="M32 37v8m-4-4h8" className="ct-art-line ct-art-seal"/></>}
  </svg></span>
}

export function Goat({className=""}: {className?:string}) {
  return <svg className={className} viewBox="0 0 110 116" fill="none" aria-hidden="true">
    <path d="M31 40C12 32 14 10 30 8c-7 8-3 17 7 20m42 12C98 32 96 10 80 8c7 8 3 17-7 20" className="ct-art-yellow"/>
    <path d="M31 42C9 28 3 42 15 54l17 1m47-13c22-14 28 0 16 12l-17 1" className="ct-art-white"/>
    <path d="M30 79h50l8 27H22Z" className="ct-art-red"/>
    <path d="M55 24c23 0 31 12 29 31l-2 15C79 94 31 94 28 70l-2-15c-2-19 6-31 29-31Z" className="ct-art-white"/>
    <path d="M31 39c1-22 47-22 49 0" className="ct-art-line ct-art-headband"/>
    <ellipse cx="41" cy="59" rx="3" ry="4" className="ct-art-ink"/><ellipse cx="69" cy="59" rx="3" ry="4" className="ct-art-ink"/>
    <path d="m51 69 4 3 4-3m-4 3v5m-6-1q6 6 12 0" className="ct-art-line ct-art-face"/>
    <circle cx="34" cy="69" r="5" className="ct-art-pink"/><circle cx="76" cy="69" r="5" className="ct-art-pink"/>
    <path d="m44 89 12-3 11 7-12 4Z" className="ct-art-yellow"/><path d="m44 89 11 8v14l-11-8Z" className="ct-art-leaf-dark"/><path d="m55 97 12-4v14l-12 4Z" className="ct-art-leaf"/>
  </svg>
}

export function DoorArt({done}: {done:number}) {
  const style=useGameStyle()
  if(style!=="wireframe")return <img className="ct-door-art" src={styleAsset(style,"item-7.webp")} alt="Cánh cửa đỏ đón Tết" data-completed={done}/>
  return <svg className="ct-door-art" viewBox="0 0 360 250" fill="none" role="img" aria-label="Cánh cửa đỏ đón Tết">
    <path d="M73 232V52h219v180" className="ct-art-red-dark"/>
    <path d="M63 222V42h219v180" className="ct-art-red"/>
    <path d="M103 222V78h139v144" className="ct-art-yellow"/>
    <path d="M115 222V90h115v132" className="ct-art-white"/>
    <path d="M115 90h115v132H115Z" className="ct-art-paper"/>
    <path d="M59 222h231v14H59Z" className="ct-art-red-dark"/>
    <path d="M51 216h231v14H51Z" className="ct-art-red"/>
    <path d="M52 31h241v17H52Z" className="ct-art-red-dark"/>
    <path d="M42 22h241v18H42Z" className="ct-art-red"/>
    <path d="m173 102 21 21-21 21-21-21Z" className="ct-art-red"/>
    <path d="m173 112 11 11-11 11-11-11Z" className="ct-art-yellow"/>
    {[0,1,2].map(i=><g key={i}><circle cx={142+i*31} cy="186" r="9" className={i<done?"ct-art-red":"ct-art-yellow"}/>{i<done&&<path d={`m${138+i*31} 186 3 3 5-6`} className="ct-art-line ct-art-tick"/>}</g>)}
    <path d="M79 70v78m185-78v78" className="ct-art-line ct-art-envelope"/>
    <path d="m23 89 6 9-6 9-6-9Zm294 59 6 9-6 9-6-9Z" className="ct-art-yellow"/>
  </svg>
}

/** HUD objects share the collectible silhouettes and token palette. */
export function RewardChest() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="m11 28 39-4 5 8v21L15 57l-4-7Z" className="ct-art-red-dark"/><path d="M10 28h42v23H10Z" className="ct-art-red"/><path d="M9 29v-8c0-9 44-9 44 0v8Z" className="ct-art-red-dark"/><path d="M9 25v-8c0-9 44-9 44 0v8Z" className="ct-art-red"/><path d="M27 13h9v38h-9Z" className="ct-art-yellow"/><path d="M9 25h44v5H9Z" className="ct-art-gold"/><rect x="25" y="25" width="14" height="13" rx="3" className="ct-art-yellow"/><path d="M30 29h4v5h-4Z" className="ct-art-red-dark"/><path d="m13 17 10-3" className="ct-art-line ct-art-envelope"/></svg>
}
export function QuestScroll() {
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M19 13h32v37H19Z" className="ct-art-gold"/><path d="M15 11h32v38c0 6-8 8-13 4l-19-3Z" className="ct-art-paper"/><path d="M15 11c-9 0-9 10 0 10h5V11Z" className="ct-art-yellow"/><path d="M15 17h5" className="ct-art-line ct-art-envelope"/><path d="M14 44h25v5c0 9-25 9-25 0Z" className="ct-art-yellow"/><path d="m24 27 3 3 5-6m-8 13 3 3 5-6" className="ct-art-line ct-art-face"/><path d="M36 28h5m-5 10h5" className="ct-art-line ct-art-envelope"/><path d="M18 50h16" className="ct-art-line ct-art-envelope"/></svg>
}
export function LocCoin() {
  return <svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><ellipse cx="25" cy="27" rx="18" ry="18" className="ct-art-gold"/><circle cx="23" cy="22" r="18" className="ct-art-yellow"/><circle cx="23" cy="22" r="13" className="ct-art-gold"/><path d="m23 11 11 11-11 11-11-11Z" className="ct-art-yellow"/><path d="M21 17h4v10h-4Z" className="ct-art-red"/><path d="M18 20h10v4H18Z" className="ct-art-red"/><path d="m12 13 4-4" className="ct-art-line ct-art-envelope"/></svg>
}
