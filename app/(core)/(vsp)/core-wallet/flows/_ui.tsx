"use client"

import { useEarnServiceIcon } from "@core-app/(vsp)/sinhloi/earn-service-icon"
import * as React from "react"
import { WalletLogo } from "../_wallet-logo"
import { VINPAY_GLASS_BLACK_DISC } from "@registry/blocks/wallet-card/wallet-logo"
import { useBrand } from "@core/components/providers/brand-provider"
import { Icon as HugeiconsIcon } from "@vsp/design-system/components/base/icon/icon"
import { ImageArtwork } from "@vsp/design-system/components/composite/image-frame/artwork-shape"
import { ClipboardPasteIcon, QrCodeIcon, Store01Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletPageHeader } from "../_page-header"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { CW } from "../_style"
import { AddLinkedBankRow, BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import layout from "./money-screen.module.css"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { MethodCards } from "@vsp/design-system/components/composite/payment-sources/payment-sources"
import { PayHeader, PayCta, PayHomeBar, InfoSheet, PayTotal } from "../_parts"
import css from "./flows.module.css"
import hero from "@registry/blocks/phone-frame/hero.module.css"
import { usePhoneOverlayFocus } from "./_overlay-focus"
import { useHeroScroll } from "./_hero-scroll"
import { TitleChoice } from "./_title-choice"
import { WalletBackground } from "../_background"
import { cn } from "@core/lib/utils"
import { lastDigits, money, purposeTitle, SOURCES, sourceOptions, totalOf, valueOf, type Draft, type Source } from "./_model"

/** Tên ví theo brand: GreenSM = "V-Smart", VinClub / VSP = "VinPay" (Huy 08/12 "GSM thì phải hiện GSM"; reviewer QD 23/11). */
export { walletName, useWalletName, earnName, useEarnName, brandText, useBrandText } from "../_brand-name"
import { useWalletName, useEarnName } from "../_brand-name"

export function Identity({ name, bank = false, bankName, merchant = false, size = "default", flag }: { name: string; bank?: boolean; bankName?: string; merchant?: boolean; size?: "default" | "sm" | "lg"; /** Cờ quốc gia ở góc logo (merchant nước ngoài, vd. "laos"). */ flag?: string }) {
  const [brand] = useBrand()
  const earn = name === "VinPay Earn"
  const earnIcon = useEarnServiceIcon()
  const logo = bank || name === "VinPay" || earn || merchant
  /* user 2026-11-19 "logo opacity black hoặc light theo background, cái nền trắng": logo merchant không có đĩa trắng — nền là màu chữ
     của header pha trong (trắng mờ trên nền tối, đen mờ trên nền sáng). */
  /* Huy 10/12 "icon xấu và nhỏ" (header màn số tiền mới): merchant cũng nằm ô tròn nền trắng viền Border như ảnh bên nhận khác (luật 26/11), không còn đĩa xám pha màu chữ. */
  const surface = logo ? "bg-surface-white text-foreground-black" : "bg-brand-subtle text-foreground-brand"
  /* Huy 09/12 logo V mới (bản duyệt 08/12): biểu tượng ví nằm trong ô tròn nền trắng viền Border như ảnh bên nhận (demo vinpay-demo-2-kieu-icon) — trên nền trắng không mất ô. */
  /* Huy 09/12 "logo nằm bên phải … quá lớn": cỡ sm (góc phải header màn số tiền) — mọi logo nằm trong ô tròn trắng viền Border như ô chữ cái MN, logo ngân hàng thu về ~58% ô như logo ví V (trước đây phủ kín ô 24px). */
  const ring = name === "VinPay" || merchant || size === "sm" ? "border border-border" : ""
  const initials = name.trim().split(/\s+/).slice(-2).map(n => Array.from(n)[0]).join("").toUpperCase()
  /* Huy 09/12 (màn số tiền mới, header "MN", "VA"): Avatar DS cỡ sm ép chữ control-caption 12px gần chạm mép ô 24px và không có cỡ chữ nhỏ hơn
     → ô chữ cái cỡ sm dựng cục bộ (không dùng Avatar, không ghi đè DS): cùng ô avatar-sm như logo ngân hàng / ví ở header, chữ caption-s,
     viền Border như ô logo VinPay. Cần cỡ này trong DS thì Huy quyết thêm size cho Avatar. */
  if (size === "sm" && !logo && !flag) return <span data-slot="identity-initials" aria-hidden className={cn("inline-flex shrink-0 items-center justify-center size-[var(--vp-size-avatar-sm)] rounded-[var(--vp-radius-media-round)] border border-border", surface, "[font-family:var(--vp-type-caption-s-family)] text-[length:var(--vp-type-caption-s-size)] leading-[var(--vp-type-caption-s-line-height)] font-[number:var(--vp-type-caption-s-weight)] tracking-[var(--vp-type-caption-s-letter-spacing)]")}>{initials}</span>
  const avatar = <Avatar size={size} className={cn(surface, ring)}><AvatarFallback className={cn(surface, "[font-family:var(--vp-type-caption-m-family)] text-[length:var(--vp-type-caption-m-size)] leading-[var(--vp-type-caption-m-line-height)] font-[number:var(--vp-type-caption-m-weight)] tracking-[var(--vp-type-caption-m-letter-spacing)]")}>{bank ? <BankLogo variant="recipient" name={bankName ?? name} size={size === "sm" ? 14 : 24} /> : earn ? /* user 01/12 16:43 "icon Earn sai": cùng icon ô Sinh lời trên Tiện ích (biểu đồ + đồng xu + mũi tên xanh), cỡ theo logo ngân hàng trong đĩa tròn */ <ImageArtwork as="img" src={earnIcon} alt="" className="size-[86%] object-contain" /> : merchant ? <MerchantArt className="size-[76%]" /* icon cửa hàng lớn hơn bản cũ (70%) nhưng vẫn nằm trọn trong ô tròn, như logo ngân hàng */ /> : name === "VinPay" ? <WalletLogo mono={brand === "gsm" /* logo ví V-Smart: dấu đơn sắc */} fit="avatar" /* Huy 10/12 "sao có chút xíu vậy": cỡ theo ô tròn như logo ngân hàng */ /> : initials}</AvatarFallback></Avatar>
  if (!flag) return avatar
  /* user 2026-11-19 "thiếu icon flag dưới merchant logo": cờ nước của merchant ở góc dưới phải logo. */
  // eslint-disable-next-line @next/next/no-img-element
  return <span className="relative inline-flex">{avatar}<ImageArtwork as="img" src={`/core-wallet/qr-pay/flag-${flag}.svg`} alt="" width={18} height={18} className="absolute -bottom-[2px] -right-[2px] size-[18px] rounded-[var(--vp-radius-media-round)] object-cover" /></span>
}

/** Ảnh cửa hàng theo brand (user 2026-11-19): cùng cửa hàng glass trong + máy POS — POS vàng gold (VinClub) · teal (GreenSM).
 *  Một màn, brand chọn qua CSS (globals .merchant-art-*). Dùng ở header màn số tiền và thẻ bên nhận ở Kết quả / Lịch sử. */
export function MerchantArt({ className = "size-[70%]" }: { className?: string }) {
  return <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <ImageArtwork as="img" src="/core-wallet/merchant-glass-gold.webp" alt="" className={cn("merchant-art-vcl object-contain", className)} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <ImageArtwork as="img" src="/core-wallet/merchant-glass-teal.webp" alt="" className={cn("merchant-art-gsm object-contain", className)} />
  </>
}

export const RECIPIENT_UNAVAILABLE = {
  title: "Chưa thể thanh toán",
  description: "Tài khoản nhận hiện chưa đáp ứng điều kiện nhận tiền. Vui lòng kiểm tra lại với người nhận.",
  action: "Đã hiểu",
} as const

/** Contact avatar used throughout the conversational transfer journey. */
export function ContactIdentity({name}:{name:string}) {
  return <div className="size-[44px] [&>[data-slot=avatar]]:size-full"><Identity name={name} /></div>
}

/** Shared clipboard action in every recipient/account SearchBar. */
export function PasteAction({ onClick }: { onClick: () => void }) {
  return <TextButton size="20" leftIcon={<HugeiconsIcon icon={ClipboardPasteIcon} size={16} aria-hidden />} onClick={onClick}>Dán</TextButton>
}

export function Phone({ children, title, transferTo, onTransferToChange, subtitle, eyebrow, identity, bank, bankName, merchant, onBack, close = false, trailing, footer, overlay, scenarioId, payment = false, headerTone = "white", headerTint, headerTabs, balanceSheet, fundingHeader = false, hideUnderlay = false, statusOnly = false,headerAvatar,countryFlag, headerCenter, heroBanner }: {
  children: React.ReactNode; title: string; transferTo?: string; /** Tap on the destination pill in the title (shows its chevron). */ onTransferToChange?: () => void; subtitle?: string; eyebrow?: string; identity?: string; bank?: boolean; bankName?: string; merchant?: boolean; onBack: () => void; /** Leading X instead of back (Figma chờ xác thực ngân hàng 40030320:88908). */ close?: boolean; trailing?: React.ReactNode; footer?: React.ReactNode; overlay?: React.ReactNode; scenarioId: string; payment?: boolean; headerTone?: "black" | "white" | "gold" | "home-light"; /** Recolours the black header (Nạp vào Sinh lời = green). */ headerTint?: "earn"; headerTabs?: React.ReactNode; balanceSheet?: React.ReactNode; fundingHeader?: boolean; hideUnderlay?: boolean
  /** headerTone white: chỉ thanh trạng thái, không thanh điều hướng (Figma [VSP] Status Screen — kết quả Liên kết). Mặc định tắt. */
  statusOnly?: boolean
  headerAvatar?:React.ReactNode
  countryFlag?:string|null
  /** headerTone white: khối giữa thanh điều hướng thay tiêu đề (DLS Header centerControl) — vd. thanh địa chỉ trang web mở trong webview. */
  headerCenter?: React.ReactNode
  /** headerTone white: banner đầu nội dung, chạy dưới thanh trạng thái và header (Chi tiết voucher, v1 STAGING 13-01 · user 04/12 theo video).
      Khi banner còn hiện: header trong suốt, không tiêu đề, nút back tròn. Cuộn qua tiêu đề của nội dung ([data-phone-title-anchor]):
      header đặc với `title`. Kéo xuống ở đầu trang: banner giãn ra rồi bật lại (_hero-scroll.ts). Header vẫn là DLS Header. */
  heroBanner?: React.ReactNode
}) {
  const frame = React.useRef<HTMLDivElement>(null)
  const scrollBox = React.useRef<HTMLDivElement>(null)
  const heroContent = React.useRef<HTMLDivElement>(null)
  const heroBox = React.useRef<HTMLDivElement>(null)
  const hasHero = Boolean(heroBanner) && headerTone === "white" && !transferTo
  const heroSolid = useHeroScroll(hasHero, frame, scrollBox, heroContent, heroBox)
  const heroClear = hasHero && !heroSolid
  const hasOverlay = Boolean(overlay)
  usePhoneOverlayFocus(frame, hasOverlay)
  return <div ref={frame} className={cn(css.phone, hero.screen, transferTo && css.transferHeader, headerTone === "black" && css.blackHeader, headerTone === "white" && css.whiteHeader, headerTone === "gold" && css.goldHeader, hasHero && css.withHero)} data-hero-solid={hasHero && heroSolid ? "" : undefined} data-wallet-ui data-core-phone data-scenario={scenarioId} data-header-tone={headerTone ?? "home-light"} data-header-tint={headerTint} data-wallet-background="vsp-home-light" data-payment-layout={payment || undefined}>
    {(headerTone === "home-light" || headerTone === "black") && !transferTo && !hideUnderlay && <WalletBackground key={headerTint ?? "base"} palette={headerTint === "earn" ? "earn" : headerTone === "black" ? "noir" : "wallet"} />}
    {/* Nạp vào Sinh lời on: one soft sweep of green light rises through the header (user 2026-11-17: no floating dots). */}
    {headerTone === "black" && headerTint === "earn" && <div className={css.earnLights} aria-hidden="true" />}
    <div className={cn("relative z-[1] flex min-h-0 flex-1 flex-col", hideUnderlay && "invisible")} inert={overlay ? true : undefined} aria-hidden={overlay ? true : undefined}>
      {headerTone === "white" && !transferTo ? <Header hostTypography title={headerCenter || heroClear ? undefined : title} centerControl={headerCenter} background={false} showNavigationBar={!statusOnly} trailing={trailing} leading={<IconButton icon={close ? "close" : "back"} label={close ? "Đóng xác thực" : "Quay lại"} shape={heroClear ? "circle" : undefined} onClick={onBack} />} data-wallet-header="plain" /> : transferTo ? <TransferToHeader bank={transferTo} onBack={onBack} onChange={onTransferToChange} /> : identity ? <PayHeader appearance="home" title={title} caption={subtitle ?? ""} eyebrow={eyebrow} avatar={merchant ? "merchant" : "person"} avatarContent={headerAvatar??(!merchant ? <Identity name={identity} bank={bank} bankName={bankName} size="lg" /> : undefined)} countryFlag={countryFlag} height={merchant ? CW.header.heightMerchant : CW.header.heightPerson} onBack={onBack} /> : fundingHeader ? <Header hostTypography background={false} textTheme="white" data-wallet-header="home" data-wallet-header-layout="standard" centerControl={headerTabs} trailing={trailing} leading={<IconButton icon={close ? "close" : "back"} label={close ? "Đóng xác thực" : "Quay lại"} tone="white" onClick={onBack} />} /> : <WalletPageHeader title={title} subtitle={subtitle} eyebrow={eyebrow} onBack={onBack} close={close} trailing={trailing} headerContent={headerTabs} />}
      {balanceSheet}
      <div className={cn(css.body, balanceSheet && css.bodyWithBalance)}>
        <div ref={scrollBox} className={css.scroll} data-core-scroll>{hasHero ? <div ref={heroContent} className={css.heroContent}><div ref={heroBox} className={css.hero} data-phone-hero>{heroBanner}</div>{children}</div> : children}</div>
        {footer ?? <Footer />}
      </div>
    </div>
    {overlay}
    {/* R6 / core-wallet-02: status bar luôn đọc được — scrim + blur của Dialog / BottomSheet (fixed z-50) che mất 9:41 trên nền trắng.
        Một lớp status bar DLS (chỉ hình, không bấm) nằm trên overlay. */}
    {overlay && <Header hostTypography aria-hidden showNavigationBar={false} background={false} textTheme={headerTone === "black" ? "white" : "default"} className="pointer-events-none absolute inset-x-0 top-0 z-[60]" data-overlay-status-bar />}
  </div>
}

export function ContentSection({ title, action, onAction, children, className }: { title?: string; action?: string; onAction?: () => void; children: React.ReactNode; className?: string }) {
  return <Section variant="page" title={title} action={action} onAction={onAction} paddingBottom={false} className={className} contentClassName="gap-[var(--vp-space-stack-md)]">{children}</Section>
}

export function Footer({ label, onAction, disabled, loading, secondary, keypad, keypadVariant = "payment", systemKeypad, onKey, muted = false, showHomeIndicator = true, secure = false, accessory }: { /** Hàng ngay trên bàn phím số (vd AmountSuggestions của Nạp/Rút); chỉ hiện khi có keypad. */ accessory?: React.ReactNode; secure?: boolean; label?: string; onAction?: () => void; disabled?: boolean; loading?: boolean; secondary?: React.ReactNode; keypad?: boolean; /** Kiểu bàn phím DLS khi keypad: "transfer-pin" cho mã PIN (user 03/12 "bàn phím custom trong DS, không dùng bàn phím OS"). */ keypadVariant?: "payment" | "transfer-pin"; /** iOS number pad (DLS KeypadIOS) for OTP / PIN — Figma k8O71 40026645:184587. */ systemKeypad?: boolean; onKey?: (key: string) => void; muted?: boolean; showHomeIndicator?: boolean }) {
  // Keep the reference CTA, numeric keys and home bar as actual shared components.
  // An overlay makes this subtree inert; it must not restyle the screen beneath it.
  void muted
  return <div className={cn(CW.fixedBottom, "shrink-0")} data-core-footer>
    {label ? <PayCta cta={label} onCta={onAction} disabled={disabled} loading={loading} secondary={secondary} secure={secure} /> : secondary && <FixedBottom placement="payment">{secondary}</FixedBottom>}
    {(keypad || systemKeypad) && accessory}
    {keypad && <div data-payment-keypad className={layout.keypadRegion}><Keyboard variant={keypadVariant} onPress={key => onKey?.(key)} onDel={() => onKey?.("del")} /></div>}
    {systemKeypad && <div data-system-keypad><KeypadIOS onPress={key => onKey?.(key)} onDel={() => onKey?.("del")} /></div>}
    {/* user 2026-11-19 "bug": bàn phím iOS tràn xuống vùng home indicator (cùng nền bg-secondary như iOS thật), không để dải trắng. */}
    {showHomeIndicator && (systemKeypad ? <div data-keypad-homebar className="bg-secondary"><PayHomeBar /></div> : <PayHomeBar />)}
  </div>
}

export function SourceCards({ draft, update, onAll, invalid = false, noLinked = false, noAdd = false, soon = false }: { draft: Draft; update: (patch: Partial<Draft>) => void; onAll?: () => void; /** user 2026-11-19 "nguồn tiền sắp ra mắt → dùng chung component nguồn tiền" (Mã thanh toán, PRD CPQR): chỉ ví VinPay + ô "Nguồn liên kết · Sắp ra mắt" khoá, không Xem tất cả / Thêm liên kết. */ soon?: boolean; invalid?: boolean; noLinked?: boolean; /** Figma 40049829:230049 (Rút bank-only): chỉ các thẻ ngân hàng, không ô "Thêm liên kết". */ noAdd?: boolean }) {
  const wallet = useWalletName()
  const earn = useEarnName()
  /* Scan QR fixed-auto-bank (Figma 40030343:292961): ví không đủ số dư và đã tự chuyển sang ngân hàng → ví không còn là lựa chọn trong hàng nguồn.
     Ví vẫn hiện (đỏ) khi chính nó đang được chọn hoặc là nguồn duy nhất (noBanks). */
  /* PRD (user 2026-11-18): hàng "Nguồn thanh toán" chỉ hiện nguồn KHẢ DỤNG; nguồn không khả dụng (không đủ số dư) chỉ thấy trong sheet
     "Xem tất cả". Nguồn đang chọn không khả dụng → tự chuyển sang nguồn khả dụng đầu tiên. Không nguồn nào khả dụng → chỉ hiện ví VinPay
     ở trạng thái không đủ số dư (thẻ đỏ). Nạp / Rút: nguồn là ngân hàng, luôn khả dụng. */
  const paying = draft.purpose !== "topup" && draft.purpose !== "withdraw"
  const all = soon ? sourceOptions(draft).filter(s => s.id === "wallet") : noLinked ? [] : sourceOptions(draft)
  const usable = (s: typeof all[number]) => !s.status && (s.balance === undefined || s.balance >= totalOf(draft))
  const available = paying ? all.filter(usable) : all
  const noneUsable = paying && all.length > 0 && available.length === 0
  const options = noneUsable ? all.filter(s => s.id === "wallet") : available
  React.useEffect(() => {
    if (!paying || noneUsable || !available.length) return
    if (!available.some(s => s.id === draft.source)) update({ source: available[0].id })
  }, [paying, noneUsable, available, draft.source, update])
  return <section className={cn(layout.sourceSection, "relative")}><MethodCards label={draft.purpose === "topup" ? "Nạp tiền từ" : draft.purpose === "withdraw" ? "Rút tiền về" : "Nguồn thanh toán"} options={[...options.map(s => ({ id: s.id, name: s.id === "wallet" ? wallet : s.id === "earn" ? earn : s.name, desc: s.bank ? lastDigits(s.detail) : s.detail, bank: s.bank, icon: s.bank ? <BankLogo variant="recipient" name={s.name} /> : s.id === "earn" ? <Identity name="VinPay Earn" /> : <WalletLogo mono={wallet !== "VinPay"} width={22.4} height={13.48} /> })), ...(soon ? [{ id: "linked", name: "Nguồn liên kết", desc: "Sắp ra mắt", disabled: true, icon: /* eslint-disable-line @next/next/no-img-element */ <ImageArtwork as="img" src="/core-wallet/qr-pay/linked-source.svg" alt="" width={32} height={32} /> }] : draft.product === "earn" || noAdd ? [] : [{ id: "add", name: "Thêm liên kết", action: true }])]} selectedId={soon ? "wallet" : draft.source} onSelect={source => { if (!soon) update({ source }) }} onSeeAll={soon || draft.product === "earn" ? undefined : onAll} onAddLink={soon ? undefined : onAll} invalid={invalid || noneUsable} />{draft.product === "earn" && onAll && <div className="absolute top-0 right-[var(--vp-space-screen-inset)]"><TextButton size="20" onClick={onAll}>Xem tất cả</TextButton></div>}</section>
}

/** user 2026-11-18: chỉ tính phí / hiện tổng khi số tiền hợp lệ. Sai hạn mức (tối thiểu, tối đa, ngày, tháng) → khối tổng giữ trạng thái
 *  đang tải (skeleton), không ghi chữ — lỗi đã báo dưới số tiền ("ý là nó đang load, đừng ghi số tiền chưa hợp lệ").
 *  Không đủ số dư vẫn hiện tổng (số tiền hợp lệ, người dùng cần biết tổng để nạp thêm). */
export function Total({ draft, onDetails, loading = false, invalid = false, tip = false }: { draft: Draft; onDetails?: () => void; loading?: boolean; invalid?: boolean; tip?: boolean }) {
  const waiting = loading || (invalid && valueOf(draft) > 0)
  const empty = valueOf(draft) <= 0 && !waiting
  /* user 2026-11-19: chú thích giữ "Bao gồm phí giao dịch …" (không ghi dạng phép tính). */
  return <div className="w-full shrink-0">
    <PayTotal loading={waiting} empty={empty} label={draft.purpose === "merchant" ? "Tổng thanh toán" : "Tổng số tiền"}
    amount={`${money(totalOf(draft))}đ`} onDetails={onDetails} tip={tip}
    caption={draft.fee ? `Bao gồm phí giao dịch ${money(draft.fee)}đ` : "Miễn phí giao dịch"} />
  </div>
}

export function DetailsRows({ rows }: { rows: { label: string; value: React.ReactNode }[] }) {
  return <dl className="w-full flex flex-col gap-[var(--vp-space-stack-lg)]">{rows.map((r, i) => <div key={r.label + i} className="flex items-start gap-[var(--vp-space-stack-lg)] justify-between"><dt className="[font-family:var(--vp-type-body-s-family)] text-[length:var(--vp-type-body-s-size)] leading-[var(--vp-type-body-s-line-height)] font-[number:var(--vp-type-body-s-weight)] tracking-[var(--vp-type-body-s-letter-spacing)] text-foreground-secondary shrink-0 max-w-[48%]">{r.label}</dt><dd className="[font-family:var(--vp-type-title-xs-family)] text-[length:var(--vp-type-title-xs-size)] leading-[var(--vp-type-title-xs-line-height)] font-[number:var(--vp-type-title-xs-weight)] tracking-[var(--vp-type-title-xs-letter-spacing)] text-right break-words min-w-0">{r.value}</dd></div>)}</dl>
}

/** Shared overlay sheet: DLS BottomSheet, sheetHeader full with the DLS X close. `title` omitted = header with only X (Figma confirm sheets). */
export function Sheet({ title, children, onClose }: { title?: React.ReactNode; children: React.ReactNode; onClose: () => void }) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])
  return <BottomSheet open onClose={onClose} title={title ?? ""} onBack={onClose} closeIcon="x"><div className={layout.sheetContent}>{children}</div></BottomSheet>
}

