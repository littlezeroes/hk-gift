"use client"

import { OtpPhone } from "@vsp/design-system/components/base/otp-phone/otp-phone"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import "@vsp-dls/security-foundations.css"
import { isPinScreen, pinScreens, type PinScreen } from "./model"
import layout from "./security-pin.module.css"
import artwork from "./preview-artwork.module.css"
const css={...layout,...artwork}

const ART = "/driver-care/security-pin/figma/"
const HOME = "/vinclub-home/visual-10?visual=V15&layout=2&onboarding=0&launch=0"
function Art({file,alt="",className}:{file:string;alt?:string;className?:string}) { return <img src={ART+file} alt={alt} className={className} draggable={false}/> }
/** DLS KeypadIOS (desktop preview keypad; same component as Core Wallet / driver-care NumericKeyboard). */
function Keyboard({press,remove}:{press:(key:string)=>void;remove:()=>void}) {
  return <section className={css.keyboard} data-pin-keyboard aria-label="Bàn phím số"><KeypadIOS onPress={press} onDel={remove}/><span className={css.homeIndicator} aria-hidden="true"/></section>
}
function Preview({screen}:{screen:PinScreen}) {
  const params=useSearchParams(),router=useRouter(),root=useRef<HTMLElement>(null)
  const isNew=screen.startsWith("new-pin"),isOtp=screen.startsWith("otp"),isFace=screen.startsWith("face"),isResult=screen.startsWith("reset"),isDialog=screen==="pin-locked"||screen==="pin-deleted",isExpiry=screen.startsWith("expiry"),isConsent=screen.startsWith("consent")
  const initial=screen.includes("typing")?"44444":screen.startsWith("pin-wrong")?"250144":isExpiry||isConsent?"444444":""
  const [hydrated,setHydrated]=useState(false)
  useEffect(()=>setHydrated(true),[])
  const [entry,setEntry]=useState(initial),[first,setFirst]=useState(screen==="new-pin-ready"?"424321":screen==="new-pin-mismatch"?"444444":""),[second,setSecond]=useState(screen==="new-pin-ready"?"424321":screen==="new-pin-mismatch"?"250144":"")
  const [edited,setEdited]=useState(false),[revealed,setRevealed]=useState(false),[mismatch,setMismatch]=useState(screen==="new-pin-mismatch"),[countdown,setCountdown]=useState(128),[keyboard,setKeyboard]=useState(!(isNew&&screen==="new-pin-ready")&&!isExpiry&&!isConsent),[notice,setNotice]=useState(""),[otpError,setOtpError]=useState("")
  const target=useRef<"entry"|"first"|"second">(isNew?"first":"entry"),focusIndex=useRef(0),groups=useRef<Partial<Record<"entry"|"first"|"second",HTMLDivElement|null>>>({})
  const kyc=params.get("kyc")!=="0"&&!screen.includes("no-kyc")
  const go=(next:PinScreen)=>{const q=new URLSearchParams(params.toString());q.set("state",next);q.set("flow",pinScreens[next].flow);q.set("kyc",kyc?"1":"0");router.push(`/driver-care/security-pin?${q}`)}
  const home=()=>router.push(HOME)
  const back=()=>{if(isNew)go(kyc?"face-align":"otp-no-kyc");else if(isOtp||isFace)go("forgot-entry");else home()}
  useEffect(()=>{
    for(const input of root.current?.querySelectorAll("input")??[])input.inputMode="none"
    if(isFace||isResult||isDialog||isExpiry||isConsent)return
    const group=isNew&&screen==="new-pin-ready"?"second":isNew?"first":"entry"
    focusIndex.current=Math.min(initial.length,5);groups.current[group]?.querySelector("input")?.focus({preventScroll:true})
  },[screen,isFace,isResult,isDialog,isNew])
  useEffect(()=>{
    const node=root.current;if(!node)return
    const header=node.querySelector<HTMLElement>('[data-slot="header-row"]')?.parentElement??null,bottom=node.querySelector<HTMLElement>('[data-pin-keyboard],[data-slot="fixed-bottom"]')
    const measure=()=>{node.style.setProperty('--pin-header-height',`${header?.getBoundingClientRect().height||0}px`);node.style.setProperty('--pin-bottom-height',`${bottom?.getBoundingClientRect().height||0}px`)}
    const observer=new ResizeObserver(measure);if(header)observer.observe(header);if(bottom)observer.observe(bottom);measure();return()=>observer.disconnect()
  },[keyboard])
  useEffect(()=>{if(!isOtp)return;const id=setInterval(()=>setCountdown(n=>Math.max(0,n-1)),1000);return()=>clearInterval(id)},[isOtp])
  useEffect(()=>{
    if(!edited||isNew||isFace||isDialog||isResult||entry.length!==6)return
    const id=setTimeout(()=>{
      if(isOtp){if(entry!=="444444"){setOtpError("Mã OTP không chính xác. Vui lòng kiểm tra và thử lại.");return}go(kyc?"face-align":"new-pin");return}
      if(entry==="444444"){const expiry=params.get("expiry");if(expiry==="soon"||expiry==="expired"){go(expiry==="soon"?"expiry-soon":"expiry-expired");return}if(params.get("consent")){go(params.get("consent")==="required"?"consent-logout":"consent");return}window.parent.postMessage({type:"vsp-pin-verified"},window.location.origin);home();return}
      const attempts=Number(params.get("attempts")||(screen==="pin-wrong-3"?1:screen==="pin-wrong-2"?2:0))+1
      const next:PinScreen=attempts>=4?"pin-locked":attempts===1?"pin-wrong-3":"pin-wrong-2"
      const q=new URLSearchParams(params.toString());q.set("attempts",String(attempts));q.set("state",next);q.set("flow","pin");router.push(`/driver-care/security-pin?${q}`)
    },280)
    return()=>clearTimeout(id)
  },[entry,edited,isNew,isOtp,isFace,isDialog,isResult])
  const change=(key:"entry"|"first"|"second",value:string)=>{
    focusIndex.current=Math.min(value.length,5);setEdited(true);if(key==="entry"){setEntry(value);setOtpError("");return}
    setMismatch(false);key==="first"?setFirst(value):setSecond(value)
    if(key==="first"&&value.length===6){target.current="second";focusIndex.current=0;requestAnimationFrame(()=>groups.current.second?.querySelector("input")?.focus())}
    if(key==="second"&&value.length===6&&first.length===6){setKeyboard(false);root.current?.querySelectorAll("input").forEach(i=>i.blur())}
  }
  const keypress=(key:string)=>{
    const group=target.current,value=group==="first"?first:group==="second"?second:entry
    const index=Math.min(focusIndex.current,5),digits=value.split("")
    if(key==="delete"){const at=digits[index]?index:Math.max(0,index-1);digits[at]="";change(group,digits.join(""));focusIndex.current=at;groups.current[group]?.querySelector("input")?.focus();return}
    digits[index]=key;change(group,digits.join(""));if(group==="second"&&digits.join("").length===6&&first.length===6)return;const next=Math.min(index+1,5);focusIndex.current=next;groups.current[group]?.querySelector("input")?.focus()
  }
  const wrong=screen.startsWith("pin-wrong")&&!edited,remaining=Math.max(1,4-Number(params.get("attempts")||(screen==="pin-wrong-3"?1:2)))
  const fields=(key:"entry"|"first"|"second",value:string,error?:string)=> <div ref={el=>{groups.current[key]=el}} className={css.fields} data-field={key} data-empty={!value} onPointerDown={()=>{if(isNew)setKeyboard(true)}} onFocusCapture={e=>{target.current=key;focusIndex.current=Math.min((e.target as HTMLInputElement).value.length,5)}}>
    {isOtp ? <PinInput length={6} value={value} onChange={v=>change(key,v)} error={!!error} errorMessage={error} />
      : <div className={css.pinField} aria-label={key==="first"?"Nhập mã PIN":key==="second"?"Nhập lại mã PIN":"Mã PIN"} role="group"><PinInput length={6} value={value} onChange={v=>change(key,v)} secure={!revealed} error={!!error} errorMessage={error} /></div>}

  </div>
  const footer=(children:ReactNode)=> <FixedBottom showHomeIndicator className={css.footer}>{children}</FixedBottom>
  const title=isOtp?"Nhập mã xác thực OTP":isNew?"Thiết lập mã PIN mới":"Nhập mã PIN"
  return <main ref={root} className={css.screen+" "+css.artworkContract} data-security-pin-screen data-security-ready={hydrated} data-security-state={screen} data-figma-node={pinScreens[screen].node}>
    {isDialog ? <><Header hostTypography showNavigationBar={false} background={false}/><Dialog open intent="action" type="icon" onClose={home} iconType="error" title={screen==="pin-locked"?"Tài khoản của bạn bị tạm khóa":"Tài khoản của bạn đã bị xóa"} description={screen==="pin-locked"?"Vì lí do bảo mật, tài khoản tạm khóa đến:\n10:07 26-11-2025":"Tài khoản đã bị xóa. Vui lòng liên hệ bộ phận hỗ trợ để được kiểm tra và xử lý."} primaryLabel={screen==="pin-locked"?"Đã hiểu":"Liên hệ hỗ trợ"} secondaryLabel="Đóng" footerProps={{showSecondary:screen==="pin-deleted",primaryProps:{onClick:()=>screen==="pin-locked"?home():window.location.assign("tel:")},secondaryProps:{onClick:home}}} /></>
    : isFace ? <PinFaceCapture matched={screen==="face-match"} onClose={()=>go("forgot-entry")} onDone={()=>go("new-pin")} />
    : isResult ? <><Header hostTypography showNavigationBar={false} background={false} /><section className={css.result}><FeedbackState variant="status" icon={<Art file={screen==="reset-success"?"e4d50.png":"a12aa.png"} className={css.resultImage}/>} title={screen==="reset-success"?"Thiết lập mã PIN thành công":"Thiết lập mã PIN thất bại"} description={screen==="reset-success"?"Bạn đã thiết lập mã PIN thành công. Từ giờ, tài khoản của bạn sẽ luôn được bảo vệ an toàn.":"Đã có lỗi xảy ra trong quá trình lưu mã PIN của bạn. Vui lòng kiểm tra lại kết nối mạng và thử lại."} /></section>{footer(screen==="reset-success"?<Button className="w-full" size="48" onClick={home}>Về trang chủ</Button>:<div className={css.resultActions}><Button variant="secondary" size="48" onClick={home}>Về trang chủ</Button><Button size="48" onClick={()=>go("otp-retry")}>Thiết lập lại</Button></div>)}</> : <>
      <Header hostTypography className={css.header} variant="large-title" background={false} leading={<IconButton icon="back" label="Quay lại" onClick={back}/>} largeTitle={title} description={isNew?undefined:isOtp?<>Vui lòng nhập mã OTP được gửi đến <OtpPhone>0327724959</OtpPhone></>:"Vui lòng nhập mã PIN để xác thực"} />
      <section className={css.body} data-new-pin={isNew} data-otp={isOtp||undefined}>
        {isNew ? <><div className={css.newGroup}><p className="typo-title-xs">Nhập mã PIN</p>{fields("first",first)}</div><div className={css.newGroup}><p className="typo-title-xs">Nhập lại mã PIN</p>{fields("second",second,mismatch?"Mã PIN nhập lại không khớp":undefined)}</div><aside className={css.notes}><p>Lưu ý</p><ul><li>Tránh sử dụng ngày sinh</li><li>Tránh chọn các dãy số theo thứ tự 123456, 987654 hoặc các dãy lặp như 111111, 222222</li><li>Không dùng lại mã PIN đã thiết lập ở nơi khác</li></ul></aside></> : <>{fields("entry",entry,otpError|| (wrong?`Mã PIN không chính xác. Tài khoản sẽ bị tạm khoá sau ${remaining} lần nhập sai`:undefined))}{isOtp?<div className={css.resendRow}><TextButton size="20" disabled={countdown>0} onClick={()=>{setCountdown(128);setEntry("");setOtpError("");setNotice("Đã gửi lại mã OTP")}}>Gửi lại mã OTP{countdown>0?` (${countdown}s)`:""}</TextButton></div>:<><Button variant="secondary" size="32" className={css.reveal} onClick={()=>{setRevealed(!revealed)}}>{revealed?"Ẩn mã PIN":"Hiện mã PIN"}</Button><TextButton size="24" className={css.forgot} onClick={()=>go(kyc?"otp-kyc":"otp-no-kyc")}>Quên mã PIN?</TextButton></>}</>}
      </section>
      {keyboard?<Keyboard press={keypress} remove={()=>keypress("delete")}/>:isNew?footer(<Button className="w-full" size="48" disabled={first.length!==6||second.length!==6} onClick={()=>{if(first!==second){setMismatch(true);setKeyboard(true);target.current="second";groups.current.second?.querySelector("input")?.focus();return}go(params.get("save")==="fail"?"reset-failed":"reset-success")}}>Xác nhận</Button>):null}
    </>}
    {isExpiry&&<Dialog open type="icon" iconType="warning" layout="vertical" onClose={screen==="expiry-soon"?home:undefined} title={screen==="expiry-soon"?"Mật khẩu của bạn sắp hết hạn.":"Mật khẩu của bạn đã hết hạn."} description={screen==="expiry-soon"?"Theo quy định của Ngân hàng Nhà nước, mật khẩu hiện tại còn hiệu lực trong 15 ngày.\nVui lòng tạo mật khẩu mới để tiếp tục sử dụng. Mật khẩu mới sẽ có hiệu lực trong 12 tháng kể từ ngày tạo.":"Theo quy định của Ngân hàng Nhà nước, mật khẩu hiện tại đã hết hiệu lực. Vui lòng tạo mật khẩu mới để tiếp tục sử dụng.\nMật khẩu mới sẽ có hiệu lực trong 12 tháng kể từ ngày tạo."} primaryLabel="Tạo mã PIN mới" secondaryLabel="Để sau" footerProps={{showSecondary:screen==="expiry-soon",primaryProps:{onClick:()=>go(kyc?"otp-kyc":"otp-no-kyc")},secondaryProps:{onClick:home}}} />}
    {isConsent&&<ConsentSheet checked={screen!=="consent"} required={screen==="consent-logout"} onContinue={home} onLater={screen==="consent-logout"?()=>go("pin-entry"):home} />}
    <p className="sr-only" role="status" aria-live="polite">{notice}</p>
  </main>
}
/** Local PIN camera fixture: Figma 3009:3921 / 4417; no camera or identity service. */
function PinFaceCapture({matched,onClose,onDone}:{matched:boolean;onClose:()=>void;onDone:()=>void}) {
  const [aligned,setAligned]=useState(matched),[running,setRunning]=useState(false)
  useEffect(()=>{if(!running)return;const timer=setTimeout(onDone,1400);return()=>clearTimeout(timer)},[running,onDone])
  return <section className={css.faceCapture} data-pin-face data-aligned={aligned}>
    <Header hostTypography leading={<IconButton icon="close" label="Đóng" onClick={onClose}/>} />
    {/* dls-allow: hand-made-large-title — centred camera overlay matches PIN Figma 3009:3921 / 4417 */}
    <div className={css.faceTitle}><p className="typo-title-l" role="heading" aria-level={1}>Chụp ảnh khuôn mặt</p></div>
    <Button variant="secondary" className={css.faceFrame} aria-label="Chụp ảnh khuôn mặt" onClick={()=>{setAligned(true);setRunning(true)}}><Art file="b743a.png" /></Button>
    <p className={css.faceStatus+" typo-body-m"} role="status">{aligned?"Vui lòng giữ trong giây lát":"Di chuyển khuôn mặt vào khung hình"}</p>
    <span className={css.faceHomeIndicator} aria-hidden="true" />
  </section>
}
const CONSENT_ITEMS=["Chính sách quyền riêng tư","Điều khoản sử dụng","Chính sách dữ liệu cá nhân","Điều khoản liên kết ngân hàng","Quy định xác thực giao dịch","Chính sách chia sẻ dữ liệu"]
/** Figma Consent T&C 3009:14428 — DLS BottomSheet (grabber, hug) + Checkbox list on a sub-primary card + vertical CTAs. */
function ConsentSheet({checked,required,onContinue,onLater}:{checked:boolean;required:boolean;onContinue:()=>void;onLater:()=>void}) {
  const [items,setItems]=useState(()=>CONSENT_ITEMS.map(()=>checked))
  useEffect(()=>setItems(CONSENT_ITEMS.map(()=>checked)),[checked])
  const all=items.every(Boolean)
  const toggle=(i:number,v:boolean)=>setItems(items.map((x,j)=>j===i?v:x))
  return <BottomSheet open onClose={required?undefined:onLater}>
    <div className={css.consent} data-sheet-scroll>
      {/* dls-allow: hand-made-large-title — BottomSheet grabber type: title in the slot, left Title L (Figma 3009:13970); DLS sheet header only has centred Title M, requested as a shared variant */}
      <h2 className="typo-title-l">{/* dls-allow: raw-heading-header — sheet-slot title, not a screen title (see above) */}Cập nhật chính sách quyền riêng tư</h2>
      <p className="typo-body-m">Chúng tôi đã cập nhật <span className="text-foreground-brand-secondary">Chính sách quyền riêng tư</span> để tăng cường bảo mật thông tin và tuân thủ các quy định mới. Việc tiếp tục sử dụng dịch vụ đồng nghĩa với việc bạn đã đọc và đồng ý với các thay đổi này.</p>
      <div className={css.consentList} data-align-exempt="danh sách đồng ý: Checkbox DLS 24 ở lề 16 của card, chữ bắt đầu sau ô tích (16 + 24 + 12)">{CONSENT_ITEMS.map((text,i)=><label key={text} className={css.consentItem}><Checkbox highContrast checked={items[i]} onChange={v=>toggle(i,v)} className="shrink-0" /><span className="typo-body-s">Tôi đã đọc, hiểu rõ và đồng ý với toàn bộ nội dung của {text}</span></label>)}</div>
      <div className={css.consentActions}><Button className="w-full" size="48" disabled={!all} onClick={onContinue}>Tiếp tục</Button><Button className="w-full" size="48" variant="secondary" onClick={onLater}>{required?"Đăng xuất":"Để sau"}</Button></div>
    </div>
  </BottomSheet>
}
export function SecurityPinPreview(){const params=useSearchParams(),query=params.get("state"),screen=isPinScreen(query)?query:params.get("flow")==="forgot"?"forgot-entry":"pin-entry";return <Preview key={screen+params.get("attempts")} screen={screen}/>}
