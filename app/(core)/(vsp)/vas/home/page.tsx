"use client"

/* VAS Home — same screen as the "Chuyển tiền đến" hub (core-wallet/flows/_quick-transfer.tsx): large sentence title,
   the destination card (here: the services) and the DLS Tab list below (saved bills / payment history).
   The destination card and tile styles are the hub's own (quick-transfer.module.css), not a copy. */

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { useRouter } from "@registry/lib/preview-navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message"
import { useBrand } from "@core/components/providers/brand-provider"
import { money } from "@core/lib/money"
import { VasScreen } from "../_components/vas-screen"
import { ProviderLogo } from "../_components/provider-logo"
import { HistoryTransactionRow, withArt } from "../../core-wallet/flows/_history-row"
import { billDue, billSubtitle, billTitle, getService, serviceInRelease, type SavedBill, type ServiceId } from "../_lib/data"
import { useSavedBills, useVasStore } from "../_lib/store"
import { readWalletHistory, type WalletHistoryRow } from "@vinpay/lib/wallet-history"
import { useVasParams, useVasRouter } from "../_lib/nav"
import { serviceArt } from "../_components/service-heading"
import { ProviderScreen } from "../_components/provider-screen"
import { MobileService } from "../_components/mobile-service"
import { ServiceSwitchSheet } from "../_components/service-switch-sheet"
import { VasSheet } from "../_components/vas-sheet"
import "../_components/vas.css"
import hub from "../../core-wallet/flows/quick-transfer.module.css"

const ALL_SERVICES: ServiceId[] = ["electric", "water", "internet", "loan", "postpaid", "topup", "card", "data"]
const plain = (text: string) => text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d")

