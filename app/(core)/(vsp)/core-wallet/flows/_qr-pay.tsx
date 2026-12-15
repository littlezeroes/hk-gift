"use client"
import { BiometricAlignmentFrame } from "@vsp/design-system/components/composite/screen/biometric-surface";
import { isFlowPreview } from "@registry/lib/flow-preview"

/* Shared QR scanner and face capture. Payment entry uses MoneyScreen so every QR branch
 * follows Face ID → Smart OTP → face capture (when required) → result. */

import * as React from "react"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { Card } from "@vsp/design-system/components/composite/card/card"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { ArrowLeft01Icon, Camera01Icon, Money03Icon, Cancel01Icon, FlashOffIcon, GiftIcon, Image03Icon, InformationCircleIcon, Wallet01Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { FlashSolidIcon } from "@core/components/ui/dls-icons"
import { cn } from "@core/lib/utils"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@vsp/design-system/components/base/tooltip/tooltip"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message"
import { Sheet, Notice as RecipientNotice, RECIPIENT_UNAVAILABLE, walletName } from "./_ui"
import { SystemAlert } from "./_ios-native"
import { useBrand } from "@core/components/providers/brand-provider"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { QrModeTabs, switchQrMode, leaveQr } from "./_qr-codes"
import { WalletLogo } from "../_wallet-logo"
import type { Draft } from "./_model"
import type { ScreenProps } from "./_types"
import css from "./qr-pay.module.css"
import { MoneyScreen } from "./_money-screens"

const ASSET = "/core-wallet/qr-pay"

/** Máy quét F10 là điểm vào của mọi flow QR: chạm khung quét / "Tải ảnh lên" mở danh sách mẫu QR (prototype không có camera
 *  thật). Mẫu hợp lệ → màn số tiền của flow đó (dữ liệu = state catalog); mẫu lỗi merchant → dialog trên máy quét (PRD V-Smart QR
 *  tại Merchant, bảng "Danh sách các lỗi khi scan Transaction QR": BE kiểm ngay lúc quét, lỗi thì không cho đi tiếp). */
type QrSample = { key: string; label: string; sublabel: string; flow?: string; state?: number; patch?: Partial<Draft>; error?: string }
const QR_SAMPLES: { title: string; items: QrSample[] }[] = [
  { title: "Chuyển tiền", items: [
    { key: "p2p-wallet-fixed", label: "Ví VinPay · có số tiền", sublabel: "Nguyễn Văn A · 100.000đ · có nội dung", flow: "F11", state: 0 },
    { key: "p2p-bank-fixed", label: "Ngân hàng · có số tiền", sublabel: "Techcombank · 100.000đ", flow: "F11", state: 1 },
    { key: "p2p-bank-face", label: "Ngân hàng · trên 10 triệu", sublabel: "Techcombank · 12.000.000đ", flow: "F11", state: 1, patch: { amount: "12000000" } },
    { key: "p2p-wallet-open", label: "Ví VinPay · không số tiền", sublabel: "Nguyễn Văn A · tự nhập số tiền", flow: "F12", state: 0 },
    { key: "p2p-bank-open", label: "Ngân hàng · không số tiền", sublabel: "Techcombank · tự nhập số tiền", flow: "F12", state: 0, patch: { bank: "Techcombank", account: "1900 3328 2393", note: "NGUYEN VAN AN chuyen tien" } },
  ] },
  /* Cổng V-Smart Pay (F30, FigJam 672:23669): V-Smart QR gắn với một đơn hàng của merchant. */
  { title: "V-Smart QR", items: [
    { key: "vsmart-gateway", label: "Cổng V-Smart Pay · có số tiền", sublabel: "Vinhomes Resident · 6.000.000đ", flow: "F30", state: 1 },
    { key: "vsmart-gateway-face", label: "Cổng V-Smart Pay · trên 10 triệu", sublabel: "Vinhomes Resident · 12.000.000đ", flow: "F30", state: 5 },
  ] },
  { title: "Thanh toán VNPAY-QR", items: [
    { key: "vnpay-1-open", label: "Type 1 · không số tiền", sublabel: "Highlands Coffee · tự nhập số tiền", flow: "F15", state: 1 },
    { key: "vnpay-1-fixed", label: "Type 1 · có số tiền", sublabel: "Highlands Coffee · 500.000đ", flow: "F15", state: 4 },
    { key: "vnpay-4-free", label: "Type 4 · miễn phí", sublabel: "Highlands Coffee · 100.000đ", flow: "F16", state: 1 },
    { key: "vnpay-4-fee", label: "Type 4 · có phí", sublabel: "Highlands Coffee · 100.000đ + phí 5.000đ", flow: "F16", state: 2 },
  ] },
  { title: "VietQR", items: [
    { key: "vietqr-open", label: "VietQR Pay · không số tiền", sublabel: "Highlands Coffee · tự nhập số tiền", flow: "F17", state: 0 },
    { key: "vietqr-fixed", label: "VietQR Pay · có số tiền", sublabel: "Highlands Coffee · có nội dung", flow: "F17", state: 4 },
    { key: "vietqr-global", label: "VietQR global · Lào", sublabel: "Thanh toán bằng LAK hoặc VND", flow: "F17", state: 5 },
  ] },
  { title: "Mã QR merchant lỗi", items: [
    { key: "err-paid", label: "Đã được thanh toán", sublabel: "VNPAY-QR", error: "paid" },
    { key: "err-expired", label: "Đã hết hạn", sublabel: "VNPAY-QR", error: "expired" },
    { key: "err-processing", label: "Đang có giao dịch khác", sublabel: "VNPAY-QR", error: "processing" },
    { key: "err-source", label: "Chưa hỗ trợ nguồn tiền", sublabel: "VNPAY-QR", error: "source-unsupported" },
  ] },
  { title: "Mã QR khác", items: [
    { key: "err-invalid", label: "Sai chuẩn VietQR / EMVCo", sublabel: "Thiếu trường bắt buộc, CRC sai", error: "invalid" },
    { key: "err-invalid-recipient", label: "Người nhận chưa nhận tiền qua ví", sublabel: "Tài khoản nhận không nhận được tiền từ ví", error: "invalid-recipient" },
    { key: "err-unsupported", label: "Chuẩn chưa hỗ trợ", sublabel: "Không thuộc danh sách chuẩn QR", error: "unsupported" },
  ] },
]

/** TopNavBar plain icon (DLS IconButton): back keeps the optical pl 8 / pr 12 inset, other glyphs p 10. */
const NavIcon = ({ icon, label, onClick, tone }: { icon: typeof ArrowLeft01Icon; label: string; onClick?: () => void; tone?: "white" }) =>
  <IconButton icon={icon === ArrowLeft01Icon ? "back" : icon === Cancel01Icon ? "close" : icon} label={label} onClick={onClick} tone={tone} />

/* Dialog lỗi quét: một nút "Đã hiểu", câu chữ PRD (R15). PRD 9 Quét QR: invalid / unsupported / unavailable;
   PRD V-Smart QR tại Merchant (Table 12): blurred + các lỗi QR merchant. Không lỗi nào dùng "Thử lại". */
/* `{wallet}` = tên ví theo brand (VinClub: VinPay · GreenSM: V-Smart), thay lúc render — xem walletName(). */
const SCAN_ERRORS: Record<string, { title: string; description: string }> = {
  invalid: { title: "Mã QR không hợp lệ", description: "Mã QR không hợp lệ hoặc không được hỗ trợ." },
  /* Reviewer QD-scan-invalid (23/11): thêm trường hợp cùng tiêu đề + nút, chỉ khác lời nhắn — người nhận không nhận được tiền qua ví. */
  "invalid-recipient": { title: "Mã QR không hợp lệ", description: "Người nhận hiện chưa thể nhận tiền qua ví {wallet}. Vui lòng liên hệ người nhận hoặc chọn cách chuyển khác." },
  /* Reviewer QD-scan-unsupported (23/11): đổi tiêu đề + lời nhắn. */
  unsupported: { title: "Mã QR chưa được hỗ trợ", description: "Rất tiếc, {wallet} chưa hỗ trợ dịch vụ của mã QR này." },
  unavailable: { title: "Không quét được mã QR", description: "Dịch vụ tạm thời gián đoạn. Vui lòng thử lại sau." },
  offline: { title: "Không có kết nối", description: "Không thể kết nối tới hệ thống. Vui lòng kiểm tra lại kết nối internet và thử lại." },
  "no-code": { title: "Không tìm thấy mã QR", description: "Không tìm thấy mã QR trong ảnh. Vui lòng chọn ảnh khác." },
  "recipient-error": { title: "Chưa thể thanh toán", description: "Tài khoản nhận hiện chưa đáp ứng điều kiện nhận tiền. Vui lòng kiểm tra lại với người nhận." },
  multiple: { title: "Không quét được mã QR", description: "Có nhiều mã QR, vui lòng đưa camera gần hơn để quét từng mã." },
  /* Reviewer QD-vnpay-paid-open (26/11): copy mã QR hết hạn. */
  expired: { title: "Mã QR đã hết hạn", description: "Thời hạn thanh toán của mã QR này đã kết thúc. Vui lòng kiểm tra và thử lại." },
  paid: { title: "Mã QR đã được thanh toán", description: "Mã QR này đã được thanh toán thành công trước đó. Vui lòng kiểm tra và thử lại." },
  processing: { title: "Giao dịch đang được xử lý", description: "Mã QR này đang được xử lý bởi một giao dịch khác. Vui lòng thử lại sau." },
  /* PRD 10 Thanh toán & nhận tiền (P10v:147): QR không chứa tài khoản nhận hợp lệ. */
  "no-beneficiary": { title: "Không tìm thấy tài khoản thụ hưởng", description: "Mã QR không chứa thông tin tài khoản nhận hợp lệ. Vui lòng kiểm tra lại với người nhận hoặc dùng mã QR khác." },
  /* Handoff VNPAY QR Type 1 40018993:26565: merchant không nhận nguồn tiền nào của user. */
  "source-unsupported": { title: "Chưa hỗ trợ thanh toán", description: "Đơn vị chấp nhận thanh toán này hiện chưa hỗ trợ các nguồn thanh toán đang có của bạn." },
}
/* Logo chuẩn QR (asset Figma Handoff QR 40019676:43363; ô V-Smart = VinPay trong source). */
/* Cột cuối = chỉ VinClub: GreenSM chưa hỗ trợ VietQR Pay / VietQR Global → ẩn 2 logo này (reviewer QD-scan-default 23/11). */
/* Reviewer QD-scan-supported (30/11) "kiểm tra lại kích cỡ logo": cỡ theo Figma 0NxSeYksapHlLBxrr69ZgU 40019701:28363 (cao 19 / 17 / 16 / 16), giữ tỉ lệ asset. */
/* PO QD-scan-supported 03/12 "sao chữ V bị cắt vậy": 3 logo VietQR bị clip đúng mép viewBox → asset nới viewBox (bỏ clip, giữ tỉ lệ); khung tăng theo lề mới, chữ giữ cỡ cũ. */
const SUPPORTED_QR: [string, string, number, number, boolean?][] = [["supported-vietqr-pay.svg", "VietQR Pay", 82, 21, true], ["supported-vietqr.svg", "VietQR", 62, 19], ["supported-vietqr-global.svg", "VietQR Global", 87, 18, true], ["supported-vnpay.svg", "VNPAY-QR", 73, 16]]
/* Figma 40028823:270379: first-visit intro sheet over the scanner. */
const INTRO = [
  [Wallet01Icon, "Thanh toán dễ dàng với VinPay"],
  [Money03Icon, "Quên tiền mặt đi, tất cả những gì bạn cần là ứng dụng VinPay"],
  [GiftIcon, "Quét mã QR và tận hưởng ưu đãi dành riêng cho bạn."],
] as const

type Modal = "fake" | keyof typeof SCAN_ERRORS | null

export function QrScanScreen(p: ScreenProps) {
  const v = p.scenario.variant
  const [brand] = useBrand()
  const wallet = walletName(brand)
  /* The camera is dark: ask the embedding host (Tiện ích → VinClub) for a light status bar while it shows. */
  React.useEffect(() => {
    if (isFlowPreview() || window.parent === window) return
    const target = document.referrer ? new URL(document.referrer).origin : window.location.origin
    window.parent.postMessage({ type: "vsp:status-ink", light: true }, target)
    return () => window.parent.postMessage({ type: "vsp:status-ink", light: false }, target)
  }, [])
  const [modal, setModal] = React.useState<Modal>(v === "fake" ? "fake" : v in SCAN_ERRORS ? v : null)
  /* user 2026-11-19: bật đèn flash → icon solid; chạm để bật/tắt. */
  const [flash, setFlash] = React.useState(v === "flash")
  /* PRD 9 + PRD 10 (đối chiếu 2026-11-19): QR nghiêng vẫn đọc được; ảnh mờ / ánh sáng yếu → KHÔNG dialog lỗi, chỉ tooltip gợi ý bật flash. */
  const [blurHint, setBlurHint] = React.useState(v === "blurred")
  React.useEffect(() => { if (!blurHint || v === "blurred") return; const t = setTimeout(() => setBlurHint(false), 4000); return () => clearTimeout(t) }, [blurHint, v])
  const [intro, setIntro] = React.useState(v === "intro")
  /* WIP wROJ 40026276:80339: "Quốc gia hỗ trợ" sheet (VietQR global) opened from the flags row. */
  const [countries, setCountries] = React.useState(v === "countries")
  /* Handoff QR 40019676:43363 "Mã QR được hỗ trợ": chạm chip "Quét QR từ mọi ngân hàng, ví điện tử ⓘ" mở danh sách chuẩn QR. */
  const [supported, setSupported] = React.useState(v === "supported")
  /* PRD 9: bấm Đóng ở dialog quyền → màn quét đen, không camera (phải thoát ra vào lại); Mở cài đặt → quay lại thì app kiểm lại quyền. */
  /* user 2026-11-19 "Chưa cấp quyền camera: bỏ dialog, để dưới overlay 1 button trắng, lớp overlay mờ nền đen":
     không popup; camera mờ + phủ đen, giữa khung quét là lời giải thích + nút trắng "Mở cài đặt". "Tải ảnh lên" vẫn dùng được
     (thanh toán không cần camera) — cùng mẫu Apple Wallet / Revolut / Wise khi thiếu quyền camera. */
  /* Reviewer QD-scan-permission (23/11) "thiếu popup xin quyền truy cập máy ảnh": lần đầu mở → alert hệ thống iOS (ask) trên nền tối;
     Không cho phép → màn chưa cấp quyền (denied, = F10-S03) · Cho phép → camera bật, quét như thường. */
  const [camera, setCamera] = React.useState<"on" | "ask" | "denied">(v === "permission" ? "denied" : v === "permission-prompt" ? "ask" : "on")
  const cameraOff = camera !== "on"
  const [samples, setSamples] = React.useState<"scan" | "upload" | null>(null)
  /* Figma k8O71 40026645:219881 "QR có quy định số tiền?": a read QR goes straight to the amount screen of its flow
     (Chuyển tiền F11/F12, VNPAY F15/F16, VietQR F17); merchant QR errors are checked at scan time and stay on the scanner. */
  const read = (sample: QrSample) => {
    setSamples(null)
    if (sample.error === "blurred") { setBlurHint(true); return }
    if (sample.error) { setModal(sample.error as Modal); return }
    p.go(sample.flow!, sample.state ?? 0, false)
    if (sample.patch) p.update(sample.patch)
  }
  /* Review host (Design Engine): the sample list lives OUTSIDE the phone frame. The scanner announces its samples to the
     top window; once the host answers, tapping the viewfinder no longer opens the in-app sheet and the host's panel picks the QR. */
  const readRef = React.useRef(read); readRef.current = read
  const [hostPicker, setHostPicker] = React.useState(false)
  React.useEffect(() => {
    if (isFlowPreview() || window.top === window) return
    const on = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      if (event.data?.type === "de:qr-samples-host") setHostPicker(true)
      if (event.data?.type === "de:qr-sample") { const item = QR_SAMPLES.flatMap(g => g.items).find(i => i.key === event.data.key); if (item) readRef.current(item) }
    }
    window.addEventListener("message", on)
    const groups = QR_SAMPLES.map(g => ({ title: g.title, items: g.items.map(({ key, label, sublabel }) => ({ key, label, sublabel })) }))
    try { window.top?.postMessage({ type: "vsp:qr-samples", groups }, window.location.origin) } catch { /* cross-origin top: keep the in-app sheet */ }
    return () => { window.removeEventListener("message", on); try { window.top?.postMessage({ type: "vsp:qr-samples", groups: null }, window.location.origin) } catch { /* ignore */ } }
  }, [])
  const dialog = modal === "fake"
    ? <Dialog open type="icon" iconType="warning" title="Cảnh báo mã QR không an toàn" description="Mã QR này có dấu hiệu giả mạo. Bạn không nên tiếp tục thanh toán để tránh mất tiền." primaryLabel="Đã hiểu" onClose={() => setModal(null)} footerProps={{ showSecondary: false, primaryProps: { onClick: () => setModal(null) } }} />
    : modal === "recipient-error" ? <RecipientNotice {...RECIPIENT_UNAVAILABLE} onClose={() => setModal(null)} />
    /* Reviewer QD-scan-unsupported (26/11): CTA phụ "Chuyển tiền" → luồng chuyển tiền thủ công (F06 tìm người nhận). */
    : modal === "unsupported" ? <Dialog open type="icon" iconType="error" title={SCAN_ERRORS.unsupported.title} description={SCAN_ERRORS.unsupported.description.replace("{wallet}", wallet)} primaryLabel="Đã hiểu" secondaryLabel="Chuyển tiền" layout="horizontal" onClose={() => setModal(null)} footerProps={{ showSecondary: true, primaryProps: { onClick: () => setModal(null) }, secondaryProps: { onClick: () => { setModal(null); p.go("F06", 0, true) } } }} />
    /* Reviewer QD-vnpay-paid-open (30/11, nhidny2): mã QR đã thanh toán / đã hết hạn dùng chung icon cảnh báo (vàng). */
    : modal && SCAN_ERRORS[modal] ? <Dialog open type="icon" iconType={modal === "paid" || modal === "expired" ? "warning" : "error"} title={SCAN_ERRORS[modal].title} description={SCAN_ERRORS[modal].description.replace("{wallet}", wallet)} primaryLabel="Đã hiểu" onClose={() => setModal(null)} footerProps={{ showSecondary: false, primaryProps: { onClick: () => setModal(null) } }} />
    : null
  /* user 2026-11-19 "màn QR click vào tự chuyển qua": chạm bất kỳ đâu trên vùng camera (trừ nút, tab, chip, dialog) = quét xong mã mẫu đầu. */
  const tapCamera = (e: React.MouseEvent) => {
    if (cameraOff || modal || countries || intro || samples || supported) return
    if ((e.target as HTMLElement).closest("button:not([aria-label='Quét mã QR']),a,[role=tab],[role=dialog],[data-slot=chip]")) return
    read(QR_SAMPLES[0].items[0])
  }
  const uploadButton = <Button variant="secondary" motion="none" className={cn(css.onDark, css.upload)} leftIcon={<Icon icon={Image03Icon} size={22} strokeWidth={1.5} />} aria-haspopup="dialog" onClick={() => hostPicker ? window.top?.postMessage({ type: "vsp:qr-samples-focus" }, window.location.origin) : setSamples("upload")}>Tải ảnh QR</Button>
  // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- vùng camera giả lập; nút "Quét mã QR" là lối bàn phím
  return <div className={css.scan} data-core-phone data-scenario={p.scenario.id} onClick={tapCamera}>
    {/* user 2026-11-19 "phải full UI dark": chưa có quyền camera → không có hình camera, cả màn một nền tối (không khung sáng giữa). */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {!cameraOff && <img className={css.camera} src={`${ASSET}/scan-camera.webp`} alt="" />}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {!cameraOff && <img className={css.mask} src={`${ASSET}/scan-mask.svg`} alt="" width={390} height={844} />}
    <div className={css.scanLayer} inert={modal || countries || intro || samples || supported || camera === "ask" ? true : undefined}>
      <Header hostTypography className={css.scanHeader} background={false} textTheme="white" title="Quét QR"
        leading={<IconButton icon="back" tone="white" label="Quay lại" onClick={() => leaveQr(p)} />}
        trailing={<TooltipProvider><Tooltip open={blurHint && !flash} onOpenChange={open => { if (!open) setBlurHint(false) }}>
          <TooltipTrigger asChild><span className="flex"><NavIcon tone="white" /* Reviewer QD-scan-blurred (30/11) "button này màu đen": nút trên camera tối = tone white của DLS IconButton */ icon={flash ? FlashSolidIcon : FlashOffIcon} label={flash ? "Tắt đèn flash" : "Bật đèn flash"} onClick={() => { setFlash(f => !f); setBlurHint(false) }} /></span></TooltipTrigger>
          <TooltipContent tone="light" side="bottom" align="end" sideOffset={6} className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)]">Ánh sáng yếu? Bật đèn flash để quét rõ hơn</TooltipContent>
        </Tooltip></TooltipProvider>} />
      <div className={css.scanContent}>
        {!cameraOff && <Chip className={css.onDark} onPress={() => setSupported(true)} aria-haspopup="dialog"><span className="inline-flex items-center gap-[var(--vp-space-inline-md)]">Quét QR từ mọi ngân hàng, ví điện tử<Icon icon={InformationCircleIcon} size={20} strokeWidth={1.5} aria-hidden /></span></Chip>}
        {/* dls-allow: raw-button — camera viewfinder hit-area (Figma 40026645 scan frame art), not a visible control */}
        <button type="button" className={css.viewfinder} aria-label="Quét mã QR" disabled={cameraOff} onClick={() => read(QR_SAMPLES[0].items[0]) /* user 2026-11-19 "màn QR click vào tự chuyển qua": chạm khung = quét xong mã mẫu đầu (Ví VinPay · có số tiền); mã khác chọn ở danh sách mẫu / Tải ảnh lên */}>
          {!cameraOff && <span className={css.corners} aria-hidden="true" />}
        </button>
        {/* user 2026-11-19 "xấu rối, không có chính phụ": màn chưa quyền camera chỉ còn một cụm — icon trong vòng tròn, tiêu đề (chính),
            một dòng phụ, một nút trắng (hành động chính). Bỏ chip "Quét QR từ mọi ngân hàng" và hàng cờ quốc gia ở trạng thái này. */}
        {camera === "denied" && <div className={css.permission} role="status">
          <span className={css.permissionIcon} aria-hidden="true"><Icon icon={Camera01Icon} size={28} strokeWidth={1.5} /></span>
          <p className="[font-family:var(--vp-type-title-m-family)] [font-size:var(--vp-type-title-m-size)] [line-height:var(--vp-type-title-m-line-height)] [font-weight:var(--vp-type-title-m-weight)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">Cho phép truy cập máy ảnh</p>
          <p className={cn(css.permissionSub, "[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]")}>Để quét mã QR và thanh toán</p>
          <Button size="48" variant="secondary" motion="none" className={css.whiteButton}>Mở cài đặt</Button>
          {/* Reviewer QD-scan-permission (23/11) "thiếu nút tải ảnh": chưa cấp quyền camera vẫn chọn được ảnh QR từ thư viện —
              cùng nút overlay "Tải ảnh lên" của màn quét, ngay dưới "Mở cài đặt". */}
          {uploadButton}
        </div>}
        {!cameraOff && <><p className={cn(css.hint, "[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]")}>Di chuyển camera đến mã QR để quét hoặc</p>
        {uploadButton}</>}
        {/* Reviewer QD-scan-default (23/11): GreenSM chưa hỗ trợ QR Global → ẩn hàng "Hỗ trợ thanh toán QR tại:" (CSS theo data-brand="gsm").
            Reviewer QD-scan-default (23/11, đợt 2): chữ đúng "Hỗ trợ thanh toán QR tại:" (trước: "Đã hỗ trợ Thanh toán QR tại:"). */}
        {!cameraOff && <TextButton aria-haspopup="dialog" onClick={() => setCountries(true)} className={cn(css.countries, "h-auto gap-[var(--vp-space-inline-md)] text-[inherit] active:text-[inherit] active:opacity-60")}><span className="text-[var(--vp-color-foreground-white)] [font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)]" /* Reviewer QD-scan-default (30/11) "text bị lỗi thành màu đen": chữ trên camera tối = foreground-white */>Hỗ trợ thanh toán QR tại:</span><span className={css.flags}>{["thailand", "china", "cambodia", "laos", "more"].map(f => <ImageFrame key={f} src={`${ASSET}/flag-${f}.svg`} alt="" ratio={null} className="shrink-0" style={{width:24,height:24}} />)}</span></TextButton>}
      </div>
      <QrModeTabs active="scan" tone="dark" onChange={switchQrMode(p)} />
    </div>
    {dialog}
    {camera === "ask" && <SystemAlert os="ios" icon={null} stacked title={`“${wallet}” muốn truy cập máy ảnh`} body={`Cho phép ${wallet} truy cập máy ảnh để quét mã QR và thanh toán.`}
      primary="Cho phép" secondary="Không cho phép" onPrimary={() => setCamera("on")} onSecondary={() => setCamera("denied")} />}
    {intro && <Sheet title={`Thanh toán tại cửa hàng với ${wallet}` /* tên ví theo brand như các dialog quét */} onClose={() => setIntro(false)}>
      <ItemList className="flex flex-col gap-[var(--vp-space-stack-xl)]">{INTRO.map(([icon, label]) => <Card key={label} padding="none" className="flex items-center gap-[var(--vp-space-inline-lg)] [font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground"><Icon icon={icon} size={28} strokeWidth={1.5} className="shrink-0" aria-hidden />{label.replace("VinPay", wallet)}</Card>)}</ItemList>
      <Button className="w-full" onClick={() => setIntro(false)}>Đã hiểu</Button>
    </Sheet>}
    {samples && <Sheet title={samples === "upload" ? "Chọn ảnh mã QR" : "Chọn mã QR để quét"} onClose={() => setSamples(null)}>
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">{QR_SAMPLES.map(group => <section key={group.title} aria-label={group.title}>
        <p className="[font-family:var(--vp-type-caption-m-family)] [font-size:var(--vp-type-caption-m-size)] [line-height:var(--vp-type-caption-m-line-height)] [font-weight:var(--vp-type-caption-m-weight)] [letter-spacing:var(--vp-type-caption-m-letter-spacing)] text-foreground-secondary pb-[var(--vp-space-stack-xs)]">{group.title}</p>
        <ItemList>{group.items.map(item => <ItemListItem key={item.key} label={item.label} sublabel={item.sublabel} showChevron onPress={() => read(item)} />)}</ItemList>
      </section>)}</div>
    </Sheet>}
    {supported && <Sheet title="Mã QR được hỗ trợ" onClose={() => setSupported(false)}>
      <ul className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]" aria-label="Các chuẩn mã QR được hỗ trợ">
        <li className="flex items-center justify-center gap-[var(--vp-space-inline-sm)] rounded-[var(--vp-radius-surface-inset)] bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-spacious)] [font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] text-foreground"><WalletLogo width={24} height={14} />VinPay</li>
        {SUPPORTED_QR.map(([file, name, w, h, global]) => <li key={file} className={cn("flex items-center justify-center rounded-[var(--vp-radius-surface-inset)] bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-spacious)]", global && css.qrGlobalOnly)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ImageFrame src={`${ASSET}/${file}`} alt={name} ratio={null} style={{width:w,height:h}} />
        </li>)}
      </ul>
    </Sheet>}
    {/* Reviewer QD-vietqr-countries (30/11) "làm giống bản trên app độc lập": Figma 0NxSeYksapHlLBxrr69ZgU 40019714:46084 — không tooltip,
        thông tin ⓘ là DLS InformMessage (nền xanh, primary) ngay dưới danh sách, trên nút Đóng; tiêu đề giữ chữ reviewer chốt 23/11. */}
    {countries && <Sheet title="Thanh toán QR tại các quốc gia" onClose={() => setCountries(false)}>
      <ItemList className="flex flex-col">{COUNTRIES.map(([flag, name]) => <ItemListItem key={flag} label={name} prefixType="icon" prefix={<ImageFrame src={`${ASSET}/flag-${flag}`} alt="" ratio={null} className="rounded-[var(--vp-radius-media-round)] shrink-0" style={{width:24,height:24}} />} />)}</ItemList>
      <InformMessage hierarchy="primary" data-countries-info body={`Thanh toán tại nước ngoài trực tiếp bằng VND cùng ${wallet}.`} />
      <Button variant="secondary" className="w-full" onClick={() => setCountries(false)}>Đóng</Button>
    </Sheet>}
  </div>
}

