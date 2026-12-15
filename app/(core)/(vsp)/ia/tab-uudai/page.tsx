"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { WalletActionCard } from "@vsp/design-system/components/composite/card/card";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { ChevronRight, Trophy, Gift, Users, Tag, Percent } from "lucide-react"


const DEALS = [
  { brand: "VinPearl", offer: "Giảm 30%", cat: "Du lịch", initial: "VP" },
  { brand: "Vinhomes", offer: "Hoàn tiền 2%", cat: "Bất động sản", initial: "VH" },
  { brand: "XanhSM", offer: "Giảm 20.000 đ", cat: "Di chuyển", initial: "XS" },
  { brand: "Highland Coffee", offer: "Giảm 15%", cat: "Ăn uống", initial: "HC" },
  { brand: "Phở 24", offer: "Mua 1 tặng 1", cat: "Ăn uống", initial: "P2" },
]

export default function TabUuDai() {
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
        <p className="text-[18px] font-bold">Ưu đãi</p>
      </div>

      <div className="flex-1">
        {/* V-Point card */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
          <button className="w-full bg-foreground text-background rounded-[var(--vp-radius-card)] p-[var(--vp-space-card-padding-spacious)] text-left">
            <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
              <div className="w-[44px] h-[44px] rounded-full bg-background/15 flex items-center justify-center shrink-0">
                <Trophy size={22} className="text-background" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-medium opacity-60">V-Point</p>
                <p className="text-[26px] font-bold mt-[calc(-1_*_var(--vp-space-detail-gap))]">1.250 <span className="text-[16px]">điểm</span></p>
                <p className="text-[12px] opacity-45">Tương đương 12.500 đ</p>
              </div>
              <ChevronRight size={20} className="opacity-40" />
            </div>
          </button>
        </section>

        {/* Featured deal */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
          <div className="bg-secondary rounded-[var(--vp-radius-card-medium)] p-[var(--vp-space-surface-inline-inset)]">
            <div className="flex items-center gap-[var(--vp-space-inline-sm)] mb-[var(--vp-space-detail-stack)]">
              <Percent size={14} />
              <span className="text-[11px] font-bold uppercase tracking-[0.5px]">Nổi bật</span>
            </div>
            <p className="text-[18px] font-bold">XanhSM giảm 50%</p>
            <p className="text-[12px] text-foreground-secondary mt-[var(--vp-space-detail-gap)]">Hạn sử dụng: 30/12/2026</p>
            <button className="mt-[var(--vp-space-stack-md)] bg-foreground text-background rounded-full px-[var(--vp-space-card-padding-spacious)] py-[var(--vp-space-stack-sm)] text-[13px] font-semibold">
              Lấy ngay
            </button>
          </div>
        </section>

        {/* Category filter */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xl)]">
          <div className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto pb-[var(--vp-space-stack-xs)]">
            {["Tất cả", "Ăn uống", "Di chuyển", "Mua sắm", "Du lịch"].map((c, i) => (
              <button key={c} className={`px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-detail-stack)] rounded-full text-[13px] font-semibold whitespace-nowrap ${i === 0 ? "bg-foreground text-background" : "bg-secondary text-foreground"}`}>
                {c}
              </button>
            ))}
          </div>
        </section>

        {/* Deal rows */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-surface-inline-inset)]">
          {DEALS.map((d, i) => (
            <button key={d.brand} className={`w-full flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)] text-left ${i < DEALS.length - 1 ? "border-b border-border" : ""}`}>
              <div className="w-[40px] h-[40px] rounded-full bg-secondary flex items-center justify-center shrink-0">
                <span className="text-[12px] font-bold">{d.initial}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold">{d.brand}</p>
                <p className="text-[12px] text-foreground-secondary">{d.offer}</p>
              </div>
              <div className="flex items-center gap-[var(--vp-space-inline-xs)] shrink-0">
                <span className="text-[10px] font-medium text-foreground-secondary bg-secondary px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] rounded-full">{d.cat}</span>
                <ChevronRight size={16} className="text-foreground-secondary" />
              </div>
            </button>
          ))}
        </section>

        {/* Referral */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-stack-lg)]">
          <WalletActionCard
            layout="notice"
            leading={<Users className="text-foreground" />}
            title={"Giới thiệu bạn bè"}
            description={"Nhận 50.000 đ mỗi người"}
            action={<ChevronRight size={18} className="text-foreground-secondary shrink-0" />}
          />
        </section>
      </div>

      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Ưu đãi", "Tài chính"]} active="Ưu đãi" />
    </div>
  )
}
