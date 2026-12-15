"use client"

import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { FundingDetails } from "@vsp/design-system/components/composite/funding-summary/funding-details"
import { EarnShader } from "@registry/blocks/phone-frame/background"
import { money } from "./_model"
import { useEarnServiceIcon } from "@core-app/(vsp)/sinhloi/earn-service-icon"
import { EARN_RATE } from "@vinpay-app/ui-templates/sumeria/vsp/wallet-data"

export function fundingYield(amount: number) {
  const rate = Number(EARN_RATE.match(/[\d,.]+/)?.[0].replace(",", ".") ?? 0)
  const daily = Math.floor(Math.max(0, amount) * rate / 100 / 365)
  return amount > 0 ? `+${money(daily)}đ/ngày` : EARN_RATE
}

export function EarnFundingSheet({ onClose }: { onClose: () => void }) {
  const earnIcon = useEarnServiceIcon()
  return <BottomSheet open onClose={onClose} onBack={onClose} closeIcon="x" title="Nạp vào Sinh lời">
    <FundingDetails rate={EARN_RATE} background={<EarnShader />}
      coin="/ui-templates/sumeria/vsp/earn/coin-gold.webp?v=earn-green-gold-v1"
      pig={earnIcon} /* user 02/12 "sai icon": heo → biểu đồ + đồng xu như thẻ Sinh lời */ onClose={onClose} />
  </BottomSheet>
}
