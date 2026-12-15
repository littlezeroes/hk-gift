"use client"

/*
 * Thanh toán VinPay qua cổng V-Smart Pay (PRD "Wallet - Thanh toán với V-Smart trên cổng thanh toán V-Smart Pay" v0.4 ·
 * FigJam [INT] Wallet x Gateway b3Z3f5IXih1F8qeMbFUQh4). Một view "gateway", màn chọn theo variant:
 *   link-*    Liên kết ví trên Merchant: trang web VinPay mở từ cổng (đăng nhập SĐT → mật khẩu → xác nhận liên kết → OTP → kết quả)
 *             + kiểm tra điều kiện (eKYC, liên kết ngân hàng, thiết bị, phiên) — FigJam 820:36518 · 114:15138.
 *   pw-*      Thiết lập / Quên mật khẩu (tài khoản tạo từ kênh đối tác chưa có mật khẩu) — FigJam 217:26186.
 *   pay-*     Thanh toán bằng tài khoản đã liên kết (Payment Token): token hết hạn → xác thực lại, đang xử lý, lỗi — FigJam 1:43073.
 *   manage-*  Quản lý & huỷ liên kết trên app VinPay — FigJam 16:23397.
 * Màn của merchant / cổng (app VP-OTA, hoá đơn Smart City, POS, trang đơn hàng) là UI bên ngoài: không dựng (user 30/11).
 * Tên ví trên UI là VinPay; "V-Smart" chỉ còn ở tên pháp nhân trong điều khoản (cùng quy ước màn Liên kết ngân hàng).
 * Mọi mảnh lấy từ DLS + phần dùng chung của ví (Phone · Footer · Notice · Sheet · AuthTitle · CodeField · PinInput · FaceIdHud); trang web trong webview dùng khung WebPage.
 */

