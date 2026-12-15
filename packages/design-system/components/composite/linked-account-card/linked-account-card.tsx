"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { CSSProperties, ReactNode } from "react";
import "../../ui/products.css";
import { MoreVertical } from "../../base/icon/icon";
import css from "../../ui/linked-account-card.module.css";

const accents: Record<string, string> = {
  techcombank: "--vp-color-component-bank-card-accent-techcombank",
  vietcombank: "--vp-color-component-bank-card-accent-vietcombank",
  bidv: "--vp-color-component-bank-card-accent-bidv",
  vietinbank: "--vp-color-component-bank-card-accent-vietinbank",
  mbbank: "--vp-color-component-bank-card-accent-mb",
  lpbank: "--vp-color-component-bank-card-accent-lpbank",
  vinpay: "--vp-color-component-product-account-vinpay-accent",
};

export function BankLinkScope({ children }: { children: ReactNode }) {
  return (
    <div data-slot="linked-account-card" className={css.scope}>
      {children}
    </div>
  );
}

/** Neutral account surface; the issuer's colour appears only in the shader. */
export function LinkedAccountCard({
  bank,
  logo,
  label,
  value,
  pending = false,
  onMenu,
}: {
  bank: string;
  logo: ReactNode;
  label: string;
  value: string;
  pending?: boolean;
  onMenu?: () => void;
}) {
  const accent =
    accents[bank.toLowerCase().replace(/\s+/g, "")] ??
    "--vp-color-component-product-account-fallback-accent";
  return (
    <div
      data-slot="linked-account-card"
      className={css.card}
      style={{ "--bank-card-accent": `var(${accent})` } as CSSProperties}
      data-linked-account-card
      data-bank={bank}
    >
      <div
        data-slot="linked-account-card-shader"
        className={css.shader}
        aria-hidden
      />
      <div data-slot="linked-account-card-top" className={css.top}>
        <span data-slot="linked-account-card-logo" className={css.logo}>
          {logo}
        </span>
        {onMenu && (
          <button
            data-slot="linked-account-card-menu"
            className={css.menu}
            type="button"
            aria-label="Tùy chọn tài khoản"
            onClick={onMenu}
            disabled={pending}
          >
            <MoreVertical size="var(--vp-size-product-menu-icon)" />
          </button>
        )}
      </div>
      <div data-slot="linked-account-card-identity" className={css.identity}>
        <p data-slot="linked-account-card-label" className={css.label}>
          {label}
        </p>
        <p data-slot="linked-account-card-value" className={css.value}>
          {value}
        </p>
        {pending && (
          <p
            data-slot="linked-account-card-pending"
            className={css.pending}
            role="status"
          >
            Đang xử lý yêu cầu hủy liên kết
          </p>
        )}
      </div>
    </div>
  );
}

export { css as bankLinkStyles };
