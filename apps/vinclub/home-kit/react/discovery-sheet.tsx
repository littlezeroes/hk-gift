"use client";
import {useEffect,useRef,type ReactNode} from "react";

import {homeV15Metrics} from "./metrics";
export const SHEET_MIN:number=homeV15Metrics.sheetMin;
/** Fixed Home content area. Banners scroll horizontally; the panel never drags or collapses. */
export function HomeDiscoverySheet({search,children,onHeightChange,onListScroll}:{search:ReactNode;children:ReactNode;onHeightChange?:(height:number)=>void;onListScroll?:(scroll:number)=>void}){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{const node=root.current;if(!node)return;const report=()=>{const phone=node.closest(".gold-phone");const nav=node.closest(".gold-red-shader")&&phone?parseFloat(getComputedStyle(phone).getPropertyValue("--home-nav-height"))||89:0;onHeightChange?.(node.getBoundingClientRect().height-nav)};const observer=new ResizeObserver(report);observer.observe(node);report();return()=>observer.disconnect()},[onHeightChange]);
 return <section ref={root} className="gold-discovery-sheet" aria-label="Tìm kiếm và khám phá" data-static style={{"--discovery-content-height":`${SHEET_MIN}px`,height:SHEET_MIN} as import("react").CSSProperties}><div aria-hidden="true" style={{height:"var(--home-sheet-spacer,var(--vsp-v15-home-sheet-spacer))",minHeight:"var(--home-sheet-spacer,var(--vsp-v15-home-sheet-spacer))",flexShrink:0}}/><div className="gold-sheet-search">{search}</div><div className="gold-sheet-list" onScroll={event=>onListScroll?.(event.currentTarget.scrollTop)}>{children}</div></section>;
}
