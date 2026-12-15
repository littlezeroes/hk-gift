"use client"
import { VINCLUB_APP_ORIGIN, VINPAY_APP_ORIGIN } from "@core/lib/app-origins"
import { getEarnBalances, setEarnBalances } from "./earn-balances"

/* Ví mở Sinh lời kèm ?earnBalance=&walletBalance= ở trang ĐẦU; điều hướng nội bộ làm mất query → ghi nhận ngay khi tải module
   để số dư trả về Ví đúng (vừa đăng ký = 0đ, không phải số mẫu). */
if (typeof window !== "undefined") {
  const q = new URLSearchParams(window.location.search), earn = q.get("earnBalance"), wallet = q.get("walletBalance")
  if (earn && wallet && /^\d{1,12}$/.test(earn) && /^\d{1,12}$/.test(wallet)) setEarnBalances({ earnBalance: Number(earn), walletBalance: Number(wallet) })
}

/** user 30/11 "prototype sinh lời bug… kiểm tra tất cả cho prototype smooth": khi Sinh lời chạy trong Ví (iframe của VinPay/VinClub),
 *  mọi lối "về trang Sinh lời" trả về thẻ Sinh lời trong Ví của tôi (WalletDeck) thay vì /sinhloi/dashboard cũ.
 *  `earnOn` = Sinh lời đã bật (sau Đăng ký thành công, nạp/rút…). Trả true nếu đã gửi cho host. */
export function returnToWallet(earnOn = true): boolean {
  if (typeof window === "undefined" || window.parent === window) return false
  try {
    const origin = new URL(document.referrer).origin
    if (![VINPAY_APP_ORIGIN, VINCLUB_APP_ORIGIN].includes(origin)) return false
    window.parent.postMessage({ type: "vsp:home", ...(earnOn ? { earn: "on", ...getEarnBalances() } : {}) }, origin)
    return true
  } catch { return false }
}
