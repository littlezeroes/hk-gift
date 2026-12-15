"use client"


import { VINCLUB_APP_ORIGIN, VINPAY_APP_ORIGIN } from "@core/lib/app-origins";
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import "@vsp-dls/activation-foundations.css"
import { HugeiconsIcon } from "@hugeicons/react"
import { SecurityCheckIcon, BankIcon, Wallet01Icon, GiftIcon, CheckmarkBadge01Icon, ArrowDown01Icon, ArrowUp01Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { GlassSurface } from "@vsp/design-system/components/composite/glass-surface/glass-surface"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { AuthTitle, CodeField } from "@core-app/(vsp)/core-wallet/flows/_auth-layout"
import { FaceCaptureScreen } from "@core-app/(vsp)/core-wallet/flows/_qr-pay"
import type { ScreenProps } from "@core-app/(vsp)/core-wallet/flows/_types"
import { useDC } from "../_ui"
import { cn } from "@core/lib/utils"
import styles from "./flow.module.css"
import { NumericKeyboard } from "../numeric-keyboard"
import { VerificationStory } from "./story"
import { LiveCapture, CapturedPhoto, QrScan, QR_MAX_FAILS } from "./capture"
import { useActivationDraft, normalizeCardDate, normalizeCardName } from "./interaction"
import { BrandGraphic } from "./brand-graphic"
import { NfcGuide } from "./nfc-guide"
import { VinClubActivation } from "./vinclub-flow"

const ASSET = "/driver-care/activation/"
const BANKS = [
  { name: "Techcombank", image: "6b86a.svg" }, { name: "BIDV", image: "76e8f.svg" },
  { name: "Vietinbank", image: "8160e.svg" }, { name: "Vietcombank", image: "1ac2b.svg" },
  { name: "MBbank", image: "da4d7.svg" }, { name: "LPBank", image: "82459.svg" },
]
const CONSENTS = [
  "Tôi đồng ý để Công ty Cổ phần Di chuyển Xanh và Thông minh GSM cung cấp Số điện thoại và Mã khách hàng Green SM của tôi cho VinPay nhằm mục đích mở và kích hoạt tài khoản VinPay cho tôi.",
  "Tôi đã đọc, hiểu và đồng ý với Điều khoản và Điều kiện sử dụng của VinPay, và cho VinPay thu thập, xử lý dữ liệu cá nhân của tôi để cung cấp dịch vụ VinPay.",
  "Tôi đã đọc, hiểu và đồng ý với Điều khoản dịch vụ Liên kết thanh toán của VinPay, và cho VinPay thu thập, xử lý dữ liệu cá nhân của tôi để cung cấp dịch vụ này.",
]
// PRD VinClub US03: legal copy is provisional (Q01); these are the specified data and purposes.
const VINCLUB_CONSENTS = [
  "Tôi đồng ý để VinClub chia sẻ số điện thoại và mã hội viên của tôi cho VinPay nhằm mở và liên kết ví VinPay với tài khoản VinClub.",
  "Tôi đã đọc, hiểu và đồng ý với Điều khoản và Điều kiện sử dụng ví VinPay.",
  "Tôi đã đọc, hiểu và đồng ý với Điều khoản dịch vụ Liên kết thanh toán.",
]
const EKYC_CONSENT = "Tôi đồng ý cho VinPay xử lý và chuyển cho Tổ chức cung cấp dịch vụ xác thực điện tử dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm được xác định tương ứng với phương thức xác thực tôi lựa chọn, nhằm mục đích xác minh danh tính, xác thực điện tử."
/* Các bước trong luồng eKYC (VinClub): bấm quay lại ở đây mở dialog thoát chung. */
const EKYC_STEPS = new Set(["verification", "front", "review-front", "back", "review-back", "nfc", "info", "face"])
const PREVIOUS: Record<string, string> = { verification: "intro", rules: "verification", front: "verification", "review-front": "front", back: "review-front", "review-back": "back", nfc: "review-back", info: "nfc", face: "info", verified: "info", banks: "verified", bank: "banks", otp: "bank", success: "banks", napas: "banks", "napas-card": "napas", pending: "info", failed: "verification", unsupported: "nfc" }

function Art({ file, className, alt = "" }: { file: string; className?: string; alt?: string }) { return <img decoding="async" src={driverAsset(ASSET + file)} alt={alt} className={className} /> }
function Consent({ value, onChange, children, label, compact = false, smallText = false }: { value: boolean; onChange: (v: boolean) => void; children: React.ReactNode; label: string; compact?: boolean; smallText?: boolean }) {
  const id = React.useId()
  /* user 30/11 "giảm font size spacing": compact = cỡ ô đồng ý màn mở ví VinClub (TemplateCheck: body-xs, không đệm 44 mỗi dòng) */
  if (compact) return <div className="flex items-start gap-[var(--vp-space-stack-md)]"><Checkbox highContrast id={id} checked={value} onChange={onChange} aria-label={label} className="shrink-0" /><label htmlFor={id} className="vp-type-body-xs text-foreground-secondary block">{children}</label></div>
  return <div className="flex min-h-[var(--vsp-v15-dimension-44px)] items-start gap-[var(--vp-space-stack-md)]"><Checkbox highContrast id={id} checked={value} onChange={onChange} aria-label={label} className="shrink-0 mt-[var(--vp-space-stack-sm)]" /><label htmlFor={id} className={`${smallText ? "vp-type-body-xs" : "vp-type-body-s"} min-h-[var(--vsp-v15-dimension-44px)] block pt-[var(--vp-space-stack-sm)]`}>{children}</label></div>
}

function Checklist({ complete = false }: { complete?: boolean }) {
  return <div className={styles.checklist} data-align-exempt="checklist: ô icon 24 ở lề 12 của card; dấu tích 18 căn giữa ô (Figma) nên nét vẽ bắt đầu ở 15">
    <img src="/driver-care/activation/92605.svg" alt="" width={18} height={1} className={styles.checklistConnector} />
    {["Xác thực tài khoản", complete ? "Liên kết ngân hàng" : "Liên kết tài khoản ngân hàng"].map((label, index) => <ItemListItem key={label} className="py-[var(--vp-space-stack-xs)] min-h-[32px]" label={label} prefixType="icon" prefix={<span className="size-[24px] flex items-center justify-center" aria-label={index === 0 || complete ? "Đã hoàn tất" : "Chưa liên kết"}><img src={`/driver-care/activation/${index === 0 || complete ? "924f9.svg" : "18a4d.svg"}`} alt="" width={index === 0 || complete ? 18 : 24} height={index === 0 || complete ? 18 : 24} /></span>} />)}
  </div>
}

/** DLS Header (Core Wallet anatomy): back = IconButton (ink x 22), large title 28 + description on the 22 rail. */
function ScreenHeader({ title, description, onBack, white = false, hidden = false, className, onClose, centered = false }: { title?: string; description?: string; onBack: () => void; white?: boolean; hidden?: boolean; className?: string; onClose?: () => void; centered?: boolean }) {
  if (hidden) return null
  /* user 2026-11-25 "sửa lại header" (Kiểm tra thông tin): header thường, tiêu đề căn giữa */
  if (centered) return <Header hostTypography className={className} variant="default" background={false} textTheme={white ? "white" : "default"} leading={<IconButton icon="back" label="Quay lại" onClick={onBack} tone={white ? "white" : undefined} />} title={title} />
  return <Header hostTypography className={className} variant={title ? "large-title-28" : "default"} background={false} textTheme={white ? "white" : "default"} leading={<IconButton icon="back" label="Quay lại" onClick={onBack} tone={white ? "white" : undefined} /* user 02/12 "mất nút back": màn camera nền tối → icon trắng */ />} largeTitle={title} description={description} trailing={onClose ? <IconButton icon="close" label="Đóng" onClick={onClose} /> : undefined} />
}

function LegacyActivationFlow({ step }: { step: string }) {
  useWalletPreviewTheme()
  const screenRef = React.useRef<HTMLElement>(null)
  const router = useRouter()
  const params = useSearchParams()
  const { href } = useDC()
  const membership = params.get("membership") === "1"
  const vinclub = !membership && (params.get("hostCanvas") === "sumeria" || params.get("channel") === "vinclub")
  const needLevel = vinclub && params.get("needLevel") === "0" ? 0 : vinclub && params.get("needLevel") === "2" ? 2 : 3
  const consentIndices = vinclub && params.get("shareConsent") === "current" ? [1, 2] : [0, 1, 2]
  const consentCopy = membership ? ["Tôi đã đọc và đồng ý với Điều khoản và Điều kiện hội viên VinClub.", "Tôi đồng ý với Chính sách bảo vệ dữ liệu cá nhân của VinClub."] : vinclub ? consentIndices.map(index => VINCLUB_CONSENTS[index]) : CONSENTS
  const { field, loaded } = useActivationDraft(`${params.get("brand") || "vsp"}${membership ? ":vinclub" : vinclub ? ":vinclub-wallet-v1" : ""}`)
  /* user 2026-11-26 case PRD "không đồng ý chia sẻ eKYC → dừng, về Tiện ích": ?onboardingState=exit mở sẵn hộp thoại thoát cho chart. */
  /* review 01/12 A-guide-1 ca129162: ?resume=1 = có phiên eKYC dang dở → popup Tiếp tục xác thực tài khoản khi vào màn hướng dẫn. */
  const [sheet, setSheet] = React.useState<string | null>(() => params.get("onboardingState") === "exit" ? "exit" : params.get("resume") === "1" && step === "verification" ? "resume" : null)
  const [consents, setConsents] = field("consents")
  const [identityAccepted, setIdentityAccepted] = field("identityAccepted")
  const [identityVerified, setIdentityVerified] = field("identityVerified")
  const [vinclubUpgradeConsent, setVinclubUpgradeConsent] = field("vinclubUpgradeConsent")
  const [qrFails, setQrFails] = React.useState(() => Math.min(Number(params.get("qrFail") || 0), QR_MAX_FAILS))
  /* user 03/12 (PO v.tramptn11 A-front a9576a39): mặc định QUÉT QR trên CCCD; lỗi QR_MAX_FAILS lần mới mở chụp ảnh 2 mặt. ?mode=photo = mở thẳng màn chụp (case chụp mặt trước). */
  const [photoMode, setPhotoMode] = React.useState(params.get("mode") === "photo")
  const [qrRetry, setQrRetry] = React.useState(0)
  const ekycConsent = membership ? "Tôi đồng ý cho VinClub xử lý dữ liệu căn cước và khuôn mặt nhằm xác thực danh tính và kích hoạt tài khoản hội viên." : vinclub ? "Tôi đồng ý để VinClub chia sẻ thông tin căn cước, dữ liệu chip và ảnh khuôn mặt cho VinPay để xác thực tài khoản." /* PRD v0.6 eKYC dùng chung; nội dung chờ Pháp chế (Q01) */ : EKYC_CONSENT
  const [bankConsents, setBankConsents] = field("bankConsents")
  const consentBank = params.get("bank") || "LPBank"
  const accepted = step === "bank" ? !!bankConsents[consentBank] : identityAccepted || params.get("consent") === "true"
  const setAccepted = (value: boolean) => step === "bank" ? setBankConsents(previous => ({ ...previous, [consentBank]: value })) : setIdentityAccepted(value)
  const [expanded, setExpanded] = React.useState(false)
  const [scanning, setScanning] = React.useState(params.get("onboardingState") === "scan")
  const [nfcRead, setNfcRead] = React.useState(false)
  const [nfcProgress, setNfcProgress] = React.useState(0)
  const [keyboardOpen, setKeyboardOpen] = React.useState(true)
  const [account, setAccount] = field("account")
  const [cardNumber, setCardNumber] = field("cardNumber")
  const [cardName, setCardName] = field("cardName")
  const [cardDate, setCardDate] = field("cardDate")
  const [otp, setOtp] = React.useState("")
  const [otpError, setOtpError] = React.useState(false)
  const [verifyingOtp, setVerifyingOtp] = React.useState(false)
  const [resendIn, setResendIn] = React.useState(30)
  const [notice, setNotice] = React.useState("")
  const [draftJob, setDraftJob] = React.useState("")
  const [draftAddress, setDraftAddress] = React.useState("")
  const [job, setJob] = field("job")
  const [address, setAddress] = field("address")
  const state = params.get("state")
  const storyStep = Math.min(3, Math.max(1, Number(params.get("storyStep")) || 1))
  const bank = params.get("bank") === "NAPAS" ? { name: "NAPAS", image: "34636.svg" } : BANKS.find(item => item.name === params.get("bank")) ?? BANKS[5]
  const go = React.useCallback((next: string, extra: Record<string, string> = {}) => router.push(href(next === "intro" ? "/driver-care/activate" : `/driver-care/activate/${next}`, { from: "h4", ...extra })), [router, href])
  const walletPreview = params.get("wallet") === "1"
  const homePath = params.get("hostCanvas") === "sumeria" && params.get("brand") === "vsp" ? "/vinclub-home/v15" : walletPreview ? "/driver-home" : "/driver-care/opt/h4"
  const activationParentOrigin = () => {
    try { const origin = new URL(document.referrer).origin; return [window.location.origin, VINPAY_APP_ORIGIN, VINCLUB_APP_ORIGIN].includes(origin) ? origin : VINPAY_APP_ORIGIN } catch { return VINPAY_APP_ORIGIN }
  }
  const destination = (key: string) => { const value = params.get(key); return value?.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : null }
  const home = () => { if (vinclub && destination("returnTo")) { router.push(destination("returnTo")!); return } if (membership && !identityVerified) { close(); return } if (window.parent !== window && (params.get("hostCanvas") === "sumeria" || document.referrer.startsWith(`${VINPAY_APP_ORIGIN}/`))) { window.parent.postMessage({ type: "vsp-activation-complete" }, activationParentOrigin()); return } router.push(href(homePath, { lv: "l2", activated: "true", ...(walletPreview ? { bar: "0" } : {}) })) }
  const finishOnboarding = () => { if (vinclub) { setSheet(null); go("opened"); return } if (membership) { setSheet(null); setIdentityVerified(false); go("verification"); return } if (walletPreview) go("verification"); else router.push(href(homePath, { lv: "l1", activated: "false", from: "h4" })) }
  const close = () => { if (vinclub && destination("entry")) { router.push(destination("entry")!); return } if (window.parent !== window && (params.get("hostCanvas") === "sumeria" || document.referrer.startsWith(`${VINPAY_APP_ORIGIN}/`))) { window.parent.postMessage({ type: "vsp-activation-close" }, activationParentOrigin()); return } router.push(href(homePath, walletPreview ? { bar: "0" } : {})) }
  const isCapture = step === "front" || step === "back"
  /* Core Wallet FaceCaptureScreen only reads scenario + back; onDone drives the activation result. */
  const faceProps = { scenario: { id: "activation-face", variant: "face" }, back: () => params.get("facePurpose") ? go("intro") : vinclub ? setSheet("exit") /* review 30/11 A-ekyc-decline */ : go("info") } as unknown as ScreenProps
  const isReview = step === "review-front" || step === "review-back"
  const faceRef = React.useRef(go)
  React.useEffect(() => { faceRef.current = go }, [go])
  React.useEffect(() => {
    /* preview=frozen (chart Design Engine): giữ popup hệ thống "Sẵn sàng quét", không tự chạy sang Đã quét → Kiểm tra thông tin (user 2026-11-25). */
    if (step !== "nfc" || !scanning || params.get("preview") === "frozen") return
    /* Figma Quét NFC: sau ~0,6 s bắt đầu đọc, 10 chấm đầy dần, đủ thì Thành công. */
    setNfcProgress(0)
    const ticks = Array.from({ length: 10 }, (_, i) => window.setTimeout(() => setNfcProgress(i + 1), 600 + i * 240))
    const timer = window.setTimeout(() => { setNfcRead(true) }, 3200)
    return () => { window.clearTimeout(timer); ticks.forEach(window.clearTimeout) }
  }, [step, scanning, state])
  React.useEffect(() => {
    if (step !== "nfc" || !scanning || !nfcRead) return
    const timer = window.setTimeout(() => {
      setScanning(false)
      faceRef.current(state === "fail" ? "failed" : "info")
    }, 1000)
    return () => window.clearTimeout(timer)
  }, [step, scanning, nfcRead, state])
  React.useEffect(() => {
    if (step !== "otp" || otp.length !== 8) return
    if (otp !== "12345678") { setOtpError(true); return }
    setVerifyingOtp(true)
    const timer = window.setTimeout(() => faceRef.current("success"), 650)
    return () => window.clearTimeout(timer)
  }, [otp, step])
  React.useEffect(() => {
    if (step !== "otp" || resendIn === 0) return
    const timer = window.setTimeout(() => setResendIn(value => Math.max(0, value - 1)), 1000)
    return () => window.clearTimeout(timer)
  }, [resendIn, step])
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      const heading = screenRef.current?.querySelector<HTMLElement>("h1, [data-activation-header] .vp-type-title-xl, [data-activation-header] .vp-type-title-m")
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }) }
    }, 100)
    if (window.parent !== window) window.parent.postMessage({ type: "vsp-activation-step", step, url: window.location.href }, activationParentOrigin())
    return () => window.clearTimeout(timer)
  }, [step])
  React.useEffect(() => {
    if (!sheet && !scanning) return
    const previous = document.activeElement as HTMLElement | null
    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')
    const focusable = () => Array.from(dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), input:not([disabled]), a[href]') ?? []).filter(node => node.getClientRects().length)
    focusable()[0]?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setSheet(null); setScanning(false) }
      if (event.key === "Tab") {
        const nodes = focusable(), first = nodes[0], last = nodes[nodes.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener("keydown", onKey)
    return () => { document.removeEventListener("keydown", onKey); if (previous?.isConnected) previous.focus() }
  }, [sheet, scanning])
  // Capture, NFC, identity matching and banking are visual preview simulations.
  const footer = (children?: React.ReactNode, className?: string) => <FixedBottom showHomeIndicator className={cn(styles.footer, step === "bank" && keyboardOpen && "[@media(pointer:fine)]:bottom-[264px] [@media(pointer:fine)]:[&>div:last-child]:hidden", className)}>{children}</FixedBottom>
  const primary = (label: string, next: string, disabled = false) => <Button variant="primary" size="48" className="w-full" disabled={disabled} onClick={() => go(next)}>{label}</Button>
  const privacy = membership ? <p>VinClub tôn trọng dữ liệu cá nhân của bạn. Tìm hiểu <TextButton size="20" onClick={() => setSheet("privacy")} className="inline h-auto whitespace-normal text-foreground underline underline-offset-4">Chính sách bảo vệ dữ liệu cá nhân.</TextButton></p> : <p>VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập <TextButton size="20" onClick={() => setSheet("privacy")} className="inline h-auto whitespace-normal text-foreground underline underline-offset-4">Chính Sách Bảo Vệ Dữ Liệu Cá Nhân.</TextButton></p>

  React.useEffect(() => {
    const root = screenRef.current
    const dock = root?.querySelector<HTMLElement>('[data-slot="fixed-bottom"]')
    if (!root || !dock) return
    const reserve = () => root.style.setProperty("--activation-footer-height", `${dock.getBoundingClientRect().height + (parseFloat(getComputedStyle(dock).bottom) || 0)}px`)
    const observer = new ResizeObserver(reserve)
    observer.observe(dock); reserve()
    return () => observer.disconnect()
  }, [step, keyboardOpen])
  const titles: Record<string, string> = { intro: "Kích hoạt VinPay", verification: "Xác thực tài khoản", rules: "Các hành vi không được thực hiện khi mở và sử dụng VinPay", front: "", back: "", "review-front": "Xem lại ảnh mặt trước", "review-back": "Xem lại ảnh mặt sau", nfc: "Chuẩn bị quét CCCD" /* review 30/11 v.minhcnd2 A-nfc */, info: "Kiểm tra thông tin", face: "Xác thực khuôn mặt", verified: "Xác thực tài khoản", banks: "Liên kết ngân hàng", bank: `Liên kết ${bank.name}`, otp: "Xác thực OTP", success: "Kích hoạt VinPay", napas: "Liên kết thẻ nội địa", "napas-card": "Thêm thẻ", pending: "Đang xác thực", failed: "Kết quả xác thực", unsupported: "Hướng dẫn xác thực" }
  const onBack = () => {
    if (step === "success") { home(); return }
    /* review 30/11 v.minhcnd2 A-ekyc-decline: quay lại / thoát ở bất kỳ bước eKYC nào đều hỏi cùng một dialog "Xác thực chưa hoàn tất" */
    if (vinclub && EKYC_STEPS.has(step)) { setSheet("exit"); return }
    if (vinclub && !["intro", "verification", "verified", "banks", "pending", "failed", "unsupported"].includes(step)) { go(PREVIOUS[step] ?? "intro"); return }
    if (vinclub) { setSheet("exit"); return }
    if (["intro", "verification", "verified", "banks", "pending", "failed", "unsupported"].includes(step)) { setSheet("exit"); return }
    go(step === "otp" && bank.name === "NAPAS" ? "napas-card" : PREVIOUS[step] ?? "intro")
  }
  const reverify = vinclub && step === "verification" && params.get("walletLevel") === "4"
  return <main ref={screenRef} data-activation-step={step} data-activation-screen data-dls-profile="web-v15-22" data-interactive={loaded} className={cn(styles.screen, isCapture && styles.camera)}>
    {/* user 03/12 "hai màn pop up để overlay đen, không cần màn phía dưới": case popup mở từ URL (A-ekyc-decline, A-guide-resume) ẩn màn nền */}
    <div className={cn("contents", (sheet === "exit" || sheet === "resume") && (params.get("onboardingState") === "exit" || params.get("resume") === "1") && "invisible")} inert={!loaded || sheet !== null || scanning} aria-hidden={!loaded || sheet !== null || scanning}>
    <ScreenHeader className={styles.header} onBack={onBack} onClose={undefined} white={isCapture} hidden={step === "face"} centered={step === "info" || (vinclub && step === "verification" && !reverify) || (vinclub && ["review-front", "review-back", "nfc"].includes(step)) /* user 02/12 "xem lại header thường": màn eKYC dùng header thường (tiêu đề giữa), không large title */}
      /* user 2026-11-27 "sai rồi phải là cái header": ví Lv4 (giấy tờ hết hạn) — tiêu đề + mô tả nằm ở header DLS, không chen chữ rời trên thẻ hướng dẫn */
      title={reverify ? "Bạn cần xác thực lại tài khoản" : vinclub && step === "verification" ? "Xác thực tài khoản" /* review 30/11: màn hướng dẫn cần tiêu đề như flow hiện tại */ : step === "intro" ? vinclub ? "Mở ví VinPay" : membership ? "Kích hoạt VinClub" : "Kích hoạt ví VinPay" : step === "face" ? "Chụp ảnh khuôn mặt" : ["verification", "verified", "success", "pending", "failed", "unsupported", "otp", "napas", "front", "back", "rules" /* tiêu đề nằm trong nội dung, cạnh hình */].includes(step) ? undefined : titles[step]}
      description={reverify ? "Giấy tờ tùy thân đã hết hạn. Xác thực lại để tiếp tục dùng ví." /* PRD Onboarding US01 (thẻ ví Lv4) */ : step === "intro" ? vinclub ? "Chỉ hoàn tất các bước cần thiết để sử dụng tính năng bạn đã chọn." : membership ? "Xác thực căn cước và khuôn mặt để kích hoạt hội viên, tích VPoint và khám phá đặc quyền VinClub." : "Hoàn tất xác thực và liên kết ngân hàng để bắt đầu giao dịch an toàn." : step === "face" ? "Giữ khuôn mặt của bạn trong khung hình" : undefined}/>
    <div className={cn(styles.walletBody, isCapture && styles.cameraBody)}>

    {step === "intro" && <>
      <Section variant="page" paddingTop={false} paddingBottom={false} className={styles.introPage} contentClassName={styles.sectionContent}>
        <BrandGraphic name="identity" className={styles.introGraphic} />
        <div className={styles.introSteps}>{(membership ? [
          ["1", "Xác thực căn cước", "Chụp căn cước và đọc thông tin gắn chip."],
          ["2", "Xác thực khuôn mặt", "Đối chiếu khuôn mặt với giấy tờ của bạn."],
          ["3", "Kích hoạt hội viên", "Hoàn tất xác thực để mở đặc quyền VinClub."],
        ] : vinclub ? [
          ["1", "Mở ví VinPay", "Đồng ý điều khoản và liên kết ví với VinClub."],
          ...(needLevel >= 2 ? [["2", "Xác thực tài khoản", "Xác thực căn cước và khuôn mặt."]] : []),
          ...(needLevel === 3 ? [["3", "Liên kết ngân hàng", "Thêm tài khoản ngân hàng chính chủ."]] : []),
        ] : [
          ["1", "Xác thực tài khoản", "Xác thực căn cước và khuôn mặt."],
          ["2", "Liên kết ngân hàng", "Thêm tài khoản ngân hàng chính chủ."],
          ["3", "Sẵn sàng giao dịch", "Nạp, chuyển tiền và thanh toán."],
        ]).map(([number,title,description], index) => { const icon = (membership ? [SecurityCheckIcon, CheckmarkBadge01Icon, GiftIcon] : [SecurityCheckIcon, BankIcon, Wallet01Icon])[index]; return <ItemListItem prefixType="avatar" key={number} label={title} subtitle={description} prefix={<span className={styles.introStepIcon}><HugeiconsIcon icon={icon} size={24} aria-hidden /></span>} /> })}</div>
      <div className={cn(styles.introPrivacy, "vp-type-caption-s text-foreground-secondary")}>{privacy}</div>
      </Section>
      {footer(<><p className="vp-type-caption-s text-foreground-tertiary text-left mb-[var(--vp-space-stack-sm)]">Dịch vụ Ví điện tử VinPay do Công ty TNHH Công nghệ và Dịch vụ V-Smart cung cấp và chịu trách nhiệm</p>{/* Huy 15/12 "align left", "nên để lên trên để button ko nhảy" */}<Button className="w-full" size="48" onClick={() => setSheet("consent")}>Bắt đầu</Button></>)}
    </>}
    {step === "opened" && <><section className={styles.resultPanel}><FeedbackState variant="status" title="Đã mở ví VinPay" description={needLevel === 0 ? "Bạn có thể xem số dư và lịch sử giao dịch trên ví VinPay." : "Tiếp tục xác thực tài khoản để sử dụng tính năng bạn đã chọn."} /></section>{footer(<Button className="w-full" size="48" onClick={() => needLevel === 0 ? home() : go("verification")}>{needLevel === 0 ? "Tiếp tục vào ví" : "Xác thực tài khoản"}</Button>)}</>}
    {step === "verification" && <>
      

      <VerificationStory paused={sheet !== null} initialStep={storyStep} pinned={params.has("storyStep")} started={params.get("progress") === "started"} />
      {/* user 02/12 "card glass nhỏ giống GSM", "bằng chiều ngang cái card", "card max 16", "to quá, phải glass giống bar, đè cái hình": card kính (GlassSurface = chất liệu GlassBar) nhỏ, kéo lên đè mép dưới hình minh hoạ */}{vinclub && <GlassSurface className="!rounded-[var(--vp-radius-card-compact)] relative z-[1] mx-[var(--activation-inset)] -mt-[var(--vp-space-section-break)] px-[var(--vp-space-stack-md)] py-[var(--vp-space-stack-sm)]"><p className="vp-type-caption-s text-foreground-secondary" /* user 02/12: bỏ icon; link cùng dòng chữ nên dùng leading của caption, không để TextButton đẩy dòng */>Công ty VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập <TextButton size={null} {...({ variant: "secondary" } as object)} onClick={() => setSheet("privacy")} className="inline h-auto min-h-0 whitespace-normal p-0 align-baseline vp-type-caption-s font-semibold">Chính Sách Bảo Vệ Dữ Liệu Cá Nhân</TextButton>.</p></GlassSurface>}
      {/* user 2026-11-25 "bỏ câu ở dưới": kênh VinClub không có dòng chính sách/Bộ Công an dưới card */}{!vinclub && <div className={styles.privacy} data-fidelity="privacy"><span className="size-[var(--vsp-v15-dimension-24px)] shrink-0 flex items-center justify-center"><HugeiconsIcon icon={SecurityCheckIcon} size={24} className="text-foreground-brand" aria-hidden /></span><p className="vp-type-caption-s text-foreground-secondary" data-fidelity="privacy-text">{vinclub ? "VinClub và VinPay mỗi bên tự xác thực thông tin với Bộ Công an." /* user 2026-11-25: Chính sách BVDLCN chỉ ở màn Mở ví */ : <>{membership ? "VinClub tôn trọng dữ liệu cá nhân của bạn. Tìm hiểu " : "Công ty VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập "}<TextButton size="20" onClick={() => setSheet("privacy")} className={cn(styles.privacyLink, "inline h-auto whitespace-normal text-foreground underline underline-offset-4")}>Chính Sách Bảo Vệ Dữ Liệu Cá Nhân.</TextButton></>}</p></div>}
      {footer(<><div className={cn(styles.verificationConsent, "text-foreground-secondary", vinclub && "flex flex-col gap-[var(--vp-space-stack-md)]")}>{vinclub ? <>
        {/* review 30/11 (A-guide-1): câu chính sách + 2 ô — bắt buộc (xác thực điện tử) và không bắt buộc (nâng định danh VinClub, nội dung chờ DPO chốt) */}

        <Consent compact value={accepted} onChange={setAccepted} label="Đồng ý xử lý dữ liệu để xác thực điện tử">Tôi đồng ý cho V-Smart Pay xử lý và chuyển cho Tổ chức cung cấp dịch vụ xác thực điện tử dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm được xác định tương ứng với phương thức xác thực tôi lựa chọn, nhằm mục đích xác minh danh tính, xác thực điện tử.</Consent>
        <Consent compact value={vinclubUpgradeConsent} onChange={setVinclubUpgradeConsent} label="Đồng ý chuyển dữ liệu cho VinClub (không bắt buộc)">Tôi đồng ý cho V-Smart chuyển dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm, cho VinClub để nâng cấp định danh tài khoản VinClub. <span className="text-foreground-tertiary" /* user 03/12 "chữ không bắt buộc để mờ thôi" */>(Không bắt buộc)</span></Consent>
      </> : <Consent smallText={vinclub} value={accepted} onChange={setAccepted} label="Đồng ý xác thực danh tính">{ekycConsent}</Consent>}</div>{primary("Xác thực ngay", "front", !accepted) /* user 04/12: các hành vi không được thực hiện gộp vào card hướng dẫn (bước Lưu ý), bỏ màn riêng */}</>)}
    </>}
    {/* user 02/12 (comment A-front, huykieu) "thêm screen các hành vi không được thực hiện": màn giữa Hướng dẫn → Chụp mặt trước. Nội dung nguyên văn. */}
    {step === "rules" && <><Section variant="page" paddingTop={false}>{/* user 02/12 "các hành vi text nhỏ lại illus bên phải": tiêu đề title-l bên trái, hình bên phải cùng hàng */}{/* user 02/12 "thôi cho hình xuống dưới": tiêu đề title-m, hình nằm dưới tiêu đề */}<h1 className="vp-type-title-l" /* user 02/12 "title bé quá": title-m → title-l */>{titles.rules}</h1><img src="/visual-system/glass-champagne-v3/illustration/rules-prohibited.webp" alt="" width={120} height={120} className="mx-auto my-[var(--vp-space-section-gap)] size-[120px] object-contain" /><ol className="flex flex-col gap-[var(--vp-space-stack-lg)] list-decimal pl-[var(--vp-space-stack-xl)] vp-type-body-s text-foreground" /* user 02/12 "text nhỏ lại" */>
      <li>Cung cấp không trung thực thông tin có liên quan đến việc sử dụng dịch vụ V-Smart.</li>
      <li>Mở hoặc duy trì V-Smart nặc danh, mạo danh; mua, bán, thuê, cho thuê, mượn, cho mượn V-Smart; lấy cắp, thông đồng để lấy cắp, mua, bán thông tin V-Smart.</li>
      <li>Sử dụng V-Smart, dịch vụ V-Smart cho bất kỳ mục đích hoặc liên quan đến bất kỳ hành động rửa tiền, giao dịch liên quan đến tiền ảo, tài trợ khủng bố, tài trợ phổ biến vũ khí hủy diệt hàng loạt, đánh bạc, tổ chức đánh bạc, gian lận, lừa đảo, kinh doanh trái pháp luật, thực hiện giao dịch khống, bất hợp pháp hoặc bị cấm và thực hiện các hành vi vi phạm pháp luật khác.</li>
      <li>Tiết lộ thông tin tài khoản ví điện tử cho người khác mà không có lý do chính đáng, hợp pháp.</li>
    </ol></Section>{footer(primary("Tôi đã hiểu", "front"))}</>}
    {step === "front" && vinclub && !photoMode ? <>{/* user 03/12 "màn scan QR là overlay blur và border trắng": nền = hình camera (thẻ CCCD) làm mờ + phủ tối, chỉ khung QR rõ */}<div className={cn(styles.cameraBackdrop, styles.qrBackdrop)} aria-hidden="true" /><section className="relative px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-break)]">{/* user 03/12: theo Figma "VSP x GSM _ User 30/9" 40030197:46685 — câu chữ nguyên văn */}<h1 className="vp-type-title-m text-center">Quét mã QR trên CCCD</h1><p className="vp-type-body-s text-center mt-[var(--vp-space-stack-sm)]">Đặt mã QR vào giữa khung hình. Di chuyển camera gần hoặc xa để mã QR để dễ dàng quét.</p></section><div className="relative" data-align-exempt="khung camera quét QR: ảnh và góc ngắm nằm trong viewfinder có viền 2px"><QrScan key={qrRetry} scanning={qrFails === 0 || qrRetry > 0} paused={sheet !== null} willFail={params.has("qrFail")} onSuccess={() => go("nfc")} onFail={() => { setQrRetry(0); setQrFails(n => n + 1) }} /></div>
      {/* Figma 30/9 40030197:41029: dialog lỗi; dưới QR_MAX_FAILS lần → quét lại, quá → luồng chụp CCCD 2 mặt (decision trên chart) */}<Dialog open={qrFails > 0 && qrRetry === 0} type="icon" iconType="error" title="Mã QR không hợp lệ, Vui lòng kiểm tra lại" primaryLabel="Đã hiểu" secondaryLabel="" onClose={() => setQrRetry(n => n + 1)} footerProps={{ primaryProps: { onClick: () => { if (qrFails >= QR_MAX_FAILS) setPhotoMode(true); else setQrRetry(n => n + 1) } } }} /></> : isCapture && <><div className={cn(styles.cameraBackdrop, step === "front" ? styles.cardFrontBackdrop : styles.cardBackBackdrop)} aria-hidden="true" /><section className="relative px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-break)]">{/* dls-allow: raw-heading-header — camera capture: title centred over the live viewfinder (same exemption as Core Wallet FaceCaptureScreen) */}{/* review 30/11 v.minhcnd2 A-front / A-back: tiêu đề + mô tả theo PO */}<h1 className="vp-type-title-m text-center">{step === "front" ? "Chụp mặt trước CCCD" : "Chụp mặt sau CCCD gắn chip" /* user 02/12 "thay text như comment" (v.minhcnd2 A-front db2c6a6f, A-back 4bf5eecc) */}</h1><p className="vp-type-body-s text-center mt-[var(--vp-space-stack-sm)]">{step === "front" ? "Điều chỉnh CCCD vào 4 góc hình và giữ yên. Bấm nút chụp đã sẵn sàng" : "Điều chỉnh CCCD vừa 4 góc hình và giữ yên. Bấm nút chụp khi đã sẵn sàng" /* nguyên văn comment A-back */}</p></section><div className="relative" data-align-exempt="khung camera CCCD: ảnh và góc ngắm nằm trong viewfinder có viền 2px"><LiveCapture side={step as "front" | "back"} paused={sheet !== null} onComplete={() => go(step === "front" ? "review-front" : "review-back")} /></div>{footer(undefined, styles.cameraFooter)}</>}

    {/* user 02/12 "alignment cái ảnh CCCD": màn Xem lại giữ nguyên thứ tự (ảnh rồi câu hướng dẫn), chỉ hạ ảnh xuống cùng độ cao màn Chụp để ảnh thẳng hàng khi đặt cạnh nhau. */}{isReview && <><section className="px-[var(--vp-space-screen-inset)] pt-[calc(var(--vp-space-section-break)+var(--vp-type-title-m-line-height)+var(--vp-space-stack-sm)+var(--vp-type-body-s-line-height)*2+var(--vp-space-section-group-gap))]"><CapturedPhoto side={step === "review-front" ? "front" : "back"} /><p className="vp-type-body-s mt-[var(--vp-space-stack-lg)] text-center">Hãy đảm bảo hình ảnh không bị mờ loá, mất góc.<br />Bạn có thể chụp lại để có ảnh tốt hơn!</p></section>{footer(<div className="grid grid-cols-2 gap-[var(--vp-space-stack-md)]"><Button variant="secondary" size="48" onClick={() => go(step === "review-front" ? "front" : "back")}>Thử lại</Button>{primary("Tiếp tục", step === "review-front" ? "back" : "nfc")}</div>)}</>}
    {step === "nfc" && <><Section variant="page" contentClassName={styles.sectionContent}>{state === "unsupported" && <p role="status" className="vp-type-body-s text-foreground-danger">Thiết bị của bạn không hỗ trợ NFC</p>}<NfcGuide paused={sheet !== null || scanning} /><div className={styles.nfcDevice}><div><h2 className="vp-type-title-s">iPhone 15 Pro Max</h2><p className="vp-type-body-s text-foreground">Vị trí đọc NFC nằm ở mặt lưng điện thoại (vùng được đánh dấu trên hình minh họa).</p></div><span className={styles.nfcPhone}><img src="/driver-care/activation/nfc-phone-clean.png" alt="Vùng đọc NFC ở phần trên mặt lưng iPhone 15 Pro Max" width={67} height={131} /><i className={styles.nfcSpot} aria-hidden />{/* Huy 15/12 "animation màu đỏ nó dơ dơ": bỏ khung đỏ vẽ sẵn trong ảnh, vùng đọc NFC = vùng sáng xanh bo góc nhịp nhẹ */}</span></div></Section>{footer(<Button className="w-full" size="48" disabled={state === "unsupported"} onClick={() => { setNfcRead(false); setScanning(true) }}>Bắt đầu quét</Button>)}</>}
    {/* review 30/11 v.minhcnd2 A-info: "xám quá" = nền card bg-secondary; "spacing ít quá" → theo đúng khối chi tiết của màn core Chi tiết giao dịch
       (registry/blocks/receipt/detail-body.tsx + phone-frame/history.module.css .detailCard/.metadataRow): card nền trắng viền border-primary, bo card-compact,
       đệm detail-gap × card-padding; dòng cao 44, nhãn body-s regular, giá trị title-xs semibold. Tiêu đề nhóm + nút chữ đặt trên card. */}
    {step === "info" && <><section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)] flex flex-col gap-[var(--vp-space-section-gap)]">{[
      { title: "Thông tin cá nhân", id: "activation-personal-details", action: <TextButton size="20" variant="secondary" /* review 01/12 user Huy A-info "2 text btn màu xanh blue": TextButton DLS variant secondary = foreground-info (blue-925) */ onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="activation-personal-details" >{/* Huy 10/12 lần 2 "chưa sửa text với icon alignment": nét mũi tên (Hugeicons, cỡ icon-sm, cùng tỉ lệ 16/24) cắt viewBox theo bề ngang nét 6–18 nên mép phải nét = mép phải nút = mép phải cột giá trị, cách chữ inline-xs, căn giữa dòng chữ. Slot rightIcon cố định 16 → nét thụt 4px vào trong, lệch với "Chỉnh sửa". */}Xem {expanded ? "ít hơn" : "thêm"}<HugeiconsIcon icon={expanded ? ArrowUp01Icon : ArrowDown01Icon} viewBox="6 0 12 24" className="ml-[var(--vp-space-inline-xs)] h-[var(--vp-size-icon-sm)] w-[calc(var(--vp-size-icon-sm)/2)] overflow-visible" aria-hidden /></TextButton>, rows: [["Loại giấy tờ", "Căn cước công dân"], ["CCCD", "000000000000"], ["Họ và tên", "Nguyễn Văn Minh"], ...(expanded ? [["Ngày sinh", "01/01/1991"], ["Quốc tịch", "Việt Nam"]] : [])] },
      { title: "Thông tin bổ sung", id: "activation-extra-details", action: <TextButton size="20" variant="secondary" /* review 01/12 A-info */ onClick={() => { setDraftJob(job); setDraftAddress(address); setSheet("edit") }}>Chỉnh sửa</TextButton>, rows: [["Nghề nghiệp", job], ["Chức vụ", "Nhân viên"], ["Mã số thuế", "0912880123801"], ["Nguồn thu nhập", "Tiền lương"], ["Địa chỉ tạm trú", address], ["Thuộc đối tượng", "Người cư trú"]] },
    ].map(group => <div key={group.title} className="flex flex-col gap-[var(--vp-space-stack-md)]"><div className="flex items-center justify-between gap-[var(--vp-space-stack-sm)]">{/* Huy 10/12 "chưa thẳng hàng với mũi tên": hàng tiêu đề nhóm không thụt — tiêu đề thẳng mép trái nét mũi tên back và mép card (lề màn screen-inset), nút chữ thẳng mép phải card */}<h2 className="vp-type-title-s">{group.title}</h2>{group.action}</div><dl id={group.id} className="rounded-[var(--vp-radius-card-compact)] border border-[var(--vp-color-border-primary)] bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-detail-gap)]">{group.rows.map(([key, value]) => <div key={key} className="flex min-h-[var(--vsp-v15-dimension-44px)] items-center gap-[var(--vp-space-inline-lg)]"><dt className="vp-type-body-s flex-1">{key}</dt><dd className="vp-type-title-xs text-right break-words min-w-0">{value}</dd></div>)}</dl></div>)}</section>{footer(primary("Tiếp tục", "face"))}</>}
    {step === "face" && <FaceCaptureScreen {...faceProps} subtitle={vinclub ? (params.get("facePurpose") === "device" ? "Xác nhận khuôn mặt để tiếp tục dùng ví VinPay trên thiết bị mới." /* user 2026-11-25 "content dở, viết lại" */ : params.get("facePurpose") === "link" ? "Bạn đã có ví VinPay. Vui lòng xác thực khuôn mặt để dùng ví trên VinClub." /* user 2026-11-25 chốt câu */ : undefined) : undefined} navigationIcon={vinclub ? "back" : "close"} hold={params.get("preview") === "frozen"} onDone={() => { if (membership) setIdentityVerified(state !== "fail" && state !== "pending"); if(vinclub){const purpose=params.get("facePurpose");if(purpose){go(state==="fail"?"face-failed":purpose==="device"?"intro":"opened",{walletLevel:purpose==="link"?(params.get("externalLevel")??"2"):(params.get("walletLevel")??"3")});return}go("identity-check",state?{state}:{});return} go(state === "fail" ? "failed" : state === "pending" ? "pending" : "verified") }} />}
    {step === "verified" && <><section className={styles.resultPanel}><FeedbackState variant="status" icon={<BrandGraphic name="complete" className={styles.verifiedIllustration} paused={sheet !== null} />} title="Hoàn tất xác thực tài khoản" description={vinclub && needLevel === 2 ? "Bạn đã có thể sử dụng tính năng đã chọn." : membership ? "Thông tin căn cước và khuôn mặt của bạn đã được xác thực. Hoàn tất để kích hoạt hội viên VinClub." : "Liên kết tài khoản ngân hàng để hoàn tất kích hoạt tài khoản"} />{membership ? <div className="rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-screen-inset)]"><ItemListItem label="Căn cước và khuôn mặt" subtitle="Đã xác thực" /></div> : vinclub && needLevel === 2 ? null : <Checklist />}</section>{footer(vinclub && needLevel === 2 ? <Button className="w-full" size="48" onClick={home}>Tiếp tục</Button> : membership ? primary("Hoàn tất kích hoạt", "success", !identityVerified) : primary("Tiếp tục", "banks"))}</>}
    {step === "banks" && <><section className="px-[var(--vp-space-screen-inset)]"><h2 className="vp-type-title-s pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">Liên kết ngân hàng</h2><div className="rounded-[var(--vp-radius-card)] bg-secondary px-[var(--vp-space-screen-inset)]">{BANKS.map(item => <ItemListItem prefixType="avatar" key={item.name} label={item.name} prefix={<Art file={item.image} className="size-[var(--vsp-v15-dimension-28px)] object-contain" />} showChevron onPress={() => go("bank", { bank: item.name })} />)}</div><h2 className="vp-type-title-s pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-stack-md)]">Thẻ</h2><div className="rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-stack-lg)]"><ItemListItem prefixType="avatar" label="Thẻ nội địa Napas" subtitle="Liên kết với 40 ngân hàng nội địa" prefix={<Art file="6a1fe.png" className="size-[var(--vsp-v15-dimension-40px)] object-contain" />} showChevron onPress={() => go("napas", { bank: "NAPAS" })} /></div></section>{footer()}</>}
    {step === "bank" && <><section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)]"><p className="rounded-[var(--vp-radius-list-group)] bg-info-subtle p-[var(--vp-space-stack-lg)] vp-type-body-s">Thông tin đăng ký tài khoản {bank.name} phải trùng với thông tin đăng ký VinPay</p><div className="mt-[var(--vp-space-surface-inline-inset)]"><TextField autoFocus onFocus={() => setKeyboardOpen(true)} label="Số tài khoản" aria-label="Số tài khoản" placeholder="Nhập số tài khoản" inputMode="numeric" value={account} onChange={event => setAccount(event.target.value.replace(/\D/g, "").slice(0, 19))} /></div><div className="rounded-[var(--vp-radius-list-group)] bg-sub-primary mt-[var(--vp-space-surface-inline-inset)] p-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)] vp-type-body-s">{[["Họ và tên", "Kiều Mạnh Huy"], ["Số điện thoại", "0938837732"], ["Số CCCD", "08008828828"]].map(([label, value]) => <div key={label} className="flex justify-between gap-[var(--vp-space-stack-md)]"><strong>{label}</strong><span>{value}</span></div>)}</div></section>{footer(<><div className="mb-[var(--vp-space-stack-xl)]"><Consent smallText={vinclub} value={accepted} onChange={setAccepted} label="Đồng ý điều khoản liên kết ngân hàng">Tôi đồng ý <span className="text-foreground-brand">Điều khoản & Điều kiện dành cho khách hàng liên kết VinPay với tài khoản thanh toán/ thẻ ghi nợ nội địa của {bank.name}.</span></Consent></div>{primary("Xác nhận liên kết", "otp", !accepted || account.length < 6)}</>)}</>}
    {step === "bank" && keyboardOpen && <NumericKeyboard value={account} onChange={setAccount} onDone={() => setKeyboardOpen(false)} />}
    {step === "otp" && <><section className={styles.authStep}><AuthTitle title="Nhập mã xác thực OTP" description={`Mã OTP được ${bank.name} gửi đến 032 **** 959`} /><CodeField length={8} value={otp} disabled={verifyingOtp} onChange={value => { setOtp(value); setOtpError(false) }} error={otpError} errorMessage={otpError ? "Mã OTP không đúng. Xóa mã và nhập lại hoặc gửi lại mã mới." : undefined} meta={<div className="flex items-center justify-between"><span className="vp-type-body-xs text-foreground-secondary">{resendIn > 0 ? `Gửi lại mã sau ${resendIn}s` : "Mã dùng thử: 12345678"}</span><TextButton size="20" disabled={resendIn > 0 || verifyingOtp} onClick={() => { setOtp(""); setOtpError(false); setResendIn(30); setNotice("Đã gửi lại mã OTP"); screenRef.current?.querySelector<HTMLInputElement>("[data-code-field] input")?.focus() }}>Gửi lại mã</TextButton></div>} /><p role="status" className="vp-type-body-s px-[var(--vp-space-screen-inset)] mt-[var(--vp-space-stack-sm)]">{verifyingOtp ? "Đang xác thực mã…" : notice}</p></section>{footer()}</>}
    {step === "success" && <><section className={styles.resultPanel}><FeedbackState variant="status" icon={<BrandGraphic name="complete" className={styles.resultGraphic} />} title={membership ? "Kích hoạt VinClub thành công" : "Kích hoạt VinPay thành công"} description={membership ? "Bạn đã là hội viên VinClub. Bắt đầu tích VPoint và khám phá đặc quyền dành cho bạn." : vinclub ? "Bạn đã có thể sử dụng tính năng đã chọn." : "Bắt đầu nạp tiền, chuyển tiền và thanh toán an toàn với ví VinPay."} />{membership ? <div className="rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-screen-inset)]"><ItemListItem label="Hội viên VinClub" subtitle="Đã kích hoạt" /></div> : <Checklist complete />}</section>{footer(<Button variant="primary" size="48" className="w-full" onClick={home}>{vinclub ? "Tiếp tục" : "Đóng"}</Button>)}</>}
    {step === "napas" && <><section className={styles.resultPanel}><FeedbackState variant="status" icon={<BrandGraphic name="bank" className={styles.resultGraphic} />} title="Thực hiện liên kết thẻ nội địa NAPAS" description="Bạn sẽ được chuyển sang trang dịch vụ của NAPAS để thực hiện liên kết thẻ" /></section>{footer(<><p className="bg-info-subtle rounded-[var(--vp-radius-list-group)] p-[var(--vp-space-stack-lg)] vp-type-body-s mb-[var(--vp-space-section-group-gap)]"><span className="text-foreground-brand">10.000đ</span> sẽ được ghi nợ vào thẻ để xác thực liên kết và được ngân hàng hoàn lại trong 1–7 ngày làm việc.</p>{primary("Tiếp tục", "napas-card")}</>)}</>}
    {step === "napas-card" && <><section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]"><Art file="34636.svg" className="max-w-[var(--vsp-v15-dimension-90px)] mb-[var(--vp-space-section-gap)]" /><div className="rounded-[var(--vp-radius-list-group)] bg-secondary p-[var(--vp-space-stack-lg)]"><p className="vp-type-caption-m text-foreground-secondary">Nhà cung cấp</p><h1 className="vp-type-title-s mt-[var(--vp-space-stack-xs)]">VinPay</h1><p className="vp-type-body-s mt-[var(--vp-space-stack-md)]">Số tiền xác thực: <strong>10.000đ</strong></p></div><div className="mt-[var(--vp-space-section-gap)] rounded-[var(--vp-radius-list-group)] bg-sub-primary p-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)]"><TextField aria-label="Số thẻ" label="Số thẻ" inputMode="numeric" value={cardNumber} onChange={event => setCardNumber(event.target.value.replace(/\D/g, "").slice(0,19))} /><TextField aria-label="Họ tên chủ thẻ (không dấu)" label="Họ tên chủ thẻ (không dấu)" autoComplete="cc-name" value={cardName} onChange={event => setCardName(normalizeCardName(event.target.value))} /><TextField aria-label="Ngày hiệu lực (MM/YY)" label="Ngày hiệu lực (MM/YY)" placeholder="MM/YY" maxLength={5} inputMode="numeric" autoComplete="cc-exp" value={cardDate} onChange={event => setCardDate(normalizeCardDate(event.target.value))} /></div><p className="vp-type-caption-s text-foreground-secondary mt-[var(--vp-space-stack-lg)]">Dùng thông tin thẻ mẫu để trải nghiệm. Bản xem thử không gửi thông tin thẻ hoặc thực hiện giao dịch.</p></section>{footer(<div className="grid grid-cols-2 gap-[var(--vp-space-stack-md)]"><Button variant="secondary" onClick={() => go("banks")}>Huỷ</Button>{primary("Tiếp tục", "otp", cardNumber.length < 16 || !cardName.trim() || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDate))}</div>)}</>}
    {["failed", "unsupported", "pending"].includes(step) && <><section className={styles.resultPanel}><FeedbackState variant="status" icon={<BrandGraphic name={step === "failed" ? "failed" : step === "pending" ? "pending" : "unsupported"} className={styles.resultGraphic} />} title={step === "unsupported" ? "Thiết bị không hỗ trợ NFC" : step === "pending" ? "Đang chờ xác thực" : "Xác thực không thành công"} description={vinclub && step === "unsupported" ? "Cần thiết bị có NFC để đọc chip trên căn cước. Ví VinPay của bạn vẫn dùng được để xem số dư và lịch sử giao dịch." : vinclub && step === "failed" ? "Thông tin xác thực chưa khớp. Ví VinPay của bạn vẫn dùng được để xem số dư và lịch sử giao dịch. Bạn có thể xác thực lại." : step === "unsupported" ? "Thông tin đã cung cấp sẽ được lưu trong vòng 7 ngày. Bạn có thể tiếp tục xác thực trên thiết bị khác có hỗ trợ NFC trong thời gian này." : step === "pending" ? "Thông tin của bạn đang được xác thực. Chúng tôi sẽ thông báo khi có kết quả." : "Bạn chưa thể kích hoạt VinPay lúc này. Vui lòng thử lại sau. Lý do: Thông tin xác thực chưa khớp."} /></section>{footer(step === "failed" ? vinclub ? <div className="grid grid-cols-2 gap-[var(--vp-space-stack-md)]"><Button variant="secondary" size="48" onClick={close}>Để sau</Button>{primary("Thử lại", "verification")}</div> : primary("Thử lại", "verification") : <Button className="w-full" onClick={close}>Đóng</Button>)}</>}
    {!(["intro", "opened", ...Object.keys(PREVIOUS), "failed", "unsupported"].includes(step)) && <><FeedbackState title="Không tìm thấy bước này" />{footer(primary("Bắt đầu lại", "intro"))}</>}

    <p className="sr-only" role="status" aria-live="polite">{notice}</p>
    </div>
    </div>

    <BottomSheet open={sheet !== null && sheet !== "exit" && sheet !== "resume" /* user 03/12: popup Tiếp tục xác thực không kéo theo sheet Chính sách */} onClose={() => { setSheet(null); setScanning(false) }} title={scanning ? (nfcRead ? "Đã đọc thông tin" : "Sẵn sàng quét") : sheet === "edit" ? "Thông tin bổ sung" : sheet === "consent" ? membership ? "Điều khoản hội viên VinClub" : "Điều khoản kích hoạt ví" : "Chính sách bảo vệ dữ liệu cá nhân"} className={styles.sheet} onBack={() => { setSheet(null); setScanning(false) }} closeIcon={vinclub ? "chevron" : "x"} >
      {sheet === "consent" && <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">{consentCopy.map((text, i) => <Consent key={i} smallText={vinclub} value={consents[vinclub ? consentIndices[i] : i]} label={`Đồng ý điều khoản ${i + 1}`} onChange={value => setConsents(items => items.map((item,j) => (vinclub ? consentIndices[i] : i) === j ? value : item))}>{text}</Consent>)}<Button size="48" disabled={!(vinclub ? consentIndices.map(index => consents[index]) : consents.slice(0, consentCopy.length)).every(Boolean)} onClick={finishOnboarding}>{vinclub ? "Đồng ý và mở ví" : "Đồng ý và tiếp tục"}</Button></div>}


      {sheet === "edit" && <div className="flex flex-col gap-[var(--vp-space-stack-lg)]"><TextField aria-label="Nghề nghiệp" label="Nghề nghiệp" value={draftJob} onChange={event => setDraftJob(event.target.value)} /><TextField aria-label="Địa chỉ tạm trú" label="Địa chỉ tạm trú" value={draftAddress} onChange={event => setDraftAddress(event.target.value)} /><Button disabled={!draftJob.trim() || !draftAddress.trim()} onClick={() => { setJob(draftJob.trim()); setAddress(draftAddress.trim()); setSheet(null); setNotice("Đã lưu thông tin bổ sung") }}>Lưu thông tin</Button></div>}
      {sheet === "privacy" && <div className="flex flex-col gap-[var(--vp-space-stack-lg)]"><p className="vp-type-body-s">{membership ? "VinClub xử lý thông tin hội viên để quản lý tài khoản, tích điểm và cung cấp ưu đãi. Nội dung chính sách trong bản xem thử phục vụ review giao diện." : EKYC_CONSENT}</p><p className="vp-type-body-xs text-foreground-secondary">Bản xem thử giao diện. Chưa thu thập hay gửi dữ liệu xác thực đến ngân hàng.</p><Button variant="secondary" onClick={() => setSheet(null)}>Đóng</Button></div>}

    </BottomSheet>
    {scanning && <div className={styles.nfcSystemBackdrop}>
      <section className={styles.nfcSystemSheet} role="dialog" aria-modal="true" aria-labelledby="nfc-system-title" aria-describedby="nfc-system-message">
        {/* user 02/12 Figma k8O71 "Quét NFC" (40030254:46862): Sẵn sàng quét → đang quét (dãy chấm tiến độ) → Thành công (check + chấm đầy). Sheet hệ thống, không phải UI app. */}
        {/* Huy 15/12 "cái này nó giật quá": các ô giữ nguyên chỗ suốt 3 pha (không thêm/bớt dòng) — tiêu đề đổi chữ tại chỗ, mô tả mờ đi, biểu tượng chuyển mềm, hàng chấm luôn giữ chỗ */}
        <h2 id="nfc-system-title" role={nfcRead ? "status" : undefined} key={nfcRead ? "done" : "ready"} className={styles.nfcSystemSwap}>{nfcRead ? "Thành công" : "Sẵn sàng quét"}</h2>
        <p id="nfc-system-message" data-hidden={nfcRead || undefined}>Áp sát chip Căn cước vào vị trí đọc NFC ở mặt lưng điện thoại</p>
        <div className={styles.nfcSystemSymbol} data-complete={nfcRead} aria-hidden="true" key={nfcRead ? "symbol-done" : "symbol-ready"}>
          {nfcRead ? <svg viewBox="0 0 108 108"><circle cx="54" cy="54" r="51"/><path d="m34 55 13 13 28-30"/></svg> : <svg viewBox="0 0 108 108"><circle cx="54" cy="54" r="51"/><rect className={styles.nfcSystemPhone} x="27" y="27" width="54" height="66" rx="9"/><path d="M44 34h20"/></svg>}
        </div>
        <div className={styles.nfcSystemDots} data-idle={!(nfcProgress > 0 || nfcRead) || undefined} aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} data-on={nfcRead || i < nfcProgress || undefined} />)}</div>
        {/* dls-allow: raw-button — iOS system NFC reader sheet (OS chrome, not app UI) */}<button type="button" className={styles.nfcSystemCancel} onClick={() => setScanning(false)}>Huỷ</button>
        <span className={styles.nfcSystemHomeIndicator} aria-hidden="true"/>
      </section>
    </div>}
    {/* review 01/12 v.tramptn11 A-guide-1 ca129162: nội dung nguyên văn; Tiếp tục = nút chính (về bước đang dở: đọc chip NFC), Xác thực lại = nút phụ (làm lại từ đầu). */}<Dialog open={sheet === "resume"} onClose={() => setSheet(null)} title="Tiếp tục xác thực tài khoản" description="Bạn có phiên xác thực chưa hoàn tất. Hãy tiếp tục phiên trước đó hoặc bắt đầu lại quy trình." layout="horizontal" primaryLabel="Tiếp tục" secondaryLabel="Xác thực lại" footerProps={{ primaryProps: { onClick: () => { setSheet(null); go("nfc") } }, secondaryProps: { onClick: () => setSheet(null) } }} />
    {/* review 30/11 v.minhcnd2 A-ekyc-decline: nội dung BA chốt; Tiếp tục = nút chính (ở lại luồng), Thoát = nút phụ */}<Dialog open={sheet === "exit"} onClose={() => setSheet(null)} title="Xác thực chưa hoàn tất" description="Bạn cần hoàn tất các bước xác thực để hoàn thành việc xác minh tài khoản. Bạn vẫn muốn thoát?" layout="horizontal" primaryLabel="Tiếp tục" secondaryLabel="Thoát" footerProps={{ primaryProps: { onClick: () => setSheet(null) }, secondaryProps: { intent: "danger", onClick: close } }} />{/* user 2026-11-27: Thoát = nút phụ đỏ (danger), Ở lại = CTA */}
  </main>
}

/** VinClub owns its consent/level journey; capture steps share the existing DLS experience. */
export function ActivationFlow({ step }: { step: string }) {
  const params = useSearchParams()
  const vinclub = params.get("membership") !== "1" && (params.get("hostCanvas") === "sumeria" || params.get("channel") === "vinclub")
  return vinclub ? <VinClubActivation key={step} step={step} shared={<LegacyActivationFlow step={step === "existing-face" || step === "device-face" ? "face" : step} />} /> : <LegacyActivationFlow step={step} />
}
