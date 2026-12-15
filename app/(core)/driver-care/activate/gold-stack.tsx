"use client"

import * as React from 'react'

import css from './gold-stack.module.css'

/* Huy 10/12 ref exploded chip Revolut, "gold nhưng kiểu clean như Robinhood", "khối không màu đen phải vàng gold", "đồng → gold", "bỏ sáng", "bỏ tia": toàn vàng gold, không quầng/tia; vàng bóng kiểu Robinhood Gold (Huy 10/12 "vàng ko giống robinhood"). Vàng dịu kiểu Robinhood Gold; 2 tấm giữa là kính ảnh gen: Thanh toán kính đen, Sinh lời kính xanh lá, icon trắng (Huy 10/12 "theo màu ví tiện ích: sinh lời xanh lá, tiện ích glass đen", "gen 2 hình khác glass"). Lớp: khối vàng logo V 2D đen · kính đồng xu (Thanh toán) · kính chart (Sinh lời) · đế vàng khối kính Face ID (bảo mật).
 * Logo / biểu tượng dán bằng homography theo đúng mặt phẳng từng tấm ("logo phải xoay theo chiều hình vuông"); ảnh Codex, docs/imagegen/activate-stack-v1.md.
 * loop = ghép lại ↔ tách ra (màn Kích hoạt ví); assemble = tách sẵn rồi ghép lại một lần và giữ (màn Kích hoạt thành công, "đổi hình khác").
 * Khối trên cùng = icon app VinPay (khối đen, V kính vàng 3D) theo PDF Logo App chốt 08/12 (Huy 10/12 "logo glass là logo đen, logo trong phần chốt hôm qua, trong logo app"), Codex vẽ lại khối trên theo icon. */
const LAYERS=[{n:1,x:188,y:106,w:643},{n:2,x:195,y:383,w:635},{n:3,x:193,y:580,w:638},{n:4,x:181,y:813,w:648}]
/* Huy 15/12 "GSM thì layer nằm dưới cùng phát sáng ko phải 1 layer xe", "search logo đi", "nó là cái lỗi ở đây nè" (tấm đế): GSM giữ 4 tấm, tấm đế đổi bản teal phát sáng mang logo Green SM (l4gsm). */
const GSM_LAYERS=LAYERS.map(l=>l.n===4?{...l,n:'4gsm'}:l)
/* Huy 15/12 "các dịch vụ của GSM bay xung quanh khi mở ra" — icon dịch vụ GSM (Figma VSP-DLS 40021571:5047, ảnh gốc) quanh khối, hiện khi khối tách. */
const GSM_ORBIT=['car','scooter','bus','plane','gift','food']

export function GoldStack({mode='loop',className='',children}:{mode?:'loop'|'assemble';className?:string;children?:React.ReactNode}){
 /* Huy 15/12 "lúc click vào nó ở brand VCL trước rồi mới nhảy qua GSM": chưa biết brand (SSR / lần vẽ đầu) thì chưa vẽ tấm nào; đọc brand trước khi trình duyệt vẽ (useLayoutEffect). */
 const [brand,setBrand]=React.useState<'gsm'|'vcl'|null>(null)
 React.useLayoutEffect(()=>{setBrand(new URLSearchParams(window.location.search).get('brand')==='gsm'||document.documentElement.dataset.brand==='gsm'?'gsm':'vcl')},[])
 const gsm=brand==='gsm'
 const layers=brand===null?[]:gsm?GSM_LAYERS:LAYERS
 return <div className={`${css.stack} ${className}`} data-mode={mode} data-brand={gsm?'gsm':undefined} aria-hidden="true">
  
  {children}
  {gsm&&GSM_ORBIT.map((n,i)=><img key={n} className={css.orbit} data-o={i} src={`/driver-care/activation/gsm-orbit/${n}.webp`} alt=""/>)}
  {layers.map((l,i)=><img key={l.n} className={css.layer} data-l={l.n} src={`/driver-care/activation/stack/l${l.n}.webp`} alt="" style={{left:`${l.x/10.24}%`,top:`${l.y/12.8}%`,width:`${l.w/10.24}%`,zIndex:layers.length-i}}/>)}
 </div>
}
