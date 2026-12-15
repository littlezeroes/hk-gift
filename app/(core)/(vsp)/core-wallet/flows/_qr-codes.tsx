"use client"

/* "Mã thanh toán" (F14) and "Mã nhận tiền" (F13) from Figma [Handoff] QR (0NxSeYksapHlLBxrr69ZgU):
 *   section 4002:14256 — payment code: Face ID → code card (barcode + QR, 59 s refresh, "Tạo mã mới"), error,
 *                        source cards, risk warning dialog, fullscreen QR / Barcode (4007:55141 / 4007:55142)
 *   section 4002:14266 — receive code: name + phone (show / mask), QR + partner logos, "Thêm số tiền" sheet
 *                        (amount + note + quick amounts + keypad, min / max), Lưu / Chia sẻ, save toasts
 * Built on VSP DLS (Header, Button, Chip, Dialog, InformMessage, BottomSheet, SpecialTextField, TextField, ToastBar,
 * Skeleton; Hugeicons; tokens). QR / barcode content is generated from data, never a static picture. */

import * as React from "react"
import dynamic from "next/dynamic"
import { PaymentAuthentication } from "../_payment-authentication"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Add01Icon, ArrowLeft01Icon, Cancel01Icon, Copy01Icon, Download04Icon, InformationCircleIcon, PencilEdit02Icon, ReloadIcon, Share01Icon, } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { cn } from "@core/lib/utils"
import { CustomKeyboard, PayHomeBar } from "../_parts"
import { HistoryKeyboard } from "./_history-keyboard"
import { WalletLogo } from "../_wallet-logo"
import { Sheet, SourceCards, SourcePicker, Phone, Identity, walletName } from "./_ui"
import { FaceIdHud } from "./_auth-layout"
import { useBrand } from "@core/components/providers/brand-provider"
import { AmountHero } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import amt from "../amount-v2/amount-v2.module.css"
/* Shader chỉ chạy trên trình duyệt (đọc getComputedStyle, WebGPU/WebGL) — nạp động ssr:false như HeaderBackdrop;
   import thẳng làm SSR lỗi "getComputedStyle is not defined" ở mọi màn Mã thanh toán / Mã nhận tiền (payment-gate 2026-11-19). */
const ShaderLayer = dynamic(() => import("../_shader-layer"), { ssr: false })
import { SystemShareSheet } from "./_system-share"
import { QRGraphic, Barcode } from "./_qr-screens"
import { money } from "./_model"
import { useRouter } from "@registry/lib/preview-navigation"
import type { ScreenProps } from "./_types"
import css from "./qr-pay.module.css"
import flows from "./flows.module.css"
import { CW } from "../_style"

const ASSET = "/core-wallet/qr-pay"
/* Reviewer QD-rc-plain (26/11) "hiển thị thêm STK (Virtual Account)": số VA là PLACEHOLDER — chờ PO chốt định dạng / đầu số VA. */
/* review 05/12 QD-rc-plain (534bd56d): STK (VA) dài 19 số — placeholder đủ độ dài, hiển thị nhóm 4 số cho dễ đọc. */
const OWNER = { name: "Nguyễn Văn An", phone: "0912345678", va: "9612091234567800123" }
const RECEIVE_MIN = 2_000
const RECEIVE_MAX = 50_000_000
/** PRD Nhận tiền: nội dung tối đa 25 ký tự — chặn gõ khi đủ, dán chuỗi dài thì tự cắt, không báo lỗi. */
const NOTE_MAX = 25
const formatVa = (va: string) => va.replace(/(\d{4})(?=\d)/g, "$1 ")
const formatPhone = (phone: string, masked: boolean) => masked ? `${phone.slice(0, 4)} *** ${phone.slice(-3)}` : phone.replace(/(\d{4})(\d{3})(\d{3})/, "$1 $2 $3")

/** TopNavBar plain icon (DLS IconButton): back keeps the optical pl 8 / pr 12 inset, other glyphs p 10. */
const NavIcon = ({ icon, label, onClick }: { icon: typeof ArrowLeft01Icon; label: string; onClick?: () => void }) =>
  <IconButton icon={icon === ArrowLeft01Icon ? "back" : icon === Cancel01Icon ? "close" : icon} label={label} onClick={onClick} />

/** Figma "[Component] QR_fixedBottom": the Quét QR · Thanh toán · Nhận tiền switch shared by the three QR tabs. */
export function QrModeTabs({ active, onChange, tone = "light" }: { active: "scan" | "pay" | "receive"; onChange: (mode: "scan" | "pay" | "receive") => void; tone?: "light" | "dark" }) {
  const tabs = [{ value: "scan", label: "Quét QR" }, { value: "pay", label: "Thanh toán" }, { value: "receive", label: "Nhận tiền" }]
  /* DLS Tab secondary (pill) — the dark tone only re-points its tokens for the camera. */
  return <div className={css.modeBar} data-tone={tone}>
    <Tab variant="secondary" aria-label="QR" className={css.modeTabs} tabs={tabs} activeTab={active} onTabChange={value => value !== active && onChange(value as typeof active)} />
    <span className={css.modeHome} aria-hidden="true" />
  </div>
}

/** Back from any tab of the QR cluster (Quét QR · Thanh toán · Nhận tiền) = the screen that opened the cluster (Home /
 *  host), never another tab or Lịch sử (PRD CPQR: entry Home / nút QR bottom bar). `home` posts vsp:home to a host frame or
 *  calls onExit; standalone it opens Home. */
export const leaveQr = (p: Pick<ScreenProps, "home">) => p.home()

/** Mode switch → the matching fixture: scan (F10), payment code starting at Face ID (F14 loading), receive code (F13). */
export const switchQrMode = (p: ScreenProps) => (mode: "scan" | "pay" | "receive") => mode === "scan" ? p.go("F10", 0, false) : mode === "pay" ? (p.go("F14", 0, false), p.update({ origin: "qr-tab" })) : p.go("F13", 0, false)

