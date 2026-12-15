// Figma B59vkwL2oTi5tjhBfNij3p — section 64:314623 "Quản lý khoản vay" (trừ ① 247:47050: state ở trang-thai-loans-*)
//   ② Trả nợ theo trạng thái 248:40531 · ③ Thanh toán dùng chung 248:48380 · ④ Tất toán 248:48387 · ⑤ Tiện ích 248:48391
//   + 1452:52302 Chi tiết khoản vay. Bỏ: "Xem lịch thanh toán [chưa làm]" 294:49574, "Chi tiết khoản vay old" 314:135672,
//   frame bàn phím mở (micro-state), 64:314722 ảnh QR lưu về máy (file, không phải màn).
import { createElement } from "react"
import type { ScreenDef } from "../_kit/types"
import { loansState } from "../trang-thai/loans-screen"
import { payState } from "./pay-screen"
import { qrState } from "./qr-screen"
import { ContractScreen, historyState } from "./history-screen"
import { FaqDetailScreen, FaqGroupSheet, FaqScreen } from "./faq-screen"
import { DetailScreen } from "./detail-screen"

export const screens: ScreenDef[] = [
  // ② Danh sách khoản vay theo trạng thái trả nợ (64:314643 chưa đến hạn = trang-thai-loans)
  { id: "quan-ly-loans-due", title: "Danh sách khoản vay · Đến hạn thanh toán (5 ngày trước hạn)", figmaNode: "64:314683", Component: loansState("due") },
  { id: "quan-ly-loans-partial", title: "Danh sách khoản vay · Đã thanh toán một phần", figmaNode: "64:314680", Component: loansState("partial") },
  { id: "quan-ly-loans-paid", title: "Danh sách khoản vay · Đã thanh toán kỳ này, chờ kỳ tiếp", figmaNode: "285:41927", Component: loansState("paid") },
  { id: "quan-ly-loans-overdue", title: "Danh sách khoản vay · Trễ 1 kỳ, chưa đến hạn kỳ tiếp", figmaNode: "64:314684", Component: loansState("overdue") },
  { id: "quan-ly-loans-overdue-due", title: "Danh sách khoản vay · Trễ 1 kỳ và đến hạn kỳ tiếp", figmaNode: "64:314685", Component: loansState("overdue-due") },
  { id: "quan-ly-loans-noti", title: "Danh sách khoản vay · Noti đã thanh toán", figmaNode: "64:314736", Component: loansState("upcoming", true) },
  { id: "quan-ly-detail", title: "Chi tiết khoản vay", figmaNode: "1452:52302", Component: DetailScreen },

  // Thanh toán khoản vay — chọn số tiền
  { id: "quan-ly-pay", title: "Thanh toán khoản vay · Dư nợ đến hạn", figmaNode: "296:38936", Component: payState("due") },
  { id: "quan-ly-pay-total", title: "Thanh toán khoản vay · Tất toán tổng dư nợ", figmaNode: "64:314646", Component: payState("total") },
  { id: "quan-ly-pay-settle", title: "Thanh toán khoản vay · Chỉ còn tất toán", figmaNode: "285:41929", Component: payState("settle") },
  { id: "quan-ly-pay-overdue", title: "Thanh toán khoản vay · Quá hạn", figmaNode: "206:119169", Component: payState("overdue") },
  { id: "quan-ly-pay-overdue-due", title: "Thanh toán khoản vay · Quá hạn và đến hạn", figmaNode: "206:119557", Component: payState("overdue-due") },
  { id: "quan-ly-pay-other", title: "Số tiền khác · Chưa nhập (CTA tắt)", figmaNode: "64:314657", Component: payState("other") },
  { id: "quan-ly-pay-other-min", title: "Số tiền khác · Dưới tối thiểu", figmaNode: "64:314655", Component: payState("other-min") },
  { id: "quan-ly-pay-other-max", title: "Số tiền khác · Vượt tổng dư nợ", figmaNode: "64:314654", Component: payState("other-max") },
  { id: "quan-ly-pay-other-valid", title: "Số tiền khác · Hợp lệ (CTA bật)", figmaNode: "64:314651", Component: payState("other-valid") },
  { id: "quan-ly-pay-noti", title: "Thanh toán khoản vay · Noti đã thanh toán", figmaNode: "64:314730", Component: payState("due", true) },

  // Chuyển khoản QR
  { id: "quan-ly-qr-loading", title: "Chuyển khoản QR · Đang tạo mã", figmaNode: "64:314715", Component: qrState("loading") },
  { id: "quan-ly-qr", title: "Chuyển khoản QR · Mã QR", figmaNode: "64:314714", Component: qrState("loaded") },
  { id: "quan-ly-qr-noti", title: "Chuyển khoản QR · Noti đã thanh toán", figmaNode: "64:314733", Component: qrState("noti") },
  { id: "quan-ly-qr-error", title: "Chuyển khoản QR · Tạo mã thất bại", figmaNode: "64:314720", Component: qrState("error") },
  { id: "quan-ly-qr-saved", title: "Chuyển khoản QR · Lưu mã thành công", figmaNode: "64:314721", Component: qrState("saved") },
  { id: "quan-ly-qr-save-failed", title: "Chuyển khoản QR · Lưu mã thất bại", figmaNode: "64:314723", Component: qrState("save-failed") },

  // Lịch sử · Hợp đồng
  { id: "quan-ly-history", title: "Lịch sử giao dịch", figmaNode: "294:61231", Component: historyState("tx") },
  { id: "quan-ly-history-empty", title: "Lịch sử giao dịch · Trống", figmaNode: "294:61232", Component: historyState("tx-empty") },
  { id: "quan-ly-history-loans", title: "Lịch sử khoản vay", figmaNode: "460:50139", Component: historyState("loans") },
  { id: "quan-ly-history-loans-empty", title: "Lịch sử khoản vay · Trống", figmaNode: "464:56228", Component: historyState("loans-empty") },
  { id: "quan-ly-contract", title: "Hợp đồng vay", figmaNode: "294:61128", Component: ContractScreen },
  { id: "quan-ly-contract-error", title: "Hợp đồng vay · Chưa tải được", figmaNode: "294:61125", Component: () => createElement(ContractScreen, { failed: true }) },

  // Câu hỏi thường gặp
  { id: "quan-ly-faq", title: "Câu hỏi thường gặp", figmaNode: "294:60724", Component: FaqScreen },
  { id: "quan-ly-faq-group", title: "Câu hỏi thường gặp · Sheet chọn nhóm", figmaNode: "314:132651", Component: FaqGroupSheet },
  { id: "quan-ly-faq-detail", title: "Câu hỏi thường gặp · Chi tiết", figmaNode: "64:314752", Component: FaqDetailScreen },
]
