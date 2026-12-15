export function generateStaticParams() {
  return ["identity-check", "face-failed", "existing-face", "device-face", "bank-waiting", "wallet-locked", "opened", "verification", "front", "review-front", "back", "review-back", "nfc", "info", "face", "verified", "banks", "bank", "otp", "success", "napas", "napas-card", "pending", "failed", "unsupported"].map(step => ({ step }))
}

export default function Layout({ children }: { children: React.ReactNode }) { return children }
