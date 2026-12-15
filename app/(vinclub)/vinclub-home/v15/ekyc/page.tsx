"use client";

import { useEffect, useRef, useState } from "react";

const EKYC = "/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=vsp&theme=light";
const HOME = "/vinclub-home/visual-10?visual=V15&layout=2&onboarding=0&launch=0";

/** This review entry always starts with eKYC; Home is the exit destination. */
export default function EkycPreviewPage() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [view, setView] = useState<"ekyc" | "home">("ekyc");
  const [activated, setActivated] = useState(false);
  const [revision, setRevision] = useState(0);
  const reset = () => {
    for (const key of ["vsp-onboarding-preview:vsp", "vsp-onboarding-preview:vsp:vinclub", "vinclub:activation-resume"]) sessionStorage.removeItem(key);
    setActivated(false); setView("ekyc"); setRevision(value => value + 1);
  };

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "vsp-activation-complete") {
        setActivated(true);
        setView("home");
      }
      if (event.data?.type === "vsp-activation-close") setView("home");
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  return <main style={{ minHeight: "100dvh", display: "flex", flexDirection: "column", justifyContent: "flex-start", alignItems: "center", gap: 12, padding: "16px 12px", background: "#f3f3f3", boxSizing: "border-box", overflow: "auto" }}>
    <button type="button" onClick={reset} style={{ border: "1px solid #d7d7d7", borderRadius: 24, padding: "8px 16px", background: "white", color: "#171717", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Reset authen</button>
    <div style={{ padding: 8, background: "#171717", borderRadius: 48, boxShadow: "0 20px 60px #0003", flexShrink: 0 }}>
      <iframe key={revision} ref={frame} title={view === "ekyc" ? "eKYC VinPay · iPhone 393 × 852" : "VinClub V15 · iPhone 393 × 852"}
        src={view === "ekyc" ? EKYC : HOME} width={393} height={852} allow="camera; clipboard-write"
        onLoad={() => {
          if (view === "home") frame.current?.contentWindow?.postMessage({ type: "vinclub:scenario", wallet: activated ? "active" : "inactive", billDue: false, tier: "Vàng" }, location.origin);
        }}
        style={{ display: "block", border: 0, borderRadius: 40, background: "white" }} />
    </div>
  </main>;
}
