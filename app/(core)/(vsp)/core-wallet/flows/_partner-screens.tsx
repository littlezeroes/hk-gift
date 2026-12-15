"use client"

import { useEarnName } from "../_brand-name"
import * as React from "react"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Add01Icon, ArrowRight01Icon, Car01Icon, CreditCardIcon, CrownIcon, DeliveryBox01Icon, DiscountTag01Icon, GiftIcon, GridViewIcon, Location01Icon, Motorbike01Icon, Restaurant01Icon, Search01Icon, UserIcon, ViewIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletLogo } from "../_wallet-logo"
import { money } from "./_model"
import type { ScreenProps } from "./_types"
import css from "./flows.module.css"

/* Điểm vào Nạp/Rút từ app đối tác (Xanh SM) — Figma 40026645:207605 / 208881 / 209353.
   Đây là màn của app host, chỉ dựng nhẹ bằng DLS để mở luồng Nạp tiền (F01); không thuộc UI ví. */
const icon = (glyph: typeof Add01Icon, size = 20) => <Icon icon={glyph} size={size} strokeWidth={1.8} aria-hidden />

/* Huy 15/12 "case chưa KH button là kích hoạt ngay" (Home Xanh SM, ảnh Huy gửi): ví chưa kích hoạt → widget chỉ có nút Kích hoạt ngay, không số dư / Nạp / Khám phá. */
function WalletWidget({ balance, onFund, onActivate }: { balance: number; onFund: () => void; onActivate?: () => void }) {
  const [shown, setShown] = React.useState(false)
  const action = (label: string, glyph: typeof Add01Icon, onPress?: () => void) => <SurfaceIconButton type="button" onClick={onPress} className="flex w-[64px] flex-col items-center gap-[var(--vp-space-stack-xs)] vp-type-caption-m text-foreground">
    <span className="grid size-[32px] place-items-center rounded-[var(--vp-radius-control-round)] bg-success-subtle text-foreground-success">{icon(glyph, 18)}</span>{label}
  </SurfaceIconButton>
  const shell = "mx-[var(--vp-space-item-gap)] flex items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-card-compact)] border border-border bg-background p-[var(--vp-space-card-padding-compact)] shadow-soft"
  const logo = <span className="grid size-[36px] shrink-0 place-items-center rounded-[var(--vp-radius-control-round)] bg-secondary"><WalletLogo width={20} height={12} /></span>
  if (onActivate) return <div data-partner-wallet data-state="inactive" className={shell}>
    {logo}
    <div className="min-w-0 flex-1"><p className="vp-type-body-xs text-foreground-secondary">VinPay</p><p className="vp-type-title-xs">Chưa kích hoạt</p></div>
    <Button size="32" onClick={onActivate}>Kích hoạt ngay</Button>
  </div>
  return <div data-partner-wallet className={shell}>
    {logo}
    <div className="min-w-0 flex-1">
      <p className="flex items-center gap-[var(--vp-space-inline-xs)] vp-type-body-xs text-foreground-secondary">VinPay
        <IconButton size="24" icon={shown ? ViewIcon : ViewOffSlashIcon} iconSize={14} strokeWidth={1.8} label={shown ? "Ẩn số dư" : "Hiện số dư"} onClick={() => setShown(v => !v)} className="size-[14px] text-foreground-secondary" />
      </p>
      <p className="flex items-center gap-[var(--vp-space-detail-gap)] vp-type-title-xs tabular-nums">{shown ? `${money(balance)}đ` : "********đ"}<span className="text-foreground-tertiary">{icon(ArrowRight01Icon, 14)}</span></p>
    </div>
    {action("Nạp / Rút", Add01Icon, onFund)}
    {action("Khám phá", GridViewIcon)}
  </div>
}

function MethodRow({ label, sublabel, logo, checked, suffix }: { label: string; sublabel?: string; logo: React.ReactNode; checked?: boolean; suffix?: React.ReactNode }) {
  return <ItemListItem prefixType="avatar" label={label} sublabel={sublabel} prefix={logo} suffix={suffix ?? <Radio checked={!!checked} onPress={() => {}} aria-label={`Chọn ${label}`} />} />
}

const cardLogo = (text: string) => <span className="vp-type-caption-m text-foreground">{text}</span>

