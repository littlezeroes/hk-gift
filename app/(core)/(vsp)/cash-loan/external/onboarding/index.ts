import { createElement } from "react"
import type { ScreenDef } from "../_kit/types"
import { OnboardingIntro } from "./intro"
import { OnboardingSteps } from "./steps"
import { OnboardingIneligible } from "./ineligible"
import { OnboardingPartners } from "./partners"
import { OnboardingReloan } from "./reloan"

/* Figma B59vkwL2oTi5tjhBfNij3p · section 64:214502 "Onboarding" — thứ tự theo flow */
export const screens: ScreenDef[] = [
  { id: "onboarding-intro", title: "Vay nhanh VinPay — giới thiệu", figmaNode: "215:46354", Component: OnboardingIntro },
  {
    id: "onboarding-privacy-sheet",
    title: "Sheet · Chính sách quyền riêng tư",
    figmaNode: "1481:48674",
    Component: () => createElement(OnboardingIntro, { initialSheet: "privacy" }),
  },
  {
    id: "onboarding-terms-sheet",
    title: "Sheet · Điều khoản và điều kiện",
    figmaNode: "1481:49008",
    Component: () => createElement(OnboardingIntro, { initialSheet: "terms" }),
  },
  { id: "onboarding-partners", title: "Đối tác giải ngân", figmaNode: "314:132035", Component: OnboardingPartners },
  { id: "onboarding-steps", title: "Vay nhanh — 4 bước", figmaNode: "1746:92007", Component: OnboardingSteps },
  { id: "onboarding-ineligible", title: "Chưa có gói vay phù hợp", figmaNode: "191:54589", Component: OnboardingIneligible },
  { id: "onboarding-reloan", title: "Quỹ dự phòng (reloan)", figmaNode: "458:55103", Component: OnboardingReloan },
  {
    id: "onboarding-fraud-sheet",
    title: "Sheet · Cảnh báo lừa đảo",
    figmaNode: "206:63605",
    Component: () => createElement(OnboardingReloan, { initialFraudOpen: true }),
  },
]
