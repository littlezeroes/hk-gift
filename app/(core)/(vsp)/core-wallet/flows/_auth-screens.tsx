"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

import * as React from "react"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { FingerPrintIcon, LinkSquare01Icon, SecurityCheckIcon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Phone, Footer, ContentSection, Button, TextButton, DetailsRows, Notice, PasteAction, useWalletName, useEarnName } from "./_ui"
import { AuthStepLayout, AppSwitch, CodeField, OtpResend } from "./_auth-layout"
import type { ScreenProps } from "./_types"
import { money, totalOf, SOURCES, fundingAuthentication, lastDigits } from "./_model"
import { PaymentAuthentication, type SmartOtpStatus } from "../_payment-authentication"
import { SYSTEM_ERRORS, systemErrorOf, type SystemErrorKind } from "./_system-errors"
import { FaceCaptureScreen } from "./_qr-pay"
import { MoneyScreen, fundingSlots } from "./_money-screens"
import { transitionPayment } from "../_transaction-check"

const BANK = "Techcombank"
/** Giao dịch cần khuôn mặt (loại C/D): prototype dùng ngưỡng > 10.000.000đ như Figma. */
export const FACE_THRESHOLD = 10_000_000
const isLive = (p: ScreenProps) => p.scenario.id.startsWith("live")
/** Ngân hàng nguồn đang chọn (Nạp) — tên trên màn OTP ngân hàng. */
const bankOf = (p: ScreenProps) => SOURCES.find(s => s.id === p.draft.source && s.bank)?.name ?? BANK

/** Completion for transactions that selected Smart OTP; not a universal funding prerequisite. */
export function afterSmartOtp(p: ScreenProps) {
  if (p.draft.origin !== "F14" && totalOf(p.draft) > FACE_THRESHOLD) { p.show("biometric", "face"); return }
  afterAuthentication(p)
}
/** Bước sau xác thực V-Smart: Nạp thẻ Napas · hosted form (F01) · chờ app ngân hàng (F02) · sheet lấy mã từ app ngân hàng (F03) · còn lại ra Kết quả. */
export function afterAuthentication(p: ScreenProps) {
  const origin = p.draft.product === "earn" && (p.draft.source === "wallet" || p.draft.purpose === "withdraw") ? "" : p.draft.origin
  if (p.draft.origin === "F14") p.show("payment-code", "ready")
  /* PRD_10 UC_1.1.5.3 (phiếu deposit, D029): thẻ Napas → hosted form Napas (webview) thay màn OTP trong app. */
  else if (["F01", "F02", "F03"].includes(origin)) {
    const method = fundingAuthentication(p.draft)
    if (method === "napas") p.show("otp", "napas")
    else p.show("bank-handoff", method === "app-approval" ? "countdown" : "sheet")
  }
  else p.complete("success")
}

/** Figma 40026645:184816 — "Chuyển sang ứng dụng … để lấy mã xác thực": DLS BottomSheet (X), app pair, 3s countdown CTA. */
function OpenBankAppSheet({ bank, onClose, onOpen, auto }: { bank: string; onClose: () => void; onOpen: () => void; /** Đếm 3s rồi tự mở app (đi tay); state catalog giữ sheet đứng yên. */ auto: boolean }) {
  const [left, setLeft] = React.useState(3)
  const openRef = React.useRef(onOpen)
  React.useEffect(() => { openRef.current = onOpen }, [onOpen])
  React.useEffect(() => { if (!auto || isFlowPreview()) return; const id = setInterval(() => setLeft(n => Math.max(0, n - 1)), 1000); return () => clearInterval(id) }, [auto])
  React.useEffect(() => { if (left === 0) openRef.current() }, [left])
  return <BottomSheet open title="" onBack={onClose} onClose={onClose} closeIcon="x">
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-sm)] text-center">
      <AppSwitch bank={bank} align="center" />
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
        <p className="[font-family:var(--vp-type-title-m-family)] [font-size:var(--vp-type-title-m-size)] [line-height:var(--vp-type-title-m-line-height)] [font-weight:var(--vp-type-title-m-weight)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">Chuyển sang ứng dụng {bank} để lấy mã xác thực</p>
        <p className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]">Sau khi hoàn tất, ứng dụng sẽ tự động quay lại để tiếp tục.</p>
      </div>
      <Button variant="primary" className="w-full mt-[var(--vp-space-stack-sm)]" onClick={onOpen}>Mở ứng dụng {bank} ({left}s)</Button>
    </div>
  </BottomSheet>
}

const SMART_EXTRA = ["smart-reactivate", "smart-pin-locked", "smart-regen-limit", "smart-invalid", "smart-timeout"] as const

