/** Product-specific closed-wallet welcome / open-wallet success.
 * Reuses the source easing, but follows Huy's final direction: immediate autoplay,
 * VPoint rewards + Earn pig on the closed wallet, a separate opening on success. */
import {smooth} from './timeline'
export const OUT_AT=0,USER_HOLD=3,WALLET_LOOP=5.4,WALLET_SEQUENCE_END=4.8
const out=(t:number)=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3)
export function walletAt(q:number,still:boolean,opened=false){
 const a=opened?(still?1:out(q/.7)):0
 const reveal=(delay:number)=>opened?(still?1:out((q-delay)/.85)):0
 const point=smooth(q,0,.14)*(1-smooth(q,.75,1.12))
 const pig=smooth(q,.95,1.22)*(1-smooth(q,3,3.35))
 const coins=[0,1,2].map(i=>{
  if(still)return {opacity:i===0?pig:0,y:-16,turn:0,scale:.8}
  const age=q-1.28-i*.28,phase=age<0?-1:(age%1.05)/.55
  const t=Math.max(0,Math.min(1,phase)),active=age>=0&&phase<1&&q<2.95
  return {opacity:active?pig*smooth(t,0,.1)*(1-smooth(t,.83,1)):0,y:-26+58*t*t,turn:-20+220*t,scale:.88-.22*t}
 })
 return {backScaleY:.55+.45*a,mainY:76*(1-reveal(.42)),vpointY:144*(1-reveal(.18)),earnY:110*(1-reveal(.3)),
  mainTurn:still?0:opened?-3*(1-reveal(.42)):0,
  pigOpacity:opened?0:pig,pigY:still?0:(1-pig)*12,pigScale:still?1:.82+.18*pig,coins,
  pointOpacity:opened?0:point,pointY:still?0:(1-out(q/.55))*24,pointTurn:still?0:-18+18*out(q/.55),
  ticketX:still?0:22*(1-out((q-.2)/.55)),ticketTurn:still?-10:-24+14*out((q-.2)/.55),
  sparkle:opened?smooth(q,.6,.85)*(1-smooth(q,1.3,1.65)):point,
 }
}
