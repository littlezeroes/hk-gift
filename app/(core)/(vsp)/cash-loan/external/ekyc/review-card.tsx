"use client"

/*
 * Xem lại ảnh CCCD — Figma "screen"
 *   mặt trước: 64:214542 (Full) · 64:214615 (OCR riêng)
 *   mặt sau  : 64:214547 (Full) · 64:214619 (OCR riêng)
 * "Tiếp tục" → bước sau · "Thử lại" → quay lại màn chụp cùng mặt (giữ biến thể Full/OCR).
 */

import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ASSET } from "./shared"

type Side = "front" | "back"

const COPY: Record<Side, { title: string; image: string; imageBox: string; next: string }> = {
  front: {
    title: "Xem lại ảnh mặt trước",
    image: `${ASSET}/cccd-front.png`,
    imageBox: "left-[2.73%] top-[6.39%] h-[84.28%] w-[95.13%]",
    next: "ekyc-capture-back",
  },
  back: {
    title: "Xem lại ảnh mặt sau",
    image: `${ASSET}/cccd-back.png`,
    imageBox: "left-[1.92%] top-[7.11%] h-[82.8%] w-[96.53%]",
    next: "ekyc-verifying",
  },
}

function ReviewCard({ side }: { side: Side }) {
  const { go, back } = useFlow()
  const copy = COPY[side]

  return (
    <Screen
      header={<FlowHeader title={copy.title} nav="close" />}
      bottom={
        <FixedBottom showHomeIndicator>
          <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
            <Button className="w-full" onClick={() => go(copy.next)}>
              Tiếp tục
            </Button>
            <Button className="w-full" variant="secondary" onClick={back}>
              Thử lại
            </Button>
          </div>
        </FixedBottom>
      }
    >
      <div className="flex flex-col items-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[calc(2_*_var(--vp-space-section-display-gap)_+_var(--vp-space-section-heading-inset))]">
        <div className="relative h-[244px] w-full overflow-hidden rounded-[var(--vp-radius-card-feature)] border-[3px] border-border-secondary bg-secondary">
          <img src={copy.image} alt={side === "front" ? "Ảnh mặt trước CCCD" : "Ảnh mặt sau CCCD"} className={`absolute max-w-none ${copy.imageBox}`} />
        </div>
        <p className="typo-body-s text-center text-foreground">
          Hãy đảm bảo hình ảnh không bị mờ loá, mất góc. Bạn có thể chụp lại để có ảnh tốt hơn!
        </p>
      </div>
    </Screen>
  )
}

export function ReviewFront() {
  return <ReviewCard side="front" />
}
export function ReviewBack() {
  return <ReviewCard side="back" />
}