/** Overlay trên màn Smart OTP theo PRD Soft OTP (copy nguyên văn PRD). */
function SmartOverlay({ variant, onClose }: { variant: string; onClose: () => void }) {
  if (variant === "smart-invalid" || variant === "smart-timeout") return <div className="fixed inset-x-[var(--vp-space-screen-inset)] bottom-[calc(var(--vp-space-section-display-gap)_+_var(--vp-space-section-break))] z-[100]" role="status" aria-live="polite">
    <ToastBar type="error" onClose={onClose} body={variant === "smart-invalid" ? "Mã Smart OTP không hợp lệ, bạn vui lòng thử lại nhé." : "Đã có lỗi xảy ra. Vui lòng thử lại."} /></div>
  const d = variant === "smart-reactivate"
    ? { title: "Kích hoạt lại Smart OTP", description: "Nhằm bảo vệ an toàn tuyệt đối cho tài khoản của bạn, vui lòng kích hoạt lại Smart OTP trên thiết bị này.", primary: "Kích hoạt ngay", secondary: "Quay lại", icon: "info" as const }
    : variant === "smart-pin-locked"
    ? { title: "Bạn đã nhập sai PIN quá số lần cho phép", description: "Bạn đã nhập sai mã PIN 7 lần. Vui lòng cài đặt PIN mới để tiếp tục.", primary: "Cài đặt lại", secondary: "Để sau", icon: "error" as const }
    : { title: "Mã Smart OTP đã hết hiệu lực", description: "Bạn đã vượt quá số lần tạo lại mã. Vui lòng thực hiện lại giao dịch.", primary: "Đã hiểu", secondary: undefined, icon: "error" as const }
  return <Dialog open type="icon" iconType={d.icon} title={d.title} description={d.description} primaryLabel={d.primary} secondaryLabel={d.secondary} onClose={onClose}
    footerProps={{ showSecondary: !!d.secondary, primaryProps: { onClick: onClose }, secondaryProps: { onClick: onClose } }} />
}

/** Nhập PIN Smart OTP (PRD US-02 AC-04: chưa bật sinh trắc hoặc fallback): PIN 6 số, sai → hint số lần còn lại. */
function SmartPinScreen({ p, wrong }: { p: ScreenProps; wrong: boolean }) {
  const [pin, setPin] = React.useState(wrong ? "123456" : "")
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={p.back} title="Nhập mã PIN Smart OTP" description="Nhập mã PIN 6 số để tạo mã xác thực giao dịch."
    intro={<PinInput className="!items-start [&_[data-slot=pin-input-indicator-row]]:justify-start [&_[data-slot=pin-input-message]]:text-left" /* user 03/12 "PIN Smart OTP full screen phải align left" */ variant="asterisk" length={6} value={pin} onChange={setPin} secure error={wrong && pin.length === 6} errorMessage={wrong && pin.length === 6 ? "Mã PIN không chính xác. Bạn còn 4 lần thử." : undefined} autoFocus />}
    footer={<Footer keypad keypadVariant="transfer-pin" onKey={k => setPin(c => k === "del" ? c.slice(0, -1) : (c.length === 6 ? k : (c + k)).slice(0, 6))} />} />
}

