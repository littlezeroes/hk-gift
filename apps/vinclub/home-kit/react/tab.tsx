"use client";
import "./tokens.css";
import React,{useLayoutEffect,useRef,useState,type CSSProperties} from "react";
import s from "./navigation.module.css";
export interface TabItem {value:string;label:string;unread?:boolean}
/** Primary40 port of src/ui/molecules/Tab/tab.spec.json. */
export function Tab({tabs,activeTab,onTabChange,idPrefix,controls,label,layout="scroll"}:{tabs:TabItem[];activeTab:string;onTabChange:(value:string)=>void;idPrefix:string;controls:string;label:string;layout?:"fill"|"scroll"}){
 const row=useRef<HTMLDivElement>(null),[box,setBox]=useState({left:0,width:0});
 useLayoutEffect(()=>{const measure=()=>{const item=row.current?.querySelector<HTMLElement>('[aria-selected="true"]');if(item)setBox({left:item.offsetLeft,width:item.offsetWidth})};measure();const observer=new ResizeObserver(measure);if(row.current)observer.observe(row.current);document.fonts.ready.then(measure);return()=>observer.disconnect()},[activeTab,tabs]);
 return <div className={s.tabs} data-vsp-tab="primary-40" data-layout={layout} role="tablist" aria-label={label}><div ref={row} className={s.tabRow}>{tabs.map((tab,index)=><button type="button" key={tab.value} className={s.tab} role="tab" id={`${idPrefix}-${tab.value}`} aria-controls={controls} aria-selected={activeTab===tab.value} tabIndex={activeTab===tab.value?0:-1} onClick={()=>onTabChange(tab.value)} onKeyDown={e=>{let next:number;if(e.key==="ArrowRight")next=(index+1)%tabs.length;else if(e.key==="ArrowLeft")next=(index+tabs.length-1)%tabs.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=tabs.length-1;else return;e.preventDefault();onTabChange(tabs[next].value);document.getElementById(`${idPrefix}-${tabs[next].value}`)?.focus()}}>{tab.label}{tab.unread&&<span className={s.badge} aria-label="Có thông báo chưa đọc"/>}</button>)}<span className={s.indicator} aria-hidden="true" style={{"--vsp-tab-left":`${box.left}px`,"--vsp-tab-width":`${box.width}px`} as CSSProperties}/></div></div>
}
