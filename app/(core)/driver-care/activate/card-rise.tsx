"use client"

/* user 2026-11-25 "thẻ bay lên giống bản cũ" + "sao có 1 card, phải nhanh lên, user không ở lại lâu":
 * cả 3 thẻ của ví (VPoint → Sinh lời → Tài khoản chính) bay lên khỏi túi theo chuyển động "card rises out of the pocket" của
 * Native Cook Wallet Unpack Welcome (timeline.ts): vọt lên quá chỗ, xoay + ngả ra sau, scale 0,9→0,96, rồi đáp về chỗ bằng spring.
 * Nhanh hơn bản gốc: bắt đầu 0,05s, mỗi thẻ cách 0,08s, bay 0,4s, spring 0,45/0,8 → xong ≈1s. Ví giữ nguyên.
 * Dùng thuộc tính translate/rotate/scale riêng (không đụng transform LeatherWallet tự đặt).
 * Giảm chuyển động: thẻ hiện mờ dần 0,3s. preview=frozen (chart): khung cuối. */
import * as React from 'react'
import {createPortal} from 'react-dom'
import {OnboardingWallet} from './onboarding-wallet'
import css from './card-rise.module.css'
import {heroAt,NOTE_REST} from './wallet-unpack/timeline'

/* user 2026-11-25 "khi vào đây thì thẻ nhảy nhẹ rồi về vị trí chuẩn": thẻ nảy lên nhẹ (VPoint → Sinh lời → Tài khoản chính)
 * rồi về đúng chỗ bằng spring. Nhanh (~0,9s). */
const START=.12,STAGGER=.08,UP=.18,HOP:{[k:string]:number}={vpoint:-18,earn:-14,balance:-10},ORDER=['vpoint','earn','balance'] as const
const LAND_RESPONSE=.42,LAND_DAMPING=.55
const END=START+STAGGER*2+UP+1
const clamp01=(x:number)=>x<0?0:x>1?1:x
const easeOut=(x:number)=>{const k=1-clamp01(x);return 1-k*k*k}
function springAt(t:number,response:number,damping:number){if(t<=0)return 0;const w0=Math.PI*2/response,wd=w0*Math.sqrt(1-damping*damping);return 1-Math.exp(-damping*w0*t)*(Math.cos(wd*t)+(damping*w0/wd)*Math.sin(wd*t))}

function cardAt(t:number,i:number,kind:string,still:boolean){
 const hop=HOP[kind]??0,b=t-START-STAGGER*i
 if(still||b<0)return {opacity:1,y:0,turn:0,tip:0,scale:1}
 if(b<UP){const r=easeOut(b/UP);return {opacity:1,y:hop*r,turn:0,tip:8*r,scale:1}}
 const left=1-springAt(b-UP,LAND_RESPONSE,LAND_DAMPING)
 return {opacity:1,y:hop*left,turn:0,tip:8*left,scale:1}
}

/* user 04/12 "giống animation này nativecook.dev/blocks/wallet-unpack-welcome": nhịp Native Cook (timeline.ts) áp lên 3 thẻ ví —
 * ví hiện lên (scale .94→1), VPoint rồi Sinh lời trồi khỏi túi so le .3s như hai tờ tiền (easeOut .6s, nghiêng nhẹ), giữ, trượt về (easeInOut .5s, thẻ sau về trước),
 * cuối cùng Tài khoản chính trồi lên nghiêng (y -88, xoay -12°, ngả 28°, scale .9→.96) rồi đáp bằng spring (.55/.8). Một lượt. Báo số thẻ đã ra để tag bật theo. */
/* user 04/12 "sai rồi, giống cái này" (pin Native Cook wallet-unpack-welcome): đúng nhịp gốc heroAt() trong wallet-unpack/timeline.ts, lặp LOOP 7,5s —
 * thẻ Tài khoản chính đứng một mình → ngả ra sau, rơi vào túi khi ví hiện lên → VPoint và Sinh lời trồi khỏi túi như hai tờ tiền (mang bubble lợi ích) rồi trượt về
 * → thẻ chính trồi lên nghiêng, đáp spring, ví tan. Toạ độ gốc là point của hero; nhân K vì ví trong sân khấu thu .78. */