export function OtpScreen(p: ScreenProps) {
  const wallet = useWalletName()
  const earn = useEarnName()
  const v = p.scenario.variant
  /* F03 = mã 8 số lấy trong app ngân hàng; "eight*" = OTP SMS 8 số của một số ngân hàng (MB). Cùng một CodeField, chỉ đổi length. */
  const bankCode = p.draft.origin === "F03" && !v.startsWith("smart")
  const length = bankCode || v.startsWith("eight") ? 8 : 6
  const bank = bankCode ? BANK : bankOf(p)
  const [code, setCode] = React.useState(v === "filled" || v === "error-filled" || v === "eight-error" ? "12345678".slice(0, length) : ["partial", "compact"].includes(v) ? "123" : "")
  const [error, setError] = React.useState(v.startsWith("error") || v.endsWith("-error"))
  /* Figma cũ 40020881:181184: Back khi đang nhập OTP nạp tiền → dialog "Chưa hoàn tất nạp tiền" (Thoát / Tiếp tục). */
  const [exitAsk, setExitAsk] = React.useState(v === "exit")
  /* F03: sau Smart OTP → sheet "Chuyển sang ứng dụng …" đếm 3s (Figma 40026645:184816, PRD SC_09) → app ngân hàng → quay lại, mã tự điền (40039345:196346). */
  const [sheet, setSheet] = React.useState(v === "sheet")
  const askExit = !bankCode && p.draft.purpose === "topup"
  const [remaining, setRemaining] = React.useState(v === "expired" ? 0 : 60)
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => { if (isFlowPreview()) return; const id = setInterval(() => setRemaining(n => Math.max(0, n - 1)), 1000); return () => { clearInterval(id); if (timer.current) clearTimeout(timer.current) } }, [])
  const locked = v === "locked"
  /* otp:smart-loading | -refreshing | -error | -expired → Smart OTP fetch states (F25, Figma wROJ8 40025614:32767). */
  const smart = v.startsWith("smart")
  const smartStatus = v.startsWith("smart-") && !SMART_EXTRA.includes(v as typeof SMART_EXTRA[number]) && v !== "smart-pin" && v !== "smart-pin-wrong" ? v.slice(6) as SmartOtpStatus : undefined
  /* PRD Soft OTP US-02 corner cases trên màn Smart OTP (user 2026-11-19 "thêm hết các màn UI đang trống"):
     popup Kích hoạt lại · popup sai PIN quá số lần · quá số lần sinh mã · toast mã không hợp lệ / timeout · nhập PIN (khi chưa bật sinh trắc). */
  const extra = SMART_EXTRA.includes(v as typeof SMART_EXTRA[number])
  /* Napas hosted form (PRD_10 UC_1.1.5.3): state otp:napas / otp:napas-exit; đi tay F01: Smart OTP → afterAuthentication mở form này. */
  if (v === "napas" || v === "napas-exit") return <NapasFormScreen p={p} exit={v === "napas-exit"} />
  if (smart && (v === "smart-pin" || v === "smart-pin-wrong")) return <SmartPinScreen p={p} wrong={v === "smart-pin-wrong"} />
  if (smart) { const node = <PaymentAuthentication backIcon={p.draft.purpose === "transfer" ? "back" : "close"} initialStatus={smartStatus} amount={`${money(totalOf(p.draft))}đ`} recipient={p.draft.product === "earn" ? (p.draft.purpose === "topup" ? `Nạp vào ${earn}` : `Rút về ${p.draft.source === "wallet" ? wallet : SOURCES.find(s => s.id === p.draft.source)?.name ?? p.draft.linkedBank ?? wallet}`) : p.draft.viaEarn ? (p.draft.purpose === "topup" ? "Nạp vào Số dư sinh lời" : `Rút từ Số dư sinh lời về ${p.draft.bank}`) : p.draft.purpose === "topup" ? `Nạp vào ví ${wallet}` : p.draft.purpose === "withdraw" ? `Rút về ${p.draft.bank}` : p.draft.beneficiary} onBack={() => transitionPayment(p.back, "entry")} onComplete={() => afterSmartOtp(p)} />
    return extra ? <>{node}<SmartOverlay variant={v} onClose={p.back} /></> : node }
  const submit = (value: string) => {
    if (value.length !== length || locked || loading || (!bankCode && remaining === 0)) return
    setLoading(true)
    timer.current = setTimeout(() => { setLoading(false); if (p.draft.origin === "F14") p.show("payment-code", "ready"); else p.complete("success") }, 450)
  }
  /* PRD Nạp (OTP ngân hàng): nhập đủ ký tự thì tự gửi sang ngân hàng, không có CTA. Mã từ app ngân hàng (F03): CTA "Xác thực" chỉ hiện khi đủ 8 số. */
  const change = (next: string) => { setCode(next); setError(false); if (!bankCode) submit(next) }
  const overlay = exitAsk ? <Notice title="Chưa hoàn tất nạp tiền" description="Tiếp tục nhập OTP để tiếp tục nạp tiền" action="Tiếp tục" onAction={() => setExitAsk(false)} secondary="Thoát" onSecondary={() => { setExitAsk(false); p.back() }} onClose={() => setExitAsk(false)} />
    : sheet ? <OpenBankAppSheet bank={bank} auto={isLive(p)} onClose={() => setSheet(false)} onOpen={() => { setSheet(false); setCode("12345678"); setError(false); p.toast(`Đã lấy mã từ ${bank}`) }} />
    : undefined
  const title = locked ? "Tạm dừng xác thực" : bankCode ? "Nhập mã xác thực" : "Nhập mã xác thực OTP"
  /* PRD: "Mã OTP được {bankName} gửi đến {3 số đầu}****{4 số cuối}" — một khối, không xuống dòng giữa số. */
  const description = locked ? "Bạn đã đạt giới hạn thử mã. Vui lòng thử lại sau hoặc liên hệ hỗ trợ." : bankCode ? `Nhập mã xác thực từ ứng dụng ${bank}.` : `Mã OTP được ${bank} gửi đến 093****9222`
  /* Figma 40026645:184587: bàn phím số iOS luôn mở dưới ô mã (DLS KeypadIOS). */
  const typeKey = (key: string) => { if (loading) return; if (key === "del") { setCode(c => c.slice(0, -1)); setError(false) } else if (code.length < length) change(code + key) }
  const footer = locked ? <Footer label="Quay lại" onAction={p.back} />
    : bankCode && code.length === length ? <Footer label="Xác thực" loading={loading} onAction={() => submit(code)} systemKeypad onKey={typeKey} />
    : <Footer systemKeypad onKey={typeKey} />
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={askExit && !locked ? () => setExitAsk(true) : p.back} overlay={overlay} footer={footer}
    title={title} description={description}
    intro={bankCode && !locked ? <div className="flex flex-col items-start gap-[var(--vp-space-stack-lg)]">
      <TextButton size="20" onClick={() => p.show("help", "bank")}>Xem hướng dẫn</TextButton>
      <Button variant="secondary" className="w-full" onClick={() => setSheet(true)}>Mở ứng dụng {bank}</Button>
      <Divider className="w-full" />
    </div> : undefined}
    field={locked ? undefined : <CodeField label={bankCode ? "Nhập mã 8 chữ số" : undefined} length={length} value={code} onChange={change} error={error} disabled={loading}
      /* Figma 40039592:125846: link nhỏ "Dán" có icon bên phải nhãn — chỉ ngân hàng cho phép dán. */
      labelAction={bankCode && v === "paste" ? <PasteAction onClick={async () => { let text = ""; try { text = await navigator.clipboard.readText() } catch { /* prototype sample below */ } const digits = text.replace(/\D/g, ""); change((digits.length >= length ? digits : "12345678").slice(0, length)) }} /> : undefined}
      errorMessage={error ? "Mã OTP không đúng" : undefined}
      meta={!bankCode ? <OtpResend remaining={remaining} onResend={() => { setCode(""); setError(false); setRemaining(60); p.toast("Đã gửi lại mã xác thực") }} /> : undefined} />} />
}

