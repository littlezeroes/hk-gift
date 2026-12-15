"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { WalletActionCard } from "@vsp/design-system/components/composite/card/card";
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { ServiceShortcut } from "@vsp/design-system/components/composite/service-grid/service-grid";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Eye, ArrowLeftRight, Send, QrCode, ChevronRight, Bell, Shield, TrendingUp, Clock, Zap, Droplets, Wifi, Smartphone, AlertCircle, PieChart, User } from "lucide-react"


export default function HomeP3() {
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

      {/* Header — avatar */}
      <div className="h-[56px] px-[var(--vp-space-card-padding)] flex items-center justify-between">
        <div>
          <p className="text-[11px] text-foreground-secondary">Xin chào</p>
          <p className="text-[17px] font-bold -mt-[var(--vp-space-detail-gap)]">Nguyễn Huy Kiều</p>
        </div>
        <div className="flex items-center gap-[var(--vp-space-inline-md)]">
          <SurfaceIconButton appearance="surface" glyphSize="medium" aria-label="Thông báo">
            <Bell />
          </SurfaceIconButton>
          <button className="w-[36px] h-[36px] rounded-full bg-foreground flex items-center justify-center">
            <User size={16} className="text-background" />
          </button>
        </div>
      </div>

      <div className="flex-1">
        {/* Wallet Card + Sinh lời inline */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
          <div className="bg-foreground text-background rounded-[var(--vp-radius-card)] p-[var(--vp-space-card-padding-spacious)]">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium opacity-60">Số dư ví</p>
              <button className="opacity-50"><Eye size={18} /></button>
            </div>
            <p className="text-[32px] font-bold tracking-tight mt-[var(--vp-space-detail-gap)]">14.328.000<span className="text-[18px] ml-[var(--vp-space-inline-xs)]">đ</span></p>
            <div className="mt-[var(--vp-space-item-content-gap)] w-full bg-background/12 rounded-[var(--vp-radius-list-group)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)] flex items-center justify-between">
              <div className="flex items-center gap-[var(--vp-space-inline-md)]">
                <TrendingUp size={16} className="opacity-70" />
                <div>
                  <p className="text-[11px] opacity-50">Sinh lời</p>
                  <p className="text-[14px] font-bold">12.500.000 đ</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[12px] font-bold">+45.000 đ</p>
                <p className="text-[10px] opacity-50">Hôm nay</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xl)]">
          <div className="flex justify-between">
            {[
              { icon: ArrowLeftRight, label: "Nạp / Rút" },
              { icon: Send, label: "Chuyển tiền" },
              { icon: QrCode, label: "Nhận tiền" },
              { icon: Clock, label: "Lịch sử" },
            ].map((a) => (
              <ServiceShortcut key={a.label} label={a.label} icon={<a.icon />} appearance="round" />
            ))}
          </div>
        </section>

        {/* Reminder */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
          <WalletActionCard
            layout="notice"
            leading={<AlertCircle />}
            title={"2 hoá đơn sắp đến hạn"}
            description={"EVN 380K · FPT 220K · Hạn 15/04"}
            action={<span className="text-[12px] font-semibold shrink-0">Trả</span>}
          />
        </section>

        {/* Widget tài sản đầu tư */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
          <WalletActionCard layout="summary">
            <div className="flex items-center justify-between mb-[var(--vp-space-stack-sm)]">
              <div className="flex items-center gap-[var(--vp-space-inline-md)]">
                <PieChart size={18} />
                <p className="text-[13px] font-bold">Tài sản đầu tư</p>
              </div>
              <ChevronRight size={18} className="text-foreground-secondary" />
            </div>
            <p className="text-[22px] font-bold">32.500.000<span className="text-[14px] ml-[var(--vp-space-inline-xs)]">đ</span></p>
            <div className="flex gap-[var(--vp-space-inline-lg)] mt-[var(--vp-space-stack-sm)]">
              <div>
                <p className="text-[10px] text-foreground-secondary">Sinh lời</p>
                <p className="text-[12px] font-semibold">12,5 triệu</p>
              </div>
              <div>
                <p className="text-[10px] text-foreground-secondary">Bất động sản</p>
                <p className="text-[12px] font-semibold">20 triệu</p>
              </div>
            </div>
          </WalletActionCard>
        </section>

        {/* Thanh toán — OKX widget pattern */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
          <div className="bg-secondary rounded-[var(--vp-radius-card-medium)] p-[var(--vp-space-surface-block-inset)]">
            <WalletActionCard
              layout="featured"
              title={"Thanh toán"}
              description={"Hoá đơn & dịch vụ"}
              action={<ChevronRight size={22} />}
            />
            <div className="grid grid-cols-2 gap-[var(--vp-space-inline-md)]">
              {[
                { icon: Zap, name: "Điện", desc: "EVN, EVNSPC..." },
                { icon: Droplets, name: "Nước", desc: "Viwaco, Sawaco..." },
                { icon: Wifi, name: "Internet", desc: "FPT, VNPT, Viettel" },
                { icon: Smartphone, name: "Nạp ĐT", desc: "Tất cả nhà mạng" },
              ].map((s) => (
                <WalletActionCard
                  key={s.name}
                  layout="compact"
                  leading={<s.icon />}
                  title={s.name}
                  description={s.desc}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Giao dịch gần đây */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-stack-lg)]">
          <div className="flex items-center justify-between mb-[var(--vp-space-stack-md)]">
            <p className="text-[14px] font-bold">Giao dịch gần đây</p>
            <InlineTextButton>Tất cả</InlineTextButton>
          </div>
          {[
            { name: "Công ty Điện lực HN", desc: "Hoá đơn điện · 10:32", amount: "-380.000 đ", icon: Zap },
            { name: "Hồ Thị Minh Anh", desc: "Chuyển tiền · Hôm qua", amount: "-100.000 đ", icon: Send },
          ].map((tx, i) => (
            <div key={i} className={`flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)] ${i === 0 ? "border-b border-border" : ""}`}>
              <div className="w-[40px] h-[40px] rounded-full bg-secondary flex items-center justify-center shrink-0">
                <tx.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold truncate">{tx.name}</p>
                <p className="text-[12px] text-foreground-secondary">{tx.desc}</p>
              </div>
              <p className="text-[14px] font-semibold tabular-nums text-foreground-secondary">{tx.amount}</p>
            </div>
          ))}
        </section>
      </div>

      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Ưu đãi", "Tài chính"]} active="Trang chủ" />
    </div>
  )
}
