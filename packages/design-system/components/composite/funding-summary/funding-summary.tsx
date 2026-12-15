import { Card } from "../card/card";
import { Button } from "../../base/button/button";
import { TextButton } from "../../base/text-button/text-button";
import "./funding-summary.css";
export interface FundingSummaryProps {
  balance: string;
  balanceLabel?: string;
  hideBalance?: boolean;
  yieldText?: string;
  yieldLabel?: string;
  enabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  onDetails?: () => void;
  /** Label of the on/off action; the host supplies approved copy. */
  actionLabel?: string;
}
/** Current MoneyScreen balance/earn card; the host supplies rate/interest and eligibility.
 *  user 03/12 (review ND-deposit-ready ce28428b "nhìn ko hiểu phải bật toggle"): toggle → nút trắng "Bật ngay" (Huy 03/12). */
export function FundingSummary({
  balance,
  balanceLabel = "Số dư ví",
  hideBalance = false,
  yieldText,
  yieldLabel,
  enabled = false,
  onEnabledChange,
  onDetails,
  actionLabel = enabled ? "Tắt" : "Bật ngay",
}: FundingSummaryProps) {
  return (
    <Card data-funding-summary layout="funding" tone="secondary">
      {!hideBalance && <p data-slot="funding-summary-balance" data-funding-balance>
        <span>{balanceLabel}</span><strong data-slot="funding-summary-value" data-enabled={enabled || undefined}>{balance}</strong>
      </p>}
      {yieldText && <div data-earn-toggle>
        <div data-slot="funding-summary-yield" role="group" aria-label="Tùy chọn nạp vào Sinh lời">
          <div data-slot="funding-summary-copy">
            <p data-slot="funding-summary-label">{yieldLabel ? <><span>{yieldLabel}</span><strong>{yieldText}</strong></> : yieldText}</p>
            <TextButton size={20} label="Xem chi tiết" onClick={onDetails} />
          </div>
          <Button data-slot="funding-summary-action" size="32" variant="secondary" tone="white" motion="none" aria-pressed={enabled} onClick={() => onEnabledChange?.(!enabled)}>{actionLabel}</Button>
        </div>
      </div>}
    </Card>
  );
}
