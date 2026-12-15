/* Một nguồn giao dịch ví VinPay cho cả Lịch sử (core-wallet F22) và chuông thông báo Trang chủ VinClub.
 * = giao dịch mới tạo trong VinClub (sổ localStorage, cùng origin) + giao dịch mẫu. Dữ liệu mẫu. */
export type WalletHistoryRow = { id: string; title: string; recipient: string; amount: number; status: "success" | "pending" | "failed"; source: string; date: string; time?: string; kind?: string;
  /** Loại giao dịch = key HISTORY_DETAIL_SOURCE (core-wallet/flows/_history-detail-source.ts) hoặc "bill"; quyết định màn chi tiết. */
  type?: string;
  /** Hoá đơn có nhà cung cấp + kỳ: dòng 2 của dòng lịch sử = "<provider> · <period>" (review 30/11 v.thanhmt12 LD-list-ready,
   *  "Với Internet, format của dòng #2 này đang là: Tên nhà cung cấp + Kỳ thanh toán"). recipient giữ chuỗi cũ cho tìm kiếm / lọc / chi tiết. */
  provider?: string; period?: string };

export const PAYMENT_LEDGER_KEY = "vinclub:december:payment-ledger:v1";

export const WALLET_HISTORY_SEED: WalletHistoryRow[] = [
  { id: "figma-1", type: "topup", title: "Nạp tiền", recipient: "Từ Techcombank", amount: 1200000, status: "success", source: "bank", date: "10/03/2026" },
  { id: "figma-2", type: "earn-profit", title: "Nhận lãi", recipient: "Từ VinPay Earn", amount: 2350, status: "success", source: "wallet", date: "10/03/2026" },
  { id: "figma-3", type: "bill", title: "Thanh toán", recipient: "Hoá đơn điện", amount: -485000, status: "success", source: "wallet", date: "10/03/2026" },
  { id: "figma-4", type: "loan-disburse", title: "Nhận tiền", recipient: "Từ Vay nhanh", amount: 5000000, status: "success", source: "wallet", date: "10/03/2026" },
  { id: "figma-5", type: "withdraw", title: "Rút tiền", recipient: "Về Techcombank", amount: -150000, status: "success", source: "bank", date: "10/10/2025" },
  { id: "figma-6", type: "p2p", title: "Chuyển tiền", recipient: "Đến HOANG MINH VU", amount: -150000, status: "pending", source: "wallet", date: "10/03/2026" },
  { id: "figma-7", type: "p2p", title: "Chuyển tiền", recipient: "Đến HOANG MINH VU", amount: 150000, status: "failed", source: "wallet", date: "10/03/2026" },
  { id: "figma-8", type: "earn-topup", title: "Chuyển tiền", recipient: "Đến VinPay Earn", amount: -150000, status: "success", source: "wallet", date: "10/03/2026" },
  /* review 30/11 v.thanhmt12 LD-list-ready "Hiển thị toàn bộ loại giao dịch lên đây… cashback, cashloan": các loại còn thiếu so với
     bảng "Tất cả loại giao dịch" (registry/features/history/screens.tsx ROW_TYPES = PRD VinClub LSGD 3.3) và mẫu Chi tiết
     (registry/lib/fixtures/receipt-profiles.ts). Tên + dòng 2 lấy từ hai nguồn đó; ngày 01–02/2026 để nhóm Tháng 3/2026 ở đầu giữ nguyên; đặt sau figma-8 để danh sách không sắp xếp (Lịch sử VAS) vẫn theo ngày. */
  { id: "type-received", type: "received", title: "Nhận tiền", recipient: "Từ NGUYEN THI LAN", amount: 200000, status: "success", source: "wallet", date: "26/02/2026", time: "20:05" },
  { id: "type-received-bank", type: "received-bank", title: "Nhận tiền qua mã QR", recipient: "Từ TRAN VAN BINH · Vietcombank", amount: 300000, status: "success", source: "wallet", date: "25/02/2026", time: "18:30" },
  { id: "type-qr-pay", type: "qr-pay", title: "Chuyển tiền", recipient: "Đến Highlands Coffee · QR V-Smart", amount: -55000, status: "success", source: "wallet", date: "24/02/2026", time: "08:12" },
  { id: "type-cashback", type: "refund", title: "Hoàn tiền từ Khuyến mãi", recipient: "Ưu đãi Thứ Sáu vui vẻ", amount: 15000, status: "success", source: "wallet", date: "20/02/2026", time: "12:40" },
  { id: "type-postpaid-refund", type: "refund-postpaid", title: "Hoàn tiền", recipient: "Từ Viettel" /* cùng bên gửi với Chi tiết F21-S65 (mô tả Thuê bao ***4321 lấy từ mẫu); ngắn để không bị cắt */, amount: 320000, status: "success", source: "wallet", date: "18/02/2026", time: "10:02" },
  { id: "type-postpaid", type: "postpaid", title: "Trả sau", recipient: "Viettel", amount: -320000, status: "failed", source: "wallet", date: "18/02/2026", time: "09:42" },
  { id: "type-earn-withdraw", type: "earn-withdraw", title: "Rút Sinh lời", recipient: "Về Tài khoản chính", amount: 100000, status: "success", source: "wallet", date: "15/02/2026", time: "07:30" },
  { id: "type-loan-repay", type: "loan-repay", title: "Thanh toán khoản vay", recipient: "Dư nợ Vay nhanh", amount: -1250000, status: "success", source: "wallet", date: "12/02/2026", time: "09:00" },
  { id: "type-water", type: "bill", title: "Thanh toán", recipient: "Hoá đơn nước", amount: -185000, status: "success", source: "wallet", date: "10/02/2026", time: "19:20" },
  { id: "type-vas-loan", type: "bill", title: "Khoản vay", recipient: "Home Credit", amount: -1250000, status: "success", source: "wallet", date: "08/02/2026", time: "11:11" },
  { id: "type-phone-topup", type: "bill", title: "Nạp tiền điện thoại", recipient: "Viettel · 0987654321", amount: -100000, status: "success", source: "wallet", date: "05/02/2026", time: "21:15" },
  { id: "type-data", type: "bill", title: "Nạp 4G/5G", recipient: "Viettel · 0987654321", amount: -70000, status: "success", source: "wallet", date: "03/02/2026", time: "16:48" },
  { id: "type-card", type: "bill", title: "Mua mã thẻ", recipient: "Viettel · 2 thẻ 100.000đ", amount: -200000, status: "success", source: "wallet", date: "01/02/2026", time: "13:05" },
  { id: "type-insurance", type: "bill", title: "Bảo hiểm", recipient: "TNDS xe máy · Bảo Việt", amount: -66000, status: "success", source: "wallet", date: "28/01/2026", time: "10:20" },
  { id: "type-train", type: "bill", title: "Vé tàu", recipient: "Hà Nội → Đà Nẵng", amount: -850000, status: "success", source: "wallet", date: "20/01/2026", time: "15:30" },
  { id: "figma-9", type: "bank", title: "Chuyển tiền ngân hàng", recipient: "Đến NGUYEN VAN MANH", amount: -150000, status: "success", source: "bank", date: "10/10/2025" },
  { id: "figma-10", type: "refund", title: "Hoàn tiền", recipient: "Hoá đơn nước", amount: 150000, status: "success", source: "wallet", date: "10/10/2025" },
  { id: "figma-11", type: "qr", title: "Quét QR", recipient: "Tại Circle K Đồng Khởi", amount: -25000, status: "success", source: "wallet", date: "10/10/2025" },
  { id: "figma-12", type: "bill", title: "Thanh toán", recipient: "Hoá đơn Internet", provider: "FPT Telecom", period: "Kỳ 10/2025", amount: -150000, status: "success", source: "wallet", date: "10/10/2025" },
];

