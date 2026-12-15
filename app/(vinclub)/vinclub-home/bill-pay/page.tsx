"use client";

/* Standalone preview of the bill-payment flow at 390×844 (same frame as Figma).
 * ?billResult=processing|failed forces the payment outcome. */
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BillPayFlow, type BillPayOutcome } from "./bill-pay-flow";

function Preview() {
  const q = useSearchParams();
  const outcome = (["success", "processing", "failed"] as const).find(o => o === q.get("billResult")) as BillPayOutcome | undefined;
  const balance = Number(q.get("balance") ?? 20000000);
  return <main style={{ minHeight: "100dvh", display: "grid", placeItems: "center", background: "#e9e9e9" }}>
    <div style={{ position: "relative", width: 390, height: 844, overflow: "hidden", borderRadius: 40, background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,.18)" }}>
      <BillPayFlow onClose={() => window.history.back()} balance={balance} outcome={outcome} />
    </div>
  </main>;
}

export default function BillPayPage() {
  return <Suspense><Preview /></Suspense>;
}
