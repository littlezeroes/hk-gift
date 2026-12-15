"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import { size as productSize } from "../../../../tokens/generated/size";
import "../../ui/products.css";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon } from "@hugeicons/core-free-icons";
import { ItemListItem } from "../item-list/item-list";
const formatMoneyNumber = (amount: number) =>
  new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format(amount);
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createProductClassNames } from "../../ui/product-classes";
import css from "../../ui/history-transaction-row.module.css";
const cn = createProductClassNames(mergeClasses);

/** Canonical Wallet receipt row, extracted without its router, ledger or screen CSS.
 * Source: core-wallet/flows/_history-row.tsx; callers own art lookup and list grouping.
 * Keep pending/failed badges, v2/ride art and incoming tokens consistent across hosts.
 */
export type HistoryRowData = {
  id: string;
  title: string;
  recipient: string;
  amount: number;
  status: "success" | "pending" | "failed";
  date: string;
  time?: string;
  art: string;
  image?: string;
  unit?: string;
  ride?: boolean;
  v2?: boolean;
};
const STATUS = {
  success: "Thành công",
  pending: "Đang xử lý",
  failed: "Thất bại",
} as const;
export interface HistoryTransactionRowProps {
  t: HistoryRowData;
  onPress?: () => void;
  /** Include the trailing slash. Absolute image/art URLs bypass this base. */
  assetBase?: string;
  /** Transaction-type glyph (grey round shape + line icon). Replaces the art when given. */
  glyph?: React.ReactNode;
}

export function HistoryTransactionRow({
  t,
  onPress,
  assetBase = "/core-wallet/history/",
  glyph,
}: HistoryTransactionRowProps) {
  const v2 = !t.image && (t.v2 ?? /^v[23]\//.test(t.art));
  const image =
    t.image ?? (/^(https?:|data:|\/)/.test(t.art) ? t.art : assetBase + t.art);
  return (
    <ItemListItem
      className={cn(
        css.row,
        t.status === "pending" && css.pending,
        t.status === "failed" && css.failed,
        t.amount > 0 && t.status === "success" && css.incoming
      )}
      label={t.title}
      sublabel={t.recipient}
      subtitle={`${t.time ?? "11:15"} • ${t.date}`}
      metadata={`${
        t.amount > 0 && t.status !== "failed" ? "+" : t.amount < 0 ? "-" : ""
      }${formatMoneyNumber(Math.abs(t.amount))}${t.unit ?? "đ"}`}
      subMetadata={t.status === "success" ? undefined : STATUS[t.status]}
      prefix={
        <div
          data-slot="history-transaction-row-service-icon"
          className={css.serviceIcon}
          data-v2={(!glyph && v2) || undefined}
        >
          {glyph ?? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                data-slot="history-transaction-row-ride-art"
                src={image}
                alt=""
                width={
                  t.image
                    ? productSize["vp-light"]["size-product-amount-size"]
                    : v2
                    ? productSize["vp-light"]["size-product-history-art"]
                    : productSize["vp-light"]["size-product-amount-size"]
                }
                height={
                  t.image
                    ? productSize["vp-light"]["size-product-amount-size"]
                    : v2
                    ? productSize["vp-light"]["size-product-history-art"]
                    : productSize["vp-light"]["size-product-amount-size"]
                }
                className={t.ride && !v2 ? css.rideArt : undefined}
              />
            </>
          )}
          {t.status !== "success" && (
            <span
              data-slot="history-transaction-row-status-badge"
              className={css.statusBadge}
            >
              {t.status === "pending" ? (
                <HugeiconsIcon
                  icon={Clock01Icon}
                  size="var(--vp-size-product-badge-icon)"
                  strokeWidth={2}
                />
              ) : (
                <FailedMark />
              )}
            </span>
          )}
        </div>
      }
      onPress={onPress}
    />
  );
}

/** Thất bại: "!" drawn centred (a text "!" sat off-centre in the 16px badge, user 2026-11-26 "bug icon"). */
function FailedMark() {
  return (
    <svg viewBox="0 0 16 16" width="var(--vp-size-product-badge-icon)" height="var(--vp-size-product-badge-icon)" fill="none" aria-hidden><path d="M8 3.5V9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="8" cy="12.5" r="1.3" fill="currentColor"/></svg>
  );
}
