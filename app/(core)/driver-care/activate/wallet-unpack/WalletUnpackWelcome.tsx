"use client"

import * as React from 'react'
import {Button} from '@vsp/design-system/components/base/button/button'
import {LeatherWallet,WALLET_TUNE_DEFAULTS,type LeatherAccount} from '@vinpay-app/ui-templates/sumeria/vsp/leather-wallet'
import '@vinpay-app/ui-templates/sumeria/vsp/wallet-design.css'
// dls-allow: non-dls-icon — identical decorative action glyphs from the Utilities wallet requested by Huy.
import {ArrowUpDown,ArrowUpRight,Percent,Gift} from 'lucide-react'
import {EarnPig} from '@vsp/design-system/components/composite/earn-pig/earn-pig'
import {walletAt,WALLET_LOOP as LOOP,OUT_AT,WALLET_SEQUENCE_END as SEQUENCE_END,USER_HOLD} from './wallet-motion'
import css from './WalletUnpackWelcome.module.css'

/** Native Cook's one-clock motion, applied to the actual Utilities LeatherWallet:
 * black main account + green Earn + gold VPoint. No substitute card art or notes.
 * https://github.com/Native-Cook/native-cook/blob/main/react-native/src/blocks/onboarding/wallet-unpack-welcome/WalletUnpackWelcome.tsx */
