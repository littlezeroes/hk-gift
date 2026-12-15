"use client";

import { useState, type UIEvent } from "react";
import { ChevronRight, GLYPH } from "./icons";
import { IconButton } from "@core/components/ui/icon-button";
import { Badge } from "@vinclub/components/ui/badge";
import { Button } from "@vinclub/components/ui/button";
import { Chip } from "@vinclub/components/ui/chip";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { PICKS, STORE_GROUPS } from "../events";
import { OFFERS, categoriesOf, formatNumber, type OfferCategory } from "./offers";
import { SHOWS, showStatus, visibleShows, type Show } from "./shows";
import { Feature, Link, Offer, Section, Tile } from "./ui";
import { BRANDS, PROMOS, type Brand, type Promo } from "./partner/data";
import { usePartnerOption, usePartnerOrders } from "./partner/store";
import { promoLive, promoMeta } from "./partner/web";
import "./flow.css";
import "./hub.css";

type ShopHubProps = {
  featured: Show;
  unread: number;
  onOpenNotifications: () => void;
  onOpenMap: () => void;
  onBook: (kind: "home" | "car") => void;
  onSelectFeatured: () => void;
  onSelectShow: (show: Show) => void;
  onAllEvents: () => void;
  /** "Xem tất cả" của Gian hàng → màn Tất cả gian hàng (chia section theo nhóm). */
  onAllStores?: () => void;
  onStore: (id: string) => void;
  onSoon: () => void;
  onBenefits: () => void;
  /** Mở màn Ưu đãi; `category` là loại đang chọn ở hub (bỏ trống = Tất cả). */
  onAllOffers: (category?: OfferCategory) => void;
  onRedeem: (id: string) => void;
  onPromo: (promo: Promo) => void;
  /** Lối vào theo brand (ô Gian hàng hiện đi qua onStore → events.tsx). */
  onPartner: (brand: Brand) => void;
  onPartnerWallet: () => void;
  /** Loại ưu đãi chọn sẵn ở rail "Tất cả ưu đãi" (Draft deep link ?shop=hub:offers=<loại>). */
  initialOfferCat?: OfferCategory;
};

/* Heading ngắn gọn (user 2026-11-12: "bỏ Sản phẩm & Dịch vụ Vingroup… giữ ý nghĩa nhưng simple"); tên nhóm gốc của PO vẫn ở STORE_GROUPS. */
const GROUP_HEAD: Record<string, string | null> = { vin: null };

