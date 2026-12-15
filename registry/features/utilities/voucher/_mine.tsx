"use client"
/* Voucher của tôi (v1 05-01, 05-08) · chi tiết + mã (05-04, 05-05, 05-09) · dùng tại quầy bằng QR (05-06, 05-07, "xác nhận dùng · phản hồi QR")
   · Voucher đang xử lý (05-10 PendingVoucher). */
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ArrowRight01Icon, Clock01Icon, HeadphonesIcon, InformationCircleIcon, QrCodeIcon, ScanIcon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Badge, BadgeIndicator } from "@vsp/design-system/components/base/badge/badge"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { Phone, Footer, Notice, Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { HistoryFrame, historyStyles as h } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import { STATE_ART, brandOf, daysLeft, voucherOf } from "./_data"
import { CopyButton, useVoucher } from "./_shared"
import { Barcode, ExpiryMeta, MerchantLogo, QR, VoucherBanner, VoucherRow } from "./_parts"
import { StoresPreview, Terms } from "./_redeem"
import css from "./voucher.module.css"

function StateArt({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={72} height={72} className={css.statusArt} />
}

const TABS = [{ value: "active", label: "Còn hạn" }, { value: "done", label: "Đã dùng · Hết hạn" }]

export function Mine() {
  const { owned, redeems, back, push } = useVoucher()
  const [tab, setTab] = React.useState("active")
  const pending = redeems.filter(r => r.status === "pending").length
  /* Soonest expiry first so the voucher about to lapse is on top; "không hết hạn" last. */
  const list = owned.filter(o => tab === "active" ? o.status === "active" : o.status !== "active")
    .sort((a, b) => tab === "active" ? (daysLeft(a.expiry) ?? 1e9) - (daysLeft(b.expiry) ?? 1e9) : 0)
  return <HistoryFrame title="Voucher của tôi" scenarioId="voucher-mine" onBack={back} className={css.fit}
    trailing={<span className="relative"><Button variant="secondary" motion="none" size="32" className={h.iconButton} aria-label={pending ? `Voucher đang xử lý, ${pending} voucher` : "Voucher đang xử lý"} onClick={() => push({ screen: "pending" })}><Icon icon={Clock01Icon} size={22} /></Button>{pending > 0 && <BadgeIndicator type="dot" outline className="absolute right-[var(--vp-space-item-gap-compact)] top-[var(--vp-space-item-gap-compact)] bg-foreground-danger" />}</span>}
    tabs={<Tab className={h.tabs} variant="primary" size="40" activeTab={tab} onTabChange={setTab} tabs={TABS} />}>
    {list.length ? <div className={`${css.pad} ${css.stack} pt-[var(--vp-space-card-padding)] pb-[var(--vp-layout-clearance-action)]`}>
      {list.map(o => { const v = voucherOf(o.voucherId); return v ? <VoucherRow key={o.code} voucher={v} dim={o.status !== "active"} meta={<ExpiryMeta owned={o} />} onPress={() => push({ screen: "owned", code: o.code })} trailing={<Icon icon={ArrowRight01Icon} size={20} className="shrink-0 text-foreground-secondary" aria-hidden />} /> : null })}
    </div> : <div className={css.empty}>{tab === "active"
      ? <EmptyState emptyKind="vouchers-empty" title="Chưa có voucher còn hạn" description="Dùng VPoint đổi voucher của các thương hiệu Vingroup." actionLabel="Đổi ưu đãi" actionProps={{ onClick: back }} />
      : <EmptyState emptyKind="vouchers-empty" title="Chưa có voucher đã dùng" description="Voucher đã dùng hoặc hết hạn sẽ hiển thị tại đây." />}</div>}
  </HistoryFrame>
}

/** Owned voucher: the code the cashier scans, or "Sử dụng voucher" to scan the store's QR (v1 05-04…05-07). */
export function OwnedDetail({ code }: { code: string }) {
  const { owned, back, push, toast, support } = useVoucher()
  const o = owned.find(x => x.code === code)
  const v = o && voucherOf(o.voucherId)
  if (!o || !v) return null
  const brand = brandOf(v.brandId)
  const active = o.status === "active"
  /* v1 STAGING 13-08: the same banner and header behaviour as Chi tiết voucher (Phone heroBanner), then the code card over it. */
  return <Phone title={v.title} onBack={back} scenarioId="voucher-owned" heroBanner={<VoucherBanner voucher={v} />}
    footer={active ? <Footer label="Sử dụng voucher" onAction={() => push({ screen: "scan", code })} /> : undefined}>
    <div className={cn(css.pad, css.detailStack)}>
      <div className={cn(css.card, css.code, css.detailCard, !active && css.inactive)} data-voucher-summary>
        <MerchantLogo brand={brand} />
        <h1 data-phone-title-anchor>{v.title}</h1>
        <span className={cn(css.meta, "justify-center mt-0")}><ExpiryMeta owned={o} /></span>
        <div className={css.cut} aria-hidden />
        <Barcode value={o.code} />
        <QR value={o.code} />
        <span className={css.codeText}>{o.code}{active && <CopyButton text={o.code} label="mã voucher" onDone={toast} />}</span>
        {active && <p className={css.note}>Đưa mã cho nhân viên thu ngân, hoặc bấm Sử dụng voucher để quét mã QR tại quầy.</p>}
      </div>
      {o.status === "used" && <InformMessage hierarchy="success" icon={<Icon icon={InformationCircleIcon} size={20} />} body={`Đã dùng ngày ${o.usedAt}${o.usedStore ? ` tại ${o.usedStore}` : ""}.`} />}
      {o.status === "expired" && <InformMessage hierarchy="secondary" icon={<Icon icon={InformationCircleIcon} size={20} />} body={`Voucher đã hết hạn ngày ${o.expiry}. VPoint đã dùng để đổi không được hoàn lại.`} />}
      {/* Same stacked cards as Chi tiết voucher (production IMG_4385). */}
      <StoresPreview voucher={v} onAll={() => push({ screen: "stores", id: v.id })} />
      <Terms voucher={v} />
      {/* v1 05-05 "Yêu cầu hỗ trợ" — reference code + hotline/email live in one sheet. */}
      <div className={cn(css.card, css.rowCard)}>
        <ItemListItem prefixType="icon" prefix={<Icon icon={HeadphonesIcon} size={22} />} label="Yêu cầu hỗ trợ" sublabel={`Mã tham chiếu ${o.ref}`} showChevron onPress={() => support(o.ref)} />
      </div>
    </div>
  </Phone>
}

/* Prototype stand-in for the store QR the camera would read. */
const SCANNED_STORE: Record<string, string> = { winmart: "WinMart Times City", vinwonders: "VinKE & Thủy cung Times City", xanhsm: "Xanh SM", vinbus: "VinBus tuyến E01", vinpearl: "Vinpearl Resort Nha Trang", vinmec: "Vinmec Times City", vincom: "Vincom Times City" }

/** v1 05-06 camera permission → 05-07 scan → confirm use → used. */
export function Scan({ code }: { code: string }) {
  const { owned, back, reset, markUsed, toast } = useVoucher()
  const [step, setStep] = React.useState<"permission" | "scan" | "confirm">("permission")
  const [busy, setBusy] = React.useState(false)
  const o = owned.find(x => x.code === code)
  const v = o && voucherOf(o.voucherId)
  if (!o || !v) return null
  const store = SCANNED_STORE[v.brandId] ?? brandOf(v.brandId).name
  const use = () => {
    if (busy) return
    setBusy(true)
    setTimeout(() => { markUsed(code, store); toast("Đã dùng voucher"); reset([{ screen: "explore" }, { screen: "mine" }, { screen: "owned", code }]) }, 900)
  }
  const overlay = step === "permission" ? <Notice title="Cho phép truy cập máy ảnh" description="VinClub cần quyền truy cập máy ảnh để quét mã QR tại quầy." action="Tiếp tục" secondary="Để sau" onAction={() => setStep("scan")} onClose={back} />
    : step === "confirm" ? <Sheet title="Xác nhận dùng voucher" onClose={() => !busy && setStep("scan")}>
      <VoucherRow voucher={v} meta={<span>{store}</span>} />
      <p className="[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">Sau khi xác nhận, voucher được đánh dấu đã dùng và không thể dùng lại.</p>
      <div className="flex gap-[var(--vp-space-inline-lg)]"><Button className="flex-1" variant="secondary" disabled={busy} onClick={() => setStep("scan")}>Hủy</Button><Button className="flex-1" isLoading={busy} onClick={use}>Xác nhận dùng</Button></div>
    </Sheet> : undefined
  return <Phone title="Quét mã tại quầy" subtitle={v.title} onBack={back} scenarioId="voucher-scan" overlay={overlay}
    footer={<Footer label="Đã quét mã của cửa hàng" onAction={() => setStep("confirm")} />}>
    <div className={`${css.pad} ${css.stack} pt-[var(--vp-space-card-padding)]`}>
      <div className={css.scan} role="img" aria-label="Khung quét mã QR"><Icon icon={QrCodeIcon} size={150} strokeWidth={1} aria-hidden />{step === "scan" && <span className={css.scanLine} aria-hidden />}</div>
      <p className="[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">Đưa mã QR của cửa hàng vào trong khung. Voucher chỉ được dùng tại cửa hàng áp dụng.</p>
      <ItemListItem prefixType="icon" prefix={<Icon icon={ScanIcon} size={22} />} label="Không quét được?" sublabel="Đưa mã voucher cho thu ngân" showChevron onPress={back} />
    </div>
  </Phone>
}

/** v1 05-10 PendingVoucher. */
export function Pending() {
  const { redeems, back } = useVoucher()
  const list = redeems.filter(r => r.status === "pending")
  return <Phone title="Voucher đang xử lý" onBack={back} scenarioId="voucher-pending">
    {list.length ? <div className={`${css.pad} ${css.stack} pt-[var(--vp-space-card-padding)]`}>
      <InformMessage hierarchy="primary" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Voucher sẽ chuyển vào Voucher của tôi khi giao dịch hoàn tất. Bạn không cần đổi lại." />
      {list.map(r => { const v = voucherOf(r.voucherId); return v ? <VoucherRow key={r.id} voucher={v} meta={<><Badge variant="info">Đang xử lý</Badge><span>{r.time} • {r.date}</span></>} /> : null })}
    </div> : <div className={css.empty}><EmptyState emptyKind="pending-empty" title="Không có voucher đang xử lý" description="Giao dịch đổi voucher chưa hoàn tất sẽ hiển thị tại đây." /></div>}
  </Phone>
}

