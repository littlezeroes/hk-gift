/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import "../../ui/products.css";
import { Screen, HomeIndicator } from "../screen/screen";
import { ReceiptHeader } from "../receipt-header/receipt-header";
import "../../ui/template-result.css";
import { ReceiptStatus } from "../receipt-status/receipt-status";
import { Card } from "../card/card";
import { ButtonGroup } from "../button-group/button-group";
import { Text } from "../../base/text/text";
export interface ResultScreenProps {
  status: "success" | "pending" | "failed";
  title: string;
  amount: string;
  unit?: string;
  rows: { label: string; value: ReactNode }[];
  description?: string;
  primaryLabel: string;
  secondaryLabel?: string;
  onPrimary?: () => void;
  onSecondary?: () => void;
  header?: ReactNode;
  children?: ReactNode;
}
/** Receipt result layout from the current UI: status/amount → detail card → actions. No navigation or fabricated transaction state. */
export function ResultScreen({
  status,
  title,
  amount,
  unit,
  rows,
  description,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
  header,
  children,
}: ResultScreenProps) {
  return (
    <Screen
      style={{
        background: "var(--vp-color-component-header-payment-background)",
      }}
      className="vsp-result-screen vp-product-inline-template-result-1"
      header={header ?? <ReceiptHeader />}
      footer={
        <div
          data-slot="template-result-div"
          className="vp-product-inline-template-result-2"
        >
          <ButtonGroup
            primaryLabel={primaryLabel}
            secondaryLabel={secondaryLabel}
            primaryProps={{ onClick: onPrimary }}
            secondaryProps={{ onClick: onSecondary }}
          />
          <HomeIndicator />
        </div>
      }
    >
      <div
        data-slot="template-result-div-2"
        className="vp-product-inline-template-result-3"
      >
        <ReceiptStatus
          status={status}
          title={title}
          amount={amount}
          unit={unit}
        />
        {description && (
          <Text
            className="vp-product-inline-template-result-4"
            as="p"
            variant="bodyS"
          >
            {description}
          </Text>
        )}
        <Card tone="secondary" padding="lg">
          <dl
            data-slot="template-result-dl"
            className="vp-product-inline-template-result-5"
          >
            {rows.map((row) => (
              <div
                data-slot="template-result-div-3"
                className="vp-product-inline-template-result-6"
                key={row.label}
              >
                <Text as="dt" variant="bodyS" color="foregroundSecondary">
                  {row.label}
                </Text>
                <Text
                  className="vp-product-inline-template-result-7"
                  as="dd"
                  variant="titleXs"
                >
                  {row.value}
                </Text>
              </div>
            ))}
          </dl>
        </Card>
        {children}
      </div>
    </Screen>
  );
}
