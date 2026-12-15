"use client"

import { Bike, Building2, CalendarDays, Car, ChevronRight, Coins, Crown, Gift, Headphones, Hotel, House, KeyRound, MapPin, QrCode, ShieldCheck, Sparkles, Ticket, Trophy, UserRound, Users } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { ImageFrame } from "@vinpay/components/ui/image-frame"
import { ItemList, ItemListItem } from "@vinpay/components/ui/item-list"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { PaymentTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { SurfaceAvatar as Avatar, AvatarImage, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import type { Navigate } from "./types"

const services = [
  { name: "Ô tô", icon: Car, brand: "vinfast" },
  { name: "Xe máy", icon: Bike, brand: "vinfast" },
  { name: "Khách sạn", icon: Hotel, brand: "vinpearl" },
  { name: "Trải nghiệm", icon: Sparkles, brand: "vinpearl" },
  { name: "Dự án", icon: Building2, brand: "vinhomes" },
  { name: "Đặt chỗ", icon: KeyRound, brand: "vinhomes" },
  { name: "Mua BĐS", icon: House, status: "Bảo trì" },
  { name: "Bán BĐS", icon: KeyRound, status: "Sắp ra mắt" },
]

export const homeBrands = [
  ["vinfast", "VinFast"], ["vinpearl", "Vinpearl"], ["vinmec", "Vinmec"],
  ["vinhomes", "Vinhomes"], ["vinschool", "Vinschool"], ["vincom", "Vincom"],
  ["gf", "GF"], ["xanh-sm", "Xanh SM"],
]

export function Home({ go }: { go: Navigate }) {
  return <>
    <Section variant="page" paddingTop={false} paddingBottom={false} contentClassName="gap-[var(--vp-space-item-gap)]">
      <div className="rounded-28 bg-brand px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-xl)] text-brand-foreground" data-source-node="27777:17169">
        <div className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]">
          <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
            <Avatar className="size-[44px]"><AvatarImage src="/vinclub/dls/member-avatar.png" alt="Ảnh thành viên theo bản mẫu" className="object-cover object-top" /><AvatarFallback className="bg-secondary text-foreground"><UserRound size={24} strokeWidth={1.5} /></AvatarFallback></Avatar>
            <div><p className="typo-body-xs opacity-80">Chào bạn,</p><h1 className="typo-title-m">Trần Thanh Lịch</h1></div>
          </div>
          <Badge className="bg-background/15 text-brand-foreground"><Crown size={12} className="mr-[var(--vp-space-inline-xs)]" />GOLD</Badge>
        </div>
        <div className="mt-[var(--vp-space-stack-xl)] flex items-end justify-between gap-[var(--vp-space-inline-lg)]">
          <div><p className="typo-body-xs opacity-80">VPoint khả dụng</p><p className="typo-heading-m tabular-nums">300 <span className="typo-body-s">VPoint</span></p></div>
          <TextButton onClick={() => go("rank")} className="min-h-[44px] gap-[var(--vp-space-inline-xs)] text-brand-foreground" size="20">Hạng Platinum<ChevronRight size={16} /></TextButton>
        </div>
        <div className="mt-[var(--vp-space-stack-md)] h-[4px] overflow-hidden rounded-full bg-background/20" aria-label="Tiến trình hạng theo bản mẫu">
          <div className="h-full w-3/5 rounded-full bg-background" />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-[var(--vp-space-inline-md)]" data-source-node="27777:17187">
        {[{ icon: Coins, label: "VPoint", to: "points" }, { icon: Ticket, label: "3 voucher", to: "vouchers" }, { icon: QrCode, label: "Mã của tôi", to: "my-codes" }, { icon: Headphones, label: "Hỗ trợ", to: "support" }].map(({ icon: Icon, label, to }) =>
          <Button key={to} variant="secondary" className="h-auto min-h-[80px] w-full rounded-14 px-[var(--vp-space-inline-xs)] py-[var(--vp-space-card-padding-compact)] [&>span:last-child]:flex-col [&>span:last-child]:gap-[var(--vp-space-stack-sm)]" onClick={() => go(to)}>
            <Icon size={24} strokeWidth={1.5} /><span className="typo-caption-m">{label}</span>
          </Button>)}
      </div>
    </Section>

    <Section variant="page" title="Việc cần làm" action="Thử thách" onAction={() => go("challenges")} paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-md)]">
      <ItemList>
        <ItemListItem prefix={<Trophy size={24} />} label="2 nhiệm vụ đang mở" subtitle="Hoàn thành để nhận thưởng trong kỳ này" showChevron onPress={() => go("missions")} />
        <ItemListItem prefix={<Gift size={24} />} label="1 phần thưởng chờ nhận" subtitle="Nhận trước khi hết hạn" metadata="Chờ nhận" showChevron onPress={() => go("rewards")} />
        <ItemListItem prefix={<ShieldCheck size={24} />} label="Chưa xác minh nhân viên" subtitle="Xác minh để mở quyền lợi theo hạng" showChevron onPress={() => go("employee-verify")} />
      </ItemList>
    </Section>

    <Section variant="page" title="Ưu đãi dành cho bạn" action="Xem tất cả" onAction={() => go("offers")} paddingBottom={false} contentClassName="gap-[var(--vp-space-item-gap)]">
      <div className="relative overflow-hidden rounded-14" data-source-node="27777:17204">
        <ImageFrame src="/vinclub/dls/banner.png" alt="VinClub và Giovanni — đẳng cấp phong cách Ý, tinh hoa đặc quyền Việt" ratio="2:1" radius="14" className="aspect-[7/3] [&_img]:object-contain" />
        <TextButton aria-label="Khám phá ưu đãi Giovanni" className="absolute inset-0 h-full w-full opacity-0 focus-visible:opacity-100 focus-visible:bg-background" onClick={() => go("offers", { partner: "giovanni" })}>Khám phá ngay</TextButton>
      </div>
      <Section variant="card" className="flex flex-col relative gap-[var(--vp-space-stack-lg)] overflow-hidden" data-source-node="27777:17423">
        <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><Badge variant="info">Member Day</Badge><span className="typo-caption-m text-foreground-secondary">01 : 59 : 59</span></div>
        <div className="flex items-center gap-[var(--vp-space-item-gap)]">
          <div className="min-w-0 flex-1"><p className="typo-title-m">Đặc quyền Member Day</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Mở khóa đặc quyền mua voucher chỉ với 4 VPoint.</p></div>
          <ImageFrame src="/vinclub/dls/flash-voucher.png" alt="Ưu đãi ngập tràn — voucher giải trí" ratio="3:4" radius="14" className="w-[104px] shrink-0" />
        </div>
        <Button variant="primary" className="w-full" onClick={() => go("offer-detail")}>Khám phá đặc quyền<ChevronRight size={18} /></Button>
      </Section>
    </Section>

    <Section variant="page" title="Sự kiện" action="Tất cả sự kiện" onAction={() => go("events")} paddingBottom={false}>
      <div className="flex snap-x gap-[var(--vp-space-inline-lg)] overflow-x-auto pb-[var(--vp-space-stack-xs)]" data-source-node="27777:17465">
        {[0, 1].map(index => <Section key={index} variant="card" className="flex flex-col w-[280px] shrink-0 snap-start gap-[var(--vp-space-stack-md)] p-[var(--vp-space-card-padding-compact)]">
          <div className="relative"><ImageFrame src="/vinclub/dls/event-poster.png" alt="8Wonder Winter Festival — Imagine Dragons" ratio="16:9" radius="14" /><Badge variant="success" className="absolute left-[var(--vp-space-inline-md)] top-[var(--vp-space-stack-sm)]">Đang mở bán</Badge></div>
          <h3 className="typo-title-s">8Wonder Winter Festival</h3>
          <div className="flex items-center gap-[var(--vp-space-inline-md)] typo-body-xs text-foreground-secondary"><CalendarDays size={16} />14:00 · 28/06/2024</div>
          <div className="flex items-center gap-[var(--vp-space-inline-md)] typo-body-xs text-foreground-secondary"><MapPin size={16} />Hồ Chí Minh</div>
          <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]"><span className="typo-title-xs">500 – 1.000 VPoint</span><TextButton size="20" className="min-h-[44px]" onClick={() => go("event-detail")}>Xem chi tiết<ChevronRight size={16} /></TextButton></div>
        </Section>)}
      </div>
    </Section>

    <Section variant="page" title="Khám phá hệ sinh thái" paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-lg)]">
      <div className="grid grid-cols-4 gap-x-[var(--vp-space-inline-md)] gap-y-[var(--vp-space-stack-lg)]" data-source-node="32077:11429">
        {services.map(({ name, icon: Icon, status, brand }) => <div key={name} className="flex min-w-0 flex-col items-center gap-[var(--vp-space-detail-stack)]">
          <Button variant="secondary" aria-label={status ? `${name} — ${status}` : name} disabled={!!status} className="size-[56px] min-w-0 rounded-14 p-0" onClick={() => go("brand-detail", { item: brand! })}><Icon size={26} strokeWidth={1.5} /></Button>
          <span className="typo-caption-m whitespace-nowrap">{name}</span>
          {status && <span className="typo-caption-s text-foreground-secondary">{status}</span>}
        </div>)}
      </div>
    </Section>

    
    <Section variant="page" title="Thương hiệu đồng hành" action="Tất cả" onAction={() => go("brands")} paddingBottom={false}>
      <div className="flex snap-x gap-[var(--vp-space-inline-lg)] overflow-x-auto pb-[var(--vp-space-stack-xs)]" data-source-node="27777:21622">
        {homeBrands.map(([id, name]) => <Button key={id} variant="secondary" className="h-auto w-[104px] shrink-0 snap-start rounded-28 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-card-padding)] [&>span:last-child]:flex-col [&>span:last-child]:gap-[var(--vp-space-stack-md)]" onClick={() => go("brand-detail", { item: id })}>
          {/* Brand artwork remains the supplied Figma asset. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/vinclub/dls/brand-${id}.png`} alt="" className="h-[44px] w-[64px] rounded-8 object-contain" /><span className="typo-caption-m">{name}</span>
        </Button>)}
      </div>
    </Section>

    
    <Section variant="page" title="Tin tức VinClub" action="Xem tất cả" onAction={() => go("news")} paddingBottom={false} contentClassName="gap-[var(--vp-space-inline-lg)]">
      <Section variant="card" className="flex flex-col overflow-hidden p-0" data-source-node="27777:21721">
        <ImageFrame src="/vinclub/dls/news-feature.png" alt="Workshop nhập môn Pickleball — Easy Pickleball" ratio="16:9" radius="none" className="[&_img]:object-top" />
        <div className="flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-lg)]"><span className="typo-caption-m text-foreground-secondary">VINCLUB · 30/08/2024</span><h3 className="typo-title-s">Workshop “Nhập môn Pickleball – Easy Pickleball”</h3><TextButton size="20" className="min-h-[44px] self-start" onClick={() => go("news-detail", { item: "pickleball" })}>Đọc bài viết<ChevronRight size={16} /></TextButton></div>
      </Section>
      <Button variant="secondary" className="h-auto justify-start whitespace-normal rounded-28 px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding)] text-left [&>span:last-child]:min-w-0 [&>span:last-child]:gap-[var(--vp-space-inline-lg)]" onClick={() => go("news-detail", { item: "vinclub-tour" })}>
        <ImageFrame src="/vinclub/dls/news-thumb.png" alt="" ratio="1:1" radius="14" className="w-[72px] shrink-0" />
        <span className="flex min-w-0 flex-col gap-[var(--vp-space-stack-sm)]"><span className="typo-title-xs">Hơn 150 thành viên VinClub thích thú với tour “Vì tương lai xanh”</span><span className="typo-body-xs text-foreground-secondary">VinFast · 30/08/2024</span></span>
      </Button>
    </Section>

    <Section variant="page" paddingBottom={false}>
      <Section variant="card" className="flex flex-col gap-[var(--vp-space-stack-md)]"><Users size={28} strokeWidth={1.5} /><h2 className="typo-title-m">Niềm vui thêm bạn đồng hành</h2><p className="typo-body-s text-foreground-secondary">Giới thiệu bạn bè tham gia VinClub và khám phá những quyền lợi dành cho bạn.</p><Button variant="secondary" onClick={() => go("referral")}>Giới thiệu bạn bè<ChevronRight size={18} /></Button></Section>
    </Section>
  </>
}
