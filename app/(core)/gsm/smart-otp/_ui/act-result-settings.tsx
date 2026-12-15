/* GSM kit · act-result · SettingStack — [VSP] informMessage dạng 2 thẻ của a-success* (px 22, py 16, cách 8):
   thẻ 1 "Dùng sinh trắc học…" (icon face-id 24 + chữ Title/XS-Subtle + DS Toggle), thẻ 2 "Lưu ý về Smart OTP" (icon info 24 + chữ + chevron 20).
   Ghép từ DS Text titleXsSubtle + DS Icon (Hugeicons, hình học Figma ở act-result-icons.ts) + DS Toggle; nền/bo góc/padding bằng token.
   DS InformMessage không nhận toggle/chevron ở cuối và ItemListItem có nhãn Title/S 16 → không dùng được (ds-gaps.md).
   import { SettingStack } from "../_ui/act-result-settings"
   <SettingStack biometricOn />          a-success: thẻ 1 nền info-subtle, toggle bật
   <SettingStack biometricOn={false} />  a-success-note: thẻ 1 nền sub-primary, toggle tắt
   Props: biometricOn: boolean, onToggle?(v), onNote?(). */
import { Text } from "@vsp/design-system/components/base/text/text"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { FaceIdSquare, InfoCircle, ChevronRightSolid } from "./act-result-icons"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import k from "./act-result-cards.module.css"

const row = {
  display: "flex", alignItems: "center", gap: "var(--vp-space-12)", width: "100%",
  padding: "var(--vp-space-12) var(--vp-space-14)", border: 0, textAlign: "left" as const, cursor: "pointer",
}

export function SettingStack({ biometricOn, onToggle, onNote }: { biometricOn: boolean; onToggle?: (v: boolean) => void; onNote?: () => void }) {
  const label = "Dùng sinh trắc học thiết bị thay mã PIN Smart OTP"
  /* Xuống dòng như Figma (Inter) — Google Sans Flex của gsm hẹp hơn nên tự ngắt khác (ds-gaps: font-family). */
  return (
    <div style={{
      flexShrink: 0, display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-sm)",
      padding: "var(--vp-space-stack-lg) var(--vp-space-screen-inset)",
    }}>
      <div className={k.r16} style={{
        ...row, cursor: "default",
        background: biometricOn ? "var(--vp-color-background-contextual-info-subtle)" : "var(--vp-color-background-surface-sub-primary)",
      }}>
        <Icon icon={FaceIdSquare} size={24} color="foregroundPrimary" style={{ flexShrink: 0 }} />
        <Text as="p" variant="titleXsSubtle" style={{ margin: 0, flex: 1, minWidth: 0 }}>Dùng sinh trắc học thiết bị thay<br />mã PIN Smart OTP</Text>
        <Toggle checked={biometricOn} onChange={onToggle} aria-label={label} />
      </div>
      <button type="button" className={k.r14} onClick={onNote} style={{ ...row, background: "var(--vp-color-background-surface-sub-primary)", color: "var(--vp-color-foreground-primary)" }}>
        <Icon icon={InfoCircle} size={24} color="foregroundPrimary" style={{ flexShrink: 0 }} />
        <span style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", justifyContent: "space-between", paddingBlock: "var(--vp-space-2)" }}>
          <Text variant="titleXsSubtle" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Lưu ý về Smart OTP</Text>
          <Icon icon={ChevronRightSolid} size={20} strokeWidth={0} color="foregroundTertiary" style={{ flexShrink: 0 }} />
        </span>
      </button>
    </div>
  )
}
