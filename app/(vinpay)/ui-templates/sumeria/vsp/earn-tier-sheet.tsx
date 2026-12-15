"use client";
import "./earn-tier-sheet.css";
// user 27/11 "think theo hướng người dùng, out the box": người dùng mở Lợi suất muốn biết
// (1) mình đang lãi bao nhiêu, (2) có mấy hạng, mỗi hạng lãi bao nhiêu, (3) cần làm gì để lên hạng kế.
// Màn full (Huy 03/12) dựng từ Header + WalletIconButton + InformMessage của DLS (không sửa EarnBenefitsSheet gốc — DS-LOCK). Không grabber.
import {Header} from "@vsp/design-system/components/composite/header/header";
import {WalletIconButton} from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import {Icon} from "@vsp/design-system/components/base/icon/icon";
import {CheckCircle2} from "@vsp/design-system/components/base/icon/icon";
import {InformationCircleIcon} from "@hugeicons/core-free-icons";
import type * as React from "react";
import {EARN_BENEFITS,type EarnBenefit} from "./earn-benefits";
import {PaymentInformMessage} from "@vsp/design-system/components/composite/inform-message/inform-message";
import {useEffect,useRef,useState} from "react";
import type {EarnUpgradeCondition} from "@vsp/design-system/components/composite/earn-benefits/earn-benefits";

/** Ảnh hạng = biểu đồ + đồng xu tô theo màu heo cũ từng hạng (cùng ảnh thẻ ví Sinh lời, commit 95aa7682).
    User Huy 01/12 15:11 TI-earn-sheet "chưa thay đổi icon heo theo": heo → chart + đồng xu ở sheet, badge, dòng hạng.
    Hero Giới thiệu / kết quả đăng ký vẫn giữ heo (commit 5791740a) — không dùng hàm này ở đó. */
/* user 02/12 "sheet chưa đổi icon": ảnh hạng = logo VinPay V theo hạng (cùng logo góc thẻ Sinh lời). */
export function earnTierArtSrc(id:string){return `/sinhloi/tier/vinpay-v-${id}.webp?v=1`}
/* Huy 15/12 "Lợi suất Sinh lời chưa đổi theo": ảnh hạng = huy hiệu VinPay kim loại theo màu hạng (cùng ô Lợi suất, thẻ Sinh lời). */
export function EarnTierArt({benefit,size,className}:{benefit:EarnBenefit|{id:string};size:number;className?:string}){/* Huy 15/12 "làm hình tròn ko dùng border bạc": huy hiệu tròn men bóng, không viền chrome, mũi tên tăng trưởng, màu theo hạng (Codex); xoay 360° khi hiện */return <img className={`earn-tier-art earn-tier-badge${className?` ${className}`:""}`} src={`/sinhloi/tier/earn-badge-${benefit.id}.webp?v=round1`} alt="" width={size} height={size} decoding="async" style={{width:size,height:size,objectFit:"contain",flex:"none"}}/>}

export function EarnTierSheet({open,current,levels,upgrade,onClose}:{open:boolean;current:EarnBenefit;levels:readonly EarnBenefit[];upgrade:readonly EarnUpgradeCondition[];onClose:()=>void}){
  /* TI-earn-sheet. User Huy 02/12 "quá rối ren" → bố cục mới, từ trên xuống:
     tên hạng · lợi suất đến x%/năm → Mức lãi theo hạng (danh sách 4 hạng) → chọn hạng tiếp theo (SegmentTab đơn giản)
     → mỗi điều kiện 1 dòng có check → inform → CTA. Bỏ thẻ nổi, ô SelectBox, badge, thanh tiến độ.
     Số liệu = EARN_BENEFITS / getEarnUpgrade, không thêm số. */
  /* user 02/12 "bỏ cái này [Lên hạng tiếp theo + SegmentTab] / các hạng là tab / check nào chưa được thì xám":
     4 hạng là Tab (underline, DLS Tab) thay danh sách + SegmentTab; mặc định mở hạng tiếp theo (đang ở hạng cao nhất thì hạng đó). */
  const next=levels.find(l=>l.rankIndex===current.rankIndex+1)??current;
  const [tab,setTab]=useState<string>(next.id);
  useEffect(()=>{if(open)setTab(next.id)},[open,next.id]);
  const shown=levels.find(l=>l.id===tab)??next;
  /* Huy chốt Teams 03/12 (thread V-Smart Earn), trả lời Thảo 29821c79 "tại sao chỉ làm half screen": "chuyển qua fullscreen là okie" →
     màn full trong Ví (GSM; VinClub không Tier Earn, không mở màn này). Khung = Header DLS (status bar do Header vẽ, tiêu đề giữa) + nút back chuẩn;
     màn mở từ ô Lợi suất nên dùng back (không X), bỏ nút "Đã hiểu" của sheet — back là đủ. */
  useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){e.stopPropagation();onClose()}};window.addEventListener("keydown",key,true);return()=>window.removeEventListener("keydown",key,true)},[open,onClose]);
  if(!open)return null;
  return <section className="ets ets-screen" role="dialog" aria-modal="true" aria-label="Lợi suất Sinh lời">
    <Header hostTypography title="Lợi suất Sinh lời" background={false} leading={<WalletIconButton icon="close" label="Đóng" onClick={onClose}/>}/>{/* Huy 15/12 "click vào lên hạng là X ko phải back" */}
    <div className="ets-body">
    {/* user 02/12 "cái này là card / cần sheet phân cấp ok hơn": hạng của bạn = thẻ xanh mini (cùng nền thẻ Sinh lời) → Mức lãi theo hạng (tab có logo trên chữ) → điều kiện. */}
    <section className="ets-mine" data-rank={current.id} aria-label={`Hạng ${current.name}, lợi suất đến ${current.rate}% một năm`}>
      <span><small>Hạng {current.name}</small><strong>{current.rate}%<em>/năm</em></strong><small>Lợi suất hiện tại của bạn</small></span>
      <EarnTierArt benefit={current} size={112}/>
    </section>
    <h3 className="ets-title">Mức lãi theo hạng</h3>
    {/* user 02/12 "thêm icon trên cái text ở tab": DLS Tab chỉ nhận chữ → tablist dựng tại chỗ, logo hạng trên tên + %/năm, gạch chân tab chọn. */}
    <div className="ets-tabs" role="tablist" aria-label="Chọn hạng">{levels.map(l=><button key={l.id} type="button" role="tab" aria-selected={l.id===shown.id} data-current={l.id===current.id||undefined} onClick={()=>setTab(l.id)}>
      <EarnTierArt benefit={l} size={32}/><span>{l.name}</span><small>{l.rate}%</small></button>)}</div>
    <EarnTierPanel level={shown} current={current} upgrade={upgrade}/>
    <PaymentInformMessage hierarchy="secondary" icon={<Icon icon={InformationCircleIcon} size={20} aria-hidden/>} body="Lợi suất có thể thay đổi theo từng thời kỳ."/>
    </div>
  </section>;
}