const COUNTRIES = [["thailand.svg", "Thái Lan"], ["cambodia.svg", "Campuchia"], ["laos.svg", "Lào"], ["korea.png", "Hàn Quốc"], ["china.svg", "Trung Quốc"], ["singapore.png", "Singapore"]] as const


/** Legacy QR entry uses the same amount screen and authentication sequence as the catalog. */
export function QrConfirmScreen(p: ScreenProps) {
  return <MoneyScreen {...p} fixedAmount />
}

/** Shared > 10tr face authentication (Figma 40026645:219688 / 219689) — QR pay `face` view and F25 `biometric:face|scanning`.
 *  `hold`: a reviewable state preview stays put (align ↔ scanning) until the frame is tapped; then the capture finishes via `onDone`. */
const FACE_HOLD = 1600
export function FaceCaptureScreen(p: ScreenProps & { hold?: boolean; navigationIcon?: "back" | "close"; onDone?: () => void; subtitle?: string }) {
  const [aligned, setAligned] = React.useState(p.hold ? p.scenario.variant === "scanning" : false)
  const [run, setRun] = React.useState(!p.hold)
  const [verified, setVerified] = React.useState(false)
  const finish = React.useRef(p.onDone ?? (() => p.complete("success")))
  React.useEffect(() => {
    if (!run) return
    /* Huy 10/12 "animation xác thực khuôn mặt nào cháy hơn": tìm mặt (quét) → mặt vào giữa, vòng tiến trình chạy FACE_HOLD → check xanh → sang bước sau */
    const start = aligned ? 0 : 1400
    const align = setTimeout(() => setAligned(true), start)
    const check = setTimeout(() => setVerified(true), start + FACE_HOLD)
    const done = setTimeout(() => finish.current(), start + FACE_HOLD + 900)
    return () => { clearTimeout(align); clearTimeout(check); clearTimeout(done) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run])
  return <div className={css.face} data-core-phone data-scenario={p.scenario.id} data-aligned={aligned || undefined}>
    <Header hostTypography leading={<NavIcon icon={p.navigationIcon === "back" ? ArrowLeft01Icon : Cancel01Icon} label={p.navigationIcon === "back" ? "Quay lại" : "Đóng"} onClick={p.back} />} />
    {/* dls-allow: hand-made-large-title — full-bleed camera screen, centred title over the face frame (Figma 40026645:219688); Header large title is left-aligned on a surface */}
    <div className={css.faceTitle}><p className="[font-family:var(--vp-type-title-l-family)] [font-size:var(--vp-type-title-l-size)] [line-height:var(--vp-type-title-l-line-height)] [font-weight:var(--vp-type-title-l-weight)] [letter-spacing:var(--vp-type-title-l-letter-spacing)]" role="heading" aria-level={1}>Chụp ảnh khuôn mặt</p>{p.subtitle && <p className="[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">{p.subtitle}</p>}</div>
    <BiometricAlignmentFrame className={css.faceFrame} photo={`${ASSET}/face-photo.webp`} state={verified ? "done" : aligned ? "holding" : "searching"} holdMs={FACE_HOLD} onClick={() => setRun(true)} />
    <p className={cn(css.faceStatus, "[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)]")} role="status">{verified ? "Xác thực thành công" : aligned ? "Vui lòng giữ trong giây lát" : "Di chuyển khuôn mặt vào khung hình"}</p>
    <span className={css.homeBar} aria-hidden="true" />
  </div>
}
