"use client";
import { ArrowUpRight, ChevronRight } from "../../components/base/icon/icon";
import "./utility-widgets.css";

type Props = {
  earning: boolean;
  onEarn: () => void;
  onBills: () => void;
};

export function UtilityWidgets({ earning, onEarn, onBills }: Props) {
  return <div className="vu-widgets">
    <section className="vu-earning" aria-label="Sinh lời tự động">
      <button type="button" className="vu-earning-entry" onClick={onEarn} aria-label={earning ? "Xem hoạt động sinh lời" : "Bật sinh lời tự động"}>
        <span className="vu-earning-copy">
          <span className="vu-earning-status" data-active={earning || undefined}>{earning ? "Đang bật" : "Chưa bật"}</span>
          <span className="vu-earning-title" role="heading" aria-level={2}>{earning ? "Sinh lời tự động" : <>Để tiền nhàn rỗi<br/>tự động sinh lời</>}</span>
          <span className="vu-earning-action" data-active={earning || undefined}>{earning ? "Xem hoạt động" : "Bật sinh lời"}<ArrowUpRight size={18} aria-hidden="true"/></span>
        </span>
        <img className="vu-earning-art" src="/vinclub-visual/vinclub/icon-service/saving.webp" width={88} height={88} alt=""/>
      </button>
    </section>
    <section className="vu-bills" aria-label="Thanh toán hóa đơn">
      <h2>Hóa đơn</h2>
      <button type="button" className="vu-bills-entry" onClick={onBills}>
        <img src="/vinclub-visual/vinclub/icon-service/bill.webp" width={48} height={48} alt=""/>
        <span className="vu-bills-copy"><span className="vu-bills-title">Tra cứu và thanh toán</span><span className="vu-bills-description">Bắt đầu với mã khách hàng của bạn</span></span>
        <ChevronRight className="vu-bills-chevron" size={20} aria-hidden="true"/>
      </button>
    </section>
  </div>;
}