export function BiometricScreen(p: ScreenProps) {
  const v = p.scenario.variant
  /* > 10tr → sau Smart OTP mới tới Chụp ảnh khuôn mặt (Figma 40026645:219687 → 219688/219689): không CTA, đi tay thì tự chụp. */
  if (["face", "scanning"].includes(v)) return <FaceCaptureScreen {...p} hold={!isLive(p)} onDone={() => afterAuthentication(p)} />
  /* Mã thanh toán (F14) giữ màn sinh trắc riêng. */
  if (p.draft.origin === "F14") return <DeviceBiometricScreen {...p} />
  /* Face ID nổi trên màn số tiền; sai lần 1 / lần 2 là dialog trên chính màn số tiền (Figma 40026645:184536 · 184539 · 184551). */
  /* user 2026-11-19 "các màn faceID phải là UI màn trước": QR có sẵn số tiền (F11 chuyển tiền, F16 VNPAY Type 4) xác nhận không bàn phím → Face ID nổi trên đúng màn đó. */
  const fixedAmount = ["F11", "F16", "F30"].includes(p.scenario.flowId)
  if (v === "pin" || v === "pin-wrong") return <MoneyScreen {...p} {...fundingSlots(p.draft)} fixedAmount={fixedAmount} pinSheet={v} />
  return <MoneyScreen {...p} {...fundingSlots(p.draft)} fixedAmount={fixedAmount} fido={v === "retry" || v === "failed" ? v : "scan"} />
}

function DeviceBiometricScreen(p: ScreenProps) {
  const v = p.scenario.variant
  /* Figma 40026645:184539 (sai lần 1): "Face Not Recognized · Try again" — DLS Dialog layout vertical: Thử lại Face ID (primary, trên) / Hủy.
     Figma 40026645:184551 + note 184559 (sai lần 2): chỉ còn một lối ra → chuyển sang nhập mã PIN; icon = DLS Slot Popup Error (solid). */
  const [attempt, setAttempt] = React.useState<"retry" | "failed" | null>(v === "retry" || v === "failed" ? v : null)
  const toPin = () => { setAttempt(null); p.show("otp", "smart") }
  const overlay = attempt === "retry" ? <Dialog open type="default" layout="vertical" title="Không nhận diện được khuôn mặt" description="Vui lòng thử lại." primaryLabel="Thử lại Face ID" secondaryLabel="Hủy" onClose={() => setAttempt(null)}
      footerProps={{ primaryProps: { onClick: () => { setAttempt(null); p.show("biometric", "waiting") } }, secondaryProps: { onClick: () => { setAttempt(null); p.back() } } }} />
    : attempt === "failed" ? <Notice iconType="error" title="Không nhận diện được khuôn mặt" description="Bạn đã thử Face ID 2 lần chưa thành công. Vui lòng nhập mã PIN Smart OTP để tiếp tục." action="Nhập mã PIN" onAction={toPin} onClose={toPin} />
    : undefined
  /* Same auth-step layout as OTP / mã ngân hàng: DLS Header large title + description (no hand-made h3 title). */
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={p.back} overlay={overlay} footer={<Footer label="Xác thực bằng Smart OTP" onAction={() => p.show("otp", "smart")} muted={!!attempt} />}
    title="Xác nhận đó là bạn" description="Sử dụng phương thức xác thực đã thiết lập để bảo vệ giao dịch của bạn.">
    <div className="flex justify-center py-[var(--vp-space-section-break)]"><div className="size-[132px] rounded-[var(--vp-radius-control-round)] bg-success-subtle flex items-center justify-center"><Icon icon={FingerPrintIcon} size={72} strokeWidth={1.25} className="text-foreground-success" /></div></div>
  </AuthStepLayout>
}