/** Shared alert/limit dialog (day · month · min · max · ineligible … in Nạp, Rút, Chuyển, QR). Icon is always the DLS
 *  Slot Popup (solid, by `iconType`); `icon` is ignored so no screen can swap in a non-DLS glyph. */
/** DLS Dialog wrapper. iconType "none" = Dialog type default (no Slot Popup); layout "vertical" = primary on top (Android permission). */
export function Notice({ title, description, onClose, action = "Đã hiểu", onAction, secondary, onSecondary, iconType = "warning", layout = "horizontal" }: { title: string; description?: string; onClose: () => void; action?: string; onAction?: () => void; secondary?: string; onSecondary?: () => void; iconType?: "warning" | "error" | "info" | "verify" | "none"; layout?: "horizontal" | "vertical"; /** @deprecated ignored — DLS Slot Popup only */ icon?: React.ReactNode }) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])
  return <Dialog open type={iconType === "none" ? "default" : "icon"} iconType={iconType === "none" ? undefined : iconType} title={title} description={description} primaryLabel={action} secondaryLabel={secondary} layout={layout} onClose={onClose} footerProps={{ showSecondary: !!secondary, primaryProps: { onClick: onAction ?? onClose }, secondaryProps: { onClick: onSecondary ?? onClose } }} />
}

