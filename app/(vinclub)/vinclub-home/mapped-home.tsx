"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Coins, TrendingUp, Wallet } from "lucide-react";
import { Button } from "@vinclub/components/ui/button";
import { Card } from "@vinclub/components/ui/card";
import { MemberArea } from "./december/member-area";
import { TierCard } from "./december/home-content-tabs";
import { BENEFITS_INITIAL_SUMMARY, readBenefitsSummary } from "./december/benefits";
import { ExperienceRail } from "./events";
import { VinPayHeaderBackdrop } from "./vinpay-header-backdrop";
import "./mapped-home.css";
const open=(view:string)=>window.dispatchEvent(new CustomEvent("vinclub:release-open",{detail:view}));
function UtilityCard(){
 const [points,setPoints]=useState(BENEFITS_INITIAL_SUMMARY.points);
 useEffect(()=>{const sync=()=>setPoints(readBenefitsSummary().points);sync();window.addEventListener("vinclub:benefits-updated",sync);window.addEventListener("vinclub:home-resume",sync);return()=>{window.removeEventListener("vinclub:benefits-updated",sync);window.removeEventListener("vinclub:home-resume",sync)}},[]);
 return <Card className="hm-utility rounded-28 border-0 shadow-none gap-0 p-0" aria-label="Tiện ích"><div className="hm-utility-header"><strong>Tiện ích</strong><Wallet size={20}/></div><div className="hm-utility-balances">{[{label:"Số dư VinPay",value:"28.650.000",unit:"₫",Icon:Wallet,go:()=>window.dispatchEvent(new Event("vinclub:open-wallet"))},{label:"Số dư Sinh lời",value:"—",unit:"₫",Icon:TrendingUp,go:()=>open("earn")},{label:"VPoint",value:points.toLocaleString("vi-VN"),unit:"VPoint",Icon:Coins,go:()=>open("points")}].map(({label,value,unit,Icon,go})=><Button key={label} variant="secondary" className="hm-balance" aria-label={label} onClick={go}><Icon size={19}/><span className="hm-balance-copy"><small>{label}</small><strong>{value}<span>{unit}</span></strong></span><ChevronRight size={14}/></Button>)}</div></Card>;
}
export function MappedHome({tier,layout,onMember}:{tier:string;layout:1|2;onMember:()=>void}){
 const rail=useRef<HTMLDivElement>(null);const [index,setIndex]=useState(0);
 const move=(value:number)=>{const node=rail.current;if(!node)return;const width=node.firstElementChild?.getBoundingClientRect().width||0;node.scrollTo({left:value*(width+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
 return <div className="vr-stack hm-home" data-enhanced="true" data-home-layout={layout}><VinPayHeaderBackdrop/><MemberArea layout={2} tier={tier} accountOnly onMember={onMember}/><section className="hm-intro" aria-label="Lời chào"><h1>Xin chào, Minh</h1></section><section className={`hm-deck hm-deck-${layout}`} aria-label={layout===1?"Thẻ thành viên và Tiện ích":"Thẻ thành viên"} aria-roledescription={layout===1?"carousel":undefined}>
 {layout===1?<><div ref={rail} className="hm-card-rail" tabIndex={0} onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowRight'?1:0)}}} onScroll={event=>{const node=event.currentTarget;const width=node.firstElementChild?.getBoundingClientRect().width||1;setIndex(Math.max(0,Math.min(1,Math.round(node.scrollLeft/(width+12)))))}}><div className="hm-card" role="group" aria-label="Thẻ Thành viên"><TierCard tier={tier} onMember={onMember}/></div><div className="hm-card" role="group" aria-label="Thẻ Tiện ích"><UtilityCard/></div></div><div className="hm-card-tabs" role="group" aria-label="Chọn thẻ"><Button variant="secondary" size="32" aria-label="Xem thẻ Thành viên" aria-pressed={index===0} onClick={()=>move(0)}><span/></Button><Button variant="secondary" size="32" aria-label="Xem thẻ Tiện ích" aria-pressed={index===1} onClick={()=>move(1)}><span/></Button></div></>:<div className="hm-wide-card"><TierCard tier={tier} onMember={onMember}/></div>}
 </section><section className="vl-tab-surface hm-surface" aria-label="Khám phá VinClub"><div className="ss-event-anchor hm-search-anchor" data-home-search-anchor/><ExperienceRail showSearchAnchor={false}/></section></div>;
}