import * as React from "react"
import { ArrowDataTransferHorizontalIcon, LinkSquare02Icon, MoreVerticalIcon, SquareLock02Icon, Unlink02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useReadOnlyPreview } from "@vsp/design-system/components/composite/preview-context/preview-context"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Terms } from "@vsp/design-system/components/composite/terms/terms"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message"
import { WalletEmptyState as EmptyState, WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { illustrationVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual"
import { bankLinkStyles } from "@vsp/design-system/components/composite/linked-account-card/linked-account-card"
import { WalletLogo } from "../_wallet-logo"
import { Phone, Footer, DetailsRows, Notice, Sheet } from "./_ui"
import { AuthTitle, CodeField, FaceIdHud, OtpResend } from "./_auth-layout"
import type { ScreenProps } from "./_types"

/* ── Dữ liệu mẫu ──────────────────────────────────────────────────────────────────────────────────────────────── */
type Merchant = { id: string; name: string; logo: string; linkedAt: string; about: string; status: "active" | "revoked" }
const MERCHANTS: Merchant[] = [
  { id: "vinhomes", name: "Vinhomes Resident", logo: "/vinclub/dls/brand-vinhomes.png", linkedAt: "30/11/2026 09:12:45", status: "active",
    about: "Vinhomes Resident dùng ví VinPay để thanh toán phí dịch vụ, phí gửi xe và hoá đơn của căn hộ. Sau khi liên kết, bạn xác nhận thanh toán ngay trên Vinhomes Resident mà không cần nhập lại thông tin ví." },
  { id: "xanhsm", name: "Xanh SM", logo: "/vinclub/dls/brand-xanh-sm.png", linkedAt: "12/11/2026 18:40:02", status: "active",
    about: "Xanh SM dùng ví VinPay để thanh toán chuyến đi và dịch vụ giao hàng. Sau khi liên kết, bạn xác nhận thanh toán ngay trên Xanh SM mà không cần nhập lại thông tin ví." },
]
const MERCHANT = MERCHANTS[0]
const ME = { name: "NGUYỄN VĂN AN", phone: "0939399222", masked: "093****222" }
/** PRD 4.1: sai mật khẩu / OTP quá số lần thì khoá; số lần còn lại là số liệu mẫu. */
const PASSWORD_TRIES = 5, OTP_TRIES = 5
const WRONG = "000000"
const HISTORY = [
  { action: "Liên kết", at: "30/11/2026 09:12:45", channel: "Website Vinhomes Resident" },
  { action: "Hủy liên kết", at: "28/11/2026 21:03:10", channel: "Ứng dụng VinPay" },
  { action: "Liên kết", at: "02/11/2026 07:55:31", channel: "Website Vinhomes Resident" },
]

const to = (p: ScreenProps, variant: string) => p.show("gateway", variant)
/** Hình trạng thái: bộ minh hoạ DLS (glass-champagne-v3). */
const ART = {
  ekyc: illustrationVisualUrl("safe"),
  bank: "/visual-system/glass-champagne-v3/empty/bank-unlinked.webp",
  device: illustrationVisualUrl("otp-setup"),
  session: illustrationVisualUrl("pending"),
  limit: illustrationVisualUrl("clock"),
  password: illustrationVisualUrl("otp-setup"),
  linked: illustrationVisualUrl("bank-link-success-status"),
  failed: illustrationVisualUrl("bank-link-failed"),
  processing: illustrationVisualUrl("pending"),
} as const

/* ── Điểm vào chính ──────────────────────────────────────────────────────────────────────────────────────────── */
export function GatewayScreen(p: ScreenProps) {
  const v = p.scenario.variant
  if (v === "link-login" || v === "link-login-unregistered") return <LoginPage p={p} />
  if (v === "link-password" || v === "link-password-error" || v === "link-password-locked" || v === "pay-reauth") return <PasswordPage p={p} />
  if (v === "link-consent" || v === "link-consent-checked" || v === "link-exit") return <ConsentPage p={p} />
  if (v === "link-terms") return <WebPage p={p} page="Điều khoản liên kết" logo={false} onClose={() => to(p, "link-consent")} footer={<Footer label="Đã hiểu" onAction={() => to(p, "link-consent")} />}><TermsSkeleton /></WebPage>
  if (v.endsWith("-otp") || v.endsWith("-otp-error")) return <OtpPage p={p} />
  if (v === "pw-create" || v === "pw-create-mismatch" || v === "pw-create-weak") return <CreatePasswordPage p={p} />
  if (v.startsWith("pay-")) return <ProcessingPage p={p} />
  if (v === "manage-list" || v === "manage-empty" || v === "manage-error") return <LinkedServices p={p} />
  if (v === "manage-terms") return <TermsPage p={p} title="Điều khoản liên kết" onClose={() => to(p, "manage-detail")} back />
  if (v.startsWith("manage-") || v.startsWith("unlink-done")) return <ServiceDetail p={p} />
  if (v.startsWith("unlink")) return <UnlinkPage p={p} />
  return <StatusPage p={p} />
}

/* ── Mảnh dùng chung ─────────────────────────────────────────────────────────────────────────────────────────── */
function MerchantLogo({ merchant = MERCHANT, size = 64 }: { merchant?: Merchant; size?: 44 | 64 }) {
  const circle = size === 64 ? "size-[64px] bg-surface-white border border-border" : "size-[44px] bg-surface-white border border-border"
  return <Avatar className={circle}><AvatarFallback className={circle}>
    <ImageFrame src={merchant.logo} alt="" ratio={null} className={size === 64 ? "!w-[60px] !h-[60px] !bg-transparent [&_img]:object-contain" : "!w-[40px] !h-[40px] !bg-transparent [&_img]:object-contain"} />
  </AvatarFallback></Avatar>
}
/** Merchant ⇄ VinPay (PRD 3.2.1: logo Merchant và logo ví, thể hiện thao tác liên kết hai bên). */
function LinkPair({ merchant = MERCHANT, broken = false }: { merchant?: Merchant; broken?: boolean }) {
  const circle = "size-[64px] bg-secondary"
  return <div className="flex items-center justify-center gap-[var(--vp-space-stack-md)]" aria-label={`${merchant.name} ${broken ? "hủy liên kết" : "liên kết"} VinPay`}>
    <MerchantLogo merchant={merchant} />
    <HugeiconsIcon icon={broken ? Unlink02Icon : ArrowDataTransferHorizontalIcon} size={20} className="text-foreground-tertiary" aria-hidden />
    <Avatar className={circle}><AvatarFallback className={circle}><WalletLogo width={34} height={20} /></AvatarFallback></Avatar>
  </div>
}
function Panel({ title, rows }: { title?: string; rows: { label: string; value: React.ReactNode }[] }) {
  return <div className="flex flex-col gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-md)]">
    {title && <p className="vp-type-title-xs text-foreground-secondary">{title}</p>}
    <DetailsRows rows={rows} />
  </div>
}
/** Trang web VinPay mở trong webview của merchant (FigJam 820:36518 · 264:37860): thanh trình duyệt (X · ổ khoá · tên trang + địa chỉ · ⋮)
 *  dựng bằng DLS Header (centerControl), logo ví đầu trang. Logo ẩn ở màn trạng thái (FigJam 114:15138). */
const WEB_HOST = "v-smartpay.vn"
function WebPage({ p, page, onClose, overlay, footer, logo = true, children }: { p: ScreenProps; page: string; onClose: () => void; overlay?: React.ReactNode; footer?: React.ReactNode; logo?: boolean; children: React.ReactNode }) {
  return <Phone title="" headerTone="white" close scenarioId={p.scenario.id} onBack={onClose} overlay={overlay} footer={footer}
    trailing={<IconButton icon={MoreVerticalIcon} label="Tuỳ chọn trang" onClick={() => p.toast("Mở bằng trình duyệt · Sao chép liên kết")} />}
    headerCenter={<span className="flex min-w-0 flex-col items-center" data-gateway-webbar>
      <span className="vp-type-title-xs truncate">{page}</span>
      <span className="inline-flex items-center gap-[var(--vp-space-inline-xs)] vp-type-caption-s text-foreground-secondary"><HugeiconsIcon icon={SquareLock02Icon} size={12} aria-hidden />{WEB_HOST}</span>
    </span>}>
    <div className="flex min-h-full flex-col" data-gateway-web>
      {logo && <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]" data-gateway-weblogo>
        <ImageFrame src="/core-wallet/history/vinpay-logo.svg" alt="VinPay" ratio={null} className="!w-[96px] !h-[24px] !bg-transparent [&_img]:object-contain [&_img]:object-left" />
      </div>}
      {children}
    </div>
  </Phone>
}
/** Tiêu đề trang web: DLS Header large title (cùng mảnh AuthTitle của màn xác thực). */
function WebTitle({ title, description, children }: { title: string; description?: React.ReactNode; children?: React.ReactNode }) {
  return <div className="pt-[var(--vp-space-section-gap)]"><AuthTitle title={title} description={description}>{children}</AuthTitle></div>
}
function Status({ p, art, title, description, primary, secondary, overlay, close }: { p: ScreenProps; art: string; title: string; description: string; primary: { label: string; onClick: () => void }; secondary?: { label: string; onClick: () => void }; overlay?: React.ReactNode; close?: () => void }) {
  return <WebPage p={p} page="VinPay" logo={false} onClose={close ?? (() => backToMerchant(p))} overlay={overlay}
    footer={<Footer secondary={<div className="flex w-full flex-col gap-[var(--vp-space-stack-md)]">
      <Button className="w-full" onClick={primary.onClick}>{primary.label}</Button>
      {secondary && <Button variant="secondary" className="w-full" onClick={secondary.onClick}>{secondary.label}</Button>}
    </div>} />}>
    <div className="flex flex-1 flex-col justify-center px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]" data-gateway-status>
      <FeedbackState variant="status" className="px-0 pt-0 pb-0" imageSrc={art} title={title} description={description} />
    </div>
  </WebPage>
}
/** Trang web VinPay mở trong webview của merchant: bấm X giữa chừng → hỏi thoát (FigJam "Chưa hoàn tất liên kết"). */
function ExitNotice({ onLeave, onStay }: { onLeave: () => void; onStay: () => void }) {
  return <Notice iconType="warning" title="Chưa hoàn tất liên kết" description="Bạn sẽ phải thực hiện lại từ đầu nếu thoát ở bước này." action="Quay lại" onAction={onStay} secondary="Thoát" onSecondary={onLeave} onClose={onStay} />
}
const backToMerchant = (p: ScreenProps) => p.toast(`Quay về ${MERCHANT.name}`)
function useCountdown(start: number) {
  const readOnly = useReadOnlyPreview()
  const [left, setLeft] = React.useState(start)
  React.useEffect(() => { if (readOnly) return; const id = setInterval(() => setLeft(n => Math.max(0, n - 1)), 1000); return () => clearInterval(id) }, [readOnly])
  return [left, setLeft] as const
}

/* Đầu trang đăng nhập (tham khảo Mobbin: Plaid trong Betterment, World App, Cash App — user 30/11 "nhìn chán quá"):
 * cặp logo Merchant ⇄ VinPay cho biết đang liên kết với ai · tiêu đề + một câu dẫn căn giữa. */
function LoginHero({ title, description, children }: { title: string; description: React.ReactNode; children?: React.ReactNode }) {
  return <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] text-center" data-gateway-login-hero>
    <LinkPair />
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)]">
      <p className="vp-type-title-l">{title}</p>
      <p className="vp-type-body-s text-foreground-secondary">{description}</p>
    </div>
    {children}
  </div>
}
const policy = (p: ScreenProps) => <a href="#" role="button" onClick={e => { e.preventDefault(); p.toast("Mở Điều khoản sử dụng VinPay") }}>Điều khoản sử dụng</a>