/** Điều kiện của hạng đang chọn: "Cần 2/3 điều kiện · Đạt n/3", rồi mỗi điều kiện một dòng có check (đạt) / tròn viền (chưa đạt).
    - hạng tiếp theo: trạng thái từ getEarnUpgrade(hạng hiện tại);
    - hạng cao hơn: so hạng tài khoản / số dư hiện tại của user (getEarnUpgrade) với yêu cầu của hạng (EARN_BENEFITS).
    Yêu cầu hạng VinClub theo từng hạng: chờ PO — hiện hạng VinClub hiện tại của user, chưa đạt cho hạng trên hạng tiếp theo. */
const ACCOUNT_RANKS=EARN_BENEFITS.map(b=>b.condition.replace(/^Dành cho tài xế (hạng )?/,""));
const money=(s:string)=>Number((s.match(/[\d.]+/)?.[0]??"0").replace(/\./g,""));
type Cond={key:string;text:string;met:boolean};
function tierConditions(level:EarnBenefit,current:EarnBenefit,upgrade:readonly EarnUpgradeCondition[]):Cond[]{
  const isNext=level.rankIndex===current.rankIndex+1,owned=level.rankIndex<=current.rankIndex;
  const mine=(label:string)=>upgrade.find(c=>c.label.startsWith(label));
  const rankNeed=ACCOUNT_RANKS[level.rankIndex],balanceNeed=level.balance.replace(/^Duy trì /,"");
  const rank=mine("Hạng tài khoản"),club=mine("Hạng VinClub"),balance=mine("Số dư");
  const met=(c:EarnUpgradeCondition|undefined,fallback:boolean)=>owned||(isNext&&c?c.met:fallback);
  return [
    {key:"rank",text:level.rankIndex?`Hạng tài xế ${rankNeed}`:`Tài xế ${rankNeed}`,met:met(rank,rank!=null&&ACCOUNT_RANKS.indexOf(rank.value)>=level.rankIndex)},
    {key:"club",text:club?.value??"Hạng VinClub",met:met(club,false)},
    {key:"balance",text:balanceNeed?`Số dư ${balanceNeed}`:"Không yêu cầu số dư",met:met(balance,balance!=null&&money(balance.value)>=money(balanceNeed))},
  ];
}
function EarnTierPanel({level,current,upgrade}:{level:EarnBenefit;current:EarnBenefit;upgrade:readonly EarnUpgradeCondition[]}){
  const conds=tierConditions(level,current,upgrade);
  return <section className="ets-tier" aria-live="polite" aria-label={`Điều kiện hạng ${level.name}`}>
    <div className="ets-tier-head"><span><b>Hạng {level.name} · {level.rate}%/năm</b>{/* user 02/12 "bỏ text này": bỏ dòng phụ dưới tên hạng */}</span></div>
    <ul className="ets-conds">{conds.map(c=><li key={c.key} data-met={c.met||undefined}>
      <CheckCircle2 size={20} aria-label={c.met?"Đã đạt":"Chưa đạt"}/><span>{c.text}</span></li>)}</ul>
  </section>;
}

/** user 27/11 "animation số ngày, cho số ngày 90 chạy số": đếm 0 → to (ease-out ~1,2s), tôn trọng reduced-motion */
export function CountUp({to,ms=1200}:{to:number;ms?:number}){
  const [v,setV]=useState(to);const raf=useRef(0);
  useEffect(()=>{if(typeof window==="undefined"||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches){setV(to);return}
    const t0=performance.now();setV(0);const tick=(t:number)=>{const k=Math.min(1,(t-t0)/ms);setV(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)raf.current=requestAnimationFrame(tick)};raf.current=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf.current)},[to,ms]);
  return <span className="count-up" style={{fontVariantNumeric:"tabular-nums"}}>{v}</span>;
}
