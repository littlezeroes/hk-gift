/* GSM Smart OTP · nhóm xác nhận thanh toán + sinh trắc (b-confirm, b-faceid) — màn "[Screen] Xác nhận chuyển tiền".
   Ghép từ DS: Screen (header / nội dung / footer) · GsmStatusBar 44 + Header default "Thanh toán" · Card (thẻ giao dịch) ·
   ItemListItem (hàng merchant: prefix ảnh + tên + mô tả) · SpecialTextField (số tiền, đúng layer Figma "[VSP] specialTextField") · Divider dash ·
   PaymentNoteAction (ghi chú + bút sửa) · MethodCards (Nguồn thanh toán + Xem tất cả) · BankLogo · Text · Icon Clock01 ·
   FixedBottom showHomeIndicator (hạn thanh toán + Button primary 48 trong slot children, không tự tính toạ độ theo hình học bên trong FixedBottom).
   Quầng sáng nền và ảnh merchant là ảnh xuất từ Figma (public/gsm/smart-otp/pay).
   Chỗ DS vẽ khác Figma ghi ở scripts/gsm/ds-gaps.md, không vá ở đây.
   import { PayConfirm } from "../_ui/pay-bio-confirm"
   <PayConfirm />            màn xác nhận (b-confirm)
   <PayConfirm>{overlay}</PayConfirm>   phủ thêm lớp trên cùng (b-faceid: Face ID HUD) */
"use client"
import * as React from "react"
import type { ReactNode } from "react"
import { Clock01Icon } from "@hugeicons/core-free-icons"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { SpecialTextField } from "@vsp/design-system/components/composite/special-text-field/special-text-field"
import { PaymentNoteAction } from "@vsp/design-system/components/composite/payment-note/payment-note"
import { MethodCards, type SourceOption } from "@vsp/design-system/components/composite/payment-sources/payment-sources"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { Card } from "@vsp/design-system/components/composite/card/card"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Screen } from "@vsp/design-system/components/composite/screen/screen"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { GsmStatusBar } from "./status-bar"
import c from "./pay-bio-confirm.module.css"

const A = "/gsm/smart-otp/pay"

/* Đủ 6 thẻ, đúng thứ tự Figma [List] Method Card Horizontal. Thẻ *678 trong Figma không có dòng tên → name rỗng.
   Logo: để MethodCards/BankLogo tự lấy cỡ mặc định (VinPay = logo mặc định của MethodCards). */
const SOURCES: SourceOption[] = [
  { id: "vietinbank", name: "Vietinbank", desc: "*122", bank: true, icon: <BankLogo name="vietinbank" /> },
  { id: "vinpay", name: "VinPay", desc: "137.500đ" },
  { id: "bank678", name: "", desc: "*678", bank: true },
  /* eslint-disable-next-line @next/next/no-img-element */
  { id: "earn", name: "Sinh lời tự động", desc: "2.000.500đ", icon: <img alt="" src={`${A}/sinhloi.png`} className={c.sourceLogo} /> },
  { id: "paylater", name: "Ví trả sau", desc: "2.137.500đ" },
  { id: "link", name: "Thêm liên kết", desc: "2.137.500đ" },
]

function Glow() {
  /* Figma Ellipse 7/8: hai vòng 365 mờ 100 (#D5F5F6, không có token) → ảnh SVG xuất từ Figma đặt theo toạ độ Figma (ghi ds-gaps.md). */
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" aria-hidden="true" src={`${A}/glow.svg`} className={`${c.glow} ${c.glowA}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" aria-hidden="true" src={`${A}/glow.svg`} className={`${c.glow} ${c.glowB}`} />
    </>
  )
}

function TransferCard() {
  /* DS Card (padding none; khối con của _ui đệm 10/12 theo Figma vì Card chỉ có đệm 12 đều) trong một lớp bọc của _ui mang bóng + bo 20 (Card DS không có bóng, bo 28). */
  return (
    <div className={c.cardWrap}>
      <Card padding="none">
        <div className={c.cardInner}>
          {/* DS ItemListItem: prefix khung avatar 44 (--vp-size-avatar) + label titleS + subtitle bodyS. Đệm dọc 12 / màu mô tả khác Figma → ds-gaps.md. */}
          <ItemListItem
            label="{Tên Merchant}"
            subtitle="{Nội dung trả về dài tối đa 1 hàng}"
            prefixType="avatar"
            /* eslint-disable-next-line @next/next/no-img-element */
            prefix={<img alt="" src={`${A}/merchant.png`} className={c.merchantImg} />}
          />
          <div className={c.divider}><Divider lineStyle="dash" /></div>
          <SpecialTextField value="100000" readOnly helpText="Miễn phí giao dịch" aria-label="Số tiền" />
        </div>
      </Card>
    </div>
  )
}

function Expiry() {
  return (
    <div className={c.expiry}>
      <Icon icon={Clock01Icon} size="var(--vp-size-icon-sm)" color="foregroundBrand" />
      <Text as="p" variant="titleXs" className={c.expiryText}>
        {"Thời hạn thanh toán "}<Text variant="titleXs" color="foregroundBrand">25/05/2026 16:30</Text>
      </Text>
    </div>
  )
}

export function PayConfirm({ children }: { children?: ReactNode }) {
  const [source, setSource] = React.useState("vietinbank")
  return (
    <Screen
      scroll={false}
      header={
        <>
          <Glow />
          {/* = GsmHeader title, nhưng Header background={false}: Figma để lộ quầng sáng nền sau thanh điều hướng (GsmHeader không có prop này).
              Lớp bọc position relative để header vẽ trên quầng sáng (ảnh absolute). */}
          <div className={c.layer}>
            <GsmStatusBar size="44" />
            <Header showStatusBar={false} background={false} variant="default" title="Thanh toán"
              leading={<IconButton icon="back" label="Quay lại" />} />
          </div>
        </>
      }
      footer={
        /* [VSP] fixedBottom + dòng hạn thanh toán ngay trên nút: cả hai trong slot children của DS FixedBottom (usage: "terms content in the children slot").
           Hàng hạn cách nút 16 (stack-lg) như Figma (hàng y 715-743, nút y 759). */
        <FixedBottom showHomeIndicator>
          <div className={c.footerStack}>
            <Expiry />
            {/* Figma: "100.000đ" đậm (Bold) — Button DS chỉ có một kiểu chữ nhãn (semibold) → ghi ds-gaps.md. */}
            <Button variant="primary" size="48" className="w-full">Xác nhận giao dịch • 100.000đ</Button>
          </div>
        </FixedBottom>
      }
    >
      <div className={c.layer}>
        <div className={c.cardColumn}>
          <TransferCard />
        </div>
        {/* PaymentNoteAction tự có lề screen-inset 22 + margin-top stack-md 12 (Figma Note: x12 + px12, cách thẻ 12). */}
        <div className={c.noteGap}><PaymentNoteAction text="KIEU MANH HUY chuyen tien" onEdit={() => {}} /></div>
        <MethodCards options={SOURCES} selectedId={source} onSelect={setSource} onSeeAll={() => {}} />
      </div>
      {children}
    </Screen>
  )
}
