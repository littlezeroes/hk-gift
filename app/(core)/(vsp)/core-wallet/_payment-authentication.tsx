"use client"
import { SearchPrism } from "@vsp/design-system/react-dom/search-prism"

import * as React from "react"

import { Button } from "@vsp/design-system/components/base/button/button"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import css from "./payment-authentication.module.css"
import { transitionPayment } from "./_transaction-check"

type Phase = "generating" | "code" | "verifying" | "success"
/** Smart OTP fetch states (Figma wROJ8 40025614:32767 "Smart OTP States Preview"). */
export type SmartOtpStatus = "loading" | "refreshing" | "error" | "expired"
const STATUS_TEXT: Record<SmartOtpStatus,string> = { loading: "Đang lấy mã Smart OTP...", refreshing: "Đang tạo mã mới...", error: "Không thể lấy mã. Vui lòng thử lại.", expired: "Mã đã hết hạn. Vui lòng lấy mã mới." }

export function PaymentAuthentication({ amount, recipient, onBack, onComplete, finishLabel="Xem kết quả giao dịch", autoAdvance=true, initialStatus, backIcon="close" }: {
  amount:string;recipient:string;onBack:()=>void;onComplete:()=>void;finishLabel?:string;autoAdvance?:boolean
  /** Preview a fetch state; loading/refreshing hold until left, error/expired offer their recovery action. */
  backIcon?: "back" | "close"
  initialStatus?:SmartOtpStatus
}) {
  /* Figma không có bước "Đang tạo mã xác thực": vào thẳng mã + CTA Xác thực (user 2026-11-13). Trạng thái tải mã riêng dùng initialStatus. */
  const [phase,setPhase]=React.useState<Phase>("code")
  const [status,setStatus]=React.useState<SmartOtpStatus|null>(initialStatus??null)
  const statusTimer=React.useRef<ReturnType<typeof setTimeout>|null>(null)
  React.useEffect(()=>()=>{if(statusTimer.current)clearTimeout(statusTimer.current)},[])
  const recover=()=>{if(status==="error"){setStatus(null);return}setStatus("refreshing");statusTimer.current=setTimeout(()=>setStatus(null),reduced?0:900)}
  const [code,setCode]=React.useState("123456")
  const [reduced,setReduced]=React.useState(false)
  const completeRef=React.useRef(onComplete),sheetRef=React.useRef<HTMLDivElement>(null)
  const submitted=React.useRef(false)
  React.useEffect(()=>{completeRef.current=onComplete},[onComplete])
  React.useEffect(()=>{
    const query=matchMedia("(prefers-reduced-motion: reduce)")
    const update=()=>setReduced(query.matches)
    update();query.addEventListener("change",update)
    return()=>query.removeEventListener("change",update)
  },[])
  React.useEffect(()=>{
    if (phase === "generating" && !status) {
      const timer = setTimeout(() => {
        // Local UI fixture. Native authentication and bank-issued sOTP are external.
        setCode("123456")
        setPhase("code")
      }, reduced ? 0 : 120)
      return () => clearTimeout(timer)
    }
    if (phase === "verifying") {
      let active = true
      // The local fixture resolves immediately. A real integration waits for its result.
      void Promise.resolve().then(() => { if (active) setPhase("success") })
      return () => { active = false }
    }
    if (phase === "success" && autoAdvance) {
      // Only the short CTA contraction precedes the receipt transition.
      const timer = setTimeout(() => transitionPayment(() => completeRef.current(), "sheet"), reduced ? 0 : 420)
      return () => clearTimeout(timer)
    }
  }, [phase,reduced,autoAdvance,status])
  /* Focus the sheet container (not the CTA / close X): programmatic focus on a button paints the focus ring (recurring-errors: overlay focus). */
  React.useEffect(()=>{sheetRef.current?.focus({ preventScroll: true })},[])
  const confirm = () => {
    if (phase !== "code" || submitted.current) return
    submitted.current = true
    setPhase("verifying")
  }
  /* Tap: Apple-style light runs around the sheet and across the code, then the payment confirms. */
  const [holding,setHolding]=React.useState(false)
  const holdTimer=React.useRef<ReturnType<typeof setTimeout>|null>(null)
  const press=()=>{if(phase!=="code"||holdTimer.current)return;setHolding(true);holdTimer.current=setTimeout(()=>{confirm()},reduced?0:280)}
  React.useEffect(()=>()=>{if(holdTimer.current)clearTimeout(holdTimer.current)},[])
  const labels: Record<Phase,string> = { generating: "Đang tạo mã xác thực", code: "Xác thực", verifying: "Đang xử lý", success: "Giao dịch thành công" } // dls-allow: receipt-shared — nhãn bước xác thực, không phải màn kết quả
  const ctaLabel = status==="error"||status==="expired" ? labels.code : labels[phase]
  return <div className={css.screen} data-payment-auth data-phase={phase} data-holding={holding||undefined} data-core-phone>
    <div className={css.goldBackdrop} aria-hidden="true" data-smart-otp-backdrop />
    <Header hostTypography showNavigationBar={false} background={false} className="absolute top-0 z-[1]" />
    <div className={css.scrim} aria-hidden="true" onClick={onBack}/>
    <div ref={sheetRef} tabIndex={-1} className={`${css.sheet} outline-none`} data-payment-sheet role="dialog" aria-modal="true" aria-label="Xác thực giao dịch">
    <IconButton icon={backIcon} label={backIcon === "back" ? "Quay lại" : "Đóng xác thực"} className={css.close} onClick={onBack} />
    <main className={css.content}>
      <section className={css.authentication} aria-label="Mã Smart OTP của bạn" data-ready={phase!=="generating"||undefined}>
        <span className={css.orb} aria-hidden="true">
          <span className={css.orbBurst}/>
          <span className={css.orbBall}>
            <span className={css.orbMedia}><SearchPrism running /></span>
          </span>
          <ImageFrame className={`${css.orbLock} !bg-transparent`} src="/core-wallet/otp/lock@3x.png" alt="" />
          <ImageFrame className={`${css.orbLockOpen} !bg-transparent`} src="/core-wallet/otp/lock-open@3x.png" alt="" />
        </span>
        <h1 className={css.title}>Mã Smart OTP của bạn</h1>
        <p className={css.description}>Sau khi bấm Xác thực, mã OTP sẽ được tự động điền để hoàn tất giao dịch.</p>
        <div className={css.codeBox}>
          {status ? <>
            <p role="status" className="vp-type-body-m text-foreground text-center py-[var(--vp-space-stack-md)]">{STATUS_TEXT[status]}</p>
            {(status==="error"||status==="expired")&&<Button variant="secondary" className="w-full" onClick={recover}>{status==="error"?"Thử lại":"Lấy mã mới"}</Button>}
          </> : <>
          <output className={css.code} aria-label="Mã Smart OTP" aria-busy={phase==="generating"}>
            {(code||"••••••").split("").map((char,index)=><i key={`${index}-${char}`} className={css.digit} data-char={char} style={{"--i":index} as React.CSSProperties}>{char}</i>)}
          </output>
          <span className={css.codeLine} aria-hidden="true"/>
          </>}
        </div>
      </section>
    </main>
    <FixedBottom className={`${css.footer} bg-transparent`} showHomeIndicator data-core-footer>
      <div className={css.buttonTrack}><Button data-payment-action variant="primary" motion="none" className={css.confirm} aria-disabled={phase!=="code"} onClick={press} /* không khoá thật: nút giữ màu primary khi đang xử lý; press tự bỏ qua ngoài bước code */ aria-label={ctaLabel}>{/* Huy 10/12 "bỏ cái check tròn": xong giao dịch nút giữ nguyên, chỉ quay tải rồi sang kết quả */phase==="verifying"||phase==="success"?<span className={css.spinner}/>:<span>{ctaLabel}</span>}</Button></div>
      {phase==="success"&&!autoAdvance&&<Button variant="secondary" className={css.finish} onClick={()=>transitionPayment(onComplete,"sheet")}>{finishLabel}</Button>}
    </FixedBottom>
    </div>
  </div>
}
