"use client";
import { WalletArtwork } from "@vsp/design-system/components/composite/wallet-asset-card/artwork-shape";
import { useState } from "react";
/* 1 · Onboarding mở ví. Card tips back and drops behind a croc wallet; two notes rise, ripple, slide back; card rises and lands. Tap the hero to replay. */
export function WalletUnpack() {
  const [run, setRun] = useState(0);
  return <div className="wu">
    <div className="nb-status"><span>9:41</span><span>●●● ᯤ ▮</span></div>
    <span className="wu-back">←</span>
    <small className="wu-over">ĐÓN CHỜ NHIỀU HƠN TỪ</small>
    <h1 className="wu-title">VÍ VINPAY</h1>
    <div className="wu-hero" key={run} onClick={() => setRun(r => r + 1)} role="button" aria-label="Xem lại hiệu ứng mở ví">
      <span className="wu-note" /><span className="wu-note" />
      <WalletArtwork as="div" kind="unpack-pocket" className="wu-wallet" />
      <WalletArtwork as="div" kind="unpack-card" className="wu-card"><i /><small>VINPAY</small><b>1234 5678 9123 XXXX</b><em>MINH NGUYEN · 12/30</em></WalletArtwork>
    </div>
    <p className="wu-tag">một ví trả trước cho người biết tiêu đúng chỗ</p>
    <div className="wu-rule" />
    <small className="wu-next">TRẢI NGHIỆM THANH TOÁN</small>
    <button type="button" className="wu-cta">Bắt đầu</button>
    <div className="wu-cut">NHANH, TIỆN &amp;</div>
  </div>;
}
