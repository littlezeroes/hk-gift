"use client"

/* user 2026-11-25 "ví kì, không giống ví ở Tiện ích, bị dẹp": màn Mở ví dùng ĐÚNG ví Tiện ích ở trạng thái chưa kích hoạt
 * (LeatherWallet + dữ liệu như client.tsx khi ?state=inactive), tĩnh, không nút "Kích hoạt ngay" (màn đã có nút riêng).
 * fixedWidth: không đo clientWidth (chart Design Engine dùng CSS zoom). */
import * as React from 'react'
import {LeatherWallet,WALLET_TUNE_DEFAULTS,type LeatherAccount} from '@vinpay-app/ui-templates/sumeria/vsp/leather-wallet'
import '@vinpay-app/ui-templates/sumeria/vsp/wallet-design.css'
import { EarnPig } from '@vsp/design-system/components/composite/earn-pig/earn-pig';
import css from './onboarding-wallet.module.css'
import {VINPAY_GLASS_MARK} from '@registry/blocks/wallet-card/wallet-logo'

const noop=()=>{}
/* user 2026-11-25 "bỏ bớt text, chỉ chừa tên thẻ": không số dư, không "Chưa kích hoạt", không lãi suất. */
const ACCOUNTS:LeatherAccount[]=[
 {id:'balance',label:'Tài khoản chính',brand:'VinPay',value:'',hideOpenHint:true,actions:[]},
 {id:'earn',label:'Số dư Sinh lời',brand:'Sinh lời',value:'',actions:[]},
 {id:'vpoint',label:'VPoint',brand:'VinClub',value:'',actions:[]},
]
/* user 2026-11-25 "phải về cái default giống ví ở tiện ích": ví đã kích hoạt như Tiện ích (VPoint 12.450, số dư che, nút thao tác). */
/* user 2026-11-25: ví mặc định như Tiện ích (VPoint 12.450, số dư che), KHÔNG nút thao tác, CÓ logo trên túi */
const ACTIVE:LeatherAccount[]=[
 {id:'balance',label:'Tài khoản chính',brand:'VinPay',value:'••••••',actions:[]},
 {id:'earn',label:'Số dư Sinh lời',brand:'Sinh lời',value:'••••••',actions:[]},
 {id:'vpoint',label:'VPoint',brand:'VinClub',value:'••••••',actions:[]}, /* user 2026-11-25: placeholder, không số thật */
]

/* Các vòng lặp (thẻ vàng/xanh nhảy, xu, heo) phải cùng một mốc 0 — thẻ dựng sau nên CSS animation lệch pha. Gom chung startTime. */
const LOOP=/tplJumpGold|tplJumpGreen|_point__|_pig__/
function useSyncedLoop(ref:React.RefObject<HTMLDivElement|null>,still:boolean){
 React.useEffect(()=>{
  if(still)return
  let frame=0,tries=0
  const sync=()=>{
   const root=ref.current;if(!root)return
   const list=root.getAnimations({subtree:true}).filter(a=>LOOP.test((a as CSSAnimation).animationName??''))
   if(list.length<4&&tries++<30){frame=requestAnimationFrame(sync);return}
   const t=document.timeline.currentTime as number|null
   if(t!==null)for(const a of list)a.startTime=t
  }
  frame=requestAnimationFrame(sync)
  return()=>cancelAnimationFrame(frame)
 },[ref,still])
}

export function OnboardingWallet({className,still=false,plain=false,active=false}:{className?:string;still?:boolean;plain?:boolean;active?:boolean}){
 const root=React.useRef<HTMLDivElement>(null)
 useSyncedLoop(root,still)
 return <div ref={el=>{if(el){el.style.setProperty('background','transparent','important');el.style.setProperty('background-image','none','important')}}} /* chart: CSS Tiện ích tô vh-page đen */ className={`vh-page ${className??''}`} data-onboarding-wallet data-still={still||undefined} data-home-ui="v15" data-wallet-design="noir" aria-hidden="true" inert>
  <div ref={root} className={css.stage} data-still={still||undefined}><div className="vh-phone" ref={el=>{if(el){for(const [k,v] of [['background','transparent'],['background-image','none'],['padding','0'],['min-height','0'],['width','349px'],['box-shadow','none']])el.style.setProperty(k,v,'important')}}} /* nền tối của trang Tiện ích = khối đen sau ví */><LeatherWallet accounts={active?ACTIVE:ACCOUNTS} tune={WALLET_TUNE_DEFAULTS.noir} onOpen={noop} fixedWidth={349}/></div>{/* user 2026-11-25 "logo vinpay bỏ trên đen của ví, chỉ logo không text" */}<img className={css.mark} data-wallet-mark src={VINPAY_GLASS_MARK} alt="" width={56} height={46}/>{!plain&&<div className={css.fx} aria-hidden="true"><div className={css.point}><img src="/core-wallet/history/vpoint-coins-gold-v2.webp" alt="" width={88} height={88}/><img className={css.ticket} src="/driver-care/activation/voucher-gold-3d-v1.webp" alt="" width={112} height={90}/></div><div className={css.pig}><EarnPig size={112}/></div></div>}</div>
 </div>
}
