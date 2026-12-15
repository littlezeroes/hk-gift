"use client"
/* Voucher building blocks shared by the Đổi ưu đãi screens. */
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Location01Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import QRCode from "qrcode"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { AREAS, DEFAULT_BANNER, DEFAULT_THUMB, STATE_ART, bannerOf, brandOf, countInArea, daysLeft, fold, formatPoints, priceLabel, thumbOf, type Area, type Brand, type Owned, type Voucher } from "./_data"
import { Coin, useVoucher } from "./_shared"
import css from "./voucher.module.css"

export function BrandLogo({ brand, size = 20 }: { brand: Brand; size?: number }) {
  return <span className={css.logo} style={{ width: size, height: size }} aria-hidden>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {brand.logo ? <img src={brand.logo} alt="" decoding="async" /> : <b className={css.logoFallback}>{brand.name[0]}</b>}
  </span>
}

/** A voucher's own image (detail banner or card thumbnail) over its v1 default: no image from the API, or one that fails to
    load, shows the default instead. */
function useVoucherImage(own: string | null, fallback: string) {
  const [failed, setFailed] = React.useState(false)
  React.useEffect(() => setFailed(false), [own])
  const image = Boolean(own) && !failed
  return { image, src: image ? own! : fallback, onError: image ? () => setFailed(true) : undefined }
}

/** v1 VoucherDetail banner (STAGING 13-01, 13-08, 13-09, 13-11; production screenshot of Chi tiết voucher): the voucher's key
    visual at 16:9, drawn as the Phone backdrop so it fills the status bar and header. A voucher without a banner, or one whose
    image fails to load, shows the v1 default banner. Children (the sold-out flag) sit on top. */
export function VoucherBanner({ voucher, children }: { voucher: Voucher; children?: React.ReactNode }) {
  const { image, src, onError } = useVoucherImage(bannerOf(voucher), DEFAULT_BANNER)
  return <div className={css.banner} data-voucher-banner={image ? "image" : "default"}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt="" decoding="async" onError={onError} />
    {children}
  </div>
}

/** The voucher's square thumbnail — the one picture of a voucher in every small slot (user 2026-12-07 "the voucher thumbnails
    should be consistent everywhere"): grid card, list rows, confirm summary, compact detail. The slot class sets size and corners;
    a voucher without a thumbnail, or one that fails to load, shows DEFAULT_THUMB. Children (the sold-out flag) sit on top. */
export function VoucherThumb({ voucher, className, children }: { voucher: Voucher; className: string; children?: React.ReactNode }) {
  const { image, src, onError } = useVoucherImage(thumbOf(voucher), DEFAULT_THUMB)
  return <span className={className} data-voucher-thumb={image ? "image" : "default"}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={src} alt="" loading="lazy" decoding="async" onError={onError} />
    {children}
  </span>
}

/** v1 merchant thumbnail: the brand logo drawn flat, as in production (no round tile). Full size on the detail card; `small` is
    the mark before the brand name on the voucher card (production All vouchers), decorative there because the name follows. */
export function MerchantLogo({ brand, small = false }: { brand: Brand; small?: boolean }) {
  return <span className={small ? css.merchantMark : css.merchantLogo} data-voucher-logo aria-hidden={small || undefined}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {brand.logo ? <img src={brand.logo} alt={small ? "" : brand.name} decoding="async" /> : <BrandLogo brand={brand} size={small ? 16 : 40} />}
  </span>
}

export function Price({ voucher }: { voucher: Voucher }) {
  if (voucher.cost === 0) return <span className={`${css.price} ${css.free}`}>Miễn phí</span>
  return <span className={css.price}><Coin size={16} />{formatPoints(voucher.cost)}{voucher.listCost ? <s aria-label={`giá gốc ${formatPoints(voucher.listCost)}`}>{formatPoints(voucher.listCost)}</s> : null}</span>
}

/** Brand / category logo tile — one component for the Đổi ưu đãi rail, Thương hiệu grid and search suggestions. */
export function LogoTile({ art, label, onPress, rail = false }: { art: React.ReactNode; label: string; onPress: () => void; rail?: boolean }) {
  // dls-allow: raw-button — logo tile (56 logo + 12px caption, v1 12-01/12-05); DLS has no icon-tile component
  return <button type="button" role={rail ? "listitem" : undefined} className={rail ? css.railItem : css.tile} onClick={onPress}>{art}<span>{label}</span></button>
}

