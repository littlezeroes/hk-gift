"use client"
/* Thanh tiêu đề dùng chung trong mini app Ô tô VinFast (chừa status bar). Tách ra để các màn đặt cọc dùng đúng một header với mini app. */
import { Header, StatusBar } from "@vsp/design-system/components/composite/header/header"

export function TopBar({ title, onBack }: { title: string; onBack: () => void }) {
  return <Header onBack={onBack} title={title} background={false} statusChrome={<StatusBar /> /* Huy 07/12: thiếu status bar → dùng StatusBar của DS */} className="vf-topbar" />
}