/* ── Mã thanh toán ─────────────────────────────────────────────────── */

/* PRD Customer presented QR (CPQR): nguồn chỉ là ví VinPay; "Nguồn liên kết – Sắp ra mắt" hiện nhưng khoá (Phase 2). */
const PAY_TTL = 50
/** "Tạo mã mới" chỉ hiện khi countdown còn ≤ X − 10 giây; tối đa 10 lần / phiên xác thực (600 s), quá thì xác thực lại. */
const PAY_REFRESH_AT = PAY_TTL - 10
const PAY_REFRESH_MAX = 10
/** PRD Mã thanh toán: một phiên xác thực Smart OTP sống Y = 600 s; hết phiên → xác thực lại (Face ID + Smart OTP). */
const PAY_SESSION_S = 600

/* PRD 10 (CPQR) US_03/US_04: merchant quét mã → Hub / Core từ chối → dialog trên màn mã. Mã hết hiệu lực / không hợp lệ:
 * [Thử lại] tạo mã mới; điểm thanh toán không hợp lệ: [Đã hiểu], không tạo mã mới; số dư: [Nạp thêm] / [Thoát];
 * hạn mức, điều kiện ví, lỗi core: "Thanh toán thất bại" + [Đóng]. */
type PayFail = { title: string; description: string; primary: string; secondary?: string; action: "retry" | "close" | "fund" }
const PAY_FAILS: Record<string, PayFail> = {
  expired: { title: "Mã QR đã hết hiệu lực", description: "Mã QR đã hết hạn sử dụng, vui lòng thử lại.", primary: "Thử lại", action: "retry" },
  invalid: { title: "Mã QR không hợp lệ", description: "Mã QR không hợp lệ, vui lòng thử lại.", primary: "Thử lại", action: "retry" },
  merchant: { title: "Điểm thanh toán không hợp lệ", description: "Phương thức này chưa được áp dụng tại điểm thanh toán. Vui lòng thanh toán bằng phương thức khác.", primary: "Đã hiểu", action: "close" },
  insufficient: { title: "Số dư ví không đủ", description: "Vui lòng nạp thêm để tiếp tục", primary: "Nạp thêm", secondary: "Thoát", action: "fund" },
  daily: { title: "Thanh toán thất bại", description: "Bạn đã vượt quá hạn mức giao dịch trong ngày", primary: "Đóng", action: "close" },
  monthly: { title: "Thanh toán thất bại", description: "Bạn đã vượt quá hạn mức giao dịch trong tháng", primary: "Đóng", action: "close" },
  max: { title: "Thanh toán thất bại", description: "Số tiền lớn hơn mức tối đa được phép giao dịch", primary: "Đóng", action: "close" },
  ineligible: { title: "Thanh toán thất bại", description: "Ví chưa đủ điều kiện sử dụng dịch vụ. Vui lòng liên hệ CSKH để được hỗ trợ", primary: "Đóng", action: "close" },
  system: { title: "Thanh toán thất bại", description: "Hệ thống tạm thời không thể thực hiện giao dịch. Vui lòng thử lại sau.", primary: "Đóng", action: "close" },
}

/* PRD 10 CPQR mục kiểm tra điều kiện (L387–449): chưa eKYC / ví khoá / mất mạng → dừng trước khi xác thực, không tạo mã.
 * Câu chữ: mất mạng dùng chung với Quét QR; ví không đủ điều kiện dùng câu PRD 10; eKYC dùng câu Nạp/Rút. */
type PayPrecheck = { title: string; description: string; primary: string; secondary?: string; action: "kyc" | "link" | "leave" }
const PAY_PRECHECK: Record<string, PayPrecheck> = {
  "no-kyc": { title: "Xác thực tài khoản", description: "Bạn cần xác thực tài khoản để dùng mã thanh toán.", primary: "Xác thực ngay", secondary: "Để sau", action: "kyc" },
  locked: { title: "Ví chưa đủ điều kiện", description: "Ví chưa đủ điều kiện sử dụng dịch vụ. Vui lòng liên hệ CSKH để được hỗ trợ", primary: "Đóng", action: "leave" },
  offline: { title: "Không có kết nối", description: "Không thể kết nối tới hệ thống. Vui lòng kiểm tra lại kết nối internet và thử lại.", primary: "Đã hiểu", action: "leave" },
  /* PRD 10 CPQR US_01 corner cases (đối chiếu PRD 2026-11-19): ví chưa có nguồn tiền · dịch vụ QR bảo trì · kiểm tra điều kiện quá 5 s.
     PRD trỏ câu chữ sang "Xử lý lỗi chung"; chưa liên kết dùng cùng câu/nút với Nạp/Rút. */
  "no-linked": { title: "Liên kết ngân hàng", description: "Bạn cần liên kết tài khoản ngân hàng để dùng mã thanh toán.", primary: "Thêm ngân hàng", secondary: "Để sau", action: "link" },
  maintenance: { title: "Dịch vụ đang bảo trì", description: "Mã thanh toán đang được bảo trì. Vui lòng quay lại sau.", primary: "Đã hiểu", action: "leave" },
  timeout: { title: "Không kiểm tra được tài khoản", description: "Hệ thống đang phản hồi chậm. Vui lòng thử lại sau.", primary: "Đã hiểu", action: "leave" },
}