/** v1 12-01 grid card, laid out as production "All vouchers": the voucher's square thumbnail inset in the card, a ticket cut,
    then logo + brand, title and price. Sold out shows on the card itself (v1 STG-A01 only failed at the server). */
export function VoucherCard({ voucher, onPress }: { voucher: Voucher; onPress: () => void }) {
  const brand = brandOf(voucher.brandId)
  // dls-allow: raw-button — voucher grid card (thumbnail + ticket cut + brand + title + price, production All vouchers); no DLS product card
  return <button type="button" className={css.vcard} onClick={onPress} data-sold-out={voucher.soldOut || undefined}
    aria-label={`${voucher.title}, ${brand.name}, ${voucher.cost ? `${formatPoints(voucher.cost)} VPoint` : "miễn phí"}${voucher.soldOut ? ", đã hết lượt đổi" : ""}`}>
    <VoucherThumb voucher={voucher} className={css.art}>{voucher.soldOut && <span className={css.flag}>Hết lượt</span>}</VoucherThumb>
    <span className={`${css.cut} ${css.cardCut}`} aria-hidden />
    <span className={css.vbody}>
      <span className={css.brand}><MerchantLogo brand={brand} small /><span>{brand.name}</span></span>
      <span className={css.title}>{voucher.title}</span>
      <Price voucher={voucher} />
    </span>
  </button>
}

export function VoucherGrid({ list, onOpen }: { list: Voucher[]; onOpen: (id: string) => void }) {
  return <div className={css.grid}>{list.map(v => <VoucherCard key={v.id} voucher={v} onPress={() => onOpen(v.id)} />)}</div>
}

/** Compact row: search results, Voucher của tôi, đang xử lý. */
export function VoucherRow({ voucher, meta, trailing, dim, onPress }: { voucher: Voucher; meta?: React.ReactNode; trailing?: React.ReactNode; dim?: boolean; onPress?: () => void }) {
  const brand = brandOf(voucher.brandId)
  const Tag = onPress ? "button" : "div"
  return <Tag type={onPress ? "button" : undefined} className={css.vrow} onClick={onPress} data-dim={dim || undefined}>
    <VoucherThumb voucher={voucher} className={css.thumb} />
    <span className={css.vrowBody}>
      <span className={css.brand}><span>{brand.name}</span></span>
      <span className={css.title}>{voucher.title}</span>
      {meta && <span className={css.meta}>{meta}</span>}
    </span>
    {trailing}
  </Tag>
}

/** Expiry line for an owned voucher: "HSD 14/11/2026" + a warning badge in the last 7 days. */
export function ExpiryMeta({ owned }: { owned: Owned }) {
  if (owned.status === "used") return <><Badge>Đã dùng</Badge><span>{owned.usedAt}</span></>
  if (owned.status === "expired") return <><Badge>Hết hạn</Badge><span>{owned.expiry}</span></>
  const left = daysLeft(owned.expiry)
  if (left === null) return <span>Không hết hạn sử dụng</span>
  return <>{left <= 7 && <Badge variant="warning">{left <= 0 ? "Hết hạn hôm nay" : `Còn ${left} ngày`}</Badge>}<span>HSD {owned.expiry}</span></>
}

export function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return <div className={css.head}><h2>{title}</h2>{children}</div>
}

/** Head of every voucher / store list: title + the location filter, pinned while the list scrolls. */
export function ListHead({ title }: { title: string }) {
  return <div className={`${css.head} ${css.sticky}`}><h2>{title}</h2><AreaChip /></div>
}

/** Nothing in the chosen province (but there is elsewhere). */
export function AreaEmpty({ title, description }: { title?: string; description?: string }) {
  const { area, setArea } = useVoucher()
  return <div className={css.empty}><EmptyState emptyKind="vouchers-empty" title={title ?? `Chưa có ưu đãi tại ${area}`} description={description ?? "Thử chọn địa điểm khác hoặc xem ưu đãi trên toàn quốc."} actionLabel="Xem trên toàn quốc" actionProps={{ onClick: () => setArea("Toàn quốc") }} /></div>
}
function StateArt() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={STATE_ART.empty} alt="" width={72} height={72} className={css.statusArt} />
}