export function SourcePicker({ draft, update, onClose, onTopup, onAddLink, expanded = false, noLinked = false, qrSheet }: { draft: Draft; update: (patch: Partial<Draft>) => void; onClose: () => void; onTopup: () => void; /** Có thì "Thêm ngân hàng liên kết" mở luồng Liên kết (Nạp / Rút); không có giữ sheet thông tin cũ. */ onAddLink?: () => void; expanded?: boolean; /** Chưa có tài khoản ngân hàng liên kết: chỉ còn lối "Thêm ngân hàng liên kết". */ noLinked?: boolean
  /** Sheet "Nguồn thanh toán" của Scan QR (Figma 40028124:19345 nhánh có ngân hàng · 19348 nhánh không ngân hàng):
   *  bank = ngân hàng giao dịch gần nhất · ví; no-bank = Earn · Pay Later · ví. Nguồn thiếu số dư: "Không đủ số dư" + Nạp thêm. */
  qrSheet?: "bank" | "no-bank" }) {
  const [linkInfo, setLinkInfo] = React.useState(false)
  const all = sourceOptions(draft)
  const wallet = useWalletName()
  const earn = useEarnName()
  const PAY_LATER: Source = { id: "paylater", name: "VinPaylater", detail: "2.137.500đ", balance: 2_137_500 }
  const pick = (ids: string[]) => ids.map(id => id === "paylater" ? PAY_LATER : all.find(s => s.id === id) ?? SOURCES.find(s => s.id === id)).filter((s): s is Source => !!s)
  const TCB_UNSUPPORTED: Source = { id: "bank", name: "Techcombank", detail: "*712", bank: true, status: "unsupported" }
  const demo: Source[] | null = draft.sourceDemo === 1
    ? [{ ...SOURCES[0], detail: "137.500đ", balance: 137_500 }, SOURCES[2], TCB_UNSUPPORTED, { ...SOURCES[3], status: "maintenance" }, { ...PAY_LATER, status: "unavailable" }]
    : draft.sourceDemo === 2 ? [{ ...SOURCES[0], status: "unavailable" }, SOURCES[2], { ...SOURCES[3], detail: "137.500đ", balance: 137_500 }, { ...PAY_LATER, detail: "137.500đ", balance: 137_500 }] : null
  const options: Source[] = noLinked ? [] : demo ?? (qrSheet === "bank" ? pick(["vietinbank", "wallet"]) : qrSheet === "no-bank" ? pick(["earn", "paylater", "wallet"]) : all)
  if (linkInfo) return <Sheet title="Thêm ngân hàng liên kết" onClose={() => setLinkInfo(false)}><p className="[font-family:var(--vp-type-body-m-family)] text-[length:var(--vp-type-body-m-size)] leading-[var(--vp-type-body-m-line-height)] font-[number:var(--vp-type-body-m-weight)] tracking-[var(--vp-type-body-m-letter-spacing)] text-foreground-secondary">Để thêm nguồn thanh toán, bạn cần xác minh tài khoản ngân hàng đứng tên mình trong mục Nguồn tiền.</p><ItemListItem label="Ngân hàng đứng tên bạn" sublabel="Chuẩn bị thông tin tài khoản và ứng dụng ngân hàng để xác thực." prefix={<BankLogo variant="recipient" name="" />} /><Button variant="secondary" onClick={() => setLinkInfo(false)}>Quay lại chọn nguồn</Button></Sheet>
  return <Sheet title={draft.purpose === "withdraw" ? "Rút tiền về" : draft.purpose === "topup" ? "Nạp tiền từ" : "Nguồn thanh toán"} onClose={onClose}>
    {/* noLinked: không có empty state — sheet chỉ còn ItemList "Thêm ngân hàng liên kết" bên dưới (review ND-withdraw-no-linked-account). */}
    {/* user 2026-11-18 "check lại spacing": nguồn + "Thêm Ngân hàng liên kết" là một danh sách → cùng nhịp hàng, không chèn gap 20 của Sheet giữa hai khối. */}
    <div>{options.length > 0 && options.map(s => {
      /* Bảng trạng thái nguồn tiền (user 2026-11-19): Active · Chưa hỗ trợ · Đang bảo trì · Số dư không đủ · Không lấy được số dư.
         Không khả dụng → tên/mô tả xám + trạng thái màu cảnh báo, không chọn được; chỉ ví thiếu số dư có CTA "Nạp thêm". */
      const insufficient = !(draft.product === "earn" && draft.purpose === "withdraw") && !s.status && s.balance !== undefined && (s.balance < totalOf(draft) || (expanded && s.id !== "bank" && s.id !== "vietinbank"))
      const state = s.status ?? (insufficient ? "insufficient" : null)
      const note = state === "insufficient" ? "Không đủ số dư" : state === "unsupported" ? "Chưa hỗ trợ thanh toán" : state === "maintenance" ? "Đang bảo trì" : state === "unavailable" ? "Nguồn tiền không khả dụng" : undefined
      const prefix = s.bank ? <BankLogo variant="recipient" name={s.name} /> : <Identity name={s.name} />
      return <ItemListItem key={s.id} prefixType={s.bank ? undefined : "avatar"} prefix={prefix} label={s.id === "wallet" ? wallet : s.id === "earn" ? earn : s.name} sublabel={state === "unavailable" ? undefined : s.detail || undefined} subtitle={note} subtitleTone="warning" disabled={!!state}
        suffix={state === "insufficient" && s.id === "wallet" ? <Button size="32" variant="secondary" onClick={onTopup}>Nạp thêm</Button> : state ? undefined : <Radio checked={draft.source === s.id} onPress={() => { update({ source: s.id }); onClose() }} aria-label={`Chọn nguồn ${s.id === "wallet" ? wallet : s.id === "earn" ? earn : s.name}`} />} />
    })}
    <AddLinkedBankRow onPress={onAddLink ?? (() => setLinkInfo(true))} /></div>
    <Button variant="secondary" className="w-full" onClick={onClose}>Đóng</Button>{/* user 01/12 16:43: nút Đóng full ngang */}
  </Sheet>
}