export function PaymentCodeView(p: ScreenProps) {
  const v = p.scenario.variant
  const [fail, setFail] = React.useState<PayFail | null>(v.startsWith("fail-") ? PAY_FAILS[v.slice(5)] ?? null : null)
  /* Live entry (tab Thanh toán trong cụm QR) = xác thực rồi tạo mã; state catalog "Đang tạo mã" giữ nguyên trạng thái tải. */
  const live = p.draft.origin === "qr-tab"
  /* Face ID là overlay hệ thống trên chính màn mã (user 2026-11-18), không có màn xác thực riêng. State catalog đứng yên. */
  const [stage, setStage] = React.useState<"fido" | "done" | "sotp" | "generating" | "ready" | "error">(
    v === "loading" ? (live ? "fido" : "generating") : v === "fido" || v === "reauth" ? "fido" : v === "fido-done" ? "done" : v === "sotp" ? "sotp" : v === "fido-cancel" || v in PAY_PRECHECK ? "generating" : v === "error" ? "error" : "ready")
  const frozen = !live && ["loading", "fido", "fido-done", "sotp", "fido-cancel", "reauth", "refresh", "screenshot", ...Object.keys(PAY_PRECHECK)].includes(v)
  const precheck = PAY_PRECHECK[v] ?? null
  /* PRD 10 CPQR: huỷ popup sinh trắc → "Xác thực thất bại" [Đóng]; mã không được tạo. */
  const [authFailed, setAuthFailed] = React.useState(v === "fido-cancel")
  const [full, setFull] = React.useState<"qr" | "barcode" | null>(v === "qr" ? "qr" : v === "barcode" ? "barcode" : null)
  const [remaining, setRemaining] = React.useState(v === "refresh" ? PAY_REFRESH_AT - 2 : PAY_TTL)
  const [nonce, setNonce] = React.useState(0)
  const [refreshes, setRefreshes] = React.useState(0)
  React.useEffect(() => {
    if (frozen) return
    if (stage === "fido") { const t = setTimeout(() => setStage("done"), 1100); return () => clearTimeout(t) }
    /* Luật xác thực chung + PRD CPQR: Face ID chỉ mở khoá Smart OTP; tạo mã sau khi Smart OTP xác thực. */
    if (stage === "done") { const t = setTimeout(() => setStage("sotp"), 450); return () => clearTimeout(t) }
    if (stage === "generating") { const t = setTimeout(() => { setNonce(n => n + 1); setRemaining(PAY_TTL); setStage("ready") }, 700); return () => clearTimeout(t) }
    if (stage !== "ready") return
    const id = setInterval(() => setRemaining(n => { if (n <= 1) { setNonce(x => x + 1); return PAY_TTL } return n - 1 }), 1000)
    return () => clearInterval(id)
  }, [stage, frozen])
  /* Phiên xác thực 600 s tính từ lúc mã đầu tiên sẵn sàng; hết phiên → xác thực lại như quá 10 lần tạo mã. */
  const sessionStart = React.useRef<number | null>(null)
  React.useEffect(() => {
    if (frozen) return
    if (stage !== "ready") return
    if (sessionStart.current == null) sessionStart.current = Date.now()
    const left = PAY_SESSION_S * 1000 - (Date.now() - sessionStart.current)
    const t = setTimeout(() => { sessionStart.current = null; setRefreshes(0); setStage("fido") }, Math.max(0, left))
    return () => clearTimeout(t)
  }, [stage, frozen])
  const regenerate = () => {
    if (refreshes >= PAY_REFRESH_MAX) { sessionStart.current = null; setRefreshes(0); setStage("fido"); return }
    setRefreshes(n => n + 1); setStage("generating")
  }
  const code = `9704${String(7 * 7919 + nonce * 104729).padStart(12, "0")}`
  const payload = `vsp-design://pay?source=wallet&code=${code}`
  /* PRD CPQR (L524–527, L587–589): chụp/quay màn hình → vùng mã ra đen trong ảnh, không dialog; cảnh báo chỉ là nhãn tĩnh trên
   * màn chi tiết QR / mã vạch. State "screenshot" vẽ chính ảnh chụp đó. */
  const captured = v === "screenshot"
  if (full) return <div className={css.codeFull} data-core-phone data-scenario={p.scenario.id}>
    <Header hostTypography title={full === "qr" ? "Mã QR thanh toán" : "Mã vạch thanh toán"} leading={<NavIcon icon={Cancel01Icon} label="Đóng" onClick={() => setFull(null)} />} />
    <div className={css.codeFullBody}>
      <InformMessage hierarchy="warning" icon={<Icon icon={InformationCircleIcon} size={20} strokeWidth={1.5} />} body="Không nên chụp ảnh màn hình, sao lưu hoặc chia sẻ mã này cho bất kì ai" />
      {full === "qr" ? <div className={css.fullQr}><QRGraphic payload={payload} label="Mã QR thanh toán" /></div> : <div className={css.fullBarcode}><div className={css.fullBarcodeTurn}><Barcode value={code} stretch /></div></div>}
    </div>
    <span className={css.homeBar} aria-hidden="true" />
  </div>
  /* Xác thực lại (hết phiên 600 s / quá 10 lần tạo mã): Face ID nổi trên mã cũ. */
  const loading = stage !== "ready" && v !== "reauth"
  const canRefresh = stage === "error" || (stage === "ready" && remaining <= PAY_REFRESH_AT)
  /* user 2026-11-19 "dùng chung với nguồn thanh toán ở scan QR": cùng hàng nguồn + sheet "Xem tất cả" như màn số tiền Quét QR. */
  const [sources, setSources] = React.useState(false)
  const overlay = sources ? <SourcePicker draft={p.draft} update={p.update} onClose={() => setSources(false)} onTopup={p.fund} /> : authFailed ? null : stage === "fido" || stage === "done" ? <FaceIdHud done={stage === "done"} /* Huy 10/12: HUD Face ID kiểu Dynamic Island dùng chung */ />
    : stage === "sotp" ? <PaymentAuthentication amount="Mã thanh toán" recipient="Tạo mã thanh toán" onBack={() => leaveQr(p)} onComplete={() => setStage("generating")} />
    : null
  /* PRD 10 CPQR US_02 AC06: chụp / quay màn hình → hệ thống che TOÀN BỘ UI màn QR, ảnh/video chỉ còn nền đen. */
  if (captured) return <div className={cn(css.codePage, css.capturedFull)} data-core-phone data-scenario={p.scenario.id} role="img" aria-label="Ảnh chụp màn hình: toàn bộ màn bị che đen" />
  return <div className={css.codePage} data-core-phone data-scenario={p.scenario.id}>
    <div className={css.codeLayer} inert={overlay ? true : undefined}>
      <Header hostTypography title="QR thanh toán" leading={<IconButton icon="back" label="Quay lại" onClick={() => leaveQr(p)} />} />
      <main className={css.codeBody}>
        <section className={css.codeCard} data-tone="noir" aria-label="QR thanh toán">
          <div className={css.codeShader} aria-hidden="true"><ShaderLayer /></div>
          <div className={css.codeMain} aria-busy={loading || undefined}>
            <p className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">Đưa mã này vào máy quét để thanh toán</p>
            {loading ? <>
              <Skeleton className={css.skelBar} />
              <Skeleton width={220} height={220} className={css.skelQr} />
              {stage === "error"
                ? <InformMessage className="w-full" hierarchy="error" icon={<Icon icon={InformationCircleIcon} size={20} strokeWidth={1.5} />} body="Có lỗi xảy ra khi tạo mã QR" />
                : <p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary" role="status">Đang tạo mã thanh toán…</p>}
            </> : <>
              <SurfaceIconButton type="button" className={css.barcode} aria-label="Phóng to mã vạch" onClick={() => setFull("barcode")}><Barcode value={code} stretch /></SurfaceIconButton>
              <SurfaceIconButton type="button" className={css.payQr} aria-label="Phóng to mã QR" onClick={() => setFull("qr")}><QRGraphic payload={payload} label="Mã QR thanh toán" /></SurfaceIconButton>
              <p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)]">Tự động được cập nhật sau <span className={css.countdown}>{remaining} s</span></p>
            </>}
          </div>
          {canRefresh && <div className={css.cardActions}>
            <Button variant="secondary" size="32" motion="none" className={css.onCard} leftIcon={<Icon icon={ReloadIcon} size={16} strokeWidth={1.5} />} onClick={regenerate}>Tạo mã mới</Button>
          </div>}
        </section>
        <div className={css.codeSources}><SourceCards draft={p.draft} update={p.update} onAll={() => setSources(true)} /></div>
      </main>
      {/* Smart OTP phủ toàn màn: ẩn thanh Quét QR / Thanh toán / Nhận tiền để không đè CTA Xác thực. */}
      {stage !== "sotp" && <QrModeTabs active="pay" onChange={switchQrMode(p)} />}
    </div>
    {overlay}
    {precheck && <Dialog open type="icon" iconType={precheck.action === "leave" ? "error" : "info"} title={precheck.title} description={precheck.description} primaryLabel={precheck.primary} secondaryLabel={precheck.secondary} onClose={() => leaveQr(p)} footerProps={{ showSecondary: !!precheck.secondary, primaryProps: { onClick: () => precheck.action === "kyc" ? window.location.assign("/driver-care/ekyc?lv=l1") : precheck.action === "link" ? window.location.assign("/driver-care/link?lv=l2") : leaveQr(p) }, secondaryProps: { onClick: () => leaveQr(p) } }} />}
    {authFailed && <Dialog open type="icon" iconType="error" title="Xác thực thất bại" primaryLabel="Đóng" onClose={() => { setAuthFailed(false); setStage("error") }} footerProps={{ showSecondary: false, primaryProps: { onClick: () => { setAuthFailed(false); setStage("error") } } }} />}
    {fail && <Dialog open type="icon" iconType={fail.action === "fund" ? "warning" : "error"} title={fail.title} description={fail.description} primaryLabel={fail.primary} secondaryLabel={fail.secondary} onClose={() => setFail(null)} footerProps={{ showSecondary: !!fail.secondary, primaryProps: { onClick: () => { const act = fail.action; setFail(null); if (act === "retry") regenerate(); else if (act === "fund") p.fund() } }, secondaryProps: { onClick: () => setFail(null) } }} />}
  </div>
}

