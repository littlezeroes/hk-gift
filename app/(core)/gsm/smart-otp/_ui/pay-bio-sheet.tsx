/* GSM Smart OTP · màn nằm sau Alert Face ID thất bại (b-face-fail-1/2) — Figma "[VSP] bottomSheet" 40026645:251740
   "Thanh toán hóa đơn điện". Dựng lại bằng DS thay cho ảnh chụp phẳng (DS-6):
   GsmSheet (= DS BottomSheet open + SheetHeader full leftIcon close, vẽ trong khung qua ReadOnlyPreviewContext) ·
   Text titleM / headingM / titleSSubtle · Divider · ItemListItem ([VSP] itemList: "Chi tiết giao dịch" + ChevronDown,
   "Thông tin giao dịch", ba hàng nhãn / giá trị) · InformMessage payment success (thẻ voucher) · MethodCards
   (VinPay đang chọn + "Nguồn liên kết / Sắp ra mắt" disabled) · FixedBottom placement="payment" + Button primary 48.
   Chỗ DS vẽ khác Figma (cỡ chữ hàng, nút đen, chevron voucher…) ghi scripts/gsm/ds-gaps.md, không vá ở đây.
   import { PayBillSheet } from "../_ui/pay-bio-sheet"
   <PayBillSheet /> */
"use client"
import { ArrowDown01Icon, CouponPercentIcon, Wallet01Icon } from "@hugeicons/core-free-icons"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { MethodCards, type SourceOption } from "@vsp/design-system/components/composite/payment-sources/payment-sources"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { GsmSheet } from "./sheet"
import s from "./pay-bio-sheet.module.css"

const SOURCES: SourceOption[] = [
  { id: "vinpay", name: "VinPay", desc: "20.000.000đ" },
  { id: "linked", name: "Nguồn liên kết", desc: "Sắp ra mắt", disabled: true,
    icon: <Icon icon={Wallet01Icon} size="var(--vp-size-icon-lg)" color="foregroundPrimary" /> },
]

const INFO = [
  { label: "Dịch vụ", value: "Thanh toán hóa đơn điện" },
  { label: "Nhà cung cấp", value: "EVN Hồ Chí Minh" },
  { label: "Mã khách hàng", value: "PE0123456789" },
]

export function PayBillSheet() {
  return (
    <GsmSheet
      leftIcon="close"
      footer={
        <div className={s.bottom}>
          <div className={s.inset}>
            <InformMessage
              presentation="payment"
              hierarchy="success"
              icon={<Icon icon={CouponPercentIcon} size="var(--vp-size-icon-lg)" color="foregroundSuccess" />}
              body="Giảm giá 500k cho lần đầu tiên sử dụng "
            />
          </div>
          <MethodCards options={SOURCES} selectedId="vinpay" onSelect={() => {}} />
          <FixedBottom placement="payment">
            <Button variant="primary" size="48" className="w-full">Xác nhận giao dịch</Button>
          </FixedBottom>
        </div>
      }
    >
      <div className={s.slot}>
        <div className={s.top}>
          <Text as="p" variant="titleM" className={s.text}>Thanh toán hóa đơn điện</Text>
          <Text as="p" variant="headingM" className={s.text}>2.000.000đ</Text>
          <Text as="p" variant="titleSSubtle" color="foregroundSuccess" className={s.text}>Tiết kiệm 50.000đ</Text>
        </div>
        <Divider />
        <ItemListItem label="Chi tiết giao dịch"
          suffix={<Icon icon={ArrowDown01Icon} size="var(--vp-size-icon-md)" color="foregroundPrimary" />} />
        <Divider />
        <div>
          <ItemListItem label="Thông tin giao dịch" />
          {INFO.map(row => <ItemListItem key={row.label} label={row.label} metadata={row.value} />)}
        </div>
        <Divider />
      </div>
    </GsmSheet>
  )
}
