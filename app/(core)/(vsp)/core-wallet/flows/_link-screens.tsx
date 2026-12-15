"use client"

/*
 * Liên kết / Huỷ liên kết ngân hàng (F26 · phiếu docs/payment/flows/link/brief.json · D029 bám PRD · D030 dựng mới bằng mảnh dùng chung).
 * Một view "link", màn chọn theo variant. Mọi mảnh lấy từ DS + phần dùng chung của ví: Phone · Footer · Sheet · Notice (Dialog DLS)
 * · BankPicker (chế độ liên kết) · AuthStepLayout / CodeField / AppSwitch / FaceIdHud · NapasFormScreen · màn trạng thái ([VSP] Status Screen, FeedbackState status).
 * Driver Care nằm ngoài phạm vi (D030): không dùng, không tham chiếu.
 */

import * as React from "react"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { useReadOnlyPreview } from "@vsp/design-system/components/composite/preview-context/preview-context"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { LinkedAccountCard, BankLinkScope, bankLinkStyles } from "@vsp/design-system/components/composite/linked-account-card/linked-account-card"
import { AutomaticBankLinkCard, BankOtpSteps, BankLinkMismatchContent, LinkedBankAccountSummary } from "@vsp/design-system/components/composite/bank-link-content/bank-link-content"
import { LinkedBankPicker } from "@vsp/design-system/components/composite/linked-bank-picker/linked-bank-picker"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Terms } from "@vsp/design-system/components/composite/terms/terms"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { WalletEmptyState as EmptyState, WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Phone, Footer, ContentSection, Button, TextButton, DetailsRows, Notice, Sheet, Identity, PasteAction } from "./_ui"
import { AuthStepLayout, AppSwitch, CodeField, FaceIdHud, OtpResend } from "./_auth-layout"
import { NapasFormScreen } from "./_auth-screens"
import { ACCOUNT_MIN, ACCOUNT_MAX } from "./_recipient-screens"
import { HistoryKeyboard } from "./_history-keyboard"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import type { ScreenProps } from "./_types"

/* ── Dữ liệu cấu hình theo ngân hàng (PRD 8 + PRD 10; NH chỉ có ở Figma giữ, ghi nguồn Figma — D029) ─────────────── */
const LINK_BANKS = ["Techcombank", "Vietcombank", "BIDV", "VietinBank", "MB Bank", "ACB", "LPBank", "OCB", "SHB", "Sacombank", "VPBank"]
type Method = "deeplink" | "sms" | "bank-otp" | "onetap"
/** Techcombank: deeplink app NH, không cần STK (PRD 10 UC_1.1.4.1). Sacombank: lấy OTP trong app NH (Figma). VPBank: Liên kết 1 chạm (Figma). Còn lại: SMS OTP (PRD 8). */
const methodOf = (bank: string): Method => bank === "Techcombank" ? "deeplink" : bank === "Sacombank" ? "bank-otp" : bank === "VPBank" ? "onetap" : "sms"
const needsAccount = (bank: string) => bank !== "Techcombank"
const NAPAS = "Napas"
const ME = { name: "NGUYỄN VĂN AN", id: "001099012345", phone: "0939399222" }
/** Nguồn đã liên kết của ví mẫu (Quản lý tài khoản, Figma 40020777:156006). */
const LINKED = [
  { bank: "Techcombank", kind: "Tài khoản", last: "798" },
  { bank: "VietinBank", kind: "Tài khoản", last: "122" },
  { bank: "BIDV", kind: "Thẻ nội địa", last: "798" },
]

/** Ngân hàng của màn: đi tay = NH người dùng vừa chọn (draft.bank); state catalog = NH của nhánh đó. */
function bankOf(p: ScreenProps) {
  const v = p.scenario.variant
  if (p.scenario.id.startsWith("live") && p.draft.bank && p.draft.bank !== "VinPay") return p.draft.bank
  // Generic Figma template: a real bank's method comes from its integration config.
  /* Deeplink cần STK: tên NH lấy từ dữ liệu NH đang chọn (review LK-form-deeplink-account) — catalog dùng NH mẫu của danh sách. */
  if (v.includes("deeplink-account")) return LINK_BANKS.includes(p.draft.bank ?? "") && p.draft.bank !== "Techcombank" ? p.draft.bank! : "Vietcombank"
  if (v.includes("deeplink-no-account") || v.startsWith("form-bank-otp") || v.startsWith("auth-bank-otp")) return "Ngân hàng"
  if (v.startsWith("form-onetap")) return "VPBank"
  if (v.startsWith("form-stb")) return "Sacombank"
  if (v.startsWith("form-tcb") || v.startsWith("auth-deeplink") || v === "unlink-tcb" || v.startsWith("manage") || v.startsWith("unlink")) return "Techcombank"
  if (v === "form-lpbank") return "LPBank"
  if (v.startsWith("auth-stb") || v === "auth-otp-limit") return "Sacombank"
  if (v.startsWith("onetap")) return "VPBank"
  if (v.startsWith("auth-napas") || v === "result-token-existed" || v === "result-name-mismatch") return NAPAS
  return "Vietcombank"
}
/** Bước kế tiếp trong flow (đi tay): giữ NH đang làm trong draft. */
const to = (p: ScreenProps, variant: string, bank?: string) => { if (bank) p.update({ bank }); p.show("link", variant) }