export default function Home() {
  const nextRouter = useRouter()
  const router = useVasRouter(), bills = useSavedBills(), txs = useVasStore().transactions
  /* Lịch sử = the shared VinPay ledger (what core-wallet Lịch sử shows), VAS payments only: bills, top-up, data, card. */
  const [history, setHistory] = useState<WalletHistoryRow[]>([])
  useEffect(() => {
    const load = () => setHistory(readWalletHistory().filter(row => row.kind?.startsWith("vas-") || /hoá đơn|hóa đơn|nạp tiền điện thoại|data|mã thẻ/i.test(`${row.title} ${row.recipient}`)))
    load()
    window.addEventListener("vinclub:wallet-change", load); window.addEventListener("storage", load)
    return () => { window.removeEventListener("vinclub:wallet-change", load); window.removeEventListener("storage", load) }
  }, [])
  const [tab, setTab] = useState(() => new URLSearchParams(typeof window === "undefined" ? "" : window.location.search).get("tab") === "history" ? "history" : "saved") /* ?tab=history: catalog state */
  /* Thêm hóa đơn, one screen like Chuyển tiền: the first step (provider list / bill form) is a state of Home (?step=<service>,
     pushed onto history), not a route change — no request, no blank frame. Tap: one view transition
     flies it into the step's title pill while Home's list hands over to the step's fields, which rise in one by one.
     Back (header or device) pops the state and runs the same transition in reverse. Next steps (bill page…) are routes. */
  const p = useVasParams()
  /* ?release=31-1: build for release 31/1 — no Cước trả sau yet (comment VS-home-no-saved, v.thanhmt12 01/12). Default: full. */
  const release = p.get("release")
  const SERVICES = ALL_SERVICES.filter(id => serviceInRelease(id, release))
  const step = SERVICES.find(id => id === p.get("step")) ?? null
  /* Warm the routes that follow the inline step while Home is idle: router.prefetch in production; in dev (prefetch off) a
     plain request makes the dev server compile them before the tap. */
  useEffect(() => {
    const routes = ["/vas/bill/input?type=water", "/vas/bill-detail", "/vas/result"]
    const timer = window.setTimeout(() => { routes.forEach(path => { nextRouter.prefetch(router.href(path)); if (process.env.NODE_ENV !== "production") void fetch(router.href(path)).catch(() => undefined) }) }, 400)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  /* Runs `change` inside a view transition and resolves once the screen named `target` is in the page. */
  const morph = (change: () => void, target: string, direction: "forward" | "back") => {
    const doc = document as Document & { startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> } }
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { change(); return }
    const root = document.documentElement
    root.dataset.transferFly = "1"; root.dataset.vasStep = direction
    const transition = doc.startViewTransition(() => new Promise<void>(resolve => {
      change()
      let done = false
      const finish = () => { if (done) return; done = true; observer.disconnect(); clearTimeout(giveUp); resolve() }
      const check = () => { if (document.querySelector(`[data-vas-screen="${target}"]`)) finish() }
      const observer = new MutationObserver(check)
      observer.observe(document.body, { childList: true, subtree: true })
      const giveUp = setTimeout(finish, 1500)
      check()
    }))
    void transition.finished.catch(() => {}).finally(() => { delete root.dataset.transferFly; delete root.dataset.vasStep; document.querySelectorAll<HTMLElement>("[data-service-mark]").forEach(mark => { mark.style.viewTransitionName = "" }) })
  }
  const jump = (id: ServiceId, mark: HTMLElement | null) => {
    if (step || document.documentElement.dataset.transferFly) return
    const enter = () => router.set(getService(id).group === "bill" ? { step: id, type: id } : { step: id }, { history: "push" })
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { enter(); return }
    /* user 2026-11-17 (qua vcl-f9) "bay mượt, không nhảy tưng tưng": no hop first — the tapped mark flies straight into the
       title pill in one view transition (payment-transitions.css qt-destination, 460ms cubic-bezier(.22,.8,.25,1)), as Chuyển tiền. */
    if (mark) mark.style.viewTransitionName = "qt-destination"
    /* Huy 08/12 "Nhà cung cấp sẽ áp dụng cho tất cả mọi loại hoá đơn": every bill (Điện too) opens the provider step first. */
    morph(enter, getService(id).group === "bill" ? "bill-provider" : id, "forward")
  }
  /* Header back on the step: same transition back to Home (the device back button pops the same history entry). */
  const leave = () => morph(() => window.history.back(), "vas-home", "back")
  if (step) return getService(step).group === "bill" ? <ProviderScreen onBack={leave} /> : <MobileService service={step as "topup" | "data" | "card"} onBack={leave} />
  /* A saved bill is a plain card (the hub's card: 20 radius, 1px Border/Secondary). Tapping it opens the bill page,
     where the bill prints out as a white card. */
  const billCard = (bill: SavedBill) => {
    const due = bill.check === "due", pending = bill.check === "pending"
    /* Unchecked: the bill page checks it first, then prints the result. */
    /* Plain route push (a view transition here would freeze Home until the route loads); the bill page's footer docks in itself. */
    const open = () => router.push("/vas/bill-detail", { id: bill.id, print: 1, check: bill.check === "unchecked" ? 1 : null })
    const unchecked = bill.check === "unchecked"
    /* Processing payment (PRD State 4): the card shows "Đang xử lý" and does nothing on tap. */
    /* Unchecked: the card's one action is its "Kiểm tra" button (the bill page checks, then prints). Otherwise the whole card opens the bill. */
    const tap = unchecked || pending ? {} : { role: "button", tabIndex: 0, onClick: open, onKeyDown: (event: KeyboardEvent) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open() } } }
    return (
      <div key={bill.id} className="vas-bill-item" data-static={unchecked || pending || undefined} aria-label={`${billTitle(bill)}, ${bill.code}`} {...tap}>
        <ProviderLogo providerId={bill.providerId} />
        {/* Primary = what the user called it (nickname, else provider); secondary = provider · code. No customer name
            (comments VS-home-saved-pending "friendly hơn", "bỏ cái này"; Material lists: primary text + supporting subtitle). */}
        {/* No nickname: the code line carries its label, "Mã khách hàng: …" (or the provider's own label) — comment v.thanhmt12
            VS-home-saved-unchecked "Label là Mã khách hàng". */}
        <div className="vas-bill-item-name"><b>{bill.nickname ?? billTitle(bill)}</b><small>{billSubtitle(bill)}</small></div>
        {/* No pen on the Home list (user Huy 01/12): the nickname is added / edited on Chi tiết hóa đơn and Quản lý hóa đơn. */}
        {unchecked
          /* locked: after "Bạn đã kiểm tra quá nhiều lần", Kiểm tra stays off for z minutes (PRD; z mặc định, chờ PO). */
          ? <Button size="32" variant="secondary" motion="none" className="shrink-0" disabled={bill.locked} onClick={open}>Kiểm tra</Button>
          : <div className="vas-bill-item-status">{due ? <><strong>{money(billDue(bill))}</strong><em>Cần thanh toán</em></> : pending ? "Đang xử lý" : "Không nợ cước"}</div>}
      </div>
    )
  }
  /* PRD VAS UI v2: the service list failed to load → message + Thử lại (reloads it). */
  const loadError = p.state === "load-error"
  const serviceCard = loadError ? <EmptyState emptyKind="load-error" title="Không tải được danh sách dịch vụ" description="Vui lòng thử lại." actionLabel="Thử lại" actionProps={{ onClick: () => router.set({ state: null }) }} /> : (
    <section className={`${hub.destinationCard} vas-service-destinations`} aria-label="Dịch vụ">
      {SERVICES.map(id => (
        <InlineTextButton type="button" key={id} className={hub.destination} onClick={event => jump(id, event.currentTarget.querySelector<HTMLElement>("[data-service-mark]"))}>
          <span className={`${hub.flyMark} grid size-[44px] place-items-center`} aria-hidden="true"><ImageFrame src={serviceArt(id)} alt="" data-service-mark className="size-[44px] bg-transparent" /></span>
          <span>{getService(id).label}</span>
        </InlineTextButton>
      ))}
    </section>
  )

  /* ?sheet=add-bill: "Thêm hóa đơn mới" asks which bill first (bill services only), then opens that service's first step.
     ?sheet=service-info: "Thông tin dịch vụ" (PO comment fd9897e2), opened from the notice at the bottom of Home.
     Huy 03/12 đưa lại (01/12 đã bỏ): thông báo đơn giản, viền + nền trắng (InformMessage hierarchy="outline"). Host theo brand. */
  const [brand] = useBrand()
  const host = brand === "gsm" ? "Green SM" : "VinClub"
  const closeSheet = () => router.set({ sheet: null })
  const bodyM = "[font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)]"
  const overlay = p.sheet === "add-bill"
    ? <ServiceSwitchSheet groups={["bill"]} release={release} onClose={closeSheet} onSelect={id => router.push(getService(id).href)} />
    : p.sheet === "service-info"
      ? <VasSheet title="Thông tin dịch vụ" onClose={closeSheet}>
          <div className={`${bodyM} flex flex-col gap-[var(--vp-space-stack-sm)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)] text-foreground-secondary`}>
            <p>Bạn đang được chuyển sang nền tảng dịch vụ được cung cấp & quản lý bởi V-Smart cùng các đối tác: WealthNet, VietCredit.</p>
            <p>{host} không thực hiện môi giới thương mại mà chỉ đóng vai trò cung cấp giải pháp nền tảng trung gian.</p>
            {/* PO 08/12 VS-home-saved 0ef2bba8: email và hotline bấm được — mở soạn email / gọi ngay trên máy. */}
            <p>Mọi vấn đề liên quan phát sinh với dịch vụ này, vui lòng liên hệ với V-Smart Pay qua email <InlineTextButton tone="default" onClick={() => { window.location.href = "mailto:support@vsmartpay.vn" }}>support@vsmartpay.vn</InlineTextButton> hoặc Hotline <InlineTextButton tone="default" onClick={() => { window.location.href = "tel:0000000000" }}>0000 000 000</InlineTextButton>.</p>
          </div>
        </VasSheet>
      : null
  const openInfo = () => router.set({ sheet: "service-info" })

  /* user 01/12 "lúc swipe lên thì phải đổi cái header, ko còn là Thanh toán dịch vụ": khi khu Đã lưu · Lịch sử chạm header → tiêu đề "Hóa đơn & tiện ích" */
  const scroller = useRef<HTMLDivElement>(null), billsSection = useRef<HTMLElement>(null)
  const [inBills, setInBills] = useState(false)
  useEffect(() => {
    const el = scroller.current; if (!el) return
    const check = () => { const sec = billsSection.current; if (!sec) return; setInBills(sec.getBoundingClientRect().top - el.getBoundingClientRect().top <= 40) }
    check(); el.addEventListener("scroll", check, { passive: true }); return () => el.removeEventListener("scroll", check)
  }, [])
  return (
    <VasScreen id="vas-home" scrollRef={scroller} overlay={overlay} largeTitle={inBills ? <span className="flex min-h-[40px] items-center">Hóa đơn & tiện ích</span> : <span className="flex min-h-[40px] items-center gap-[var(--vp-space-inline-sm)]">Thanh toán <span className="vas-home-preposition text-foreground-tertiary">dịch vụ</span></span>} onBack={router.exit}>
      <div className="vas-home-body flex flex-col gap-[var(--vp-space-section-gap)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-section-group-gap)]">
        {serviceCard}
        {/* PO 23/11: "Hóa đơn" không hợp với Nạp tiền / Mua data / Mua mã thẻ → "Hóa đơn & tiện ích". */}
        <section ref={billsSection} className="-mx-[var(--vp-space-screen-inset)] flex flex-col gap-[var(--vp-space-stack-sm)]" aria-label="Hóa đơn & tiện ích">
            <Tab inset="screen" variant="primary" size="40" tabs={[{ label: "Đã lưu", value: "saved" }, { label: "Lịch sử", value: "history" }]} activeTab={tab} onTabChange={setTab} className="vas-home-tabs" />
            <div role="tabpanel" className="px-[var(--vp-space-screen-inset)]">
              {tab === "saved"
                /* PO 23/11: CTA vào trang quản lý hóa đơn (Đã lưu · tab Hóa đơn). Owner 25/11: bỏ dòng "Thanh toán hóa đơn mới". */
                ? bills.length ? <>
                    <div className="vas-bill-items">{bills.map(billCard)}</div>
                    <Button size="48" variant="secondary" motion="none" className="mt-[var(--vp-space-stack-sm)] w-full" onClick={() => router.push("/vas/saved", { state: "bill-tab" })}>Quản lý hóa đơn</Button>
                  </> : <EmptyState emptyKind="bills-empty" title="Chưa có hóa đơn đã lưu" description="Chọn dịch vụ ở trên, nhập mã khách hàng rồi lưu để thanh toán nhanh lần sau." /> /* empty state không CTA (Huy 03/12, comment cadee542: "Ko cần CTA"; 24b5f04e: không cần bước chọn loại dịch vụ) */
                : history.length
                  /* Same row as Lịch sử ví (core-wallet F22): same art, time • date, status badge. */
                  ? <div className="flex flex-col">{withArt(history).map(row => <HistoryTransactionRow key={row.id} t={row} onPress={() => { const own = txs.find(item => `l-${item.id}` === row.id); router.push("/vas/tx-detail", own ? { kind: own.kind, status: own.status, tx: own.id } : { kind: "bill", status: "success" }) }} />)}
                      {/* PO 23/11: secondary button mở màn Lịch sử giao dịch đầy đủ của ví (core-wallet F22, cùng link tab Lịch sử ở Home). */}
                      <Button size="48" variant="secondary" motion="none" className="mt-[var(--vp-space-stack-lg)] w-full" onClick={() => router.push("/core-wallet/flows", { flow: "F22", state: "F22-S03" })}>Xem tất cả giao dịch</Button>
                    </div>
                  : <EmptyState emptyKind="history-empty" title="Chưa có giao dịch" description="Các khoản thanh toán hóa đơn, nạp tiền điện thoại sẽ hiện ở đây." />}
            </div>
          </section>
        {/* PO fd9897e2 (Huy 03/12): dịch vụ do VinPay cung cấp — cuối Home, chạm mở sheet "Thông tin dịch vụ". */}
        <InformMessage hierarchy="outline" body="Dịch vụ do VinPay cung cấp." actionLabel="Xem chi tiết" onAction={openInfo} />
      </div>
    </VasScreen>
  )
}
