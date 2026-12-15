/* GSM kit · SettingCard + ToggleRow + InfoRow — thẻ 2 dòng trên nền sub-primary của a-success* ([VSP] informMessage có toggle / chevron).
   Ghép từ DS ItemListItem (prefixType="icon") + DS Icon (Hugeicons) + DS PaymentToggle / chevron của ItemListItem.
   DS InformMessage không nhận toggle/chevron ở cuối → ghi ds-gaps.md; nhãn ItemListItem là Title/S 16 một dòng (Figma Title/XS-Subtle 14).
   import { SettingCard, ToggleRow, InfoRow } from "../_ui/setting-rows"
   <SettingCard>
     <ToggleRow label="Dùng sinh trắc học thiết bị thay mã PIN Smart OTP" />
     <InfoRow label="Lưu ý về Smart OTP" onPress={…} />
   </SettingCard>
   Props SettingCard: children.  ToggleRow: label, icon?: IconSvgElement (mặc định FaceIdIcon), checked?, onChange?.
   InfoRow: label, icon? (mặc định InformationCircleIcon), onPress?. */
import type { ReactNode } from "react"
import type { IconSvgElement } from "@hugeicons/react"
import { FaceIdIcon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import k from "./kit.module.css"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { PaymentToggle } from "@vsp/design-system/components/base/toggle/toggle"
import { Icon } from "@vsp/design-system/components/base/icon/icon"

export function SettingCard({ children }: { children: ReactNode }) {
  return (
    <div className={k.card16} style={{
      background: "var(--vp-color-background-surface-sub-primary)",
      paddingInline: "var(--vp-space-14)", display: "flex", flexDirection: "column", width: "100%",
    }}>
      {children}
    </div>
  )
}

export function ToggleRow({ label, icon = FaceIdIcon, checked, onChange }: { label: string; icon?: IconSvgElement; checked?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <ItemListItem
      prefixType="icon"
      prefix={<Icon icon={icon} />}
      label={label}
      suffix={<PaymentToggle checked={checked} onChange={onChange} aria-label={label} />}
    />
  )
}

export function InfoRow({ label, icon = InformationCircleIcon, onPress }: { label: string; icon?: IconSvgElement; onPress?: () => void }) {
  return <ItemListItem prefixType="icon" prefix={<Icon icon={icon} />} label={label} showChevron onPress={onPress} />
}