/* ── Điểm vào chính ──────────────────────────────────────────────────────────────────────────────────────────── */
export function LinkScreen(p: ScreenProps) {
  return <BankLinkScope><LinkScreenContent {...p} /></BankLinkScope>
}
function LinkScreenContent(p: ScreenProps) {
  const v = p.scenario.variant
  if (v.startsWith("banks") || v === "onetap-consent") return <LinkBanks p={p} />
  if (v.startsWith("form")) return <LinkForm p={p} />
  if (v === "auth-napas" || v === "auth-napas-exit") return <NapasFormScreen p={p} exit={v === "auth-napas-exit"} link={{ rows: [{ label: "Đơn vị chấp nhận thẻ", value: "VinPay" }, { label: "Giao dịch xác minh thẻ", value: "10.000đ" }, { label: "Thời hạn phiên", value: "30 phút" }], onDone: () => to(p, "result-success", NAPAS), onExit: () => to(p, "banks-default") }} />
  if (v.startsWith("auth-deeplink")) return <LinkDeeplink p={p} />
  if (v.startsWith("auth") || v === "onetap-otp" || v === "onetap-change-otp") return <LinkOtp p={p} />
  if (v.startsWith("result") || v === "onetap-result" || v.startsWith("onetap-change")) return <LinkResult p={p} />
  if (v === "unlink-tcb") return <UnlinkDeeplink p={p} />
  if (v === "manage-detail" || v === "manage-wallet" || (v.startsWith("unlink") && !["unlink-success", "unlink-failed"].includes(v))) return <LinkDetail p={p} />
  return <LinkedAccounts p={p} />
}

/* ── 1 · Chọn ngân hàng (BankPicker chế độ liên kết) ─────────────────────────────────────────────────────────── */
function LinkBanks({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const [query, setQuery] = React.useState(v === "banks-results" ? "viet" : v === "banks-empty" ? "xyz" : v === "banks-loading" ? "v" : "")
  const [dirty, setDirty] = React.useState(false)
  const [keyboard, setKeyboard] = React.useState(["banks-focus", "banks-results", "banks-empty", "banks-loading"].includes(v))
  const [error, setError] = React.useState(v === "banks-error")
  /* PRD 8: yêu cầu liên kết trước đang chờ (PENDING) → không cho liên kết tiếp ngân hàng đó. */
  const [pending, setPending] = React.useState<string | null>(v === "banks-pending" ? "Vietcombank" : null)
  const [onetap, setOnetap] = React.useState(v === "onetap-consent")
  const change = (q: string) => { setQuery(q); setDirty(true) }
  /* PRD 10: liên kết TCB thành công → ẩn TCB khỏi danh sách; Napas vẫn hiện (liên kết nhiều thẻ). */
  const hidden = v === "banks-hide-linked" || p.draft.linkedBank ? [p.draft.linkedBank ?? "Techcombank"] : []
  const pick = (bank: string) => {
    if (v === "banks-pending" && bank === "Vietcombank") { setPending(bank); return }
    const method = methodOf(bank)
    p.update({ bank })
    if (method === "onetap") { to(p, "form-onetap", bank); return }
    to(p, bank === "Techcombank" ? "form-tcb" : bank === "LPBank" ? "form-lpbank" : "form-empty", bank)
  }
  /* Huy 10/12 "bỏ": bỏ dòng "Chưa có tài khoản ngân hàng? · Mở tài khoản ngân hàng trực tuyến" cuối danh sách ngân hàng */
  const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "")
  const popular = ["Vietcombank", "BIDV", "VietinBank", "Techcombank", "MB Bank", NAPAS]
  const ordered = [...popular, ...LINK_BANKS.filter(bank => !popular.includes(bank))]
  const options = ordered.filter(bank => !hidden.includes(bank) && normalize(bank === NAPAS ? "Thẻ nội địa Napas" : bank).includes(normalize(query))).map(bank => ({
    id: bank,
    label: bank === NAPAS ? "Thẻ nội địa" : bank === "VietinBank" ? "Vietinbank" : bank,
    popular: popular.includes(bank),
    disabled: v === "banks-maintenance" && ["VPBank", "Sacombank"].includes(bank),
    logo: bank === NAPAS
      ? <ImageFrame src="/qr-scan/napas.png" alt="" ratio={null} className="!w-[36px] !h-[14px] !bg-transparent [&_img]:object-contain" />
      : bank === "OCB" ? <ImageFrame src="/vsp-dls/bank-logos/ocb-badge.png" alt="" ratio={null} className="!w-[44px] !h-[44px] !bg-transparent [&_img]:object-contain" />
      : bank === "SHB" ? <ImageFrame src="/vsp-dls/bank-logos/shb.png" alt="" ratio={null} className="!w-[26px] !h-[26px] !bg-transparent [&_img]:object-contain" />
      : <BankLogo variant="recipient" name={bank} size={["ACB", "VPBank", "Sacombank"].includes(bank) ? 44 : 26} />,
  }))
  const overlay = pending ? <Notice title="Yêu cầu liên kết đang được xử lý" description={`Yêu cầu liên kết ${pending} trước đó đang chờ ngân hàng phản hồi. Vui lòng đợi kết quả trước khi liên kết lại.`} onClose={() => setPending(null)} />
    : onetap ? <OnetapConsentSheet bank="VPBank" onClose={() => setOnetap(false)} onDone={() => { setOnetap(false); to(p, "onetap-otp", "VPBank") }} />
    : undefined
  return <Phone title="Thêm mới tài khoản/thẻ" headerTone="white" scenarioId={p.scenario.id} onBack={p.back} overlay={overlay} footer={keyboard
    ? <div className="relative h-[var(--vp-layout-text-keyboard)] shrink-0"><HistoryKeyboard onKey={key => change(key === "delete" ? query.slice(0, -1) : query + key)} onSubmit={() => setKeyboard(false)} onAccessory={() => p.toast("Bạn có thể nhập trực tiếp bằng bàn phím thiết bị")} /></div>
    : <Footer />}>
    {error ? <EmptyState emptyKind="load-error" className="pt-[calc(2_*_var(--vp-space-section-break))]" title="Chưa tải được danh sách ngân hàng" description="Vui lòng kiểm tra kết nối và thử lại." actionLabel="Thử lại" actionProps={{ onClick: () => setError(false) }} />
      : <LinkedBankPicker
          search={/* dls-allow: docked-search-not-glass — LinkedBankPicker keeps search above the list; the keyboard alone occupies the footer. */
            <SearchBar value={query} onChange={change} placeholder="Tìm kiếm ngân hàng" aria-label="Tìm ngân hàng" autoFocus={keyboard} onFocus={() => setKeyboard(true)} />}
          options={options} searching={!!query}
          feedback={v === "banks-loading" && !dirty ? <div className="flex flex-col gap-[var(--vp-space-stack-lg)]" aria-label="Đang tải ngân hàng">{[0, 1].map(i => <Skeleton key={i} height={44} />)}</div>
            : !options.length ? <EmptyState emptyKind="search" title="Không tìm thấy ngân hàng" description="Vui lòng thử tìm kiếm với từ khoá khác" /> : undefined}
          onPick={bank => bank === NAPAS ? to(p, "auth-napas", NAPAS) : pick(bank)} />}

  </Phone>
}

