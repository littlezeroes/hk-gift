/** Color availability checked against VinFast's public product pages, 2026-11-02.
 * Prices are the displayed starting prices captured for this game snapshot.
 * Luggage tiers and customer preferences below are game rules, not vehicle specs.
 */
export const PAINTS = {
  white: { name: "Trắng · Infinity Blanc", swatch: "--lb-white", family: "light" },
  grey: { name: "Xám · Zenith Grey", swatch: "--lb-grey", family: "quiet" },
  red: { name: "Đỏ · Solar Ruby", swatch: "--lb-red", family: "bright" },
  yellow: { name: "Vàng · Summer Yellow", swatch: "--lb-yellow", family: "bright" },
  blue: { name: "Xanh · Sky Blue", swatch: "--lb-blue", family: "light" },
  pink: { name: "Hồng · Rose Pink", swatch: "--lb-pink", family: "bright" },
  mint: { name: "Xanh lá nhạt · Urban Mint", swatch: "--lb-mint", family: "light" },
  black: { name: "Đen · Jet Black", swatch: "--lb-black", family: "quiet" },
  crimson: { name: "Đỏ · Crimson Red", swatch: "--lb-crimson", family: "quiet" },
  ivy: { name: "Xanh lá đậm · Ivy Green", swatch: "--lb-ivy", family: "quiet" },
  silver: { name: "Bạc · Desat Silver", swatch: "--lb-silver", family: "quiet" },
} as const
export type PaintId = keyof typeof PAINTS
export type ModelId = "vf3" | "vf5" | "vf6" | "vf7" | "vf8" | "vf9"
export const MODELS: {id:ModelId;name:string;price:number;seats:number;luggage:number;compact:boolean;paints:PaintId[];source:string}[] = [
  {id:"vf3",name:"VF 3",price:285,seats:4,luggage:1,compact:true,paints:["white","grey","red","yellow","blue","pink","mint"],source:"https://vinfastauto.com/vn_vi/dat-coc-xe-dien-vf3"},
  {id:"vf5",name:"VF 5",price:496,seats:5,luggage:2,compact:false,paints:["white","grey","red","yellow","blue","mint"],source:"https://vinfastauto.com/vn_vi/dat-coc-xe-dien-vf5"},
  {id:"vf6",name:"VF 6",price:646,seats:5,luggage:3,compact:false,paints:["white","grey","black","mint","red"],source:"https://vinfastauto.com/vn_vi/dat-coc-xe-dien-vf6"},
  {id:"vf7",name:"VF 7",price:740,seats:5,luggage:3,compact:false,paints:["white","grey","black","red","mint"],source:"https://vinfastauto.com/vn_vi/dat-coc-xe-dien-vf7"},
  {id:"vf8",name:"VF 8",price:898,seats:5,luggage:3,compact:false,paints:["white","black","crimson","ivy"],source:"https://vinfastauto.com/vn_vi/dat-coc-xe-vf8"},
  {id:"vf9",name:"VF 9",price:1348,seats:7,luggage:4,compact:false,paints:["white","grey","black","mint","crimson","ivy","silver"],source:"https://vinfastauto.com/vn_vi/dat-coc-xe-vf9"},
]
export const DECALS = [{id:"none",name:"Không dán",asset:null},{id:"mai",name:"Mai vàng",asset:"mai"},{id:"dao",name:"Đào hồng",asset:"dao"},{id:"decal",name:"Sọc cá tính",asset:"decal"}] as const
export const ACCESSORIES = [{id:"none",name:"Không thêm",asset:null},{id:"bow",name:"Nơ đón Tết",asset:"bow"},{id:"envelope",name:"Lì xì may mắn",asset:"envelope"},{id:"rack",name:"Chở đào về quê",asset:"rack"}] as const
export type DecalId = typeof DECALS[number]["id"]
export type AccessoryId = typeof ACCESSORIES[number]["id"]
export type Design = {model:ModelId;paint:PaintId;decal:DecalId;accessory:AccessoryId;name:string;painted:boolean;placed:boolean;wheel:"standard"|"sport"}
export const DEFAULT_DESIGN: Design = {model:"vf3",paint:"yellow",decal:"none",accessory:"none",name:"Nắng Xuân",painted:false,placed:false,wheel:"standard"}
export type Brief = {id:string;name:string;initial:string;place:string;people:number;budget:number;luggage:number;compact:boolean;families:readonly string[];decals:readonly DecalId[];note:string;trip:string;hint:string;bonus:{decal?:DecalId;accessory?:AccessoryId;label:string}}
export const BRIEFS:Brief[] = [
  {id:"ha",name:"Chị Hà",initial:"H",place:"Long Biên, Hà Nội",people:3,budget:530,luggage:2,compact:false,families:["light","bright"],decals:["none","mai"],trip:"Đi phố, chở quà về quê",note:"Nhà chị ba người, quà Tết hơi nhiều. Tầm 530 triệu, thích xe màu sáng, gọn gàng. Bé Na mê hoa mai lắm, em nhớ giúp chị nhé!",hint:"Đọc cả lời nhắn để tìm một món quà bất ngờ cho bé Na.",bonus:{decal:"mai",label:"Mai vàng cho bé Na"}},
  {id:"tuan",name:"Anh Tuấn",initial:"T",place:"Quận 3, TP.HCM",people:2,budget:315,luggage:1,compact:true,families:["bright"],decals:["mai","dao","decal"],trip:"Đi làm, đỗ xe trong ngõ nhỏ",note:"Hai vợ chồng anh mới cưới, tầm 315 triệu thôi. Chỗ gửi xe hơi chật nên cần xe nhỏ. Bọn anh thích màu nổi và phong cách thể thao, cuối tuần còn chụp ảnh!",hint:"Xe gọn và một chi tiết thể thao sẽ khiến khách vui hơn.",bonus:{decal:"decal",label:"Cá tính cho ảnh check-in"}},
  {id:"lan",name:"Cô Lan",initial:"L",place:"Hải Châu, Đà Nẵng",people:5,budget:710,luggage:3,compact:false,families:["quiet"],decals:["none","mai"],trip:"Cả nhà về quê, mang nhiều quà",note:"Nhà cô năm người, đồ đạc về quê nhiều lắm. Cô tính tầm 710 triệu, thích màu sang mà kín đáo. Năm nào nhà cô cũng chở một cành đào về biếu bà.",hint:"Màu trầm, xe rộng và cành đào biếu bà.",bonus:{accessory:"rack",label:"Cành đào biếu bà"}},
  {id:"minh",name:"Anh Minh",initial:"M",place:"Cầu Giấy, Hà Nội",people:5,budget:980,luggage:3,compact:false,families:["quiet","light"],decals:["none","dao"],trip:"Chuyến du xuân cùng bố mẹ",note:"Anh cần xe rộng cho năm người, khoảng 980 triệu. Màu thanh lịch thôi, thêm chút hoa đào cho bố mẹ vui, nhà anh thích Tết nhẹ nhàng.",hint:"Một nhành đào nhỏ là đủ cho chuyến đi đầu xuân.",bonus:{decal:"dao",label:"Sắc đào đầu năm"}},
  {id:"huong",name:"Chị Hương",initial:"H",place:"Thủ Đức, TP.HCM",people:7,budget:1450,luggage:4,compact:false,families:["quiet","light"],decals:["none","mai"],trip:"Đại gia đình bảy người sum vầy",note:"Nhà chị bảy người, cùng đi chúc Tết ông bà. Tầm 1,45 tỷ, chọn màu trang nhã. Chị muốn thêm phong bao lì xì cho bọn trẻ có không khí Tết.",hint:"Đủ chỗ cho cả nhà là điều quan trọng nhất.",bonus:{accessory:"envelope",label:"Lì xì cho cả nhà"}},
]
export type Evaluation = {needs:boolean;budget:boolean;taste:boolean;bonus:boolean;stars:number;score:number;loc:number;reply:string;reasons:string[]}
export function evaluateDesign(brief:Brief,design:Design):Evaluation {
  const car=MODELS.find(m=>m.id===design.model)!
  const reasons:string[]=[]
  if(car.seats<brief.people) reasons.push(`cần ít nhất ${brief.people} chỗ`)
  if(car.luggage<brief.luggage) reasons.push("cần thêm chỗ cho quà Tết")
  if(brief.compact&&!car.compact) reasons.push("cần xe nhỏ để đỗ trong ngõ")
  const needs=reasons.length===0,budget=car.price<=brief.budget*1.05
  const taste=car.paints.includes(design.paint)&&brief.families.includes(PAINTS[design.paint].family)&&brief.decals.includes(design.decal)
  const bonus=!!((brief.bonus.decal&&design.decal===brief.bonus.decal)||(brief.bonus.accessory&&design.accessory===brief.bonus.accessory))
  const stars=Number(needs)+Number(budget)+Number(taste)
  const reply=stars===3?`Đúng chiếc xe ${brief.name.toLowerCase()} đang tìm rồi! ${bonus?"Em còn nhớ cả lời nhắn riêng nữa, cảm ơn em nhé!":"Màu đẹp, vừa túi tiền, cả nhà đi Tết thật vui!"}`:stars===2?`Gần đúng ý rồi! ${!needs?reasons.join(", "):!budget?"Mẫu này hơi vượt ngân sách của nhà mình.":"Màu hoặc họa tiết chưa đúng gu lắm."} Mình thử chỉnh lại một chút nhé?`:`Mình xem lại thiệp nhé. ${!needs?reasons.join(", ")+". ":""}${!budget?"Giá vượt ngân sách. ":""}${!taste?"Màu và họa tiết chưa đúng sở thích.":""}`
  return {needs,budget,taste,bonus,stars,score:stars*300+(bonus?150:0),loc:Math.min(40,stars*10+(bonus?10:0)),reply,reasons}
}
export const carAsset=(design:Pick<Design,"model"|"paint">)=>`/vinclub/tet-2027/lan-banh/v2/${design.model}-${design.paint}.webp`
export const artAsset=(name:string)=>`/vinclub/tet-2027/lan-banh/v2/${name}.webp`
export function roofLabel(model:ModelId,paint:PaintId) {return (model==="vf3"&&["yellow","blue","pink"].includes(paint))||(model==="vf5"&&paint==="blue")?"Nóc trắng":model==="vf5"&&paint==="yellow"?"Nóc đen":"Một tông màu"}
export function validDesign(raw:unknown):Design|null {
  if(!raw||typeof raw!=="object")return null
  const d=raw as Design,model=MODELS.find(m=>m.id===d.model)
  if(!model||!model.paints.includes(d.paint)||!DECALS.some(x=>x.id===d.decal)||!ACCESSORIES.some(x=>x.id===d.accessory))return null
  return {...d,name:typeof d.name==="string"?d.name.slice(0,24):"Xe Tết của tôi",painted:!!d.painted,placed:!!d.placed,wheel:d.wheel==="sport"?"sport":"standard"}
}
