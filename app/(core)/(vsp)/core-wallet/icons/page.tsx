"use client"
/* Bộ icon đang dùng ở khu Thanh toán (user 2026-11-17 "icon các icon"): rendered with the real components, so this page is
   always what the app shows. Transaction = line glyph on the grey round shape · Service = 3D pearl + metal · VPoint = coin. */
import { Header } from "@vsp/design-system/components/composite/header/header"
import { TypeGlyph } from "../flows/_type-glyph"
import { serviceArtUrl, type ServiceArtKey } from "@vinpay/lib/service-art"

const TRANSACTIONS: [string, string][] = [
  ["topup", "Nạp tiền"], ["withdraw", "Rút tiền"], ["p2p", "Chuyển tiền"], ["bank", "Chuyển ngân hàng"], ["received", "Nhận tiền"],
  ["refund", "Hoàn tiền"], ["payment", "Thanh toán"], ["bill", "Hóa đơn"], ["qr", "Quét QR"], ["earn-topup", "Nạp Sinh lời"],
  ["earn-withdraw", "Rút Sinh lời"], ["earn-profit", "Lợi nhuận"], ["loan-disburse", "Giải ngân"], ["loan-repay", "Trả khoản vay"],
]
const SERVICES: [ServiceArtKey | "saving" | "insurance" | "bank" | "scan", string][] = [
  ["electric", "Điện"], ["water", "Nước"], ["internet", "Internet"], ["topup", "Nạp tiền ĐT"], ["data", "Data"], ["card", "Mã thẻ"],
  ["loan", "Khoản vay"], ["bill", "Hóa đơn"], ["saving", "Sinh lời"], ["insurance", "Bảo hiểm"], ["bank", "Ngân hàng"], ["scan", "Quét QR"],
]

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-3 gap-x-[var(--vp-space-inline-lg)] gap-y-[var(--vp-space-stack-xl)] rounded-20 bg-background p-[var(--vp-space-card-padding-spacious)] sm:grid-cols-6">{children}</div>
}
function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)] text-center typo-body-xs text-foreground-secondary">{children}<span>{label}</span></div>
}

export default function IconsPage() {
  return <main className="min-h-dvh bg-[var(--sub-primary)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] text-foreground">
    <div className="mx-auto flex max-w-[960px] flex-col gap-[var(--vp-space-stack-md)]">
      <Header hostTypography variant="large-title" largeTitle="Bộ icon Thanh toán" showStatusBar={false} background={false} />
      <p className="typo-body-m text-foreground-secondary">Ba nhóm, không trộn lẫn: giao dịch là icon nét trên nền tròn xám; dịch vụ là đồ vật 3D ngọc trai + kim loại; VPoint là đồng xu gốc.</p>

      <h3 className="mt-[var(--vp-space-stack-lg)] typo-title-m">Icon giao dịch</h3>
      <p className="typo-body-s text-foreground-secondary">Dòng Lịch sử và ảnh lớn ở Kết quả / Chi tiết giao dịch.</p>
      <Grid>{TRANSACTIONS.map(([type, label]) => <Cell key={type} label={label}><TypeGlyph type={type} size={48} /></Cell>)}</Grid>

      <h3 className="mt-[var(--vp-space-stack-lg)] typo-title-m">Icon dịch vụ</h3>
      <p className="typo-body-s text-foreground-secondary">Ô dịch vụ VAS, tiêu đề "Thanh toán [dịch vụ]", thẻ bên giao dịch (Sinh lời, Vay, nhà cung cấp).</p>
      <Grid>{SERVICES.map(([key, label]) => <Cell key={key} label={label}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={serviceArtUrl(key as ServiceArtKey).replace(/\/[a-z-]+\.png$/, `/${key}.png`)} alt="" width={56} height={56} />
      </Cell>)}</Grid>

      <h3 className="mt-[var(--vp-space-stack-lg)] typo-title-m">VPoint</h3>
      <p className="typo-body-s text-foreground-secondary">Mọi giao dịch VPoint dùng đồng xu VPoint gốc, giữ nguyên.</p>
      <Grid><Cell label="Đồng xu VPoint">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/vinclub/dls/vpoint.png" alt="" width={48} height={48} />
      </Cell></Grid>
    </div>
  </main>
}
