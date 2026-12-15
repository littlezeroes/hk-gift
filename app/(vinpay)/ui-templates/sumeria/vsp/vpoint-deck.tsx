"use client";
/* VPoint screen (wallet deck, VPoint card) below the actions: terms banner → Dùng VPoint → Tìm hiểu VPoint.
   Approved layout "C" (2026-11-10): no recent activity here (it lives behind Lịch sử); no pending / expiring points this round.
   Tile art = the gold-badge VPoint/PnL service icons Tiện ích already uses. */
import "./vpoint-deck.css";
import {Icon} from "@vsp/design-system/components/base/icon/icon";
import {IconButton} from "@vsp/design-system/components/base/icon-button/icon-button";
import {InlineTextButton} from "@vsp/design-system/components/base/text-button/text-button";
import {ImageFrame} from "@vsp/design-system/components/composite/image-frame/image-frame";
import {ItemListItem} from "@vsp/design-system/components/composite/item-list/item-list";
import {serviceVisualUrl} from "@vsp/design-system/components/composite/service-artwork/service-visual";
import {ArrowRight01Icon, ClipboardListIcon, QrCodeIcon, SparklesIcon} from "@hugeicons/core-free-icons";

export type VPointFlow = "topup" | "transfer" | "history" | "terms" | "guide" | "policy";
/* Ảnh dịch vụ lấy từ bộ glass DLS (thư mục icon-service cũ không còn file → "Không tải được ảnh"). */
/* Brand as the title, the action underneath: each fits one line in a third of the 349px column. */
const USES = [
  {slug: "greensm", title: "Green SM", action: "Đi xe"},
  {slug: "vinpearl", title: "Vinpearl", action: "Đặt phòng"},
  {slug: "vinfast", title: "VinFast", action: "Mua xe"},
] as const;

export function VPointDeckSections({termsSeen, onDismissTerms, onFlow, onVoucher, onPay, onPlaces}: {
  termsSeen: boolean; onDismissTerms: () => void; onFlow: (flow: VPointFlow) => void
  onVoucher: () => void; onPay: () => void; onPlaces: () => void
}) {
  return <>
    {!termsSeen && <section className="vpd-banner" aria-label="Điều khoản VPoint">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <ImageFrame src="/vinclub/dls/vpoint.png" alt="" style={{width:32,height:32,flexShrink:0}}/>
      <div>
        <b>Điều khoản sử dụng VPoint vừa được cập nhật</b>
        <span>Chính thức áp dụng từ 01/07/2026</span>
        <InlineTextButton className="vpd-banner-link" onClick={() => onFlow("terms")}>Tìm hiểu ngay<Icon icon={ArrowRight01Icon} size={16} aria-hidden/></InlineTextButton>
      </div>
      <IconButton icon="close" iconSize={18} label="Ẩn thông báo điều khoản" className="vpd-banner-close" onClick={onDismissTerms}/>
    </section>}
    <section className="vpd-section" aria-labelledby="vpd-use">
      <h3 id="vpd-use">Dùng VPoint</h3>
      {/* user 30/11 "gọn lại, 2 dòng service; Đổi ưu đãi và QR tại quầy bỏ description": hàng 1 = 2 ô ngang chỉ có tên, hàng 2 = 3 dịch vụ. */}
      <div className="vpd-tiles">
        <button type="button" className="vpd-tile vpd-tile-half" onClick={onVoucher}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ImageFrame src={serviceVisualUrl("voucher-vpoint")} alt="" style={{width:40,height:40,flexShrink:0}}/>
          <b>Đổi ưu đãi</b>
        </button>
        <button type="button" className="vpd-tile vpd-tile-half" onClick={onPay}>
          <span className="vpd-tile-icon" aria-hidden><Icon icon={QrCodeIcon} size={22}/></span>
          <b>QR tại quầy</b>
        </button>
        {USES.map(use => <button type="button" key={use.slug} className="vpd-tile" onClick={onPlaces}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <ImageFrame src={serviceVisualUrl(use.slug)} alt="" style={{width:48,height:48,flexShrink:0}}/>
          <span><b>{use.title}</b><small>{use.action}</small></span>
        </button>)}
      </div>
    </section>
    <section className="vpd-section" aria-labelledby="vpd-learn">
      <h3 id="vpd-learn">Tìm hiểu VPoint</h3>
      <div className="vpd-list">
        <ItemListItem label="Cách tích VPoint" prefixType="icon" prefix={<Icon icon={SparklesIcon} size={22} aria-hidden/>} showChevron onPress={() => onFlow("guide")}/>
        <ItemListItem label="Chính sách VPoint" prefixType="icon" prefix={<Icon icon={ClipboardListIcon} size={22} aria-hidden/>} showChevron onPress={() => onFlow("policy")}/>
      </div>
    </section>
  </>;
}
