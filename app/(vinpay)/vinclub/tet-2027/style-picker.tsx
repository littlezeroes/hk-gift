"use client"
import { Check, Volume2, VolumeX } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { GAME_STYLES, characterStyle, type GameStyle } from "./game-style"
export default function StylePicker({value,onChange,soundOn,onSound}:{value:GameStyle;onChange:(s:GameStyle)=>void;soundOn:boolean;onSound:()=>void}) {
 return <aside className="ct-style-picker" aria-label="Chọn phong cách game">
  <div className="ct-style-picker-heading"><div><span>VINCLUB · MỞ CỬA TẾT</span><h2>Chọn phong cách</h2></div><Button variant="secondary" size="32" data-game-sound="silent" onClick={onSound} aria-label={soundOn?"Tắt âm thanh":"Bật âm thanh"} aria-pressed={soundOn}>{soundOn?<Volume2 size={18}/>:<VolumeX size={18}/>}</Button></div>
  <div className="ct-style-options" role="group" aria-label="Hai phong cách visual">{GAME_STYLES.map(s=><Button key={s.id} variant="secondary" className="ct-style-option" aria-pressed={value===s.id} onClick={()=>onChange(s.id)}><span className="ct-style-thumbnail"><img src={`/vinclub/tet-2027/styles/${characterStyle(s.id)}/character-v2.webp`} alt=""/>{value===s.id&&<Check size={16}/>}</span><span><strong>{s.name}</strong><small>{s.description}</small></span></Button>)}</div>
  <p>Đổi style thoải mái, tiến độ chơi được giữ nguyên.</p>
  {value!=="wireframe"&&<a className="ct-layout-sheet-link" href={`/vinclub/tet-2027/styles/${value}/layout-sheet-v2.webp`} target="_blank" rel="noreferrer">Xem layout sheet</a>}
 </aside>
}
