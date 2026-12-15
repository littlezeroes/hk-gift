"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { ServiceShortcut } from "@vsp/design-system/components/composite/service-grid/service-grid";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { Search, Zap, Droplets, Wifi, Smartphone, CreditCard, BarChart3, Star, Building2, Car, GraduationCap, ChevronRight } from "lucide-react"


export default function OptionB() {
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <div className="h-[44px] px-[var(--vp-space-card-padding)] flex items-end justify-between text-xs font-semibold">
        <span>9:41</span>
        <div className="flex items-center gap-[var(--vp-space-detail-gap)]">
          <div className="flex gap-[var(--vp-space-detail-gap)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <DeviceBattery cap={false} />
        </div>
      </div>

      <div className="h-[56px] px-[var(--vp-space-card-padding)] flex items-center">
        <p className="text-[18px] font-bold">Thanh toán</p>
        <span className="ml-[var(--vp-space-inline-md)] text-[10px] font-bold bg-foreground text-background px-[var(--vp-space-inline-sm)] py-[var(--vp-space-detail-gap)] rounded-full">Option B</span>
      </div>

      <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-surface-block-inset)]">
        <div className="flex items-center gap-[var(--vp-space-item-gap-compact)] bg-secondary rounded-full px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
          <Search size={18} className="text-foreground-secondary" />
          <span className="text-[14px] text-foreground-secondary font-medium">Tìm dịch vụ, nhà cung cấp...</span>
        </div>
      </div>

      <div className="flex-1">
        {/* GRID FIRST — Smart sort, Vingroup in row 3 */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-item-gap-compact)]">Dịch vụ</p>
          <div className="grid grid-cols-4 gap-y-[var(--vp-space-item-content-gap)] gap-x-[var(--vp-space-inline-md)]">
            {[
              { icon: Zap, label: "Điện" },
              { icon: Droplets, label: "Nước" },
              { icon: Wifi, label: "Internet" },
              { icon: Smartphone, label: "Nạp ĐT" },
              { icon: CreditCard, label: "Mua thẻ" },
              { icon: BarChart3, label: "Data 4G" },
              { icon: CreditCard, label: "Trả vay" },
              { icon: Star, label: "Học phí" },
              { icon: Building2, label: "Vinhomes" },
              { icon: Car, label: "VinFast" },
              { icon: GraduationCap, label: "Vinschool" },
              { icon: Star, label: "Thêm" },
            ].map((s) => (
              <ServiceShortcut key={s.label} label={s.label} icon={<s.icon />} />
            ))}
          </div>
        </section>

        {/* Cần thanh toán — bills with CTA */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-stack-sm)]">Cần thanh toán</p>
          {[
            { icon: Zap, name: "EVN Hà Nội", desc: "Quá hạn 3 ngày", amount: "501.500 đ" },
            { icon: Wifi, name: "FPT Telecom", desc: "Hạn 25/03 · Mới", amount: "299.000 đ" },
          ].map((b,i) => (
            <button key={b.name} className={`w-full flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)] text-left ${i===0?"border-b border-border":""}`}>
              <div className="w-[40px] h-[40px] rounded-full bg-secondary flex items-center justify-center shrink-0">
                <b.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold">{b.name}</p>
                <p className="text-[12px] text-foreground-secondary">{b.desc}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[14px] font-bold">{b.amount}</p>
                <p className="text-[11px] font-semibold">Trả ngay</p>
              </div>
            </button>
          ))}
        </section>

        {/* Đã lưu */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-stack-sm)]">Đã lưu</p>
          {[
            { icon: Droplets, name: "SAWACO", desc: "Chưa có hoá đơn" },
            { icon: Smartphone, name: "0912 345 678", desc: "Viettel" },
          ].map((s,i) => (
            <button key={s.name} className={`w-full flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-surface-block-inset)] text-left ${i===0?"border-b border-border":""}`}>
              <div className="w-[36px] h-[36px] rounded-full bg-secondary flex items-center justify-center shrink-0">
                <s.icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold">{s.name}</p>
                <p className="text-[11px] text-foreground-secondary">{s.desc}</p>
              </div>
              <ChevronRight size={16} className="text-foreground-secondary" />
            </button>
          ))}
        </section>

        {/* Gần đây */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-sm)]">
          <div className="flex items-center justify-between mb-[var(--vp-space-stack-sm)]">
            <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px]">Gần đây</p>
            <InlineTextButton size="small">Tất cả</InlineTextButton>
          </div>
          {[
            { name: "Nạp tiền 0912...", amount: "-100.000 đ" },
            { name: "EVN Hà Nội", amount: "-1.250.000 đ" },
          ].map((tx,i) => (
            <div key={tx.name} className={`flex items-center justify-between py-[var(--vp-space-surface-block-inset)] text-[13px] ${i===0?"border-b border-border":""}`}>
              <span className="font-semibold">{tx.name}</span>
              <span className="text-foreground-secondary">{tx.amount}</span>
            </div>
          ))}
        </section>
      </div>

      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài khoản"]} active="Thanh toán" />
    </div>
  )
}
