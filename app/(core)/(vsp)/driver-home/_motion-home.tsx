"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowUpRight, Eye, EyeOff, Plus, ShieldCheck } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { DriverHome, type HomeState } from "./_screen"
import { MoneyActions } from "./_home-sections"
import type { HomeMotionConcept } from "./_concept-catalog"
import css from "./motion-home.module.css"

const WALLET_ART = "/driver-care/visuals/finance-ranks/glass-green/wallet.webp"
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

export function MotionHome({ state, direction }: { state: HomeState; direction: HomeMotionConcept }) {
  const router = useRouter()
  const query = useSearchParams()
  const [open, setOpen] = React.useState(false)
  const [amount, setAmount] = React.useState("500000")
  const [shown, setShown] = React.useState(true)
  const [transitioning, setTransitioning] = React.useState(false)
  const field = React.useRef<HTMLDivElement>(null)
  const sheet = React.useRef<HTMLDivElement>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const transition = React.useRef<ViewTransition | null>(null)
  const motion = direction.replace("motion-", "")

  React.useEffect(() => () => transition.current?.skipTransition(), [])
  React.useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const timer = setTimeout(() => sheet.current?.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true }), 0)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setOpen(false) }
      if (event.key !== "Tab") return
      const dialog = sheet.current?.closest('[role="dialog"]')
      const controls = dialog?.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input:not(:disabled)')
      if (!controls?.length) return
      if (event.shiftKey && document.activeElement === controls[0]) { event.preventDefault(); controls[controls.length - 1].focus() }
      else if (!event.shiftKey && document.activeElement === controls[controls.length - 1]) { event.preventDefault(); controls[0].focus() }
    }
    document.addEventListener("keydown", onKey)
    return () => { clearTimeout(timer); document.removeEventListener("keydown", onKey); if (previous?.isConnected) previous.focus({ preventScroll: true }) }
  }, [open])

  const toggleSheet = (next: boolean) => {
    if (transitioning) return
    if (direction !== "motion-unfold" || reduceMotion() || !document.startViewTransition) { setOpen(next); return }
    setTransitioning(true)
    const active = document.startViewTransition(() => flushSync(() => setOpen(next)))
    transition.current = active
    active.finished.catch(() => {}).finally(() => { transition.current = null; setTransitioning(false) })
  }
  const tilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (direction !== "motion-magnetic" || reduceMotion()) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1))
    const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1))
    event.currentTarget.style.setProperty("--tilt-x", `${-y * 7}deg`)
    event.currentTarget.style.setProperty("--tilt-y", `${x * 9}deg`)
    event.currentTarget.style.setProperty("--light-x", `${x * 18}px`)
    event.currentTarget.style.setProperty("--light-y", `${y * 12}px`)
  }
  const resetTilt = () => {
    const target = field.current
    for (const name of ["--tilt-x", "--tilt-y", "--light-x", "--light-y"]) target?.style.removeProperty(name)
  }
  const topup = () => {
    const params = new URLSearchParams({ flow: "F01", state: "F01-S02", amount })
    for (const key of ["brand", "theme"]) { const value = query.get(key); if (value) params.set(key, value) }
    router.push(`/core-wallet/flows?${params}`)
  }
  const hero = <div data-home-motion={motion} data-funded={state.funded} data-sheet-open={open} className={`${css.hero} ${css[motion]}`}>
    {state.funded ? <div key="funded" className={css.funded}>
      <div className={css.balanceCaption}><span className="typo-body-s">Số dư VinPay</span><Button variant="secondary" size="32" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} className={css.eye} onClick={() => setShown(value => !value)}>{shown ? <Eye size={17} /> : <EyeOff size={17} />}</Button></div>
      <p key={String(shown)} className={css.balance}>{shown ? "5.000.000" : "••••••"}<span>đ</span></p>
      <div className={css.balanceMeta}><ShieldCheck size={14} /><span className="typo-caption-m">Sẵn sàng cho mỗi ngày</span></div>
      <MoneyActions count={Math.min(4, Math.max(1, Number(query.get("actions")) || 4))} />
    </div> : <div key="empty" className={css.empty}>
      <div ref={field} className={css.scene} onPointerMove={tilt} onPointerDown={tilt} onPointerUp={resetTilt} onPointerCancel={resetTilt} onPointerLeave={resetTilt}>
        <div className={css.aura} aria-hidden="true" />
        {motion === "unfold" && <><span aria-hidden="true" className={css.backCard} /><span aria-hidden="true" className={css.midCard} /></>}
        <div className={css.art} data-shared={direction === "motion-unfold" && !open} style={direction === "motion-unfold" && !open ? { viewTransitionName: "home-wallet-art" } : undefined}>
          <Image priority src={WALLET_ART} width={176} height={176} alt="Ví VinPay" draggable={false} />
        </div>
        {motion === "magnetic" && <span className={css.orbit} aria-hidden="true"><span /><span /></span>}
      </div>
      <div className={css.invitation}><p className="typo-caption-m text-foreground-secondary">VÍ V-SMART</p><h1>{motion === "glow" ? "Bắt đầu điều mới." : motion === "unfold" ? "Mở ví. Mở khả năng." : "Sẵn sàng cùng bạn."}</h1></div>
      <div className={css.ctaWrap}><Button ref={trigger} data-deposit-glass data-motion-cta className={css.cta} leftIcon={<Plus size={20} />} aria-haspopup="dialog" aria-expanded={open} onClick={() => toggleSheet(true)}>Nạp tiền vào ví <ArrowUpRight size={17} /></Button></div>
    </div>}
  </div>

  return <>
    <DriverHome state={state} minimal heroContent={hero} />
    <BottomSheet open={open} onClose={() => toggleSheet(false)} onBack={() => toggleSheet(false)} closeIcon="x" title="Nạp tiền vào ví" className={css.sheetPanel}>
      <div ref={sheet} className={css.sheetContent}>
        <div className={css.sheetArt} data-shared={direction === "motion-unfold"} style={direction === "motion-unfold" ? { viewTransitionName: "home-wallet-art" } : undefined}><Image src={WALLET_ART} alt="" width={72} height={72} /></div>
        <p className="typo-body-s text-foreground-secondary">Chọn số tiền bạn muốn nạp</p>
        <div className={css.amounts} role="group" aria-label="Số tiền nạp">{["100000", "200000", "500000", "1000000"].map(value => <Button key={value} size="40" variant="secondary" aria-pressed={amount === value} onClick={() => setAmount(value)}>{Number(value).toLocaleString("vi-VN")}đ</Button>)}</div>
        <Button className="w-full" onClick={topup}>Tiếp tục · {Number(amount).toLocaleString("vi-VN")}đ</Button>
        <p className="typo-caption-m text-foreground-secondary">Chọn ngân hàng và xác thực ở bước tiếp theo.</p>
      </div>
    </BottomSheet>
  </>
}
