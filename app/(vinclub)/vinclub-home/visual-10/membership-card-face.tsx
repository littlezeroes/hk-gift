"use client";
import {MembershipCardFace as CardFace} from "@vsp-dls/membership-card-face";
import type {ComponentProps} from "react";
import "./card-chamfer.css";
/* Prototype VPoint ladder: the VPoint at which each tier opens. The sample member is Vàng with 12.450 VPoint, so còn 4.800 to Bạch Kim.
   (On vinclub.vn tiers actually qualify on yearly spend per partner brand; VPoint stands in for that here.) */
const LADDER=["Thành viên","Vàng","Bạch Kim","Kim Cương"];
const OPENS_AT:Record<string,number>={"Thành viên":0,"Vàng":5000,"Bạch Kim":17250,"Kim Cương":30000};
const vpoint=(n:number)=>String(Math.max(0,Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g,".");
/** Progress shown on the back of `tier`'s card, for a member at `current` holding `balance` VPoint.
    Current card → next tier; a higher (locked) card → that tier; a lower card → already passed. */
function tierProgress(tier:string,current:string,balance:number){
 const t=LADDER.indexOf(tier),c=LADDER.indexOf(current);
 if(t<0||c<0)return {from:tier,to:null as string|null,pct:100,note:"",summary:`Hạng ${tier}`};
 if(t<c)return {from:tier,to:LADDER[t+1],pct:100,note:"Đã đạt",summary:`Đã lên hạng ${LADDER[t+1]}`};
 const target=t>c?tier:LADDER[c+1];
 if(!target)return {from:current,to:null,pct:100,note:"Hạng cao nhất",summary:"Hạng cao nhất"};
 const lo=OPENS_AT[current],hi=OPENS_AT[target],left=hi-balance;
 return {from:current,to:target,pct:Math.round(Math.min(100,Math.max(0,(balance-lo)/(hi-lo)*100))),note:`Còn ${vpoint(left)} VPoint`,summary:`Còn ${vpoint(left)} VPoint để lên hạng ${target}`};
}
/** The same physical material and geometry on Home, in flight, and in the rank rail.
    Back face: the VPoint balance leads; the VPoint still needed sits beside the next tier at the end of the progress bar. */

export function MembershipCardFace(props:Omit<ComponentProps<typeof CardFace>,"progress">){const balance=props.points??"12.450",tier=props.tier??"Vàng";return <CardFace {...props} progress={tierProgress(tier,props.current??tier,Number(balance.replace(/\D/g,"")))}/>;}
