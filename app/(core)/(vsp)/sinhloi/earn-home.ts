/** Trang chủ Sinh lời = thẻ Sinh lời trong Tiện ích → Ví của tôi (WalletDeck), giữ brand đang xem.
 *  user 2026-12-10: "xóa … /sinhloi/dashboard … outdate 3 tháng r", "trong tiện ích ví của tôi mà". */
export function earnHome(): string {
  const brand = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("brand")
  return `/ui-templates/sumeria/vsp?walletDesign=noir&deck=earn${brand ? `&brand=${encodeURIComponent(brand)}` : ""}`
}
