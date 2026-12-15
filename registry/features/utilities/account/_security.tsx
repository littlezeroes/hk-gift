"use client"
/* user 02/12 "smart OTP chưa full như figma xem cả page đó" — Figma Handoff Smart OTP (UXNpXmZpIIhADkqwM3l1SX, page Smart OTP):
   Trung tâm bảo mật · Thay đổi mã PIN · ON/OFF sinh trắc học xác thực giao dịch · Thiết lập lại / quên PIN.
   Chỉ dùng UI hiện có: khung Cài đặt (AccountFrame), ItemListItem, Toggle, BottomSheet, PinInput, KeypadIOS, AuthStepLayout,
   FeedbackState + ổ khoá Smart OTP, FaceIdHud. Nội dung chữ theo Figma; "V-Smart Pay" → "VinPay". State xem thử: ?s=… */
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { SecurityLockIcon, FaceIdIcon, FingerPrintIcon, InformationCircleIcon, ArrowRight01Icon, ShieldKeyIcon } from "@hugeicons/core-free-icons"
import { Phone, Footer } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { AuthStepLayout, FaceIdHud } from "@core-app/(vsp)/core-wallet/flows/_auth-layout"
import { AccountFrame, useAccountNav } from "./_frame"
import css from "./account.module.css"

type Mode = "change" | "reset"
const PREVIEW = "135790"
const MISMATCH = "Mã PIN không trùng khớp, vui lòng thử lại"
const NOTE = ["Dùng Sinh trắc học thiết bị hoặc mã PIN đã tạo khi kích hoạt để truy cập và tạo mã Smart OTP.", "Mỗi mã Smart OTP tạo ra chỉ được sử dụng 01 lần và hiệu lực trong 30 giây.", "PIN Smart OTP bị hủy hiệu lực sau 5 lần nhập sai liên tiếp. Khi đó bạn cần thiết lập lại PIN để tiếp tục sử dụng.", "Các thông số trên có thể thay đổi và thông báo từng thời kỳ."]

const lock = (open: boolean) => <ImageFrame src={`/core-wallet/otp/${open ? "lock-open" : "lock"}@3x.png`} alt="" ratio={null} className="!w-[120px] !h-[120px] !bg-transparent [&_img]:object-contain" />

/** Figma "[Screen] Smart OTP Confirm": sheet nhập mã PIN (hiện tại) — ổ khoá, 6 chấm, Hiện mã PIN · Quên mã PIN?, bàn phím số iOS. */
function PinSheet({ title, value, error, onKey, onClose, onForgot }: { title: string; value: string; error?: string; onKey: (k: string) => void; onClose: () => void; onForgot: () => void }) {
  const [show, setShow] = React.useState(false)
  return <BottomSheet open title="" onBack={onClose} onClose={onClose} closeIcon="x">
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)]">
      {/* Huy 10/12 "icon glass" cho mọi màn PIN: khoá glass 3D như sheet Nhập mã PIN Smart OTP của ví */}<ImageFrame src="/core-wallet/otp/lock@3x.png" alt="" ratio={null} className="!size-[72px] shrink-0 !bg-transparent [&_img]:object-contain" />
      <p className="vp-type-title-s text-center">{title}</p>
      <PinInput variant="asterisk" length={6} value={value} secure={!show} error={!!error} errorMessage={error} autoFocus />
      <div className="flex w-full items-center justify-between"><TextButton size="20" onClick={() => setShow(v => !v)}>{show ? "Ẩn mã PIN" : "Hiện mã PIN"}</TextButton><TextButton size="20" variant="secondary" onClick={onForgot}>Quên mã PIN?</TextButton></div>
    </div>
    <div className="mt-[var(--vp-space-stack-lg)]"><KeypadIOS onPress={k => onKey(k)} onDel={() => onKey("del")} /></div>
  </BottomSheet>
}