/* ── Mã nhận tiền ──────────────────────────────────────────────────── */

/** Wallet wordmark (R4) + VietQR · Napas 247 — the partner row under the receive QR and on the exported image.
 *  Tên + dấu ví theo brand (Huy 10/12: GSM ghi V-Smart, dấu đơn sắc như Identity ví — _brand-name.ts). */
function ReceivePartners() {
  const [brand] = useBrand(), wallet = walletName(brand)
  return <span className="inline-flex items-center gap-[var(--vp-space-inline-md)]" aria-label={`${wallet} · VietQR · Napas 247`} role="img">
    <span className="inline-flex items-center gap-[var(--vp-space-inline-xs)] [font:var(--vp-type-title-xs-weight)_var(--vp-type-title-xs-size)/var(--vp-type-title-xs-line-height)_var(--vp-type-title-xs-family)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] text-foreground"><WalletLogo mono={brand === "gsm"} width={20} height={12} />{wallet}</span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`${ASSET}/receive-partners-banks.svg`} alt="" width={124} height={20} />
  </span>
}

/** Ảnh xuất "Mã nhận tiền" (PNG): tên, SĐT đã che, QR, số tiền + ghi chú, VinPay — vẽ từ dữ liệu, màu lấy từ token. */
async function receiveImage(qr: SVGSVGElement, lines: { name: string; phone: string; amount?: string; note?: string; wallet: string }) {
  const w = 720, h = 1000, c = document.createElement("canvas"); c.width = w; c.height = h
  const g = c.getContext("2d"); if (!g) throw new Error("canvas")
  const styles = getComputedStyle(qr)
  const token = (name: string) => styles.getPropertyValue(`--vp-${name}`).trim()
  // The exported canvas is twice the width of the 360px reference layout.
  const font = (role: string) => `${token(`type-${role}-weight`)} ${parseFloat(token(`type-${role}-size`)) * 2}px ${token(`type-${role}-family`)}`
  g.fillStyle = token("color-background-surface-primary"); g.fillRect(0, 0, w, h)
  g.textAlign = "center"; g.fillStyle = token("color-foreground-primary")
  g.font = font("title-m"); g.fillText(lines.name, w / 2, 110)
  g.fillStyle = token("color-foreground-secondary"); g.font = font("title-s-subtle"); g.fillText(lines.phone, w / 2, 160)
  const img = new Image(); const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(qr)], { type: "image/svg+xml" }))
  await new Promise<void>((ok, fail) => { img.onload = () => ok(); img.onerror = () => fail(new Error("qr")); img.src = url })
  g.drawImage(img, (w - 480) / 2, 210, 480, 480); URL.revokeObjectURL(url)
  if (lines.amount) { g.fillStyle = token("color-foreground-primary"); g.font = font("title-l"); g.fillText(lines.amount, w / 2, 780) }
  if (lines.note) { g.fillStyle = token("color-foreground-secondary"); g.font = font("body-xs"); g.fillText(lines.note, w / 2, 830) }
  g.fillStyle = token("color-foreground-primary"); g.font = font("title-xs"); g.fillText(lines.wallet, w / 2, 930)
  return new Promise<Blob>((ok, fail) => c.toBlob(b => b ? ok(b) : fail(new Error("png")), "image/png"))
}

