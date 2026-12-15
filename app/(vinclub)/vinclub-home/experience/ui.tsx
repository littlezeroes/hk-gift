"use client";
import { EmptyVisual, type EmptyVisualKind } from "@vsp/design-system/components/composite/empty-visual/empty-visual";
import { serviceVisualUrl } from "@vsp/design-system/components/ui/service-visual";

import type { ReactNode } from "react";
import { ChevronRight } from "./icons";
import { Badge } from "@vinclub/components/ui/badge";
import { Button } from "@vinclub/components/ui/button";
import { Card } from "@vinclub/components/ui/card";
import { FixedBottom } from "@vinclub/components/ui/fixed-bottom";
import { Header } from "@vinclub/components/ui/header";
import { ImageFrame } from "@vinclub/components/ui/image-frame";
import { ItemListItem, type ItemListItemProps } from "@vinclub/components/ui/item-list";
import { IconButton } from "@core/components/ui/icon-button";

export { formatPoints } from "../december/ui";
/* Tiền theo chuẩn app (R1, như Core Wallet): "1.000.000đ", không khoảng trắng trước đ. */
export { money as formatMoney } from "@core/lib/money";

/** Back for every Mua sắm header: DLS IconButton (plain, Hugeicons arrow-left-01), as in Core Wallet.
 *  The kit Header's leading slot starts at x=8; IconButton pads 8 → −2px puts the glyph box at 14 and the stroke ink at x=22. */
export function BackButton({ onBack, label = "Quay lại" }: { onBack: () => void; label?: string }) {
  return <IconButton icon="back" label={label} tone="default" className="-ml-[2px]" onClick={onBack} />;
}

export function Screen({ title, onBack, right, footer, children, ariaLabel, inline = false, hero, sheet = false, header }: {
  title: string;
  onBack: () => void;
  right?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  ariaLabel?: string;
  /** Render inside the tab scroll (page scrolls as one) instead of as a self-scrolling overlay screen. */
  inline?: boolean;
  /** Dark hero band under the status bar (V15): Header + this node, scoped with the kit `dark` tokens. */
  hero?: ReactNode;
  /** Wrap children in the light sheet with 48px top corners (pairs with `hero`). */
  sheet?: boolean;
  /** Replace the default large-title Header (e.g. image-led detail pages). */
  header?: ReactNode;
}) {
  const indicator = <div className="xs-indicator"><i className="w-[139px] h-[5px] rounded-full bg-foreground" /></div>;
  /* Khung màn con thống nhất (vòng 3 §1): màn overlay (luồng vé mở qua openSeatmap/release) phủ cả máy nên giữ chỗ status bar,
     cùng hình học dải `.vk-status` của Home (flow.css `.xs-status`): khung giả lập (>500px) hiện 9:41 cao 54 như màn inline; nhúng/mobile (hostFrame=gold, embedded)
     thì co về safe-area và KHÔNG vẽ giờ — host vẽ. Nhờ vậy back + large title cùng y với màn inline (Chi tiết, Ưu đãi…). */
  const status = inline ? null : <div className="xs-status" aria-hidden="true">9:41</div>;
  /* Màn con: back + large title 28/34 w700 (DLS), không dòng mô tả dưới tiêu đề (rà chéo 2026-11-12 §7). */
  const head = header ?? <Header variant="large-title" largeTitle={title} showStatusBar={false} className="xs-head"
    leading={<BackButton onBack={onBack} />}
    trailing={right} />;
  const body = sheet ? <div className="xh-sheet">{children}</div> : children;
  return (
    <section className={`xs-screen bg-background text-foreground${inline ? " xs-inline" : ""}`} aria-label={ariaLabel ?? title}>
      {status}
      {hero !== undefined ? <div className="xh-hero dark">{head}{hero}</div> : head}
      <div className="xs-content">{body}</div>
      {footer ? <FixedBottom className="xs-bottom static border-0 shadow-none pb-0">{footer}{inline ? null : indicator}</FixedBottom> : inline ? null : indicator}
    </section>
  );
}

// web-v15-22: Home uses 18/24, weight 650 headings; the kit Section uses 12px uppercase.
export function Section({ title, action, children, "aria-label": ariaLabel }: { title?: string; action?: ReactNode; children: ReactNode; "aria-label"?: string }) {
  return <section className="xs-section px-[22px]" aria-label={ariaLabel}>{title && <div className="xs-section-head pt-[24px] pb-[12px]"><h2>{title}</h2>{action}</div>}{children}</section>;
}

/** Dòng thông tin kiểu biên lai Core Wallet (vòng 3 §2): nhãn trái xám 14 · giá trị phải đen 15 w500, divider mảnh, 1 bề mặt --secondary bo 14.
 *  `head` (vd. ảnh + tên sự kiện) nằm chung bề mặt, ngăn bằng divider — không lồng thẻ. `sub` là dòng phụ dưới giá trị. `strong` = dòng tổng. */
export type InfoItem = { label: ReactNode; value: ReactNode; sub?: ReactNode; strong?: boolean };
export function InfoRows({ items, head, className = "", "aria-label": ariaLabel }: { items: (InfoItem | false | null | undefined)[]; head?: ReactNode; className?: string; "aria-label"?: string }) {
  const rows = items.filter((i): i is InfoItem => !!i);
  return <div className={`xs-info ${className}`} aria-label={ariaLabel}>
    {head && <div className="xs-info-head">{head}</div>}
    {rows.length > 0 && <dl className="xs-info-list">{rows.map((r, i) => <div key={i} className={`xs-info-row${r.strong ? " is-strong" : ""}`}>
      <dt>{r.label}</dt>
      <dd><span>{r.value}</span>{r.sub && <small>{r.sub}</small>}</dd>
    </div>)}</dl>}
  </div>;
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <Card className={`xs-panel rounded-28 border-0 shadow-none p-[12px] gap-0 ${className}`}>{children}</Card>;
}

