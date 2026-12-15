"use client";
import * as React from "react";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Divider } from "../../base/divider/divider";
import { Skeleton } from "../../base/skeleton/skeleton";
import { TextButton } from "../../base/text-button/text-button";
import "./pay-bill.css";

interface PayBillProps {
  rows: { label: string; value: React.ReactNode; strong?: boolean }[];
  total: { label: string; value: string | null } | null;
  details?: { label: string; onPress: () => void };
  state?: "shown" | "loading" | "hidden";
  invalid?: boolean;
}

function AmountUnit({ value }: { value: React.ReactNode }) {
  if (typeof value !== "string" || !value.endsWith("đ")) return <>{value}</>;
  return <>{value.slice(0, -1)}<span data-slot="pay-bill-unit">đ</span></>;
}

export function PayBill({ rows, total, details, state = "shown", invalid }: PayBillProps) {
  const [printKey, setPrintKey] = React.useState(0);
  const wasHidden = React.useRef(state === "hidden");
  React.useEffect(() => {
    if (state === "shown" && wasHidden.current) setPrintKey(key => key + 1);
    if (state !== "loading") wasHidden.current = state === "hidden";
  }, [state]);
  const loading = state === "loading";

  return <div data-slot="pay-bill" data-payment-bill={state} data-invalid={invalid || undefined}
    aria-hidden={state === "hidden" || undefined} role={loading ? "status" : undefined}
    aria-label={loading ? "Đang kiểm tra phí" : undefined}>
    <div key={printKey} data-slot="pay-bill-paper" data-print={printKey > 0 || undefined}>
      <dl data-slot="pay-bill-rows">
        {rows.map(row => <div key={row.label} data-slot="pay-bill-row" data-strong={row.strong || undefined}>
          <dt data-slot="pay-bill-label">{row.label}</dt>
          <dd data-slot="pay-bill-value">
            {loading && !row.strong ? <Skeleton width="var(--vp-size-product-bank-tile)" height="var(--vp-size-product-small-icon)" />
              : row.strong ? <AmountUnit value={row.value} /> : row.value}
          </dd>
        </div>)}
      </dl>
      {total && <>
        <div data-slot="pay-bill-divider"><Divider lineStyle="dash" role="separator" /></div>
        <div data-slot="pay-bill-summary" data-payment-summary>
          <span data-slot="pay-bill-total-label">{total.label}</span>
          {loading ? <span data-slot="pay-bill-loading"><Skeleton width="var(--vp-size-product-total-placeholder)" height="var(--vp-size-product-source-logo)" /></span>
            : total.value === null ? <span data-slot="pay-bill-total" data-empty aria-label="Chưa có tổng">—</span>
            : <span data-slot="pay-bill-total" data-payment-total><AmountUnit value={total.value} /></span>}
        </div>
      </>}
      {details && <div data-slot="pay-bill-details" data-payment-details aria-hidden={loading || undefined}>
        {!loading && <TextButton size={20} label={details.label} onClick={details.onPress} leftIcon={<HugeiconsIcon
          icon={InformationCircleIcon} size="var(--vp-size-product-icon)" aria-hidden="true" />} />}
      </div>}
    </div>
  </div>;
}