/** F03 lấy mã trong app ngân hàng = màn nhập mã (Figma 40038858:62874). F02 Techcombank (PRD_10 UC_1.1.5.1, phiếu deposit 2026-11-19):
 *  popup xác thực nổi trên màn số tiền (đếm ngược 03:00), thay màn chờ toàn màn Figma 40030320:88908. */
export function BankHandoffScreen(p: ScreenProps) {
  return p.draft.origin === "F03" ? <OtpScreen {...p} /> : <MoneyScreen {...p} {...fundingSlots(p.draft)} bankApproval />
}

/** PRD_10 UC_1.1.5.3 · thẻ Napas: VinPay mở hosted form của Napas trong webview (phiếu deposit, D029 — thay màn OTP trong app của Figma).
 *  Khung app (header trắng + X) bọc form giả lập của Napas: logo là asset thật, ô OTP (CodeField) + nút là component dùng chung. Back / X → popup
 *  "Bạn có muốn thoát?" (Thoát → đóng form, về màn trước · Ở lại). */
export function NapasFormScreen({ p, exit, link }: { p: ScreenProps; exit: boolean
  /** Liên kết thẻ Napas (phiếu link, PRD_10 UC_1.1.4.3): cùng form, đổi dòng thông tin + bước sau (mặc định tắt = Nạp thẻ Napas). */
  link?: { rows: { label: string; value: string }[]; onDone: () => void; onExit?: () => void } }) {
  const [ask, setAsk] = React.useState(exit)
  const [otp, setOtp] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const submit = () => { if (otp.length !== 6 || loading) return; setLoading(true); timer.current = setTimeout(() => { setLoading(false); if (link) link.onDone(); else p.complete("success") }, 450) }
  const overlay = ask ? <Notice iconType="none" title="Bạn có muốn thoát?" action="Ở lại" onAction={() => setAsk(false)} secondary="Thoát" onSecondary={() => { setAsk(false); (link?.onExit ?? p.back)() }} onClose={() => setAsk(false)} /> : undefined
  return <Phone title="" headerTone="white" close scenarioId={p.scenario.id} onBack={() => setAsk(true)} overlay={overlay}
    footer={<Footer label="Xác nhận" disabled={otp.length !== 6} loading={loading} onAction={submit} muted={ask} systemKeypad onKey={k => setOtp(c => k === "del" ? c.slice(0, -1) : (c + k).slice(0, 6))} />}>
    <div data-napas-hosted-form className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-lg)]">
      <ImageFrame src="/qr-scan/napas.png" alt="NAPAS" ratio={null} className="!w-[90px] !h-[24px] !bg-transparent [&_img]:object-contain" />
      <DetailsRows rows={link?.rows ?? [{ label: "Đơn vị chấp nhận thẻ", value: "VinPay" }, { label: "Số tiền", value: `${money(totalOf(p.draft))}đ` }, { label: "Số thẻ", value: lastDigits(bankCard(p)) }]} />
    </div>
    <CodeField label="Mã OTP" length={6} value={otp} onChange={setOtp} disabled={loading} meta={<p className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary">Mã OTP đã được gửi đến số điện thoại đăng ký thẻ</p>} />
  </Phone>
}
const bankCard = (p: ScreenProps) => (SOURCES.find(s => s.id === p.draft.source && s.bank)?.detail ?? "6789")

/* Kích hoạt Smart OTP (PRD Soft OTP): Kích hoạt ngay → SMS OTP → thiết lập PIN (2 lần) → thành công → quay lại giao dịch.
   Minh hoạ dùng cùng bộ ổ khoá 3D với màn Mã Smart OTP (R8). */
