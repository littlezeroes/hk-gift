"use client"

import * as React from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { StatusBar } from "@core/components/ui/device"
import { NATIVE_HEADER_META } from "./_native-header-meta"
import css from "./native-fintech-header.module.css"

type Geometry = { x: number; y: number; w?: number; h?: number }
type TextProps = Geometry & { children: React.ReactNode; size?: number; weight?: number; className?: string; as?: "span" | "h1" }
function Text({ x, y, w, h, children, size = 44, weight = 400, className = "", as: Tag = "span" }: TextProps) {
  return <Tag className={`${css.text} ${className}`} style={{ left: x, top: y, width: w, height: h, fontSize: size, fontWeight: weight }}>{children}</Tag>
}
function Box({ x, y, w, h, children, className = "" }: Geometry & { children?: React.ReactNode; className?: string }) {
  return <div className={`${css.box} ${className}`} style={{ left: x, top: y, width: w, height: h }}>{children}</div>
}
function Control({ x, y, w = 108, h = 108, children, label, className = "", onClick, primary = false }: Geometry & { children: React.ReactNode; label: string; className?: string; onClick?: () => void; primary?: boolean }) {
  return <Button variant={primary ? "primary" : "secondary"} motion="none" aria-label={label} className={`${css.control} ${className}`} style={{ left: x, top: y, width: w, height: h }} onClick={onClick}>{children}</Button>
}
function SourceIcon({ name, size }: { name: string; size: number }) {
  return <Image src={`/driver-home/header-art/revolut-${name}.svg`} alt="" width={size} height={size} unoptimized />
}
/** All positions use the source's physical pixel space, not an inferred iOS DPR. */
export function NativeFintechHeader({ layout, shown, vsmart = false, onToggle, onFund, compact = false }: { layout: "revolut"; shown: boolean; vsmart?: boolean; onToggle?: () => void; onFund?: () => void; compact?: boolean }) {
  const meta = NATIVE_HEADER_META[layout]
  const host = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(390)
  const router = useRouter()
  React.useLayoutEffect(() => {
    if (!host.current) return
    setWidth(host.current.clientWidth)
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])
  const y = (source: number, home: number) => compact ? home * meta.width / width : source
  const canvasHeight = compact ? 412 * meta.width / width : meta.height
  const fund = onFund ?? (() => router.push("/core-wallet/flows?flow=F01&state=F01-S02"))
  const account = () => router.push("/core-wallet/account")
  const history = () => router.push("/core-wallet/flows?flow=F22&state=F22-S03")
  const status = <StatusBar os="notch" transparent time="9:41" className={css.status} style={{ transform: `scale(${meta.width / 390})` }} />
  const content = <>
    {status}
    <Control x={51} y={176} w={103} h={103} label="Profile" className={css.portrait} onClick={account}><Image src="/driver-home/header-art/revolut-avatar.png" alt="" width={103} height={103} unoptimized /></Control>
    <Control x={174} y={173} w={699} h={108} label={vsmart ? "Tìm kiếm" : "Search"} className={css.revSearch} onClick={history}><Search size={58} strokeWidth={3} /><span>{vsmart ? "Tìm kiếm" : "Search"}</span></Control>
    <Control x={891} y={173} w={108} h={108} label="Analytics" className={css.revCircle} onClick={history}><SourceIcon name="analytics" size={108} /></Control>
    <Control x={1023} y={173} w={108} h={108} label="Cards" className={css.revCircle} onClick={account}><SourceIcon name="cards" size={108} /></Control>
    <Text as={vsmart ? "h1" : "span"} x={0} y={y(574,134)} w={1179} size={47} className={css.center}>{vsmart ? "Ví cá nhân · VND" : "Personal · SGD"}</Text>
    <Box x={0} y={y(637,158)} w={1179} h={148} className={`${css.revAmount} ${vsmart ? css.vsmartAmount : ""}`}><span data-wallet-balance>{vsmart ? shown ? "5.000.000" : "••••••" : shown ? <><b>$</b><b>1</b><b>3</b></> : "••"}</span><small>{vsmart ? "₫" : shown ? ".25" : ""}</small></Box>
    <Control x={447} y={y(817,226)} w={285} h={121} label={vsmart ? shown ? "Ẩn số dư" : "Hiện số dư" : "Accounts"} className={css.revAccount} onClick={vsmart && onToggle ? onToggle : account}>{vsmart ? "Số dư ví" : "Accounts"}</Control>
    <Box x={553} y={y(1103,294)} w={73} h={18} className={css.dots}><i/><i/><i/></Box>
    {[
      {x:108, label:vsmart ? "Nạp / Rút" : "Add money", icon:<SourceIcon name="add" size={144} />, onClick:fund},
      {x:381, label:vsmart ? "Chuyển" : "Move", icon:<SourceIcon name="move" size={144} />, onClick:()=>router.push("/transfer/entry")},
      {x:654, label:vsmart ? "Tài khoản" : "Details", icon:<SourceIcon name="details" size={144} />, onClick:account},
      {x:927, label:vsmart ? "Thêm" : "More", icon:<SourceIcon name="more" size={144} />, onClick:history},
    ].map(item=><React.Fragment key={item.label}><Control x={item.x} y={y(1219,318)} w={144} h={144} label={item.label} primary={vsmart && item.onClick === fund} className={css.revAction} onClick={item.onClick}>{item.icon}</Control><Text x={item.x-52} y={y(1388,380)} w={248} size={44.5} className={`${css.center} ${css.actionLabel}`}>{item.label}</Text></React.Fragment>)}
  </>

  return <div ref={host} className={css.host} data-native-header={layout} style={{ height: canvasHeight * width / meta.width }}><div className={`${css.canvas} ${css.revolut} ${vsmart ? css.vsmart : ""}`} data-compact={compact || undefined} style={{ width: meta.width, height: canvasHeight, transform: `scale(${width / meta.width})` }}>{content}</div></div>
}