export function PaymentDetails({ draft, onClose }: { draft: Draft; onClose: () => void }) {
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])
  return <InfoSheet open title="Chi tiết thanh toán" onClose={onClose} rows={[
    /* Global theo Figma 40025674:43826 "Chi tiết thanh toán": trước quy đổi · tỷ giá · sau quy đổi · phí dịch vụ. */
    { label: draft.currency === "LAK" ? "Số tiền trước quy đổi" : "Số tiền", value: `${money(Number(draft.amount || 0))}${draft.currency === "LAK" ? " LAK" : "đ"}` },
    ...(draft.currency === "LAK" ? [{ label: "Tỷ giá", value: `1 LAK = ${money(draft.rate)}đ` }, { label: "Số tiền sau quy đổi", value: `${money(valueOf(draft))}đ` }] : []),
    { label: draft.currency === "LAK" ? "Phí dịch vụ" : "Phí giao dịch", value: draft.fee ? `${money(draft.fee)}đ` : "Miễn phí" },
  ]} total={{ label: draft.purpose === "merchant" ? "Tổng thanh toán" : "Tổng số tiền", value: `${money(totalOf(draft))}đ` }} />
}

export function DraftHeader(draft: Draft) {
  return draft.purpose === "topup" ? { title: "VinPay", subtitle: `Số dư ví ${money(draft.walletBalance)}đ`, eyebrow: "Nạp tiền vào ví", identity: "VinPay", headerTone: "black" as const }
    : draft.purpose === "withdraw" ? { title: sourceOptions(draft).find(s => s.id === draft.source)?.name ?? "Techcombank", subtitle: "Nguyễn Văn An • Tài khoản *789", eyebrow: "Rút tiền từ ví", identity: sourceOptions(draft).find(s => s.id === draft.source)?.name ?? "Techcombank", bank: true, bankName: sourceOptions(draft).find(s => s.id === draft.source)?.name ?? "Techcombank" }
    : draft.purpose === "merchant" ? { title: draft.beneficiary, subtitle: "Đơn hàng HD-301026", eyebrow: draft.currency === "LAK" ? "Thanh toán tại Lào" : "Thanh toán đơn hàng", identity: draft.beneficiary, merchant: true }
    : { title: draft.beneficiary, subtitle: `${draft.bank} • ${draft.account}`, eyebrow: `${purposeTitle(draft)}${draft.currency === "LAK" ? " tại Lào" : ""}`, identity: draft.beneficiary, merchant: false, bank: draft.bank !== "VinPay", bankName: draft.bank }
}