type LedgerTx = { id: string; title: string; amount: number; kind: string; at: string; source?: string; detail?: string };

/* Giao dịch tạo trong VinClub (Nạp, QR, hóa đơn…), mới nhất trước. Gọi ở client. */
export function readLedgerHistory(): WalletHistoryRow[] {
  try {
    const raw = localStorage.getItem(PAYMENT_LEDGER_KEY);
    const txs: LedgerTx[] = raw ? JSON.parse(raw).transactions ?? [] : [];
    return txs.map(t => {
      const d = new Date(t.at);
      const pad = (n: number) => String(n).padStart(2, "0");
      return { id: `l-${t.id}`, type: t.kind === "topup" || t.kind === "withdraw" || t.kind === "bill" || t.kind === "insurance" ? t.kind : undefined /* user 30/11 "sai icon": Bảo hiểm = transaction icon insurance */, title: t.title, recipient: t.detail || (t.kind === "topup" ? "Từ Techcombank" : t.kind === "withdraw" ? "Về Techcombank" : "Ví VinPay"), amount: t.kind === "topup" ? Math.abs(t.amount) : -Math.abs(t.amount), status: "success" as const, source: t.source === "bank" ? "bank" : "wallet", date: `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`, time: `${pad(d.getHours())}:${pad(d.getMinutes())}`, kind: t.kind };
    });
  } catch { return []; }
}

export function readWalletHistory(): WalletHistoryRow[] { return [...readLedgerHistory(), ...WALLET_HISTORY_SEED]; }