type ActivationStep = "intro" | "sms" | "pin" | "pin2" | "done" | "failed"
/* Mở từ luồng kích hoạt ví VinClub (variant "authen…", F25-S19…S27): bước đầu theo variant, xong về ví (returnTo) thay vì quay lại giao dịch. */
/* user 02/12 flow sOTP theo Figma Handoff Smart OTP (UXNpXmZpIIhADkqwM3l1SX 40021115:13558), chỉ dùng UI hiện tại: thêm OTP đã nhập, thất bại, sheet Lưu ý. */
const AUTHEN_STEP: Record<string, ActivationStep> = { authen: "intro", "authen-sms": "sms", "authen-sms-filled": "sms", "authen-failed": "failed", "authen-note": "done", "authen-pin": "pin", "authen-pin2": "pin2", "authen-pin2-error": "pin2", "authen-done": "done", "authen-network": "pin2", "authen-timeout": "pin2", "authen-system": "pin2" }
const PREVIEW_PIN = "135790"
function ActivationScreen(p: ScreenProps) {
  const variant = p.scenario.variant
  const authen = variant in AUTHEN_STEP
  const fixtureError = systemErrorOf(variant.replace("authen-", ""))
  const [step, setStep] = React.useState<ActivationStep>(AUTHEN_STEP[variant] ?? "intro")
  const [code, setCode] = React.useState(fixtureError ? PREVIEW_PIN : variant === "authen-sms-filled" ? "482915" : "")
  const [noteOpen, setNoteOpen] = React.useState(variant === "authen-note")
  const [bio, setBio] = React.useState(true)
  /* Mở thẳng bước Nhập lại (state xem thử): chưa có PIN bước trước thì nhận mã bất kỳ; state lỗi giữ mã mẫu. */
  const [pin, setPin] = React.useState(fixtureError || variant === "authen-pin2-error" || variant === "authen-pin2" ? PREVIEW_PIN : "")
  const [error, setError] = React.useState(variant === "authen-pin2-error" ? "Mã PIN không trùng khớp, vui lòng thử lại" : "")
  const [resendIn, setResendIn] = React.useState(128)
  React.useEffect(() => { if (step !== "sms" || resendIn <= 0 || isFlowPreview()) return; const t = setTimeout(() => setResendIn(n => n - 1), 1000); return () => clearTimeout(t) }, [step, resendIn])
  /* Lỗi khi gửi mã PIN để tạo Smart OTP: dialog Thử lại / Đóng (_system-errors). Thử lại = gửi lại, bản xem thử coi như thành công. */
  const [systemError, setSystemError] = React.useState<SystemErrorKind | null>(fixtureError)
  const to = (next: ActivationStep) => { setStep(next); setCode(""); setError("") }
  /* Về ví sau khi bật Smart OTP: báo host đóng lớp kích hoạt (như màn Kích hoạt thành công) rồi mở returnTo; không có returnTo thì về Home ví. */
  const leave = () => {
    const target = new URLSearchParams(window.location.search).get("returnTo")
    const safe = target && target.startsWith("/") && !target.startsWith("//") && !target.includes("\\") ? target : null
    if (window.parent !== window) window.parent.postMessage({ type: "vsp-activation-complete", level: 3, smartOtp: step === "done" /* chỉ báo đã bật khi xong; quay lại giữa chừng thì ví giữ thẻ nhắc */ }, window.location.origin)
    if (safe) window.location.assign(safe); else p.home()
  }
  const sysCopy = systemError ? SYSTEM_ERRORS[systemError] : null
  const errorOverlay = sysCopy ? <Notice iconType="error" title={sysCopy.title} description={sysCopy.description} action="Thử lại" onAction={() => { setSystemError(null); to("done") }} secondary="Đóng" onSecondary={() => { setSystemError(null); setCode("") }} onClose={() => { setSystemError(null); setCode("") }} /> : undefined
  const lock = (open: boolean, tight = false) => <ImageFrame src={`/core-wallet/otp/${open ? "lock-open" : "lock"}@3x.png`} alt="" ratio={null} className={tight ? "!w-[120px] !h-[84px] !bg-transparent [&_img]:object-cover" /* cắt sát nét vẽ: ảnh có ~16% khoảng trắng trên/dưới */ : "!w-[120px] !h-[120px] !bg-transparent [&_img]:object-contain"} />
  if (step === "intro") return <Phone title="" headerTone="white" scenarioId={p.scenario.id} onBack={authen ? leave : p.back} footer={<Footer label="Kích hoạt ngay" onAction={() => to("sms")} />}>
    {/* user 2026-11-19 "UI lệch, kéo cụm text lên": nội dung bám trên (sau header), không canh giữa theo chiều dọc. */}
    {/* user 2026-11-19 "center 1 chút": cụm minh hoạ + chữ hạ xuống gần giữa hơn (vẫn không canh giữa hẳn). */}
    {/* user 02/12 "cụm content chưa center": cụm hình + chữ + card canh giữa theo chiều dọc vùng nội dung. */}
    <div className="flex min-h-full flex-col justify-center gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]">
      <FeedbackState variant="status" className="px-0 pt-0 pb-0 [&>div>div:first-child]:!size-[120px]" icon={lock(false) /* Huy 10/12 "Smart OTP mất hình": trước đó ẩn khoá khi mở từ kích hoạt ví ("ko cần hình"); giờ Smart OTP vào từ thẻ nhắc Home ví, không còn trong luồng kích hoạt → luôn có hình */} title="Kích hoạt Smart OTP" description="Cài đặt mã PIN 6 số để tạo mã Smart OTP xác thực giao dịch." />
      <ul className="flex flex-col gap-[var(--vp-space-stack-sm)] rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)]">
        {["Hoàn toàn miễn phí", "Hạn chế tin nhắn lừa đảo, an toàn tối đa", "Dễ dàng thanh toán khi ở nước ngoài"].map(text => <li key={text} className="flex h-[32px] items-center gap-[var(--vp-space-inline-md)]"><Icon icon={SecurityCheckIcon} size={20} className="shrink-0 text-foreground-success" /><span className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]">{text}</span></li>)}
      </ul>
    </div>
  </Phone>
  if (step === "done") return <Phone title="" headerTone="white" scenarioId={p.scenario.id} onBack={authen ? leave : p.back} footer={<Footer label={authen ? "Về trang chủ" /* Figma Handoff Smart OTP */ : "Tiếp tục giao dịch"} onAction={() => { p.update({ smartOtpActive: true }); if (authen) leave(); else p.show("amount", "ready") }} />}>
    <div className="grid min-h-full grid-rows-[1fr_auto_1fr] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-section-gap)]">
      {/* user 03/12 "cụm text phải nằm center màn hình, optical alignment": lưới 1fr·auto·1fr → cụm hình + chữ nằm giữa thân màn (không bị các dòng đáy đẩy lên), dịch lên nửa section-gap cho cân thị giác;
          khung ổ khoá cắt sát nét vẽ (ảnh 216px có ~16% khoảng trắng trên/dưới) để khoảng hình → tiêu đề đúng section-gap, hình và chữ thành một cụm. */}
      <div className="row-start-2 pb-[var(--vp-space-section-break)]"><FeedbackState variant="status" className="px-0 pt-0 pb-0 [&>div>div:first-child]:!h-[84px] [&>div>div:first-child]:!w-[120px]" icon={lock(true, true)} title={authen ? "Kích hoạt Smart OTP thành công" : "Kích hoạt xác thực giao dịch thành công"} description={authen ? "Bạn hãy ghi nhớ mã PIN để sử dụng cho các giao dịch trên VinPay nhé!" : "Từ bây giờ bạn có thể dùng Face ID / vân tay hoặc mã PIN Smart OTP để xác thực giao dịch."} /></div>
      {/* Figma: 2 dòng sát đáy trên nút Về trang chủ — bật sinh trắc học (toggle) · Lưu ý về Smart OTP (mở sheet). */}
      {authen && <div className="row-start-3 flex flex-col justify-end gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-section-gap)]">
        <label className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-list-group)] border border-border px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s"><span className="flex items-center gap-[var(--vp-space-inline-md)]"><Icon icon={FingerPrintIcon} size={20} />Dùng sinh trắc học thiết bị thay mã PIN Smart OTP</span><Toggle checked={bio} onChange={setBio} aria-label="Dùng sinh trắc học thiết bị thay mã PIN Smart OTP" /></label>
        <ItemList className="rounded-[var(--vp-radius-list-group)] border border-border px-[var(--vp-space-card-padding)]"><ItemListItem label="Lưu ý về Smart OTP" prefix={<Icon icon={InformationCircleIcon} size={20} />} prefixType="icon" showChevron onPress={() => setNoteOpen(true)} /></ItemList>
      </div>}
    </div>
    <BottomSheet open={noteOpen} title="Lưu ý" onBack={() => setNoteOpen(false)} onClose={() => setNoteOpen(false)} closeIcon="x">
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] vp-type-body-m">
        <ul className="list-disc pl-[var(--vp-space-stack-xl)] flex flex-col gap-[var(--vp-space-stack-sm)]">
          <li>Dùng Sinh trắc học thiết bị hoặc mã PIN đã tạo khi kích hoạt để truy cập và tạo mã Smart OTP.</li>
          <li>Mỗi mã Smart OTP tạo ra chỉ được sử dụng 01 lần và hiệu lực trong 30 giây.</li>
          <li>PIN Smart OTP bị hủy hiệu lực sau 5 lần nhập sai liên tiếp. Khi đó bạn cần thiết lập lại PIN để tiếp tục sử dụng.</li>
          <li>Các thông số trên có thể thay đổi và thông báo từng thời kỳ.</li>
        </ul>
        <Button variant="secondary" onClick={() => setNoteOpen(false)}>Đóng</Button>
      </div>
    </BottomSheet>
  </Phone>
  if (step === "failed") return <Phone title="" headerTone="white" scenarioId={p.scenario.id} onBack={authen ? leave : p.back} footer={<Footer label="Thử lại" onAction={() => to("sms")} />}>
    <div className="flex min-h-full flex-col justify-center px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]" /* user 02/12 canh giữa */>
      <FeedbackState variant="status" className="[&>div>div:first-child]:!size-[120px]" icon={lock(false)} title="Kích hoạt Smart OTP thất bại" description="Để tiếp tục, bạn vui lòng thử lại sau hoặc liên hệ tổng đài 1900 232 389 để được hỗ trợ." />
    </div>
  </Phone>
  /* user 02/12 "tự làm và check để sát với figma" — Figma Handoff Smart OTP: OTP "Vui lòng nhập mã OTP được gửi đến …" + "Gửi lại mã OTP (128s)";
     Cài đặt PIN = 1 màn 2 ô (Nhập / Nhập lại mã PIN Smart OTP) + khung Lưu ý; sai = ô thứ hai đỏ + "Mã PIN không trùng khớp, vui lòng thử lại". */
  const MISMATCH = "Mã PIN không trùng khớp, vui lòng thử lại"
  const change = (next: string) => {
    setCode(next); setError("")
    if (next.length < 6) return
    if (step === "sms") to("pin")
    else if (step === "pin") { setPin(next); to("pin2") }
  }
  /* Figma: "Xác nhận" bật khi đủ cả 2 ô; bấm mới kiểm khớp. */
  const confirm = () => { if (!pin || code === pin) { if (authen && fixtureError) setSystemError(fixtureError); else to("done") } else { setCode(""); setError(MISMATCH) } }
  const typeKey = (key: string) => key === "del" ? (setCode(c => c.slice(0, -1)), setError("")) : code.length < 6 && change(code + key)
  if (step === "sms") return <AuthStepLayout scenarioId={p.scenario.id} overlay={errorOverlay} onBack={() => to("intro")} footer={<Footer systemKeypad onKey={typeKey} />}
    title="Nhập mã xác thực OTP" description={<>Vui lòng nhập mã OTP được gửi đến <b>093****9222</b></>}
    field={<CodeField key={step} length={6} value={code} onChange={change} secure={false} error={!!error} errorMessage={error || undefined}
      meta={<div className="flex justify-start pt-[var(--vp-space-section-gap)]" /* user 02/12 "gửi lại mã bên trái, text size to nhất"; "nút gửi nằm gần OTP quá" → cách ô mã section-gap */><TextButton size="24" disabled={resendIn > 0} onClick={() => { setCode(""); setResendIn(128); p.toast("Đã gửi lại mã OTP") }}>{resendIn > 0 ? `Gửi lại mã OTP (${resendIn}s)` : "Gửi lại mã OTP"}</TextButton></div>} />} />
  const firstValue = step === "pin" ? code : pin, secondValue = step === "pin2" ? code : ""
  return <AuthStepLayout scenarioId={p.scenario.id} overlay={errorOverlay} onBack={() => step === "pin2" ? (setPin(""), to("pin")) : to("sms")} footer={<Footer label="Xác nhận" disabled={!(step === "pin2" && code.length === 6)} onAction={confirm} keypad keypadVariant="transfer-pin" onKey={typeKey} /* user 03/12: bàn phím PIN của DLS, không dùng bàn phím OS */ />}
    title="Cài đặt mã PIN Smart OTP"
    field={<div className="flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-xs">Nhập mã PIN Smart OTP</p><PinInput key="pin-1" className="!items-start [&_[data-slot=pin-input-indicator-row]]:justify-start [&_[data-slot=pin-input-message]]:text-left" /* user 02/12 "PIN align trái" (Figma Cài đặt mã PIN) */ variant="asterisk" length={6} value={firstValue} onChange={next => step === "pin" && change(next)} secure autoFocus={step === "pin"} /></div>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-xs">Nhập lại mã PIN Smart OTP</p><PinInput key="pin-2" className="!items-start [&_[data-slot=pin-input-indicator-row]]:justify-start [&_[data-slot=pin-input-message]]:text-left" /* user 02/12 "PIN align trái" (Figma Cài đặt mã PIN) */ variant="asterisk" length={6} value={secondValue} onChange={next => step === "pin2" && change(next)} secure disabled={step !== "pin2"} error={!!error} errorMessage={error || undefined} autoFocus={step === "pin2"} /></div>
      <div className="rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-md)] vp-type-body-s"><p className="vp-type-title-xs">Lưu ý</p><ul className="mt-[var(--vp-space-stack-sm)] list-disc pl-[var(--vp-space-stack-xl)] flex flex-col gap-[var(--vp-space-stack-xs)]"><li>Tránh sử dụng ngày sinh</li><li>Tránh chọn các dãy số theo thứ tự 123456. 987654,hoặc các dãy lập như 111111, 222222</li><li>Không dùng lại mã PIN đã thiết lập ở nơi khác</li></ul></div>
    </div>} />
}

