"use client"

import { useLiquidGlass } from "@vsp/design-system/react-dom/liquid-glass"
import * as React from 'react'
import {useRouter,useSearchParams} from '@registry/lib/preview-navigation'
import {useWalletPreviewTheme} from '@core-app/(vsp)/core-wallet/_preview-theme'
import {Header} from '@vsp/design-system/components/composite/header/header'
import { WalletIconButton as IconButton } from '@vsp/design-system/components/base/icon-button/wallet-icon-button'
import { WalletSection as Section } from '@vsp/design-system/components/composite/section/section'
import {ItemListItem} from '@vsp/design-system/components/composite/item-list/item-list'
import {Button} from '@vsp/design-system/components/base/button/button'
import { WalletTextButton as TextButton } from '@vsp/design-system/components/base/text-button/text-button'
import {FixedBottom} from '@vsp/design-system/components/composite/fixed-bottom/fixed-bottom'
import {BottomSheet} from '@vsp/design-system/components/composite/bottom-sheet/bottom-sheet'
import {SheetHeader} from '@vsp/design-system/components/composite/sheet-header/sheet-header'
import {Checkbox} from '@vsp/design-system/components/base/checkbox/checkbox'
import {TextField} from '@vsp/design-system/components/composite/text-field/text-field'
import { WalletDialog as Dialog } from '@vsp/design-system/components/composite/dialog/dialog'
import { WalletFeedbackState as FeedbackState } from '@vsp/design-system/components/composite/feedback-state/feedback-state'
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import {VisualArtwork,type VisualKey} from '@vsp/design-system/components/composite/visual-artwork/visual-artwork'
import { WalletButtonGroup as ButtonGroup } from '@vsp/design-system/components/composite/button-group/button-group'
import { Toggle } from '@vsp/design-system/components/base/toggle/toggle'
import {SYSTEM_ERRORS,systemErrorOf,type SystemErrorKind} from '@core-app/(vsp)/core-wallet/flows/_system-errors'
import {GOALS,parseLevel,resolveGoal,nextRequiredStep,safeDestination,type WalletLevel} from './vinclub-policy'
import css from './vinclub-flow.module.css'
import {BrandGraphic,type GraphicName} from './brand-graphic'
const RIVE=new Set<string>(['pending','failed','unsupported','complete','bank'])
import {WalletUnpackWelcome} from './wallet-unpack/WalletUnpackWelcome'
import {CardRise} from './card-rise'
import {GoldStack} from './gold-stack'
import {FaceScan} from './face-scan'
import {ProhibitedRulesBox} from './prohibited-rules'
import {HugeiconsIcon} from '@hugeicons/react'
import {Wallet01Icon,ArrowDataTransferHorizontalIcon,Coins01Icon,CheckmarkCircle02Icon,Loading03Icon,CustomerSupportIcon} from '@hugeicons/core-free-icons'

// Screens compose DLS controls. Capture/NFC/face retain the shared source experience.
// user 2026-11-23: màn hướng dẫn eKYC dùng đúng màn story của bản gốc (littlezeroes/vinclub-prototype), không tự dựng danh sách.
/* user 2026-11-25 "card đen hướng dẫn + hình đâu rồi": eKYC hướng dẫn dùng lại màn dùng chung có card story. */
const SHARED_STEPS=new Set(['verification','rules','front','review-front','back','review-back','nfc','info','face','napas','napas-card'])
const BANKS=[['Techcombank','techcombank'],['Vietcombank','vietcombank'],['VietinBank','vietinbank'],['BIDV','bidv'],['MB Bank','mbbank'],['ACB','acb'],['Sacombank','sacombank']]
/* Huy 10/12: copy rút gọn từ "Thanh toán liền mạch / Sinh lời tự động / Minh bạch giao dịch"; badge là liquid glass khúc xạ như GlassBar (useLiquidGlass). */
const INTRO_BADGES=[{title:'Thanh toán liền mạch',body:'Nhanh, an toàn'},{title:'Sinh lời tự động',body:'Đến 5,25%/năm'},{title:'Minh bạch giao dịch',body:'Theo dõi dễ dàng'}]
/* Huy 15/12 "content lấy trên này" (Figma VSP x GSM, thẻ lợi ích màn kích hoạt): GSM dùng đúng chữ Figma; VinClub giữ bản rút gọn. */
/* Huy 15/12 GSM (Figma 40042312:267037 "Auto payment"): thẻ Bật thanh toán tự động cho LPBank — tiêu đề, mô tả, link giải thích, toggle bên phải. */
function GsmAutoPay(){
  /* Huy 15/12 "thiếu các hành vi": link mở sheet giải thích; tắt toggle hỏi lại trước khi tắt; bật lại thì bật ngay. */
  const [on,setOn]=React.useState(true)
  const [info,setInfo]=React.useState(false)
  const [askOff,setAskOff]=React.useState(false)
  return <div className={css.autoPay}>
    <div className={css.autoPayText}>
      <p className="vp-type-title-xs">Bật thanh toán tự động cho LPBank</p>
      <p className="vp-type-body-xs text-foreground-secondary">Sử dụng tài khoản ngân hàng này để thanh toán khi số dư tài khoản chính không đủ.</p>
      <TextButton size="20" className={`self-start ${css.autoPayLink}`} onClick={()=>setInfo(true)}>Thanh toán tự động là gì?</TextButton>
    </div>
    <Toggle checked={on} onChange={next=>next?setOn(true):setAskOff(true)} aria-label="Bật thanh toán tự động cho LPBank"/>
    <BottomSheet showGrabber={false} open={info} onClose={()=>setInfo(false)} aria-label="Thanh toán tự động" header={<SheetHeader type="full" leftIcon="close" onLeftPress={()=>setInfo(false)} title="Thanh toán tự động"/>}>
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-lg)]">
        <p className="vp-type-body-m">Khi số dư ví VinPay không đủ để thanh toán, VinPay tự động trừ phần còn thiếu từ tài khoản LPBank đã liên kết. Bạn không cần nạp tiền trước.</p>
        <ul className="vp-type-body-s text-foreground-secondary list-disc pl-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-xs)]">
          <li>Chỉ dùng khi số dư ví không đủ.</li>
          <li>Mỗi lần trừ tiền đều có thông báo và hiện trong Lịch sử giao dịch.</li>
          <li>Có thể tắt bất cứ lúc nào trong Cài đặt ví.</li>
        </ul>
        <Button className="w-full" size="48" onClick={()=>setInfo(false)}>Đã hiểu</Button>
      </div>
    </BottomSheet>
    <Dialog open={askOff} title="Tắt thanh toán tự động?" description="Khi số dư ví không đủ, giao dịch sẽ không được thanh toán từ tài khoản LPBank." layout="horizontal" primaryLabel="Tắt" secondaryLabel="Giữ lại" onClose={()=>setAskOff(false)} footerProps={{primaryProps:{onClick:()=>{setOn(false);setAskOff(false)}},secondaryProps:{onClick:()=>setAskOff(false)}}}/>
  </div>
}
const GSM_INTRO_BADGES=[{title:'Thanh toán liền mạch',body:'Nhanh chóng, an toàn'},{title:'Sinh lời',body:'Đến 5,25%/năm'},{title:'Minh bạch giao dịch',body:'Tra cứu dễ dàng'}] /* Huy 15/12 "chữ dài quá viết ngắn lại", "Túi sinh lời -> Sinh lời" */
function IntroBadge({title:baseTitle,body:baseBody,index}:{title:string;body:string;index:number}){
  const [gsm,setGsm]=React.useState(false)
  React.useEffect(()=>{setGsm(new URLSearchParams(window.location.search).get('brand')==='gsm'||document.documentElement.dataset.brand==='gsm')},[])
  const {title,body}=gsm&&GSM_INTRO_BADGES[index]?GSM_INTRO_BADGES[index]:{title:baseTitle,body:baseBody}
  const ref=React.useRef<HTMLDivElement>(null)
  const glass=useLiquidGlass(ref,{scale:40,band:14,blur:1,rimOpacity:.25}) /* Huy 10/12 "glass xấu border nặng": viền sáng mảnh nhẹ */
  return <div ref={ref} className={css.tplBadge} data-i={index} data-liquid-glass={glass.active?'refraction':'fallback'} style={{'--glass-lens':`url(#${glass.id})`} as React.CSSProperties}>
    <svg width="0" height="0" aria-hidden="true" focusable="false" className={css.tplBadgeDefs}><defs>{glass.filter}</defs></svg>
    <span className={`vp-type-body-s ${css.tplBadgeTitle}`}>{title}</span><span className={`vp-type-body-xs ${css.tplBadgeBody}`}>{body}</span>
  </div>
}
const PREVIOUS:Record<string,string>={opened:'intro',verification:'intro',verified:'info',banks:'verified',bank:'banks',otp:'bank',failed:'verification',pending:'verification',unsupported:'nfc'}
/* review 30/11 v.minhcnd2 A-failed: lý do reject eKYC → nội dung màn thất bại. Nguồn: PRD "Xác thực người dùng (eKYC)" V-Smart Pay,
   mục eKYC Service Error Code Mapping (bản VN). Chỉ lấy mã kết thúc hồ sơ (nút "Bắt đầu lại eKYC" / "Đã hiểu"); final = không cho thử lại.
   Áp cho kênh VinClub chờ BA xác nhận. */
/* review 01/12 v.tramptn11 A-unsupported (a40dad4e): MỘT màn báo lỗi chung, tiêu đề + nội dung theo mã lỗi; 2 kịch bản nút:
   (1) 1 CTA "Xác thực lại" — lỗi hồ sơ, phải làm lại eKYC; (2) 2 CTA "Thử lại / Về trang chủ" — lỗi hệ thống / tạm thời.
   Nội dung lấy từ PRD eKYC Error Code Mapping; tiêu đề ngắn là đề xuất, chờ BA. final = không cho làm lại (chưa đủ tuổi). */
