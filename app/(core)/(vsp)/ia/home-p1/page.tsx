"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { WalletActionCard } from "@vsp/design-system/components/composite/card/card";
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { ServiceShortcut } from "@vsp/design-system/components/composite/service-grid/service-grid";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { Eye, ArrowLeftRight, Send, QrCode, ChevronRight, Bell, Shield, TrendingUp, Clock, Zap, Droplets, Wifi, Smartphone, AlertCircle } from "lucide-react"


export default function HomeP1() {
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      {/* Status bar */}
      <div className="h-[44px] px-[var(--vp-space-card-padding)] flex items-end justify-between text-xs font-semibold">
        <span>9:41</span>
        <div className="flex items-center gap-[var(--vp-space-detail-gap)]">
          <div className="flex gap-[var(--vp-space-detail-gap)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <div className="flex gap-[var(--vp-space-detail-gap)] ml-[var(--vp-space-inline-xs)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <DeviceBattery body="soft" />
        </div>
      </div>

      {/* Header */}
      <div className="h-[56px] px-[var(--vp-space-card-padding)] flex items-center justify-between">
        <div>
          <p className="text-[11px] text-foreground-secondary">Xin chào</p>
          <p className="text-[17px] font-bold -mt-[var(--vp-space-detail-gap)]">Nguyễn Huy Kiều</p>
        </div>
        <SurfaceIconButton appearance="surface" glyphSize="medium" aria-label="Thông báo">
          <Bell />
        </SurfaceIconButton>
      </div>

      <div className="flex-1">
        {/* Wallet Card + Sinh lời CTA */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
          <div className="bg-foreground text-background rounded-[var(--vp-radius-card)] p-[var(--vp-space-card-padding-spacious)]">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium opacity-60">Số dư ví</p>
              <button className="opacity-50"><Eye size={18} /></button>
            </div>
            <p className="text-[32px] font-bold tracking-tight mt-[var(--vp-space-detail-gap)]">14.328.000<span className="text-[18px] ml-[var(--vp-space-inline-xs)]">đ</span></p>
            <button className="mt-[var(--vp-space-item-content-gap)] w-full bg-background/15 rounded-full py-[var(--vp-space-stack-sm)] flex items-center justify-center gap-[var(--vp-space-inline-sm)]">
              <TrendingUp size={15} className="opacity-80" />
              <span className="text-[12px] font-semibold opacity-90">Kích hoạt Sinh lời — 5,5%/năm</span>
            </button>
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

        {/* Reminder hoá đơn */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
          <WalletActionCard
            layout="notice"
            leading={<AlertCircle />}
            title={"Hoá đơn sắp đến hạn"}
            description={"EVN Hà Nội · 380.000 đ · Hạn 15/04"}
            action={<span className="text-[12px] font-semibold shrink-0">Trả</span>}
          />
        </section>

        {/* Thanh toán — OKX widget pattern */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
          <div className="bg-secondary rounded-[var(--vp-radius-card-medium)] p-[var(--vp-space-surface-block-inset)]">
            {/* Header card */}
            <WalletActionCard
              layout="featured"
              title={"Thanh toán"}
              description={"Hoá đơn & dịch vụ"}
              action={<ChevronRight size={22} />}
            />
            {/* 2-col grid cards */}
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

        {/* BH card */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
          <WalletActionCard
            layout="notice"
            leading={<Shield />}
            title={"Bảo hiểm xe TNDS"}
            description={"Mua từ 66.000 đ"}
            action={<ChevronRight size={18} className="text-foreground-secondary shrink-0" />}
          />
        </section>

        {/* Giao dịch gần đây */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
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

        {/* Promo */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-stack-lg)]">
          <div className="bg-secondary rounded-[var(--vp-radius-card-medium)] p-[var(--vp-space-surface-inline-inset)] relative">
            <button className="absolute top-[var(--vp-space-item-gap-compact)] right-[var(--vp-space-item-gap-compact)] w-[22px] h-[22px] rounded-full bg-foreground/8 flex items-center justify-center">
              <span className="text-[10px] font-bold text-foreground-secondary">&times;</span>
            </button>
            <p className="text-[13px] font-semibold">Chứng chỉ quỹ từ 50.000 đ</p>
            <p className="text-[11px] text-foreground-secondary mt-[var(--vp-space-detail-gap)]">Bắt đầu đầu tư với số vốn nhỏ</p>
          </div>
        </section>
      </div>

      {/* Bottom Nav */}
      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài khoản"]} active="Trang chủ" />
    </div>
  )
}
