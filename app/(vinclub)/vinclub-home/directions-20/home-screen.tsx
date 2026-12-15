"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Search, Diamond, Gift, Coins, MapPin, Clock3, Bookmark, Check, SlidersHorizontal, Utensils, Car, Ticket, Waves, X, Eye, EyeOff, TrendingUp, Signal, Wifi, BatteryFull } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { Input } from "@vinclub/components/ui/input";
import { ProfileSolidIcon, NotificationSolidIcon, WalletSolidIcon, HomeSolidIcon, DashboardSquareIcon, ShoppingBagIcon, VoucherIcon, QrCodeIcon } from "../december/source-icons";
import { directions, type Direction } from "./options";
import "./styles.css";
import "./refinement.css";
import { HomeScene, AssistantSearch, ClubCard } from "./scenes";
import { ShaderSurface } from "./shader-surface";
import { animateGlobalSearch } from "./global-search-motion";
const art = {
 music: "/vinclub-assets/events-v1/premium-sunset-v5.webp",
 resort: "/vinclub-assets/events-v1/premium-escape-v5.webp",
 food: "/vinclub-assets/events-v1/premium-taste-v5.webp",
 drive: "/vinclub-assets/events-v1/premium-drive-v5.webp",
 active: "/vinclub-assets/events-v1/premium-active-v5.webp",
 sunset: "/vinclub-assets/events-v1/premium-sunset-v5.webp",
};
type StoryKey = keyof typeof art;
const stories: Record<StoryKey,{title:string;category:string;meta:string;brand:string}> = {
 music:{title:"Đêm nhạc giữa đảo ngọc",category:"Âm nhạc",meta:"22.11 · Phú Quốc",brand:"Vinpearl"},
 resort:{title:"Một khoảng trời cho riêng bạn",category:"Nghỉ dưỡng",meta:"Phú Quốc · Khám phá kỳ nghỉ",brand:"Vinpearl"},
 food:{title:"Hẹn nhau một bữa thật ngon",category:"Ẩm thực",meta:"Hà Nội · Xem thực đơn",brand:"Vincom"},
 drive:{title:"Một hành trình, nhiều cảm hứng",category:"Di chuyển",meta:"Khám phá cùng VinFast",brand:"VinFast"},
 active:{title:"Cuối tuần, ra ngoài vận động",category:"Sống khỏe",meta:"14.11 · Hà Nội",brand:"Vinhomes"},
 sunset:{title:"Chậm lại giữa hoàng hôn",category:"Trải nghiệm",meta:"Phú Quốc · Xem chi tiết",brand:"Vinpearl"},
};
const benefits = [
 {title:"Một kỳ nghỉ thật xứng đáng",sub:"Vinpearl · Xem ưu đãi theo hạng",brand:"vinpearl",key:"resort" as StoryKey},
 {title:"Khám phá niềm vui mua sắm",sub:"Vincom · Xem thương hiệu tham gia",brand:"vincom",key:"food" as StoryKey},
 {title:"Chăm sóc sức khỏe của bạn",sub:"Vinmec · Xem quyền lợi thành viên",brand:"vinmec",key:"active" as StoryKey},
];
const benefitPath=(brand:string)=>`/vinclub-rank/dls/brand-${brand}.png`;
function Action({children,onClick,className="",label}:{children:ReactNode;onClick:()=>void;className?:string;label?:string}) {return <Button variant="secondary" className={`d20-action ${className}`} aria-label={label} onClick={onClick}>{children}</Button>}
export function HomeScreen({direction:d,onNavigate,nativeChrome=false}:{direction:Direction;onNavigate?:(target:string)=>boolean;nativeChrome?:boolean}) {
 const [brightArtwork,setBrightArtwork]=useState(false);useEffect(()=>{setBrightArtwork(/^V(0[1-9]|1[0-3])$/.test(new URLSearchParams(window.location.search).get("visual")||"V11"))},[]);
 const [panel,setPanel]=useState<string|null>(null); const [query,setQuery]=useState(""); const [filter,setFilter]=useState("Tất cả");const [hidden,setHidden]=useState(false);const [saved,setSaved]=useState<string[]>([]);const [location,setLocation]=useState("Hà Nội");const scroll=useRef<HTMLDivElement>(null);const dialog=useRef<HTMLDialogElement>(null);const trigger=useRef<HTMLElement|null>(null);const searchClosing=useRef(false);
 useEffect(()=>{try{const value=JSON.parse(localStorage.getItem("vinclub-directions20-experiences")||"[]");if(Array.isArray(value))setSaved(value.filter((v):v is string=>typeof v==="string"))}catch{}},[]);
 const saveExperience=(name:string)=>setSaved(current=>{const next=current.includes(name)?current.filter(v=>v!==name):[...current,name];try{localStorage.setItem("vinclub-directions20-experiences",JSON.stringify(next))}catch{}return next});
 useEffect(()=>{if(!panel)return;trigger.current=document.activeElement as HTMLElement;const modal=dialog.current;const place=()=>{const box=modal?.closest(".d20-phone")?.getBoundingClientRect();if(modal&&box)Object.assign(modal.style,{position:"fixed",inset:"auto",left:`${box.left}px`,top:`${box.top+54}px`,width:`${box.width}px`,height:`${box.height-54}px`,maxWidth:`${box.width}px`,maxHeight:`${box.height-54}px`,margin:"0"})};place();modal?.showModal();if(panel==="VinClub AI"&&modal)void animateGlobalSearch(modal,trigger.current);window.addEventListener("resize",place);window.addEventListener("scroll",place,true);return()=>{window.removeEventListener("resize",place);window.removeEventListener("scroll",place,true);modal?.close();trigger.current?.focus()}},[panel]);
 const open=(value:string)=>{if(onNavigate?.(value))return;setPanel(value)};
 const compact=<div className="d20-asset-line"><Action onClick={()=>open("Ví VinPay")}><WalletSolidIcon/><span>VinPay <b>{hidden?"••••••":"28.650.000 đ"}</b></span></Action><Action onClick={()=>open("VPoint")}><span><b>{hidden?"••••":"12.450"}</b> VPoint</span><ChevronRight size={14}/></Action></div>;
 const search=(prompt="Tìm ưu đãi, dịch vụ, trải nghiệm",big=false)=><Action className={`d20-search rounded-14 ${big?"is-big":""}`} onClick={()=>{setQuery("");open("Tìm kiếm")}}><Search size={20}/><span>{prompt}</span><span className="d20-search-end"><SlidersHorizontal size={16}/></span></Action>;
 const title=(a:string,b?:string)=><div className="d20-section-title"><h2>{a}</h2>{b&&<Action onClick={()=>open(a)}>{b}<ChevronRight size={14}/></Action>}</div>;
 const member=(kind="strip")=><ClubCard open={open} kind={kind==="card"?"landscape":"compact"}/>;
 const story=(key:StoryKey,kind="hero",tag?:string)=><Action className={`d20-story d20-story-${kind} rounded-28`} onClick={()=>open(stories[key].title)}><img src={art[key]} alt=""/><span className="d20-story-copy"><small>{tag||stories[key].category}</small><strong>{stories[key].title}</strong><span>{stories[key].meta}<ArrowUpRight size={17}/></span></span></Action>;
 const rows=()=><div className="d20-benefits">{benefits.map(b=><Action key={b.brand} className="d20-benefit" onClick={()=>open(b.title)}><span className="d20-brand rounded-14"><img src={benefitPath(b.brand)} alt=""/></span><span><strong>{b.title}</strong><small>{b.sub}</small></span><ChevronRight size={18}/></Action>)}</div>;
 const categories=(visual=false)=><div className={`d20-categories ${visual?"d20-categories-visual":""}`}>{[["Ẩm thực",Utensils,"food"],["Nghỉ dưỡng",Waves,"resort"],["Vui chơi",Ticket,"music"],["Di chuyển",Car,"drive"]].map(([name,Icon,key])=>{const I=Icon as typeof Utensils;return <Action className="rounded-14" key={String(name)} onClick={()=>open(String(name))}>{visual?<img src={art[key as StoryKey]} alt=""/>:<span className="d20-category-icon rounded-14"><I size={23}/></span>}<span>{String(name)}</span></Action>})}</div>;
 const pair=(a:StoryKey="resort",b:StoryKey="food")=><div className="d20-pair">{story(a,"small")}{story(b,"small")}</div>;
 const rail=()=><div className="d20-rail">{story("music","rail")}{story("resort","rail")}{story("food","rail")}</div>;
 const offer=(brand="Vinpearl",benefit="Ưu đãi nghỉ dưỡng",note="Xem mức ưu đãi áp dụng cho hạng của bạn")=><Action className="d20-offer rounded-28" onClick={()=>open(benefit)}><span className="d20-offer-mark"><Ticket size={27}/></span><span><small>{brand}</small><strong>{benefit}</strong><span>{note}</span></span><ChevronRight size={18}/></Action>;
 const pointInfo=<Action className="d20-point-note rounded-14" onClick={()=>open("Cách nhận VPoint")}><Coins size={22}/><span><strong>Hiểu thêm về VPoint</strong><small>Nhận điểm chuyển tặng sau khi xác thực.<br/>Tích điểm khi chi tiêu từ hạng Vàng.</small></span><ChevronRight size={16}/></Action>;
 const intro=(eyebrow:string,heading:string,desc?:string)=><div className="d20-intro"><small>{eyebrow}</small><h1>{heading}</h1>{desc&&<p>{desc}</p>}</div>;
 const ask=(value="")=>{setQuery(value);open("VinClub AI")};
 const content=<HomeScene d={d} open={open} ask={ask} savedCount={saved.length} nativeSearch={nativeChrome} brightArtwork={brightArtwork}/>;
 const results=Object.entries(stories).filter(([k,s])=>!query||`${s.title} ${s.category} ${s.brand} ${s.meta}`.toLocaleLowerCase("vi").includes(query.toLocaleLowerCase("vi"))||(/cuối tuần|nghỉ/i.test(query)&&k==="resort"));
 const isStory=Object.values(stories).some(s=>s.title===panel);const current=Object.entries(stories).find(([,s])=>s.title===panel);
 const close=()=>{if(searchClosing.current)return;const modal=dialog.current;if(panel!=="VinClub AI"||!modal){setPanel(null);return}searchClosing.current=true;void animateGlobalSearch(modal,trigger.current,true).finally(()=>{searchClosing.current=false;setPanel(null)})};
 return <div className={`d20-phone d20-theme-${d.theme}`} data-option={d.id} lang="vi"><div className="s20-premium-background" aria-hidden="true"><ShaderSurface tone="champagne" variant={2}/></div><header className="d20-fixed-header">{d.theme!=="night"&&!["17","19"].includes(d.id)&&<ShaderSurface tone="ruby"/>}<div className="d20-status"><span>9:41</span><span><Signal size={15}/><Wifi size={15}/><BatteryFull size={21}/></span></div><div className="d20-topbar"><Action className="d20-circle" label="Hồ sơ cá nhân" onClick={()=>open("Hồ sơ cá nhân")}><ProfileSolidIcon/></Action>{d.id!=="17"&&(<div className="d20-header-assets"><WalletSolidIcon/><span><Action label="Số dư VinPay" onClick={()=>open("Ví VinPay")}><strong>{hidden?"••••••":"28.650.000 đ"}</strong></Action><Action label="Số dư VPoint" onClick={()=>open("VPoint")}><small>{hidden?"••••":"12.450 VPoint"}</small></Action></span></div>)}<Action className="d20-circle d20-notification" label="Thông báo" onClick={()=>open("Thông báo")}><NotificationSolidIcon/><i>2</i></Action></div></header><div className="d20-scroll" ref={scroll}><section className={`d20-content d20-layout-${d.id}`} aria-label="Nội dung trang chủ">{content}{!["17","19"].includes(d.id)&&<p className="d20-endnote">VINCLUB · THÊM GIÁ TRỊ, THÊM TRẢI NGHIỆM</p>}</section></div>{!nativeChrome&&<footer className="d20-bottom"><nav aria-label="Điều hướng chính"><div className="d20-bottom-tabs rounded-28">{[["Trang chủ",HomeSolidIcon],["Tiện ích",DashboardSquareIcon],["Mua sắm",ShoppingBagIcon],["VinCare",VoucherIcon]].map(([name,Icon])=>{const I=Icon as typeof HomeSolidIcon;return <Action className={name==="Trang chủ"?"is-current":""} key={String(name)} onClick={()=>name==="Trang chủ"?scroll.current?.scrollTo({top:0,behavior:"smooth"}):open(String(name))}><I/><small>{String(name)}</small></Action>})}</div><Action className="d20-qr" label="Quét QR" onClick={()=>open("Quét QR")}><QrCodeIcon/></Action></nav><div className="d20-home-indicator"/></footer>}
 {panel&&<dialog ref={dialog} className="d20-dialog rounded-28" data-global-search={panel==="VinClub AI"||undefined} aria-label={panel} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}><div className="d20-dialog-header"><Action label="Quay lại trang chủ" onClick={close}><ChevronLeft size={22}/></Action><h2>{panel}</h2><Action label="Đóng" onClick={close}><X size={20}/></Action></div><div className="d20-dialog-body">
 {panel==="VinClub AI"?<AssistantSearch initialQuery={query} open={open}/>:panel==="Tìm kiếm"?<><div className="d20-input-wrap"><Search size={20}/><Input autoFocus aria-label="Tìm trong VinClub" className="rounded-14" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ưu đãi, dịch vụ, trải nghiệm"/></div><p className="d20-prototype-note">Tìm trong nội dung minh họa của 20 phương án.</p>{/quyền lợi|VPoint/i.test(query)?<>{member()}{pointInfo}{rows()}</>:<>{results.length?results.map(([key])=><div className="d20-result" key={key}>{story(key as StoryKey,"wide")}</div>):<div className="d20-empty"><Search size={32}/><h3>Chưa tìm thấy nội dung</h3><p>Thử “Vinpearl”, “ẩm thực” hoặc “Phú Quốc”.</p><Action onClick={()=>setQuery("")}>Xem tất cả gợi ý</Action></div>}</>}</>:
 panel==="Thành viên"||panel==="Hồ sơ cá nhân"?<>{member("card")}<h3>Nguyễn Văn Minh</h3><p>Hạng hiện tại: Thành viên</p>{rows()}{pointInfo}</>:
 panel==="Ví VinPay"||panel==="VPoint"?<><div className="d20-wallet-detail"><small>{panel==="VPoint"?"VPoint hiện có":"Số dư VinPay"}</small><h3>{hidden?"••••••":panel==="VPoint"?"12.450 VPoint":"28.650.000 đ"}</h3><Action label={hidden?"Hiện số dư":"Ẩn số dư"} onClick={()=>setHidden(!hidden)}>{hidden?<Eye size={21}/>:<EyeOff size={21}/>}</Action></div>{pointInfo}<p>Số dư minh họa từ home gốc. Chưa thực hiện giao dịch.</p></>:
 panel==="Sinh lời"?<><TrendingUp size={36}/><h3>Khám phá Sinh lời</h3><p>Tìm hiểu sản phẩm và điều kiện áp dụng trước khi sử dụng.</p><p className="d20-prototype-note">Bản xem trước giao diện. Chưa kết nối sản phẩm sinh lời.</p></>:panel==="Cách nhận VPoint"?<><Coins size={44}/><h3>Điểm để thêm trải nghiệm</h3><p>Thành viên nhận VPoint qua chuyển tặng sau khi hoàn tất xác thực. Từ hạng Vàng, bạn có thể tích VPoint khi chi tiêu theo điều kiện chương trình.</p><p>Xem số điểm và điều kiện cần đổi trong chi tiết từng quà.</p></>:
 panel==="Chọn địa điểm"?<>{["Hà Nội","TP. Hồ Chí Minh"].map(city=><Action className="d20-city rounded-14" key={city} onClick={()=>{setLocation(city);close()}}><MapPin size={21}/>{city}{location===city&&<Check size={18}/>}</Action>)}</>:
 panel==="Quà đã lưu"?<>{saved.length?saved.map(name=><Action className="d20-city rounded-14" key={name} onClick={()=>open(name)}><Bookmark size={20}/>{name}<ChevronRight size={16}/></Action>):<div className="d20-empty"><Bookmark size={40}/><h3>Chưa có mục đã lưu</h3><p>Mở một trải nghiệm và chọn Lưu để tìm lại tại đây.</p></div>}</>:
 panel==="Thông báo"?<><h3>2 thông báo minh họa</h3><p>Quyền lợi thành viên và nội dung trải nghiệm mới được cập nhật tại VinClub.</p>{rows()}</>:
 panel==="Quét QR"?<div className="d20-empty"><QrCodeIcon/><h3>Quét QR</h3><p>Chức năng máy ảnh chưa kết nối trong bản thử bố cục.</p></div>:
 isStory&&current?<><img className="d20-detail-image rounded-28" src={art[current[0] as StoryKey]} alt=""/><small>{current[1].brand} · {current[1].meta}</small><h3>{current[1].title}</h3><p>Khám phá nội dung và điều kiện tham gia trong ứng dụng VinClub. Ngày, hình ảnh và thông tin ở đây dùng để thử thiết kế.</p><Button variant="primary" onClick={()=>saveExperience(panel)} leftIcon={saved.includes(panel)?<Check size={18}/>:<Bookmark size={18}/>}>{saved.includes(panel)?"Đã lưu trải nghiệm":"Lưu trải nghiệm"}</Button><Action onClick={()=>open("Quà đã lưu")}>Xem mục đã lưu<ChevronRight size={17}/></Action></>:
 <><p>Khám phá {panel.toLocaleLowerCase("vi")} cùng VinClub.</p>{rows()}{pair()}<p className="d20-prototype-note">Nội dung minh họa để đánh giá bố cục. Điều kiện quyền lợi và giao dịch cần xem trong luồng chính thức.</p></>}
 </div></dialog>}
 </div>;
}