export function ReceiveCodeView(p: ScreenProps) {
  const [brand] = useBrand(), wallet = walletName(brand)
  const v = p.scenario.variant
  const editing = ["add-empty", "min", "max", "add-ready", "note-focus", "note-filled", "note-limit", "edit-amount"].includes(v)
  const withAmount = ["amount", "saved", "save-error", "save-storage", "export", "share", "edit-amount", "received"].includes(v)
  /* Figma 4002:14267 "Đang tải mã": khung thẻ giữ nguyên, QR là skeleton. */
  const loadingCode = v === "loading"
  /* PRD 9 Nhận tiền: chưa có VA (chưa eKYC hoặc chưa liên kết ngân hàng) → không hiển thị QR. */
  /* PRD 9 "Duy trì trạng thái tài khoản VA": VA inactive khi GTTT hết hạn, mất hết liên kết ngân hàng, ví khoá/đóng → không hiện QR. */
  const NO_VA: Record<string, string> = {
    "no-va": "Xác thực tài khoản và liên kết ngân hàng để nhận tiền bằng mã QR.",
    "va-id-expired": "Giấy tờ tùy thân đã hết hạn. Cập nhật giấy tờ để tiếp tục nhận tiền bằng mã QR.",
    "va-locked": "Ví đang bị khoá nên chưa thể nhận tiền bằng mã QR. Vui lòng liên hệ CSKH để được hỗ trợ.",
  }
  /* user 03/12 (Huy duyệt copy): không tạo được QR/VA và mất hết liên kết ngân hàng = màn trống FeedbackState
     (hình · tiêu đề · mô tả · một hành động), không có thẻ mã. Lỗi: nút phụ Thử lại; chưa có ngân hàng: nút chính Liên kết ngân hàng. */
  const FEEDBACK: Record<string, { kind: "load-error" | "bank-unlinked"; title: string; description: string; hierarchy: "primary" | "secondary" }> = {
    "va-error": { kind: "load-error", title: "Đã có lỗi xảy ra", description: "Chưa thể tạo mã nhận tiền. Vui lòng thử lại.", hierarchy: "secondary" },
    /* review 01/12 QD-rc-va-no-bank (e665ca7e): mô tả nguyên văn PO. */
    "va-no-bank": { kind: "bank-unlinked", title: "Chưa có ngân hàng liên kết", description: "Liên kết ngân hàng để tiếp tục nhận tiền bằng mã QR", hierarchy: "primary" },
  }
  const feedback = FEEDBACK[v]
  const noVa = v in NO_VA
  /* user 30/11 "user ko biết sẽ làm gì tiếp theo": mỗi lý do không hiện QR có một hành động chính ngay dưới thông báo.
     PRD 9 §Duy trì trạng thái tài khoản VA chỉ nêu điều kiện; hành động theo quy ước màn Nạp/Rút (Xác thực ngay → eKYC,
     Thêm ngân hàng → Liên kết F26) và Liên hệ hỗ trợ (màn Liên hệ & hỗ trợ) cho ví khoá. */
  const router = useRouter()
  const NO_VA_ACTION: Record<string, { label: string; run: () => void }> = {
    "no-va": { label: "Xác thực ngay", run: () => router.push("/driver-care/ekyc?lv=l1") },
    "va-id-expired": { label: "Cập nhật giấy tờ", run: () => router.push("/driver-care/ekyc?lv=l1") },
    "va-no-bank": { label: "Liên kết ngân hàng", run: () => p.go("F26", 0, true) },
    /* review 07/12 QD-rc-va-locked (ca8ae16f): về màn Liên hệ & hỗ trợ (có hotline, câu hỏi thường gặp, gửi yêu cầu) thay vì gọi thẳng CSKH. */
    "va-locked": { label: "Liên hệ hỗ trợ", run: () => router.push("/core-wallet/account/support") },
    "va-error": { label: "Thử lại", run: () => p.go("F13", 0, true) },
  }
  const [amount, setAmount] = React.useState(withAmount ? "1000000" : "")
  const [note, setNote] = React.useState(withAmount || v === "note-only" ? "Chuyển tiền ăn trưa" : "")
  const [sheet, setSheet] = React.useState(editing)
  const [draftAmount, setDraftAmount] = React.useState(v === "min" ? "1000" : v === "max" ? "100000000" : ["add-ready", "note-focus", "note-filled", "note-limit", "edit-amount"].includes(v) ? "1000000" : "")
  const [draftNote, setDraftNote] = React.useState(v === "note-filled" || v === "edit-amount" ? "Chuyển tiền ăn trưa" : v === "note-limit" ? "Chuyển tiền ăn trưa thứ 6" : "")
  const [noteFocus, setNoteFocus] = React.useState(v === "note-focus" || v === "note-filled" || v === "note-limit")
  /* State xem trước (rc-saved) giữ toast; toast sinh ra khi bấm thì tự ẩn sau 3 s. */
  /* PRD 9: người trả quét mã và chuyển xong → chủ ví nhận thông báo, tiền vào ví. */
  const [toast, setToast] = React.useState<{ kind: "saved" | "failed" | "received" | "copied"; pinned?: boolean } | null>(v === "saved" ? { kind: "saved", pinned: true } : v === "received" ? { kind: "received", pinned: true } : null)
  /* PRD: thiếu quyền thư viện → dialog [Mở Cài đặt]/[Đóng]; hết dung lượng → dialog [Đồng ý]. */
  const [saveDialog, setSaveDialog] = React.useState<"permission" | "storage" | null>(v === "save-error" ? "permission" : v === "save-storage" ? "storage" : null)
  const [exportOpen, setExportOpen] = React.useState(v === "export")
  const [shareOpen, setShareOpen] = React.useState(v === "share")
  const graphic = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => { if (!toast || toast.pinned) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t) }, [toast])
  const value = Number(draftAmount || 0)
  const amountError = draftAmount && value < RECEIVE_MIN ? `Số tiền tối thiểu là ${money(RECEIVE_MIN)}đ` : value > RECEIVE_MAX ? `Số tiền tối đa là ${money(RECEIVE_MAX)}đ` : undefined
  const payload = `vsp-design://receive?phone=${OWNER.phone}&amount=${amount || "0"}&note=${encodeURIComponent(note)}`
  const openSheet = () => { setDraftAmount(amount); setDraftNote(note); setNoteFocus(false); setSheet(true) }
  /* PRD 9: [Xoá số tiền] quay lại QR tĩnh. */
  const clearAmount = () => { setAmount(""); setNote(""); setSheet(false) }
  /* PRD 7 NAPAS 2.0: QR động có thể chỉ gắn số tiền HOẶC chỉ lời nhắn. */
  const saveAmount = () => { if ((!draftAmount && !draftNote.trim()) || amountError) return; setAmount(draftAmount); setNote(draftNote.trim()); setSheet(false) }
  const exportLines = { wallet, name: OWNER.name, phone: formatPhone(OWNER.phone, true), amount: amount ? `${money(Number(amount))}đ` : undefined, note: note || undefined }
  const image = async () => {
    const svg = graphic.current?.querySelector("svg")
    if (!svg) throw new Error("qr")
    return new File([await receiveImage(svg, exportLines)], `${wallet}-ma-nhan-tien.png`, { type: "image/png" })
  }
  const save = async () => {
    setExportOpen(false); setShareOpen(false)
    try {
      const file = await image(); const url = URL.createObjectURL(file)
      const a = document.createElement("a"); a.href = url; a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000)
      setToast({ kind: "saved" })
    } catch { setSaveDialog("storage") }
  }
  const shareText = `${OWNER.name} • ${formatPhone(OWNER.phone, true)}${amount ? ` • ${money(Number(amount))}đ` : ""}\n${payload}`
  /* PRD 9: [Chia sẻ QR] = share sheet của hệ điều hành (component dùng chung với Mời bạn). */
  const share = () => setShareOpen(true)
  const copyVa = async () => { try { await navigator.clipboard.writeText(OWNER.va) } catch { /* clipboard bị chặn (iframe): vẫn báo đã sao chép như app */ } setToast({ kind: "copied" }) }
  const key = (k: string) => setDraftAmount(prev => (k === "del" ? prev.slice(0, -1) : (prev + k).replace(/^0+/, "")).slice(0, 11))
  const exportCard = <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)] rounded-[var(--vp-radius-card-compact)] bg-background p-[var(--vp-space-card-padding)] text-foreground" aria-label="Ảnh mã nhận tiền">
    <p className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">{OWNER.name}</p>
    <p className="[font:var(--vp-type-title-s-subtle-weight)_var(--vp-type-title-s-subtle-size)/var(--vp-type-title-s-subtle-line-height)_var(--vp-type-title-s-subtle-family)] [letter-spacing:var(--vp-type-title-s-subtle-letter-spacing)] text-foreground-secondary">{formatPhone(OWNER.phone, true)}</p>
    <div className="size-[180px]"><QRGraphic payload={payload} label="Mã QR nhận tiền" /></div>
    {amount && <p className="[font:var(--vp-type-title-l-weight)_var(--vp-type-title-l-size)/var(--vp-type-title-l-line-height)_var(--vp-type-title-l-family)] [letter-spacing:var(--vp-type-title-l-letter-spacing)] text-foreground">{money(Number(amount))}đ</p>}
    {note && <p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary">{note}</p>}
    <ReceivePartners />
  </div>
  /* Huy 09/12 "đổi hết sang màn số tiền mới": Thêm số tiền (trước là bottom sheet trên mã QR, Figma 0NxS 4010:10933) = màn số tiền
     Header bên nhận — tài khoản nhận là của chính mình (tên giữa header, logo ví góc phải), số tiền lớn, ghi chú, chip gợi ý,
     Lưu / Xoá số tiền ngay trên bàn phím. Giữ đủ nội dung + luật cũ (tối thiểu/tối đa, ghi chú 25 ký tự, QR chỉ số tiền hoặc chỉ ghi chú).
     Chạm ghi chú: bàn phím số trượt xuống (--vp-duration-320 · --vp-easing-product-resize), bàn phím chữ hiện; xong / chạm số tiền → bàn phím số mở lại. */
  if (sheet) {
    const canSave = (!!draftAmount || !!draftNote.trim()) && !amountError
    return <Phone title="" close onBack={() => setSheet(false)} scenarioId={p.scenario.id} headerTone="white"
      headerCenter={<div className={amt.recipientHeader} data-recipient-title><span className={amt.headerName}>{OWNER.name}</span><span className={amt.headerDetail}>Thêm số tiền · {formatPhone(OWNER.phone, true)}</span></div>}
      trailing={<Identity size="sm" name="VinPay" />}
      footer={<div className={amt.footer} data-core-footer>
        {!noteFocus && <div className={css.quick}>{["100000", "200000", "500000"].map(q => <Chip key={q} className={css.quickChip} onPress={() => setDraftAmount(q)}>{money(Number(q))}</Chip>)}</div>}
        {amount
          ? <div className={cn(css.receiveActions, "grid grid-cols-2")}><Button variant="secondary" onClick={clearAmount}>Xoá số tiền</Button><Button disabled={!canSave} onClick={saveAmount}>Lưu</Button></div>
          : canSave && <div className={css.receiveActions}><Button className="w-full" onClick={saveAmount}>Lưu</Button></div>}
        <div className={amt.keypad} data-open={!noteFocus || undefined} aria-hidden={noteFocus}>
          <div className={amt.keypadInner}><div data-payment-keypad className={cn(CW.keyboard.wrap, flows.keypad)}><CustomKeyboard onPress={key} onDelete={() => key("del")} /></div></div>
        </div>
        {!noteFocus && <PayHomeBar />}
        {noteFocus && <div className={css.addOsKeyboard}><HistoryKeyboard onKey={k => setDraftNote(n => (k === "delete" ? n.slice(0, -1) : n + k).slice(0, NOTE_MAX))} onSubmit={() => setNoteFocus(false)} onAccessory={() => {}} /></div>}
      </div>}>
      <div className={amt.screen} data-step="enter">
        <div className={cn(amt.amount, css.receiveAmount)} onClick={noteFocus ? () => setNoteFocus(false) : undefined} data-editable={noteFocus || undefined}>
          <AmountHero value={draftAmount ? money(Number(draftAmount)) : ""} unit="đ" readOnly={noteFocus} invalid={!!amountError} aria-label="Số tiền nhận" />
          {amountError && <div className={amt.errorRow}><p className={amt.error} role="alert">{amountError}</p></div>}
        </div>
        <div className={css.receiveNote}>
          <TextField label="Ghi chú (không bắt buộc)" value={draftNote} maxLength={NOTE_MAX} helpText={`Tối đa ${NOTE_MAX} ký tự`} onChange={e => setDraftNote(e.target.value.slice(0, NOTE_MAX))} onFocus={() => setNoteFocus(true)} onBlur={() => setNoteFocus(false)} autoFocus={v === "note-focus" || v === "note-filled" || v === "note-limit"} />
        </div>
      </div>
    </Phone>
  }
  const overlayOpen = sheet || exportOpen || shareOpen || !!saveDialog
  return <div className={css.codePage} data-core-phone data-scenario={p.scenario.id}>
    <div className={css.codeLayer} inert={overlayOpen ? true : undefined}>
      <Header hostTypography title="Mã nhận tiền" leading={<IconButton icon="back" label="Quay lại" onClick={() => leaveQr(p)} />} />
      <main className={css.codeBody}>
        {feedback ? <EmptyState className="pt-[calc(2_*_var(--vp-space-section-break))]" /* user 03/12 "illustration quá to": cỡ hình màn trống chuẩn như các màn ví khác */ emptyKind={feedback.kind} title={feedback.title} description={feedback.description}
            actionLabel={NO_VA_ACTION[v].label} actionHierarchy={feedback.hierarchy} onAction={NO_VA_ACTION[v].run} />
        : <section className={css.codeCard} data-tone="gold" data-receive-card aria-label="Mã nhận tiền">
          <div className={css.codeShader} aria-hidden="true"><ShaderLayer /></div>
          <div className={cn(css.codeMain, css.receiveMain)}>
            <div className={css.owner}>
              <p className="[font:var(--vp-type-title-m-weight)_var(--vp-type-title-m-size)/var(--vp-type-title-m-line-height)_var(--vp-type-title-m-family)] [letter-spacing:var(--vp-type-title-m-letter-spacing)]">{OWNER.name}</p>
              {/* Reviewer QD-rc-plain: nút copy ngay sau số tài khoản (28/11); bỏ dòng SĐT + nút mắt, STK chính là số điện thoại (30/11). */}
              {/* review 01/12 QD-rc-loading (74734136 + reply "phải load VA thành công thì mới tạo được QR"): chưa có VA thì đang tạo → STK cũng là skeleton. */}
              {!noVa && loadingCode && <Skeleton width={160} height={20} />}
              {!noVa && !loadingCode && <p data-receive-va className={cn(css.phone, "[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary")}>STK: {formatVa(OWNER.va)}
                <IconButton size="24" icon={Copy01Icon} iconSize={18} strokeWidth={1.5} label="Sao chép số tài khoản" onClick={copyVa} />
              </p>}
            </div>
            {noVa
              ? <div className="flex w-full flex-col gap-[var(--vp-space-stack-lg)]" data-receive-no-va>
                  <InformMessage className="w-full" hierarchy="secondary" icon={<Icon icon={InformationCircleIcon} size={20} strokeWidth={1.5} />} body={NO_VA[v]} />
                  <Button className="w-full" motion="none" onClick={NO_VA_ACTION[v].run}>{NO_VA_ACTION[v].label}</Button>
                </div>
              : <div className={css.receiveQr}>
              {loadingCode ? <Skeleton width={220} height={220} className={css.skelQr} /> : <div ref={graphic} className={css.payQr}><QRGraphic payload={payload} label="Mã QR nhận tiền" /></div>}
              <ReceivePartners />
            </div>}
            {noVa ? null : amount
              /* review 05/12 QD-rc-plain (383acbf6 · 641f25bd · c156d422): bỏ nút X cạnh số tiền — sửa và xoá cùng nằm trong sheet Thêm số tiền ([Xoá số tiền] PRD 9). */
              ? <TextButton className={cn(css.amountTag, "h-auto")} onClick={openSheet} aria-label={`Sửa số tiền ${money(Number(amount))} đồng${note ? `, ghi chú ${note}` : ""}`}>
                  <span className="[font:var(--vp-type-title-l-weight)_var(--vp-type-title-l-size)/var(--vp-type-title-l-line-height)_var(--vp-type-title-l-family)] [letter-spacing:var(--vp-type-title-l-letter-spacing)]">{money(Number(amount))}đ<Icon icon={PencilEdit02Icon} size={20} strokeWidth={1.5} /></span>
                  {note && <span className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)]">{note}</span>}
                </TextButton>
              : note
              ? <TextButton className={cn(css.amountTag, "h-auto")} onClick={openSheet} aria-label={`Thêm số tiền, ghi chú ${note}`}>
                  {amount ? <span className="[font:var(--vp-type-title-l-weight)_var(--vp-type-title-l-size)/var(--vp-type-title-l-line-height)_var(--vp-type-title-l-family)] [letter-spacing:var(--vp-type-title-l-letter-spacing)]">{money(Number(amount))}đ<Icon icon={PencilEdit02Icon} size={20} strokeWidth={1.5} /></span>
                    : <span className="[font:var(--vp-type-title-s-weight)_var(--vp-type-title-s-size)/var(--vp-type-title-s-line-height)_var(--vp-type-title-s-family)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">Thêm số tiền<Icon icon={PencilEdit02Icon} size={20} strokeWidth={1.5} /></span>}
                  {note && <span className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)]">{note}</span>}
                </TextButton>
              /* user 03/12 (QD-rc-loading 53df05c6): mã chưa tải xong thì không hiện nút, chỉ skeleton đúng chỗ nút. */
              : loadingCode ? <Skeleton width={176} height={48} className={css.skelPill} />
              : <Button variant="secondary" motion="none" className={css.addAmount} leftIcon={<Icon icon={Add01Icon} size={22} strokeWidth={1.5} />} onClick={openSheet}>Thêm số tiền</Button>}
          </div>
          {!noVa && <div className={css.cardActions}>
            {loadingCode ? <><Skeleton width={72} height={32} className={cn(css.skelPill, css.skelOnCard)} /><Skeleton width={104} height={32} className={cn(css.skelPill, css.skelOnCard)} /></> : <>
            <Button variant="secondary" size="32" motion="none" className={css.onCard} leftIcon={<Icon icon={Download04Icon} size={16} strokeWidth={1.5} />} onClick={save}>Lưu</Button>
            <Button variant="secondary" size="32" motion="none" className={css.onCard} leftIcon={<Icon icon={Share01Icon} size={16} strokeWidth={1.5} />} onClick={share}>Chia sẻ</Button></>}
          </div>}
        </section>}
      </main>
      {toast && <div className={css.toast}><ToastBar type={toast.kind === "failed" ? "error" : "success"} title={toast.kind === "copied" ? "Đã sao chép số tài khoản" : toast.kind === "received" ? `Đã nhận ${money(Number(amount))}đ từ NGUYỄN VĂN A` : toast.kind === "saved" ? "Đã lưu ảnh vào thư viện" : "Không thể lưu ảnh"} onClose={() => setToast(null)} /></div>}
      <QrModeTabs active="receive" onChange={switchQrMode(p)} />
    </div>
    {saveDialog === "permission" && <Dialog open type="icon" iconType="info" title={`Ví ${wallet} muốn truy cập thư viện ảnh`} primaryLabel="Mở Cài đặt" secondaryLabel="Đóng" onClose={() => setSaveDialog(null)} footerProps={{ showSecondary: true, primaryProps: { onClick: () => { setSaveDialog(null); save() } }, secondaryProps: { onClick: () => setSaveDialog(null) } }} />}
    {saveDialog === "storage" && <Dialog open type="icon" iconType="error" title="Không thể lưu ảnh" description="Thiết bị không đủ dung lượng. Vui lòng xóa bớt dữ liệu và thử lại." primaryLabel="Đồng ý" onClose={() => setSaveDialog(null)} footerProps={{ showSecondary: false, primaryProps: { onClick: () => setSaveDialog(null) } }} />}
    {exportOpen && <Sheet title="Ảnh mã nhận tiền" onClose={() => setExportOpen(false)}>
      <div className="rounded-[var(--vp-radius-card-medium)] bg-secondary p-[var(--vp-space-card-padding-compact)]">{exportCard}</div>
      <p className="[font:var(--vp-type-body-xs-weight)_var(--vp-type-body-xs-size)/var(--vp-type-body-xs-line-height)_var(--vp-type-body-xs-family)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] text-foreground-secondary text-center">Số điện thoại được che trên ảnh lưu và ảnh chia sẻ.</p>
      <Button onClick={save} leftIcon={<Icon icon={Download04Icon} size={18} strokeWidth={1.5} />}>Lưu ảnh</Button>
    </Sheet>}
    {shareOpen && <SystemShareSheet title={`Mã nhận tiền ${wallet}`} text={shareText} file={image} copied="Đã sao chép thông tin nhận tiền" onClose={() => setShareOpen(false)} toast={p.toast}
      extra={[{ label: "Lưu hình ảnh", icon: Download04Icon, onPress: save }]}
      preview={<div className="flex items-center gap-[var(--vp-space-inline-lg)]"><div className="size-[64px] shrink-0 rounded-[var(--vp-radius-surface-inset)] bg-background p-[var(--vp-space-inline-xs)]"><QRGraphic payload={payload} label="Mã QR nhận tiền" /></div><div className="min-w-0"><p className="[font:var(--vp-type-title-s-weight)_var(--vp-type-title-s-size)/var(--vp-type-title-s-line-height)_var(--vp-type-title-s-family)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">{OWNER.name}</p><p className="[font:var(--vp-type-body-s-weight)_var(--vp-type-body-s-size)/var(--vp-type-body-s-line-height)_var(--vp-type-body-s-family)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">{formatPhone(OWNER.phone, true)}{amount ? ` • ${money(Number(amount))}đ` : ""}</p></div></div>} />}
  </div>
}
