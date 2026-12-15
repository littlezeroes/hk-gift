"use client";
import { useEffect, useState } from "react";
import { Button } from "@vinclub/components/ui/button";
import { Card } from "@vinclub/components/ui/card";
import { DetailsIcon } from "./source-icons";
import "./flash-sale.css";
// Preview inventory counts are fixtures, not live stock.
// Catalogue fixtures. The preview campaign ends at local midnight; production supplies its deadline.
const offers=[{id:"cw",brand:"WinMart",title:"Voucher mua sắm 50.000 ₫",points:5000,remaining:12,total:50,image:"/vinclub-vouchers/illustrations-v10/winmart.webp?v=2"},{id:"cww",brand:"VinWonders",title:"Giảm 25% vé vào cổng",points:3000,remaining:8,total:40,image:"/vinclub-vouchers/illustrations-v10/vinwonders.webp?v=2"},{id:"cb",brand:"VinBus",title:"Giảm 30% vé tháng",points:800,remaining:24,total:80,image:"/vinclub-vouchers/illustrations-v10/vinbus.webp?v=2"}];
const open=(catalog?:string)=>window.dispatchEvent(new CustomEvent("vinclub:release-open",{detail:catalog?{view:"explore",catalog}:"explore"}));
function Countdown(){
 const [remaining,setRemaining]=useState<number|null>(null);
 useEffect(()=>{const end=new Date();end.setHours(24,0,0,0);const update=()=>setRemaining(Math.max(0,Math.floor((end.getTime()-Date.now())/1000)));update();const timer=window.setInterval(update,1000);return()=>window.clearInterval(timer)},[]);
 const parts=remaining===null?["--","--","--"]:[Math.floor(remaining/3600),Math.floor(remaining/60)%60,remaining%60].map(n=>String(n).padStart(2,"0"));
 return <div className="vl-flash-countdown" role="timer" aria-label={`Kết thúc sau ${parts[0]} giờ ${parts[1]} phút ${parts[2]} giây`}><span>Kết thúc sau</span><span className="vl-flash-clock">{parts.map((part,i)=><span key={i}>{i>0&&<i aria-hidden="true">:</i>}<b>{part}</b></span>)}</span></div>
}
export function FlashSaleSection(){return <section className="vl-flash-sale" aria-label="Flash sale"><div className="vl-flash-banner"><div><small>Flash sale</small><h2>Đại tiệc ưu đãi<DetailsIcon width={20} height={20}/></h2></div><Countdown/></div><div className="vl-flash-rail">{offers.map(item=><Card key={item.id} className="vl-flash-card rounded-28 border-0 shadow-none gap-0 p-0"><Button variant="secondary" className="vl-flash-art" onClick={()=>open(item.id)} aria-label={`Xem ưu đãi ${item.brand}`}><img src={item.image} alt=""/><span className="vl-flash-store">{item.brand}</span></Button><div className="vl-flash-ticket-line"/><div className="vl-flash-copy"><h3>{item.title}</h3><strong className="vl-flash-free">Miễn phí</strong><span className="vl-flash-stock">Còn <b>{item.remaining}</b> voucher</span><progress className="vl-flash-stock-progress" value={item.remaining} max={item.total} aria-label={`Còn ${item.remaining} trên ${item.total} voucher`}/></div></Card>)}</div></section>}

export function VoucherImageCard({brand,title,value,unit,image,onRedeem}:{brand:string;title:string;value:string;unit?:string;image:string;onRedeem:()=>void}){
 return <Card className="vl-flash-card vl-redemption-card rounded-28 border-0 shadow-none gap-0 p-0"><Button variant="secondary" className="vl-flash-art" onClick={onRedeem} aria-label={`Xem ưu đãi ${brand}`}><img src={image} alt=""/><span className="vl-flash-store">{brand}</span></Button><div className="vl-flash-ticket-line"/><div className="vl-flash-copy"><h3>{title}</h3><strong>{value}{unit&&<> <small>{unit}</small></>}</strong><Button variant="secondary" size="32" onClick={onRedeem}>Đổi ngay</Button></div></Card>
}