/** Màn Trung tâm bảo mật (Figma): nhóm Xác thực giao dịch (Smart OTP · Đã kích hoạt, Đổi PIN Smart OTP, Dùng sinh trắc học thiết bị). */
function Center({ bio, onBio, onChangePin, overlay, onBack }: { bio: boolean; onBio: (v: boolean) => void; onChangePin: () => void; overlay?: React.ReactNode; onBack: () => void }) {
  return <AccountFrame title="Trung tâm bảo mật" onBack={onBack} scenarioId="security-center" overlay={overlay}>
    <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)]" aria-label="Xác thực giao dịch">
      <p className="vp-type-title-xs px-[var(--vp-space-stack-xs)] pb-[var(--vp-space-stack-sm)]">Xác thực giao dịch</p>
      <div className={`${css.card} bg-background`}>
        <ItemListItem className={css.row} label="Smart OTP" prefixType="icon" prefix={<Icon icon={ShieldKeyIcon} size={22} aria-hidden />} suffix={<Badge variant="success">Đã kích hoạt</Badge>} />
        <ItemListItem className={css.row} label="Đổi PIN Smart OTP" prefixType="icon" prefix={<Icon icon={SecurityLockIcon} size={22} aria-hidden />} showChevron onPress={onChangePin} />
        <ItemListItem className={css.row} label="Dùng sinh trắc học thiết bị" subtitle="Thay mã PIN Smart OTP" prefixType="icon" prefix={<Icon icon={FaceIdIcon} size={22} aria-hidden />} suffix={<Toggle checked={bio} onChange={onBio} aria-label="Dùng sinh trắc học thiết bị thay mã PIN Smart OTP" />} />
      </div>
    </section>
    <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]" aria-label="Đăng nhập & mở khóa">
      <p className="vp-type-title-xs px-[var(--vp-space-stack-xs)] pb-[var(--vp-space-stack-sm)]">Đăng nhập & mở khóa</p>
      <div className={`${css.card} bg-background`}>
        <ItemListItem className={css.row} label="Đổi mật khẩu đăng nhập" prefixType="icon" prefix={<Icon icon={SecurityLockIcon} size={22} aria-hidden />} showChevron />
        <ItemListItem className={css.row} label="Dùng sinh trắc học thiết bị" subtitle="Thay mật khẩu đăng nhập" prefixType="icon" prefix={<Icon icon={FaceIdIcon} size={22} aria-hidden />} suffix={<Toggle defaultChecked aria-label="Dùng sinh trắc học thiết bị thay mật khẩu đăng nhập" />} />
      </div>
    </section>
  </AccountFrame>
}

/** Cài đặt mã PIN Smart OTP (mới) — 1 màn 2 ô + Lưu ý, như màn kích hoạt. */
function NewPin({ mode, step, first, code, error, onKey, onBack, onConfirm }: { mode: Mode; step: 1 | 2; first: string; code: string; error: string; onKey: (k: string) => void; onBack: () => void; onConfirm: () => void }) {
  /* Figma: nút "Xác nhận" trên bàn phím — bật khi đã nhập đủ cả 2 ô. */
  return <AuthStepLayout scenarioId={`sotp-${mode}-pin`} onBack={onBack} footer={<Footer label="Xác nhận" disabled={!(step === 2 && code.length === 6)} onAction={onConfirm} systemKeypad onKey={onKey} />}
    title={mode === "change" ? "Cài đặt mã PIN Smart OTP mới" : "Cài đặt mã PIN Smart OTP"}
    field={<div className="flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-xs">Nhập mã PIN Smart OTP</p><PinInput key="n1" className="!items-start [&_[data-slot=pin-input-indicator-row]]:justify-start [&_[data-slot=pin-input-message]]:text-left" /* user 02/12 "PIN align trái" (Figma Cài đặt mã PIN) */ variant="asterisk" length={6} value={step === 1 ? code : first} secure autoFocus={step === 1} disabled={step !== 1} /></div>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-xs">Nhập lại mã PIN Smart OTP</p><PinInput key="n2" className="!items-start [&_[data-slot=pin-input-indicator-row]]:justify-start [&_[data-slot=pin-input-message]]:text-left" /* user 02/12 "PIN align trái" (Figma Cài đặt mã PIN) */ variant="asterisk" length={6} value={step === 2 ? code : ""} secure disabled={step !== 2} error={!!error} errorMessage={error || undefined} autoFocus={step === 2} /></div>
      <div className="rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s"><p className="vp-type-title-xs">Lưu ý</p><ul className="mt-[var(--vp-space-stack-sm)] list-disc pl-[var(--vp-space-stack-xl)] flex flex-col gap-[var(--vp-space-stack-xs)]"><li>Tránh sử dụng ngày sinh</li><li>Tránh chọn các dãy số theo thứ tự 123456. 987654,hoặc các dãy lập như 111111, 222222</li><li>Không dùng lại mã PIN đã thiết lập ở nơi khác</li></ul></div>
    </div>} />
}