/* ── Consent theo cấu hình từng ngân hàng (Figma Custom consent banks 40020751:143757) ──────────────────────────── */
type Consent = { id: string; text: React.ReactNode }
function TermsLink({ children, onOpen }: { children: React.ReactNode; onOpen: () => void }) {
  /* Link chạy trong dòng chữ của DLS Terms (slot `a`): TextButton inline-flex nowrap làm vỡ dòng consent → lệch nhịp dòng (review LK-form-deeplink-no-account). */
  return <a href="#" role="button" onClick={e => { e.preventDefault(); onOpen() }}>{children}</a>
}
function consentsOf(bank: string, openTerms: () => void): Consent[] {
  if (bank === "Techcombank") return [{ id: "share", text: "Tôi đồng ý cho V-Smart chuyển cho và nhận từ Techcombank dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm, để liên kết ví với tài khoản thanh toán." }]
  if (bank === "LPBank") return [
    { id: "share", text: "Tôi đồng ý V-Smart chuyển cho và nhận từ LPBank dữ liệu của tôi, bao gồm cả dữ liệu cá nhân nhạy cảm, để liên kết, nạp, rút tiền giữa ví với tài khoản thanh toán." },
    { id: "terms", text: <>Tôi đồng ý với <TermsLink onOpen={openTerms}>Điều khoản và điều kiện của LPBank</TermsLink>, bao gồm hình thức xác thực áp dụng cho giao dịch Nạp tiền vào Ví theo quy định của LPBank.</> },
  ]
  return [
    { id: "share", text: `Tôi đồng ý cho V-Smart chuyển cho và nhận từ ${bank} dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm, để liên kết ví với tài khoản thanh toán ("TKTT").` },
    { id: "terms", text: <>Tôi đồng ý với <TermsLink onOpen={openTerms}>Điều khoản và điều kiện liên kết ngân hàng</TermsLink>; và đồng ý để {bank} chuyển cho và nhận từ V-Smart dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm, để liên kết ví với TKTT.</> },
  ]
}
/** PRD 8: mở lại app từ background giữ trạng thái tick lần cuối (theo ngân hàng, trong phiên). */
function useConsent(bank: string, initial: boolean) {
  const key = `link-consent:${bank}`
  const [checked, setChecked] = React.useState<Record<string, boolean>>((): Record<string, boolean> => initial ? { share: true, terms: true } : {})
  React.useEffect(() => { try { const saved = sessionStorage.getItem(key); if (saved && !initial) setChecked(JSON.parse(saved)) } catch { /* bộ nhớ phiên không dùng được: giữ trong state */ } }, [key, initial])
  const set = (id: string, on: boolean) => setChecked(prev => { const next = { ...prev, [id]: on }; try { sessionStorage.setItem(key, JSON.stringify(next)) } catch { /* như trên */ } return next })
  return [checked, set] as const
}
function ConsentBlock({ consents, checked, onChange, onPolicy }: { consents: Consent[]; checked: Record<string, boolean>; onChange: (id: string, on: boolean) => void; onPolicy: () => void }) {
  return <div className="flex flex-col gap-[var(--vp-space-stack-md)]" data-link-consent>
    <Terms>Vui lòng truy cập <TermsLink onOpen={onPolicy}>Chính sách Bảo vệ Dữ liệu Cá nhân của V-Smart</TermsLink></Terms>
    {consents.map(c => <Terms key={c.id} withCheckbox checked={!!checked[c.id]} onChange={on => onChange(c.id, on)}>{c.text}</Terms>)}
  </div>
}

