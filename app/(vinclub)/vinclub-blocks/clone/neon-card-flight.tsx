"use client";import { WalletArtwork } from "@vsp/design-system/components/composite/wallet-asset-card/artwork-shape";

export function NeonCardFlight() {
  return <div className="cf">
    <div className="nc-island" />
    <div className="cf-rule" />
    <div className="cf-brand"><b>N</b> Welcome to Nova &lt;18</div>
    <h1 className="cf-h1">Independence starts here</h1>
    <div className="cf-stage"><div className="cf-lines" /><div className="cf-objects" /><WalletArtwork as="div" kind="metal-card" className="cf-card"><b>Nova</b><em>Nova</em><i /></WalletArtwork></div>
    <div className="cf-btns"><button type="button" className="cf-btn cf-btn-dark">Log in to Nova &lt;18</button><button type="button" className="cf-btn cf-btn-light">Create a new account</button></div>
    <div className="nc-home" style={{ color: "var(--vp-color-component-preview-showcase-ink)" }} />
  </div>;
}
