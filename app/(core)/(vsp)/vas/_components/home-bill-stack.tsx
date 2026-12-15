"use client"
import { WalletArtwork } from "@vsp/design-system/components/composite/wallet-asset-card/artwork-shape";
import { color as dlsColors } from "../../../../../packages/tokens/generated/color"

import "./vas.css"
import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { money } from "@core/lib/money"
import { billDue, billTitle, type SavedBill } from "../_lib/data"
import { useVasRouter } from "../_lib/nav"
import { ProviderLogo } from "./provider-logo"
import { glassPng } from "@vinpay-app/ui-templates/sumeria/vsp/glass-png"

/* Same glass as the Tiện ích wallet, white variant ("pearl" tune in leather-wallet.tsx). */
const GLASS = { radius: 22.5, material: "milk", base: dlsColors["vp-light"]["color-background-contextual-white"], notch: { width: 168, depth: 14 }, opacity: 0.72 } as const

/** Glass panels for the wallet shell and its notched pocket, drawn once the wallet has a size. */
function useWalletGlass() {
 const shell = useRef<HTMLDivElement>(null)
 const pocket = useRef<HTMLDivElement>(null)
 const [glass, setGlass] = useState<{ back: string; pocket: string } | null>(null)
 useLayoutEffect(() => {
  const a = shell.current, b = pocket.current
  if (!a || !b) return
  const draw = () => {
   const width = Math.round(a.clientWidth), height = Math.round(a.clientHeight), pocketHeight = Math.round(b.clientHeight)
   if (!width || !height || !pocketHeight) return
   const { radius, material, base, notch, opacity } = GLASS
   setGlass({ back: glassPng({ width, height, radius, material, base, notch: null, dim: 0.75, opacity }), pocket: glassPng({ width, height: pocketHeight, radius, material, base, notch, opacity }) })
  }
  draw()
  const observer = new ResizeObserver(draw)
  observer.observe(a); observer.observe(b)
  return () => observer.disconnect()
 }, [])
 return { shell, pocket, glass }
}

/** Bills kept in the wallet. The rest are reached with "Xem tất cả". */
const WALLET_MAX = 4

const keyOpen = (open: () => void) => (event: KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open() } }

/** The bill the wallet shows in front: the first one that needs paying, else the first saved. */
function frontBill(bills: SavedBill[]): SavedBill | undefined {
 return bills.find(bill => bill.check === "due") ?? bills[0]
}

/** Home hero: the bill wallet. The front bill shows name, code and status; the ones behind are paper edges.
 *  Tapping the front bill opens BillWalletOverlay. 0 bills = empty wallet + one CTA. */
export function HomeBillStack({ bills, onAdd, onOpen }: { bills: SavedBill[]; onAdd: () => void; onOpen: (id: string) => void }) {
 const router = useVasRouter()
 const inWallet = bills.slice(0, WALLET_MAX)
 const front = frontBill(inWallet)
 /* Back to front: the bills behind keep their saved order, the front one is last (it sits in the pocket). */
 const cards = front ? [...inWallet.filter(bill => bill !== front), front] : []
 const due = bills.filter(bill => bill.check === "due").length
 const glass = useWalletGlass()

 return <section className="vas-home-bill-hero" aria-label="Hóa đơn đã lưu">
  <WalletArtwork as="div" kind="bill-wallet" ref={glass.shell} className="vas-wallet" data-empty={!front || undefined} data-glass={glass.glass ? "" : undefined} style={glass.glass ? { "--glass-back": `url("${glass.glass.back}")`, "--glass-pocket": `url("${glass.glass.pocket}")` } as CSSProperties : undefined}>
   {front
    ? <div className="vas-wallet-stack">{cards.map((bill, i) => bill === front
       ? <BillStrip key={bill.id} bill={bill} depth={0} front onOpen={() => onOpen(bill.id)} />
       /* Bills behind are only paper edges here (name + status would cost a row each); they are listed once the wallet is open. */
       : <i key={bill.id} className="vas-wallet-card vas-wallet-edge" style={{ "--depth": cards.length - 1 - i } as CSSProperties} aria-hidden="true" />)}</div>
    : <div className="vas-wallet-placeholder"><img src="/ui-templates/sumeria/home/gold-sharp/svc-bill.webp" alt="" width={64} height={64} /><p>Thanh toán tiện ích dễ dàng với VinPay</p></div>}
   <WalletArtwork as="div" kind="bill-pocket" ref={glass.pocket} className="vas-wallet-pocket">
    <p>{bills.length ? <>{bills.length} hóa đơn đã lưu{due > 0 && <> · <b>{due} cần thanh toán</b></>}</> : "Chưa có hóa đơn đã lưu"}</p>
    {front ? <TextButton size="20" onClick={() => router.push("/vas/home")}>Xem tất cả</TextButton> : <Button size="32" variant="primary" motion="none" onClick={onAdd}>Thêm hóa đơn</Button>}
   </WalletArtwork>
  </WalletArtwork>
 </section>
}

