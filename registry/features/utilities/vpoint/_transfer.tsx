"use client"
/* Chuyển VPoint: chọn người nhận → nhập + kiểm tra → xác thực trên màn nhập → kết quả. */
import { HugeiconsIcon } from "@hugeicons/react"
import { Search01Icon, UserRemove01Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { TextArea } from "@vsp/design-system/components/composite/text-area/text-area"
import { AmountInput, NoteButton, PayBill } from "@core-app/(vsp)/core-wallet/_parts"
import { useVPointAmountState } from "./_amount-state"
import { CW } from "@core-app/(vsp)/core-wallet/_style"
import { PaymentAuthentication } from "@core-app/(vsp)/core-wallet/_payment-authentication"
import { Phone, Footer, ContentSection, DetailsRows, Sheet, Button, TextButton, Identity } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { MEMBER_DIRECTORY, RECENT_RECIPIENTS, SELF, VPOINT_MIN, digitsOnly, formatPoints, type Member } from "./_data"
import { HelpButton, maskPhone, newId, nowStamp, useVPoint } from "./_shared"
import { VPointAmountScreen } from "./_amount-v2"
import { useSearchParams } from "@registry/lib/preview-navigation"
import v2 from "@core-app/(vsp)/core-wallet/amount-v2/amount-v2.module.css"

const normalize = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").toLowerCase().replace(/\s/g, "")

export function TransferRecipient() {
  const { exit, push, setTransfer, transfer } = useVPoint()
  const [query, setQuery] = React.useState("")
  const q = normalize(query)
  const isSelf = q.length >= 4 && (normalize(SELF.phone).includes(q) && digitsOnly(query).length >= 9 || normalize(SELF.email) === q)
  const results = q ? MEMBER_DIRECTORY.filter(m => normalize(m.name + m.phone + m.email).includes(q)) : RECENT_RECIPIENTS
  const pick = (m: Member) => { setTransfer({ recipient: m, points: transfer.recipient?.phone === m.phone ? transfer.points : "", note: "" }); push({ screen: "transfer-amount" }) }
  return <Phone title="Chuyển VPoint" subtitle="Đến hội viên VinClub" onBack={exit} trailing={<HelpButton />} scenarioId="vpoint-transfer-recipient" footer={<Footer />}>
    <ContentSection><SearchBar aria-label="Tìm người nhận" placeholder="Email hoặc số điện thoại" value={query} onChange={setQuery} /></ContentSection>
    {isSelf ? <ContentSection><FeedbackState title="Bạn không thể chuyển VPoint cho chính mình" description="Nhập email hoặc số điện thoại của hội viên khác." icon={<HugeiconsIcon icon={UserRemove01Icon} size={36} />} /></ContentSection>
      : !results.length ? <ContentSection><EmptyState emptyKind="search" title="Không tìm thấy hội viên VinClub" description="Kiểm tra lại email hoặc số điện thoại người nhận." /></ContentSection>
      : <ContentSection title={q ? "Kết quả tìm kiếm" : `Người nhận gần đây (${RECENT_RECIPIENTS.length})`}>
        {results.map(m => <ItemListItem prefixType="avatar" key={m.phone} label={m.name} sublabel={maskPhone(m.phone)} prefix={<Identity name={m.name} />} showChevron onPress={() => pick(m)} />)}
      </ContentSection>}
  </Phone>
}

export function TransferAmount() {
  const { transfer, setTransfer, back, push, available, reset, record, forcedOutcome, reviewState } = useVPoint()
  const amountUi = useSearchParams().get("amountUi")
  const [overlay, setOverlay] = React.useState<"note" | "details" | "auth" | null>(reviewState === "transfer-auth" ? "auth" : reviewState === "transfer-confirm" ? "details" : null)
  const [note, setNote] = React.useState(transfer.note)
  const r = transfer.recipient
  const n = Number(transfer.points || 0)
  const belowMinimum = n > 0 && n < VPOINT_MIN
  const amountState = useVPointAmountState(transfer.points, n >= VPOINT_MIN && n <= available, belowMinimum)
  React.useEffect(() => { if (!r) back() }, [r, back])
  if (!r) return null
  const error = n > available ? "Số VPoint của bạn không đủ, vui lòng nhập lại" : belowMinimum && amountState.showMinimumError ? `Nhập giá trị tối thiểu là ${VPOINT_MIN} VPoint` : undefined
  const change = (next: string) => { amountState.markEdited(); setTransfer({ points: digitsOnly(next).replace(/^0+/, "").slice(0, 7) }) }
  const key = (k: string) => change(k === "del" ? transfer.points.slice(0, -1) : transfer.points + k)
  const finish = () => {
    const status = forcedOutcome ?? "success"
    const id = newId("VPT")
    record({ id, kind: "transfer", title: "Chuyển VPoint", party: `Đến ${r.name}`, amount: -n, status, ...nowStamp(), counterpart: r, note: transfer.note || undefined, reason: status === "failed" ? "Chuyển VPoint không thành công. Vui lòng thử lại." : undefined })
    reset({ screen: "result", id })
  }
  const overlayNode = overlay === "auth" ? <PaymentAuthentication amount={`${formatPoints(n)} VPoint`} recipient={`Chuyển cho ${r.name}`} onBack={() => setOverlay(null)} onComplete={finish} />
    : overlay === "note" ? <Sheet title="Lời nhắn" onClose={() => setOverlay(null)}><TextArea label="Lời nhắn (không bắt buộc)" value={note} onChange={setNote} maxLength={120} /><Button onClick={() => { setTransfer({ note: note.trim() }); setOverlay(null) }}>Lưu lời nhắn</Button></Sheet>
    : overlay === "details" ? <Sheet title="Chi tiết giao dịch" onClose={() => setOverlay(null)}><DetailsRows rows={[
      { label: "Người nhận", value: r.name }, { label: "Số điện thoại", value: maskPhone(r.phone) },
      { label: "Số lượng VPoint", value: `${formatPoints(n)} VPoint` },
      ...(transfer.note ? [{ label: "Lời nhắn", value: transfer.note }] : []),
      { label: "Phí dịch vụ", value: "Miễn phí" },
    ]} /><Button onClick={() => setOverlay(null)}>Đã hiểu</Button></Sheet> : undefined
  const bill = <PayBill state={amountState.bill} rows={[{ label: "Phí dịch vụ", value: "Miễn phí" }]} total={{ label: "Tổng VPoint", value: `${formatPoints(n)} VPoint` }} details={{ label: "Xem chi tiết giao dịch", onPress: () => setOverlay("details") }} />
  const messageNote = <NoteButton labeled chatIcon text={transfer.note} placeholder="Thêm lời nhắn" onEdit={() => { setNote(transfer.note); setOverlay("note") }} />
  const terms = <ContentSection>
    <InformMessage hierarchy="warning" body="Vui lòng kiểm tra kỹ email hoặc số điện thoại người nhận. VPoint đã chuyển sẽ không thể hoàn lại trong mọi trường hợp." />
    <p className="[font-family:var(--vp-type-body-s-family)] text-[length:var(--vp-type-body-s-size)] leading-[var(--vp-type-body-s-line-height)] font-[number:var(--vp-type-body-s-weight)] tracking-[var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">Bằng việc xác nhận, bạn đã đồng ý với <TextButton size="20" className="inline" onClick={() => push({ screen: "terms" })}>Điều khoản VPoint</TextButton> của VinClub.</p>
  </ContentSection>
  /* Màn số tiền mới (Header bên nhận: người nhận giữa header, avatar góc phải); ?amountUi=old giữ màn cũ để so sánh. */
  if (amountUi !== "old") return <VPointAmountScreen scenarioId="vpoint-transfer-amount" name={r.name} detail={`VinClub · ${maskPhone(r.phone)}`} trailing={<Identity name={r.name} size="sm" />} onBack={back}
    value={n ? formatPoints(n) : ""} onKey={key} error={error}
    hint={<><div className={v2.errorRow}><p className={v2.subline}>VPoint khả dụng {formatPoints(available)}</p><TextButton size="20" onClick={() => change(String(available))}>Tối đa</TextButton></div></>}
    note={messageNote} bottom={terms} review={bill}
    cta="Chuyển VPoint" onConfirm={() => setOverlay("auth")} ready={n >= VPOINT_MIN && n <= available && amountState.bill === "shown"} loading={amountState.bill === "loading"} needsReview={false} noteDefault={!transfer.note}
    overlay={overlay === "auth" ? undefined : overlayNode} takeover={overlay === "auth" ? overlayNode : undefined} />
  return <Phone title="" headerTone="black" headerTabs={<Button variant="secondary" className="transfer-recipient-pill" onClick={back}><span className="transfer-recipient-inner"><Identity name={r.name} size="lg" /><span className="min-w-0 flex flex-col text-left"><span className="[font-family:var(--vp-type-title-xs-family)] text-[length:var(--vp-type-title-xs-size)] leading-[var(--vp-type-title-xs-line-height)] font-[number:var(--vp-type-title-xs-weight)] tracking-[var(--vp-type-title-xs-letter-spacing)]">{r.name}</span><span className="[font-family:var(--vp-type-caption-2xs-family)] text-[length:var(--vp-type-caption-2xs-size)] leading-[var(--vp-type-caption-2xs-line-height)] font-[number:var(--vp-type-caption-2xs-weight)] tracking-[var(--vp-type-caption-2xs-letter-spacing)] text-foreground-secondary">VinClub · {maskPhone(r.phone)}</span></span></span></Button>} onBack={back} scenarioId="vpoint-transfer-amount" payment
    overlay={overlayNode}
    footer={<Footer label="Chuyển VPoint" loading={amountState.bill === "loading"} disabled={n < VPOINT_MIN || n > available || amountState.bill !== "shown"} onAction={() => setOverlay("auth")} keypad onKey={key} showHomeIndicator />}>
    <div className="min-h-full flex flex-col">
      <div className={CW.amountSection}>
        <AmountInput inlineLabel label="Số VPoint chuyển" value={n ? formatPoints(n) : ""} unit="VPoint" invalid={!!error} onChange={change} />
        {error ? <p role="alert" className="w-full px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-xs)] [font-family:var(--vp-type-body-s-family)] text-[length:var(--vp-type-body-s-size)] leading-[var(--vp-type-body-s-line-height)] font-[number:var(--vp-type-body-s-weight)] tracking-[var(--vp-type-body-s-letter-spacing)] text-right text-foreground-danger">{error}</p> : <div className="w-full px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-xs)] flex justify-end items-center gap-[var(--vp-space-inline-md)]">
          <p className="[font-family:var(--vp-type-body-s-family)] text-[length:var(--vp-type-body-s-size)] leading-[var(--vp-type-body-s-line-height)] font-[number:var(--vp-type-body-s-weight)] tracking-[var(--vp-type-body-s-letter-spacing)] text-foreground-secondary">VPoint khả dụng {formatPoints(available)}</p>
          <TextButton size="20" onClick={() => change(String(available))}>Tối đa</TextButton>
        </div>}
        {bill}
        {messageNote}
      </div>
      {terms}
    </div>
  </Phone>
}

/** Keep old route and case IDs as optional detail-sheet entries, not a second checkout. */
export const TransferConfirm = TransferAmount
