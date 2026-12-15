"use client";
import { WalletArtwork } from "@vsp/design-system/components/composite/wallet-asset-card/artwork-shape";
import { useState } from "react";
export function WalletUnpack() {
  const [run, setRun] = useState(0);
  return <div className="wu">
    <div className="nc-island" /><div className="nc-status"><span>02:29</span><i>•••• ᯤ ▮</i></div>
    <span className="wu-back" />
    <small className="wu-over">EXPECT MORE FROM YOUR</small>
    <h1 className="wu-title">WALLET</h1>
    <div className="wu-hero" key={run} onClick={() => setRun(r => r + 1)} role="button" aria-label="Replay"><WalletArtwork kind="unpack-note" className="wu-note" /><WalletArtwork kind="unpack-note" className="wu-note" /><WalletArtwork as="div" kind="unpack-tray" className="wu-tray" /><div className="wu-wallet" /><div className="wu-card" /></div>
    <p className="wu-tag">a prepaid wallet designed for the<br />creditworthy</p>
    <div className="wu-rule" />
    <small className="wu-next">A PAYMENT EXPERIENCE THAT&apos;S</small>
    <button type="button" className="wu-cta">Get started</button>
    <p className="wu-cut">FAST,<small>CONVENIENT &amp;</small></p>
    <div className="nc-home" style={{ color: "var(--vp-color-component-promo-showcase-secondary-ink)" }} />
  </div>;
}
