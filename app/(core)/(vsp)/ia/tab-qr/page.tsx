"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { QrCode, Copy, Share2 } from "lucide-react"


export default function TabQR() {
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <div className="h-[44px] px-[var(--vp-space-card-padding)] flex items-end justify-between text-xs font-semibold">
        <span>9:41</span>
        <div className="flex items-center gap-[var(--vp-space-detail-gap)]">
          <div className="flex gap-[var(--vp-space-detail-gap)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <div className="flex gap-[var(--vp-space-detail-gap)] ml-[var(--vp-space-inline-xs)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <DeviceBattery />
        </div>
      </div>

      <div className="h-[56px] px-[var(--vp-space-card-padding)] flex items-center justify-center">
        <p className="text-[18px] font-bold">QR</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-[var(--vp-space-card-padding)]">
        {/* Tabs */}
        <div className="flex gap-[var(--vp-space-inline-xs)] bg-secondary rounded-full p-[var(--vp-space-detail-gap)] mb-[var(--vp-space-section-group-gap)]">
          <button className="bg-foreground text-background rounded-full px-[var(--vp-space-card-padding-spacious)] py-[var(--vp-space-stack-sm)] text-[13px] font-semibold">Nhận tiền</button>
          <button className="text-foreground-secondary rounded-full px-[var(--vp-space-card-padding-spacious)] py-[var(--vp-space-stack-sm)] text-[13px] font-semibold">Quét mã</button>
        </div>

        {/* QR Code placeholder */}
        <div className="w-[220px] h-[220px] bg-secondary rounded-[var(--vp-radius-card-medium)] flex items-center justify-center">
          <div className="w-[180px] h-[180px] border-2 border-foreground/20 rounded-[var(--vp-radius-input)] flex items-center justify-center">
            <QrCode size={120} className="text-foreground/30" />
          </div>
        </div>

        <p className="text-[16px] font-bold mt-[var(--vp-space-stack-xl)]">Nguyễn Huy Kiều</p>
        <p className="text-[13px] text-foreground-secondary mt-[var(--vp-space-detail-gap)]">VinPay · 0912***456</p>

        {/* Actions */}
        <div className="flex gap-[var(--vp-space-inline-lg)] mt-[var(--vp-space-section-gap)]">
          <button className="flex items-center gap-[var(--vp-space-inline-sm)] bg-secondary rounded-full px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-block-inset)]">
            <Copy size={16} />
            <span className="text-[13px] font-semibold">Sao chép</span>
          </button>
          <button className="flex items-center gap-[var(--vp-space-inline-sm)] bg-secondary rounded-full px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-block-inset)]">
            <Share2 size={16} />
            <span className="text-[13px] font-semibold">Chia sẻ</span>
          </button>
        </div>

        <p className="text-[11px] text-foreground-secondary mt-[var(--vp-space-stack-lg)]">Quét mã VietQR để nhận tiền</p>
      </div>

      {/* Bottom Nav */}
      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài khoản"]} active="QR" />
    </div>
  )
}