export function HelpScreen(p: ScreenProps) {
  const activation = p.scenario.view === "activation" || p.scenario.variant === "activation"
  /* Figma 40049721:185513 "[Screen] SOTP": minh hoạ khoá 120, Title/L + Body/M căn giữa, thẻ 3 lợi ích, CTA "Kích hoạt ngay". */
  if (activation) return <ActivationScreen {...p} />
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={p.back} close footer={<Footer label="Quay lại nhập mã" onAction={() => p.show("otp", "empty")} />}
    title="Hướng dẫn lấy mã xác thực" description={`Lấy mã 8 chữ số trong ứng dụng ${bankOf(p)}, sau đó quay lại để hoàn tất nạp tiền.`}>
    <ContentSection title="Các bước thực hiện">{["Mở ứng dụng ngân hàng đã liên kết", "Chọn giao dịch đang cần xác thực", "Lấy mã 8 chữ số và quay lại VinPay"].map((text, i) => <div key={text} className="flex gap-[var(--vp-space-inline-lg)] items-start"><span className="size-[28px] rounded-[var(--vp-radius-indicator-round)] bg-secondary grid place-items-center shrink-0 [font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)]">{i + 1}</span><p className="[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)]">{text}</p></div>)}</ContentSection>
  </AuthStepLayout>
}
