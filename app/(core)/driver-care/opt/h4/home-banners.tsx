"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { cn } from "@core/lib/utils"

// Banner minh hoạ — chờ Marketing GSM cung cấp nội dung và ảnh chính thức.
/** Ảnh mặc định khi banner thiếu ảnh / ảnh lỗi — 60% trái sáng để chữ vẫn đọc được */
const BANNER_DEFAULT = "/driver-care/banners/graphic/mac-dinh.webp"

const BANNERS: { id: string; image?: string; title: string; sub: string; cta: string; path: string; minRank?: number }[] = [
  // NOXH (22/10, ảnh gen cùng style banner cũ): chỉ hạng Tốt trở lên
  { id: "noxh", image: "/driver-care/banners/graphic/noxh.webp", title: "Mua nhà ở xã hội", sub: "Giảm 1,5–3,5% · vay đến 90%", cta: "Khám phá", path: "/driver-care/opt/h4/noxh", minRank: 3 },
  { id: "uu-dai", image: "/driver-care/banners/graphic/uu-dai-tai-xe.webp", title: "Ưu đãi riêng cho tài xế", sub: "Voucher sạc pin, ăn uống, mua sắm", cta: "Xem ưu đãi", path: "/driver-care/opt/h4/voucher" },
  { id: "sac-pin", image: "/driver-care/banners/graphic/sac-pin.webp", title: "Ưu đãi sạc và đổi pin", sub: "Áp dụng tại trạm VinFast", cta: "Nhận ưu đãi", path: "/driver-care/opt/h4/voucher/sac-pin" },
  { id: "bua-an", image: "/driver-care/banners/graphic/bua-an.webp", title: "Ăn ngon giữa ca", sub: "Voucher bữa ăn từ đối tác", cta: "Xem voucher", path: "/driver-care/opt/h4/voucher/bua-an" },
]

/** Slider banner: vuốt ngang + chấm vị trí; tự chuyển 4s, dừng khi người dùng chạm/rê chuột hoặc bật giảm chuyển động.
 *  1 banner → full chiều rộng, không chấm, không tự chuyển · 0 banner → không render section.
 *  Xem thử: ?banner=noimg (banner đầu không có ảnh) · ?banner=1 · ?banner=0 */
export function HomeBanners({ href, rank = 4 }: { href: (path: string, extra?: Record<string, string>) => string; rank?: number }) {
  const preview = useSearchParams().get("banner")
  const eligible = BANNERS.filter(b => rank >= (b.minRank ?? 0)).map((b, i) => preview === "noimg" && i === 0 ? { ...b, image: undefined } : b)
  const banners = preview === "0" ? [] : preview === "1" ? eligible.slice(0, 1) : eligible
  const single = banners.length === 1
  const [failed, setFailed] = React.useState<Record<string, boolean>>({})
  const track = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const goTo = React.useCallback((i: number) => {
    const el = track.current, slide = el?.children[i] as HTMLElement | undefined
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - 16, behavior: "smooth" })
  }, [])
  React.useEffect(() => {
    const el = track.current; if (!el) return
    const onScroll = () => { const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1; setActive(Math.round(el.scrollLeft / (w + 12))) }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => el.removeEventListener("scroll", onScroll)
  }, [])
  React.useEffect(() => {
    if (banners.length < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = window.setInterval(() => goTo((active + 1) % banners.length), 4000)
    return () => window.clearInterval(t)
  }, [active, paused, goTo, banners.length])
  if (banners.length === 0) return null
  return <section data-group="banners" aria-label="Chương trình nổi bật" className="pt-[var(--vp-space-section-gap)]"
    onPointerDown={() => setPaused(true)} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
    <div className="relative">
    <div ref={track} data-swipe={single ? undefined : "banners"} tabIndex={single ? undefined : 0} aria-roledescription={single ? undefined : "carousel"}
      className="px-[var(--vp-space-card-padding)] scroll-pl-[var(--vp-space-card-padding)] flex gap-[var(--vp-space-inline-lg)] overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]">
      {banners.map((b, i) => <Link prefetch={false} key={b.id} href={href(b.path, { from: "h4" })} aria-label={`${b.title}. ${b.sub}`} aria-roledescription={single ? undefined : "slide"}
        className={cn("relative shrink-0 snap-start overflow-hidden rounded-14 bg-brand-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", single ? "w-full aspect-[1074/384]" : "w-[85%] h-[109px]")}>
        <img loading={i === 0 ? "eager" : "lazy"} decoding="async" src={b.image && !failed[b.id] ? driverAsset(b.image) : BANNER_DEFAULT} alt="" className="absolute inset-0 size-full object-cover"
          onError={() => { if (b.image && !failed[b.id]) setFailed(f => ({ ...f, [b.id]: true })) }} />
        <span className="absolute left-[var(--vp-space-card-padding)] top-[var(--vp-space-stack-lg)] w-[60%] flex flex-col gap-[var(--vp-space-detail-gap)] text-grey-1000">
          <span className="typo-title-xs truncate">{b.title}</span>
          <span className="typo-caption-m text-grey-700 truncate">{b.sub}</span>
          <span className="mt-[var(--vp-space-detail-stack)] self-start rounded-full bg-grey-00 px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-xs)] typo-caption-m text-grey-1000 shadow-subtle">{b.cta}</span>
        </span>
      </Link>)}
    </div>
    {/* Card 85% để lộ card kế bên phải; chấm vị trí nằm trong card đang xem, giữa mép dưới */}
    {!single && <div role="tablist" aria-label="Chọn banner" className="absolute left-[var(--vp-space-card-padding)] w-[calc((100%-32px)*0.85)] bottom-[var(--vp-space-stack-sm)] flex justify-center gap-[var(--vp-space-inline-sm)] pointer-events-none">
      {banners.map((b, i) => <button key={b.id} type="button" role="tab" aria-selected={active === i} aria-label={`Banner ${i + 1}: ${b.title}`} onClick={() => { setPaused(true); goTo(i) }}
        className={cn("pointer-events-auto h-[6px] rounded-full transition-all", active === i ? "w-[16px] bg-grey-1000" : "w-[6px] bg-grey-1000")} />)}
    </div>}
    </div>
  </section>
}
