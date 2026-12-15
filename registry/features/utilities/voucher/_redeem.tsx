"use client"
/* Đổi: Chi tiết voucher (v1 13-01, 13-11) · Cửa hàng áp dụng (13-02) · Kiểm tra thông tin (13-03) · xác thực (13-04) · kết quả (13-06, 13-07).
   v1 fixes: sold out is visible before PIN (STG-A01); the store list can fail and retry without losing the detail (13-11). */
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { ArrowRight02Icon, InformationCircleIcon, Location01Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import {ImageFrame} from "@vsp/design-system/components/composite/image-frame/image-frame"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { Phone, Footer, DetailsRows } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { HistoryFrame, historyStyles as h } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import { TransactionCheck } from "@core-app/(vsp)/core-wallet/_transaction-check"
import { PaymentAuthentication } from "@core-app/(vsp)/core-wallet/_payment-authentication"
import { STATE_ART, brandOf, fold, formatPoints, storeInArea, voucherOf, type Voucher } from "./_data"
import { Coin, CopyButton, useVoucher } from "./_shared"
import { AreaEmpty, ListHead, MerchantLogo, VoucherBanner, VoucherThumb } from "./_parts"
import css from "./voucher.module.css"

function BigPrice({ voucher }: { voucher: Voucher }) {
  if (voucher.cost === 0) return <p className={cn(css.bigPrice, css.free)} data-voucher-price><span data-voucher-price-value>Miễn phí</span></p>
  /* Production Chi tiết voucher: coin + number, no unit label (the coin is the unit; screen readers still hear "VPoint").
     v1 13-11: a discounted voucher shows its price in red with the list price struck through. */
  return <p className={css.bigPrice} data-voucher-price><Coin size={20} /><span className={voucher.listCost ? css.sale : undefined} data-voucher-price-value>{formatPoints(voucher.cost)}</span><span className="sr-only"> VPoint</span>{voucher.listCost ? <s>{formatPoints(voucher.listCost)}</s> : null}</p>
}

/** Production Chi tiết voucher (IMG_4385): each block below the summary is its own card with the heading inside
    ("Eligible stores (15) · View all →", "Term of Use"); both headings and both bodies share one type scale. */
function DetailSection({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return <section className={cn(css.card, css.detailSection)} aria-label={title}>
    <div className={css.detailSectionHead}><h2>{title}</h2>{action}</div>
    {children}
  </section>
}

/** Store preview: names only, at the terms' small type (user 2026-12-08 "Cửa hàng áp dụng typo similar to Điều khoản sử dụng,
    smaller scale"); the full list with addresses is one tap away. */
export function StoresPreview({ voucher, onAll }: { voucher: Voucher; onAll: () => void }) {
  const { area } = useVoucher()
  const [failed, setFailed] = React.useState(!!voucher.storesError)
  const [loading, setLoading] = React.useState(false)
  const retry = () => { setLoading(true); setTimeout(() => { setLoading(false); setFailed(false) }, 700) }
  if (voucher.stores === "all") return <DetailSection title="Cửa hàng áp dụng"><ul className={css.storeList}><li>Tất cả chi nhánh trên toàn quốc</li></ul></DetailSection>
  const count = voucher.storeCount ?? voucher.stores.length
  return <DetailSection title={`Cửa hàng áp dụng (${count})`}
    action={!failed && !loading && <TextButton size="20" rightIcon={<Icon icon={ArrowRight02Icon} size={16} />} onClick={onAll}>Xem tất cả</TextButton>}>
    {loading ? <div className={css.storeList} role="status" aria-label="Đang tải cửa hàng"><Skeleton width="60%" /><Skeleton width="85%" /><Skeleton width="50%" /></div>
      : failed ? <div className={css.detailSectionBody}><InformMessage hierarchy="error" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Không thể tải danh sách cửa hàng. Vui lòng thử lại." actionLabel="Thử lại" onAction={retry} /></div>
      : <ul className={css.storeList}>{[...voucher.stores].sort((a, b) => Number(storeInArea(b, area)) - Number(storeInArea(a, area))).slice(0, 3).map(s => <li key={s.name}>{s.name}</li>)}</ul>}
  </DetailSection>
}

/** Production "Term of Use": numbered, the number running inline with the text. */
export function Terms({ voucher }: { voucher: Voucher }) {
  return <DetailSection title="Điều khoản sử dụng"><ol className={css.terms}>{voucher.terms.map(t => <li key={t}>{t}</li>)}</ol></DetailSection>
}

export function VoucherDetail({ id }: { id: string }) {
  const { back, push, available, topup } = useVoucher()
  const v = voucherOf(id)
  if (!v) return null
  const brand = brandOf(v.brandId)
  const short = Math.max(0, v.cost - available)
  const footer = v.soldOut ? <Footer label="Đã hết lượt đổi" disabled />
    : short ? <Footer label="Nạp thêm VPoint" onAction={topup} />
    : <Footer label="Đổi voucher" onAction={() => push({ screen: "confirm", id: v.id })} />
  const flag = v.soldOut && <span className={css.flag}>Hết lượt</span>
  const notice = v.soldOut ? <InformMessage hierarchy="warning" icon={<Icon icon={InformationCircleIcon} size={20} />} body={`Voucher này đã hết lượt đổi. Bạn có thể chọn ưu đãi khác của ${brand.name}.`} actionLabel={`Xem ưu đãi ${brand.name}`} onAction={() => push({ screen: "brand", id: brand.id })} />
    : short > 0 ? <InformMessage hierarchy="secondary" icon={<Icon icon={InformationCircleIcon} size={20} />} body={`Bạn cần thêm ${formatPoints(short)} VPoint để đổi voucher này.`} /> : null
  /* One layout everywhere, Mua sắm included (user 2026-12-08: production IMG_4385). v1 STAGING 13-01 / 13-09 / 13-11, production
     and the 04/12 recording: the banner runs under the status bar and header (Phone heroBanner: no title, round back); the
     summary card (logo, title, price) rides over its lower edge, then the stores and terms cards, 16 apart. Once the title
     scrolls under the header, the header turns solid with the voucher name. */
  return <Phone title={v.title} subtitle={`VPoint khả dụng ${formatPoints(available)}`} onBack={back} scenarioId="voucher-detail" footer={footer}
    heroBanner={<VoucherBanner voucher={v}>{flag}</VoucherBanner>}>
    <div className={cn(css.pad, css.detailStack)}>
      <div className={cn(css.card, css.code, css.detailCard)} data-voucher-summary>
        <MerchantLogo brand={brand} />
        <h1 data-phone-title-anchor>{v.title}</h1>
        <BigPrice voucher={v} />
      </div>
      {notice}
      <StoresPreview voucher={v} onAll={() => push({ screen: "stores", id: v.id })} />
      <Terms voucher={v} />
    </div>
  </Phone>
}

/** v1 13-02 AvailableStore: search by name or address. */
export function Stores({ id }: { id: string }) {
  const { back, area } = useVoucher()
  const v = voucherOf(id)
  const [query, setQuery] = React.useState("")
  if (!v || v.stores === "all") return null
  const q = fold(query.trim())
  const here = v.stores.filter(s => storeInArea(s, area))
  const list = here.filter(s => fold(`${s.name} ${s.address}`).includes(q))
  return <Phone title="Cửa hàng áp dụng" subtitle={`${brandOf(v.brandId).name} · ${v.storeCount ?? v.stores.length} cửa hàng`} onBack={back} scenarioId="voucher-stores">
    <div className={css.searchBar}><SearchBar value={query} onChange={setQuery} placeholder="Nhập tên hoặc địa chỉ" aria-label="Tìm cửa hàng theo tên hoặc địa chỉ" /></div>
    <ListHead title={`${list.length} cửa hàng`} />
    {list.length ? <div className={`${css.pad} pb-[var(--vp-space-section-gap)]`}>{list.map(s => <ItemListItem key={s.name} divider prefixType="icon" prefix={<Icon icon={Location01Icon} size={22} />} label={s.name} sublabel={s.address} />)}</div>
      : !here.length ? <AreaEmpty title={`Chưa có cửa hàng tại ${area}`} description={`Voucher áp dụng tại ${v.stores.length} cửa hàng ở địa điểm khác.`} />
      : <div className={css.empty}><EmptyState emptyKind="search" title="Không tìm thấy cửa hàng" description={`Không có cửa hàng nào khớp với “${query.trim()}”.`} /></div>}
  </Phone>
}

/** v1 13-03 Kiểm tra thông tin → 13-04 xác thực. Fee and total read the same as v1 ("Phí: Miễn phí", "Tổng cộng"). */
export function Confirm({ id }: { id: string }) {
  const { back, available, redeem, reset, forcedOutcome, reviewState } = useVoucher()
  const [auth, setAuth] = React.useState(reviewState === "auth")
  const v = voucherOf(id)
  if (!v) return null
  const brand = brandOf(v.brandId)
  const finish = () => {
    const r = redeem(v.id, v.cost, forcedOutcome ?? "success")
    reset([{ screen: "explore" }, { screen: "result", id: r.id }])
  }
  return <Phone title="Xác nhận đổi voucher" onBack={back} scenarioId="voucher-confirm"
    overlay={auth ? <PaymentAuthentication amount={`${formatPoints(v.cost)} VPoint`} recipient={`Đổi ${v.title}`} onBack={() => setAuth(false)} onComplete={finish} /> : undefined}
    footer={<Footer label="Xác nhận" onAction={() => setAuth(true)} />}>
    <div className={`${css.pad} ${css.stack} pt-[var(--vp-space-card-padding)]`}>
      <div className={cn(css.card, css.cardPad, "flex flex-col gap-[var(--vp-space-stack-lg)]")}>
        <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
          <VoucherThumb voucher={v} className={css.thumb} />
          <span className="flex min-w-0 flex-col gap-[var(--vp-space-detail-gap)]"><span className={css.brand}><span>{brand.name}</span></span><span className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">{v.title}</span></span>
        </div>
        <div className="border-t border-border" />
        <DetailsRows rows={[
          { label: "Số lượng", value: "1" },
          { label: "Giá đổi", value: v.cost ? `${formatPoints(v.cost)} VPoint` : "Miễn phí" },
          { label: "Phí", value: "Miễn phí" },
        ]} />
        <div className="flex items-center justify-between gap-[var(--vp-space-item-gap)] border-t border-border pt-[var(--vp-space-stack-lg)]">
          <span className="[font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)]">Tổng VPoint</span>
          <span className="flex items-center gap-[var(--vp-space-inline-sm)] [font-family:var(--vp-type-title-l-family)] [font-size:var(--vp-type-title-l-size)] [line-height:var(--vp-type-title-l-line-height)] [font-weight:var(--vp-type-title-l-weight)] [letter-spacing:var(--vp-type-title-l-letter-spacing)] tabular-nums"><Coin size={20} />{formatPoints(v.cost)}</span>
        </div>
      </div>
      <div className={cn(css.card, css.cardPad)}>
        <DetailsRows rows={[
          { label: "VPoint khả dụng", value: formatPoints(available) },
          { label: "Còn lại sau khi đổi", value: formatPoints(available - v.cost) },
        ]} />
      </div>
      <p className={css.note}>Voucher đã đổi không thể hoàn lại VPoint. Voucher sẽ nằm trong mục Voucher của tôi.</p>
    </div>
  </Phone>
}

const STATUS = { success: "Thành công", pending: "Đang xử lý", failed: "Thất bại" } as const

/** Result after redeem: same layout as VPoint's Kết quả giao dịch; back is not offered (the VPoint is spent). */
export function RedeemResult({ id }: { id: string }) {
  const { redeems, available, reset, toast, support } = useVoucher()
  const r = redeems.find(x => x.id === id)
  const v = r && voucherOf(r.voucherId)
  if (!r || !v) return null
  const heading = r.status === "success" ? "Đổi voucher thành công" : r.status === "pending" ? "Giao dịch đang xử lý" : "Đổi voucher không thành công" // dls-allow: receipt-shared — tiêu đề truyền vào receipt chung (statusTitle)
  const home = () => reset([{ screen: "explore" }])
  const footer = r.status === "success" ? <><Button variant="secondary" motion="none" onClick={home}>Đổi thêm</Button><Button motion="none" onClick={() => reset([{ screen: "explore" }, { screen: "mine" }, { screen: "owned", code: r.code! }])}>Xem voucher</Button></>
    : r.status === "pending" ? <><Button variant="secondary" motion="none" onClick={() => reset([{ screen: "explore" }, { screen: "pending" }])}>Xem trạng thái</Button><Button motion="none" onClick={home}>Về Đổi ưu đãi</Button></>
    : <><Button variant="secondary" motion="none" onClick={home}>Đóng</Button><Button motion="none" onClick={() => reset([{ screen: "explore" }, { screen: "brand", id: v.brandId }])}>Xem ưu đãi khác</Button></>
  return <HistoryFrame detail hideBack title="Kết quả" scenarioId="voucher-result" onBack={home} className={css.fit} footer={<div className={h.filterActions}>{footer}</div>}>
    <div className={h.detailStatus}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <ImageFrame src={r.status === "success" ? STATE_ART.success : r.status === "pending" ? STATE_ART.pending : STATE_ART.failed} fallbackSrc={STATE_ART.empty} ratio="square" className="!size-[56px] !bg-transparent"/>
      <h2>{heading}</h2>
      <p className={cn(h.detailAmount, r.status === "success" ? "text-foreground" : "text-foreground-tertiary")}>{r.status === "failed" ? "" : "−"}{formatPoints(r.cost)} <small>VPoint</small></p>
      <span>{r.status === "success" ? <TransactionCheck size={16} /> : <Icon icon={InformationCircleIcon} size={16} />}{STATUS[r.status]}</span>
    </div>
    {r.status !== "success" && <div className={cn(h.detailInform, r.status === "pending" ? "bg-info-subtle" : "bg-danger-subtle text-foreground-danger")}><Icon icon={InformationCircleIcon} size={20} />
      {/* v1 13-06 copy; failed = the pool ran out between check and PIN (OUT_OF_STOCK / VOUCHER_POOL_EXHAUSTED). */}
      <p>{r.status === "pending" ? "Yêu cầu đổi đã được ghi nhận. Quá trình xử lý có thể diễn ra trong ít phút. Bạn không cần thao tác lại để tránh trùng lặp giao dịch. Chúng tôi sẽ gửi thông báo ngay khi giao dịch thành công." : "Voucher vừa hết lượt đổi. VPoint của bạn chưa bị trừ."}</p></div>}
    <div className={h.detailCard}>
      <div className={h.metadataRow}><span>Voucher</span><strong className="text-right">{v.title}</strong></div>
      <div className={h.metadataRow}><span>Thương hiệu</span><strong>{brandOf(v.brandId).name}</strong></div>
      <div className={h.metadataRow}><span>Mã giao dịch</span><strong className="break-all">{r.id}</strong><CopyButton text={r.id} label="mã giao dịch" onDone={toast} /></div>
      <div className={h.metadataRow}><span>Thời gian</span><strong>{r.time} • {r.date}</strong></div>
      {r.status === "success" && <div className={h.metadataRow}><span>VPoint còn lại</span><strong>{formatPoints(available)}</strong></div>}
    </div>
    {r.status !== "success" && <div className={cn(h.detailCard, h.supportCard)}><ItemListItem className={h.support} label="Gửi yêu cầu hỗ trợ" prefixType="icon" prefix={<Icon icon={InformationCircleIcon} size={22} />} showChevron onPress={() => support(r.id)} /></div>}
  </HistoryFrame>
}