/** v1 12-03 "Địa điểm áp dụng" — one location for the whole flow (voucher lists, search, stores). */
export function AreaChip() {
  const { area } = useVoucher()
  const [open, setOpen] = React.useState(false)
  return <>
    <Chip size="sm" variant="outline" icon={<HugeiconsIcon icon={Location01Icon} size={14} />} onPress={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Địa điểm áp dụng: ${area}. Đổi địa điểm`}>
      <span className="flex items-center gap-[var(--vp-space-detail-gap)]">{area}<HugeiconsIcon icon={ArrowDown01Icon} size={14} aria-hidden /></span>
    </Chip>
    {open && <AreaSheet onClose={() => setOpen(false)} />}
  </>
}

function AreaSheet({ onClose }: { onClose: () => void }) {
  const { area, setArea } = useVoucher()
  const [query, setQuery] = React.useState("")
  const list = AREAS.filter(a => fold(a).includes(fold(query.trim())))
  const pick = (a: Area) => { setArea(a); onClose() }
  return <Sheet title="Địa điểm áp dụng" onClose={onClose}>
    <SearchBar value={query} onChange={setQuery} placeholder="Tìm tỉnh, thành phố" aria-label="Tìm tỉnh, thành phố" />
    <div className="flex flex-col" role="listbox" aria-label="Tỉnh, thành phố">
      {list.length ? list.map(a => <ItemListItem key={a} label={a} sublabel={`${countInArea(a)} ưu đãi`} divider onPress={() => pick(a)} suffix={a === area ? <HugeiconsIcon icon={Tick02Icon} size={20} aria-label="Đang chọn" /> : undefined} />)
        : <p className="py-[var(--vp-space-stack-lg)] vp-type-body-m text-foreground-secondary">Không tìm thấy “{query}”</p>}
    </div>
  </Sheet>
}

/* Code 39 (v1 05-04 shows a barcode above the QR). Full A–Z / 0–9 table: 9 elements, 1 = wide. */
const CODE39: Record<string, string> = {
  "0": "000110100", "1": "100100001", "2": "001100001", "3": "101100000", "4": "000110001", "5": "100110000", "6": "001110000", "7": "000100101", "8": "100100100", "9": "001100100",
  A: "100001001", B: "001001001", C: "101001000", D: "000011001", E: "100011000", F: "001011000", G: "000001101", H: "100001100", I: "001001100", J: "000011100",
  K: "100000011", L: "001000011", M: "101000010", N: "000010011", O: "100010010", P: "001010010", Q: "000000111", R: "100000110", S: "001000110", T: "000010110",
  U: "110000001", V: "011000001", W: "111000000", X: "010010001", Y: "110010000", Z: "011010000", "*": "010010100",
}
export function Barcode({ value }: { value: string }) {
  let x = 0
  const bars: React.ReactNode[] = []
  for (const [ci, c] of [...`*${value.toUpperCase()}*`].entries()) {
    const pattern = CODE39[c]
    if (!pattern) continue
    for (const [i, bit] of [...pattern].entries()) { const w = bit === "1" ? 3 : 1; if (i % 2 === 0) bars.push(<rect key={`${ci}-${i}`} x={x} width={w} height={56} />); x += w }
    x += 1
  }
  return <svg viewBox={`0 0 ${x} 56`} preserveAspectRatio="none" className={css.barcode} fill="currentColor" role="img" aria-label={`Mã vạch ${value}`}>{bars}</svg>
}

export function QR({ value }: { value: string }) {
  const [svg, setSvg] = React.useState("")
  React.useEffect(() => {
    let alive = true
    QRCode.toString(value, { type: "svg", margin: 0, errorCorrectionLevel: "M" }).then(s => { if (alive) setSvg(s) }).catch(() => {})
    return () => { alive = false }
  }, [value])
  return <div className={css.qr} role="img" aria-label={`Mã QR ${value}`} dangerouslySetInnerHTML={{ __html: svg }} />
}

export { formatPoints, priceLabel }
