"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 191:54589 "[VSP] Status Screen"
 * Nhánh NO của Flow shape "Đủ điều kiện vay?" (64:214506) sau CTA "Bắt đầu" ở màn 4 bước.
 */

import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { ASSET } from "./_shared"

export function OnboardingIneligible() {
  const { go } = useFlow()
  return (
    <Screen
      header={<Header hostTypography />}
      bottom={
        <FixedBottom showHomeIndicator>
          <Button className="w-full" onClick={() => go("onboarding-intro")}>Đóng</Button>
        </FixedBottom>
      }
    >
      <FeedbackState
        variant="status"
        className="pt-[calc(2_*_var(--vp-space-section-break))]"
        icon={<img src={`${ASSET}/ineligible.png`} alt="" className="size-[200px] object-contain" />}
        title="Rất tiếc, bạn chưa có gói vay phù hợp lúc này"
        description="Đừng lo lắng, hãy tiếp tục chi tiêu và sử dụng dịch vụ thường xuyên trên VinPay để nâng cao cơ hội vay trong tương lai."
      />
    </Screen>
  )
}
