import { returnToWallet } from "./host-return"
/** Trang chủ Sinh lời = thẻ Sinh lời trong Tiện ích → Ví của tôi (WalletDeck), giữ brand đang xem.
 *  user 2026-12-10: "xóa … /sinhloi/dashboard … outdate 3 tháng r", "trong tiện ích ví của tôi mà". */
export function earnHome(): string {
  const brand = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get("brand")
  return `/ui-templates/sumeria/vsp?walletDesign=noir&deck=earn${brand ? `&brand=${encodeURIComponent(brand)}` : ""}`
}

/** Huy 15/12 "phải đi dc full luồng sinh lời vào lại ví của tôi": mọi lối "về Sinh lời" — chạy trong Ví (iframe) thì báo Ví đóng khung
 *  và mở thẻ Sinh lời đã bật (host-return); chỉ khi mở trang riêng mới điều hướng tới earnHome(). Không nạp trang ví vào trong khung (ví lồng ví). */
export function goEarnHome(push: (href: string) => void, earnOn = true) {
  if (returnToWallet(earnOn)) return
  push(earnHome())
}