/* ── 2 · Màn liên kết (LinkForm): logo ví ↔ NH · STK tuỳ NH · thông tin định danh · consent · sheet chưa khớp · dialog thoát ── */
function LinkForm({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const bank = bankOf(p)
  const automatic = v.startsWith("form-onetap")
  const filled = ["form-consent", "form-valid", "form-mismatch", "form-exit", "form-deeplink-account-valid", "auth-deeplink-account", "form-bank-otp-valid", "form-stb-sms", "form-stb-bank-otp"].includes(v)
  const [account, setAccount] = React.useState(v === "form-invalid" ? "1903" : v === "form-typing" ? "19033" : filled ? "190033282393" : "")
  const [typing, setTyping] = React.useState(v === "form-typing" || v === "form-empty" || v === "form-deeplink-account" || v === "form-bank-otp")
  const [touched, setTouched] = React.useState(v === "form-invalid")
  const [checked, setChecked] = useConsent(bank, ["form-valid", "form-tcb-checked", "form-mismatch", "form-exit", "form-deeplink-account-valid", "auth-deeplink-account", "form-bank-otp-valid", "form-stb-sms", "form-stb-bank-otp", "form-onetap-checked", "form-deeplink-no-account-checked", "auth-deeplink-no-account"].includes(v))
  const [overlay, setOverlay] = React.useState<"mismatch" | "exit" | "deeplink" | null>(v === "form-mismatch" ? "mismatch" : v === "form-exit" ? "exit" : ["auth-deeplink", "auth-deeplink-account", "auth-deeplink-no-account"].includes(v) ? "deeplink" : null)
  const [terms, setTerms] = React.useState(v === "form-terms")
  const openTerms = () => setTerms(true)
  const consents = consentsOf(bank, openTerms)
  const stk = !automatic && !v.includes("deeplink-no-account") && needsAccount(bank)
  const invalid = stk && touched && account.length > 0 && account.length < ACCOUNT_MIN
  const ready = (!stk || account.length >= ACCOUNT_MIN) && consents.every(c => checked[c.id])
  const edit = (next: string) => { setAccount(next.replace(/\D/g, "").slice(0, ACCOUNT_MAX)); setTouched(false) }
  const next = () => {
    if (!ready) return
    /* PRD 10 TCB: CCCD bắt buộc trùng → không trùng thì sheet 2 cách (Figma 40020704:67569). Mẫu: STK kết thúc 0000. */
    if (stk && account.endsWith("0000")) { setOverlay("mismatch"); return }
    const method = methodOf(bank)
    if (automatic) { to(p, "onetap-otp", bank); return }
    if (v.startsWith("form-bank-otp")) { to(p, "auth-bank-otp", bank); return }
    if (v === "form-stb-sms") { to(p, "auth-stb-sms", bank); return }
    if (method === "deeplink" || v.includes("deeplink-account") || v.includes("deeplink-no-account")) setOverlay("deeplink")
    else to(p, method === "bank-otp" ? "auth-stb-bank-otp" : "auth-sms", bank)
  }
  if (terms) return <LinkTerms p={p} bank={bank} onClose={() => setTerms(false)} />
  const node = overlay === "mismatch" ? <BottomSheet open onClose={() => setOverlay(null)}>
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-sm)]">
        <BankLinkMismatchContent bank={bank} bankLogo={<BankLogo variant="recipient" name={bank} size={26} />} otherBankLogo={<BankLogo variant="recipient" name="" size={26} />}
          action={<Button variant="primary" size="32" onClick={() => { setOverlay(null); to(p, "banks-default") }}>Liên kết ngân hàng khác</Button>} />
        <div className="pt-[var(--vp-space-stack-md)]"><Button variant="secondary" className="w-full" onClick={() => setOverlay(null)}>Đóng</Button></div>
      </div>
    </BottomSheet>
    : overlay === "exit" ? <Notice iconType="none" title="Bạn có muốn thoát?" description="Thông tin liên kết chưa được lưu." action="Thoát" onAction={() => { setOverlay(null); p.back() }} secondary="Hủy" onSecondary={() => setOverlay(null)} onClose={() => setOverlay(null)} />
    : overlay === "deeplink" ? <BankAppSheet bank={bank} title={`Chuyển sang ứng dụng ${bank} để xác thực liên kết`} onClose={() => setOverlay(null)} onOpen={() => { setOverlay(null); to(p, "auth-deeplink-wait", bank) }} />
    : undefined
  return <Phone title={`Liên kết ${bank}`} headerTone="white" scenarioId={p.scenario.id} onBack={() => setOverlay("exit")} overlay={node}
    footer={<div className="relative grid shrink-0" data-link-keyboard-dock>
      {/* Huy 10/12 "cái này ko ổn bỏ cái floating button", "nút Xong dùng của iOS có cái xám xám border": bỏ nút nổi "Đồng ý để tiếp tục";
         bàn phím mở → thanh phụ kiểu iOS ngay trên bàn phím (cùng nền bàn phím bg-secondary, viền trên border-primary), "Xong" bên phải — bấm đóng bàn phím,
         kiểm STK, hiện lại phần đồng ý. Huy 10/12 "nút tiếp tục phải nằm ở dưới, bắt buộc tích hai consent mới đi tiếp": lúc gõ chỉ có bàn phím + Xong,
         không có nút nào nổi trên bàn phím; nút Tiếp tục chỉ ở đáy màn (sau khi đóng bàn phím), xám tới khi STK hợp lệ và tick đủ 2 ô đồng ý (ready). */}
      {stk && typing
        ? <div data-link-keyboard-overlay><Footer systemKeypad onKey={key => edit(key === "del" ? account.slice(0, -1) : account + key)}
            accessory={<div className="flex justify-end border-t border-[var(--vp-color-border-primary)] bg-secondary px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-xs)]" data-keyboard-accessory><TextButton size="20" onClick={() => { setTyping(false); setTouched(true) }}>Xong</TextButton></div>} /></div>
        : <Footer label={automatic ? "Xác nhận liên kết" : "Tiếp tục"} disabled={!ready} onAction={next} />}
    </div>}>
    <div className="flex min-h-full flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)]" data-link-form>
      <AppSwitch bank={bank} align="center" />
      {stk && <TextField label={`Số tài khoản ${bank}`} placeholder="Nhập số tài khoản chính chủ" aria-label="Số tài khoản" inputMode="none" value={account} maxLength={ACCOUNT_MAX}
        autoFocus={typing} onFocus={() => setTyping(true)} onBlur={() => setTouched(true)} onChange={e => edit(e.target.value)} error={invalid ? "Số tài khoản không hợp lệ" : undefined} />}
      {automatic ? <AutomaticBankLinkCard /> : <InformMessage hierarchy="primary" body={<>Đảm bảo bạn <strong>đã mở tài khoản</strong> {bank} với các thông tin bên dưới.</>} />}
      <div className="rounded-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-md)]"><DetailsRows rows={[{ label: "Họ và tên", value: ME.name }, { label: "Số CCCD", value: ME.id }, ...(!automatic ? [{ label: "Số điện thoại", value: ME.phone }] : [])]} /></div>
      {!(stk && typing) && <div className="mt-auto pt-[var(--vp-space-stack-lg)]"><ConsentBlock consents={consents} checked={checked} onChange={setChecked} onPolicy={openTerms} /></div>}
    </div>
  </Phone>
}

/** Điều khoản / chính sách mở trong webview (Figma VinPay onboarding 40029373:213752): khung app + trang của ngân hàng đang tải. */
function LinkTerms({ p, bank, onClose }: { p: ScreenProps; bank: string; onClose: () => void }) {
  return <Phone title="Điều khoản và điều kiện" headerTone="white" close scenarioId={p.scenario.id} onBack={onClose} footer={<Footer label="Đã hiểu" onAction={onClose} />}>
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]" role="status" aria-label={`Đang tải điều khoản của ${bank}`}>
      <Skeleton width="72%" height={24} />
      {Array.from({ length: 9 }, (_, i) => <Skeleton key={i} width={i % 3 === 2 ? "60%" : "100%"} height={16} />)}
    </div>
  </Phone>
}

