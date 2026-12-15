"use client"

// Figma 206:76452 "[Screen] Offering" — Có gói vay 0%, đang ở vùng offer 0% (500k → 3tr), vạch chia màu vàng
import { OfferingScreen } from "./offering-screen"

export default function OfferingZero() {
  return <OfferingScreen initialAmount={3_000_000} zeroMax={3_000_000} />
}