const noop=()=>{}
const accounts:LeatherAccount[]=[
 {id:'balance',label:'Tài khoản chính',brand:'VinPay',value:'••••••',actions:[{label:'Nạp / Rút',icon:<ArrowUpDown size={22} strokeWidth={1.8}/>,onPress:noop},{label:'Chuyển',icon:<ArrowUpRight size={22} strokeWidth={1.8}/>,onPress:noop},{label:'Sinh lời',icon:<Percent size={22} strokeWidth={1.8}/>,onPress:noop},{label:'VPoint',icon:<Gift size={22} strokeWidth={1.8}/>,onPress:noop}]},
 {id:'earn',label:'Số dư Sinh lời',brand:'Sinh lời',value:'••••••',actions:[]},
 {id:'vpoint',label:'VPoint',brand:'VinClub',value:'••••••',actions:[]},
]
/* user 2026-11-25 "cái ví bị bug": ảnh đứng yên (chart, preview=frozen) dừng ở khung có xu VPoint + vé bay ra; khung 0 chỉ là túi đen trơn. */
const FROZEN_AT=.5
export function WalletUnpackWelcome({autoPlay=false,paused=false,frozen=false,variant='closed'}:{autoPlay?:boolean;paused?:boolean;frozen?:boolean;variant?:'closed'|'opened'}){
 const root=React.useRef<HTMLDivElement>(null),pig=React.useRef<HTMLDivElement>(null),point=React.useRef<HTMLDivElement>(null),ticket=React.useRef<HTMLDivElement>(null)
 // Offset prevents an immediate tap from hitting the source controller's negative sentinel.
 const time=React.useRef({clock:LOOP,origin:autoPlay||variant==='opened'?LOOP:-1,playAt:-1,touch:{down:false,last:0}})
 const controls=React.useRef({play:()=>{}})
 React.useEffect(()=>{
  const capture=frozen||document.documentElement.dataset.reviewSnapshot==='1'
  const node=root.current
  if(!node)return
  const main=node.querySelector<HTMLElement>('.lw-card[data-kind=balance]'),vpoint=node.querySelector<HTMLElement>('.lw-card[data-kind=vpoint]'),earn=node.querySelector<HTMLElement>('.lw-card[data-kind=earn]')
  const back=node.querySelector<HTMLElement>('.lw-back'),pocket=node.querySelector<HTMLElement>('.lw-pocket-wrap')
  if(!main||!vpoint||!earn||!back||!pocket)return
  for(const [layer,element]of [['back',back],['vpoint',vpoint],['earn',earn],['balance',main],['pocket',pocket]] as const)element.dataset.walletLayer=layer
  const coins=pig.current?.querySelectorAll<HTMLElement>('.vsp-earn-pig-coin')
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  const state=time.current
  let frame=0,last:number|null=null,inView=true,disposed=false
  const sequenceAt=(now:number)=>variant==='opened'?Math.min(1.8,now-state.origin):state.origin>=0&&now>=state.origin?(now-state.origin)%LOOP:state.playAt>=0&&now-state.playAt<SEQUENCE_END?now-state.playAt:0
  const paint=(q:number)=>{
   const h=walletAt(q,motion.matches,variant==='opened')
   // Source wallet owns its DOM styles. CSS custom properties keep motion stable
   // through its glass/layout re-renders, including frozen preview captures.
   /* user 2026-11-25 "có cái đen đen": khi mở, lưng ví (đen) giãn trước khi thẻ lên → khoảng đen trống. Mép trên lưng bám thẻ VPoint (1 - y/320; đóng = .55). */
   const backScale=variant==='opened'?Math.min(h.backScaleY,Math.max(.55,1-h.vpointY/320)):h.backScaleY
   node.style.setProperty('--welcome-back-scale',String(backScale))
   /* user 2026-11-25 "cục đen phía sau ví": lưng ví nền đen — gắn inline để không bung thành khối đen vuông khi CSS module chưa/không nạp (HMR, chart runtime). */
   back.style.setProperty('transform',`scaleY(${backScale})`,'important');back.style.setProperty('transform-origin','50% 100%','important');back.style.setProperty('border-radius','var(--lw-r,22.5px)','important');back.style.setProperty('clip-path','inset(0 round var(--lw-r,22.5px))','important')
   node.style.setProperty('--welcome-main-y',`${h.mainY}px`);node.style.setProperty('--welcome-main-turn',`${h.mainTurn}deg`)
   node.style.setProperty('--welcome-vpoint-y',`${h.vpointY}px`);node.style.setProperty('--welcome-earn-y',`${h.earnY}px`)
   vpoint.style.filter='none';earn.style.filter='none'
   if(pig.current){pig.current.style.opacity=String(h.pigOpacity);pig.current.style.transform=`translateY(${h.pigY}px) scale(${h.pigScale})`}
   if(point.current){point.current.style.opacity=String(h.pointOpacity);point.current.style.transform=`translateY(${h.pointY}px)`;const coin=point.current.querySelector<HTMLElement>('img');if(coin)coin.style.transform=`perspective(500px) rotateY(${h.pointTurn}deg)`}
   if(ticket.current)ticket.current.style.transform=`translateX(${h.ticketX}px) rotate(${h.ticketTurn}deg)`
   coins?.forEach((coin,i)=>{const c=h.coins[i];coin.style.opacity=String(c.opacity);coin.style.transform=`translateY(${c.y}px) rotateY(${c.turn}deg) scale(${c.scale})`})
   if(variant==='opened'){
    const progress=Math.min(1,Math.max(0,(q-.12)/1.08)),world=node.closest('main')?.querySelector<HTMLElement>('[data-open-world]'),copy=node.closest('main')?.querySelector<HTMLElement>('[data-success-copy]')
    if(world){world.style.clipPath=`inset(${(1-progress)*100}% 0 0 0)`;world.style.opacity=String(Math.min(1,progress*2))}
    if(copy){const shown=Math.min(1,Math.max(0,(q-.2)/.4));copy.style.opacity=String(shown);copy.style.transform=`translateY(${(1-shown)*12}px)`}
   }
   node.dataset.phase=String(q)
   node.dataset.reducedMotion=String(motion.matches)
  }
  const tick=(stamp:number)=>{
   frame=0
   if(disposed||paused||capture||document.hidden||!inView){last=null;return}
   if(last!==null)state.clock+=(stamp-last)/1000
   last=stamp
   const now=state.clock,t=state.touch,played=state.playAt
   if(variant!=='opened'&&autoPlay&&state.origin<0&&!t.down&&now>=Math.max(t.last,played>=0?played+SEQUENCE_END:0)+USER_HOLD){state.origin=now;state.playAt=-1}
   paint(sequenceAt(now))
   // The tap-only variant releases its frame loop after its sequence has ended.
   if(variant==='opened'?now-state.origin<1.8:autoPlay||(state.playAt>=0&&now-state.playAt<SEQUENCE_END))frame=requestAnimationFrame(tick)
   else last=null
  }
  const resume=()=>{if(!frame&&!disposed&&!paused&&!capture&&!document.hidden&&inView){last=null;frame=requestAnimationFrame(tick)}}
  const suspend=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=null}
  const takeOver=()=>{
   if(variant==='opened')return
   const now=state.clock;state.touch={down:true,last:now}
   if(state.origin<0)return
   const q=sequenceAt(now);state.playAt=q>OUT_AT&&q<SEQUENCE_END?now-q:-1;state.origin=-1
  }
  const letGo=()=>{state.touch={down:false,last:state.clock}}
  controls.current.play=()=>{
   if(paused||capture)return
   const now=state.clock
   if(variant==='opened'){state.origin=now;paint(0);resume();return}
   // Keyboard activation has no pointerdown, so it takes over the same loop here.
   if(state.origin>=0){const q=sequenceAt(now);state.origin=-1;state.playAt=q>OUT_AT&&q<SEQUENCE_END?now-q:-1;state.touch={down:false,last:now}}
   const played=state.playAt
   if(played>=0&&now-played<SEQUENCE_END)return
   state.playAt=now-OUT_AT;paint(OUT_AT);resume()
  }
  const visibility=()=>{if(document.hidden)suspend();else resume()}
  const preference=()=>{paint(capture?(variant==='opened'?1.8:FROZEN_AT):sequenceAt(state.clock));resume()}
  const scope=node.closest('[data-activation-screen]')??node
  scope.addEventListener('pointerdown',takeOver,{passive:true})
  document.addEventListener('pointerup',letGo,{passive:true});document.addEventListener('pointercancel',letGo,{passive:true})
  document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',preference)
  const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)resume();else suspend()});observer.observe(node)
  paint(capture?(variant==='opened'?1.8:FROZEN_AT):sequenceAt(state.clock));if(autoPlay||variant==='opened')resume()
  return()=>{disposed=true;suspend();observer.disconnect();scope.removeEventListener('pointerdown',takeOver);document.removeEventListener('pointerup',letGo);document.removeEventListener('pointercancel',letGo);document.removeEventListener('visibilitychange',visibility);motion.removeEventListener('change',preference);controls.current.play=()=>{}}
 },[autoPlay,paused,frozen,variant])
 return <div ref={root} id="vinclub-onboarding-wallet" className={css.hero} data-wallet-unpack data-art="utilities-wallet" data-variant={variant} data-autoplay={autoPlay}>
  <div className={`${css.art} vh-page`} data-unpack-artwork data-home-ui="v15" data-wallet-design="noir" aria-hidden="true" inert>
   <div className={`${css.phone} vh-phone`}><LeatherWallet accounts={accounts} tune={WALLET_TUNE_DEFAULTS.noir} onOpen={noop} fixedWidth={349} /* khung .phone cố định 349px */ /></div>
  </div>
  <div ref={point} className={css.point} style={{opacity:0}} aria-hidden="true" data-vpoint-reward><img src="/core-wallet/history/vpoint-coins-gold-v2.webp" alt="" width={88} height={88}/><span ref={ticket} className={css.ticket}><img src="/driver-care/activation/voucher-gold-3d-v1.webp" width={112} height={90} alt=""/></span><i className={css.sparkle}/><i className={css.sparkle}/></div>
  <div ref={pig} className={css.pig} style={{opacity:0}} aria-hidden="true" data-earn-pig><EarnPig size={112}/></div>
  <Button variant="secondary" size="48" motion="none" className={css.trigger} aria-label="Phát hoạt ảnh ví VinPay" onClick={()=>{navigator.vibrate?.(10);controls.current.play()}}>Phát hoạt ảnh ví VinPay</Button>
 </div>
}
