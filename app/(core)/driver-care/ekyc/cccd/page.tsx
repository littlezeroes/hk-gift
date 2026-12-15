"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { FlowScreen, Frame, useFlow } from "../../_flow"

/* B2. Chụp CCCD — side=front|back · state: capture (default) · review · error (ảnh mờ/lóa) · loading */
export default function EkycCard() {
  const router = useRouter()
  const side = useSearchParams().get("side") ?? "front"
  const { state, href } = useFlow()
  const label = side === "front" ? "mặt trước" : "mặt sau"
  const next = side === "front" ? href("/driver-care/ekyc/cccd", { side: "back" }) : href("/driver-care/ekyc/nfc")

  if (state === "review" || state === "error") {
    return (
      <FlowScreen
        title={`Xem lại ảnh ${label}`}
        step="Bước 1/3"
        confirmExit
        cta={state === "error"
          ? <Button className="w-full" onClick={() => router.replace(href("/driver-care/ekyc/cccd", { side }))}>Chụp lại</Button>
          : <ButtonGroup primaryLabel="Tiếp tục" secondaryLabel="Chụp lại" primaryProps={{ onClick: () => router.push(next) }} secondaryProps={{ onClick: () => router.replace(href("/driver-care/ekyc/cccd", { side })) }} />}
      >
        <Frame label={`Ảnh CCCD ${label}`} className="h-[220px] mt-[var(--vp-space-stack-sm)]" />
        <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
          {state === "error"
            ? <InformMessage hierarchy="error" body="Ảnh chưa đạt yêu cầu do bị lóa. Vui lòng chụp lại." />
            : <p className="typo-body-s text-foreground-secondary">Đảm bảo ảnh không mờ, lóa hay mất góc.</p>}
        </div>
      </FlowScreen>
    )
  }

  return (
    <FlowScreen title={`Chụp ${label} CCCD gắn chip`} step="Bước 1/3" confirmExit
      cta={<Button className="w-full" isLoading={state === "loading"} onClick={() => router.push(href("/driver-care/ekyc/cccd", { side, state: "review" }))}>Chụp</Button>}>
      <Frame label="Camera — khung CCCD" className="h-[260px] mt-[var(--vp-space-stack-sm)]" />
      <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] typo-body-s text-foreground-secondary">Đưa CCCD vào trước camera, canh vừa 4 góc và giữ yên.</p>
    </FlowScreen>
  )
}