/* ── 1 · Đăng nhập bằng số điện thoại (VSP_03 · FigJam 264:37860): ô SĐT, nút Đăng nhập ngay dưới ô ─────────────── */
function LoginPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [phone, setPhone] = React.useState(v === "link-login-unregistered" ? "0911222333" : "")
  const [touched, setTouched] = React.useState(false)
  const [overlay, setOverlay] = React.useState<"unregistered" | "exit" | null>(v === "link-login-unregistered" ? "unregistered" : null)
  const valid = /^0\d{9}$/.test(phone)
  const next = () => {
    if (!valid) { setTouched(true); return }
    /* PRD 3.2.1: SĐT chưa đăng ký → thông báo + gợi ý chọn phương thức khác. Mẫu: 0911222333. */
    if (phone === "0911222333") { setOverlay("unregistered"); return }
    to(p, "link-password")
  }
  const node = overlay === "unregistered"
    ? <Notice iconType="info" title="Số điện thoại chưa đăng ký VinPay" description={`Số điện thoại này chưa có ví VinPay. Vui lòng chọn phương thức thanh toán khác trên ${MERCHANT.name}.`} action="Chọn phương thức khác" onAction={() => { setOverlay(null); backToMerchant(p) }} secondary="Nhập số khác" onSecondary={() => { setOverlay(null); setPhone("") }} onClose={() => setOverlay(null)} />
    : overlay === "exit" ? <ExitNotice onStay={() => setOverlay(null)} onLeave={() => { setOverlay(null); backToMerchant(p) }} /> : undefined
  return <WebPage p={p} page="Đăng nhập VinPay" logo={false} onClose={() => setOverlay("exit")} overlay={node}
    footer={<Footer systemKeypad onKey={key => { setTouched(false); setPhone(prev => key === "del" ? prev.slice(0, -1) : (prev + key).slice(0, 10)) }} />}>
    <LoginHero title="Đăng nhập VinPay" description={`Dùng số điện thoại đã đăng ký ví để liên kết và thanh toán trên ${MERCHANT.name}.`} />
    <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]" data-gateway-login>
      <TextField label="Số điện thoại" placeholder="Nhập số điện thoại" inputMode="none" value={phone} maxLength={10} autoFocus
        onChange={e => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setTouched(false) }} onBlur={() => setTouched(true)}
        error={touched && phone && !valid ? "Số điện thoại không hợp lệ" : undefined} />
      <Button className="w-full" disabled={phone.length < 10} onClick={next}>Đăng nhập</Button>
      <div className="flex justify-center"><TextButton size="20" variant="secondary" onClick={() => backToMerchant(p)}>Chọn phương thức thanh toán khác</TextButton></div>
      <Terms>Bằng việc tiếp tục, bạn đồng ý với {policy(p)} của VinPay.</Terms>
    </div>
  </WebPage>
}

