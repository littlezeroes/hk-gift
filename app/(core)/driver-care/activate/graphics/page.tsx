"use client"

import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { BrandGraphic, type GraphicName } from "../brand-graphic"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"

const groups: { title: string; items: [GraphicName, string][] }[] = [
  { title: "Hướng dẫn", items: [["identity", "Xác thực giấy tờ"], ["nfc", "Đọc chip NFC"], ["face", "Xác thực khuôn mặt"], ["bank", "Liên kết ngân hàng"]] },
  { title: "Trạng thái", items: [["complete", "Hoàn tất"], ["pending", "Đang xử lý"], ["failed", "Cần thử lại"], ["unsupported", "Thiết bị chưa hỗ trợ"]] },
]
export default function GraphicsPreview() {
  useWalletPreviewTheme()
  const router = useRouter()
  const query = useSearchParams()
  const open = () => router.push(`/driver-care/activate?${query.toString()}&wallet=1`)
  return <main className="min-h-dvh w-full max-w-[390px] mx-auto bg-background text-foreground pb-[var(--vp-layout-clearance-action-spacious)]">
    <Header hostTypography title="Graphic onboarding" background={false} leading={<IconButton icon="back" label="Quay lại onboarding" onClick={open} />} />
    {groups.map(group => <Section key={group.title} variant="page" title={group.title} contentClassName="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{group.items.map(([name, label]) => <article key={name} className="rounded-[var(--vp-radius-list-group)] bg-secondary p-[var(--vp-space-card-padding-compact)]"><BrandGraphic name={name} /><h2 className="vp-type-title-xs mt-[var(--vp-space-stack-md)]">{label}</h2></article>)}</Section>)}
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto"><Button className="w-full" onClick={open}>Xem onboarding</Button></FixedBottom>
  </main>
}
