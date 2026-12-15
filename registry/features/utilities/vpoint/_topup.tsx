"use client"
/* Nạp VPoint: nhập + kiểm tra trên một màn như MoneyScreen; chi tiết/hóa đơn là sheet.
   Phương thức và phí vẫn theo v1: VietQR · Ví Galaxy Pay · Thẻ nội địa · Thẻ quốc tế. */
import * as React from "react"
import QRCode from "qrcode"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { cn } from "@core/lib/utils"
import { AmountInput, MethodCards, NoteButton, PayBill } from "@core-app/(vsp)/core-wallet/_parts"
import { CW } from "@core-app/(vsp)/core-wallet/_style"
import { useVPointAmountState } from "./_amount-state"
import { Phone, Footer, ContentSection, DetailsRows, Sheet, Button } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { DONG_PER_VPOINT, SELF, TOPUP_FEE, TOPUP_METHODS, VPOINT_MIN, digitsOnly, formatDong, formatPoints, type TopupMethod } from "./_data"
import { HelpButton, maskPhone, newId, nowStamp, useVPoint, type Invoice, type TopupDraft } from "./_shared"
import { VPointAmountScreen } from "./_amount-v2"
import { useSearchParams } from "@registry/lib/preview-navigation"
import v2 from "@core-app/(vsp)/core-wallet/amount-v2/amount-v2.module.css"
import css from "./vpoint.module.css"

const method = (id: TopupDraft["method"]) => TOPUP_METHODS.find(m => m.id === id) ?? TOPUP_METHODS[0]
export function topupTotals(points: string) {
  const n = Number(points || 0)
  const value = n * DONG_PER_VPOINT
  return { n, value, total: n > 0 ? value + TOPUP_FEE : 0 }
}

function MethodLogo({ m, size = 28 }: { m: TopupMethod; size?: number }) {
  return <ImageFrame src={m.logo} alt="" style={{ width: size, height: size }} className="shrink-0 [&_img]:object-contain" />
}

/* Same source-card + full picker pattern as Nạp/Rút. VPoint owns its four methods. */
function MethodPicker({ onAll }: { onAll: () => void }) {
  const { topup, setTopup } = useVPoint()
  const select = (id: string) => { const m = TOPUP_METHODS.find(m => m.id === id); if (m) setTopup({ method: m.id }) }
  return <div className={CW.sourceSection}><MethodCards label="Thanh toán bằng" options={TOPUP_METHODS.map(m => ({ id: m.id, name: m.name, desc: "", icon: <MethodLogo m={m} /> }))} selectedId={topup.method} onSelect={select} onSeeAll={onAll} /></div>
}

function MethodPickerSheet({ onClose }: { onClose: () => void }) {
  const { topup, setTopup } = useVPoint()
  const select = (m: TopupMethod) => { setTopup({ method: m.id }); onClose() }
  return <Sheet title="Phương thức thanh toán" onClose={onClose}>{TOPUP_METHODS.map(m => <ItemListItem prefixType="avatar" key={m.id} label={m.name} prefix={<MethodLogo m={m} />} suffix={<Radio checked={topup.method === m.id} onPress={() => select(m)} aria-label={m.name} />} />)}</Sheet>
}

/* v1 15-06 showed the raw label "TRANSACTION 20.000 VND"; plain words here. */
function FeeSheet({ onClose }: { onClose: () => void }) {
  return <Sheet title="Phí dịch vụ" onClose={onClose}>
    <DetailsRows rows={[{ label: "Phí nạp VPoint", value: formatDong(TOPUP_FEE) }, { label: "Thuế GTGT", value: "Đã bao gồm" }]} />
    <p className="vp-type-body-s text-foreground-secondary">Phí tính một lần cho mỗi giao dịch nạp VPoint.</p>
    <Button onClick={onClose}>Đã hiểu</Button>
  </Sheet>
}

