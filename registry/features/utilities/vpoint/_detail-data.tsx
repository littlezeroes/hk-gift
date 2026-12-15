"use client"
/** VPoint → Chi tiết giao dịch data on the shared VinPay template (flows/_transaction-detail.tsx).
 *  Fields from Figma "VinClub · Sitemap STAGING" (yn9dmCEvFll3VRFG9DdbKt 4:887, Luồng 17 · Lịch sử VPoint):
 *  17-08 Chuyển VPoint thất bại: Lý do, Người nhận, Thời gian chuyển, Mã giao dịch.
 *  17-09 Nạp VPoint thành công: Mã giao dịch, Thời gian, Số lượng VPoint, Tổng thanh toán (Đã bao gồm VAT), Phương thức thanh toán.
 *  Trạng thái is the template's status line, Lý do its notice. Tích/Tiêu/Hoàn have no v1 detail frame: same template, own rows. */
import type { TransactionDetailData } from "@core-app/(vsp)/core-wallet/flows/_transaction-detail"
import { formatDong, formatPoints, type VPointTxn } from "./_data"
import { Coin, maskPhone } from "./_shared"
import { TypeGlyph } from "@registry/blocks/receipt/type-glyph"
import { vpointGlyph } from "@registry/lib/history-taxonomy"

/** VPoint rows and hero use the real VPoint coin, unchanged (user 2026-11-17 "đồng xu VPoint phải giữ nguyên").
 *  Absolute URL, so HistoryTransactionRow shows it as-is. `t` is kept so callers stay the same. */
export const vpointArt = (_t?: Pick<VPointTxn, "kind" | "amount">) => "/vinclub/dls/vpoint.png"

const Initial = ({ name }: { name: string }) => <span aria-hidden className="grid size-[var(--vp-size-avatar)] shrink-0 place-items-center rounded-[var(--vp-radius-media-round)] bg-[var(--vp-color-background-surface-secondary)] vp-type-title-s">{name.trim().charAt(0).toUpperCase()}</span>

/* PO 08/12 VP-history-receive 60c19ba4: tiêu đề Chi tiết không lặp "VPoint" đã ở dòng số lượng ngay dưới → "Nhận điểm", "Tích điểm"…
   Chỉ đổi tiêu đề Chi tiết; tên giao dịch trong danh sách, nút và màn nghiệp vụ (Nạp VPoint, Chuyển VPoint) giữ nguyên. */
const detailService = (title: string) => title.replace(/ VPoint$/, " điểm")
export function vpointDetailData(t: VPointTxn): TransactionDetailData {
  /* Hero = the same transaction icon as VinPay for this kind (user 2026-11-26); the coin stays on the wallet party row. */
  const glyph = vpointGlyph(t.kind, t.amount)
  const base = { hero: glyph ? <TypeGlyph type={glyph} size={56} tone="warn" /> : <Coin size={56} />, service: detailService(t.title), amount: t.amount, unit: "VPoint", incoming: t.amount > 0, status: t.status, id: t.id, time: `${t.time} • ${t.date}` }
  if (t.kind === "topup") return { ...base,
    notice: t.status === "pending" ? "Giao dịch đang được xử lý. VPoint sẽ được cộng vào tài khoản khi giao dịch hoàn tất." : t.reason,
    rows: [
      { label: "Số lượng VPoint", value: formatPoints(t.amount) },
      ...(t.total ? [{ label: "Tổng thanh toán", value: formatDong(t.total), hint: "Đã bao gồm VAT" }] : []),
      { label: "Phương thức thanh toán", value: t.method ?? t.party },
    ] }
  if (t.kind === "transfer") {
    const who = t.counterpart?.name ?? t.party.replace(/^(Đến|Từ)\s+/, "")
    return { ...base, notice: t.reason,
      parties: [{ name: who, description: `${t.amount < 0 ? "Người nhận" : "Người gửi"}${t.counterpart ? ` · ${maskPhone(t.counterpart.phone)}` : ""}`, art: <Initial name={who} /> }],
      note: t.note }
  }
  if (t.kind === "earn") return { ...base, rows: [
    { label: "Nguồn", value: t.source ?? t.party },
    ...(t.orderValue ? [{ label: "Giá trị giao dịch", value: formatDong(t.orderValue) }] : []),
  ] }
  return { ...base, rows: [{ label: "Nội dung", value: t.party }] }
}
