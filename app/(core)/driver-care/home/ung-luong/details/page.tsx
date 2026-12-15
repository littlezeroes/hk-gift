"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Terms, TermsGroup } from "@vsp/design-system/components/composite/terms/terms"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { DCScreen, SectionTitle, useDC } from "../../../_ui"
import { tierName } from "../../../_content"

/* Trang chi tiết chuẩn — Ứng lương. Mọi lối vào (Home, Khám phá, nhu cầu) đều về đây.
 * states: default (đủ điều kiện) · not-eligible (chưa qua kỳ thu nhập đầu) · lv=l1 (cần eKYC) */
export default function SalaryAdvance() {
  const { state, lv, tier, href } = useDC()
  const router = useRouter()
  const [c1, setC1] = React.useState(false) // consent KHÔNG tick sẵn (NĐ 13/2023)
  const [c2, setC2] = React.useState(false)
  const notEligible = state === "not-eligible"
  const needKyc = lv !== "l2"

  return (
    <DCScreen title="Ứng lương" back>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
        <div className="rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding-spacious)]">
          <p className="typo-body-s text-foreground-secondary">Có thể ứng tối đa</p>
          <p className="typo-heading-m">{notEligible ? "—" : "1.260.000đ"}</p>
          <p className="typo-body-xs text-foreground-secondary">30% của 4.200.000đ thu nhập đã phát sinh, chưa thanh toán</p>
        </div>
      </div>

      {notEligible && (
        <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)]">
          <InformMessage hierarchy="warning" body="Bạn có thể ứng sau kỳ thu nhập đầu tiên được xác nhận (dự kiến 05/12)." />
        </div>
      )}

      <SectionTitle title="Điều kiện & phí" />
      <ItemList className="px-[var(--vp-space-card-padding)]">
        <ItemListItem label="Hạn mức" metadata="Tối đa 30%" divider />
        <ItemListItem label="Số lần" metadata="2 lần/tháng" divider />
        <ItemListItem label="Phí" sublabel={tier >= 1 ? `Ưu đãi nhờ hạng ${tierName(tier)}` : "Chưa áp dụng"} metadata={tier >= 1 ? ["Phí cao", "Phí trung bình", "Phí thấp", "Miễn phí"][tier - 1] : "—"} divider />
        <ItemListItem label="Hoàn trả" metadata="Tự trừ vào kỳ thanh toán" />
      </ItemList>
      <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] typo-body-xs text-foreground-secondary">Ứng lương là ứng trước thu nhập đã phát sinh, không phải khoản vay.</p>

      {!needKyc && !notEligible && (
        <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-layout-clearance-glass-navigation-content)]">
          <TermsGroup>
            <Terms withCheckbox checked={c1} onChange={setC1}>Tôi đồng ý cho GSM chia sẻ thông tin thu nhập với VinPay để ứng lương.</Terms>
            <Terms withCheckbox checked={c2} onChange={setC2}>Tôi đã đọc <a href="#">Điều khoản liên kết tài khoản VinPay</a>.</Terms>
          </TermsGroup>
        </div>
      )}

      <FixedBottom showHomeIndicator>
        {needKyc ? <Button className="w-full" onClick={() => router.push(href("/driver-care/ekyc", { from: "ung-luong" }))}>Xác thực tài khoản để ứng lương</Button>
          : <Button className="w-full" disabled={notEligible || !c1 || !c2}>Ứng ngay</Button>}
      </FixedBottom>
    </DCScreen>
  )
}
