"use client";
import "./tokens.css";
import React from "react";
import s from "./navigation.module.css";
/** React DOM port of VSP Header, src/ui/organisms/Header/header.spec.json.
 * Default: 56 row, left titleM 18/24, back at x6, screen inset22.
 * Chevron path is the DLS ArrowLeft01VAppIcon, not a replacement icon. */
export function Header({title,onBack,backLabel="Quay lại",background=true,icon="back",statusChrome,backIcon,children}:{title?:string;onBack:()=>void;backLabel?:string;background?:boolean;icon?:"back"|"close";statusChrome?:React.ReactNode;backIcon?:React.ReactNode;children?:React.ReactNode}){
 return <header className={s.header} data-vsp-header="default" data-background={background}>{statusChrome}<div className={s.row}><button type="button" className={s.back} onClick={onBack} aria-label={backLabel}>{backIcon??<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{icon==="back"?<path d="M17 4L9 12L17 20" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="16"/>:<path d="M20 5L7 18M7 5L20 18" strokeLinecap="round" strokeLinejoin="round"/>}</svg>}</button>{title&&<h1>{title}</h1>}</div>{children}</header>
}
/** Preview-only chrome; live device owns its native status bar. */
export function HeaderStatusChrome({assetBase}:{assetBase:string}){const img=(file:string)=>`${assetBase}/${file}`;return <div className={s.status} aria-hidden="true"><img className={s.time} src={img("d0fc0.svg")} alt=""/><span className={s.signals}><img src={img("a5617.svg")} alt=""/><img src={img("36ac4.svg")} alt=""/><span className={s.battery}><img src={img("87533.svg")} alt=""/><img className={s.capacity} src={img("09165.svg")} alt=""/><img className={s.cap} src={img("73c05.svg")} alt=""/></span></span></div>}