function Result({ mode, ok, noteOpen, onNote, bio, onBio, onDone, onRetry }: { mode: Mode; ok: boolean; noteOpen: boolean; onNote: (v: boolean) => void; bio: boolean; onBio: (v: boolean) => void; onDone: () => void; onRetry: () => void }) {
  /* Figma: thất bại có 2 nút — Đổi PIN: "Về trang chủ | Thử lại"; Quên PIN: "Quay lại | Thử lại". */
  if (!ok) return <Phone title="" headerTone="white" scenarioId={`sotp-${mode}-failed`} onBack={onDone} footer={<Footer secondary={<div className="grid w-full grid-cols-2 gap-[var(--vp-space-stack-md)]"><Button variant="secondary" className="w-full" onClick={onDone}>{mode === "change" ? "Về trang chủ" : "Quay lại"}</Button><Button className="w-full" onClick={onRetry}>Thử lại</Button></div>} />}>
    <div className="flex min-h-full flex-col justify-center px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]" /* user 02/12 canh giữa */>
      <FeedbackState variant="status" className="[&>div>div:first-child]:!size-[120px]" icon={lock(false)} title={mode === "change" ? "Đổi mã PIN Smart OTP thất bại" : "Cài đặt mã PIN thất bại"} description="Quá trình thiết lập mã PIN mới chưa thành công. Xin vui lòng thử lại." />
    </div>
  </Phone>
  return <Phone title="" headerTone="white" scenarioId={`sotp-${mode}-success`} onBack={onDone} footer={<Footer label={mode === "reset" ? "Hoàn tất" : "Về trang chủ"} onAction={onDone} />}>
    <div className="flex min-h-full flex-col px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-section-gap)]">
      {/* user 02/12 "cụm content chưa center, fix tương tự": cụm hình + chữ canh giữa phần trống phía trên các dòng đáy */}
      <div className="flex flex-1 flex-col justify-center"><FeedbackState variant="status" className="px-0 pt-0 pb-0 [&>div>div:first-child]:!size-[120px]" icon={lock(true)} title={mode === "change" ? "Đổi mã PIN Smart OTP thành công" : "Cài đặt mã PIN Smart OTP thành công"} description="Bạn hãy ghi nhớ mã PIN để sử dụng cho các giao dịch trên VinPay nhé!" /></div>
      <div className="mt-auto flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-section-gap)]">
        <label className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-list-group)] border border-border px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s"><span className="flex items-center gap-[var(--vp-space-inline-md)]"><Icon icon={FingerPrintIcon} size={20} />Dùng sinh trắc học thiết bị thay mã PIN Smart OTP</span><Toggle checked={bio} onChange={onBio} aria-label="Dùng sinh trắc học thiết bị thay mã PIN Smart OTP" /></label>
        <button type="button" className="flex items-center gap-[var(--vp-space-inline-md)] rounded-[var(--vp-radius-list-group)] border border-border px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s text-left" onClick={() => onNote(true)}><Icon icon={InformationCircleIcon} size={20} /><span className="flex-1">Lưu ý về Smart OTP</span><Icon icon={ArrowRight01Icon} size={20} /></button>
      </div>
    </div>
    <BottomSheet open={noteOpen} title="Lưu ý" onBack={() => onNote(false)} onClose={() => onNote(false)} closeIcon="x">
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] vp-type-body-m">
        <ul className="list-disc pl-[var(--vp-space-stack-xl)] flex flex-col gap-[var(--vp-space-stack-sm)]">{NOTE.map(t => <li key={t}>{t}</li>)}</ul>
        <Button variant="secondary" onClick={() => onNote(false)}>Đóng</Button>
      </div>
    </BottomSheet>
  </Phone>
}

