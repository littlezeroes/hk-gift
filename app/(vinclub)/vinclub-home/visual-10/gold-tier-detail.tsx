"use client";
import {useEffect,useState} from "react";
import {MembershipCardFace} from "./membership-card-face";
import {MembershipCardFace as CardFace} from "@vsp-dls/membership-card-face";
import {TierDetail,type FlyRect} from "../december/tier-detail";
import {MembershipOpen} from "./membership-open";
import {HomeStatusBar} from "@vsp-dls/home-header";
import "../december/home-content-tabs.css";
import "../december/card-modes.css";
/* Membership open state: the card flies up and flips (unchanged); under it MembershipOpen lists each PnL with
   its perks and its progress for the tier being viewed. Only the member's own rank shows the VPoint balance on its back, and no back has a VPoint→tier bar
   (decision 2026-11-10: tiers follow spend per brand, not VPoint), so its progress is neutral here. */
export function GoldTierDetail({from,onClosed,tier="Vàng",showPoints=true,startAt}:{from:FlyRect;onClosed:()=>void;tier?:string;showPoints?:boolean;startAt?:string}){
 const [host,setHost]=useState<HTMLDivElement|null>(null);const [closing,setClosing]=useState(false);
 useEffect(()=>{const previous=document.body.style.overflow;document.body.style.overflow="hidden";const close=(event:KeyboardEvent)=>{if(event.key==="Escape")setClosing(true)};window.addEventListener("keydown",close);return()=>{document.body.style.overflow=previous;window.removeEventListener("keydown",close)}},[]);
 /* Only the member's own rank shows the VPoint balance; the other ranks in the rail are disabled. */
 const renderBack=(name:string)=><CardFace tier={name} face="back" showBalance={name===tier} progress={{from:name,to:null,pct:0,note:"",summary:`Hạng ${name}`}}/>;
 return <div ref={setHost} className="vk-phone gold-tier-host" data-closing={closing||undefined}>{/* The same V15 status bar as every other screen (Home has none to clone into .td-status here). */}<HomeStatusBar className="gold-status gold-detail-status" ariaHidden/>{host&&<TierDetail cardAspectRatio={1.586} centerFlight host={host} from={from} tier={tier} front={<MembershipCardFace tier={tier} points="12.450" showPoints={showPoints}/>} back={renderBack(tier)} renderBack={renderBack} renderBody={viewed=><MembershipOpen current={tier} viewed={viewed}/>} startAt={startAt} closing={closing} onBack={()=>setClosing(true)} onClosed={onClosed}/>}</div>;
}
