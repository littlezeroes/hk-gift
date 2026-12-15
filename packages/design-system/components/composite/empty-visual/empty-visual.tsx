/* Web implementation; see spec.json. ARCHITECTURE §4. */
import type { CSSProperties } from "react";
import { size as surfaceSizes } from "../../../../tokens/generated/size";
import "./empty-visual.css";
import { GSM_VISUAL_ROOT } from "../../ui/service-visual";

export const EMPTY_VISUAL_KINDS = [
  "search",
  "bank-unlinked",
  "bills-empty",
  "contacts-empty",
  "history-empty",
  "contracts-empty",
  "vouchers-empty",
  "phones-empty",
  "products-empty",
  "packages-empty",
  "dues-empty",
  "pending-empty",
  "events-empty",
  "tickets-empty",
  "notifications-empty",
  "load-error",
  "link-invalid",
] as const;
export type EmptyVisualKind = (typeof EMPTY_VISUAL_KINDS)[number];
export const gsmEmptyVisualUrl = (kind: EmptyVisualKind) =>
  `${GSM_VISUAL_ROOT}/empty/${
    kind === "tickets-empty"
      ? "vouchers-empty"
      : kind === "link-invalid"
      ? "load-error"
      : kind
  }.webp?v=gsm-original-v1`;
export const emptyVisualUrl = (kind: EmptyVisualKind) =>
  (kind === "notifications-empty"
    ? "/vsp-dls/notifications/bell-reminder-crystal-v3.webp"
    : `/visual-system/glass-champagne-v3/empty/${
        kind === "tickets-empty" ? "vouchers-empty" : kind
      }.webp`) + "?v=glass-cohesive-v9";
export const EMPTY_VISUAL_SIZE =
  surfaceSizes["vp-light"]["size-surface-empty-visual"];
export function EmptyVisual({
  kind,
  size = EMPTY_VISUAL_SIZE,
  className,
  style,
}: {
  /** Semantic artwork kind used to select the existing image URL. */
  kind: EmptyVisualKind;
  /** Compatibility artwork bounds; defaults to the shared empty-visual dimension. */
  size?: number;
  /** Compatibility classes for the image. */
  className?: string;
  /** Compatibility styles excluding the owned artwork dimensions and fit. */
  style?: CSSProperties;
}) {
  const visualSize = size;
  const {
    width: _width,
    height: _height,
    maxWidth: _maxWidth,
    objectFit: _objectFit,
    flexShrink: _flexShrink,
    ...compatibleStyle
  } = style ?? {};
  return (
    <img
      data-slot="empty-visual"
      data-custom-size={size !== EMPTY_VISUAL_SIZE || undefined}
      data-visual-size={visualSize}
      src={emptyVisualUrl(kind)}
      data-empty-visual={kind}
      alt=""
      aria-hidden="true"
      width={visualSize}
      height={visualSize}
      className={className}
      style={compatibleStyle}
    />
  );
}
