"use client";
import {useEffect,useRef,useState} from "react";
import {ReminderCard} from "../../../(vinpay)/ui-templates/sumeria/vsp/wallet-reminders";
import {X} from "lucide-react";
import {Button} from "@vinclub/components/ui/button";
const ICON="/ui-templates/sumeria/home/gold-sharp/";
export type NextAction={view?:"earn"|"account"|"bills";flow?:string;target?:"activation"|"member"|"offers"};
const cards:{title:string;description:string;cta:string;icon:string;action:NextAction}[]=[
 {title:"Kích hoạt ví VinPay",description:"Bắt đầu thanh toán trong hệ sinh thái.",cta:"Kích hoạt",icon:"wallet",action:{target:"activation"}},
 {title:"Thanh toán hóa đơn",description:"Lưu hóa đơn điện, nước và internet.",cta:"Thêm ngay",icon:"svc-bill",action:{view:"bills"}},
];
export function NextRecommendations({onOpen}:{onOpen:(action:NextAction)=>void}){
 const [expanded,setExpanded]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(expanded)dialog.current?.showModal();else dialog.current?.close()},[expanded]);
 const [active,setActive]=useState(0);const [drag,setDrag]=useState(0);
 const pointer=useRef<{x:number;y:number}|null>(null);
 const next=(delta:number)=>setActive(value=>(value+delta+cards.length)%cards.length);
 return <section className="gold-next" aria-label="Bước tiếp theo"><div className="gold-next-stack" role="region" aria-label="Gợi ý dành cho bạn. Vuốt ngang để đổi gợi ý" tabIndex={0} style={{"--next-drag":`${drag}px`} as import("react").CSSProperties} onKeyDown={event=>{if(event.key==="ArrowRight"){event.preventDefault();next(1)}if(event.key==="ArrowLeft"){event.preventDefault();next(-1)}}} onPointerDown={event=>{if((event.target as HTMLElement).closest("button"))return;pointer.current={x:event.clientX,y:event.clientY};event.currentTarget.setPointerCapture(event.pointerId)}} onPointerMove={event=>{const start=pointer.current;if(!start)return;const dx=event.clientX-start.x,dy=event.clientY-start.y;if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>8)setDrag(Math.max(-100,Math.min(100,dx))*.7)}} onPointerUp={event=>{const start=pointer.current;pointer.current=null;setDrag(0);if(!start)return;const dx=event.clientX-start.x,dy=event.clientY-start.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))next(dx<0?1:-1)}} onPointerCancel={()=>{pointer.current=null;setDrag(0)}}>{cards.map((card,index)=>{const depth=(index-active+cards.length)%cards.length;return <article key={card.title} className="gold-next-card rounded-28" style={{backdropFilter:"blur(32px)",WebkitBackdropFilter:"blur(32px)"}} data-depth={depth} hidden={depth>2} inert={depth!==0} aria-hidden={depth!==0}><Button variant="secondary" className="gold-next-reminder-button" onClick={()=>setExpanded(true)}><ReminderCard reminder={{title:card.title,sub:card.description,cta:card.cta,art:card.icon,src:ICON+card.icon+".webp"}}/></Button></article>})}</div><span className="sr-only" role="status">Gợi ý {active+1} trên {cards.length}</span><dialog ref={dialog} className="gold-reminder-expanded" aria-label="Tất cả nhắc nhở" onCancel={()=>setExpanded(false)} onClick={e=>{if(e.target===e.currentTarget)setExpanded(false)}}><header><Button variant="secondary" onClick={()=>setExpanded(false)} aria-label="Đóng nhắc nhở"><X size={22}/></Button></header><div className="gold-expanded-list">{cards.map(card=><Button key={card.title} variant="secondary" className="gold-expanded-item rounded-28" onClick={()=>{setExpanded(false);onOpen(card.action)}}><ReminderCard reminder={{title:card.title,sub:card.description,cta:card.cta,art:card.icon,src:ICON+card.icon+".webp"}}/></Button>)}</div></dialog></section>;
}