/** A bill as a card edge: logo, name and status (the front one also shows its code). */
function BillStrip({ bill, depth, front, onOpen }: { bill: SavedBill; depth: number; front?: boolean; onOpen: () => void }) {
 return <article className="vas-wallet-card" data-front={front || undefined} style={{ "--depth": depth } as CSSProperties}>
  <div className="vas-wallet-head" role="button" tabIndex={0} aria-haspopup="dialog" aria-label={`Mở hóa đơn ${billTitle(bill)}, ${bill.code}`} onClick={onOpen} onKeyDown={keyOpen(onOpen)}><BillRow bill={bill} /></div>
 </article>
}

/** Opened from the wallet, like a pass in Apple Wallet: Home blurs behind, the chosen bill is a full card with its
 *  action (Kiểm tra / Thanh toán / Xem hóa đơn); the other bills wait as edges at the bottom and swap in on tap.
 *  "Kiểm tra" works like a receipt printer: the result feeds out of the slot line by line. */
export function BillWalletOverlay({ bills, openId, onOpenId, onClose, onCheck, busy }: { bills: SavedBill[]; openId: string; onOpenId: (id: string) => void; onClose: () => void; onCheck: (id: string) => void; busy: string | null }) {
 const router = useVasRouter()
 const inWallet = bills.slice(0, WALLET_MAX)
 const open = inWallet.find(bill => bill.id === openId) ?? inWallet[0]
 const rest = inWallet.filter(bill => bill !== open)
 /* A bill seen unchecked here prints its result when "Kiểm tra" answers. */
 const unchecked = useRef(new Set<string>())
 inWallet.forEach(bill => { if (bill.check === "unchecked") unchecked.current.add(bill.id) })
 if (!open) return null
 const checking = busy === open.id, due = open.check === "due"

 return <div className="vas-bill-overlay" role="dialog" aria-modal="true" aria-label="Hóa đơn đã lưu" tabIndex={-1} onClick={onClose} onKeyDown={event => { if (event.key === "Escape") onClose() }}>
  <div className="vas-bill-overlay-bar"><IconButton icon="close" label="Đóng" onClick={onClose} /></div>
  <div key={open.id} className="vas-bill-open" data-printed={(open.check !== "unchecked" && unchecked.current.has(open.id)) || undefined} aria-busy={checking || undefined} onClick={event => event.stopPropagation()}>
   {/* The bill as a paper receipt, same paper as the Hóa đơn widget on Tiện ích (leather-wallet.css .bx-paper). */}
   <div className="vas-paper-shadow">
    <article className="vas-paper" aria-label={`${billTitle(open)}, ${open.code}`}>
     <header className="vas-paper-head"><div><b>{open.nickname ?? billTitle(open)}</b><small>{open.code}</small></div><ProviderLogo providerId={open.providerId} size={32} /></header>
     <i className="vas-bill-slot" />
     <div className="vas-bill-feed">
      <div className="vas-bill-print">
       <div className="vas-bill-line"><span>Khách hàng</span><span>{open.customerName}</span></div>
       <div className="vas-bill-line"><span>Địa chỉ</span><span>{open.address}</span></div>
       {due && open.periods.map(period => <div className="vas-bill-line" key={period.label}><span>{period.label}</span><span>{money(period.amount)}</span></div>)}
       <i className="vas-paper-rule" />
       <div className="vas-bill-total">
        <span>{checking ? "Đang kiểm tra…" : due ? "Cần thanh toán" : "Trạng thái"}</span>
        {!checking && (due ? <strong>{money(billDue(open))}</strong> : <span>{open.check === "unchecked" ? "Chưa kiểm tra" : "Không nợ cước"}</span>)}
       </div>
       <i className="vas-paper-barcode" />
      </div>
     </div>
    </article>
   </div>
   {open.check === "unchecked"
    ? <Button size="48" variant="primary" motion="none" className="w-full" isLoading={checking} onClick={() => onCheck(open.id)}>Kiểm tra</Button>
    : due
     ? <Button size="48" variant="primary" motion="none" className="w-full" onClick={() => router.push("/vas/bill-detail", { id: open.id })}>Thanh toán</Button>
     : <Button size="48" variant="secondary" motion="none" className="w-full" onClick={() => router.push("/vas/bill-detail", { id: open.id })}>Xem hóa đơn</Button>}
  </div>
  {rest.length > 0 && <div className="vas-wallet-stack vas-bill-rest" onClick={event => event.stopPropagation()}>{rest.map((bill, i) => <BillStrip key={bill.id} bill={bill} depth={rest.length - 1 - i} onOpen={() => onOpenId(bill.id)} />)}</div>}
 </div>
}

/** One bill, one aligned row: name (+ code) left, status right. */
function BillRow({ bill, status = true }: { bill: SavedBill; status?: boolean }) {
 return <>
  <ProviderLogo providerId={bill.providerId} size={32} />
  <div className="vas-bill-identity"><b>{bill.nickname ?? billTitle(bill)}</b><span>{bill.code}</span></div>
  {!status ? null : bill.check === "due" ? <strong>{money(billDue(bill))}</strong> : <span className="vas-bill-status">{bill.check === "unchecked" ? "Chưa kiểm tra" : "Không nợ cước"}</span>}
 </>
}