export function PartnerScreen(p: ScreenProps) {
  const earn = useEarnName()
  const v = p.scenario.variant
  const toDeposit = () => p.go("F01", 0, false)
  /* ?wallet=inactive: Home Xanh SM khi ví chưa kích hoạt — Kích hoạt ngay mở luồng kích hoạt (cùng tham số Tiện ích dùng), xong về Tiện ích GSM đã kích hoạt. */
  const [inactive, setInactive] = React.useState(false)
  React.useEffect(() => { setInactive(new URLSearchParams(window.location.search).get("wallet") === "inactive") }, [])
  const activate = () => {
    const here = window.location.pathname + window.location.search
    const done = "/ui-templates/sumeria/vsp?host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&walletDesign=noir&reminders=0&embedded=1&mode=light&brand=gsm"
    window.location.assign(`/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=gsm&theme=light&channel=vinclub&walletLevel=none&goal=activate&entry=${encodeURIComponent(here)}&returnTo=${encodeURIComponent(done)}`)
  }
  const balance = 5_000
  const frame = (title: string | undefined, body: React.ReactNode) => <div className={css.phone} data-core-phone data-partner-host data-scenario={p.scenario.id}>
    {title !== undefined && <Header hostTypography title={title} leading={<IconButton icon="close" label="Đóng" onClick={p.back} strokeWidth={1.8} />} />}
    <div className={css.scroll}>{body}</div>
  </div>
  const others = <Section variant="page" title="Thêm phương thức khác">
    {[["International Card", "Visa, Mastercard, Amex, JCB"], ["ZaloPay", undefined], ["UPI ID", undefined]].map(([label, sub]) => <MethodRow key={label} label={label!} sublabel={sub} logo={icon(CreditCardIcon)} suffix={<span className="text-foreground-success">{icon(Add01Icon)}</span>} />)}
  </Section>
  const cards = <Section variant="page" title="Thẻ tín dụng / Ghi nợ" paddingBottom={false}>
    <MethodRow label="Visa 1234" logo={cardLogo("VISA")} />
    <MethodRow label="Master 4322" logo={cardLogo("MC")} />
  </Section>

  if (v === "methods") return frame("Phương thức thanh toán", <>
    {cards}
    <Section variant="page" title="Ví điện tử" paddingBottom={false}>
      <ItemListItem prefixType="avatar" label="VinPay" sublabel={`${money(balance)}đ`} prefix={<WalletLogo width={20} height={12} />}
        suffix={<span className="flex items-center gap-[var(--vp-space-inline-lg)]"><TextButton size="20" onClick={toDeposit}>Nạp tiền</TextButton><Radio checked onPress={() => {}} aria-label="Chọn VinPay" /></span>} />
      <div className="pl-[var(--vp-space-section-display-gap)] -mt-[var(--vp-space-stack-xs)] pb-[var(--vp-space-stack-sm)]"><Badge variant="danger">{icon(DiscountTag01Icon, 12)}Nạp 200k tặng ngay 40k</Badge></div>
      <MethodRow label="MoMo **9133" logo={cardLogo("MoMo")} />
    </Section>
    {others}
  </>)

  if (v === "payment") return frame("Thanh toán", <>
    <div className="pt-[var(--vp-space-stack-sm)]"><WalletWidget balance={balance} onFund={toDeposit} /></div>
    {cards}
    <Section variant="page" title="Ví điện tử" paddingBottom={false}><MethodRow label="MoMo **9133" logo={cardLogo("MoMo")} /></Section>
    {others}
  </>)

  /* home: Home Xanh SM với widget ví */
  const tile = (label: string, glyph: typeof Add01Icon) => <div key={label} className="flex flex-col items-center gap-[var(--vp-space-stack-sm)] rounded-[var(--vp-radius-action-tile)] bg-secondary px-[var(--vp-space-inline-xs)] py-[var(--vp-space-stack-md)] vp-type-caption-m text-center"><span className="text-foreground-success">{icon(glyph, 28)}</span>{label}</div>
  return frame(undefined, <>
    <Header hostTypography showNavigationBar={false} />
    <div className="flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-md)]">
      <div className="flex h-[48px] flex-1 items-center gap-[var(--vp-space-inline-md)] rounded-[var(--vp-radius-control-round)] bg-secondary px-[var(--vp-space-card-padding)] vp-type-body-m text-foreground-tertiary">{icon(Search01Icon)}Bạn muốn đi đâu?</div>
      <span className="grid size-[48px] place-items-center rounded-[var(--vp-radius-control-round)] bg-secondary">{icon(UserIcon)}</span>
    </div>
    {!inactive && <p className="mx-[var(--vp-space-item-gap)] mb-[calc(-1_*_var(--vp-space-stack-xs))] rounded-t-[var(--vp-radius-card-compact)] bg-success-subtle px-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-sm)] vp-type-body-xs text-foreground">Kích hoạt {earn} <span className="text-foreground-success">nhận 5.5% / năm</span></p>}
    <WalletWidget balance={balance} onFund={toDeposit} onActivate={inactive ? activate : undefined} />
    <Section variant="page" title="Bạn có muốn đi đến địa điểm này?" paddingBottom={false}>
      <ItemListItem prefixType="avatar" label="Đi đến Lòng ngon Phố cổ" metadata="45k" prefix={icon(Car01Icon)} />
      <ItemListItem prefixType="avatar" label="Đi đến Vincom Mega Mall" metadata="25k" prefix={icon(Location01Icon)} />
    </Section>
    <Section variant="page" title="Dịch vụ khác" action="Xem tất cả">
      <div className="grid grid-cols-4 gap-[var(--vp-space-inline-md)]">{[["Đặt xe", Car01Icon], ["Xe máy", Motorbike01Icon], ["Đồ ăn", Restaurant01Icon], ["Giao hàng", DeliveryBox01Icon], ["Hội viên", CrownIcon], ["Thẻ quà tặng", GiftIcon]].map(([l, g]) => tile(l as string, g as typeof Add01Icon))}</div>
    </Section>
  </>)
}