const Q_FROM=.6,Q_TO=5.07,K=1.25,W_LAYERS=['.lw-back','.lw-pocket-wrap','[data-wallet-mark]','.lw-card[data-kind=vpoint]','.lw-card[data-kind=earn]']
export function CardRise({frozen=false,tour=false,bubbles}:{frozen?:boolean;tour?:boolean;bubbles?:{[kind:string]:string}}){
 const root=React.useRef<HTMLDivElement>(null)
 const [hosts,setHosts]=React.useState<{[kind:string]:HTMLElement}>({})
 React.useEffect(()=>{if(!bubbles)return;const found:{[kind:string]:HTMLElement}={};for(const k of Object.keys(bubbles)){const el=root.current?.querySelector<HTMLElement>(`.lw-card[data-kind=${k}]`);if(el)found[k]=el}setHosts(found)},[bubbles])
 React.useEffect(()=>{
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  let raf=0,t0=0
  const cards=()=>ORDER.map(k=>root.current?.querySelector<HTMLElement>(`.lw-card[data-kind=${k}]`)??null)
  /* video tham chiếu (4,47s) = đoạn q 0,6 → 5,1 của timeline gốc; lặp đúng đoạn đó, không có khoảng chờ */
  const q=(t:number)=>Q_FROM+t%(Q_TO-Q_FROM)
  const paintHero=(t:number)=>{const r=root.current;if(!r)return;const h=heroAt(q(t),still)
   for(const sel of W_LAYERS)r.querySelectorAll<HTMLElement>(sel).forEach(el=>{el.style.opacity=String(h.wallet)})
   const main=r.querySelector<HTMLElement>('.lw-card[data-kind=balance]')
   if(main){main.style.opacity=String(h.card);main.style.translate=`0 ${h.cardY*K}px`;main.style.scale=String(h.cardScale);const ang=Math.hypot(h.tip,h.turn);main.style.rotate=ang<.01?'none':`${h.tip} 0 ${h.turn} ${ang}deg`;main.style.zIndex=h.cardY<0||h.wallet<.5?'4':''}
   const notes:[string,number,number,number][]=[['vpoint',h.note1Y,h.note1Turn,h.note1Blur],['earn',h.note2Y,h.note2Turn,h.note2Blur]]
   for(const [kind,y,turn,blur] of notes){const el=r.querySelector<HTMLElement>(`.lw-card[data-kind=${kind}]`);if(!el)continue;const lift=(y-NOTE_REST)*K,wave=Math.sin(h.phase)*(kind==='vpoint'?h.note1Wave:h.note2Wave)*.4
    el.style.translate=`0 ${lift+wave}px`;el.style.rotate=turn?`0 0 1 ${turn}deg`:'none';el.style.filter=blur>1?`blur(${(blur-.8)*.6}px)`:''
    const b=el.querySelector<HTMLElement>('[data-card-bubble]');if(b){const o=Math.max(0,Math.min(1,-lift/(kind==='vpoint'?100:40)));b.style.opacity=String(Math.max(0,o*1.4-.4));b.style.scale=String(.7+.3*o)}}}
  const paint=(t:number)=>{if(tour&&!still){paintHero(t);return}
   cards().forEach((c,i)=>{if(!c)return;const h=cardAt(t,i,ORDER[i],still)
   c.style.opacity=String(h.opacity);c.style.translate=`0 ${h.y}px`;c.style.scale=String(h.scale)
   const ang=Math.hypot(h.tip,h.turn);c.style.rotate=ang<.01?'none':`${h.tip} 0 ${h.turn} ${ang}deg`})}
  const pin=Number(new URLSearchParams(location.search).get('heroT')) /* soát khung: ?heroT=giây theo video */
  if(tour&&pin){const hold=()=>{paintHero(pin);raf=requestAnimationFrame(hold)};hold();return()=>cancelAnimationFrame(raf)}
  if(frozen||(tour&&still)){if(tour){paintHero(2.3)}else paint(END);return}
  const tick=(now:number)=>{if(!t0)t0=now;const t=(now-t0)/1000;paint(t);if(tour||t<END)raf=requestAnimationFrame(tick)}
  paint(0);raf=requestAnimationFrame(tick)
  return()=>cancelAnimationFrame(raf)
 },[frozen,tour])
 return <div ref={root} className={css.hero} data-card-rise data-frozen={frozen||undefined} aria-hidden="true"><div className={css.wallet} data-tour={tour||undefined}><OnboardingWallet still plain active/></div>{bubbles&&Object.entries(hosts).map(([kind,host])=>createPortal(<span data-card-bubble data-kind={kind} className={`${css.bubble} vp-type-body-m`} style={{opacity:0}}>{bubbles[kind]}</span>,host,kind))}</div>
}