/* ── 2 · Nhập mật khẩu (VSP_03 · FigJam 264:41857 · 820:36540/36555): 6 ô hộp, Hiện mật khẩu, lỗi đếm lần thử;
 *  xác thực lại khi Payment Token hết hạn (pay-reauth). Đầu trang giống đăng nhập, kèm tài khoản đang đăng nhập. ─── */
const passwordError = (left: number) => left > 2 ? `Mật khẩu không chính xác, bạn còn ${left} lần thử.` : `Mật khẩu không chính xác. Tài khoản sẽ tạm khoá sau ${left} lần nữa.`
function PasswordPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const reauth = v === "pay-reauth"
  const [code, setCode] = React.useState("")
  const [show, setShow] = React.useState(false)
  const [left, setLeft] = React.useState(v === "link-password-error" ? 3 : PASSWORD_TRIES)
  const [locked, setLocked] = React.useState(v === "link-password-locked")
  const [exit, setExit] = React.useState(false)
  const submit = (value: string) => {
    if (value.length !== 6) return
    if (value === WRONG) {
      const rest = left - 1
      setCode(""); setLeft(rest)
      if (rest <= 0) setLocked(true)
      return
    }
    to(p, reauth ? "pay-otp" : "link-consent")
  }
  const change = (next: string) => { setCode(next); submit(next) }
  const error = left < PASSWORD_TRIES && !locked
  const overlay = locked
    ? <Notice iconType="warning" title="Mật khẩu bị vô hiệu hoá" description="Bạn đã nhập sai mật khẩu quá số lần cho phép. Để bảo mật, mật khẩu đã bị vô hiệu hoá. Vui lòng tạo mật khẩu mới để tiếp tục." action="Tạo mật khẩu mới" onAction={() => { setLocked(false); to(p, "pw-otp") }} onClose={() => setLocked(false)} />
    : exit ? <ExitNotice onStay={() => setExit(false)} onLeave={() => { setExit(false); backToMerchant(p) }} /> : undefined
  return <WebPage p={p} page="Đăng nhập VinPay" logo={false} onClose={() => setExit(true)} overlay={overlay}
    footer={<Footer systemKeypad onKey={key => { if (key === "del") setCode(c => c.slice(0, -1)); else if (code.length < 6) change(code + key) }} />}>
    <LoginHero title="Nhập mật khẩu" description={<>Mật khẩu đăng nhập VinPay của số <strong>{ME.masked}</strong></>}>
      {reauth && <InformMessage className="w-full text-left" hierarchy="secondary" body={`Phiên liên kết với ${MERCHANT.name} đã hết hạn. Vui lòng đăng nhập lại để tiếp tục thanh toán.`} />}
    </LoginHero>
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]" data-gateway-password>
      <PinInput variant="box" length={6} value={code} onChange={change} secure={!show} error={error} errorMessage={error ? passwordError(left) : undefined} autoFocus />
      <Button variant="secondary" size="32" onClick={() => setShow(s => !s)}>{show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}</Button>
      <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-sm)]">
        <TextButton size="20" onClick={() => to(p, "pw-otp")}>Quên mật khẩu?</TextButton>
        {!reauth && <TextButton size="20" variant="secondary" onClick={() => to(p, "link-login")}>Đăng nhập với tài khoản khác</TextButton>}
      </div>
    </div>
  </WebPage>
}

/* ── 3 · Xác nhận liên kết (VSP_05): logo hai bên · thông tin ví · consent · CTA bật khi tick ───────────────────── */
function ConsentPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [checked, setChecked] = React.useState(v !== "link-consent")
  const [exit, setExit] = React.useState(v === "link-exit")
  const terms = <a href="#" role="button" onClick={e => { e.preventDefault(); to(p, "link-terms") }}>Điều khoản liên kết</a>
  return <WebPage p={p} page="Liên kết VinPay" onClose={() => setExit(true)}
    overlay={exit ? <ExitNotice onStay={() => setExit(false)} onLeave={() => { setExit(false); backToMerchant(p) }} /> : undefined}
    footer={<Footer label="Xác nhận liên kết" disabled={!checked} onAction={() => to(p, "link-otp")} />}>
    <div className="flex flex-1 flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-lg)]" data-gateway-consent>
      <LinkPair />
      <p className="vp-type-title-m text-center">Bạn đang thêm VinPay làm phương thức thanh toán trên {MERCHANT.name}</p>
      <Panel title="Tài khoản VinPay liên kết" rows={[{ label: "Số điện thoại", value: ME.masked }, { label: "Họ và tên", value: ME.name }]} />
      <InformMessage hierarchy="secondary" body={`${MERCHANT.name} chỉ được tạo giao dịch thanh toán khi bạn xác nhận. Bạn có thể hủy liên kết bất cứ lúc nào trong ứng dụng VinPay.`} />
      <div className="mt-auto pt-[var(--vp-space-stack-lg)]">
        <Terms withCheckbox checked={checked} onChange={setChecked}>Tôi đã đọc, hiểu và đồng ý với {terms} giữa V-Smart Pay và V-Smart.</Terms>
      </div>
    </div>
  </WebPage>
}

