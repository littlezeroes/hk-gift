import type { ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { Button } from "../../base/button/button";
import "./funding-summary.css";

interface FundingDetailsProps {
  rate: string;
  background: ReactNode;
  pig: string;
  coin: string;
  onClose: () => void;
}

/** Complementary detail content of the funding summary's “Chi tiết” action. */
export function FundingDetails({ rate, background, pig, coin, onClose }: FundingDetailsProps) {
  const available = <HugeiconsIcon data-slot="funding-summary-available" icon={Tick02Icon} aria-label="Có" />;
  return <div data-slot="funding-summary-details" data-earn-funding-details>
    <div data-slot="funding-summary-banner">
      {background}
      <div data-slot="funding-summary-banner-row">
        <div data-slot="funding-summary-banner-copy">
          <p>Sinh lời trên số dư</p>
          <p data-slot="funding-summary-rate"><span>Đến</span><strong>{rate}</strong></p>
        </div>
        <div data-slot="funding-summary-art" aria-hidden="true">
          <img data-slot="funding-summary-coin" src={coin} alt="" />
          <img data-slot="funding-summary-pig" src={pig} alt="" />
        </div>
      </div>
      <p data-slot="funding-summary-caption">Vừa thanh toán, vừa nhận lợi suất mỗi ngày.</p>
    </div>
    <div data-slot="funding-summary-table-frame">
      <table data-slot="funding-summary-comparison">
        <colgroup><col /><col /><col /></colgroup>
        <thead><tr><th scope="col">So sánh</th><th scope="col">Số dư ví</th><th scope="col">Sinh lời</th></tr></thead>
        <tbody>
          <tr><th scope="row">Lợi suất</th><td>Không sinh lời</td><td data-slot="funding-summary-benefit">Đến {rate}</td></tr>
          <tr><th scope="row">Thanh toán</th><td>{available}</td><td>{available}</td></tr>
          <tr><th scope="row">Nạp / rút</th><td>Ngân hàng<br />liên kết</td><td>Ví cá nhân</td></tr>
        </tbody>
      </table>
    </div>
    <p data-slot="funding-summary-footnote">Ước tính theo mức lợi suất tối đa; số thực nhận theo chính sách áp dụng.</p>
    <Button onClick={onClose}>Đóng</Button>
  </div>;
}
