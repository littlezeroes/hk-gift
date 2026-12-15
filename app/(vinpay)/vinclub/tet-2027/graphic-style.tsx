"use client"
import { createContext, useContext, type CSSProperties } from "react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"

export const GRAPHIC_STYLES = [
 {id:"gold",name:"Champagne Gold",note:"Kim loại vàng · men ngọc trai"},
 {id:"pearl",name:"Pearl Atelier",note:"Khảm xà cừ · viền rose gold"},
 {id:"jade",name:"Imperial Jade",note:"Ngọc jade trong · dát vàng"},
 {id:"porcelain",name:"Blue Porcelain",note:"Sứ xanh trắng · hoa văn men"},
 {id:"lacquer",name:"Lacquer Rouge",note:"Sơn mài đỏ · vàng nổi"},
 {id:"crystal",name:"Crystal Prism",note:"Pha lê lavender · khúc xạ"},
 {id:"silk",name:"Silk Embroidery",note:"Lụa thêu · chỉ vàng"},
 {id:"clay",name:"Ceramic Clay",note:"Gốm mờ · coral và pistachio"},
 {id:"jelly",name:"Jelly Candy",note:"Resin trong · sắc kẹo Tết"},
 {id:"paper",name:"Golden Papercut",note:"Giấy cắt lớp · viền gold foil"},
] as const
export type GraphicStyle = typeof GRAPHIC_STYLES[number]["id"]
export const parseGraphicStyle=(value:string|undefined|null):GraphicStyle|null=>GRAPHIC_STYLES.some(s=>s.id===value)?value as GraphicStyle:null
export const GraphicStyleContext=createContext<GraphicStyle|null>(null)
export const useGraphicStyle=()=>useContext(GraphicStyleContext)
export const atlasPath=(style:GraphicStyle)=>`/vinclub/tet-2027/graphic-styles/${style}-atlas-v1.png`
/* Immutable source atlases are displayed through SVG viewports. No raster assets
   are cut or overwritten. The original doors and collection card keep their art. */
const REGIONS={
 background:[0,0,322,370], material:[376,105,228,220], title:[624,52,338,322], mascot:[958,30,296,346],
 gift:[0,375,322,305], mission:[344,373,288,309], back:[650,394,286,280], info:[960,394,294,280],
 food0:[0,680,316,258], food1:[322,680,308,258], food2:[628,680,323,258], food3:[950,680,304,258],
 food4:[0,940,335,302], food5:[348,937,282,305], food6:[625,945,328,295], food7:[952,936,302,306],
} as const
export type GraphicKind=keyof typeof REGIONS
export function GraphicArt({kind,className,style:explicit,stretch=false}:{kind:GraphicKind;className?:string;style?:GraphicStyle;stretch?:boolean}){
 const context=useGraphicStyle(),selected=explicit??context
 if(!selected)return null
 const [x,y,w,h]=REGIONS[kind]
 return <svg className={`ct-graphic-art ${className??""}`} viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio={stretch?"none":"xMidYMid meet"} aria-hidden="true" focusable="false" data-graphic-asset={kind}><image href={atlasPath(selected)} x="0" y="0" width="1254" height="1254"/></svg>
}
export function GraphicStylePicker({open,onClose,value,onSelect}:{open:boolean;onClose:()=>void;value:GraphicStyle|null;onSelect:(id:GraphicStyle|null)=>void}){
 return <BottomSheet open={open} onClose={onClose} title="10 bộ graphic Tết" className="ct-graphic-picker">
   <p className="ct-graphic-picker-note">Thay chất liệu graphic. Cửa và card giữ nguyên.</p>
   <div className="ct-graphic-options" role="group" aria-label="Bộ graphic game">{GRAPHIC_STYLES.map((s,index)=><Button key={s.id} variant="secondary" className="ct-graphic-option" aria-pressed={value===s.id} aria-label={`${index+1}. ${s.name}`} onClick={()=>{onSelect(s.id);onClose()}}><GraphicArt kind="mascot" style={s.id}/><span><strong>{index+1}. {s.name}</strong><small>{s.note}</small></span></Button>)}</div>
   <Button variant="secondary" className="ct-graphic-original" onClick={()=>{onSelect(null);onClose()}}>Về graphic gốc</Button>
 </BottomSheet>
}
export const graphicVariables=(style:GraphicStyle|null)=>style?{"--graphic-atlas":`url("${atlasPath(style)}")`} as CSSProperties:undefined
