"use client"

/*
 * VinPay Earn · Hợp đồng Hợp tác kinh doanh — Figma k8O71GbRiiWsL0xG0f1qSh
 *   ?state=loading            → 40027140:64807 [Modal] Loading/v2 (auto → hợp đồng)
 *   default                   → 40027140:64759 (FAB "Bấm để đến cuối trang")
 *   ?state=end                → 40027159:103392 (đã cuộn tới cuối — bottom bar Đăng ký)
 *   ?state=faceid             → 40027159:103470 + 40027140:64808 iOS Face ID (FIDO)
 *   ?state=consented          → 40039592:96752 (case tách riêng consent, chưa tick)
 *   ?state=consented-checked  → 40039592:96820 (đã tick)
 *   ?state=single(-checked)   → V-Smart Earn IjKFkmh6cvBQCwsCeD0iiz 40021441:39145 — gom consent thành 1
 *   ?state=single-auto(-checked) → đề xuất: câu consent có thêm "nhận tiền vào Số dư sinh lời" (&mark=1 tô vị trí)
 * Đăng ký → Face ID (1.2s) → /sinhloi/result-activate. Chạm khung Face ID = FIDO thất bại → /sinhloi/activate/passcode.
 */

import * as React from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { FaceIdOverlay } from "../_faceid"
import { ContractScreen } from "./_contract"

export default function HopDongPage() {
  return (
    <React.Suspense fallback={null}>
      <HopDong />
    </React.Suspense>
  )
}

function HopDong() {
  const router = useRouter()
  const params = useSearchParams()
  const state = params.get("state")
  const mark = params.get("mark") === "1"
  const [faceId, setFaceId] = React.useState(state === "faceid")

  React.useEffect(() => {
    if (!faceId || state === "faceid") return
    const t = setTimeout(() => router.push("/sinhloi/result-activate?state=success"), 1200)
    return () => clearTimeout(t)
  }, [faceId, state, router])

  if (state === "loading") return <LoadingModal onDone={() => router.replace("/sinhloi/activate/hop-dong")} />

  const consent = state === "consented" || state === "consented-checked"
  const single = state?.startsWith("single") ?? false
  return (
    <ContractScreen
      key={state ?? "default"}
      mode={single ? "single" : consent ? "consent" : "plain"}
      initialAtEnd={state === "end" || state === "faceid" || consent || single}
      initialChecked={state === "consented-checked" || (single && state!.endsWith("-checked"))}
      autoReceive={state?.startsWith("single-auto") ?? false}
      mark={mark}
      titleSize={faceId ? 16 : 18}
      onSubmit={() => setFaceId(true)}
      overlay={faceId ? <FaceIdOverlay onFail={() => router.push("/sinhloi/activate/passcode")} /> : null}
    />
  )
}

/* [Modal] Loading/v2 — progress 220×6 (track bg-tertiary) · "Cung cấp bởi" + WealthNet 76×20 */
function LoadingModal({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = React.useState(0)
  const done = React.useRef(onDone)
  React.useEffect(() => { done.current = onDone })
  React.useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(100, ((now - start) / 2000) * 100)
      setPct(p)
      if (p < 100) raf = requestAnimationFrame(tick)
      else done.current()
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="flex h-[100dvh] w-full max-w-[390px] items-center justify-center bg-background px-[var(--vp-space-section-group-gap)]">
      <div role="progressbar" aria-valuenow={Math.round(pct)} aria-label="Đang tải hợp đồng" className="flex flex-col items-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-xl)]">
        <div className="h-[6px] w-[220px] overflow-hidden rounded-full bg-tertiary">
          <div className="h-full bg-foreground" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex items-center gap-[var(--vp-space-inline-md)]">
          <span className="typo-caption-m-subtle text-foreground-tertiary">Cung cấp bởi</span>
          <span className="relative h-[20px] w-[76px] overflow-hidden">
            <img src="/sinhloi/activate/wealthnet.webp" alt="WealthNet" width={80} height={16} decoding="async" className="absolute left-[-1.7px] top-[0.93px] h-[16.13px] w-[80px] max-w-none" />
          </span>
        </div>
      </div>
    </div>
  )
}
