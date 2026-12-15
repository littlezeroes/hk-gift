"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import { CheckCircle2, Circle, Info, ChevronRight, ChevronDown } from "../../base/icon/icon";
import { Button } from "../../base/button/button";
import { BottomSheet } from "../bottom-sheet/bottom-sheet";
import { SheetHeader } from "@vsp/design-system/components/composite/sheet-header/sheet-header";
import "../../ui/earn-benefits.css";
import { size } from "../../../../tokens/generated/size";
const sizes = size["vp-light"];

const rankAssets = {
  base: new URL("../../../visual-system/assets/earn-rank-base.webp", import.meta.url).href,
  companion: new URL("../../../visual-system/assets/earn-rank-companion.webp", import.meta.url).href,
  priority: new URL("../../../visual-system/assets/earn-rank-priority.webp", import.meta.url).href,
  privilege: new URL("../../../visual-system/assets/earn-rank-privilege.webp", import.meta.url).href,
};
export interface EarnBenefit {
  id: string;
  name: string;
  rate: string;
  condition: string;
  balance: string;
  rankIndex: number;
}
export interface EarnUpgradeCondition {
  label: string;
  value: string;
  met: boolean;
}
export function EarnRankIcon({
  benefit,
  size = sizes["size-rest-rank-icon"],
}: {
  benefit: EarnBenefit;
  size?: number;
  muted?: boolean;
}) {
  const rank = ["base", "companion", "priority", "privilege"][benefit.rankIndex] ?? "base";
  return (
    <span
      data-slot="earn-benefits"
      className="earn-rank-icon"
      aria-hidden
      style={{ width: size, height: size }}
    >
      <img
        data-slot="earn-benefits-img-2"
        src={rankAssets[rank as keyof typeof rankAssets]}
        alt=""
        width={size}
        height={size}
      />
    </span>
  );
}
/** Confirmed rate and tier are kept together and separated from other home data. */
export function EarnBenefitSummary({ current, onPress }: { current: EarnBenefit; onPress: () => void }) {
  return (
    <button
      data-slot="earn-benefits-button-3"
      type="button"
      className="earn-benefit-summary"
      data-earn-benefit-summary
      aria-haspopup="dialog"
      onClick={onPress}
      aria-label={`Mức ${current.name}, lợi suất đến ${current.rate}% một năm. Xem tiến độ và điều kiện`}
    >
      <EarnRankIcon benefit={current} size={sizes["size-rest-rank-summary"]} />
      <span data-slot="earn-benefits-span-4" className="earn-benefit-summary-copy">
        <small data-slot="earn-benefits-small-5">Lợi suất hiện tại</small>
        <span data-slot="earn-benefits-span-6">
          <b data-slot="earn-benefits-b-7">Đến {current.rate}%</b>
          <small data-slot="earn-benefits-small-8">/năm</small>
        </span>
        <span data-slot="earn-benefits-span-9" className="earn-benefit-summary-tier">
          {current.name}
          <span data-slot="earn-benefits-span-10">Xem tiến độ</span>
        </span>
      </span>
      <ChevronRight size={sizes["size-rest-benefit-glyph-action"]} />
    </button>
  );
}
/** Only backend-confirmed ranks and condition snapshots are displayed. */
export function EarnBenefitsSheet({
  open,
  current,
  levels,
  upgrade = [],
  onClose,
}: {
  open: boolean;
  current: EarnBenefit;
  levels: readonly EarnBenefit[];
  upgrade?: readonly EarnUpgradeCondition[];
  onClose: () => void;
}) {
  const next = levels.find((level) => level.rankIndex === current.rankIndex + 1),
    met = upgrade.filter((condition) => condition.met).length;
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      layer={1000}
      className="wd-benefits-sheet earn-benefits-sheet"
      aria-label="Mức quyền lợi sinh lời"
      contentClassName="earn-benefits-scroll"
      header={<SheetHeader type="full" title="Quyền lợi Sinh lời" leftIcon="close" onLeftPress={onClose} />}
      footer={
        <div data-slot="earn-benefits-div-11" className="earn-benefits-footer">
          <Button onClick={onClose}>Đã hiểu</Button>
        </div>
      }
    >
      <section
        data-slot="earn-benefits-section-12"
        className="earn-benefits-current"
        data-earn-current
        aria-label="Mức quyền lợi hiện tại"
      >
        <EarnRankIcon benefit={current} size={sizes["size-rest-rank-current"]} />
        <div data-slot="earn-benefits-div-13">
          <small data-slot="earn-benefits-small-14">Mức hiện tại · {current.name}</small>
          <h3 data-slot="earn-benefits-h3-15">
            Đến {current.rate}%<span data-slot="earn-benefits-span-16">/năm</span>
          </h3>
          <p data-slot="earn-benefits-p-17">
            {next ? "Xem tiến độ để đạt mức quyền lợi tiếp theo." : "Bạn đang ở mức quyền lợi cao nhất."}
          </p>
        </div>
      </section>
      <section
        data-slot="earn-benefits-section-18"
        className="earn-benefits-ranking"
        data-earn-ranking
        aria-label="Thang xếp loại"
      >
        <h3 data-slot="earn-benefits-h3-19">Thang xếp loại</h3>
        <ol data-slot="earn-benefits-ol-20">
          {levels.map((level) => (
            <li
              data-slot="earn-benefits-li-21"
              key={level.id}
              data-reached={level.rankIndex <= current.rankIndex || undefined}
              aria-current={level.id === current.id ? "step" : undefined}
            >
              <EarnRankIcon benefit={level} size={sizes["size-rest-rank-list"]} />
              <b data-slot="earn-benefits-b-22">{level.name}</b>
              <span data-slot="earn-benefits-span-23">{level.rate}%</span>
              {level.id === current.id && <small data-slot="earn-benefits-small-24">Hiện tại</small>}
            </li>
          ))}
        </ol>
      </section>
      {next && (
        <section
          data-slot="earn-benefits-section-25"
          className="earn-benefits-next"
          data-earn-next
          aria-label="Điều kiện thăng cấp tiếp theo"
        >
          <div data-slot="earn-benefits-div-26" className="earn-benefits-next-title">
            <div data-slot="earn-benefits-div-27">
              <small data-slot="earn-benefits-small-28">Mức tiếp theo</small>
              <h3 data-slot="earn-benefits-h3-29">{next.name}</h3>
            </div>
            <strong data-slot="earn-benefits-strong-30">Đến {next.rate}%/năm</strong>
          </div>
          {upgrade.length > 0 && (
            <>
              <p data-slot="earn-benefits-p-31" className="earn-benefits-progress-label">
                Đã đạt {met}/{upgrade.length} điều kiện
              </p>
              <progress
                data-slot="earn-benefits-progress-32"
                max={upgrade.length}
                value={met}
                aria-label={`Đã đạt ${met} trên ${upgrade.length} điều kiện`}
              />
              <ul data-slot="earn-benefits-ul-33">
                {upgrade.map((condition) => (
                  <li data-slot="earn-benefits-li-34" key={condition.label} data-met={condition.met}>
                    <span data-slot="earn-benefits-span-35" aria-hidden>
                      {condition.met ? (
                        <CheckCircle2 size={sizes["size-rest-benefit-glyph-condition"]} />
                      ) : (
                        <Circle size={sizes["size-rest-benefit-glyph-condition"]} />
                      )}
                    </span>
                    <div data-slot="earn-benefits-div-36">
                      <span data-slot="earn-benefits-span-37">{condition.label}</span>
                      <b data-slot="earn-benefits-b-38">{condition.value}</b>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}
      <details
        data-slot="earn-benefits-details-39"
        className="earn-benefits-disclosure"
        data-earn-classification
      >
        <summary data-slot="earn-benefits-summary-40">
          <span data-slot="earn-benefits-span-41">Cách phân loại quyền lợi</span>
          <ChevronDown size={sizes["size-rest-benefit-glyph-action"]} />
        </summary>
        <ul data-slot="earn-benefits-ul-42">
          {levels.map((level) => (
            <li
              data-slot="earn-benefits-li-43"
              key={level.id}
              data-current={level.id === current.id || undefined}
            >
              <EarnRankIcon benefit={level} size={sizes["size-rest-rank-list"]} />
              <div data-slot="earn-benefits-div-44">
                <div data-slot="earn-benefits-div-45" className="earn-benefits-row-title">
                  <h4 data-slot="earn-benefits-h4-46">{level.name}</h4>
                  <b data-slot="earn-benefits-b-47">Đến {level.rate}%/năm</b>
                </div>
                <p data-slot="earn-benefits-p-48">{level.condition}</p>
                {level.balance && <p data-slot="earn-benefits-p-49">{level.balance}</p>}
              </div>
            </li>
          ))}
        </ul>
      </details>
      <p data-slot="earn-benefits-p-50" className="earn-benefits-note">
        <Info size={sizes["size-rest-benefit-glyph-note"]} aria-hidden />
        <span data-slot="earn-benefits-span-51">
          Tỷ suất lợi nhuận có thể thay đổi theo từng thời kỳ. Đây là mức tối đa, không cam kết; sản phẩm góp
          vốn hợp tác kinh doanh có rủi ro.
        </span>
      </p>
    </BottomSheet>
  );
}