export function TopupAmount() {
  const { topup, setTopup, push, exit, available, reviewState } = useVPoint()
  const amountUi = useSearchParams().get("amountUi")
  const [overlay, setOverlay] = React.useState<"fee" | "methods" | "details" | "invoice" | null>(reviewState === "topup-confirm" ? "details" : reviewState === "topup-fee" ? "fee" : reviewState === "topup-invoice" ? "invoice" : null)
  const { n, value, total } = topupTotals(topup.points)
  const belowMinimum = n > 0 && n < VPOINT_MIN
  const amountState = useVPointAmountState(topup.points, n >= VPOINT_MIN, belowMinimum)
  const error = belowMinimum && amountState.showMinimumError ? `Nạp tối thiểu ${VPOINT_MIN} VPoint` : undefined
  const change = (next: string) => { amountState.markEdited(); setTopup({ points: digitsOnly(next).replace(/^0+/, "").slice(0, 6) }) }
  const key = (k: string) => change(k === "del" ? topup.points.slice(0, -1) : topup.points + k)
  const overlayNode = overlay === "fee" ? <FeeSheet onClose={() => setOverlay(null)} /> : overlay === "methods" ? <MethodPickerSheet onClose={() => setOverlay(null)} /> : overlay === "details" ? <TopupDetails onClose={() => setOverlay(null)} /> : overlay === "invoice" ? <InvoiceSheet onClose={() => setOverlay(null)} /> : undefined
  const bill = <PayBill state={amountState.bill} rows={[{ label: "Giá trị quy đổi", value: formatDong(value) }, { label: "Phí dịch vụ · gồm VAT", value: formatDong(TOPUP_FEE) }]} total={{ label: "Tổng số tiền", value: formatDong(total) }} details={{ label: "Xem chi tiết giao dịch", onPress: () => setOverlay("details") }} />
  const invoiceNote = <NoteButton text={topup.invoice ? (topup.invoice.type === "personal" ? topup.invoice.name : topup.invoice.company) : ""} placeholder="Yêu cầu xuất hóa đơn" onEdit={() => setOverlay("invoice")} />
  const confirm = () => push({ screen: topup.method === "vietqr" ? "topup-qr" : "topup-gateway" })
  /* Màn số tiền mới (Header bên nhận); ?amountUi=old giữ màn cũ để so sánh. */
  if (amountUi !== "old") return <VPointAmountScreen scenarioId="vpoint-topup" name="Nạp VPoint" detail={`VinClub · ${maskPhone(SELF.phone)}`} trailing={<HelpButton />} onBack={exit}
    value={n ? formatPoints(n) : ""} onKey={key} error={error}
    hint={<><p className={v2.subline}>VPoint khả dụng {formatPoints(available)}</p>{n > 0 && <p className={v2.subline}>Phí dịch vụ · gồm VAT {formatDong(TOPUP_FEE)}</p>}</>}
    note={invoiceNote} bottom={<div className={v2.methods}><MethodPicker onAll={() => setOverlay("methods")} /></div>} review={bill}
    cta="Nạp VPoint" onConfirm={confirm} ready={n >= VPOINT_MIN && amountState.bill === "shown"} loading={amountState.bill === "loading"} overlay={overlayNode} />
  return <Phone title="Nạp VPoint" headerTone="black" onBack={exit} trailing={<HelpButton />} scenarioId="vpoint-topup" payment
    overlay={overlayNode}
    footer={<Footer label="Nạp VPoint" loading={amountState.bill === "loading"} disabled={n < VPOINT_MIN || amountState.bill !== "shown"} onAction={confirm} keypad onKey={key} showHomeIndicator />}>
    <div className="min-h-full flex flex-col">
      <div className={CW.amountSection}>
        <AmountInput inlineLabel label="Số VPoint nạp" value={n ? formatPoints(n) : ""} unit="VPoint" invalid={!!error} describedBy="vp-topup-hint" onChange={change} />
        <p id="vp-topup-hint" className={cn("w-full px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-xs)] vp-type-body-s text-right", error ? "text-foreground-danger" : "text-foreground-secondary")} role={error ? "alert" : undefined}>{error ?? `VPoint khả dụng ${formatPoints(available)}`}</p>
        {bill}
      </div>
      <MethodPicker onAll={() => setOverlay("methods")} />
      {invoiceNote}
    </div>
  </Phone>
}

const EMPTY_INVOICE: Invoice = { type: "personal", name: SELF.name, idNumber: "079204019294", phone: "", email: "", address: "", company: "", taxCode: "", companyAddress: "" }