/** Sheet chuyển sang app ngân hàng (cùng bố cục sheet "Chuyển sang ứng dụng …" của Nạp F03). */
function BankAppSheet({ bank, title, onClose, onOpen }: { bank: string; title: string; onClose: () => void; onOpen: () => void }) {
  return <Sheet onClose={onClose}>
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] text-center">
      <AppSwitch bank={bank} align="center" />
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
        <p className="vp-type-title-m">{title}</p>
        <p className="vp-type-body-s text-foreground-secondary">Sau khi hoàn tất, ứng dụng sẽ tự động quay lại VinPay.</p>
      </div>
    </div>
    <Button onClick={onOpen}>Mở ứng dụng {bank}</Button>
  </Sheet>
}

/* ── 3 · Xác thực của ngân hàng (giữ xác thực đối tác, D032) ─────────────────────────────────────────────────── */
/** Techcombank deeplink (PRD 10): mở app TCB duyệt liên kết; quay lại ví sớm → màn chờ kết quả (callback 1–3–10 phút). */
function LinkDeeplink({ p }: { p: ScreenProps }) {
  const bank = bankOf(p)
  if (["auth-deeplink", "auth-deeplink-account", "auth-deeplink-no-account"].includes(p.scenario.variant)) return <LinkForm p={p} />
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={p.back} visual={<AppSwitch bank={bank} />}
    title="Đang chờ kết quả liên kết" description={`Vui lòng hoàn tất xác thực liên kết trên ứng dụng ${bank}. Kết quả sẽ tự cập nhật khi ngân hàng phản hồi.`}
    footer={<Footer label={`Mở ứng dụng ${bank}`} onAction={() => to(p, "result-success", bank)} />} />
}

function LinkOtp({ p }: { p: ScreenProps }) {
  const readOnly = useReadOnlyPreview()
  const v = p.scenario.variant
  const bank = bankOf(p)
  /* Lấy mã trong app NH (Figma Qua bank lấy OTP 40020704:67648 · Sacombank 40020751:150717): CTA Xác thực khi đủ 8 số. Còn lại SMS OTP 8 số, đủ số tự gửi. */
  const viaApp = v.startsWith("auth-bank-otp") || v.startsWith("auth-stb-bank-otp")
  const [code, setCode] = React.useState(["auth-sms-filled", "auth-sms-error", "auth-bank-otp-autofill", "auth-bank-otp-error", "auth-stb-bank-otp-autofill", "auth-stb-bank-otp-error"].includes(v) ? "12345678" : ["auth-sms-partial", "auth-bank-otp-manual", "auth-stb-bank-otp-manual"].includes(v) ? "1234" : "")
  const [error, setError] = React.useState(v.endsWith("-error") || v === "auth-sms-retry")
  const [remaining, setRemaining] = React.useState(v === "auth-sms-resend" ? 0 : 59)
  const [sheet, setSheet] = React.useState(v === "auth-bank-otp" || v.startsWith("auth-stb-bank-otp"))
  const [guide, setGuide] = React.useState(false)
  const [limit, setLimit] = React.useState(v === "auth-otp-limit")
  const [loading, setLoading] = React.useState(false)
  const resends = React.useRef(0)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => { if (readOnly) return; const id = setInterval(() => setRemaining(n => Math.max(0, n - 1)), 1000); return () => { clearInterval(id); if (timer.current) clearTimeout(timer.current) } }, [readOnly])
  const done = () => to(p, v === "onetap-otp" ? "onetap-result" : v === "onetap-change-otp" ? "onetap-changed" : "result-success", bank)
  const submit = (value: string) => {
    if (value.length !== 8 || loading) return
    setLoading(true)
    /* Mẫu: mã 00000000 = sai mã. */
    timer.current = setTimeout(() => { setLoading(false); if (value === "00000000") { setError(true); setCode("") } else done() }, 450)
  }
  const change = (next: string) => { setCode(next); setError(false); if (!viaApp) submit(next) }
  const typeKey = (key: string) => { if (loading) return; if (key === "del") { setCode(c => c.slice(0, -1)); setError(false) } else if (code.length < 8) change(code + key) }
  /* Figma Sacombank 40020751:144347: gửi lại quá số lần → dialog, về Home hoặc thực hiện lại. */
  const resend = () => { resends.current += 1; if (resends.current > 3) { setLimit(true); return } setCode(""); setError(false); setRemaining(59); p.toast("Đã gửi lại mã xác thực") }
  const overlay = limit ? <Notice iconType="error" layout="vertical" title="Không thể gửi lại mã OTP" description="Bạn đã gửi lại mã quá số lần cho phép, vui lòng thực hiện lại giao dịch." action="Về trang chủ" onAction={p.home} secondary="Thực hiện lại" onSecondary={() => { setLimit(false); to(p, "banks-default") }} onClose={() => setLimit(false)} />
    : sheet ? <BankAppSheet bank={bank} title={`Chuyển sang ứng dụng ${bank} để lấy mã xác thực`} onClose={() => setSheet(false)} onOpen={() => { setSheet(false); setCode("12345678"); setError(false); p.toast(`Đã lấy mã từ ${bank}`) }} />
    : guide ? <Sheet title={`Lấy mã xác thực từ ${bank}`} onClose={() => setGuide(false)}>
      <p className="vp-type-body-m">Mở ứng dụng {bank}, chọn liên kết ví và lấy mã xác thực. Quay lại VinPay để nhập mã 8 chữ số.</p>
      <Button onClick={() => { setGuide(false); setSheet(true) }}>Mở ứng dụng</Button>
    </Sheet> : undefined
  const footer = viaApp && code.length === 8 ? <Footer label="Xác thực" loading={loading} onAction={() => submit(code)} systemKeypad onKey={typeKey} /> : <Footer systemKeypad onKey={typeKey} />
  if (viaApp) return <Phone title="Xác thực OTP" headerTone="white" scenarioId={p.scenario.id} onBack={p.back} overlay={overlay} footer={footer}>
    <BankOtpSteps bank={bank} logo={<BankLogo variant="recipient" name={bank} size={36} />}
      guide={<TextButton size="20" onClick={() => setGuide(true)}>Xem hướng dẫn</TextButton>}
      openApp={<Button variant="secondary" className="w-full" onClick={() => setSheet(true)}>Mở ứng dụng</Button>}
      field={<CodeField label="Nhập mã 8 chữ số" labelAction={<PasteAction onClick={async () => { try { const value = (await navigator.clipboard.readText()).replace(/\D/g, "").slice(0, 8); change(value) } catch { p.toast("Vui lòng nhập mã xác thực") } }} />} length={8} value={code} onChange={change} error={error} disabled={loading} errorMessage={error ? "Mã OTP không đúng" : undefined} />} />
  </Phone>
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={p.back} overlay={overlay} footer={footer}
    title={viaApp ? "Nhập mã xác thực" : "Nhập mã xác thực OTP"}
    description={viaApp ? `Nhập mã xác thực liên kết từ ứng dụng ${bank}.` : `Mã OTP được ${bank} gửi đến 093****9222`}
    intro={viaApp ? <div className="flex flex-col items-start gap-[var(--vp-space-stack-lg)]">
      <Button variant="secondary" className="w-full" onClick={() => setSheet(true)}>Mở ứng dụng {bank}</Button>
      <Divider className="w-full" />
    </div> : undefined}
    field={<CodeField label={viaApp ? "Nhập mã 8 chữ số" : undefined} length={8} value={code} onChange={change} error={error} disabled={loading} errorMessage={error ? "Mã OTP không đúng" : undefined}
      meta={viaApp ? undefined : <OtpResend remaining={remaining} onResend={resend} />} />} />
}