type Reject={title:string;detail:string;cta:'reverify'|'retry'|'final'}
const REJECT_REASONS:Record<string,Reject>={
 'card-expired':{title:'Giấy tờ đã hết hạn',detail:'CCCD của bạn đã hết hạn. Vui lòng sử dụng giấy tờ còn hiệu lực hoặc cập nhật lại giấy tờ mới để tiếp tục.',cta:'reverify'},/* EKYC_CARD_EXPIRED */
 'underage':{title:'Chưa đủ tuổi đăng ký',detail:'Không đủ điều kiện độ tuổi đăng ký.',cta:'final'},/* EKYC_AGE_REQUIREMENT_NOT_MET */
 'face-mismatch':{title:'Khuôn mặt chưa khớp',detail:'Khuôn mặt không trùng khớp với dữ liệu. Vui lòng chụp lại rõ hơn',cta:'reverify'},/* EKYC_FACE_NFC_MISMATCH */
 'tampering':{title:'Giấy tờ chưa hợp lệ',detail:'Hệ thống phát hiện dấu hiệu chỉnh sửa/giả mạo CCCD. Vui lòng chụp lại.',cta:'reverify'},/* EKYC_TAMPERING_DETECTED */
 'document-exists':{title:'Giấy tờ đã được đăng ký',detail:'CCCD này đã được đăng ký trước đó. Vui lòng thực hiện lại với CCCD khác.',cta:'reverify'},/* EKYC_DOCUMENT_ALREADY_EXISTS */
 'max-retry':{title:'Đã thử quá số lần cho phép',detail:'Bạn đã thử quá số lần cho phép. Vui lòng bắt đầu lại.',cta:'reverify'},/* EKYC_MAX_RETRY_EXCEEDED */
 'system':{title:'Đã có lỗi xảy ra',detail:'Hệ thống đang gián đoạn nên chưa xác thực được. Vui lòng thử lại sau ít phút.',cta:'retry'},/* lỗi hệ thống / timeout — kịch bản 2 CTA */
}
/* user 02/12 "thêm các corner case vào 1 page riêng" — nội dung theo Figma k8O71 "GSM Onboarding - Corner Cases" (40028506:197700),
   đổi "V-Smart" → "ví VinPay" cho kênh VinClub; hotline/email CSKH theo app. Hình: /driver-care/activation/corner/*.webp (Codex, docs/imagegen/onboarding-corner-v1.md). */
/** Màn kết quả cuối luồng: header dùng X (đóng luồng), không dùng mũi tên back. */
const RESULT_STEPS=new Set(['blocked','pending','bank-waiting','unsupported','wallet-locked','failed','face-failed'])
type Corner={art:'device-blocked'|'account-blocked'|'app-update';title:string;detail:string;cta:string;support?:boolean}
const CORNERS:Record<string,Corner>={
 'device-root':{art:'device-blocked',title:'Không thể sử dụng trên thiết bị này',detail:'Ví VinPay không hỗ trợ thiết bị đã jailbreak hoặc root để đảm bảo an toàn cho tài khoản và giao dịch của bạn.',cta:'Đã hiểu'},
 'device-emulator':{art:'device-blocked',title:'Thiết bị không hợp lệ',detail:'Vì lý do bảo mật, ví VinPay không hoạt động trên thiết bị giả lập, máy ảo hoặc môi trường kiểm thử.',cta:'Đã hiểu'},
 'device-devmode':{art:'device-blocked',title:'Thiết bị không hợp lệ',detail:'Vui lòng tắt Chế độ nhà phát triển hoặc Gỡ lỗi trước khi sử dụng ví VinPay.',cta:'Đã hiểu'},
 'device-limit':{art:'device-blocked',title:'Vượt giới hạn thiết bị cho phép',detail:'Vui lòng đăng xuất khỏi các thiết bị cũ hoặc không còn sử dụng để tiếp tục.',cta:'Đã hiểu'},
 'app-tampered':{art:'app-update',title:'Ứng dụng không an toàn',detail:'Ứng dụng có dấu hiệu bị chỉnh sửa hoặc can thiệp. Vui lòng gỡ bản cài hiện tại và cài đặt từ kho ứng dụng chính thức.',cta:'Cập nhật ngay'},
 'app-force-update':{art:'app-update',title:'Đã có phiên bản mới',detail:'Vui lòng cập nhật lên phiên bản mới nhất để tiếp tục sử dụng ví VinPay.',cta:'Cập nhật ngay'},
 'act-invalid':{art:'account-blocked',title:'Chưa thể kích hoạt tài khoản',detail:'Thông tin đăng ký của bạn có thể chưa đáp ứng điều kiện kích hoạt và cần được kiểm tra thêm.',cta:'Đã hiểu',support:true},
 'act-aml':{art:'account-blocked',title:'Chưa thể kích hoạt tài khoản',detail:'Thông tin đăng ký của bạn có thể chưa đáp ứng điều kiện kích hoạt và cần được kiểm tra thêm.',cta:'Đã hiểu',support:true},
 'act-dispute':{art:'account-blocked',title:'Chưa thể kích hoạt tài khoản',detail:'Thông tin đăng ký của bạn có thể chưa đáp ứng điều kiện kích hoạt và cần được kiểm tra thêm.',cta:'Đã hiểu',support:true},
 'act-compromised':{art:'account-blocked',title:'Chưa thể kích hoạt tài khoản',detail:'Thông tin đăng ký của bạn có thể chưa đáp ứng điều kiện kích hoạt và cần được kiểm tra thêm.',cta:'Đã hiểu',support:true},
 'act-duplicate':{art:'account-blocked',title:'Không thể kích hoạt tài khoản',detail:'Tài khoản của bạn đang có liên kết với một tài khoản khác.',cta:'Đã hiểu',support:true},
 'act-unknown':{art:'account-blocked',title:'Tạm thời chưa thể truy cập',detail:'Xin lỗi, bạn chưa thể truy cập lúc này. Vui lòng thử lại sau.',cta:'Đã hiểu'},
 'cccd-expired':{art:'account-blocked',title:'Căn cước của bạn đã hết hạn',detail:'Để tránh gián đoạn quá trình sử dụng, bạn vui lòng cập nhật thông tin để tiếp tục sử dụng tính năng.',cta:'Cập nhật ngay'},
}
const TERMS=['Tôi đã đọc và đồng ý với Điều khoản và Điều kiện sử dụng ví VinPay.','Tôi đã đọc và đồng ý với Điều khoản dịch vụ Liên kết thanh toán.']
const TERM_NAMES=['Điều khoản và Điều kiện sử dụng ví VinPay','Điều khoản dịch vụ Liên kết thanh toán']
function Check({checked,onChange,children,label}:{checked:boolean;onChange:(checked:boolean)=>void;children:React.ReactNode;label:string}) {
 const id=React.useId();return <div className={css.consent}><Checkbox id={id} highContrast checked={checked} onChange={onChange} aria-label={label}/><label htmlFor={id} className="vp-type-body-xs">{children}</label></div>
}
/* Figma "Consent · Onboarding (redesign)" 40028506:77102 → [Local] fixedBottom · consent (40028561:38212):
 * dòng consent = checkbox DLS + chữ 10/16 semibold; các dòng cách 8px. user 2026-11-25 "dùng sai màu, lấy layout thôi": màu theo VinClub/DS, không theo template. */
function TemplateCheck({checked,onChange,children,label}:{checked:boolean;onChange:(checked:boolean)=>void;children:React.ReactNode;label:string}) {
 const id=React.useId();return <div className={css.tplConsent}><Checkbox id={id} checked={checked} onChange={onChange} aria-label={label}/><label htmlFor={id} className="vp-type-body-xs text-foreground-secondary" /* user 2026-11-25: 10px "nhỏ xíu", 14px "to quá" → 12px */>{children}</label></div>
}
/* user 2026-11-26 "hình xấu, thô, to, không đúng guideline": service icon thư viện VSP (system.json: lưới dịch vụ 44–48px), khớp 3 nút trên ví Tiện ích */
/* review 30/11 (A-intro-consented): lợi ích dạng danh sách có mô tả như màn intro GSM (icon · tên · 1 dòng giải thích), thay 3 icon trơn khó hiểu với người mới */
/* user 03/12 "dùng template GSM Onboarding v2 (title dọc phía dưới), đổi benefit, đổi content, đổi hình hết": 3 lợi ích xếp dọc, mỗi dòng icon · tên · mô tả. */
/* user 04/12: mỗi thẻ bay ra mang đúng lợi ích của thẻ đó */
const USPS=[['service--card','Thanh toán liền mạch','Nhanh chóng, an toàn ngay trong VinClub'],['service--saving-service','Sinh lời mỗi ngày','Tiền nhàn rỗi tự sinh lời mỗi ngày'],['service--withdraw','Chuyển tiền nhanh','Nhanh đến ví và ngân hàng']] as const
/* Tiện ích (VinClub) khi không có returnTo — cùng tham số case A-util-entry, ví đã kích hoạt */
/* Review 30/11 v.minhcnd2 A-success-handoff "Thiếu flow tạo Soft OTP" — Huy 10/12 đổi: không nối Kích hoạt thành công → Smart OTP nữa; Home ví hiện thẻ nhắc
   Kích hoạt Smart OTP (otpReminder=1), bấm thẻ mới vào màn Kích hoạt Smart OTP (F25-S19). ?smartOtp=active = thiết bị đã bật, không nhắc. */
