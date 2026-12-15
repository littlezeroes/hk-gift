/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Badge } from "../../base/badge/badge";
import "./service-grid.css";
export function ServiceGrid({
  children,
  count,
}: {
  children: ReactNode;
  count: number;
}) {
  return (
    <div
      data-slot="service-grid"
      className="vh-service-grid"
      data-payment-count={count}
    >
      {children}
    </div>
  );
}

export interface ServiceShortcutProps {
  label: ReactNode;
  icon: ReactNode;
  appearance?: "tile" | "compact" | "small" | "round";
  tightLabel?: boolean;
  onPress?: () => void;
}

export function ServiceShortcut({ label, icon, appearance = "tile", tightLabel = false, onPress }: ServiceShortcutProps) {
  return <button type="button" data-slot="service-grid-action" data-appearance={appearance} onClick={onPress}>
    <span data-slot="service-grid-artwork">{icon}</span>
    <span data-slot="service-grid-label" data-tight={tightLabel || appearance === "round" || undefined}>{label}</span>
  </button>;
}


/** The wallet grid, one-service row, two-service card and linked list share the same native action. */
export function WalletServiceItem({ icon, title, subtitle, appearance = 'grid', trailing, onPress }: {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  appearance?: 'grid' | 'row' | 'summary' | 'list' | 'rail-all';
  trailing?: ReactNode;
  onPress?: () => void;
}) {
  return <button type="button" data-slot="service-grid-wallet-item" data-presentation={appearance}
    className={appearance === 'row' ? 'vh-service-row' : appearance === 'rail-all' ? 'vh-svc-rail-all' : undefined} onClick={onPress}>
    {icon}
    {(appearance === 'grid' || appearance === 'rail-all') ? <small>{title}</small> : <span>
      {appearance === 'summary' ? <><small>{title}</small><strong>{subtitle}</strong></> :
        <><strong>{title}</strong><small>{subtitle}</small></>}
    </span>}
    {trailing}
  </button>;
}

export function WalletBentoService({ size, icon, label, onPress, badge, pressed }: {
  size: 'hero' | 'wide' | 'small';
  icon: ReactNode;
  label: string;
  onPress?: () => void;
  badge?: string;
  pressed?: boolean;
}) {
  return <div data-slot="service-grid-bento-cell" className="vh-bento-cell" data-size={size}>
    <button type="button" onClick={onPress} aria-pressed={pressed}>
      <span className="vh-bento-tile">{icon}{badge && <b>{badge}</b>}</span>
      <small>{label}</small>
    </button>
  </div>;
}

/** Service tile with live account status and an artwork slot for its host animation. */
/** surface="pastel" (user 14/12): nền gradient pastel theo accent (token decor subtle), tên lớn, ảnh 3D to tràn mép phải dưới.
 *  layout="wide" (user 14/12 "trường hợp 1 widget"): thẻ ngang nền trắng — tên lớn bên trái, nút mũi tên tròn gradient + dòng trạng thái ở đáy,
 *  ảnh 3D to bên phải tràn mép. */
export function WalletUtilityTile({ title, status, badge, warning, motion, onPress, artwork, surface = 'plain', accent = 'violet', layout = 'tile' }: {
  title: string;
  status: string;
  /** Nhãn trạng thái dạng Badge xám (default) dưới tên ô (vd. "Sắp ra mắt", user 14/12 "sắp ra mắt là badge", "badge xám"). */
  badge?: string;
  warning?: boolean;
  motion: 'flip' | 'cash' | 'insurance' | 'locked';
  onPress: () => void;
  artwork: ReactNode;
  surface?: 'plain' | 'pastel';
  accent?: 'violet' | 'mint' | 'rose' | 'sky' | 'neutral';
  layout?: 'tile' | 'wide';
}) {
  const wide = surface === 'pastel' && layout === 'wide';
  return <button type="button" className="fw fw-uber" data-slot="service-grid-utility"
    data-motion={motion} data-surface={surface === 'pastel' ? 'pastel' : undefined} data-accent={surface === 'pastel' ? accent : undefined} data-layout={wide ? 'wide' : undefined}
    aria-disabled={motion === 'locked' || undefined} onClick={onPress}>
    <b>{title}</b>
    {badge ? <Badge data-slot="service-grid-utility-badge" variant="default">{badge}</Badge> : null}
    {wide ? <span data-slot="service-grid-utility-cta"><i aria-hidden><HugeiconsIcon icon={ArrowUpRight01Icon} size="var(--vp-size-16)" strokeWidth={2} /></i>{status ? <small data-warn={warning || undefined}>{status}</small> : null}</span>
      : <>{status ? <small data-warn={warning || undefined}>{status}</small> : null}
        {/* user 14/12 "thêm mấy cái glass arrow circle": ô vuông pastel cũng có nút tròn ↗ (kính) góc dưới trái; ô Sắp ra mắt (có badge) thì không. */}
        {surface === 'pastel' && !badge ? <span data-slot="service-grid-utility-cta"><i aria-hidden><HugeiconsIcon icon={ArrowUpRight01Icon} size="var(--vp-size-16)" strokeWidth={2} /></i></span> : null}</>}
    <span className="fw-vis" aria-hidden>{artwork}</span>
  </button>;
}

/** A service bento tile combines a title, a live value, supporting status and artwork. */
export function WalletServiceBentoTile({
  className,
  title,
  value,
  detail,
  artwork,
  supporting,
  due,
  warning,
  muted,
  onPress,
}: {
  className: string;
  title: string;
  value: string;
  detail: string;
  artwork: ReactNode;
  supporting?: ReactNode;
  due?: boolean;
  warning?: boolean;
  muted?: boolean;
  onPress?: () => void;
}) {
  return <button type="button" data-slot="service-grid-bento-tile" className={`bt-tile ${className}`} data-due={due || undefined} onClick={onPress}>
    <span className="bt-title">{title}</span>
    <strong className={`bt-num${muted ? ' bt-num-muted' : ''}`}>{value}</strong>
    <small className="bt-sub" data-warn={due || warning || undefined}>{detail}</small>
    {supporting}
    {artwork}
  </button>;
}