function InvoiceSheet({ onClose }: { onClose: () => void }) {
  const { topup, setTopup } = useVPoint()
  const [form, setForm] = React.useState<Invoice>(topup.invoice ?? EMPTY_INVOICE)
  const set = (patch: Partial<Invoice>) => setForm(f => ({ ...f, ...patch }))
  const personal = form.type === "personal"
  const ready = personal ? !!(form.name.trim() && form.idNumber.trim() && form.email.includes("@") && form.address.trim()) : !!(form.company.trim() && form.taxCode.trim() && form.email.includes("@") && form.companyAddress.trim())
  return <Sheet title="Xuất hóa đơn" onClose={onClose}>
    <InformMessage hierarchy="warning" body="Kiểm tra kỹ thông tin. VinClub xuất hóa đơn theo đúng thông tin này và không chỉnh sửa sau khi đã xuất." />
    <Tab variant="secondary" size="32" tabs={[{ value: "personal", label: "Cá nhân" }, { value: "business", label: "Doanh nghiệp" }]} activeTab={form.type} onTabChange={v => set({ type: v as Invoice["type"] })} />
    <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
      {personal ? <>
        <TextField label="Họ tên *" value={form.name} onChange={e => set({ name: e.target.value })} />
        <TextField label="CCCD / Hộ chiếu *" inputMode="numeric" value={form.idNumber} onChange={e => set({ idNumber: e.target.value })} />
      </> : <>
        <TextField label="Tên doanh nghiệp *" value={form.company} onChange={e => set({ company: e.target.value })} />
        <TextField label="Mã số thuế *" inputMode="numeric" value={form.taxCode} onChange={e => set({ taxCode: e.target.value })} />
      </>}
      <TextField label="Số điện thoại" inputMode="tel" value={form.phone} onChange={e => set({ phone: e.target.value })} />
      <TextField label="Email nhận hóa đơn *" inputMode="email" value={form.email} onChange={e => set({ email: e.target.value })} />
      {personal ? <TextField label="Địa chỉ *" value={form.address} onChange={e => set({ address: e.target.value })} /> : <TextField label="Địa chỉ doanh nghiệp *" value={form.companyAddress} onChange={e => set({ companyAddress: e.target.value })} />}
    </div>
    <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
      <Button variant="secondary" onClick={() => { setTopup({ invoice: null }); onClose() }}>{topup.invoice ? "Hủy yêu cầu" : "Để sau"}</Button>
      <Button disabled={!ready} onClick={() => { setTopup({ invoice: form }); onClose() }}>Lưu</Button>
    </div>
  </Sheet>
}

/** Compatibility route: existing review/result links reopen the merged amount screen. */
export const TopupConfirm = TopupAmount

function TopupDetails({ onClose }: { onClose: () => void }) {
  const { topup } = useVPoint()
  const { n, value, total } = topupTotals(topup.points)
  return <Sheet title="Chi tiết giao dịch" onClose={onClose}>
    <DetailsRows rows={[
      { label: "Số VPoint", value: `${formatPoints(n)} VPoint` },
      { label: "Giá trị quy đổi", value: formatDong(value) },
      { label: "Phí dịch vụ · gồm VAT", value: formatDong(TOPUP_FEE) },
      { label: "Phương thức", value: method(topup.method).name },
      ...(topup.invoice ? [{ label: "Hóa đơn", value: topup.invoice.type === "personal" ? topup.invoice.name : topup.invoice.company }] : []),
      { label: "Tổng số tiền", value: formatDong(total) },
    ]} />
    <Button onClick={onClose}>Đã hiểu</Button>
  </Sheet>
}

const failReason = "Giao dịch nạp VPoint không thành công. Vui lòng thử lại."

/* VietQR: scan in a bank app; the result is pending until the transfer is matched (v1 15-10). */
export function TopupQr() {
  const { topup, back, reset, record, toast, forcedOutcome, reviewState } = useVPoint()
  const { n, total } = topupTotals(topup.points)
  const [svg, setSvg] = React.useState("")
  const [left, setLeft] = React.useState(15 * 60)
  const ref = React.useRef(reviewState === "topup-qr" ? "P2611REVIEW" : newId("P2611"))
  React.useEffect(() => { const t = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000); return () => clearInterval(t) }, [])
  React.useEffect(() => { let alive = true; QRCode.toString(`VPOINT|${ref.current}|${total}`, { type: "svg", width: 184, margin: 1 }).then(s => { if (alive) setSvg(s) }).catch(() => {}); return () => { alive = false } }, [total])
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0")
  const expired = left === 0
  const invoice = topup.invoice ? (topup.invoice.type === "personal" ? `Cá nhân · ${topup.invoice.name}` : `Doanh nghiệp · ${topup.invoice.company}`) : undefined
  const done = () => {
    const status = forcedOutcome ?? "pending"
    record({ id: ref.current, kind: "topup", title: "Nạp VPoint", party: "VietQR", amount: n, status, ...nowStamp(), method: "VietQR", total, invoice, reason: status === "failed" ? failReason : undefined })
    reset({ screen: "result", id: ref.current })
  }
  return <Phone title="Thanh toán VietQR" subtitle={expired ? "Mã đã hết hạn" : `Mã hết hạn sau ${mm}:${ss}`} onBack={back} trailing={<HelpButton />} scenarioId="vpoint-topup-qr"
    footer={<Footer label={expired ? "Tạo mã mới" : "Tôi đã chuyển khoản"} onAction={expired ? () => setLeft(15 * 60) : done} secondary={<Button variant="secondary" className="w-full" onClick={() => toast("Đã lưu mã QR")}>Lưu mã QR</Button>} showHomeIndicator />}>
    <ContentSection>
      <p className="vp-type-body-s text-foreground-secondary text-center">Mở ứng dụng ngân hàng và quét mã để thanh toán</p>
      <div className={css.qr} aria-label="Mã VietQR" role="img">{svg ? <div className={expired ? "opacity-20" : undefined} dangerouslySetInnerHTML={{ __html: svg }} /> : <Skeleton variant="card" width={184} height={184} />}</div>
      <p className="vp-type-heading-m tabular-nums text-center">{formatDong(total)}</p>
      <div className={css.card}><DetailsRows rows={[{ label: "Nội dung", value: `VPOINT ${ref.current}` }, { label: "Số VPoint", value: `${formatPoints(n)} VPoint` }]} /></div>
      <InformMessage hierarchy="warning" body="Không sửa số tiền và nội dung chuyển khoản để VPoint được cộng tự động." />
    </ContentSection>
  </Phone>
}