const BANK_LINK_URL='/core-wallet/flows?embedded=1&fit=viewport&flow=F26&state=F26-S01&hostCanvas=sumeria&canvas=host'
/* Nạp tiền ngay ở màn Kích hoạt thành công: màn số tiền Nạp (F01), xong / quay lại thì về ví (exitTo). */
const TOPUP_URL='/core-wallet/flows?embedded=1&fit=viewport&flow=F01&state=F01-S01&hostCanvas=sumeria&canvas=host'
/* user 04/12 "thoát về tiện ích": X ở màn Mở ví về đúng tab Tiện ích chưa kích hoạt (điểm vào, case A-util-entry) */
const ENTRY_URL='/vinclub-home/visual-10?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&walletDesign=noir&wallet=inactive&reviewUtil=&reviewUtilQuery=state%3Dinactive'
const UTILITIES_URL='/ui-templates/sumeria/vsp?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&walletDesign=noir&host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light&previewHostBar=1'
/* user 2026-11-25 "sai rồi coi cho kĩ": khung trạng thái đúng Figma k8O71GbRiiWsL0xG0f1qSh — 40030526:308189 (Đang xác thực),
 * 40030526:306640 (Hoàn tất xác thực), 40042312:267037 (Kích hoạt thành công). Chỉ đổi token màu + illus. */
