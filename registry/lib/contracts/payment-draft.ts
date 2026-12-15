export type Draft = {
  product?: "earn"
  /** Nạp/Rút qua ngân hàng: true = tiền vào (nạp) / ra từ (rút) Số dư sinh lời thay vì số dư ví. Mặc định false (như ZaloPay). */
  viaEarn?: boolean
  /** Prototype account precondition, supplied by the host / preview fixture. */
  smartOtpActive?: boolean
  customerLevel?: 1 | 2 | 3
  earnBalance?: number
  purpose: "topup" | "withdraw" | "transfer" | "merchant"
  amount: string
  currency: "VND" | "LAK"
  contactName?: string
  beneficiary: string
  account: string
  bank: string
  note: string
  source: string
  fee: number
  rate: number
  origin: string
  /** Remaining limits supplied by the transaction context; editing the amount preserves them. */
  depositDailyRemaining?: number
  walletCapacityRemaining?: number
  walletBalance: number
  /** Scan QR "Có ngân hàng liên kết? NO": nguồn chỉ còn ví (+ Thêm liên kết). */
  noBanks?: boolean
  /** Trình bày bảng trạng thái nguồn tiền trong sheet "Xem tất cả" (user 2026-11-19): 1 = ví thiếu số dư · TCB chưa hỗ trợ · Earn bảo trì · Pay Later không lấy được số dư; 2 = ví không lấy được số dư · Earn/Pay Later thiếu số dư. */
  sourceDemo?: 1 | 2
  /** Ngân hàng vừa liên kết ở luồng Liên kết (F26): Nạp / Rút thêm nguồn này lên đầu, chọn sẵn (PRD 8 US_1.2). Mặc định không có. */
  linkedBank?: string
}