function TermsSkeleton() {
  return <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]" role="status" aria-label="Đang tải điều khoản liên kết">
    <Skeleton width="72%" height={24} />
    {Array.from({ length: 11 }, (_, i) => <Skeleton key={i} width={i % 4 === 3 ? "56%" : "100%"} height={16} />)}
  </div>
}
function TermsPage({ p, title, onClose, back = false }: { p: ScreenProps; title: string; onClose: () => void; back?: boolean }) {
  return <Phone title={title} headerTone="white" close={!back} scenarioId={p.scenario.id} onBack={onClose} footer={<Footer label="Đã hiểu" onAction={onClose} />}><TermsSkeleton /></Phone>
}

/* ── 4 · OTP 6 số gửi về SĐT (liên kết · tạo mật khẩu · xác thực lại khi thanh toán) ─────────────────────────── */
function OtpPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const scope = v.split("-")[0] as "link" | "pw" | "pay"
  const [code, setCode] = React.useState("")
  const [left, setLeft] = React.useState(v.endsWith("-error") ? OTP_TRIES - 1 : OTP_TRIES)
  const [remaining, setRemaining] = useCountdown(60)
  const [exit, setExit] = React.useState(false)
  const done = () => to(p, scope === "link" ? "link-success" : scope === "pw" ? "pw-create" : "pay-processing")
  const change = (next: string) => {
    setCode(next)
    if (next.length !== 6) return
    if (next !== WRONG) { done(); return }
    const rest = left - 1
    setCode(""); setLeft(rest)
    /* FigJam 264:41621: sai OTP quá số lần → màn khoá, quay lại sau. */
    if (rest <= 0) to(p, `${scope === "pay" ? "link" : scope}-otp-limit`)
  }
  const error = left < OTP_TRIES
  return <WebPage p={p} page={scope === "pw" ? "Tạo mật khẩu" : scope === "pay" ? "Đăng nhập VinPay" : "Liên kết VinPay"} onClose={() => setExit(true)}
    overlay={exit ? <ExitNotice onStay={() => setExit(false)} onLeave={() => { setExit(false); backToMerchant(p) }} /> : undefined}
    footer={<Footer systemKeypad onKey={key => { if (key === "del") setCode(c => c.slice(0, -1)); else if (code.length < 6) change(code + key) }} />}>
    <WebTitle title="Nhập mã xác thực OTP" description={<>Vui lòng nhập mã OTP được gửi đến <strong>{ME.masked}</strong></>} />
    <CodeField length={6} value={code} onChange={change} error={error} errorMessage={error ? `Mã OTP không đúng. Bạn còn ${left} lần thử.` : undefined}
      meta={<OtpResend remaining={remaining} onResend={() => { setRemaining(60); setCode(""); p.toast("Đã gửi lại mã xác thực") }} />} />
  </WebPage>
}

/* ── 5 · Tạo mật khẩu mới (FigJam 217:26186 "Set up new password") ────────────────────────────────────────────── */
const WEAK = (value: string) => /^(\d)\1{5}$/.test(value) || "0123456789".includes(value) || "9876543210".includes(value)
function CreatePasswordPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [first, setFirst] = React.useState(v === "pw-create" ? "" : v === "pw-create-weak" ? "123456" : "246810")
  const [second, setSecond] = React.useState(v === "pw-create-mismatch" ? "246811" : "")
  const [submitted, setSubmitted] = React.useState(v !== "pw-create")
  const active = first.length < 6 || (submitted && WEAK(first)) ? "first" : "second"
  const weak = first.length === 6 && WEAK(first)
  const mismatch = submitted && second.length === 6 && second !== first
  const type = (key: string) => {
    setSubmitted(false)
    const edit = (value: string) => key === "del" ? value.slice(0, -1) : (value + key).slice(0, 6)
    if (active === "first") setFirst(edit); else setSecond(edit)
  }
  const confirm = () => { setSubmitted(true); if (!weak && second === first) to(p, "pw-success") }
  /* FigJam 217:26186: "Tạo mật khẩu" · Nhập mật khẩu / Nhập lại mật khẩu (6 ô hộp) · khối Lưu ý · Xác nhận. */
  return <WebPage p={p} page="Tạo mật khẩu" onClose={p.back}
    footer={<Footer label="Xác nhận" disabled={first.length < 6 || second.length < 6 || weak} onAction={confirm} systemKeypad onKey={type} />}>
    <WebTitle title="Tạo mật khẩu" />
    <div className="flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]" data-gateway-create-password>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-s">Nhập mật khẩu</p>
        <PinInput variant="box" length={6} secure value={first} onChange={value => { setFirst(value); setSubmitted(false) }} error={weak} errorMessage={weak ? "Mật khẩu dễ đoán. Vui lòng chọn dãy số khác." : undefined} disabled={active !== "first"} autoFocus={active === "first"} /></div>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-s">Nhập lại mật khẩu</p>
        <PinInput variant="box" length={6} secure value={second} onChange={value => { setSecond(value); setSubmitted(false) }} error={mismatch} errorMessage={mismatch ? "Mật khẩu nhập lại không khớp" : undefined} disabled={active !== "second"} autoFocus={active === "second"} /></div>
      <InformMessage hierarchy="secondary" body={<>Lưu ý: không dùng ngày sinh, dãy số liên tiếp (123456, 987654), dãy số lặp lại (111111) hoặc mã PIN đã dùng ở nơi khác.</>} />
    </div>
  </WebPage>
}