/* Galaxy Pay and cards go through the payment gateway inside the app. v1 15-09 opened a blank webview; this shows a header and a loading state first. */
export function TopupGateway() {
  const { topup, back, reset, record, forcedOutcome } = useVPoint()
  const { n, total } = topupTotals(topup.points)
  const m = method(topup.method)
  const [loading, setLoading] = React.useState(true)
  const card = topup.method === "domestic" || topup.method === "international"
  const international = topup.method === "international"
  const [form, setForm] = React.useState({ number: international ? "4111 1111 1111 1111" : "9704 1500 0000 6789", name: SELF.name.toUpperCase(), date: international ? "12/29" : "06/21", cvv: "" })
  React.useEffect(() => { const t = setTimeout(() => setLoading(false), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900); return () => clearTimeout(t) }, [])
  const ready = !card || (digitsOnly(form.number).length >= 16 && !!form.name.trim() && form.date.length >= 4 && (!international || form.cvv.length === 3))
  const invoice = topup.invoice ? (topup.invoice.type === "personal" ? `Cá nhân · ${topup.invoice.name}` : `Doanh nghiệp · ${topup.invoice.company}`) : undefined
  const pay = () => {
    const id = newId("P2611")
    const status = forcedOutcome ?? "success"
    record({ id, kind: "topup", title: "Nạp VPoint", party: m.name, amount: n, status, ...nowStamp(), method: m.name, total, invoice, reason: status === "failed" ? failReason : undefined })
    reset({ screen: "result", id })
  }
  return <Phone title="Cổng thanh toán" subtitle={m.name} onBack={back} scenarioId="vpoint-topup-gateway"
    footer={<Footer label={`Thanh toán ${formatDong(total)}`} disabled={loading || !ready} onAction={pay} showHomeIndicator />}>
    {loading ? <ContentSection><div role="status" aria-label="Đang kết nối cổng thanh toán" className="flex flex-col gap-[var(--vp-space-stack-lg)]"><Skeleton variant="card" height={72} /><Skeleton height={48} /><Skeleton height={48} /><p className="vp-type-body-s text-foreground-secondary">Đang kết nối cổng thanh toán…</p></div></ContentSection> : <>
      <ContentSection><div className={css.card}><DetailsRows rows={[{ label: "Đơn vị nhận", value: "VinClub" }, { label: "Nội dung", value: `Nạp ${formatPoints(n)} VPoint` }, { label: "Số tiền", value: formatDong(total) }]} /></div></ContentSection>
      {card ? <ContentSection title={international ? "Thông tin thẻ quốc tế" : "Thông tin thẻ nội địa"}>
        <TextField label="Số thẻ" inputMode="numeric" value={form.number} onChange={e => setForm(c => ({ ...c, number: e.target.value }))} />
        <TextField label="Tên in trên thẻ" value={form.name} onChange={e => setForm(c => ({ ...c, name: e.target.value.toUpperCase() }))} />
        <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
          <TextField label={international ? "Ngày hết hạn" : "Ngày phát hành"} placeholder="MM/YY" value={form.date} onChange={e => setForm(c => ({ ...c, date: e.target.value }))} />
          {international && <TextField label="CVV" inputMode="numeric" maxLength={3} value={form.cvv} onChange={e => setForm(c => ({ ...c, cvv: digitsOnly(e.target.value).slice(0, 3) }))} />}
        </div>
      </ContentSection> : <ContentSection>
        <div className={cn(css.card, "items-center text-center")}><MethodLogo m={m} size={48} /><p className="vp-type-title-s">Thanh toán bằng Ví Galaxy Pay</p><p className="vp-type-body-s text-foreground-secondary">Bấm Thanh toán để xác nhận trên ví Galaxy Pay của bạn.</p></div>
      </ContentSection>}
    </>}
  </Phone>
}
