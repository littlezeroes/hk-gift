/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import "../../ui/products.css";
import { CheckCircle2, Icon } from "../../base/icon/icon";
import { Clock01Icon, AlertCircleIcon } from "@hugeicons/core-free-icons";
import { Text } from "../../base/text/text";
/** Source: current history/screens.tsx resultStatus; business/navigation are supplied by the host flow. */
export function ReceiptStatus({
  status,
  title,
  amount,
  unit = "đ",
  background,
}: {
  status: "success" | "pending" | "failed";
  title: string;
  amount: string;
  unit?: string;
  background?: ReactNode;
}) {
  return (
    <div
      data-slot="receipt-status"
      className="vp-product-inline-receipt-status-1"
      data-result-status={status}
    >
      {background}
      <span
        data-slot="receipt-status-span"
        className="vp-product-inline-receipt-status-2"
      >
        {status === "success" ? (
          <CheckCircle2 size="var(--vp-size-product-source-logo)" />
        ) : (
          <Icon
            icon={status === "pending" ? Clock01Icon : AlertCircleIcon}
            size="var(--vp-size-product-source-logo)"
          />
        )}
      </span>
      <Text
        className="vp-product-inline-receipt-status-3"
        as="h2"
        variant="titleM"
        color="foregroundSecondary"
      >
        {title}
      </Text>
      <p
        data-slot="receipt-status-p"
        className="vp-product-inline-receipt-status-4"
        data-receipt-amount
      >
        {amount}
        <small
          data-slot="receipt-status-small"
          className="vp-product-inline-receipt-status-5"
        >
          {unit}
        </small>
      </p>
    </div>
  );
}