/* ── 6 · Màn trạng thái: kiểm tra điều kiện · kết quả liên kết · khoá OTP · tạo mật khẩu xong ────────────────────── */
function StatusPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const login = () => to(p, "link-login")
  const leave = () => backToMerchant(p)
  switch (v) {
    /* FigJam 114:15138 "Tài khoản không hợp lệ" (Customer Level < 3): chưa eKYC / chưa liên kết ngân hàng. */
    case "link-ekyc": return <Status p={p} art={ART.ekyc} title="Vui lòng xác thực tài khoản" description="Tài khoản VinPay của bạn chưa hoàn tất xác thực danh tính (eKYC). Vui lòng xác thực trên ứng dụng VinPay rồi quay lại liên kết." primary={{ label: "Đã hiểu", onClick: leave }} />
    case "link-no-bank": return <Status p={p} art={ART.bank} title="Vui lòng liên kết ngân hàng" description="Tài khoản VinPay của bạn chưa liên kết ngân hàng. Vui lòng liên kết trên ứng dụng VinPay rồi quay lại liên kết." primary={{ label: "Đã hiểu", onClick: leave }} />
    /* VSP_02: thiết bị / trình duyệt / web-engine không hợp lệ (jailbreak, root, phiên bản không hỗ trợ). */
    case "link-device": return <Status p={p} art={ART.device} title="Không thể dùng trên thiết bị này" description="Thiết bị hoặc trình duyệt hiện tại không đáp ứng điều kiện bảo mật của VinPay. Vui lòng dùng thiết bị khác để tiếp tục." primary={{ label: "Đã hiểu", onClick: leave }} />
    case "link-session-expired": return <Status p={p} art={ART.session} title="Phiên xác thực đã hết hạn" description="Phiên xác thực của ví đã hết hạn. Vui lòng xác thực lại để tiếp tục thanh toán." primary={{ label: "Bắt đầu lại", onClick: login }} close={leave} />
    case "link-otp-limit": case "pw-otp-limit": return <Status p={p} art={ART.limit} title="Bạn đã nhập sai OTP quá số lần cho phép" description="Vui lòng thử lại sau 30 phút, từ 15:30 ngày 30/11/2026." primary={{ label: v === "pw-otp-limit" ? "Quay về đăng nhập" : "Đóng", onClick: v === "pw-otp-limit" ? login : leave }} />
    /* PRD 3.2.1: liên kết thành công → CTA quay về màn Phương thức thanh toán của Merchant. */
    case "link-success": return <Status p={p} art={ART.linked} title="Liên kết thành công" description={`Từ giờ, bạn có thể dùng VinPay để thanh toán trên ${MERCHANT.name}.`} primary={{ label: `Quay về ${MERCHANT.name}`, onClick: leave }} />
    case "link-failed": return <Status p={p} art={ART.failed} title="Liên kết không thành công" description="Vui lòng kiểm tra thông tin tài khoản và thử lại sau." primary={{ label: `Quay về ${MERCHANT.name}`, onClick: leave }} secondary={{ label: "Thử lại", onClick: login }} />
    case "pw-success": return <Status p={p} art={ART.password} title="Thiết lập mật khẩu thành công" description="Bạn có thể dùng mật khẩu này để đăng nhập VinPay trên trang thanh toán của đối tác." primary={{ label: "Đăng nhập", onClick: login }} />
    default: return <Status p={p} art={ART.failed} title="Đã có lỗi xảy ra" description="Vui lòng thử lại sau." primary={{ label: "Đóng", onClick: leave }} />
  }
}