/** ?s= center | center-on | bio-pin | bio-faceid | change-pin | change-pin-invalid | change-new | change-new2 | change-mismatch | change-success | change-note | change-failed
 *  | reset-pin | reset-new | reset-new2 | reset-mismatch | reset-success | reset-failed */
export function SecurityCenter() {
  const s = useSearchParams().get("s") ?? "center"
  const nav = useAccountNav()
  const [state, setState] = React.useState(s)
  const [bio, setBio] = React.useState(s === "center-on" || s === "bio-faceid")
  const [code, setCode] = React.useState("")
  const [first, setFirst] = React.useState(s.endsWith("-new2") || s.endsWith("-mismatch") ? PREVIEW : "")
  const [error, setError] = React.useState(s === "change-pin-invalid" ? "Mã PIN không hợp lệ" : s.endsWith("-mismatch") ? MISMATCH : "")
  const [noteOpen, setNoteOpen] = React.useState(s === "change-note")
  const go = (next: string) => { setState(next); setCode(""); setError("") }
  const back = () => nav("/core-wallet/account")
  const mode: Mode = state.startsWith("reset") ? "reset" : "change"
  const typePin = (k: string, done: (v: string) => void) => { if (k === "del") { setCode(c => c.slice(0, -1)); setError(""); return } if (code.length >= 6) return; const next = code + k; setCode(next); setError(""); if (next.length === 6) done(next) }
  if (state === "center" || state === "center-on" || state === "bio-pin" || state === "bio-faceid" || state === "change-pin" || state === "change-pin-invalid" || state === "reset-pin") {
    const sheet = state === "bio-pin" ? <PinSheet title="Nhập mã PIN Smart OTP" value={code} onKey={k => typePin(k, () => { setState("bio-faceid"); setCode("") })} onClose={() => go("center")} onForgot={() => go("reset-pin")} />
      : state === "change-pin" || state === "change-pin-invalid" ? <PinSheet title="Nhập mã PIN Smart OTP hiện tại" value={code} error={error || undefined} onKey={k => typePin(k, () => go("change-new"))} onClose={() => go("center")} onForgot={() => go("reset-pin")} />
      : state === "reset-pin" ? <PinSheet title="Nhập mã PIN Smart OTP" value={code} onKey={k => typePin(k, () => go("center"))} onClose={() => go("center")} onForgot={() => go("reset-new")} />
      : null
    return <>
      <Center bio={bio} onBio={v => { if (v) go("bio-pin"); else { setBio(false); go("center") } }} onChangePin={() => go("change-pin")} overlay={sheet} onBack={back} />
      {state === "bio-faceid" && <FaceIdHud />}
    </>
  }
  if (state.endsWith("-new") || state.endsWith("-new2") || state.endsWith("-mismatch")) {
    const step: 1 | 2 = state.endsWith("-new") ? 1 : 2
    return <NewPin mode={mode} step={step} first={first} code={code} error={error}
      onBack={() => step === 2 ? go(`${mode}-new`) : go(mode === "change" ? "change-pin" : "reset-pin")}
      onConfirm={() => { if (code === first) go(`${mode}-success`); else { setCode(""); setError(MISMATCH) } }}
      onKey={k => typePin(k, v => { if (step === 1) { setFirst(v); go(`${mode}-new2`) } })} />
  }
  return <Result mode={mode} ok={!state.endsWith("-failed")} noteOpen={noteOpen} onNote={setNoteOpen} bio={bio} onBio={setBio} onDone={back} onRetry={() => go(`${mode}-new`)} />
}
