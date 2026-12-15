"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 1452:52302 "Chi tiết khoản vay" (Khoản vay 234***535; frame rời trong section 64:314623)
 *   Header nút X → thẻ "Kỳ thanh toán 12/08/2026" (dải cyan + ảnh lịch) · Dư nợ đến hạn · "Tất toán khoản vay"
 *   → hàng "Lịch thanh toán khoản vay" (mục ④ "Xem lịch thanh toán" Figma ghi [chưa làm]) → thẻ "Thông tin khoản vay"
 *   + "Xem hợp đồng vay". Nền Background/Secondary.
 * Dựng: FlowHeader close · LoanCard · Button secondary 40 · ItemListItem · ContractLink (dùng chung với Lịch sử khoản vay).
 */

import Image from "next/image"
import { ArrowDown01Icon, Calendar03Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ContractLink, LOAN, LoanCard, QL_ASSET, icon, vnd } from "./_shared"

export function DetailScreen() {
  const { go } = useFlow()
  return (
    <Screen header={<FlowHeader nav="close" title="Khoản vay 234***535" />} className="bg-secondary">
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
        <LoanCard className="gap-[var(--vp-space-inline-lg)] overflow-hidden p-0 pb-[var(--vp-space-card-padding-compact)]">
          <div className="flex h-[48px] items-center justify-between bg-decor-cyan-subtle pl-[var(--vp-space-card-padding-compact)]">
            <p className="typo-title-xs-subtle text-foreground">Kỳ thanh toán 12/08/2026</p>
            <Image src={`${QL_ASSET}/detail-calendar.png`} alt="" width={48} height={48} className="size-[48px] object-contain" />
          </div>
          <div className="flex items-center gap-[var(--vp-space-inline-md)] px-[var(--vp-space-card-padding-compact)]">
            <p className="min-w-0 flex-1 typo-body-m text-foreground-secondary">Dư nợ đến hạn</p>
            <p className="typo-title-l tabular-nums text-foreground">{vnd(LOAN.due)}</p>
            <span className="text-foreground">{icon(ArrowDown01Icon, 20)}</span>
          </div>
          <div className="px-[var(--vp-space-card-padding-compact)]">
            <Button variant="secondary" size="40" className="w-full" onClick={() => go("quan-ly-pay-settle")}>
              Tất toán khoản vay
            </Button>
          </div>
        </LoanCard>

        <LoanCard className="py-0">
          <ItemListItem label="Lịch thanh toán khoản vay" prefix={icon(Calendar03Icon)} prefixType="icon" showChevron />
        </LoanCard>

        <LoanCard className="gap-[var(--vp-space-inline-xs)] pb-0">
          <p className="typo-title-s text-foreground">Thông tin khoản vay</p>
          <p className="pb-[var(--vp-space-stack-sm)] typo-body-m text-foreground-secondary">
            {LOAN.amount} | {LOAN.tenor}
          </p>
          <ContractLink />
        </LoanCard>
      </div>
    </Screen>
  )
}
