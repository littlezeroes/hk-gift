"use client";
import { EmptyVisual, type EmptyVisualKind } from "@vsp/design-system/components/composite/empty-visual/empty-visual";
import { serviceVisualUrl } from "@vsp/design-system/components/ui/service-visual";
/* Màn "Ưu đãi" của tab Mua sắm — redesign 2026-11-12 theo docs/dls/muasam-ui-rules.md (cùng hệ với Hub sáng):
 * màn con DLS Header + BackButton · khối VPoint / Ưu đãi của tôi gọn · rail logo tròn thương hiệu · rail "Sắp hết hạn"
 * · chip loại dính · "Tất cả" = rail theo nhóm loại, lọc 1 loại = danh sách dọc; thẻ ngang --secondary bo 14 (ảnh trong thẻ bo 8, cả thẻ bấm được)
 * — vòng 3: bỏ lưới 2 cột vì nhóm 1 thẻ để trống nửa phải · trạng thái rỗng FeedbackState.
 * Câu chữ nguyên văn PO (khue/mua-sam-review) + PRD-MKP-03 EP_ODIS / EP_OMIN / EP_ORDM.
 * Chi tiết / đổi / mã dùng lại luồng cũ (BenefitsFlow) qua `vinclub:release-open`. */
import { useEffect, useState } from "react";
import { ArrowUp, ChevronRight } from "./icons";
import { Badge } from "@vinclub/components/ui/badge";
import { Button } from "@vinclub/components/ui/button";
import { Chip } from "@vinclub/components/ui/chip";
import { FeedbackState , EmptyState } from "@vinclub/components/ui/feedback-state";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { Link, Screen, Section } from "./ui";
import { BRANDS, BRAND_ART, BRAND_LOGO, OFFERS, categoriesOf, formatNumber, type Offer, type OfferBrand, type OfferCategory, type OwnedVoucher } from "./offers";
import "./flow.css";
import "./vouchers.css";

const EXPIRING_BEFORE = "2026-11-30";
const PREVIEW_TODAY = "2026-11-06";
/** EP_OMIN.US02 AC 03 [Giả định]: khối "Sắp hết hạn" tối đa 7 dòng. EP_ODIS.US02 AC 04: mỗi nhóm loại tối đa 7 ưu đãi. */
const BLOCK_MAX = 7;
const DEALS_ICON = serviceVisualUrl("deals");