export { Button, TextButton }

/* "Chuyển tiền [logo] <tên ví/ngân hàng>" (user 2026-11-13): after picking a destination on the "Chuyển tiền đến" hub, the next screens swap the
   muted "đến" for the chosen wallet / bank logo (VSP-DLS bank-logo set). Same large-title header as the hub. */
/* VinPay = glass icon option 2 (user 2026-11-17). */
const TRANSFER_LOGOS: Record<string, string> = { vinpay: "vinpay-glass", techcombank: "techcombank", vietcombank: "vietcombank", vietinbank: "vietinbank", bidv: "bidv", mbbank: "mbbank", acb: "acb", agribank: "agribank", vpbank: "vpbank", sacombank: "sacombank" }
function TransferToHeader({ bank, onBack, onChange }: { bank: string; onBack: () => void; onChange?: () => void }) {
  const file = TRANSFER_LOGOS[bank.toLowerCase().replace(/\s+/g, "")] ?? "empty"
  return <Header hostTypography variant="large-title" background={false} data-transfer-to={bank}
    largeTitle={<span className="flex min-h-[40px] items-center gap-[var(--vp-space-inline-md)]"><span className="shrink-0 whitespace-nowrap">Chuyển tiền</span>
      <TitleChoice mark={file === "vinpay-glass" ? VINPAY_GLASS_BLACK_DISC /* Huy 15/12 "logo là glass đen" */ : `/vsp-dls/bank-logos/${file}.svg`} label={bank} onClear={onBack} clearLabel="Bỏ chọn ngân hàng" /></span>}
    leading={<IconButton icon="back" label="Quay lại" onClick={onBack} />} />
}
