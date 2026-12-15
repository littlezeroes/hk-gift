"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import { Check, ChevronRight, Flower2, Heart, MapPin, Plus, Minus, Sparkles } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { SectionedCard as Card } from "@vsp/design-system/components/composite/card/card"
import { SurfaceAvatar as VspAvatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { PaymentInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vinpay/components/ui/item-list"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { Radio } from "@vinpay/components/ui/radio"
import { cn } from "@vinpay/lib/utils"
import styles from "./concept.module.css"
import { bookingDates, currency, type ConceptState, type View } from "./model"

export interface ScreenContext {
  view: View; state: ConceptState; go: (view: View) => void;
  update: (fn: (state: ConceptState) => ConceptState) => void;
  fields: Record<string,string>; field: (key: string,value: string) => void;
  error: string; selected: string; select: (id: string) => void;
}
export function S({title,action,onAction,children,className}:{title?:string;action?:string;onAction?:()=>void;children:ReactNode;className?:string}) {
  return <Section variant="page" title={title} action={action} onAction={onAction} paddingBottom={false} className={className} contentClassName="gap-[var(--vp-space-inline-lg)]">{children}</Section>
}
export function Kicker({children}:{children:ReactNode}) { return <p className={cn(styles.label,"text-[10px] leading-[16px] font-semibold text-foreground-secondary")}>{children}</p> }
export function Heading({children,large=false}:{children:ReactNode;large?:boolean}) {return <h1 className={cn(styles.display,large?"text-[48px]":"text-[38px]","text-foreground")}>{children}</h1>}
export function Panel({children,dark=false,className}:{children:ReactNode;dark?:boolean;className?:string}) {return <Card className={cn("block gap-0 rounded-28 border-0 p-[var(--vp-space-card-padding)] shadow-none",dark?styles.membership:"bg-secondary text-foreground",className)}>{children}</Card>}
export function Rows({items}:{items:{title:string;detail?:string;value?:string;icon?:ReactNode;to?:()=>void}[]}) {return <ItemList>{items.map((i,n)=><ItemListItem key={n} className="text-foreground [&_p]:whitespace-normal [&_p]:overflow-visible" label={i.title} sublabel={i.detail} metadata={i.value} prefix={i.icon} showChevron={!!i.to} onPress={i.to}/>)}</ItemList>}
export function Choice({title,description,checked,onSelect}:{title:string;description?:string;checked:boolean;onSelect:()=>void}) {return <div className="flex items-center gap-[var(--vp-space-inline-lg)] rounded-28 bg-secondary p-[var(--vp-space-card-padding)]"><div className="flex-1"><Button variant="secondary" className="p-0 min-h-[44px] justify-start whitespace-normal text-left [&>span:last-child]:block" onClick={onSelect}>{title}</Button>{description&&<p className="typo-body-s text-foreground-secondary">{description}</p>}</div><Radio aria-label={title} checked={checked} onChange={onSelect}/></div>}
export function Counter({label,value,max,onChange,disabled=false}:{label:string;value:number;max:number;onChange:(v:number)=>void;disabled?:boolean}) {return <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)]"><p className="typo-title-s">{label}</p><div className="flex items-center gap-[var(--vp-space-inline-lg)]"><Button variant="secondary" className="size-[44px] p-0" aria-label={`Giảm ${label}`} disabled={disabled||value<=1} onClick={()=>onChange(value-1)}><Minus size={16}/></Button><span className="typo-title-m min-w-[20px]">{value}</span><Button variant="secondary" className="size-[44px] p-0" aria-label={`Tăng ${label}`} disabled={disabled||value>=max} onClick={()=>onChange(value+1)}><Plus size={16}/></Button></div></div>}
export function Avatar({name,size="normal"}:{name:string;size?:"normal"|"small"}) {return <VspAvatar className={size==="small"?"size-[32px]":"size-[44px]"}><AvatarFallback className={cn("bg-secondary text-foreground font-semibold",size==="small"?"typo-body-xs":"typo-body-s")}>{name.slice(0,1)}</AvatarFallback></VspAvatar>}
export function People() {return <div className="flex items-center gap-[var(--vp-space-inline-md)]"><div className="flex -space-x-[var(--vp-space-inline-sm)]">{["Linh","Minh","Hà"].map(n=><Avatar key={n} name={n} size="small"/>)}</div><p className="typo-body-xs text-foreground-secondary">Nhà mình · 3 người</p></div>}
export function ProductCard({onOpen,compact=false}:{onOpen:()=>void;compact?:boolean}) {return <article className="overflow-hidden rounded-28 bg-secondary"><div className={cn("relative",compact?"h-[140px]":"h-[208px]")}><Image src="/vinclub/lacquer-stay.png" fill sizes="390px" alt="Nghỉ dưỡng bên biển qua ngôn ngữ sơn mài" className="object-cover"/><div className="absolute left-[12px] top-[12px]"><Badge>VINPEARL · TUYỂN CHỌN</Badge></div></div><div className="p-[var(--vp-space-card-padding)]"><div className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]"><div><h3 className="typo-title-m">Biển xanh. Nhà mình.</h3><p className="mt-[var(--vp-space-stack-xs)] flex items-center gap-[var(--vp-space-inline-xs)] typo-body-xs text-foreground-secondary"><MapPin size={12}/>Nha Trang · 2 ngày chậm lại</p></div><Heart size={18} className="shrink-0 text-foreground-secondary"/></div><div className="mt-[var(--vp-space-stack-lg)] flex items-end justify-between gap-[var(--vp-space-inline-md)]"><p className="typo-body-xs text-foreground-secondary">Từ <strong className="block typo-title-s text-foreground">{currency(1800000)} / đêm</strong></p><Button variant="secondary" size="32" className="min-h-[44px]" onClick={onOpen}>Khám phá<ChevronRight size={14}/></Button></div></div></article>}
export function TinyMark(){return <Flower2 size={24} strokeWidth={1.25} className={styles.gold}/>}
export function PlanCard({state,onOpen}:{state:ConceptState;onOpen:()=>void}) {return <Panel><div className="flex items-center justify-between"><Kicker>Kế hoạch đang cùng viết</Kicker><Sparkles size={16} className="text-foreground-secondary"/></div><h3 className="mt-[var(--vp-space-stack-md)] typo-title-m">{state.planName}</h3><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Nha Trang · {bookingDates(state)} · {state.guests} khách</p><div className="mt-[var(--vp-space-stack-lg)] flex items-center justify-between gap-[var(--vp-space-inline-md)]"><People/><Button variant="secondary" size="32" className="min-h-[44px]" onClick={onOpen}>Tiếp tục<ChevronRight size={14}/></Button></div></Panel>}
export function Note({children}:{children:ReactNode}) {return <InformMessage hierarchy="secondary" icon={<Check/>} body={children} className="rounded-14 p-[var(--vp-space-card-padding-compact)] gap-[var(--vp-space-inline-md)] [&_span]:typo-body-xs [&_span]:text-foreground-secondary [&_svg]:size-[14px] [&>span]:pt-[var(--vp-space-detail-gap)]"/>}
