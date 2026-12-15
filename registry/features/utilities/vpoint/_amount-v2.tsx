"use client"
/* Huy 09/12 "đổi hết sang màn số tiền mới": Nạp / Chuyển VPoint dùng màn số tiền Header bên nhận như ví (core-wallet/flows/_money-v2):
   tên bên nhận + dòng phụ giữa header, nút phải; số lớn (đơn vị VPoint thay đ); lời nhắn / hoá đơn dưới số; phương thức + cảnh báo sát nút;
   bàn phím dưới nút. VPoint có quy đổi / phí → nút Tiếp tục: bàn phím trượt xuống (--vp-duration-320 · --vp-easing-product-resize),
   bảng Tổng (đúng các dòng cũ) hiện dần, nút đổi sang hành động chính. Chạm số → về bước nhập, bàn phím mở lại.
   Bàn phím cũng đóng khi mở sheet (phương thức, hoá đơn, lời nhắn, chi tiết, phí, xác thực) và mở lại khi sheet đóng. */
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { AmountHero } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { cn } from "@core/lib/utils"
import { PayCta, PayHomeBar } from "@core-app/(vsp)/core-wallet/_parts"
import { Phone } from "@core-app/(vsp)/core-wallet/flows/_ui"
import s from "@core-app/(vsp)/core-wallet/amount-v2/amount-v2.module.css"
import vp from "./vpoint.module.css"

export function VPointAmountScreen({ scenarioId, name, detail, trailing, onBack, value, onKey, hint, error, note, bottom, review, cta, onConfirm, ready, loading, overlay, needsReview = true, takeover, noteDefault }: {
  scenarioId: string; name: string; detail: string; trailing?: React.ReactNode; onBack: () => void
  /** Số VPoint đã định dạng ("" = chưa nhập). */ value: string; onKey: (key: string) => void
  /** Dòng dưới số khi không lỗi (VPoint khả dụng, Tối đa). */ hint?: React.ReactNode; error?: string
  note?: React.ReactNode; /** Cụm sát nút: phương thức thanh toán, cảnh báo, điều khoản. */ bottom?: React.ReactNode
  /** Bảng Tổng cũ (PayBill) — hiện sau khi bấm Tiếp tục. */ review: React.ReactNode
  cta: string; onConfirm: () => void; ready: boolean; loading: boolean; overlay?: React.ReactNode
  /** Có quy đổi / phí (Nạp) → Tiếp tục rồi bảng Tổng. Miễn phí (Chuyển) → bảng giữ như cũ dưới số, nút chính đóng bàn phím rồi đi tiếp. */ needsReview?: boolean
  /** Màn chiếm toàn khung (Smart OTP): không vẽ header màn số tiền phía sau. */ takeover?: React.ReactNode
  /** Lời nhắn chưa sửa (trống / câu mặc định) → chữ nhạt. */ noteDefault?: boolean
}) {
  const kb = useSearchParams().get("kb")
  const [step, setStep] = React.useState<"enter" | "review">(kb === "review" ? "review" : "enter")
  React.useEffect(() => { if (kb) return; if (!ready) setStep("enter") }, [ready, kb])
  const [paying, setPaying] = React.useState(false)
  const keypadOpen = step === "enter" && !overlay && !paying
  React.useEffect(() => { if (overlay || takeover) setPaying(false) }, [overlay, takeover])
  const go = () => {
    if (needsReview && step === "enter") { setStep("review"); return }
    if (!needsReview && keypadOpen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPaying(true); return }
    onConfirm()
  }
  const keypadClosed = (event: React.TransitionEvent) => { if (event.target !== event.currentTarget || !paying) return; onConfirm() }
  const reopen = () => { setStep("enter"); setPaying(false) }
  const footer = <div className={s.footer} data-core-footer>
    <PayCta cta={!needsReview || step === "review" ? cta : "Tiếp tục"} onCta={go} disabled={!ready || loading || paying} loading={loading || paying} secure={false} />
    <div className={s.keypad} data-open={keypadOpen || undefined} aria-hidden={!keypadOpen} onTransitionEnd={keypadClosed}>
      <div className={s.keypadInner}><Keyboard variant="payment" onPress={onKey} onDel={() => onKey("del")} /></div>
    </div>
    <PayHomeBar />
  </div>
  if (takeover) return <>{takeover}</>
  return <Phone title="" onBack={() => step === "review" ? reopen() : onBack()} scenarioId={scenarioId} headerTone="white" footer={footer} overlay={overlay} trailing={trailing}
    headerCenter={<div className={s.recipientHeader} data-recipient-title><span className={s.headerName}>{name}</span><span className={s.headerDetail}>{detail}</span></div>}>
    <div className={s.screen} data-step={step}>
      <div className={cn(s.amount, vp.amount)} onClick={step === "review" || paying ? reopen : undefined} data-editable={step === "review" || undefined}>
        <AmountHero value={value} unit="VPoint" readOnly={!keypadOpen} invalid={!!error} />
        {error ? <div className={s.errorRow}><p className={s.error} role="alert">{error}</p></div> : hint}
        {note && <div className={s.note} data-note-default={noteDefault || undefined} onClick={e => e.stopPropagation()}>{note}</div>}
      </div>
      {(!needsReview || step === "review") && <div className={cn(s.review, vp.review)}>{review}</div>}
      {bottom}
    </div>
  </Phone>
}