export function Row({ label, sublabel, metadata, subMetadata, prefix, suffix, onPress, divider }: Omit<ItemListItemProps, "className" | "showChevron">) {
  return <ItemListItem label={label} sublabel={sublabel} metadata={metadata} subMetadata={subMetadata} prefix={prefix} suffix={suffix} showChevron={!!onPress} onPress={onPress} divider={divider} className="xs-row" />;
}

export function Link({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return <Button variant="secondary" size="32" className="xs-link" onClick={onClick}>{children}<ChevronRight size={15} /></Button>;
}

export function Poster({ src, alt, eyebrow, title, meta, badge, footer, onPress, tone, className = "" }: {
  src: string;
  alt: string;
  /** "illus": object art on a surface. "dark": dark photo, copy/footer use the kit dark tokens. */
  tone?: "illus" | "dark";
  eyebrow?: string;
  title: string;
  meta?: ReactNode;
  badge?: ReactNode;
  /** Presentational footer content; the whole poster is the single press target. */
  footer?: ReactNode;
  onPress: () => void;
  className?: string;
}) {
  return (
    <Button type="button" variant="secondary" className={`xs-poster rounded-28${tone === "dark" ? " dark" : ""} ${className}`} data-tone={tone} onClick={onPress}>
      <ImageFrame src={src} alt={alt} ratio="wide" className="xs-poster-image rounded-none" />
      <span className="xs-poster-copy">
        {eyebrow && <small className="text-foreground-secondary">{eyebrow}</small>}
        <strong>{title}</strong>
        {meta && <span>{meta}</span>}
      </span>
      {badge && <span className="xs-poster-badge">{badge}</span>}
      {footer && <span className="xs-poster-footer" data-align-exempt="Glass footer is a nested surface inside the poster card (12px from card edge, text 8px inside the glass)">{footer}</span>}
    </Button>
  );
}

/** `sticker` (vd. "Sắp có"): làm mờ icon, nhãn chuyển secondary và gắn nhãn dán ở góc trên-phải icon; ô vẫn bấm được (onPress). */
export function Tile({ icon, label, soon = false, sticker, onPress }: { icon: string; label: string; soon?: boolean; sticker?: string; onPress: () => void }) {
  return <Button type="button" variant="secondary" className={`xs-tile${sticker ? " xs-tile-muted" : ""}`} disabled={soon} aria-label={sticker ? `${label}, ${sticker}` : undefined} onClick={onPress}>
    <span className="xs-tile-icon"><img src={serviceVisualUrl(icon)} alt="" width={44} height={44} />{sticker && <Badge variant="default" className="xs-tile-sticker" aria-hidden="true">{sticker}</Badge>}</span>
    <span className="xs-tile-label">{label}</span>
  </Button>;
}

export function Offer({ image, brand, logo, title, value, unit, onPress }: {
  image: string; brand: string; logo?: string; title: string; value: string; unit: string; onPress: () => void;
}) {
  return <Button type="button" variant="secondary" className="xh-offer rounded-28" onClick={onPress}>
    <img className="xh-offer-image" src={image} alt="" width={64} height={64} />
    <span className="xh-offer-brand">{logo && <img src={logo} alt="" width={20} height={20} />}{brand}</span>
    <strong className="xh-offer-title">{title}</strong>
    <span className="xh-offer-price"><b>{value}</b><small>{unit}</small></span>
  </Button>;
}

/** Feature card — the Tiện ích "Dành cho bạn" card (vh-promo): white surface, radius 14, soft shadow, eyebrow + title + one line + link, art on the right.
 *  One component for every promo-like block of Mua sắm (gợi ý, trải nghiệm, đơn đối tác). */
export function Feature({ eyebrow, title, sub, link, art, artFit = "cover", onPress, className = "" }: {
  eyebrow?: string; title: string; sub?: string; link?: string; art?: string; artFit?: "cover" | "contain"; onPress: () => void; className?: string;
}) {
  return <Button type="button" variant="secondary" className={`xf-card ${className}`} onClick={onPress}>
    <span className="xf-copy">
      {eyebrow && <small className="xf-eyebrow">{eyebrow}</small>}
      <strong className="xf-title">{title}</strong>
      {sub && <em className="xf-sub">{sub}</em>}
      {link && <b className="xf-link">{link}<ChevronRight size={14} /></b>}
    </span>
    {art && <ImageFrame src={art} alt="" className={`xf-art${artFit === "contain" ? " xf-art-contain" : ""}`} />}
  </Button>;
}

/** Semantic empty art uses clear glass; object art uses the shared service library. */
export function StateArt({ name, emptyKind }: { name: "events" | "home" | "car" | "deals" | "bell"; emptyKind?: EmptyVisualKind }) {
  if (emptyKind) return <EmptyVisual kind={emptyKind} />;
  const src = name === "bell" ? "/vsp-dls/notifications/bell-reminder-crystal-v3.webp" : serviceVisualUrl(name);
  return <img src={src} alt="" width={64} height={64} className="xs-state-art" />;
}
