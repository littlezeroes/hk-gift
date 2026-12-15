"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { ServiceShortcut } from "@vsp/design-system/components/composite/service-grid/service-grid";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { Search, Zap, Wifi, Smartphone, Building2, Check, Plus, Car, GraduationCap, Clapperboard, Train, Bus, Plane, Droplets, CreditCard, BarChart3 } from "lucide-react"


// OPTION C: UNIFIED FEED
// IA: Filter chips → Feed (hoá đơn + gợi ý + Vingroup xen kẽ) → Dịch vụ grid dưới cùng
// Core idea: Không tách section. Tất cả trong 1 feed theo timeline. Grid dịch vụ nhỏ ở cuối.

export default function OptionC() {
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
        <p className="text-[18px] font-bold">Hoá đơn & Dịch vụ</p>
        <span className="ml-[var(--vp-space-inline-md)] text-[10px] font-bold bg-foreground text-background px-[var(--vp-space-inline-sm)] py-[var(--vp-space-detail-gap)] rounded-full">C</span>
      </div>

      <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-detail-stack)]">
        <div className="flex items-center gap-[var(--vp-space-item-gap-compact)] bg-secondary rounded-full px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
          <Search size={18} className="text-foreground-secondary" />
          <span className="text-[14px] text-foreground-secondary font-medium">Tìm hoá đơn, dịch vụ...</span>
        </div>
      </div>

      {/* Filter chips */}
      <div className="px-[var(--vp-space-card-padding)] flex gap-[var(--vp-space-inline-md)] pb-[var(--vp-space-surface-block-inset)]">
        {["Cần trả","Đã TT","Dịch vụ"].map((t,i)=>(
          <button key={t} className={`px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-detail-stack)] rounded-full text-[13px] font-semibold ${i===0?"bg-foreground text-background":"bg-secondary text-foreground"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="flex-1">
        {/* FEED — mixed bills + Vingroup + suggestions */}
        <section className="px-[var(--vp-space-card-padding)]">
          {/* Overdue — dark card */}
          <div className="bg-foreground text-background rounded-[var(--vp-radius-card-tile)] p-[var(--vp-space-surface-inline-inset)] mb-[var(--vp-space-stack-sm)]">
            <div className="flex items-center gap-[var(--vp-space-item-gap-compact)]">
              <Zap size={18} className="shrink-0" />
              <div className="flex-1">
                <p className="text-[14px] font-bold">EVN Hà Nội</p>
                <p className="text-[11px] opacity-60">Quá hạn 3 ngày</p>
              </div>
              <p className="text-[16px] font-bold">501.500 đ</p>
            </div>
            <button className="w-full mt-[var(--vp-space-item-gap-compact)] bg-background/20 rounded-full py-[var(--vp-space-stack-sm)] text-[13px] font-semibold text-center">
              Thanh toán ngay
            </button>
          </div>

          {/* Normal bill */}
          <div className="bg-secondary rounded-[var(--vp-radius-card-tile)] p-[var(--vp-space-surface-inline-inset)] mb-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-item-gap-compact)]">
            <Wifi size={18} className="shrink-0" />
            <div className="flex-1">
              <p className="text-[14px] font-semibold">FPT Telecom</p>
              <p className="text-[11px] text-foreground-secondary">299.000 đ · Hạn 25/03</p>
            </div>
            <span className="text-[12px] font-semibold">Trả</span>
          </div>

          {/* Vingroup bill — same level as regular bills */}
          <div className="bg-secondary rounded-[var(--vp-radius-card-tile)] p-[var(--vp-space-surface-inline-inset)] mb-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-item-gap-compact)]">
            <Building2 size={18} className="shrink-0" />
            <div className="flex-1">
              <p className="text-[14px] font-semibold">Vinhomes Ocean Park</p>
              <p className="text-[11px] text-foreground-secondary">1.850.000 đ · Phí QL T3</p>
            </div>
            <span className="text-[12px] font-semibold">Trả</span>
          </div>

          {/* VinFast bill */}
          <div className="bg-secondary rounded-[var(--vp-radius-card-tile)] p-[var(--vp-space-surface-inline-inset)] mb-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-item-gap-compact)]">
            <Car size={18} className="shrink-0" />
            <div className="flex-1">
              <p className="text-[14px] font-semibold">VinFast · Thuê pin</p>
              <p className="text-[11px] text-foreground-secondary">900.000 đ · Hạn 28/03</p>
            </div>
            <span className="text-[12px] font-semibold">Trả</span>
          </div>

          {/* Suggestion — dashed */}
          <div className="border border-dashed border-foreground/20 rounded-[var(--vp-radius-card-tile)] p-[var(--vp-space-surface-inline-inset)] mb-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-item-gap-compact)]">
            <Smartphone size={18} className="text-foreground-secondary shrink-0" />
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-foreground-secondary">Nạp ĐT · 0912...</p>
              <p className="text-[11px] text-foreground-secondary">Gợi ý · Hàng tháng</p>
            </div>
            <span className="text-[12px] font-semibold text-foreground-secondary">Nạp</span>
          </div>

          {/* Past — muted */}
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mt-[var(--vp-space-stack-lg)] mb-[var(--vp-space-detail-stack)]">Đã thanh toán</p>
          {[{n:"EVN Hà Nội",a:"485.000 đ"},{n:"Vinhomes",a:"1.850.000 đ"},{n:"FPT",a:"299.000 đ"}].map((tx,i)=>(
            <div key={tx.n} className={`flex items-center gap-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-sm)] ${i<2?"border-b border-border":""}`}>
              <Check size={14} className="text-foreground-secondary" />
              <span className="flex-1 text-[12px] text-foreground-secondary">{tx.n}</span>
              <span className="text-[12px] text-foreground-secondary">{tx.a}</span>
            </div>
          ))}
        </section>

        {/* DỊCH VỤ MỚI — grid nhỏ cuối trang */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-sm)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-item-gap-compact)]">Thêm dịch vụ</p>
          <div className="grid grid-cols-4 gap-y-[var(--vp-space-stack-md)] gap-x-[var(--vp-space-inline-md)]">
            {[{icon:Zap,l:"Điện"},{icon:Droplets,l:"Nước"},{icon:Wifi,l:"Internet"},{icon:Smartphone,l:"Nạp ĐT"},{icon:Clapperboard,l:"Vé phim"},{icon:Train,l:"Vé tàu"},{icon:Bus,l:"Vé xe"},{icon:Plane,l:"Máy bay"}].map(s=>(
              <ServiceShortcut key={s.l} label={s.l} icon={<s.icon />} appearance="small" />
            ))}
          </div>
        </section>
      </div>

      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài khoản"]} active="Thanh toán" />
    </div>
  )
}
