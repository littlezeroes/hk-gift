"use client";
import "./utility-scan-target.css";

/* Brand animation sits below the scanner, outside the QR viewfinder. */
const ITEMS = [
  {label: "VinPay", logo: "/brand/vinpay-2026/mark-gold.svg"},
  {label: "VPoint", logo: "/vinclub-design/cards/machined/diamond-emblem-glass.webp"},
];
export function ScanTarget() {
  return <span className="vu-scan-target" role="img" aria-label="Thanh toán bằng VinPay và VPoint">
    {ITEMS.map((item, i) => <span className="vu-scan-item" key={item.label} style={{"--i": i} as React.CSSProperties} aria-hidden="true">
      <span className="vu-scan-logo" style={{backgroundImage: `url('${item.logo}')`}}/>
      <span className="vu-scan-label">{item.label}</span>
    </span>)}
  </span>;
}
