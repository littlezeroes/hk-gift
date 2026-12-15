"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { ServiceShortcut } from "@vsp/design-system/components/composite/service-grid/service-grid";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { Search, Zap, Droplets, Wifi, Smartphone, CreditCard, BarChart3, Bell, ChevronRight, Building2, Car, GraduationCap, Clapperboard, Train, Bus, Plane, Star } from "lucide-react"


// OPTION A: URGENCY-FIRST
// IA: Sắp hạn → Đã lưu → Dịch vụ (grid nhỏ) → Vingroup
// Core idea: Bill cần trả lên trước hết. Grid dịch vụ secondary. Vingroup tách riêng.

export default function OptionA() {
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
        <span className="ml-[var(--vp-space-inline-md)] text-[10px] font-bold bg-foreground text-background px-[var(--vp-space-inline-sm)] py-[var(--vp-space-detail-gap)] rounded-full">A</span>
      </div>

      <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-surface-block-inset)]">
        <div className="flex items-center gap-[var(--vp-space-item-gap-compact)] bg-secondary rounded-full px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
          <Search size={18} className="text-foreground-secondary" />
          <span className="text-[14px] text-foreground-secondary font-medium">Tìm dịch vụ...</span>
        </div>
      </div>

      <div className="flex-1">
        {/* 1. SẮP ĐẾN HẠN — chiếm nhiều space, urgency nổi bật */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)]">
          <div className="flex items-center justify-between mb-[var(--vp-space-stack-sm)]">
            <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px]">Sắp đến hạn</p>
            <Bell size={14} className="text-foreground-secondary" />
          </div>
          <button className="w-full bg-foreground text-background rounded-[var(--vp-radius-card-medium)] p-[var(--vp-space-card-padding)] text-left mb-[var(--vp-space-stack-sm)]">
            <div className="flex items-center gap-[var(--vp-space-item-gap-compact)]">
              <Zap size={20} className="text-background shrink-0" />
              <div className="flex-1">
                <p className="text-[15px] font-bold">EVN Hà Nội</p>
                <p className="text-[12px] opacity-60">Quá hạn 3 ngày</p>
              </div>
              <div className="text-right">
                <p className="text-[18px] font-bold">501.500 đ</p>
              </div>
            </div>
            <div className="mt-[var(--vp-space-stack-md)] bg-background/20 rounded-full py-[var(--vp-space-stack-sm)] text-center text-[13px] font-semibold">
              Thanh toán ngay
            </div>
          </button>
          <button className="w-full bg-secondary rounded-[var(--vp-radius-card-compact)] p-[var(--vp-space-surface-inline-inset)] flex items-center gap-[var(--vp-space-item-gap-compact)] text-left">
            <Wifi size={18} className="shrink-0" />
            <div className="flex-1">
              <p className="text-[14px] font-semibold">FPT Telecom · 299.000 đ</p>
              <p className="text-[12px] text-foreground-secondary">Hạn 25/03</p>
            </div>
            <span className="text-[12px] font-semibold">Trả</span>
          </button>
        </section>

        {/* 2. ĐÃ LƯU — chips */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
          <div className="flex items-center justify-between mb-[var(--vp-space-stack-sm)]">
            <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px]">Đã lưu</p>
            <InlineTextButton size="small">Tất cả</InlineTextButton>
          </div>
          <div className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto">
            {[{name:"SAWACO",icon:Droplets},{name:"Viettel",icon:Smartphone},{name:"Vinhomes",icon:Building2}].map(s=>(
              <button key={s.name} className="bg-secondary rounded-[var(--vp-radius-list-group)] px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-inline-sm)] shrink-0">
                <s.icon size={14} /><span className="text-[12px] font-semibold">{s.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. DỊCH VỤ — grid nhỏ 4×2 */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-item-gap-compact)]">Dịch vụ</p>
          <div className="grid grid-cols-4 gap-y-[var(--vp-space-stack-md)] gap-x-[var(--vp-space-inline-md)]">
            {[{icon:Zap,l:"Điện"},{icon:Droplets,l:"Nước"},{icon:Wifi,l:"Internet"},{icon:Smartphone,l:"Nạp ĐT"},{icon:Clapperboard,l:"Vé phim"},{icon:Train,l:"Vé tàu"},{icon:Bus,l:"Vé xe"},{icon:Plane,l:"Máy bay"}].map(s=>(
              <ServiceShortcut key={s.l} label={s.l} icon={<s.icon />} appearance="compact" />
            ))}
          </div>
        </section>

        {/* 4. VINGROUP — section riêng, horizontal scroll */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-sm)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-item-gap-compact)]">Hệ sinh thái Vingroup</p>
          <div className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto">
            {[{icon:Building2,n:"Vinhomes",d:"Phí QL, gửi xe"},{icon:Car,n:"VinFast",d:"Pin & sạc"},{icon:GraduationCap,n:"Vinschool",d:"Học phí"}].map(v=>(
              <button key={v.n} className="bg-secondary rounded-[var(--vp-radius-card-compact)] p-[var(--vp-space-card-padding-compact)] shrink-0 w-[115px] text-left">
                <v.icon size={16} className="mb-[var(--vp-space-detail-stack)]" />
                <p className="text-[12px] font-semibold">{v.n}</p>
                <p className="text-[10px] text-foreground-secondary">{v.d}</p>
              </button>
            ))}
          </div>
        </section>
      </div>

      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài khoản"]} active="Thanh toán" />
    </div>
  )
}
