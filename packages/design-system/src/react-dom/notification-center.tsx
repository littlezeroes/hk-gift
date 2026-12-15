"use client";
import "./tokens.css";
import "../../../tokens/playbook.css";
import React,{useEffect,useId,useRef,useState} from "react";
import {FixedBottom} from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom";
import {Header} from "@vsp/design-system/components/composite/header/header";
import {WalletIconButton} from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import {Tab} from "@vsp/design-system/components/composite/tab/tab";
import s from "./notification-center.module.css";
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state";
export type NotificationCategory="important"|"transactions"|"offers";
export interface NotificationEntry {id:string;category:NotificationCategory;date:string;title:string;description:string;time:string;image?:string;hero?:string;heading?:string;bullets?:string[];primaryLabel?:string}
export interface NotificationCenterProps {items:NotificationEntry[];readIds:string[];onRead:(id:string)=>void;onClose:()=>void;onAction?:(item:NotificationEntry)=>void;assetBase:string;defaultImage:string;notificationIcon:string;previewChrome?:boolean;
 /** "gsm": GreenSM tokens on the screen (data-brand) and the GSM call to action (brand-filled). */
 brand?:"gsm";
 /** Load result. Empty and error use the DLS FeedbackState; error offers Thử lại. */
 status?:"ready"|"empty"|"error";onRetry?:()=>void;emptyImage?:string;errorImage?:string}
