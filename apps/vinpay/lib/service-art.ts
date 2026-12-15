import { serviceVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual"
/** Shared service identity artwork: approved champagne glass, satin silver/titanium and contextual colours. */
export type ServiceArtKey = "electric" | "water" | "internet" | "loan" | "topup" | "card" | "data" | "bill"

export const serviceArtUrl = (key: ServiceArtKey) => serviceVisualUrl(key)
/** Other V-Smart services that appear as a party (Earn, bank, insurance, QR…). */
export const vsmartServiceUrl = (name: "saving" | "loan" | "bank" | "insurance" | "scan" | "bill") => `/vas/icons-service/${name}.png`

/** Service of a ledger / history row from its kind and text ("vas-topup", "Hoá đơn Internet", "Nạp tiền điện thoại"…). */
export function serviceOfText(text: string): ServiceArtKey {
  const t = text.toLowerCase()
  return t.includes("internet") ? "internet" : t.includes("nước") ? "water" : t.includes("vay") || t.includes("vas-loan") ? "loan"
    : t.includes("data") ? "data" : t.includes("mã thẻ") || t.includes("vas-card") ? "card" : t.includes("điện thoại") || t.includes("vas-topup") ? "topup"
    : t.includes("điện") ? "electric" : "bill"
}
