"use client"

// Figma 206:76852 "[Screen] Offering" — Có gói vay 0%, kéo sang offer thường (4tr → 80tr), chip min "3tr lãi suất 0%"
import { OfferingScreen } from "./offering-screen"

export default function OfferingZeroRegular() {
  return <OfferingScreen initialAmount={45_000_000} zeroMax={3_000_000} />
}