const categories=[{value:"important",label:"Quan trọng"},{value:"transactions",label:"Giao dịch"},{value:"offers",label:"Ưu đãi"}] as const;
/** A missing URL and a failed image request both resolve to the same DLS fallback. */
export function NotificationImage({src,fallback,className}:{src?:string;fallback:string;className?:string}){
 const [failed,setFailed]=useState(false),[fallbackFailed,setFallbackFailed]=useState(false);
 useEffect(()=>{setFailed(false);setFallbackFailed(false)},[src,fallback]);
 if(fallbackFailed)return <span className={`${className||""} ${s.imagePlaceholder}`} aria-hidden="true"/>;
 return <img className={className} src={failed||!src?fallback:src} onError={()=>{if(failed||!src||src===fallback)setFallbackFailed(true);else setFailed(true)}} alt=""/>;
}
export function NotificationCenter({items,readIds,onRead,onClose,onAction,assetBase,defaultImage,notificationIcon,previewChrome=false,brand,status="ready",onRetry,emptyImage,errorImage}:NotificationCenterProps){
 const [category,setCategory]=useState<NotificationCategory>("important"),[selected,setSelected]=useState<NotificationEntry|null>(null);
 const root=useRef<HTMLDivElement>(null),scroll=useRef<HTMLDivElement>(null),positions=useRef<Partial<Record<NotificationCategory,number>>>({}),lastItem=useRef<HTMLButtonElement|null>(null),wasDetail=useRef(false);
 const id=useId(),tabPrefix=`${id}-tab`,panelId=`${id}-list`;
 useEffect(()=>{const previous=document.activeElement as HTMLElement|null;root.current?.focus();const bodyOverflow=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=bodyOverflow;previous?.focus({preventScroll:true})}},[]);
 useEffect(()=>{scroll.current?.scrollTo(0,selected?0:positions.current[category]||0);if(selected){root.current?.querySelector<HTMLButtonElement>(`button[aria-label="Quay lại danh sách thông báo"]`)?.focus();wasDetail.current=true}else if(wasDetail.current){root.current?.querySelector<HTMLButtonElement>(`button[data-notification-id="${lastItem.current?.dataset.notificationId}"]`)?.focus({preventScroll:true});wasDetail.current=false}},[selected,category]);
 const visible=status==="ready"?items.filter(item=>item.category===category):[],dates=[...new Set(visible.map(item=>item.date))];
 const back=()=>selected?setSelected(null):onClose();
 return <div ref={root} className={s.root} data-brand={brand} data-preview-chrome={previewChrome} role="dialog" aria-modal="true" aria-label="Thông báo" tabIndex={-1} onKeyDown={e=>{if(e.key==="Escape"){e.stopPropagation();back()}if(e.key==="Tab"){const nodes=root.current?.querySelectorAll<HTMLElement>('button:not(:disabled):not([tabindex="-1"]),[href],[tabindex="0"]');if(!nodes?.length)return;const first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&(document.activeElement===first||document.activeElement===root.current)){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}}>
 <div className={selected?s.detailHeader:undefined}>{/* Huy 15/12 "thông báo ko đồng bộ arrow / button": header chuẩn DS (title giữa, back = WalletIconButton như mọi màn), không dùng nhánh onBack cũ */}<Header hostTypography title={selected?undefined:"Thông báo"} background={!selected} showStatusBar={previewChrome} leading={<WalletIconButton icon="back" label={selected?"Quay lại danh sách thông báo":"Quay lại Home"} onClick={back}/>} trailing={<span className="size-[44px] block"/>}/>{!selected&&<Tab tabs={categories.map(tab=>({...tab,unread:status==="ready"&&tab.value==="important"&&items.some(i=>i.category===tab.value&&!readIds.includes(i.id))}))} activeTab={category} onTabChange={value=>{positions.current[category]=scroll.current?.scrollTop||0;setCategory(value as NotificationCategory)}} idPrefix={tabPrefix} controls={panelId} label="Loại thông báo" presentation="notification" layout="fill"/>}</div>
 <div ref={scroll} className={s.scroll} id={panelId} role={selected?undefined:"tabpanel"} aria-labelledby={selected?undefined:`${tabPrefix}-${category}`}>
 {selected?<><NotificationImage className={s.hero} src={selected.hero||selected.image} fallback={defaultImage}/><article className={s.article}><h2>{selected.title}</h2><p>{selected.description}</p>{selected.heading&&<h3>{selected.heading}</h3>}{selected.bullets&&<ul>{selected.bullets.map(text=><li key={text}>{text}</li>)}</ul>}</article></>:dates.map(date=><section key={date} aria-label={date}><h2 className={s.date}>{date}</h2>{visible.filter(item=>item.date===date).map(item=><button key={item.id} type="button" data-notification-id={item.id} className={s.row} onClick={e=>{lastItem.current=e.currentTarget;positions.current[category]=scroll.current?.scrollTop||0;onRead(item.id);setSelected(item)}} aria-label={`${item.title}, ${item.time}${readIds.includes(item.id)?", đã đọc":", chưa đọc"}`}>
 {item.category==="offers"?<NotificationImage className={s.thumbnail} src={item.image} fallback={defaultImage}/>:<NotificationImage className={s.info} src={notificationIcon} fallback={defaultImage}/>}<span className={s.copy}><span className={s.titleLine}><strong>{item.title}</strong><time>{item.time}</time></span><span className={s.descriptionLine}><span>{item.description}</span><span className={s.dotSlot}>{!readIds.includes(item.id)&&<i className={s.dot}/>}</span></span></span></button>)}</section>)}
 {!selected&&status!=="error"&&visible.length===0&&<FeedbackState className={s.feedback} icon={<NotificationImage className={s.feedbackImage} src={emptyImage} fallback={defaultImage}/>} title="Chưa có thông báo" description="Thông báo mới sẽ xuất hiện tại đây."/>}
 {!selected&&status==="error"&&<FeedbackState className={s.feedback} role="alert" icon={<NotificationImage className={s.feedbackImage} src={errorImage} fallback={defaultImage}/>} title="Chưa tải được thông báo" description="Vui lòng kiểm tra kết nối và thử lại." actionLabel="Thử lại" actionProps={{onClick:onRetry}}/>}
 </div>
 {selected&&<FixedBottom primary={{children:selected.primaryLabel||"Đã hiểu",onClick:()=>onAction?onAction(selected):setSelected(null)}} secondary={{children:"Để sau",onClick:()=>setSelected(null)}} surface={brand==="gsm"?"brand":"club"}/>}
 <div className={s.homeIndicator} aria-hidden="true"><span/></div>
 </div>
}
