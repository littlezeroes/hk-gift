"use client"

import { useSyncExternalStore } from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { serviceVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual"

/** Icon dịch vụ Sinh lời (Huy 09/12 "gen lại icon service sinh lời theo hình đã chốt theo style của Vinclub", Figma 40027704:72008):
 *  VinClub = ba chồng xu vàng + mũi tên xanh ngọc trên đế bạc (visual system service--earn-coins); GSM = icon gốc GSM service-icons-v2/gsm/earn;
 *  ?earnIcon=v1 = icon cũ để so sánh. Một nguồn cho mọi chỗ: ô Tiện ích, thẻ nhắc, sheet Nạp vào Sinh lời, logo VinPay Earn ở màn số tiền / biên lai / chi tiết. */
export const EARN_SERVICE_ICON_V1 = "/sinhloi/intro/earn-hero-chart.webp?v=arrow-v1"
export const EARN_SERVICE_ICON = serviceVisualUrl("earn-coins")
export const EARN_SERVICE_ICON_GSM = "/vinclub-visual/service-icons-v2/gsm/earn.png"

export function earnServiceIcon({ gsm = false, v1 = false }: { gsm?: boolean; v1?: boolean } = {}) {
  if (v1) return EARN_SERVICE_ICON_V1
  return gsm ? EARN_SERVICE_ICON_GSM /* Huy 15/12 "sinh lời mày lấy nhầm của VCL rồi nó là của GSM": GSM = icon Sinh lời gốc GSM (xu vàng + mũi tên xanh) */ : EARN_SERVICE_ICON
}

/* Engine đổi brand bằng <html data-brand> không reload (26/11 "ko switch dc brand") → theo dõi attribute, ?brand chỉ là dự phòng lúc SSR. */
const subscribeBrand = (onChange: () => void) => { const o = new MutationObserver(onChange); o.observe(document.documentElement, { attributes: true, attributeFilter: ["data-brand"] }); return () => o.disconnect() }

export function useEarnServiceIcon() {
  const params = useSearchParams()
  const gsm = useSyncExternalStore(subscribeBrand, () => document.documentElement.dataset.brand === "gsm", () => params.get("brand") === "gsm")
  return earnServiceIcon({ gsm, v1: params.get("earnIcon") === "v1" })
}

/** Logo VinPay Earn bên gửi / bên nhận (44px) — dùng ở biên lai và chi tiết giao dịch. */
export function EarnServiceIcon({ size = 44, className }: { size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={useEarnServiceIcon()} alt="" width={size} height={size} className={className} />
}
