/* GSM kit · FixedBottom — [VSP] fixedBottom "CTA Only" + "Indicator Only": DS FixedBottom showHomeIndicator + DS Button primary 48.
   import { GsmFixedBottom, GsmHomeIndicator } from "../_ui/fixed-bottom"
   <GsmFixedBottom label="Kích hoạt ngay" />                     một nút primary (pt12 px22, nút 48, home indicator 21)
   <GsmFixedBottom label={<>…</>} secondaryLabel="Để sau" />      thêm nút secondary 48 bên dưới
   <GsmFixedBottom>{custom}</GsmFixedBottom>                       nội dung tuỳ ý (vẫn có home indicator)
   <GsmHomeIndicator />                                            chỉ thanh home (DS HomeIndicatorBar) trong khung 21px, neo đáy
   Props GsmFixedBottom: label?: ReactNode, secondaryLabel?: ReactNode, onPress?, onSecondary?, children?, showHomeIndicator? (mặc định true). */
import type { ReactNode } from "react"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar"

export function GsmFixedBottom({ label, secondaryLabel, onPress, onSecondary, children, showHomeIndicator = true }: {
  label?: ReactNode; secondaryLabel?: ReactNode; onPress?: () => void; onSecondary?: () => void; children?: ReactNode; showHomeIndicator?: boolean
}) {
  return (
    <FixedBottom showHomeIndicator={showHomeIndicator}>
      {secondaryLabel === undefined
        ? label !== undefined && <Button variant="primary" size="48" className="w-full" onClick={onPress}>{label}</Button>
        : <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-md)" }}>
            <Button variant="primary" size="48" className="w-full" onClick={onPress}>{label}</Button>
            <Button variant="secondary" size="48" className="w-full" onClick={onSecondary}>{secondaryLabel}</Button>
          </div>}
      {children}
    </FixedBottom>
  )
}

export function GsmHomeIndicator() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "var(--vp-size-home-indicator-frame)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <HomeIndicatorBar />
    </div>
  )
}
