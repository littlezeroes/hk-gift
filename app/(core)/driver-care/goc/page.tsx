"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  X, Crown, Coins, ChevronRight, Eye, ArrowDownToLine, ArrowRight, Lock, Zap, Banknote,
  Fuel, Wrench, ShieldCheck, Smartphone, UtensilsCrossed, HeartPulse, Users, MoreHorizontal, Home, Database, CalendarClock, Wallet,
} from "../_icons"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { useDC, SectionTitle } from "../_ui"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* O0 — Design hiện tại (ảnh tham chiếu), dựng lại để so sánh với 4 option IA. state=sheet: "Mở khóa hạn mức dự phòng" */
const DEALS = [
  { l: "Xăng/Sạc", i: Fuel }, { l: "Bảo dưỡng", i: Wrench }, { l: "Bảo hiểm", i: ShieldCheck }, { l: "Data", i: Smartphone },
  { l: "Ăn uống", i: UtensilsCrossed }, { l: "Sức khoẻ", i: HeartPulse }, { l: "Gia đình", i: Users }, { l: "Khác", i: MoreHorizontal },
]
const PARTNERS = [["Lotte", "Giảm 20%"], ["Co.op mart", "Giảm 15%"], ["WinMart", "Giảm 15%"], ["TGDĐ", "Giảm 10%"]]

export default function O0Home() {
  const router = useRouter()
  const { state, href } = useDC()
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col pb-[var(--vp-layout-clearance-tabbar)]">
      {/* Header gradient */}
      <div className="bg-brand text-brand-foreground px-[var(--vp-space-card-padding)] pt-[var(--vp-layout-status-bar)] pb-[var(--vp-space-section-break-spacious)]">
        <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
          <span className="size-[40px] rounded-full bg-background/20 flex items-center justify-center"><X size={22} /></span>
          <div className="flex-1">
            <p className="typo-title-m">Driver Care</p>
            <p className="typo-body-s opacity-90">Xin chào Minh</p>
            <span className="mt-[var(--vp-space-stack-xs)] inline-flex items-center gap-[var(--vp-space-inline-xs)] rounded-full bg-background text-foreground px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] typo-caption-s"><Crown size={12} />Thành viên Vàng</span>
          </div>
          <span className="rounded-full bg-background/20 px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-xs)] typo-caption-m flex items-center gap-[var(--vp-space-inline-xs)]"><Coins size={14} />300 VPoint<ChevronRight size={14} /></span>
        </div>
      </div>

      {/* Wallet + backup limit */}
      <div className="-mt-[var(--vp-space-section-group-gap)] rounded-t-28 bg-background px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)] grid grid-cols-2 gap-[var(--vp-space-inline-md)]">
        <div className="rounded-14 bg-sub-primary shadow-subtle p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-sm)]">
          <p className="typo-caption-m-subtle flex items-center gap-[var(--vp-space-inline-xs)]">Ví thu nhập <Eye size={12} /></p>
          <p className="typo-title-s">24.000.000 đ</p>
          <div className="flex gap-[var(--vp-space-inline-xs)]">
            <span className="rounded-8 bg-brand text-brand-foreground px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-stack)] typo-caption-s whitespace-nowrap flex items-center gap-[var(--vp-space-detail-gap)]"><ArrowDownToLine size={12} />Nhận tiền</span>
            <span className="px-[var(--vp-space-inline-xs)] py-[var(--vp-space-detail-stack)] typo-caption-s whitespace-nowrap flex items-center gap-[var(--vp-space-detail-gap)]"><ArrowRight size={12} />Chuyển tiền</span>
          </div>
        </div>
        <button type="button" onClick={() => router.push(href("/driver-care/goc", { state: "sheet" }))} className="rounded-14 bg-sub-primary shadow-subtle p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-sm)] text-left">
          <p className="typo-caption-m-subtle text-foreground-secondary">Hạn mức dự phòng ⓘ</p>
          <p className="typo-title-s">5.000.000 đ</p>
          <span className="rounded-8 bg-brand-subtle text-foreground-brand py-[var(--vp-space-detail-stack)] typo-caption-m flex items-center justify-center gap-[var(--vp-space-inline-xs)]"><Lock size={12} />Mở khóa</span>
        </button>
      </div>

      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] grid grid-cols-2 gap-[var(--vp-space-inline-md)]">
        <Link href={href("/driver-care/goc/ung-luong")} className="rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-md)] typo-caption-m"><Zap size={20} className="text-foreground-brand" /><span className="flex-1">Ứng lương</span><ChevronRight size={16} /></Link>
        <div className="rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-md)] typo-caption-m"><Banknote size={20} className="text-foreground-brand" /><span className="flex-1">Tiền mặt khẩn cấp</span><ChevronRight size={16} /></div>
      </div>

      <SectionTitle title="Ưu đãi dành cho bạn" action="Xem thêm" href="#" />
      <div className="px-[var(--vp-space-card-padding)] grid grid-cols-4 gap-y-[var(--vp-space-stack-md)]">
        {DEALS.map(({ l, i: I }) => (
          <div key={l} className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]"><span className="size-[48px] rounded-14 bg-brand-subtle flex items-center justify-center"><I size={24} className="text-foreground-brand" /></span><span className="typo-caption-s">{l}</span></div>
        ))}
      </div>

      <div className="mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-lg)] rounded-14 bg-brand-subtle h-[100px] p-[var(--vp-space-card-padding)] typo-title-s">Xe máy VinFast,<br />mua trước trả sau</div>

      <SectionTitle title="Ưu đãi độc quyền" action="Xem thêm" href="#" />
      <div className="px-[var(--vp-space-card-padding)] grid grid-cols-4 gap-[var(--vp-space-inline-md)]">
        {PARTNERS.map(([n, d]) => <div key={n} className="rounded-14 bg-sub-primary h-[96px] p-[var(--vp-space-inline-md)]"><p className="typo-caption-m">{n}</p><p className="typo-caption-s text-foreground-danger">{d}</p></div>)}
      </div>

      <GlassBar
        items={[
          { value: "home", label: "Trang chủ", icon: <Home size={24} /> },
          { value: "hang", label: "Hạng thành viên", icon: <Crown size={24} /> },
          { value: "vpoint", label: "VPoint", icon: <Database size={24} /> },
        ]}
        activeItem="home"
      />
      <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>

      <BottomSheet open={state === "sheet"} onClose={() => router.replace(href("/driver-care/goc"))} title="Mở khóa hạn mức dự phòng">
        <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
          {[{ l: "Ứng lương", i: CalendarClock, to: "/driver-care/goc/ung-luong" }, { l: "Vay tiền mặt", i: Banknote }, { l: "Ví trả sau", i: Wallet }].map(({ l, i: I, to }) => (
            <Link key={l} href={to ? href(to) : "#"} className="rounded-14 bg-brand-subtle p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]">
              <I size={32} className="text-foreground-brand" /><span className="flex-1 typo-title-s">{l}</span><ChevronRight size={20} />
            </Link>
          ))}
        </div>
      </BottomSheet>
    </div>
  )
}