export function VoucherScreen({ onBack, onOpenMine, onOpenPoints, onRedeem, onUseOwned, points, ownedCount, owned, initialCategory, initialBrand }: {
  onBack: () => void;
  onOpenMine: () => void;
  onOpenPoints: () => void;
  onRedeem: (id: string) => void;
  onUseOwned: (brand?: OfferBrand) => void;
  points: number;
  /** Số voucher chưa dùng theo luồng cũ (có cả bộ mẫu khi store chưa tạo). */
  ownedCount: number;
  owned: OwnedVoucher[];
  /** Loại ưu đãi chọn sẵn khi vào từ hub ("Xem tất cả" của một loại). */
  initialCategory?: OfferCategory;
  /** Thương hiệu chọn sẵn (Draft deep link ?shop=vouchers:<loại>:brand=<thương hiệu>). */
  initialBrand?: OfferBrand;
}) {
  const [brand, setBrand] = useState<OfferBrand | "all">(initialBrand ?? "all");
  const [category, setCategory] = useState<OfferCategory | "all">(initialCategory ?? "all");
  // EP_ODIS.US01 AC 08: "Lên đầu" chỉ hiện sau khi cuộn qua phần đầu; không cuộn mượt khi giảm chuyển động.
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(".vk-scroll");
    if (!scroller) return;
    const onScroll = () => setShowTop(scroller.scrollTop > 360);
    onScroll(); scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, []);
  const toTop = () => { const scroller = document.querySelector<HTMLElement>(".vk-scroll"); const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; scroller?.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); };

  const unused = owned.filter(v => !v.used);
  // EP_OMIN.US02 AC 03: hạn gần nhất đứng trước.
  const expiring = unused.filter(v => v.date >= PREVIEW_TODAY && v.date <= EXPIRING_BEFORE).sort((a, b) => a.date.localeCompare(b.date));
  const offers = OFFERS.filter(o => (brand === "all" || o.brand === brand) && (category === "all" || o.category === category));
  const categories = categoriesOf(OFFERS);
  // EP_ODIS.US01 AC 04: rail gồm thương hiệu có ít nhất một ưu đãi; không đổi theo loại đang chọn.
  const brands = BRANDS.filter(b => OFFERS.some(o => o.brand === b));
  const resetFilters = () => { setBrand("all"); setCategory("all"); };

  /* Thẻ ưu đãi: cùng hệ thẻ Hub (bề mặt --secondary, bo 14, inset 12, ảnh trong thẻ bo 8). Cả thẻ là một nút (EP_ODIS.US03 mở chi tiết → "Đổi ngay"). */
  const card = (o: Offer) => <div key={o.id} role="listitem" className="xv-cell">
    <Button type="button" variant="secondary" className="xv-card" aria-label={`Đổi ngay ${o.title} của ${o.brand}, ${formatNumber(o.cost)} VPoint`} onClick={() => onRedeem(o.id)}>
      <ImageFrame src={o.art} alt="" className="xv-card-art" />
      <span className="xv-card-copy">
        <small className="xv-eyebrow"><img src={o.logo} alt="" width={16} height={16} />{o.brand}</small>
        <strong>{o.title}</strong>
        <em><b>{formatNumber(o.cost)}</b> VPoint</em>
      </span>
    </Button>
  </div>;

  const noOffers = OFFERS.length === 0;

  return <Screen title="Ưu đãi" onBack={onBack} inline>
    <div className="xv">
      {/* Phần đầu (EP_ODIS.US01 AC 02 · EP_OMIN.US01): 1 bề mặt, 2 dòng nhãn trái · số phải · chevron, như ví ở Tiện ích. */}
      <div className="xv-wallet" role="group" aria-label="VPoint và ưu đãi của tôi">
        <Button type="button" variant="secondary" className="xv-wallet-row" onClick={onOpenPoints}>
          <span className="xv-wallet-label">VPoint khả dụng</span><span className="xv-wallet-value">{formatNumber(points)}<em>VPoint</em></span><ChevronRight size={16} />
        </Button>
        <Button type="button" variant="secondary" className="xv-wallet-row" onClick={onOpenMine}>
          <span className="xv-wallet-label">Ưu đãi của tôi</span><span className="xv-wallet-value">{Math.max(ownedCount, unused.length)}<em>ưu đãi</em></span><ChevronRight size={16} />
        </Button>
      </div>

      {!noOffers && brands.length > 0 && <Section title="Thương hiệu">
        <div className="xv-brands" role="group" aria-label="Lọc theo thương hiệu">
          <Button type="button" variant="secondary" className="xv-brand" aria-pressed={brand === "all"} onClick={() => setBrand("all")}>
            <span className="xv-brand-mark"><img src={DEALS_ICON} alt="" width={40} height={40} /></span><span className="xv-brand-name">Tất cả</span>
          </Button>
          {brands.map(b => <Button key={b} type="button" variant="secondary" className="xv-brand" aria-pressed={brand === b} onClick={() => setBrand(b)}>
            <span className="xv-brand-mark"><img src={BRAND_LOGO[b]} alt="" width={40} height={40} /></span><span className="xv-brand-name">{b}</span>
          </Button>)}
        </div>
      </Section>}

      {expiring.length > 0 && <Section title="Sắp hết hạn" action={<Link onClick={onOpenMine}>Xem tất cả</Link>}>
        <div className="xv-rail" role="list" aria-label="Sắp hết hạn">
          {expiring.slice(0, BLOCK_MAX).map(v => <div key={v.id} role="listitem" className="xv-owned-cell">
            <Button type="button" variant="secondary" className="xv-owned" aria-label={`Dùng ${v.title} của ${v.brand}, dùng trước ${v.expiry}`}
              onClick={() => onUseOwned(owned.filter(item => item.brand === v.brand).length === 1 ? v.brand : undefined)}>
              <span className="xv-owned-head">
                <ImageFrame src={BRAND_ART[v.brand]} alt="" className="xv-owned-art" />
                <span className="xv-owned-copy"><small className="xv-eyebrow">{v.brand}</small><strong>{v.title}</strong></span>
              </span>
              <em className="xv-owned-detail">{v.detail}</em>
              <span className="xv-owned-foot"><Badge variant="default">Dùng trước {v.expiry}</Badge><b className="xv-owned-use">Dùng</b></span>
            </Button>
          </div>)}
        </div>
      </Section>}

      <Section title="Ưu đãi dành cho bạn" action={<Link onClick={onOpenMine}>Voucher của tôi</Link>}>
        {noOffers
          /* EP_ODIS.US01 AC 06: chưa lọc mà không có ưu đãi → câu của EP_VDIS, không "Xóa bộ lọc"; ẩn chip + rail thương hiệu. */
          ? <EmptyState emptyKind="vouchers-empty" className="xv-empty" title="Hiện chưa có voucher nào phù hợp. Quay lại sau nhé!" />
          : <>
            <div className="xv-chips" role="group" aria-label="Loại ưu đãi">
              <Chip size="md" selected={category === "all"} aria-pressed={category === "all"} onPress={() => setCategory("all")}>Tất cả</Chip>
              {categories.map(c => <Chip key={c} size="md" selected={category === c} aria-pressed={category === c} onPress={() => setCategory(c)}>{c}</Chip>)}
            </div>
            <div className="xv-results" aria-live="polite">
              {offers.length === 0
                ? <EmptyState emptyKind="search" className="xv-empty" title="Chưa có ưu đãi phù hợp" actionLabel="Xóa bộ lọc" actionProps={{ onClick: resetFilters }} />
                : category === "all" ? categoriesOf(offers).map(c => {
                  const group = offers.filter(o => o.category === c);
                  return <div key={c} className="xv-group">
                    <div className="xv-group-head"><h3>{c}</h3>{group.length > BLOCK_MAX && <Link onClick={() => setCategory(c)}>Xem tất cả</Link>}</div>
                    <div className="xv-offer-rail" role="list" aria-label={c}>{group.slice(0, BLOCK_MAX).map(card)}</div>
                  </div>;
                })
                : <div className="xv-list" role="list" aria-label={category}>{offers.map(card)}</div>}
            </div>
          </>}
        <p className="xv-caption">Điểm và ưu đãi là dữ liệu mẫu của bản prototype.</p>
      </Section>

      <div className="xv-top" data-visible={showTop || undefined} aria-hidden={!showTop}>
        <Button type="button" variant="primary" size="32" aria-label="Lên đầu trang" tabIndex={showTop ? 0 : -1} onClick={toTop}><ArrowUp size={16} />Lên đầu</Button>
      </div>
    </div>
  </Screen>;
}
