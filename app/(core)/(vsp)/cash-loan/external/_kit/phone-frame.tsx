"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useEffect, useState, type ReactNode } from "react"

/**
 * Khung iPhone 390×844 (đúng kích thước frame Figma). Màn bên trong là `absolute inset-0`
 * nên FixedBottom / bottom sheet / overlay dùng `absolute` sẽ bám theo khung, không theo viewport.
 * Trên màn hẹp (<480px) khung tràn full màn hình.
 * Host tự vẽ status bar (?hostStatus=1, vd Tiện ích trong Home): ẩn bản giả, giữ chỗ. Chỉ embedded=1 thì vẫn hiện status bar.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [hostStatus, setHostStatus] = useState(false)
  useEffect(() => { setHostStatus(new URLSearchParams(window.location.search).get("hostStatus") === "1") }, [])
  return (
    <div className="flex min-h-dvh items-center justify-center bg-secondary max-[479px]:bg-background min-[480px]:py-[var(--vp-space-section-group-gap)]">
      <DeviceFrameSurface from="compact" profile="loan-bezel" className="shrink-0  min-[480px]:bg-foreground min-[480px]:p-[var(--vp-space-card-padding-compact)] min-[480px]:shadow-soft">
        <DeviceFrameSurface from="compact" profile="loan-display"
          data-phone-screen
          data-host-status={hostStatus || undefined}
          className="relative [&[data-host-status]_[data-status-bar]]:invisible h-dvh w-screen overflow-hidden bg-background min-[480px]:h-[844px] min-[480px]:w-[390px] "
          style={{ transform: "translateZ(0)" }}
        >
          {children}
        </DeviceFrameSurface>
      </DeviceFrameSurface>
    </div>
  )
}