/* ── 4 · Kết quả liên kết: [VSP] Status Screen (Figma 40020751:135032 thành công · 135033 / 143607 thất bại · 40020736:126460 1 chạm)
 *  nền trắng toàn màn, chỉ thanh trạng thái · hình 3D NH + thẻ + huy hiệu (asset Figma) · tiêu đề + mô tả căn giữa · nút primary + secondary. */
/** Liên kết xong → quay lại màn số tiền Nạp / Rút với NH vừa liên kết chọn sẵn (PRD 8 US_1.2, depends_on deposit). */
function backToFunding(p: ScreenProps, bank: string) {
  const withdraw = p.draft.purpose === "withdraw"
  p.update({ linkedBank: bank, source: "linked", purpose: withdraw ? "withdraw" : "topup", origin: withdraw ? "F05" : "F01", amount: "", fee: 0, customerLevel: undefined, beneficiary: "Nguyễn Văn An" })
  p.go(withdraw ? "F05" : "F01", 0, true)
}
/** Lý do thất bại riêng theo PRD 10 (Napas TOKEN_EXISTED · sai tên KYC · ví khoá); còn lại dùng mô tả Figma. */
const FAILED: Record<string, string> = {
  "onetap-failed": "Liên kết chưa thành công. Vui lòng kiểm tra thông tin và thực hiện lại.",
  "result-failed": "Bạn có thể kiểm tra lại thông tin tài khoản và thực hiện lại",
  "result-token-existed": "Thẻ này đã được liên kết với ví trước đó. Vui lòng sử dụng thẻ khác.",
  "result-name-mismatch": "Tên chủ thẻ không khớp với thông tin định danh trên ví. Khoản xác minh 10.000đ sẽ được hoàn về thẻ của bạn.",
  "result-locked": "Tài khoản ví của bạn đang bị khoá nên chưa thể liên kết ngân hàng. Vui lòng liên hệ chăm sóc khách hàng để được hỗ trợ.",
}
/** Hình kết quả: asset Figma (public/core-wallet/link). Đang xử lý: Figma không có hình riêng → hình NH 3D sẵn có trong repo, không huy hiệu (màn tự thêm). */
const ART = { success: "/core-wallet/link/link-success.webp", failed: "/core-wallet/link/link-failed.webp", pending: "/core-wallet/history/v2/tx-bank.png" } as const
function LinkResult({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const bank = bankOf(p)
  const name = bank === NAPAS ? "thẻ Napas" : bank
  const [change, setChange] = React.useState(false)
  /* Sheet chỉ mở sau hydrate (BottomSheet nằm ngoài khung, SSR không vẽ). */
  React.useEffect(() => { if (["onetap-change", "onetap-change-selected"].includes(v)) setChange(true) }, [v])
  const [changeToast, setChangeToast] = React.useState(["onetap-changed", "onetap-change-failed"].includes(v))
  React.useEffect(() => { if (!changeToast || !p.scenario.id.startsWith("live")) return; const id = setTimeout(() => setChangeToast(false), 5000); return () => clearTimeout(id) }, [changeToast, p.scenario.id])
  const [account, setAccount] = React.useState(["onetap-changed", "onetap-change-selected"].includes(v) ? "87" : "45")
  const status = v === "result-pending" ? "pending" : FAILED[v] ? "failed" : "success"
  const onetap = v.startsWith("onetap")
  const title = status === "success" ? `Liên kết ${name} thành công` : status === "pending" ? `Liên kết ${name} đang xử lý` : `Liên kết ${name} thất bại`
  /* Figma ghi "V-Smart Pay" → tên ví VinPay. PRD 10 Napas: 10.000đ xác minh được cộng vào ví (LINK_BANK). */
  const description = status === "success" ? (onetap ? "Bạn có thể thay đổi tài khoản liên kết bất cứ lúc nào." : bank === NAPAS ? "Từ giờ, bạn có thể dùng thẻ này để nạp tiền và thanh toán trên VinPay. 10.000đ xác minh thẻ đã được cộng vào số dư ví." : "Từ giờ, bạn có thể dùng tài khoản ngân hàng này để nạp, rút tiền và thanh toán trên VinPay")
    : status === "pending" ? "Ngân hàng đang xử lý yêu cầu liên kết. VinPay sẽ thông báo cho bạn ngay khi có kết quả." : FAILED[v]
  const home = () => p.home()
  /* Huy 10/12 "không có màn liên kết thành công … chính là màn kích hoạt thành công": mở từ luồng kích hoạt ví (có returnTo) → liên kết xong
     đi thẳng tới màn Kích hoạt VinPay thành công, không hiện màn này. Chỉ entry Thêm liên kết (ví) mới ra màn Liên kết thành công: Nạp tiền ngay · Đóng. */
  const [redirecting, setRedirecting] = React.useState(false)
  React.useLayoutEffect(() => {
    const returnTo = new URLSearchParams(window.location.search).get("returnTo")
    if (status === "success" && returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")) { setRedirecting(true); window.location.replace(returnTo) }
  }, [status])
  const success = status === "success"
  const primary = success ? { label: "Nạp tiền ngay", onClick: () => backToFunding(p, bank) } : status === "failed" ? { label: "Thực hiện lại", onClick: () => to(p, "banks-default") } : null
  const sheet = change ? <Sheet title="Chọn tài khoản liên kết" onClose={() => setChange(false)}>
    <div className="flex flex-col">{["45", "87"].map(last => <ItemListItem prefixType="avatar" key={last} prefix={<Identity name={bank} bank />} label={`**** ${last}`} subtitle={last === "45" ? "Đang liên kết" : undefined}
      suffix={<Radio checked={account === last} onPress={() => setAccount(last)} aria-label={`Chọn tài khoản **** ${last}`} />} onPress={() => setAccount(last)} />)}</div>
    <Button onClick={() => { setChange(false); to(p, "onetap-change-otp", bank) }}>Xác nhận</Button>
  </Sheet> : undefined
  if (redirecting) return null
  return <Phone title="" headerTone="white" statusOnly scenarioId={p.scenario.id} onBack={home} overlay={sheet}
    footer={<Footer secondary={<div className="flex w-full flex-col gap-[var(--vp-space-stack-md)]">
      {primary && <Button className="w-full" onClick={primary.onClick}>{primary.label}</Button>}
      <Button variant={primary ? "secondary" : "primary"} className="w-full" onClick={home}>{success ? "Đóng" : "Về trang chủ"}</Button>
    </div>} />}>
    <div className="flex min-h-full flex-col justify-center gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]" data-link-result={status} data-link-onetap={onetap || undefined}>
      <FeedbackState variant="status" className="px-0 pt-0 pb-0" imageSrc={ART[status]} title={title} description={description} />
      {onetap && status === "success" && <LinkedBankAccountSummary bank={bank} account={`**** ${account}`} logo={<BankLogo variant="recipient" name={bank} size={44} />}
        action={<TextButton size="20" onClick={() => setChange(true)}>Đổi tài khoản</TextButton>} />}

    </div>
    {changeToast && <div className={`${bankLinkStyles.toast} ${bankLinkStyles.changeToast}`} data-account-change-toast>
      <ToastBar type={v === "onetap-change-failed" ? "error" : "success"} body={v === "onetap-change-failed" ? "Không thể đổi tài khoản liên kết. Vui lòng thử lại." : "Đã thay đổi số tài khoản liên kết"} onClose={() => setChangeToast(false)} />
    </div>}
  </Phone>
}

/* ── Liên kết 1 chạm (VPBank, Figma 40020715:107090): sheet nhiều consent → OTP → kết quả ──────────────────────── */
function OnetapConsentSheet({ bank, onClose, onDone }: { bank: string; onClose: () => void; onDone: () => void }) {
  const [checked, set] = useConsent(`${bank}-1cham`, false)
  const consents = consentsOf(bank, () => {})
  return <Sheet title={`Liên kết ${bank}`} onClose={onClose}>
    <AppSwitch bank={bank} align="center" />
    <ConsentBlock consents={consents} checked={checked} onChange={set} onPolicy={() => {}} />
    <Button disabled={!consents.every(c => checked[c.id])} onClick={onDone}>Tiếp tục</Button>
  </Sheet>
}

/* ── 5 · Quản lý tài khoản liên kết (LinkedAccounts) ─────────────────────────────────────────────────────────── */
function LinkedAccounts({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const removed = v === "unlink-success" ? bankOf(p) : null
  const rows = v === "manage-single" ? LINKED.slice(0, 1) : LINKED.filter(r => r.bank !== removed)
  const [toastVisible, setToastVisible] = React.useState(v === "unlink-success" || v === "unlink-failed")
  React.useEffect(() => {
    if (!toastVisible || !p.scenario.id.startsWith("live")) return
    const timeout = setTimeout(() => setToastVisible(false), 5000)
    return () => clearTimeout(timeout)
  }, [toastVisible, p.scenario.id])
  const [error, setError] = React.useState(v === "manage-error")
  const empty = v === "manage-empty"
  const add = () => to(p, "banks-default")
  return <Phone title="Quản lý tài khoản" headerTone="white" scenarioId={p.scenario.id} onBack={p.back} footer={error ? <Footer /> : <Footer label="Thêm tài khoản / thẻ" onAction={add} />}>
    {error ? <EmptyState emptyKind="bank-unlinked" visualSize={128} className="pt-[calc(2_*_var(--vp-space-section-break))]" title="Chưa tải được nội dung" description="Vui lòng kiểm tra kết nối và thử lại." actionLabel="Thử lại" actionProps={{ onClick: () => setError(false) }} />
      : empty ? <EmptyState emptyKind="bank-unlinked" visualSize={128} className="pt-[calc(2_*_var(--vp-space-section-break))]" title="Bạn chưa liên kết ngân hàng" description="Vui lòng liên kết ngân hàng để tiếp tục sử dụng đầy đủ các dịch vụ." />
      : <ContentSection title="Tài khoản/thẻ của bạn" action="Thứ tự thanh toán" onAction={() => p.toast("Thứ tự thanh toán")}>
        <div className={bankLinkStyles.list}>
          <ItemListItem prefixType="avatar" prefix={<Identity name="VinPay" />} label="Ví VinPay" sublabel="15.000.000đ" showChevron onPress={() => to(p, "manage-wallet")} />
          {rows.map(r => <ItemListItem prefixType="avatar" key={r.bank + r.kind} prefix={<Identity name={r.bank} bank />} label={r.bank} sublabel={`${r.kind} *${r.last}`} showChevron onPress={() => to(p, "manage-detail", r.bank)} />)}
        </div>
      </ContentSection>}
    {toastVisible && <div className={bankLinkStyles.toast} role="status" data-unlink-toast={v === "unlink-success" ? "success" : "error"}>
      <ToastBar type={v === "unlink-success" ? "default" : "error"} title={v === "unlink-success" ? `Đã hủy liên kết tài khoản ${removed}` : "Hủy liên kết thất bại"} onClose={() => setToastVisible(false)} />
    </div>}
  </Phone>
}

/* ── 6 · Chi tiết nguồn (PaymentMethodDetail) + Huỷ liên kết: dialog → Face ID / Passcode (D032) → kết quả ─────── */
type UnlinkStep = "confirm" | "last" | "pending-txn" | "faceid" | null
function LinkDetail({ p }: { p: ScreenProps }) {
  const v = p.scenario.variant
  const wallet = v === "manage-wallet"
  const bank = bankOf(p)
  const row = LINKED.find(r => r.bank === bank) ?? LINKED[0]
  const initial: UnlinkStep = v === "unlink-confirm" ? "confirm" : v === "unlink-last" ? "last" : v === "unlink-pending-txn" ? "pending-txn" : v === "unlink-faceid" ? "faceid" : null
  const [step, setStep] = React.useState<UnlinkStep>(initial)
  const pendingUnlink = v === "unlink-pending"
  const [menu, setMenu] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const live = p.scenario.id.startsWith("live")
  const auth = () => {
    setStep("faceid")
    /* Xác thực thiết bị xong: Techcombank mở app TCB duyệt huỷ (PRD 10 UC_1.1.4.2); NH khác / Napas gọi API huỷ → danh sách + banner. */
    timer.current = setTimeout(() => { setStep(null); to(p, bank === "Techcombank" ? "unlink-tcb" : "unlink-success", bank) }, 1200)
  }
  React.useEffect(() => { if (v === "unlink-faceid" && live) auth() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const start = () => { setMenu(false); setStep(v === "unlink-pending-txn" ? "pending-txn" : v === "unlink-last" ? "last" : "confirm") }
  const overlay = step === "confirm" ? <Notice iconType="warning" title="Xác nhận hủy liên kết" description={`Bạn sẽ không thể sử dụng tài khoản ${bank} này để nạp, rút tiền và thanh toán trên VinPay.`} action="Hủy liên kết" onAction={auth} secondary="Bỏ qua" onSecondary={() => setStep(null)} onClose={() => setStep(null)} />
    : step === "last" ? <Notice iconType="error" title="Hủy liên kết cuối cùng" description="Bạn sẽ không còn nguồn để nạp, chuyển tiền và thanh toán trên ví sau khi hủy liên kết ngân hàng cuối cùng." action="Hủy liên kết" onAction={auth} secondary="Bỏ qua" onSecondary={() => setStep(null)} onClose={() => setStep(null)} />
    : step === "pending-txn" ? <Notice title="Không thể hủy liên kết" description="Hiện tại bạn chưa thể hủy liên kết. Vui lòng đợi các giao dịch đang xử lý hoàn tất." action="Đóng" onClose={() => setStep(null)} />
    : step === "faceid" ? <FaceIdHud />
    : menu ? <Sheet title="Tùy chọn tài khoản" onClose={() => setMenu(false)}><Button variant="secondary" onClick={start}>Hủy liên kết</Button></Sheet> : undefined
  const limits = [{ label: "Nạp tiền tối thiểu", value: "10.000đ" }, { label: "Nạp tiền tối đa", value: "50.000.000đ" }, { label: "Rút tiền tối thiểu", value: "50.000đ" }, { label: "Rút tiền tối đa", value: "50.000.000đ" }]
  return <Phone title="Chi tiết tài khoản/thẻ liên kết" headerTone="white" scenarioId={p.scenario.id} onBack={p.back} overlay={overlay}
    footer={<Footer />}>
    <div className={bankLinkStyles.detail} data-link-detail>
      <LinkedAccountCard bank={wallet ? "VinPay" : bank} logo={wallet ? <Identity name="VinPay" /> : <BankLogo variant="recipient" name={bank} size={26} />} label={wallet ? "Ví VinPay" : `${row.kind} ${bank}`} value={wallet ? "120.000.000đ" : `****${row.last}`} pending={pendingUnlink} onMenu={wallet ? undefined : () => setMenu(true)} />
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-s">Hạn mức giao dịch</p><div className={bankLinkStyles.panel}><DetailsRows rows={limits} /></div></div>
      {!wallet && <div className="flex flex-col gap-[var(--vp-space-stack-md)]"><p className="vp-type-title-s">Dịch vụ hỗ trợ</p><div className={bankLinkStyles.panel}><DetailsRows rows={[{ label: "Nạp tiền vào ví", value: "Miễn phí" }, { label: "Rút tiền", value: "Miễn phí" }]} /></div></div>}
    </div>
  </Phone>
}

/** Huỷ Techcombank (PRD 10 UC_1.1.4.2): sau xác thực thiết bị, mở app TCB xác nhận huỷ; TCB callback 1–3–10 phút. */
function UnlinkDeeplink({ p }: { p: ScreenProps }) {
  const bank = bankOf(p)
  return <AuthStepLayout scenarioId={p.scenario.id} onBack={p.back} visual={<AppSwitch bank={bank} />}
    title={`Xác nhận hủy liên kết trên ứng dụng ${bank}`} description={`Đăng nhập ứng dụng ${bank}, xem thông tin liên kết và chọn “Xác nhận hủy liên kết”. Kết quả sẽ tự cập nhật khi ngân hàng phản hồi.`}
    footer={<Footer label={`Mở ứng dụng ${bank}`} onAction={() => to(p, "unlink-success", bank)} />} />
}
