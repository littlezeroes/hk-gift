"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { WalletActionCard } from "@vsp/design-system/components/composite/card/card";
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { ServiceShortcut } from "@vsp/design-system/components/composite/service-grid/service-grid";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { Search, ChevronRight, Zap, Droplets, Wifi, Smartphone, CreditCard, BarChart3, Clapperboard, Train, Plane, Bus, Star, Bell, Clock } from "lucide-react"


export default function TabThanhToan() {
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

      <div className="h-[56px] px-[var(--vp-space-card-padding)] flex items-center">
        <p className="text-[18px] font-bold">Thanh toán</p>
      </div>

      {/* Search */}
      <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-surface-block-inset)]">
        <div className="flex items-center gap-[var(--vp-space-item-gap-compact)] bg-secondary rounded-full px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
          <Search size={18} className="text-foreground-secondary shrink-0" />
          <span className="text-[14px] text-foreground-secondary font-medium">Tìm dịch vụ, nhà cung cấp...</span>
        </div>
      </div>

      <div className="flex-1">
        {/* Sắp đến hạn — urgency cao nhất, lên đầu */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
          <div className="flex items-center justify-between mb-[var(--vp-space-stack-sm)]">
            <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px]">Sắp đến hạn</p>
            <Bell size={14} className="text-foreground-secondary" />
          </div>
          <WalletActionCard
            layout="notice"
            leading={<Zap />}
            title={"EVN Hà Nội"}
            description={"Hoá đơn tháng 4 · Hạn 15/04"}
            action={<div className="text-right shrink-0">
              <p className="text-[14px] font-bold">380.000 đ</p>
              <p className="text-[11px] text-foreground-secondary">Trả ngay</p>
            </div>}
          />
        </section>

        {/* Đã lưu — repeat users, 2 chạm trả xong */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
          <div className="flex items-center justify-between mb-[var(--vp-space-stack-sm)]">
            <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px]">Đã lưu</p>
            <InlineTextButton size="small">Tất cả</InlineTextButton>
          </div>
          <div className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto pb-[var(--vp-space-stack-xs)]">
            {[
              { name: "EVN HN", amount: "380K", icon: Zap },
              { name: "FPT", amount: "220K", icon: Wifi },
              { name: "Viettel", amount: "100K", icon: Smartphone },
            ].map((s) => (
              <button key={s.name} className="bg-secondary rounded-[var(--vp-radius-card-compact)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-stack-md)] flex items-center gap-[var(--vp-space-inline-md)] shrink-0">
                <div className="w-[32px] h-[32px] rounded-full bg-foreground/8 flex items-center justify-center shrink-0">
                  <s.icon size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-semibold">{s.name}</p>
                  <p className="text-[11px] text-foreground-secondary">{s.amount}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Hoá đơn — trả định kỳ */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-item-gap-compact)]">Hoá đơn</p>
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
            ].map((s) => (
              <ServiceShortcut key={s.label} label={s.label} icon={<s.icon />} tightLabel />
            ))}
          </div>
        </section>

        {/* Vé & Di chuyển — mua 1 lần */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-sm)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-item-gap-compact)]">Vé & Di chuyển</p>
          <div className="grid grid-cols-4 gap-y-[var(--vp-space-item-content-gap)] gap-x-[var(--vp-space-inline-md)]">
            {[
              { icon: Clapperboard, label: "Vé phim" },
              { icon: Train, label: "Vé tàu" },
              { icon: Bus, label: "Vé xe" },
              { icon: Plane, label: "Máy bay" },
            ].map((s) => (
              <ServiceShortcut key={s.label} label={s.label} icon={<s.icon />} tightLabel />
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Nav */}
      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài khoản"]} active="Thanh toán" />
    </div>
  )
}