/* ── 7 · Thanh toán bằng Payment Token: đang xử lý + lỗi trả về (FigJam 338:41882 Transaction Error) ─────────── */
const PAY_ERRORS: Record<string, { title: string; description: string; action?: string }> = {
  "pay-err-merchant": { title: "Đã có lỗi xảy ra", description: `${MERCHANT.name} hiện chưa thể nhận thanh toán bằng VinPay. Vui lòng thử lại sau.` },
  "pay-err-timeout": { title: "Đã có lỗi xảy ra", description: "Hệ thống cần thêm thời gian để xử lý. Giao dịch có thể chưa hoàn tất, vui lòng kiểm tra lịch sử giao dịch trước khi thử lại.", action: "Thoát" },
  "pay-err-network": { title: "Đã có lỗi xảy ra", description: "Vui lòng kiểm tra kết nối mạng và thử lại.", action: "Thử lại" },
  "pay-err-account": { title: "Tài khoản không hoạt động", description: "Tài khoản VinPay của bạn đang ở trạng thái không thể giao dịch. Vui lòng liên hệ CSKH VinPay 1900 232 389 hoặc info@v-smartpay.vn." },
  "pay-err-level": { title: "Tài khoản chưa kích hoạt", description: "Vui lòng xác thực tài khoản hoặc liên kết ngân hàng trên ứng dụng VinPay để tiếp tục giao dịch." },
  "pay-err-balance": { title: "Không đủ số dư", description: "Số dư hiện tại không đủ để thực hiện giao dịch này. Vui lòng nạp thêm tiền vào ví để tiếp tục." },
  "pay-err-merchant-limit": { title: "Vượt hạn mức giao dịch", description: `Mỗi giao dịch chỉ được thanh toán tối đa 5.000.000đ tại ${MERCHANT.name}.` },
  "pay-err-txn-limit": { title: "Vượt hạn mức giao dịch", description: "Mỗi giao dịch chỉ được thanh toán tối đa 10.000.000đ." },
  "pay-err-month-limit": { title: "Vượt hạn mức giao dịch", description: "Bạn đã dùng hết hạn mức 100.000.000đ trong tháng này. Hạn mức sẽ được làm mới vào tháng sau." },
}
function ProcessingPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [error, setError] = React.useState(PAY_ERRORS[v] ? v : null)
  const e = error ? PAY_ERRORS[error] : null
  /* Lỗi trả về cho merchant: đóng dialog = quay về trang thanh toán của merchant (UI bên ngoài). */
  const close = () => { setError(null); backToMerchant(p) }
  const overlay = e ? <Notice iconType="warning" title={e.title} description={e.description} action={e.action ?? "Đã hiểu"} onAction={e.action === "Thử lại" ? () => setError(null) : close} onClose={close} /> : undefined
  return <WebPage p={p} page="Thanh toán VinPay" logo={false} onClose={close} overlay={overlay} footer={<Footer />}>
    <div className="flex flex-1 flex-col justify-center px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]" data-gateway-processing>
      <FeedbackState variant="status" className="px-0 pt-0 pb-0" imageSrc={ART.processing} title="Đang xử lý thanh toán" description="Vui lòng không tắt ứng dụng hoặc đóng trang này." />
    </div>
  </WebPage>
}

