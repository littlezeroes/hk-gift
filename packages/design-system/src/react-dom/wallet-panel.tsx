"use client";
import {useEffect,useState, type ComponentType, type HTMLAttributes} from "react";
import {ArrowDown,ArrowUpRight,ArrowUpDown,Check,ChevronRight,Eye,EyeOff,SlidersHorizontal,Wallet,Coins,TrendingUp,X,QrCode,Ticket} from "../../components/base/icon/icon";
import {v15Runtime} from "./runtime";
import {GlassSurface} from "@vsp/design-system/components/composite/glass-surface/glass-surface";
export type ServiceIconStyle="current"|"outline"|"duotone";
type WalletPanelIcons = Record<"ArrowDown" | "ArrowUpRight" | "ArrowUpDown" | "Check" | "ChevronRight" | "Eye" | "EyeOff" | "SlidersHorizontal" | "Wallet" | "Coins" | "TrendingUp" | "X" | "QrCode" | "Ticket" , ComponentType<{size?:number; strokeWidth?:number}>>;
const defaultIcons: WalletPanelIcons = {ArrowDown,ArrowUpRight,ArrowUpDown,Check,ChevronRight,Eye,EyeOff,SlidersHorizontal,Wallet,Coins,TrendingUp,X,QrCode,Ticket};
import "./wallet-panel.css";

type Props={card:"balance"|"vpoint";onCard:(card:"balance"|"vpoint")=>void;balance:string;earn:string;shown:boolean;onToggle:()=>void;onEarn:()=>void;onFlow:(id:string)=>void;onPay:()=>void;onOffers:()=>void;icons:ServiceIconStyle;onIcons:(icons:ServiceIconStyle)=>void;onSettingsChange:(open:boolean)=>void; iconSet?:WalletPanelIcons; Surface?:ComponentType<HTMLAttributes<HTMLDivElement>>};
export function V15Wallet({card,onCard,balance,earn,shown,onToggle,onEarn,onFlow,onPay,onOffers,icons,onIcons,onSettingsChange,iconSet=defaultIcons,Surface=GlassSurface}:Props){
 const {ArrowDown,ArrowUpRight,ArrowUpDown,Check,ChevronRight,Eye,EyeOff,SlidersHorizontal,Wallet,Coins,TrendingUp,X,QrCode,Ticket}=iconSet;
 const [layout,setLayout]=useState<"tabs"|"list">("tabs");
 const [settings,setSettings]=useState(false);
 useEffect(()=>{onSettingsChange(settings);return()=>onSettingsChange(false)},[settings,onSettingsChange]);
 const items=[{id:"balance",label:"VinPay",value:balance,Icon:Wallet},{id:"vpoint",label:"VPoint",value:"12.450",Icon:Coins},{id:"earn",label:"Sinh lời",value:earn,Icon:TrendingUp}] as const;
 const actions=card==="vpoint"?[{label:"Thanh toán",Icon:QrCode,run:onPay},{label:"Đổi ưu đãi",Icon:Ticket,run:onOffers}]:[{label:"Nạp / Rút",Icon:ArrowUpDown,run:()=>onFlow("F01-S01")},{label:"Chuyển tiền",Icon:ArrowUpRight,run:()=>onFlow("F06-S01")},{label:"Nhận tiền",Icon:ArrowDown,run:()=>onFlow("F13-S01")}];
 return <section className="vh-v15-wallet" aria-label="Ví và tài khoản">
  <div className="v15-wallet-heading"><span>Ví của bạn</span><button className="v15-appearance" type="button" onClick={()=>setSettings(true)} aria-haspopup="dialog"><SlidersHorizontal size={v15Runtime.icon.sm}/>Giao diện</button></div>
  {layout==="tabs"?<>
   <Surface className="v15-wallet-tabs" role="tablist" aria-label="Chọn tài khoản">
    {items.map(({id,label,Icon})=>id==="earn"?<button type="button" key={id} onClick={onEarn}><Icon size={v15Runtime.icon.md}/>{label}<ChevronRight size={v15Runtime.icon.xs}/></button>:<button type="button" role="tab" aria-selected={card===id} key={id} onClick={()=>onCard(id)}><Icon size={v15Runtime.icon.md}/>{label}</button>)}
   </Surface>
   <Surface className="v15-wallet-card" role="tabpanel" aria-label={card==="balance"?"Tài khoản VinPay":"Tài khoản VPoint"}>
    <div className="v15-wallet-caption"><span>{card==="balance"?"Tài khoản chính":"VPoint khả dụng"}</span>{card==="balance"&&<button type="button" onClick={onToggle} aria-label={shown?"Ẩn số dư":"Hiện số dư"}>{shown?<Eye size={v15Runtime.icon.lg}/>:<EyeOff size={v15Runtime.icon.lg}/>}</button>}</div>
    <p className="v15-wallet-value">{card==="balance"?balance:"12.450"}{card==="vpoint"&&<small> VPoint</small>}</p>
    <p className="v15-wallet-note">{card==="balance"?"Ví VinPay":"Thanh toán tại điểm chấp nhận VPoint"}</p>
    <div className="v15-wallet-actions">{actions.map(({label,Icon,run})=><button type="button" key={label} onClick={run}><Icon size={v15Runtime.icon.xl}/><span>{label}</span></button>)}</div>
   </Surface>
  </>:<>
   <Surface className="v15-wallet-list" role="group" aria-label="Chọn tài khoản">{items.map(({id,label,value,Icon})=><button type="button" key={id} aria-pressed={id==="earn"?undefined:card===id} onClick={()=>id==="earn"?onEarn():onCard(id)}><Icon size={v15Runtime.icon.xl}/><span><small>{label}</small><strong>{value}</strong></span>{id===card?<Check size={v15Runtime.icon.lg}/>:<ChevronRight size={v15Runtime.icon.lg}/>}</button>)}</Surface>
   <Surface className="v15-wallet-list-actions"><div className="v15-wallet-actions">{actions.map(({label,Icon,run})=><button type="button" key={label} onClick={run}><Icon size={v15Runtime.icon.xl}/><span>{label}</span></button>)}</div></Surface>
  </>}
  {settings&&<div className="v15-appearance-overlay" onKeyDown={e=>{if(e.key==="Escape")setSettings(false)}}><button type="button" className="v15-appearance-scrim" aria-label="Đóng giao diện" onClick={()=>setSettings(false)}/><section className="v15-appearance-sheet" role="dialog" aria-modal="true" aria-label="Giao diện Tiện ích"><header><h2>Giao diện</h2><button type="button" autoFocus aria-label="Đóng giao diện" onClick={()=>setSettings(false)}><X size={v15Runtime.icon.xl}/></button></header>
   <fieldset><legend>Cách chọn tài khoản</legend><div>{[["tabs","Tab lớn"],["list","Danh sách"]].map(([id,label])=><button type="button" key={id} aria-pressed={layout===id} onClick={()=>setLayout(id as typeof layout)}>{label}{layout===id&&<Check size={v15Runtime.icon.sm}/>}</button>)}</div></fieldset>
   <fieldset><legend>Icon dịch vụ</legend><div>{[["outline","Nét mảnh"],["duotone","Hai tông"],["current","Vật thể 3D"]].map(([id,label])=><button type="button" key={id} aria-pressed={icons===id} onClick={()=>onIcons(id as ServiceIconStyle)}>{label}{icons===id&&<Check size={v15Runtime.icon.sm}/>}</button>)}</div></fieldset>
   <button className="v15-appearance-done" type="button" onClick={()=>setSettings(false)}>Xong</button>
  </section></div>}
 </section>;
}