function StatusLayout({variant,art,title,description,steps,children}:{variant:'verifying'|'verified'|'success';art:React.ReactNode;title:React.ReactNode;description:string;steps?:readonly (readonly [string,boolean])[];children?:React.ReactNode}){
 return <section className={css.st} data-status={variant}>
  <div className={css.stArt}>{art}</div>
  <div className={css.stText}><h1 className="vp-type-title-l">{title}</h1><p className="vp-type-body-m">{description}</p></div>
  {steps&&<ol className={`${css.stCard} bg-sub-primary`} aria-label="Tiến trình kích hoạt">{steps.map(([label,done],i)=><li key={label}>{i>0&&<span className={css.stLine} aria-hidden="true"/>}{/* user 2026-11-25 "sai token": icon Figma vẽ lại bằng currentColor, màu theo token (success / info / border) */}{done?<svg className={css.stDone} width={20} height={20} viewBox="1.5 1.5 9 9" /* Huy 10/12 "ko alignment": cắt viewBox theo nét tròn → mép trái dấu check = mép trái nội dung card */ aria-hidden="true"><g transform="translate(1.5 1.5) scale(.75)"><circle cx="6" cy="6" r="6" fill="currentColor"/><path d="M3.33333 6.33341L5 8.00008L8.66667 4.00008" fill="none" stroke="var(--vp-color-foreground-white)" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"/></g></svg>:<svg className={css.stPending} width={20} height={20} viewBox="3 3 18 18" aria-hidden="true"><circle cx="12" cy="12" r="7.65" fill="none" stroke="var(--vp-color-border-primary)" strokeWidth={2.7}/><path d="M19.65 12C20.3956 12 21.0104 12.6077 20.8989 13.345C20.7609 14.2582 20.4827 15.1474 20.0719 15.9806C19.4613 17.2187 18.5741 18.2998 17.4789 19.1402C16.3836 19.9806 15.1098 20.5577 13.7558 20.8271C12.8447 21.0083 11.9138 21.0469 10.9959 20.9438C10.255 20.8606 9.82706 20.1095 10.02 19.3893V19.3893C10.213 18.6692 10.956 18.2575 11.7008 18.2929C12.2113 18.3172 12.7245 18.2793 13.2291 18.1789C14.1768 17.9904 15.0685 17.5864 15.8352 16.9981C16.6018 16.4099 17.2229 15.6531 17.6503 14.7864C17.8778 14.325 18.0472 13.8391 18.1559 13.3397C18.3145 12.6112 18.9044 12 19.65 12V12Z" fill="currentColor"/></svg>}<span className="vp-type-title-s">{label}</span><span className="sr-only">{done?'Đã xong':'Đang thực hiện'}</span></li>)}</ol>}
  {children&&<div className={css.stExtra}>{children}</div>}
 </section>
}
export function VinClubActivation({step,shared}:{step:string;shared:React.ReactNode}) {
 useWalletPreviewTheme()
 const query=useSearchParams(),router=useRouter(),screen=React.useRef<HTMLElement>(null)
 const [notice,setNotice]=React.useState<string|null>(()=>query.get('notice'))
 const goal=resolveGoal(query.get('goal'),query.get('needLevel')),need=GOALS[goal].level
 // user 2026-11-23 "remove hết visual, chốt thông tin đúng trước": mặc định không hình minh hoạ; ?visuals=1 để xem lại.
 const visuals=query.get('visuals')==='1'
 const level=parseLevel(query.get('walletLevel')),fixture=query.get('state')||'',initial=query.get('onboardingState')
 const [sheet,setSheet]=React.useState<string|null>(initial==='terms'?'terms':initial==='reconsent'?'reconsent':initial==='exit'?'exit':null)
 /* user 2026-11-26 "ko có bước tick consent": state=consented → các ô đồng ý đã tick (chart vẽ bước tick) */
 const [terms,setTerms]=React.useState(()=>['consented','create-network','create-timeout'].includes(query.get('state')??'')?[true,true]:[false,false]),[share,setShare]=React.useState(query.get('shareConsent')==='current')
 const [ready,setReady]=React.useState(false)
 React.useEffect(()=>setReady(true),[])
 const [sharingChecked,setSharingChecked]=React.useState(()=>['consented','create-network','create-timeout'].includes(query.get('state')??''))
 const [identityConsent,setIdentityConsent]=React.useState(false)
 /* review 30/11 (A-verified): ô "chuyển dữ liệu cho VinClub" (không bắt buộc) ở màn Hướng dẫn — chưa đồng ý thì hỏi lại 1 lần ở màn Hoàn tất. Đọc nháp eKYC dùng chung (flow.tsx, key …:vinclub-wallet-v1). */
 const draftKey=`vsp-onboarding-preview:${query.get('brand')||'vsp'}:vinclub-wallet-v1`
 const [upgradeConsent,setUpgradeConsentState]=React.useState(false),[upgradeAtEntry,setUpgradeAtEntry]=React.useState<boolean|null>(null)
 React.useEffect(()=>{let v=false;try{v=!!JSON.parse(sessionStorage.getItem(draftKey)||'{}').vinclubUpgradeConsent}catch{}setUpgradeConsentState(v);setUpgradeAtEntry(v)},[draftKey])
 const setUpgradeConsent=(v:boolean)=>{setUpgradeConsentState(v);try{const d=JSON.parse(sessionStorage.getItem(draftKey)||'{}');sessionStorage.setItem(draftKey,JSON.stringify({...d,vinclubUpgradeConsent:v}))}catch{}}
 const [priorSheet,setPriorSheet]=React.useState<string|null>(null),[doc,setDoc]=React.useState(0)
 const [busy,setBusy]=React.useState(false),[error,setError]=React.useState(fixture==='create-error'?'Chưa mở được ví. Vui lòng thử lại.':fixture==='bank-mismatch'?'Thông tin tài khoản chưa trùng khớp với thông tin xác thực của bạn. Vui lòng kiểm tra lại.':'')
 const [status]=React.useState('')
 const timer=React.useRef<ReturnType<typeof setTimeout>|null>(null)
 /* Review 30/11 v.minhcnd2 A-success-handoff "edge case rớt mạng, timeout, lỗi chung": lỗi khi gọi hệ thống (gửi eKYC ở Đang xác thực, mở ví) = dialog Thử lại / Đóng, câu chữ dùng chung core-wallet (_system-errors).
    ?state=network|timeout|system ở identity-check; ?state=create-network|create-timeout ở mở ví (lỗi chung mở ví giữ A-create-error). Thử lại = gọi lại, bản xem thử coi như thành công. */
 const createSys=fixture.startsWith('create-')?systemErrorOf(fixture.slice(7)):null
 const [sysErr,setSysErr]=React.useState<SystemErrorKind|null>(()=>step==='identity-check'?systemErrorOf(fixture):step==='intro'?createSys:null)
 const sysRetried=React.useRef(false)
 const bank=query.get('bank')==='NAPAS'?['ngân hàng phát hành thẻ','napas']:BANKS.find(([name])=>name===query.get('bank'))??BANKS[0]
 /* user 2026-11-25 "onboarding phải nêu được benefit, các bước ở màn sau". Nguồn: PRD v0.6 mục 6.3 (phạm vi tính năng), mục 4 (nỗi đau: phải tải app khác). */
 const BENEFITS=[[Wallet01Icon,'balance','Xem số dư và lịch sử giao dịch','Ngay trên VinClub, không cần tải thêm ứng dụng.'],[ArrowDataTransferHorizontalIcon,'transfer','Chuyển tiền, nạp/rút, thanh toán QR','Với tài khoản ngân hàng chính chủ.'],[Coins01Icon,'earn','Sinh lời và vay tiêu dùng','Dùng khi bạn cần.']] as const
 const steps=[['Mở ví','Liên kết ví với tài khoản VinClub.'],...(need>=2?[['Xác thực','Căn cước gắn chip, điện thoại có NFC.']]:[]),...(need===3?[['Ngân hàng','Tài khoản ngân hàng chính chủ.']]:[])]
 const go=React.useCallback((next:string,extra:Record<string,string>={})=>{
  const p=new URLSearchParams(query.toString());for(const key of ['state','storyStep','onboardingState'])p.delete(key)
  p.set('channel','vinclub');p.set('goal',goal);p.set('needLevel',String(need));if(share)p.set('shareConsent','current')
  for(const [key,value]of Object.entries(extra))p.set(key,value)
  /* user 10/12 "sai rồi có phải màn này đâu … outdate": bước Liên kết ngân hàng dùng luồng Liên kết ngân hàng hiện hành (F26), không dùng danh sách ngân hàng cũ của onboarding.
     Liên kết xong F26 mở returnTo = màn Kích hoạt thành công. */
  if(next==='banks'){p.set('walletLevel','3');p.set('linkedBank','1');router.push(`${BANK_LINK_URL}&brand=${query.get('brand')??'vsp'}&returnTo=${encodeURIComponent('/driver-care/activate/success?'+p)}`);return}
  router.push('/driver-care/activate'+(next==='intro'?'':'/'+next)+'?'+p)
 },[query,router,goal,need,share])
 /* user 10/12 "outdate": link cũ tới các bước ngân hàng / OTP riêng của onboarding chuyển sang luồng F26 */
 React.useEffect(()=>{if(['banks','bank','otp','napas','napas-card'].includes(step))go('banks')},[step,go])
 const parentEvent=(type:string,detail:Record<string,unknown>={})=>{
  if(window.parent===window)return
  let origin=location.origin;try{origin=new URL(document.referrer).origin}catch{}
  window.parent.postMessage({type,...detail},origin)
 }
 const exit=()=>{const target=safeDestination(query.get('entry'));if(target)router.push(target);else if(window.parent!==window)parentEvent('vsp-activation-close');else router.push('/core-wallet')}
 const finish=(completed:WalletLevel)=>{
  parentEvent('vsp-activation-complete',{level:completed,target:goal})
  const target=safeDestination(query.get('returnTo'))??GOALS[goal].destination
  router.push(target+(target.includes('?')?'&':'?')+'brand='+(query.get('brand')??'vsp'))
 }
 const continueExisting=()=>{if(initial==='reconsent'&&!share){setSheet('reconsent');return}const next=nextRequiredStep(level,need);if(next==='complete')finish(level);else if(next==='intro')setSheet('terms');else go(next)}
 const createWallet=()=>{if(busy||!terms.every(Boolean)||(!share&&!sharingChecked))return;setBusy(true);setError('');timer.current=setTimeout(()=>{
  if(fixture==='create-error'){setBusy(false);setError('Chưa mở được ví. Vui lòng thử lại.');return}
  if(createSys&&!sysRetried.current){setBusy(false);setSysErr(createSys);return}
  /* Huy 15/12 "flow click smooth": giữ sheet + nút đang tải tới khi màn kế hiện; trước đóng sheet trước → lộ lại màn giới thiệu ~1s (minh hoạ chạy lại) rồi mới sang bước sau */
  const external=query.get('externalLevel');if(external==='2'||external==='3')go('existing-face',{facePurpose:'link',shareConsent:'current'});else if(external==='4')go('verification',{walletLevel:'4',shareConsent:'current'})/* user 27/11: ví có sẵn Lv4 — đồng ý xong vào thẳng Bạn cần xác thực lại tài khoản */;else{/* user 2026-11-25 IA: còn bước thì đi thẳng, không chèn màn "Đã mở ví" — màn Mở ví đã liệt kê các bước */const nx=nextRequiredStep(0,need);go(nx==='complete'?'opened':nx,{walletLevel:'0',shareConsent:'current'})}
 },500)}
 React.useEffect(()=>{if(step!=='identity-check'||fixture==='checking'||sysErr)return;const t=setTimeout(()=>go(fixture==='fail'?'failed':fixture==='pending'?'pending':'verified',{walletLevel:query.get('linkedBank')==='1'?'3':'2'}),3000 /* Huy 10/12 "chạy chưa hết" rồi "nhanh hơn": đủ một vòng face scan (CYCLE 2,6s) rồi mới sang bước sau */);return()=>clearTimeout(t)},[step,go,fixture,query,sysErr])
 // PRD US04-AC03/AC04: ví đã có thì vào thẳng bước còn thiếu (hoặc mở tính năng), không qua màn giới thiệu.
 React.useEffect(()=>{if(step==='intro'&&level!=='none'&&initial!=='reconsent'&&!initial)continueExisting()},[]) // eslint-disable-line react-hooks/exhaustive-deps
 React.useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 React.useLayoutEffect(()=>{const root=screen.current,dock=root?.querySelector<HTMLElement>('[data-slot="fixed-bottom"]');if(!root||!dock)return;const measure=()=>root.style.setProperty('--onboarding-footer',dock.offsetHeight+'px') /* offsetHeight không bị scale khi chart zoom → chữ không bị khối đồng ý che */;const observer=new ResizeObserver(measure);observer.observe(dock);measure();return()=>observer.disconnect()},[step])
 React.useEffect(()=>{parentEvent('vsp-activation-step',{step,url:location.href});const h=screen.current?.querySelector<HTMLElement>('h1,h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}},[step])
 // These steps use exactly the camera and document UI already shared by the app.
 if(SHARED_STEPS.has(step)||step==='existing-face'||step==='device-face')return visuals?shared:<div className={css.noVisuals}>{shared}</div>
 const full=goal==='activate'
 const reconsentPending=initial==='reconsent'&&!share
 const title=step==='intro'&&reconsentPending?'Cập nhật điều khoản':step==='intro'?(level==='none'?(full?'Kích hoạt ví VinPay':'Mở ví VinPay'):nextRequiredStep(level,need)==='complete'?'Ví của bạn đã sẵn sàng':nextRequiredStep(level,need)==='banks'?'Liên kết ngân hàng':level===4?'Xác thực lại':'Xác thực tài khoản'):step==='verification'?(level===4?'Xác thực lại':'Xác thực tài khoản'):step==='banks'?'Liên kết ngân hàng':step==='bank'?`Liên kết ${bank[0]}`:undefined
 const description=step==='intro'&&reconsentPending?'Đồng ý phiên bản điều khoản mới để tiếp tục dùng ví VinPay.':step==='intro'?(nextRequiredStep(level,need)==='complete'?`Bạn đã có thể sử dụng ${GOALS[goal].label}.`:level==='none'?(full?'Dùng đầy đủ ví VinPay ngay trên VinClub.':need===0?'Ví VinPay ngay trên VinClub.':`Mở ví để sử dụng ${GOALS[goal].label} ngay trên VinClub.`):`Hoàn tất ${nextRequiredStep(level,need)==='banks'?'liên kết ngân hàng':'xác thực tài khoản'} để sử dụng ${GOALS[goal].label}.`):step==='verification'?(level===4?'Giấy tờ tùy thân đã hết hạn. Xác thực lại để tiếp tục dùng ví.':need===3?`Còn 2 bước: xác thực tài khoản, rồi liên kết ngân hàng để sử dụng ${GOALS[goal].label}.`:`Còn 1 bước: xác thực tài khoản để sử dụng ${GOALS[goal].label}.`):step==='banks'?`Liên kết tài khoản ngân hàng chính chủ để sử dụng ${GOALS[goal].label}.`:undefined
 const dismissSheet=()=>{if(busy)return;if(sheet==='privacy'||sheet==='doc'){setSheet(priorSheet);return}if(sheet==='reconsent'||sheet==='terms'){exit();return}setSheet(null)}
 const back=()=>{if(step==='intro'&&template){/* ws-tien-ich 04/12: mở trong overlay của Home (iframe + có entry) → báo Home đóng overlay, không mở lồng màn chào; trang riêng / chart Engine → về tab Tiện ích */if(window.parent!==window&&query.get('entry')){parentEvent('vsp-activation-close');return}router.push(safeDestination(query.get('entry'))??ENTRY_URL);return}if(step==='intro'||step==='success'||step==='banks')setSheet('exit');else go(PREVIOUS[step]??'intro')}
 const footer=(node?:React.ReactNode)=><FixedBottom showHomeIndicator className={css.footer}>{node}</FixedBottom>
 /* user 2026-11-25 "bổ sung hình cho các state còn lại": màn kết quả luôn có hình (visual system đã duyệt). */
 /* user 2026-11-25 "đang xác thực là animation, xem source cũ": trạng thái dùng hình động Rive của luồng kích hoạt (BrandGraphic,
    graphics-library-v4) như flow.tsx cũ; chỉ màn không có bản Rive mới dùng ảnh visual system. 120px ("illus quá to"). */
 const resultWith=(art:React.ReactNode,heading:string,detail:string)=><section className={css.result}><FeedbackState variant="status" icon={art} title={heading} description={detail}/></section>
 const result=(asset:VisualKey|GraphicName,heading:string,detail:string)=><section className={css.result}><FeedbackState variant="status" icon={RIVE.has(asset)?<BrandGraphic name={asset as GraphicName} className={css.resultArt} paused={sheet!==null}/>:<VisualArtwork asset={asset as VisualKey} size={200}/>} title={heading} description={detail}/></section>
 const privacy=<TextButton size="20" onClick={()=>{setPriorSheet(sheet);setSheet('privacy')}} className="text-foreground-secondary">Chính sách bảo vệ dữ liệu cá nhân</TextButton>
 const privacyNotice=<p className="vp-type-body-xs text-foreground-secondary pt-[var(--vp-space-stack-lg)]">Công ty VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập {/* user 2026-11-25: link cùng cỡ chữ với câu, màu + độ đậm của DS TextButton secondary (foregroundInfo) */}<TextButton size="20" {...({variant:'secondary'} as object)} onClick={()=>{setPriorSheet(sheet);setSheet('privacy')}} className="inline h-auto whitespace-normal vp-type-body-xs !font-[var(--vp-font-weight-semibold)]">Chính Sách Bảo Vệ Dữ Liệu Cá Nhân</TextButton>.</p>
 let content:React.ReactNode,action:React.ReactNode
 const inlineTerms=level==='none'&&initial!=='reconsent'&&nextRequiredStep(level,need)==='intro'
 /* user 2026-11-25 "phải theo các template này cho onboarding": Figma 40028564:70568 (nội dung) + 40028561:38212 (đáy consent). Ảnh gen bằng Codex. */
 const template=step==='intro'&&inlineTerms
 if(template){
  content=<div className={css.tplBody}>{/* user 03/12 "màn onboarding làm lại out of the box": sân khấu trên = minh hoạ lớn + 3 thẻ lợi ích kính trôi quanh hình (lợi ích nằm trên hình, không chiếm chỗ chữ);
   tấm nền trắng bo góc trượt lên ôm tiêu đề → đồng ý → nút, nên khối chữ và đồng ý thoáng. */}<div className={css.tplStage}>{/* user 03/12 "UI cái ví cho onboarding, không để bank, nền tối như Tiện ích": minh hoạ = chính ví Tiện ích (3 thẻ nảy lên khỏi ví), tham khảo Mobbin Trust Wallet / How We Feel */}{/* Huy 10/12 ref exploded chip "làm cái này đi animation": 4 lớp (khối vàng logo V kính 3D, tấm kính mạch, vòng sáng, đế chip vân tay) tách ra rồi ghép lại; ảnh Codex tách lớp, docs/imagegen/activate-stack-v1.md */}<GoldStack className={css.tplStack}>{/* Huy 10/12 "các lớp dưới đại diện Thanh toán, Sinh lời, Minh bạch giao dịch — animation lần lượt theo các layer": badge i gắn lớp i+2, hiện lần lượt khi khối tách */}{INTRO_BADGES.map((b,i)=><IntroBadge key={b.title} {...b} index={i}/>)}</GoldStack></div><div className={css.tplPanel}>{query.get('brand')==='gsm'?<>{/* Huy 15/12 GSM "2 text nó size ngược rồi phương thức phải là chính": dòng nhỏ Kích hoạt VinPay ở trên, tiêu đề chính = Phương thức thanh toán chính thức của Green SM */}<p className={`vp-type-body-m ${css.tplSub}`}>Kích hoạt VinPay</p><h1 className={`vp-type-title-xl ${css.tplTitle}`}>Phương thức thanh toán chính thức của Green SM</h1></>:<h1 className={`vp-type-title-xl ${css.tplTitle}`} /* user 04/12 "mất cái title kích hoạt ví VinPay rồi", "to lên" */>Kích hoạt ví VinPay</h1>}{error&&<InformMessage hierarchy="error" body={error}/>}{/* user 04/12 "consent bay lên sheet": khối đồng ý nằm trong tấm trắng, đáy chỉ còn nút */}{query.get('brand')==='gsm'?null/* Huy 15/12 GSM "bỏ vào sheet": 3 ô đồng ý nằm trong sheet mở từ Kích hoạt ngay */:<div className={css.tplConsents}>{/* user 03/12 "consent không chen chúc quá mức có thể" (tham khảo Mobbin Satispay/Nutmeg): 2 điều khoản dịch vụ gộp 1 ô; đồng ý chia sẻ dữ liệu giữ ô riêng (NĐ 13: đồng ý dữ liệu cá nhân tách bạch). */}<TemplateCheck checked={terms.every(Boolean)} onChange={v=>setTerms(old=>old.map(()=>v))} label="Đồng ý điều khoản">Tôi đồng ý với Điều khoản và Điều kiện. {/* user 04/12 "đổi text Đồng ý điều khoản điều kiện" */}</TemplateCheck>{!share&&<TemplateCheck checked={sharingChecked} onChange={setSharingChecked} label="Đồng ý chia sẻ dữ liệu mở ví">Tôi đồng ý để VinClub chia sẻ số điện thoại và mã hội viên với VinPay để mở và liên kết ví.</TemplateCheck>}<p className="vp-type-body-xs text-foreground-secondary">Công ty VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập <TextButton size="20" onClick={()=>{setPriorSheet(sheet);setSheet('privacy')}} {...({variant:'secondary'} as object)} className="inline h-auto whitespace-normal vp-type-body-xs !font-[var(--vp-font-weight-semibold)]">Chính Sách Bảo Vệ Dữ Liệu Cá Nhân</TextButton>.</p></div>}</div></div>
  action=query.get('brand')==='gsm'?<div className={`${css.tplFooter} flex flex-col gap-[var(--vp-space-stack-md)]`}>{/* Figma VSP x GSM 40045594:662531: câu chính sách sát trên nút, nút Kích hoạt ngay mở sheet đồng ý (Huy 15/12 "click Kích hoạt ngay -> sheet Đồng ý và tiếp tục") */}<p className="vp-type-body-xs text-foreground-secondary">VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập <TextButton size="20" onClick={()=>{setPriorSheet(sheet);setSheet('privacy')}} {...({variant:'secondary'} as object)} className="inline h-auto whitespace-normal vp-type-body-xs !font-[var(--vp-font-weight-semibold)]">Chính Sách Bảo Vệ Dữ Liệu Cá Nhân</TextButton>.</p><p className="vp-type-caption-s text-foreground-tertiary text-left">Dịch vụ Ví điện tử VinPay do Công ty TNHH Công nghệ và Dịch vụ V-Smart cung cấp và chịu trách nhiệm</p>{/* Huy 15/12 "align left", "nên để lên trên để button ko nhảy": câu đơn vị cung cấp canh trái, nằm trên nút để nút giữ vị trí như các màn khác */}<Button className="w-full" size="48" onClick={()=>setSheet('gsm-consent')}>Kích hoạt ngay</Button></div>:<div className={css.tplFooter}><Button className="w-full" size="48" isLoading={busy} disabled={busy||!terms.every(Boolean)||(!share&&!sharingChecked)} onClick={createWallet}>Đồng ý và mở ví</Button></div>
 }else if(step==='intro'){
  content=<Section variant="page" paddingTop={false}>{visuals&&<div className={css.hero} data-compact={level==='none'&&steps.length>1?'':undefined}><WalletUnpackWelcome autoPlay paused={sheet!==null} frozen={query.get('preview')==='frozen'}/></div>}{level==='none'&&<div className={css.steps} aria-label="Lợi ích ví VinPay">{BENEFITS.map(([icon,,label,detail])=><ItemListItem key={label} label={label} subtitle={detail} prefix={<span className={css.number}><HugeiconsIcon icon={icon} size={20} aria-hidden/></span>}/>)}</div>}{error&&<div className="pt-[var(--vp-space-stack-lg)]"><InformMessage hierarchy="error" body={error}/></div>}</Section>
  /* user 2026-11-23 "gộp luôn làm 1": điều khoản nằm ngay trên màn Mở ví, không sheet.
     user 2026-11-25 "consent đang quá xa": các ô đồng ý nằm cụm cuối màn, ngay trên nút (cùng mẫu màn eKYC), không phải cuộn mới thấy.
     Chính sách BVDLCN: giữ nguyên câu, chỉ có link, không ô tích (PRD D27). */
  action=inlineTerms?<div className={`${css.consentGroup} flex flex-col gap-[var(--vp-space-stack-md)]`}>{TERMS.map((text,index)=><Check key={text} checked={terms[index]} onChange={v=>setTerms(old=>old.map((x,i)=>i===index?v:x))} label={`Đồng ý điều khoản ${index+1}`}>{text}</Check>)}{!share&&<Check checked={sharingChecked} onChange={setSharingChecked} label="Đồng ý chia sẻ dữ liệu mở ví">Tôi đồng ý để VinClub chia sẻ số điện thoại và mã hội viên với VinPay để mở và liên kết ví.</Check>}{/* user 2026-11-25 "câu kia phải giữ nguyên": giữ nguyên văn câu Chính sách BVDLCN */}<div className="[&>p]:pt-0">{privacyNotice}</div><Button className="w-full" size="48" isLoading={busy} disabled={busy||!terms.every(Boolean)||(!share&&!sharingChecked)} onClick={createWallet}>Đồng ý và mở ví</Button></div>:<Button className="w-full" size="48" onClick={continueExisting}>{level==='none'?'Bắt đầu':'Tiếp tục'}</Button>
 }else if(step==='opened'){
  const next=nextRequiredStep(level,need)
  const openedText=next==='complete'?'Ví VinPay đã sẵn sàng để bạn khám phá.':`Ví đã được mở. Tiếp tục ${next==='banks'?'liên kết ngân hàng':'xác thực tài khoản'} để sử dụng ${GOALS[goal].label}.`
  /* user 2026-11-25 "dùng animation giống ví thành công": luôn dùng animation ví mở (source cũ), không ảnh tĩnh */
  /* user 2026-11-26 "screen này sai phải giống screen thành công": cùng bố cục màn Kích hoạt thành công (StatusLayout + 3 thẻ bay lên khỏi ví).
     Ví có sẵn Lv2/Lv3 gắn xong thì hiện tiến trình theo level đang giữ; ví mới Lv0 không có tiến trình. */
  content=<StatusLayout variant="success" art={<CardRise frozen={query.get('preview')==='frozen'}/>} title="Đã mở ví VinPay" description={openedText} steps={level===2||level===3?[['Xác thực tài khoản',true],['Liên kết ngân hàng',level===3]]:undefined}/>
  action=<Button className="w-full" size="48" onClick={()=>next==='complete'?finish(level):go(next)}>{next==='complete'?(need===0?'Vào ví':'Bắt đầu trải nghiệm'):'Tiếp tục'}</Button>
 }else if(step==='verification'){
  content=<Section variant="page" paddingTop={false}>{/* user 2026-11-25: bỏ hình minh hoạ để 3 bước, câu chính sách và ô đồng ý hiện đủ một màn */}<div className={css.steps}>{[['Chụp căn cước','Chụp rõ mặt trước và mặt sau.'],['Đọc chip NFC','Dùng điện thoại hỗ trợ NFC.'],['Xác thực khuôn mặt','Đối chiếu với thông tin căn cước.']].map(([label,detail],index)=><ItemListItem key={label} label={label} subtitle={detail} prefix={<span className={css.number}>{index+1}</span>}/>)}</div><p className="vp-type-body-s text-foreground-secondary mt-[var(--vp-space-stack-lg)]">VinClub và VinPay xác thực thông tin theo phạm vi bạn đồng ý chia sẻ.</p></Section>
  action=<div className={`${css.consentGroup} flex flex-col gap-[var(--vp-space-stack-md)]`}><div className="[&>p]:pt-0">{privacyNotice}</div><Check checked={identityConsent} onChange={setIdentityConsent} label="Đồng ý chia sẻ dữ liệu eKYC">Tôi đồng ý để VinClub chia sẻ thông tin căn cước, dữ liệu chip và ảnh khuôn mặt cho VinPay để xác thực tài khoản.</Check><Button className="w-full" disabled={!identityConsent} size="48" onClick={()=>go('front')}>Xác thực ngay</Button></div>
 }else if(step==='identity-check'){
  /* user 2026-11-25: theo Figma k8O71GbRiiWsL0xG0f1qSh 40030526:308189 — GIF quét mặt 200px, không nút, không quay lại */
  content=<StatusLayout variant="verifying" art={/* user 2026-11-26 "hình xấu, làm lại hightech, đúng style chung": dùng hình khuôn mặt kính bạc + góc quét của bước 3 hướng dẫn eKYC (BrandGraphic face), thay GIF nét đen */<FaceScan/>} title="Đang xác thực" description="Vui lòng chờ trong giây lát" /* Huy 10/12 "ít chữ hơn" *//>
  action=null
 }else if(step==='verified'&&need===3&&level!==3&&query.get('linkedBank')!=='1'){
  /* user 2026-11-25 "xem lại các màn status… sai nhiều": theo Figma 40030526:306640 (Hoàn tất xác thực tài khoản) */
  content=<StatusLayout variant="verified" art={query.get('brand')==='gsm'?<img className={css.appGlass} data-brand="gsm" data-kyc src="/driver-care/activation/gsm-kyc-verified.webp" alt=""/>/* Huy 15/12 "Hoàn tất xác thực tài khoản hình này chưa gen lại": GSM = thẻ định danh + khiên kính teal, dấu check xanh (cùng chất kính Kích hoạt thành công) */:<VisualArtwork asset="illustration--safe" size={200}/>} title="Hoàn tất xác thực tài khoản" description="Liên kết tài khoản ngân hàng để hoàn tất kích hoạt tài khoản" steps={[['Xác thực tài khoản',true],['Liên kết tài khoản ngân hàng',false]]}>{/* Teams UXUI 08/12 (Trâm, PRD Chia sẻ dữ liệu eKYC): chưa đồng ý ở màn bắt đầu thì hỏi lại bằng ô có tiêu đề + nội dung PRD, không bắt buộc. Ô nằm trong nội dung cuộn dưới card tiến trình, không ở khối đáy (khối đáy cao che mất bước Liên kết ngân hàng) */}{/* Huy 10/12 "Bỏ ô check màn sau": bỏ ô tick định danh VinClub */}</StatusLayout>
  action=<Button className="w-full" size="48" onClick={()=>go('banks',{walletLevel:'2'})}>Tiếp tục</Button>
 }else if(step==='verified'){
  content=<>{result('complete','Đã xác thực tài khoản',need<=2||level===3?`Bạn đã có thể sử dụng ${GOALS[goal].label}.`:`Còn 1 bước: liên kết tài khoản ngân hàng chính chủ để sử dụng ${GOALS[goal].label}.`)}{/* Huy 10/12 "face authen … ko có check gì đâu, làm đơn giản" → chọn "Bỏ ô check màn sau": Đã xác thực tài khoản không còn ô tick dùng định danh VinPay cho VinClub */}</>
  action=<Button className="w-full" size="48" onClick={()=>need<=2?finish(2):level===3||query.get('linkedBank')==='1'?finish(3):go('banks',{walletLevel:'2'})}>{need<=2||level===3?`Tiếp tục đến ${GOALS[goal].label}`:'Liên kết ngân hàng'}</Button>
 }else if(step==='success'){
  /* user 2026-11-25: theo Figma 40042312:267037 (Kích hoạt V-Smart thành công) — đổi thương hiệu VinPay/VinClub; bỏ card thanh toán tự động LPBank (tính năng GSM, PRD VinClub không có) */
  content=<StatusLayout variant="success" art={/* Huy 10/12 "hình cuối cùng lúc thành công sai rồi" → minh hoạ thành công của DS; "illus sửa lại" → … Huy 11/12 "cái ví thành công xấu quá sửa lại logo glass": icon app VinPay logo kính (khối đen bo góc, V kính) cắt từ PDF Logo App duyệt 08/12 trang 10 → Huy 11/12 "riêng cái logo thôi, glass đơn giản và dấu check": khối kính trong bo góc + dấu check đen, cùng chất kính khoá Smart OTP (ảnh Codex, nền trong) */<img className={css.appGlass} data-brand={query.get('brand')==='gsm'?'gsm':undefined} src={query.get('brand')==='gsm'?'/driver-care/activation/gsm-activation-success.webp'/* Huy 15/12 GSM: illus Figma 40042312:267037 (ngân hàng + thẻ + check) bản kính teal, Codex */:'/driver-care/activation/vinpay-glass-check.webp'} alt="" width={120} height={120}/>} title={<>Kích hoạt VinPay<br/>thành công</>} description={query.get('brand')==='gsm'?'Bắt đầu tận hưởng thanh toán nhanh chóng cùng nhiều ưu đãi trên Green SM.':'Tiếp tục tận hưởng những trải nghiệm thanh toán nhanh chóng cùng nhiều ưu đãi đang chờ bạn.'} /* review 30/11 v.minhcnd2 A-success */ steps={[['Xác thực tài khoản',true],['Liên kết ngân hàng',true]]}>{query.get('brand')==='gsm'?<GsmAutoPay/>/* Huy 15/12 Figma VSP x GSM 40042312:267037: dưới bước xác thực là thẻ Bật thanh toán tự động cho LPBank (toggle); không có ô hành vi cấm */:<>{/* user 10/12: hành vi không được thực hiện = ô chữ nhỏ cuối màn thành công */}<ProhibitedRulesBox/></>}</StatusLayout>
  /* user 2026-11-25 "liên kết như thiệp đỏ vào home": có host (VinClub Home / trang xem) → hỏi toạ độ ví thật của Tiện ích nằm bên dưới,
     ví bay tới đúng chỗ đó, nền + chữ của lớp kích hoạt mờ thành trong suốt (lộ Tiện ích), rồi báo complete để host đóng lớp phủ — không tải lại trang.
     Không có host: sang Tiện ích bằng điều hướng (arrive=wallet&from=…). */
  /* Huy 10/12 "thiếu button nạp tiền ngay" + "về home ví -> Đóng": Nạp tiền ngay (chính) mở màn số tiền Nạp (F01) rồi về ví; Đóng (phụ) về Home ví như cũ.
     Huy 10/12 "ko nối qua flow này mà vào home ví hiện reminder": không còn chuyển sang Kích hoạt Smart OTP sau màn này; chưa bật Smart OTP (?smartOtp≠active)
     thì Home ví hiện thẻ nhắc Kích hoạt Smart OTP (otpReminder=1), bấm thẻ mới vào màn Kích hoạt Smart OTP. */
  const brandQ='&brand='+(query.get('brand')??'vsp'),otpQ=query.get('smartOtp')!=='active'?'&otpReminder=1':''
  const walletBack=()=>{const dest=safeDestination(query.get('returnTo'))??UTILITIES_URL;return dest+(dest.includes('?')?'&':'?')+'arrive=wallet'+brandQ+otpQ+(query.get('brand')==='gsm'?'&state=new&earn=0':'')/* Huy 15/12 "về home với trạng thái là user chưa kích hoạt sinh lời và chưa nạp tiền" */}
  const toWallet=()=>{
   const hero=screen.current?.querySelector<HTMLElement>('[data-card-rise]'),lw=hero?.querySelector<HTMLElement>('.lw'),main=screen.current,r=lw?.getBoundingClientRect()
   const navigate=()=>{parentEvent('vsp-activation-complete',{level:3,target:goal});const back=safeDestination(query.get('returnTo'))??UTILITIES_URL;const from=r?`&from=${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)}`:'';router.push(back+(back.includes('?')?'&':'?')+'arrive=wallet'+from+brandQ+otpQ)}
   if(!hero||!lw||!main||!r||window.parent===window||matchMedia('(prefers-reduced-motion: reduce)').matches){navigate();return}
   let done=false
   /* Đúng nhịp thẻ vào Home của thiệp đỏ (member-card-envelope/envelope-experience.tsx):
      1) ví thu .8 (280ms, cubic-bezier(.4,0,.2,1)); 2) ví bay đường cong 1050ms (cubic-bezier(.22,.72,.18,1)): 22% lệch dx*.12, vọt min(-32,dy*.2), scale ×1.035, rồi cấn vào chỗ;
      chữ/nút mờ 250ms, phần còn lại lùi 70px + .96 + mờ 550ms, nền trong suốt; ví thật của Tiện ích ẩn trong lúc bay (host), hiện lại khi complete. */
   const onTarget=(event:MessageEvent)=>{if(event.origin!==location.origin||event.data?.type!=='vsp-activation-target')return;done=true;window.removeEventListener('message',onTarget)
    const t=event.data.rect as {x:number;y:number;w:number;h?:number}|null;if(!t){navigate();return}
    /* user 2026-11-25 "vẫn có đoạn bị cắt": vùng cuộn .body (overflow:auto, bắt đầu dưới header) cắt ví khi bay lên → mở cắt trong lúc bay, đo lại sau khi mở */
    for(let el=hero.parentElement;el&&el!==main.parentElement;el=el.parentElement){const cs=getComputedStyle(el);if(cs.overflow!=='visible'||cs.overflowY!=='visible'){const top=el.scrollTop;el.style.overflow='visible';if(top)el.style.translate=`0 ${-top}px`}}
    const r0=lw.getBoundingClientRect(),h=hero.getBoundingClientRect(),cx=r0.left+r0.width/2,cy=r0.top+r0.height/2
    hero.style.transformOrigin=`${cx-h.left}px ${cy-h.top}px`;hero.style.position='relative';hero.style.zIndex='5'
    const k=t.w/r0.width,dx=(t.x+t.w/2)-cx,dy=(t.y+r0.height*k/2)-cy
    /* user 2026-11-25 "vẫn có đoạn trắng giữa, ko mượt": nền trong suốt ngay khi bấm (như thiệp đỏ: Home hiện cùng lúc), thu .8 và bay gộp một chuyển động liền */
    main.querySelectorAll<HTMLElement>('[data-slot="fixed-bottom"], header, [data-status] > [class*=stText]').forEach(e=>e.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease-out',fill:'forwards'}))
    main.querySelectorAll<HTMLElement>('[data-status] > ol').forEach(e=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(70px) scale(.96)'}],{duration:450,easing:'cubic-bezier(.3,0,.5,1)',fill:'forwards'}))
    for(const el of [document.documentElement,document.body,main])el.animate([{backgroundColor:getComputedStyle(el).backgroundColor},{backgroundColor:'transparent'}],{duration:380,easing:'ease-out',fill:'forwards'})
    /* user 2026-11-25 "vẫn ko mượt, loop từng frame": đo rAF thấy 3 đoạn keyframe mỗi đoạn giảm tốc về 0 rồi giật 7.5px/frame.
       Giờ: vị trí + kích thước mỗi thứ MỘT đường cong (tăng tốc êm → giảm tốc êm), vòng cung vồng lên ở lớp con (lên rồi xuống liền). */
    const dur=820,curve='cubic-bezier(.45,.05,.2,1)',lift=hero.firstElementChild as HTMLElement|null
    const fly=hero.animate([{translate:'0 0',scale:'1'},{translate:`${dx}px ${dy}px`,scale:`${k}`}],{duration:dur,easing:curve,fill:'forwards'})
    lift?.animate([{translate:'0 0',easing:'cubic-bezier(.3,0,.6,1)'},{translate:`0 ${-28/Math.max(k,.5)}px`,offset:.45,easing:'cubic-bezier(.4,0,.7,1)'},{translate:'0 0'}],{duration:dur,fill:'forwards',composite:'add'})
    /* ví da cao hơn ví Tiện ích (vd 304 vs 266 khi rộng 361): nửa sau đường bay thu gọn đáy túi (cắt mép dưới, giữ bo góc) cho vừa khung ví thật — không bóp dẹp */
    const cut=t.h?Math.max(0,1-t.h/(r0.height*k)):0
    if(cut>0.005)lw.animate([{clipPath:'inset(0 0 0% 0 round var(--lw-r,22.5px))'},{clipPath:'inset(0 0 0% 0 round var(--lw-r,22.5px))',offset:.35},{clipPath:`inset(0 0 ${(cut*100).toFixed(2)}% 0 round var(--lw-r,22.5px))`}],{duration:dur,easing:curve,fill:'forwards'})
    fly.finished.then(()=>parentEvent('vsp-activation-complete',{level:3,target:goal,handoff:true}))}

   window.addEventListener('message',onTarget)
   window.parent.postMessage({type:'vsp-activation-handoff',rect:{x:r.left,y:r.top,w:r.width}},location.origin)
   setTimeout(()=>{if(!done){window.removeEventListener('message',onTarget);navigate()}},400)}
  action=query.get('brand')==='gsm'?<Button className="w-full" size="48" onClick={toWallet}>Hoàn tất</Button>/* Huy 15/12 GSM "ko có nút nạp tiền"; "Lưu thay đổi -> Đóng còn 1 action đóng thôi"; "Nút Đóng ở màn cuối -> Hoàn tất" */
   :full?<ButtonGroup layout="vertical" size="48" primaryLabel="Nạp tiền ngay" secondaryLabel="Đóng" primaryProps={{onClick:()=>router.push(TOPUP_URL+brandQ+'&theme=light&exitTo='+encodeURIComponent(walletBack()))}} secondaryProps={{onClick:toWallet}}/>
   :<Button className="w-full" size="48" onClick={toWallet}>Tiếp tục</Button>
 }else if(step==='bank-waiting'||step==='pending'){
  content=resultWith(/* user 2026-11-26 "gen lại hình xanh dương, không bị méo": đồng hồ cát opal glass + cát navy, gen bằng Codex theo prompt visual-system */<img src="/driver-care/activation/verifying/hourglass-blue.webp" alt="" width={200} height={200} className={css.resultArt}/>,step==='bank-waiting'?'Đang chờ ngân hàng':'Đang xác thực thông tin','Bạn có thể quay lại sau. Kết quả sẽ được cập nhật khi có phản hồi.')
  action=<Button className="w-full" size="48" onClick={exit}>Về Tiện ích</Button>
 }else if(step==='unsupported'){
  content=result('unsupported','Thiết bị chưa hỗ trợ NFC','Bạn cần sử dụng thiết bị có NFC để tiếp tục xác thực căn cước gắn chip.')
  action=<Button className="w-full" size="48" onClick={exit}>{/* user 03/12 (PO V-38): action màn không hỗ trợ NFC là "Đã hiểu" */}Đã hiểu</Button>
 }else if(step==='face-failed'){
  content=result('failed','Chưa xác thực được khuôn mặt','Vui lòng thử lại để đối chiếu với thông tin ví đã có.')
  action=<Button className="w-full" size="48" onClick={()=>go(query.get('facePurpose')==='device'?'device-face':'existing-face')}>Thử lại</Button>
 }else if(step==='blocked'&&CORNERS[query.get('kind')??'']){
  const c=CORNERS[query.get('kind')??'']
  content=resultWith(<img src={`/driver-care/activation/corner/${c.art}.webp?v=2`} alt="" width={200} height={200} className={css.resultArt}/>,c.title,c.detail)
  /* user 02/12 "inform mess sai" — Figma: khung liên hệ nằm đáy, ngay trên nút; icon tai nghe CSKH; email + hotline gạch chân. */
  const supportNote=c.support?<InformMessage className="w-full" hierarchy="secondary" icon={<HugeiconsIcon icon={CustomerSupportIcon} size={20}/>} body={<>Nếu bạn cần hỗ trợ hoặc có bất kỳ thắc mắc nào, vui lòng liên hệ với chúng tôi qua email <a className="underline" href="mailto:hotro@v-smartpay.vn">hotro@v-smartpay.vn</a> hoặc Hotline <a className="underline" href="tel:1900232389">1900 232 389</a>.</>}/>:null
  action=<div className="flex flex-col gap-[var(--vp-space-stack-lg)]">{supportNote}{query.get('kind')==='cccd-expired'?<ButtonGroup layout="horizontal" size="48" secondaryLabel="Để sau" primaryLabel="Cập nhật ngay" secondaryProps={{onClick:exit}} primaryProps={{onClick:()=>go('verification')}}/>:<Button className="w-full" size="48" onClick={c.cta==='Cập nhật ngay'?()=>{}:exit}>{c.cta}</Button>}</div>
 }else if(step==='wallet-locked'){
  content=result('service--fund','Ví VinPay đang tạm khóa','Vui lòng liên hệ hotline CSKH VinPay để được hỗ trợ.')
  action=<Button className="w-full" size="48" onClick={exit}>Đã hiểu</Button>
 }else{
  /* review 30/11 v.minhcnd2 A-failed: nội dung theo nguyên nhân reject (?reason=…), không cố định. Không rõ lý do → câu mặc định PO đưa. */
  const reject=REJECT_REASONS[query.get('reason')??'']
  content=result('failed',reject?.title??'Chưa xác thực được thông tin',reject?.detail??'Tài khoản ví của bạn chưa xác thực thành công vì [lý do từ chối]. Vui lòng kiểm tra và thực hiện lại.') /* user 03/12 "eKYC fail để placeholder để trả về lý do": [lý do từ chối] = nội dung hệ thống trả về theo mã reject */
  action=reject?.cta==='final'?<Button className="w-full" size="48" onClick={exit}>Đã hiểu</Button>
   :reject?.cta==='retry'?<ButtonGroup layout="horizontal" size="48" secondaryLabel="Về trang chủ" primaryLabel="Thử lại" secondaryProps={{onClick:exit}} primaryProps={{onClick:()=>go('identity-check')}}/>
   :/* kịch bản 1: 1 CTA Xác thực lại (review A-unsupported reply 2) */<Button className="w-full" size="48" onClick={()=>go('verification')}>Xác thực lại</Button>
 }
 return <main ref={screen} className={css.screen} data-activation-screen data-activation-step={step} data-interactive={ready?"true":"false"} data-onboarding="vinclub-dls" data-dls-profile="web-v15-22">
  {/* user 2026-11-25 "thiếu background bên trên thẻ nhảy lên": nền mở ví (source cũ) đi kèm animation ví mở ở màn Kích hoạt thành công */}
  <div className="contents" inert={sheet!==null}>
   {/* user 2026-11-25 "nền xấu, đơn giản nhất: background shader vàng nhạt": không ảnh, gradient CSS */}{template&&<div className={css.tplHero} aria-hidden="true">{/* user 04/12 "background đơn giản lại cho clean, xám xanh": nền phẳng, không shader */}</div>}
   {template?<Header className={css.tplHeader} background={false} variant="default" textTheme="white" /* sân khấu nền đen: thanh trạng thái trắng */ leading={<IconButton icon="back" tone="white" /* Huy 10/12 "nút thoát ko consistent": không margin riêng, cùng slot leading như mọi màn. Huy 10/12 "X ko cần circle"; Huy 10/12 "cái này phải là nút back": màn mở từ một màn khác (Tiện ích / video chào) → mũi tên quay lại, không phải X */ label="Quay lại" onClick={back} {...{"data-status-ink-skip":""}} /* nút X trắng không quyết định màu thanh trạng thái; nền đen bên dưới quyết định */ />}/>:<Header hostTypography className={step==='intro'?css.introHeader:undefined} background={false} {...(step==='identity-check'?{textTheme:'white' as const}:{})} /* Huy 10/12 "cái face animation nguyên cái page đen": màn Đang xác thực nền đen → thanh trạng thái trắng */ variant={title?'large-title-28':'default'} largeTitle={title} description={description} leading={step==='identity-check'||step==='success'||step==='opened'/* user 2026-11-25: không có nút back */?undefined:step==='verified'?<IconButton icon="close" label="Đóng" onClick={()=>setSheet('exit')}/>:RESULT_STEPS.has(step)/* Figma corner case: nút X; Huy 10/12 "nút thoát ko consistent": mọi màn kết quả (chặn, đang xử lý, thất bại, không hỗ trợ, ví khoá) = X đóng luồng, chỉ màn bước = mũi tên back */?<IconButton icon="close" label="Đóng" onClick={exit}/>:<IconButton icon="back" label="Quay lại" onClick={back}/>}/>}
   {/* Bỏ progress bar tự thêm: bản gốc không có thanh tiến trình trên màn kích hoạt (user 2026-11-23). */}
   <div className={css.body}>{content}</div>{footer(action)}<p className="sr-only" role="status" aria-live="polite">{status}</p>
  </div>
  <BottomSheet showGrabber={false} open={sheet!==null&&sheet!=='exit'} onClose={dismissSheet} aria-label={sheet==='terms'||sheet==='gsm-consent'?'Điều khoản mở ví':sheet==='reconsent'?'Cập nhật điều khoản':'Thông tin mở ví'} header={<SheetHeader type="full" leftIcon={sheet==='privacy'||sheet==='doc'?'back':'close'} /* CLAUDE.md: sheet mở đầu dùng X; chỉ sheet lồng (bước tiếp theo) mới dùng < */ onLeftPress={dismissSheet} title={sheet==='reconsent'?'Cập nhật điều khoản':sheet==='terms'||sheet==='gsm-consent'?'Điều khoản mở ví':sheet==='doc'?TERM_NAMES[doc]:'Bảo vệ dữ liệu cá nhân'}/>}>
   <div className={css.sheetBody}>
   {sheet==='gsm-consent'&&<>{/* Huy 15/12 GSM: đúng chữ pháp lý Huy gửi, 3 ô đồng ý tách bạch (NĐ 13) */}{!share&&<Check checked={sharingChecked} onChange={setSharingChecked} label="Đồng ý GSM cung cấp dữ liệu mở ví">Tôi đồng ý để Công ty Cổ phần Di chuyển Xanh và Thông minh GSM cung cấp Số điện thoại và Mã khách hàng Green SM của tôi cho VinPay nhằm mục đích mở và kích hoạt tài khoản VinPay cho tôi.</Check>}<Check checked={terms[0]} onChange={v=>setTerms(old=>[v,old[1]])} label="Đồng ý Điều khoản và Điều kiện VinPay">Tôi đã đọc, hiểu và đồng ý với Điều khoản và Điều kiện sử dụng của VinPay, và cho VinPay thu thập, xử lý dữ liệu cá nhân của tôi để cung cấp dịch vụ VinPay.</Check><Check checked={terms[1]} onChange={v=>setTerms(old=>[old[0],v])} label="Đồng ý Điều khoản Liên kết thanh toán">Tôi đã đọc, hiểu và đồng ý với Điều khoản dịch vụ Liên kết thanh toán của VinPay, và cho VinPay thu thập, xử lý dữ liệu cá nhân của tôi để cung cấp dịch vụ này.</Check>{error&&<InformMessage hierarchy="error" body={error}/>}<Button size="48" isLoading={busy} disabled={busy||!terms.every(Boolean)||(!share&&!sharingChecked)} onClick={createWallet}>Đồng ý và tiếp tục</Button></>}
   {sheet==='terms'&&<><p className="vp-type-body-s text-foreground-secondary">Mở ví VinPay gắn với tài khoản VinClub của bạn. Vui lòng đọc và đồng ý các điều khoản dưới đây.</p>{TERMS.map((text,index)=><Check key={text} checked={terms[index]} onChange={v=>setTerms(old=>old.map((x,i)=>i===index?v:x))} label={`Đồng ý điều khoản ${index+1}`}>{text}</Check>)}{!share&&<Check checked={sharingChecked} onChange={setSharingChecked} label="Đồng ý chia sẻ dữ liệu mở ví">Tôi đồng ý để VinClub chia sẻ số điện thoại và mã hội viên với VinPay để mở và liên kết ví.</Check>}{error&&<InformMessage hierarchy="error" body={error}/>}<Button size="48" isLoading={busy} disabled={busy||!terms.every(Boolean)||(!share&&!sharingChecked)} onClick={createWallet}>Đồng ý và mở ví</Button></>}
   {sheet==='reconsent'&&<><p className="vp-type-body-m">Vui lòng đồng ý phiên bản điều khoản và phạm vi chia sẻ mới để tiếp tục dùng ví VinPay. Các dịch vụ VinClub khác vẫn sử dụng bình thường.</p>{/* user 2026-11-25 "bỏ cái này, chính xác là button text move lên trên": không InformMessage, nút chữ ngay dưới mô tả */}{/* user 2026-11-30 "bỏ nút xem các thay đổi, move Chính sách… lên trên": link Chính sách BVDLCN ngay dưới mô tả, không còn nút ở đáy */}<TextButton size="20" {...({variant:'secondary'} as object)} className="self-start" onClick={()=>{setPriorSheet(sheet);setSheet('privacy')}}>Chính sách bảo vệ dữ liệu cá nhân</TextButton>{TERMS.map((text,index)=><Check key={text} checked={terms[index]} onChange={v=>setTerms(old=>old.map((x,i)=>i===index?v:x))} label={`Đồng ý điều khoản ${index+1}`}>{text}</Check>)}<Check checked={sharingChecked} onChange={setSharingChecked} label="Đồng ý chia sẻ dữ liệu mở ví">Tôi đồng ý chia sẻ số điện thoại và mã hội viên với VinPay.</Check><Button size="48" disabled={!terms.every(Boolean)||!sharingChecked} onClick={()=>{setShare(true);setSheet(null);const next=nextRequiredStep(level,need);next==='complete'?finish(level):go(next,{shareConsent:'current'})}}>Đồng ý và tiếp tục</Button></>}
   {sheet==='doc'&&<><p className="vp-type-body-m">Nội dung {TERM_NAMES[doc]} cho kênh VinClub. Bản chính thức chờ Pháp chế, DPO duyệt (PRD Q01).</p><Button variant="secondary" size="48" onClick={()=>setSheet(priorSheet)}>Đóng</Button></>}
   {sheet==='privacy'&&<><p className="vp-type-body-m">Thông tin của bạn được sử dụng để mở, xác thực và liên kết ví theo nội dung bạn đã đồng ý. Bạn có thể xem lại phạm vi chia sẻ trước khi tiếp tục.</p><Button variant="secondary" size="48" onClick={()=>setSheet(priorSheet)}>Đóng</Button></>}
   </div>
  </BottomSheet>
  <Dialog open={sysErr!==null} type="icon" iconType="error" title={sysErr?SYSTEM_ERRORS[sysErr].title:''} description={sysErr?SYSTEM_ERRORS[sysErr].description:undefined} layout="horizontal" primaryLabel="Thử lại" secondaryLabel="Đóng" onClose={()=>step==='identity-check'?exit():setSysErr(null)} footerProps={{primaryProps:{onClick:()=>{sysRetried.current=true;setSysErr(null);if(step==='intro')createWallet()}},secondaryProps:{onClick:()=>step==='identity-check'?exit():setSysErr(null)}}}/>{/* Đóng ở Đang xác thực = thoát luồng (không để màn chờ không có lối ra); ở mở ví = đóng dialog, ở lại màn */}
  {/* Corner cases dạng popup (Figma): có bản mới nhưng vẫn hỗ trợ · căn cước sắp hết hạn. */}
  <Dialog open={notice==='app-update'} title="Đã có phiên bản mới" description="Vui lòng cập nhật ứng dụng lên phiên bản mới nhất để tiếp tục sử dụng ví VinPay." layout="horizontal" primaryLabel="Cập nhật ngay" secondaryLabel="Để sau" onClose={()=>setNotice(null)} footerProps={{primaryProps:{onClick:()=>setNotice(null)},secondaryProps:{onClick:()=>setNotice(null)}}}/>
  <Dialog open={notice==='cccd-expiring'} title="Căn cước của bạn sắp hết hạn" description="Để tránh gián đoạn quá trình sử dụng, bạn vui lòng cập nhật thông tin." layout="vertical" primaryLabel="Cập nhật ngay" secondaryLabel="Tôi sẽ thực hiện sau" onClose={()=>setNotice(null)} footerProps={{primaryProps:{onClick:()=>{setNotice(null);go('verification')}},secondaryProps:{onClick:()=>setNotice(null)}}}/>
  <Dialog open={sheet==='exit'} title="Bạn muốn dừng thiết lập ví?" description="Các bước đã hoàn tất được giữ lại. Bạn có thể quay lại để tiếp tục khi cần." layout="horizontal" primaryLabel="Tiếp tục" secondaryLabel="Thoát" onClose={()=>setSheet(null)} footerProps={{primaryProps:{onClick:()=>setSheet(null)},secondaryProps:{intent:"danger",onClick:exit}}}/>{/* user 2026-11-27: 2 nút 50/50 hai bên, Thoát đỏ · Tiếp tục */}
 </main>
}