/* ── 8 · Dịch vụ liên kết trên app VinPay (VSP_14/15/16) ──────────────────────────────────────────────────────── */
function LinkedServices({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [error, setError] = React.useState(v === "manage-error")
  return <Phone title="Dịch vụ liên kết" headerTone="white" scenarioId={p.scenario.id} onBack={p.back} footer={<Footer />}>
    {error ? <EmptyState emptyKind="load-error" className="pt-[calc(2_*_var(--vp-space-section-break))]" title="Chưa tải được nội dung" description="Vui lòng kiểm tra kết nối và thử lại." actionLabel="Thử lại" actionProps={{ onClick: () => setError(false) }} />
      : v === "manage-empty" ? <EmptyState emptyKind="link-invalid" className="pt-[calc(2_*_var(--vp-space-section-break))]" title="Chưa có dịch vụ liên kết" description="Khi bạn liên kết VinPay để thanh toán trên ứng dụng hoặc website đối tác, dịch vụ sẽ hiện ở đây." />
      : <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
        <p className="vp-type-body-s text-foreground-secondary">Các đối tác được thanh toán bằng ví VinPay của bạn.</p>
        <div className={bankLinkStyles.list}>
          {MERCHANTS.map(m => <ItemListItem key={m.id} prefixType="avatar" prefix={<MerchantLogo merchant={m} size={44} />} label={m.name} sublabel={`Liên kết từ ${m.linkedAt.slice(0, 10)}`} showChevron onPress={() => to(p, "manage-detail")} />)}
        </div>
      </div>}
  </Phone>
}

type DetailOverlay = "history" | "auth-pin" | "auth-face" | "failed" | null
function ServiceDetail({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const revoked = v.startsWith("unlink-done")
  const [tab, setTab] = React.useState(v === "manage-history" || v === "manage-history-item" ? "history" : "about")
  const [overlay, setOverlay] = React.useState<DetailOverlay>(v === "manage-history-item" ? "history" : null)
  const [toast, setToast] = React.useState(v === "unlink-done")
  React.useEffect(() => { if (!toast || !p.scenario.id.startsWith("live")) return; const id = setTimeout(() => setToast(false), 5000); return () => clearTimeout(id) }, [toast, p.scenario.id])
  const item = HISTORY[0]
  const node = overlay === "history" ? <Sheet title="Chi tiết liên kết" onClose={() => setOverlay(null)}>
      <DetailsRows rows={[{ label: "Hoạt động", value: item.action }, { label: "Thời gian", value: item.at }, { label: "Kênh thực hiện", value: item.channel }]} />
      <Button variant="secondary" onClick={() => { setOverlay(null); to(p, "manage-terms") }}>Xem điều khoản liên kết</Button>
    </Sheet> : undefined
  const history = revoked ? [{ action: "Hủy liên kết", at: "30/11/2026 10:05:12", channel: "Ứng dụng VinPay" }, ...HISTORY] : HISTORY
  return <Phone title="" headerTone="white" scenarioId={p.scenario.id} onBack={() => to(p, "manage-list")} overlay={node}
    footer={revoked ? <Footer /> : <Footer secondary={<Button variant="secondary" intent="danger" className="w-full" leftIcon={<HugeiconsIcon icon={Unlink02Icon} size={20} aria-hidden />} onClick={() => to(p, "unlink-confirm")}>Hủy liên kết</Button>} />}>
    <div className="flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)]" data-gateway-detail>
      <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
        <MerchantLogo />
        <div className="flex min-w-0 flex-col items-start gap-[var(--vp-space-stack-xs)]">
          <p className="vp-type-title-l">{MERCHANT.name}</p>
          <Badge variant={revoked ? "default" : "success"} dot>{revoked ? "Đã hủy liên kết" : "Đang liên kết"}</Badge>
        </div>
      </div>
      <div className={bankLinkStyles.panel}>
        <DetailsRows rows={[{ label: "Tài khoản liên kết", value: `Ví VinPay · ${ME.masked}` }, { label: revoked ? "Thời gian hủy liên kết" : "Thời gian liên kết", value: revoked ? "30/11/2026 10:05:12" : MERCHANT.linkedAt }]} />
      </div>
      <ItemListItem prefixType="icon" prefix={<HugeiconsIcon icon={LinkSquare02Icon} size={24} aria-hidden />} label="Điều khoản liên kết" showChevron onPress={() => to(p, "manage-terms")} />
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
        <Tab variant="primary" size="40" tabs={[{ label: "Giới thiệu", value: "about" }, { label: "Lịch sử liên kết", value: "history" }]} activeTab={tab} onTabChange={setTab} />
        {tab === "about" ? <p className="vp-type-body-m">{MERCHANT.about}</p>
          : <div className={bankLinkStyles.list}>{history.map((h, i) => <ItemListItem key={h.at} label={h.action} sublabel={h.at} showChevron onPress={() => i === 0 ? setOverlay("history") : setOverlay("history")} />)}</div>}
      </div>
    </div>
    {toast && <div className={bankLinkStyles.toast} role="status" data-gateway-unlink-toast>
      <ToastBar type="default" title={`Đã hủy liên kết với ${MERCHANT.name}`} onClose={() => setToast(false)} />
    </div>}
  </Phone>
}

/* ── 9 · Hủy liên kết (VSP_16): xác nhận + tick → xác thực (mật khẩu ví / sinh trắc) → kết quả ─────────────────── */
function UnlinkPage({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [checked, setChecked] = React.useState(v !== "unlink-confirm")
  const [step, setStep] = React.useState<"pin" | "face" | "failed" | null>(v === "unlink-pin" ? "pin" : v === "unlink-face" ? "face" : v === "unlink-failed" ? "failed" : null)
  const [pin, setPin] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const live = p.scenario.id.startsWith("live")
  /* FigJam: phương thức xác thực theo cài đặt của user — Mật khẩu hoặc Sinh trắc học. Mẫu đi tay: sinh trắc. */
  const auth = () => { setStep("face"); timer.current = setTimeout(() => { setStep(null); to(p, "unlink-done") }, 1200) }
  React.useEffect(() => { if (v === "unlink-face" && live) auth() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const typePin = (key: string) => {
    if (key === "del") { setPin(c => c.slice(0, -1)); return }
    const next = (pin + key).slice(0, 6); setPin(next)
    if (next.length === 6) timer.current = setTimeout(() => { setStep(null); setPin(""); to(p, next === WRONG ? "unlink-failed" : "unlink-done") }, 300)
  }
  const overlay = step === "face" ? <FaceIdHud />
    : step === "pin" ? <Sheet title="Nhập mật khẩu" onClose={() => setStep(null)}>
      <p className="vp-type-body-s text-foreground-secondary text-center">Nhập mật khẩu ví VinPay để xác nhận hủy liên kết</p>
      <CodeField length={6} secure value={pin} onChange={setPin} />
      <div className="mx-[calc(-1_*_var(--vp-space-screen-inset))]"><KeypadIOS onPress={typePin} onDel={() => typePin("del")} /></div>
    </Sheet>
    : step === "failed" ? <Notice iconType="error" title="Hủy liên kết không thành công" description="Hiện chưa thể hủy liên kết. Vui lòng thử lại sau." action="Thử lại" onAction={() => { setStep(null); auth() }} secondary="Đóng" onSecondary={() => setStep(null)} onClose={() => setStep(null)} />
    : undefined
  return <Phone title="Hủy liên kết" headerTone="white" scenarioId={p.scenario.id} onBack={() => to(p, "manage-detail")} overlay={overlay}
    footer={<Footer secondary={<Button intent="danger" className="w-full" disabled={!checked} onClick={auth}>Hủy liên kết</Button>} />}>
    <div className="flex min-h-full flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-lg)]" data-gateway-unlink>
      <LinkPair broken />
      <p className="vp-type-title-m text-center">Hủy liên kết với {MERCHANT.name}?</p>
      <ul className="flex list-disc flex-col gap-[var(--vp-space-stack-sm)] pl-[var(--vp-space-inline-xl)] vp-type-body-s text-foreground-secondary">
        <li>Sau khi hủy, bạn không thể thanh toán bằng VinPay trên {MERCHANT.name}.</li>
        <li>Hãy chắc chắn bạn không còn giao dịch nào đang xử lý với {MERCHANT.name}.</li>
        <li>Thao tác này không thể hoàn tác. Bạn cần liên kết lại từ đầu nếu muốn dùng tiếp.</li>
      </ul>
      <div className="mt-auto pt-[var(--vp-space-stack-lg)]">
        <Terms withCheckbox checked={checked} onChange={setChecked}>Tôi đã đọc, hiểu và muốn hủy liên kết VinPay với {MERCHANT.name}.</Terms>
      </div>
    </div>
  </Phone>
}