export function ShopHub({ featured, unread, onOpenNotifications, onOpenMap, onBook, onSelectFeatured, onSelectShow, onAllEvents, onAllStores, onStore, onSoon, onBenefits, onAllOffers, onRedeem, onPromo, onPartnerWallet, initialOfferCat }: ShopHubProps) {
  /* Copy, order and entries follow the PO's branch `mua-sam-review` (khuetran89) word for word; only the visual skin differs. */
  const hero = SHOWS.find(show => show.id === "8wonder")!;
  const shows = visibleShows().sort((a, b) => Number(b.id === "8wonder") - Number(a.id === "8wonder"));
  const partnerOption = usePartnerOption(); const partnerOrders = usePartnerOrders().filter(o => o.option === partnerOption).length;
  const promos = PROMOS.filter(p => promoLive(p));
  /* Nổi bật, in the PO's order: promos → Sa bàn ảo → 8Wonder. The banner in view lends its art to the blurred backdrop. */
  const featuredBanners = [
    ...promos.map(p => ({ id: p.id, image: p.image, eyebrow: p.eyebrow, title: p.title, meta: promoMeta(p), brand: BRANDS[p.brand].name, logo: BRANDS[p.brand].logo, badge: p.kind === "flash" ? "FLASH SALE" : undefined, cta: "Xem ưu đãi", onPress: () => onPromo(p) })),
    { id: "sa-ban", image: "/vinclub-assets/shows/dao-ngoc.webp", eyebrow: "SA BÀN ẢO", title: "Đảo Ngọc · Ocean Park 3", meta: undefined, brand: "Vinhomes", logo: "/vinclub/dls/brand-vinhomes.png", badge: undefined, cta: "Khám phá 3D", onPress: onOpenMap },
    { id: "hot", image: hero.image, eyebrow: "SỰ KIỆN", title: hero.title, meta: `${hero.happens.label} · Từ 1.500.000đ · minh họa`, brand: "8Wonder", logo: "/vinclub-vouchers/logos-cut/vinwonders.png", badge: "HOT · presale hội viên", cta: "Chọn khu vực", onPress: onSelectFeatured },
  ];
  const banners = featuredBanners.map(b => b.image);
  const [banner, setBanner] = useState(0);
  const onRail = (e: UIEvent<HTMLDivElement>) => { const el = e.currentTarget; const step = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 321; const next = Math.min(banners.length - 1, Math.max(0, Math.round(el.scrollLeft / (step + 12)))); if (next !== banner) setBanner(next); };
  const [offerCat, setOfferCat] = useState<OfferCategory | "all">(initialOfferCat ?? "all");
  const offerCats = categoriesOf(OFFERS);
  const railOffers = offerCat === "all" ? OFFERS.slice(0, 6) : OFFERS.filter(o => o.category === offerCat);
  const pickActions = { hot: onSelectFeatured, event: () => onSelectShow(SHOWS.find(show => show.id === "gda")!), voucher: onBenefits, map: onOpenMap, car: () => onBook("car") };

  /* Redesign 2026-11-12 (design-taste · hướng A): trang SÁNG như Tiện ích → status bar của Home đọc được, header dính khi cuộn.
     Cấu trúc: header · 1 thẻ Nổi bật lớn · lưới Gian hàng · các section riêng (user: "đừng gộp lại tab"), không chuông (user: "bỏ noti"). Mọi thông tin PO giữ nguyên, chỉ đổi cách trình bày. */
  return <div className="vr-stack ve vt xh xh-light" data-commerce-hub>
    <div className="xh-top">
      <h1 className="xh-title">Mua sắm</h1>
    </div>

    <section aria-label="Nổi bật" className="xh-featured">
      <div className="xh-rail xh-banners" data-featured-id={featured.id} onScroll={onRail}>
        {featuredBanners.map(b => <Button key={b.id} type="button" variant="secondary" className="xh-banner dark" onClick={b.onPress}>
          <ImageFrame src={b.image} alt="" className="xh-banner-image rounded-none" />
          <span className="xh-banner-brand"><img src={b.logo} alt="" width={24} height={24} />{b.brand}</span>
          {b.badge && <Badge variant="danger" className="xh-banner-badge">{b.badge}</Badge>}
          <span className="xh-banner-copy"><small>{b.eyebrow}</small><strong>{b.title}</strong>{b.meta && <span className="xh-banner-meta">{b.meta}</span>}</span>
        </Button>)}
      </div>
      <div className="xh-dots" aria-hidden="true">{featuredBanners.map((b, i) => <i key={b.id} data-on={i === banner || undefined} />)}</div>
    </section>

    {/* Gian hàng: Hub chỉ hiện nhóm đang dùng được (nhóm đầu); "Dịch vụ thiết yếu" toàn "Sắp có" → vào "Xem tất cả" (user 2026-11-12). */}
    <Section title="Gian hàng" action={onAllStores ? <Link onClick={onAllStores}>Xem tất cả</Link> : undefined}>
      <div className="xh-grid px-[22px]">{STORE_GROUPS[0].items.map(item => { const soon = item.soon || STORE_GROUPS[0].soon; return <Tile key={item.id} icon={item.icon} label={item.label} sticker={soon ? "Sắp có" : undefined} onPress={soon ? onSoon : () => onStore(item.id)} />; })}</div>
    </Section>

    <Section title="VinClub chọn cho bạn" action={<Link onClick={onAllEvents}>Xem tất cả</Link>}>
      <div className="xh-rail xh-card-rail">{PICKS.map(pick =>
        <Button key={pick.id} type="button" variant="secondary" className="xh-card" onClick={pickActions[pick.kind]}>
          <ImageFrame src={pick.image} alt="" className={`xh-card-art${pick.tone === "illus" ? " xh-art-contain" : ""}`} />
          <span className="xh-card-copy"><small>{pick.brand}</small><strong>{pick.title}</strong><em>{pick.price}</em></span>
        </Button>)}</div>
    </Section>

    <Section title="Trải nghiệm trước khi mua">
      <div className="xh-rail xh-feature-rail">
        <Feature eyebrow="VINHOMES OCEAN PARK 3" title="Đảo Ngọc" sub="Khám phá sa bàn 3D của dự án." link="Khám phá Sa Bàn" art="/vinclub-assets/shows/dao-ngoc.webp" onPress={onOpenMap} />
        <Feature title="Đăng ký xem nhà mẫu" sub="Để lại thông tin, VinClub sẽ liên hệ" art="/vinclub-assets/shows/vinhomes-apt.webp" onPress={() => onBook("home")} />
        <Feature title="Lái thử VinFast" sub="Để lại thông tin, VinClub sẽ liên hệ" art="/vinclub-assets/shows/vinfast-vf.webp" onPress={() => onBook("car")} />
        {partnerOrders > 0 && <Feature title="Vé Vinpearl · VinWonders của tôi" sub={`${partnerOrders} đơn`} art={BRANDS.vinwonders.logo} artFit="contain" onPress={onPartnerWallet} />}
      </div>
    </Section>

    <Section title="Sự kiện" action={<Link onClick={onAllEvents}>Xem tất cả</Link>}>
      <div className="xh-rail xh-ev-rail">{shows.map(show => {
        const status = showStatus(show);
        const label = status === "on-sale" ? "ĐANG MỞ BÁN" : status === "upcoming" ? `SẮP MỞ BÁN · ${show.saleOpen.label}` : "KHÔNG BÁN QUA VINCLUB";
        /* Thẻ dọc kiểu App Store Today / Apple Music: ảnh tràn thẻ, eyebrow + tiêu đề lớn ở trên, meta + nhãn ở dưới, chữ trắng trên lớp tối (dark scope). */
        return <Button key={show.id} type="button" variant="secondary" className="xh-ev xh-today dark" onClick={() => onSelectShow(show)}>
          <ImageFrame src={show.image} alt="" className="xh-today-image rounded-none" /><i className="xh-today-scrim" aria-hidden="true" />
          <span className="xh-today-top"><small>{label}</small><strong>{show.title}</strong></span>
          <span className="xh-today-bottom">{show.id === "8wonder" ? <Badge variant="danger">HOT</Badge> : show.detailsPending ? <Badge variant="default">Chưa cập nhật</Badge> : null}<em>{show.happens.label} · {show.id === "8wonder" ? "Từ 1.500.000đ · minh họa" : "Giá chưa cập nhật"}</em></span>
        </Button>;
      })}</div>
    </Section>

    <Section title="Tất cả ưu đãi" action={<Link onClick={() => onAllOffers(offerCat === "all" ? undefined : offerCat)}>Xem tất cả</Link>}>
      <div className="xh-chips" role="group" aria-label="Loại ưu đãi">
        <Chip size="md" selected={offerCat === "all"} aria-pressed={offerCat === "all"} onPress={() => setOfferCat("all")}>Tất cả</Chip>
        {offerCats.map(c => <Chip key={c} size="md" selected={offerCat === c} aria-pressed={offerCat === c} onPress={() => setOfferCat(c)}>{c}</Chip>)}
      </div>
      <div className="xh-rail" key={offerCat}>{railOffers.map(o => <Offer key={o.id} image={o.art} brand={o.brand} logo={o.logo} title={o.title} value={formatNumber(o.cost)} unit="VPoint" onPress={() => onRedeem(o.id)} />)}</div>
    </Section>
  </div>;
}
