"use client"
/* GreenSM island bar: Home · Quét QR (giữa) · Profile. One component for every GreenSM host — Tiện ích (?nav=1) and the VinClub
   Home shell when the brand is Green SM (user 2026-11-26 "GSM bị sai cái floating bar": the VinClub bar showed on brand gsm). */
import { FluidSurface } from "@vsp/design-system/react-dom/fluid-surface"
import { CenterGlassBar, type CenterGlassBarItem } from "./center-glass-bar"
import { HomeIcon, HomeSolidIcon, ProfileIcon, ProfileSolidIcon } from "../../../../(vinclub)/vinclub-home/december/source-icons"
import styles from "./gsm-island-bar.module.css"

/** onScan bỏ trống = không có nút Quét QR giữa thanh (GSM Driver — Trâm 08/12 TI-active a40b4390: tài xế không có scan QR, khách GSM giữ). */
export function GsmIslandBar({ value = "home", onChange, onScan, hidden }: { value?: "home" | "profile"; onChange?: (value: "home" | "profile") => void; onScan?: () => void; hidden?: boolean }) {
  return <div className={styles.bar} hidden={hidden}><CenterGlassBar className="home-bottom-bar" value={value} onChange={next => onChange?.(next as "home" | "profile")} items={[
    { value: "home", label: "Home", icon: <HomeIcon />, activeIcon: <HomeSolidIcon /> },
    { value: "profile", label: "Profile", icon: <ProfileIcon />, activeIcon: <ProfileSolidIcon /> },
  ]} center={onScan && { accessibilityLabel: "Quét QR", onPress: onScan, background: <FluidSurface tone="blackgold" />,
    /* animation scan = đúng 84 khung GIF Figma (Home 2.0 island bar), chỉ thay logo V xanh bằng logo VinPay vàng hiện tại (VINPAY_GLASS_MARK) */
    /* eslint-disable-next-line @next/next/no-img-element */
    icon: <img src="/vinclub-visual/gsm-island/qr-scan-vinpay.png" /* user 14/12 "cái logo trong đây thành logo VinPay": giữ nguyên 84 khung animation gốc, chỉ thay logo V cũ ở giữa khung quét bằng biểu tượng VinPay; khung QR trắng (user 14/12 "màu trắng nha", bỏ bản vàng) (da-duyet/logo/mark/vinpay-mark-trang.png, duyệt 14/12) */ alt="" width={42} height={42} /> }} /></div>
}

/* Cùng thanh island (kính, thumb, ô 72px, căn giữa) cho host khác cần tab riêng mà không có nút QR — Bảo hiểm (user 30/11 "Đồng bộ bottom bar với home"). */
export function IslandBar({ items, value, onChange, className }: { items: CenterGlassBarItem[]; value: string; onChange?: (value: string) => void; className?: string }) {
  return <div className={`${styles.bar} ${className ?? ""}`}><CenterGlassBar className="home-bottom-bar" value={value} onChange={onChange} items={items} /></div>
}
