"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

import Image from "next/image"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { ArrowRight01Icon, HelpCircleIcon, HistoryIcon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { Button } from "@vsp/design-system/components/base/button/button"
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { cn } from "@core/lib/utils"
import { WalletLogo } from "../core-wallet/_wallet-logo"
import { PROVIDER, STEPS } from "./tnds/model"
import { STEPS as VEHICLE_STEPS } from "./vehicle/model"
import { HeaderBack, Icon, InsuranceHeroBanner, InsuranceNav, PartnerMark, ProductArt, PhoneShell, ProviderSheet, ScreenSection, ScreenToast, StatusBadge, type HubTab } from "./_ui"
import { DEMO_CONTRACTS, buyHref, deleteContract, loadContracts, loadTndsDraft, loadVehicleDraft, type Contract } from "./_store"
import { useInsuranceHost } from "./_host"
import { FAQ } from "./_faq"

/* Trang chủ Bảo hiểm (BH01) — PRD US02 + Figma handoff 61BEI0v00V6pcV0XxcLyvy 1:14982. TNDS xe máy + ô tô (D037)
   + Vật chất xe ô tô (Teams 30/11, Ngọc Ái: triển khai luồng Vật chất xe hiện hữu trên SDK VinPay trong VinClub).
   PRD US02 FAC01: Banner "Sau MVP" → 1 banner (InsuranceHeroBanner), không carousel. FAC02: nháp cả hai kênh, tối đa 03. FAC04: khu vực lỗi báo tại chỗ + Thử lại.
   DLS: Header · Tab Primary (inset 22) · Section v2 · Button 32 (secondary — màn duyệt không có primary, P-HIER-01)
   · Badge · FeedbackState · InformMessage · Skeleton · Dialog · ToastBar · GlassBar.
   ?state= : many-pending · no-pending · provider · no-products · section-error · push · push-result · push-renew · contracts-swipe
   · delete-confirm · deleted-toast · deleted-from-push · contracts-no-pending · contracts-empty · contracts-refresh (HUB_STATES). */

type Category = "all" | "moto" | "car"
const CATEGORY_TABS = [{ label: "Tất cả", value: "all" }, { label: "Xe máy", value: "moto" }, { label: "Ô tô", value: "car" }]
const MAX_PENDING = 3 // PRD US02 FAC02

const PRODUCTS = [ /* User 30/11: màu theo hình minh hoạ — xe máy khiên xanh lá (decor green), ô tô khiên xanh dương (decor blue + xanh đậm DLS foreground-info). */
  { id: "tnds-moto", category: "moto", title: "Bảo hiểm TNDS xe máy", price: "66.000đ/năm", accent: "text-[var(--vp-color-foreground-success)]", bg: "bg-[var(--vp-color-decor-background-green-subtle)]", art: "/insurance/products/moto-green-v13.png", href: "/insurance/register?product=xe_may" },
  { id: "tnds-car", category: "car", title: "Bảo hiểm TNDS ô tô", price: "480.700đ/năm", accent: "text-[var(--vp-color-foreground-info)]", bg: "bg-[var(--vp-color-decor-background-blue-subtle)]", art: "/insurance/products/car-tnds.png", href: "/insurance/register?product=o_to" },
  /* Vật chất xe ô tô — thẻ của hub bản 18/11 (prototype 68b39aa3): phí theo giá trị xe nên không có "Chỉ từ", dòng phụ = "Bảo vệ xe trước 6 nhóm rủi ro";
     nền decor xanh lá như bản cũ. Ảnh = xe VinFast gen riêng (user 01/12 "Xe gen hình xe Vin bỏ vào", docs/imagegen/insurance-vcx-v1.md). Vào luồng mới (?new=1), hồ sơ dở mở từ "Hợp đồng chưa hoàn tất". */
  { id: "material-car", category: "car", title: "Bảo hiểm Vật chất xe ô tô", subtitle: "Bảo vệ xe trước 6 nhóm rủi ro", bg: "bg-[var(--vp-color-decor-background-green-subtle)]", art: "/insurance/products/vinfast-material.webp", href: "/insurance/vehicle?new=1" },
] as const

/* PRD: giai đoạn hiện tại 01 đối tác bảo hiểm. */
const PARTNERS = [PROVIDER.name]

/* Trạng thái mở thẳng bằng ?state= (Design Engine Draft). Chế độ state chỉ dùng hợp đồng mẫu, không đọc/ghi localStorage. */
const HUB_STATES = {
  "many-pending": "products", // 1:36374 — "Xem tất cả (3)", card cuộn ngang
  "no-pending": "products", // 1:35643
  "provider": "products", // 1:14994 — sheet thông tin đối tác
  "no-products": "products", // 1:35977
  "section-error": "products", // PRD US02 FAC04
  "push": "products", // 1:15060 — nhắc nháp
  "push-result": "products", // PRD US09 — phát hành HĐ
  "push-renew": "products", // PRD US09 — nhắc tái tục
  "contracts-swipe": "contracts", // 1:36791 / 1:15051
  "contracts-no-pending": "contracts", // 1:36785
  "contracts-empty": "contracts", // 1:36788
  "contracts-refresh": "contracts", // PRD 8.3: kéo xuống để tải lại
  "delete-confirm": "contracts", // 1:15056
  "deleted-toast": "contracts", // 1:15050
  "deleted-from-push": "contracts", // 1:15063
} as const satisfies Record<string, HubTab>
type HubState = keyof typeof HUB_STATES
const PENDING_DEMO = DEMO_CONTRACTS.find(c => c.status === "pending")!
const MSG_DELETED = "Đã xóa hợp đồng"
const MSG_MISSING = "Hợp đồng không tồn tại hoặc bị xóa"
/* State many-pending (1:36374): thêm 2 nháp mẫu (cả hai kênh) bên cạnh hợp đồng Chờ thanh toán — tối đa 3. */
const EXTRA_PENDING_DEMO: Pending[] = [
  { id: "draft-tnds-car", title: "Bảo hiểm TNDS ô tô", meta: "Ngày cập nhật: 28/03/2026 • Nguyễn Văn Huy", href: "/insurance/register?product=o_to&state=info" },
  { id: "draft-tnds-moto", title: "Bảo hiểm TNDS xe máy", meta: "Ngày cập nhật: 27/03/2026 • Kiều Mạnh Huy", href: "/insurance/register?product=xe_may&state=confirm" },
]
type PushKind = "draft" | "result" | "renew"
const PUSH_OF: Partial<Record<HubState, PushKind>> = { push: "draft", "push-result": "result", "push-renew": "renew" }

type Pending = { id: string; title: string; meta: string; href: string }

function InsuranceHub() {
  const params = useSearchParams()
  const host = useInsuranceHost()
  const rawState = params.get("state") ?? ""
  const state = rawState in HUB_STATES ? rawState as HubState : null
  const [tab, setTab] = useState<HubTab>(state ? HUB_STATES[state] : (params.get("tab") as HubTab) || "products")
  const [category, setCategory] = useState<Category>("all")
  const [contracts, setContracts] = useState<Contract[]>([])
  const [pending, setPending] = useState<Pending[]>([])
  const [provider, setProvider] = useState<string | null>(state === "provider" ? PROVIDER.name : null)
  const [swiped, setSwiped] = useState<string | null>(state === "contracts-swipe" || state === "delete-confirm" ? PENDING_DEMO.id : null)
  const [confirm, setConfirm] = useState<Contract | null>(state === "delete-confirm" ? PENDING_DEMO : null)
  const [toast, setToast] = useState<string | null>(state === "deleted-toast" ? MSG_DELETED : state === "deleted-from-push" ? MSG_MISSING : null)
  const [push, setPush] = useState<PushKind | null>(state ? PUSH_OF[state] ?? null : null)
  const [productsError, setProductsError] = useState(state === "section-error")
  const [refreshing, setRefreshing] = useState(state === "contracts-refresh")

  const load = () => {
    const removed = state === "deleted-toast" || state === "deleted-from-push"
    const noPending = removed || state === "no-pending" || state === "contracts-no-pending"
    const all = state === "contracts-empty" ? [] : state ? DEMO_CONTRACTS.filter(c => !(noPending && c.id === PENDING_DEMO.id)) : loadContracts()
    setContracts(all)
    const list: Pending[] = []
    const draft = state ? null : loadTndsDraft()
    if (draft) list.push({ id: "draft-tnds", title: draft.product === "o_to" ? "Bảo hiểm TNDS ô tô" : "Bảo hiểm TNDS xe máy", meta: `Bước ${draft.step + 1} · ${(STEPS[draft.step] ?? "").replace("\n", " ")} • ${draft.updatedAt}`, href: `/insurance/register?product=${draft.product}&resume=1` })
    /* Hồ sơ Vật chất dở (localStorage của luồng /insurance/vehicle tự khôi phục đúng bước) — cùng khối nháp, tối đa 3 (PRD US02 FAC02). */
    const vehicleDraft = state ? null : loadVehicleDraft()
    if (vehicleDraft) list.push({ id: "draft-vehicle", title: "Bảo hiểm Vật chất xe ô tô", meta: `Bước ${vehicleDraft.step + 1} · ${(VEHICLE_STEPS[vehicleDraft.step as 0] ?? "").replace("\n", " ")} • ${vehicleDraft.updatedAt}`, href: "/insurance/vehicle" })
    all.filter(c => c.status === "pending").forEach(c => list.push({ id: c.id, title: c.product, meta: `Ngày cập nhật: ${c.updatedAt} • ${c.holder}`, href: buyHref(c) }))
    if (state === "many-pending") list.push(...EXTRA_PENDING_DEMO)
    setPending(list.slice(0, MAX_PENDING))
    return all
  }

  useEffect(() => {
    const all = load()
    /* Live: push mở /insurance?tab=contracts&open=<id> — hợp đồng đã xóa thì báo toast (Figma 1:15060 → 1:15063, PRD US09 FAC04). */
    const open = state ? null : params.get("open")
    if (open) {
      const c = all.find(x => x.id === open)
      if (c) host.go(c.status === "pending" ? buyHref(c) : `/insurance/contract/${c.id}`)
      else setToast(MSG_MISSING)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state])

  useEffect(() => { if (isFlowPreview()) return; const q = new URLSearchParams(window.location.search); q.set("tab", tab); q.delete("open"); q.delete("product"); window.history.replaceState(null, "", `?${q}`) }, [tab])
  useEffect(() => { if (!toast || state) return; const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t) }, [toast, state])
  /* Kéo xuống để tải lại (PRD 8.3: HĐ mua ở app VinPay chưa đồng bộ) — tải lại theo backend tại thời điểm kéo. */
  useEffect(() => { if (!refreshing || state) return; const t = setTimeout(() => { load(); setRefreshing(false) }, 900); return () => clearTimeout(t) }, [refreshing]) // eslint-disable-line react-hooks/exhaustive-deps

  const products = state === "no-products" ? [] : PRODUCTS.filter(p => category === "all" || p.category === category)
  const contractList = useMemo(() => contracts, [contracts])

  const openContract = (c: Contract) => host.go(c.status === "pending" ? buyHref(c) : `/insurance/contract/${c.id}`)
  const remove = (c: Contract) => {
    if (!state) deleteContract(c.id)
    setContracts(list => list.filter(x => x.id !== c.id))
    setPending(list => list.filter(x => x.id !== c.id))
    setConfirm(null); setSwiped(null); setToast(MSG_DELETED)
  }
  const switchTab = (t: HubTab) => { setTab(t); setSwiped(null); setToast(null) }
  const openPush = (kind: PushKind) => {
    setPush(null)
    if (kind === "result") host.go("/insurance/contract/1234567894")
    else if (kind === "renew") host.go("/insurance/contract/1234567893")
    else if (state) host.go("/insurance?tab=contracts&state=deleted-from-push")
    else host.go(`/insurance?tab=contracts&open=${PENDING_DEMO.id}`)
  }

  return <PhoneShell>
    {/* user 30/11: tiêu đề theo tab (Sản phẩm = "Bảo hiểm" như Figma 1:14983 · Hợp đồng · Hỏi đáp), nút trái = back */}<Header hostTypography variant="default" title={tab === "contracts" ? "Hợp đồng" : tab === "faq" ? "Hỏi đáp" : "Bảo hiểm"} showStatusBar={host.statusBar} leading={<HeaderBack onClick={() => host.home("/")} />} />

    <main className="flex-1 overflow-y-auto overflow-x-hidden">
      {tab === "products" && <>
        {/* Banner (Figma 1:14983 có carousel; PRD US02 FAC01 ghi "Sau MVP" → 1 banner, không phân trang). Câu chữ đề xuất, chờ BA chốt (review 01/12 v.aintn2).
           user 01/12 15:27: giữ khung cũ (346×151 bo góc, trong lề), nền theo VinClub Brand Guideline; chữ trắng, hình riêng; hiện ở mọi trạng thái tab Sản phẩm. */}
        <InsuranceHeroBanner title="Bảo hiểm TNDS bắt buộc" body="Mua online, nhận giấy chứng nhận ngay" art="/insurance/banner/tnds-hero.webp" />
        {/* Hợp đồng chưa hoàn tất — card trắng + border (một đối tượng độc lập, SURFACES). Tối đa 3 nháp cả hai kênh. */}
        {pending.length > 0 && <ScreenSection title="Hợp đồng chưa hoàn tất" action={pending.length > 1 ? { label: `Xem tất cả (${pending.length})`, onClick: () => switchTab("contracts") } : undefined}>
          <div className="vp-scroll-fade -mx-[var(--vp-space-screen-inset)] px-[calc(var(--vp-space-screen-inset)_-_var(--vp-space-card-padding-compact))] scroll-px-[calc(var(--vp-space-screen-inset)_-_var(--vp-space-card-padding-compact))] flex gap-[var(--vp-space-inline-lg)] overflow-x-auto snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {pending.map(p => <article key={p.id} className={cn("snap-start shrink-0 max-w-full rounded-[var(--vp-radius-card-compact)] border border-border bg-background p-[var(--vp-space-card-padding-compact)] flex gap-[var(--vp-space-inline-lg)]", pending.length > 1 ? "w-[300px]" : "w-full")}>
              <div className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-md)]">
                <div className="flex flex-col gap-[var(--vp-space-stack-xs)]">
                  <p className="vp-type-title-s truncate">{p.title}</p>
                  <p className="vp-type-body-xs text-foreground-secondary">{p.meta}</p>
                </div>
                <Button variant="secondary" size="32" className="self-start" onClick={() => host.go(p.href)}>Tiếp tục mua</Button>
              </div>
              <Image src="/insurance/misc/pending-contract.png" alt="" width={64} height={64} className="size-[64px] shrink-0" />
            </article>)}
          </div>
        </ScreenSection>}

        {/* Sản phẩm — Figma 1:35977: chưa mở bán sản phẩm nào → FeedbackState; PRD FAC04: lỗi tải → báo tại khu vực + Thử lại */}
        <section className="pt-[var(--vp-space-section-gap)]">
          {productsError
            ? <div className="px-[var(--vp-space-screen-inset)]"><InformMessage hierarchy="error" icon={<Icon icon={InformationCircleIcon} size={20} />} body="Chưa tải được sản phẩm bảo hiểm" actionLabel="Thử lại" onAction={() => setProductsError(false)} /></div>
            : products.length === 0 && category === "all"
              ? <EmptyState emptyKind="products-empty" className="pt-[var(--vp-space-section-break)]" title="Chưa có sản phẩm mở bán" description="Các sản phẩm bảo hiểm mới sẽ sớm được cập nhật" />
              : <>
                <Tab inset="screen" tabs={CATEGORY_TABS} activeTab={category} onTabChange={v => setCategory(v as Category)} />
                {/* Review 30/11 "alignment text tab với text này": card lấn ra lề, chữ trong card nằm đúng trục 22 như tab và tiêu đề section. */}
                <div className="pt-[var(--vp-space-section-gap)] px-[calc(var(--vp-space-screen-inset)_-_var(--vp-space-card-padding-compact))] flex flex-col gap-[var(--vp-space-stack-lg)]">
                  {/* user 30/11 "vùng touch click vào cả card": bấm cả card = Mua ngay (nút vẫn giữ, bấm nút không chạy 2 lần vì cùng đích) */}{products.map(p => <article key={p.id} role="link" tabIndex={0} aria-label={"price" in p ? `${p.title}, chỉ từ ${p.price}` : `${p.title}, ${p.subtitle}`} onClick={() => host.go(p.href)} onKeyDown={e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); host.go(p.href) } }} className={cn("relative h-[132px] cursor-pointer active:opacity-80 rounded-[var(--vp-radius-card-tile)] overflow-hidden p-[var(--vp-space-card-padding-compact)] flex flex-col justify-center gap-[var(--vp-space-stack-md)] isolate", p.bg)}>
                    <div className="relative z-10 flex flex-col gap-[var(--vp-space-stack-xs)] max-w-[190px]">
                      <p className="vp-type-body-s">{p.title}</p>
                      <p className="vp-type-title-xs">{"price" in p ? <>Chỉ từ <span className={p.accent}>{p.price}</span></> : p.subtitle}</p>
                    </div>
                    <Button variant="secondary" size="32" className="relative z-10 self-start" onClick={e => { e.stopPropagation(); host.go(p.href) }}>Mua ngay</Button>
                    <Image src={p.art} alt="" width={148} height={116} className="absolute right-[12px] top-[8px] h-[116px] w-[148px] object-contain pointer-events-none" />
                  </article>)}
                </div>
              </>}
        </section>

        {/* Đối tác (nhà cung cấp) → sheet BH02 */}
        <ScreenSection title="Đối tác bảo hiểm">
          <div className="flex gap-[var(--vp-space-item-gap)]">{PARTNERS.map(name => <InlineTextButton key={name} type="button" aria-label={`Thông tin ${name}`} onClick={() => setProvider(name)} className="w-[64px] flex flex-col items-center gap-[var(--vp-space-stack-sm)] rounded-[var(--vp-radius-surface-compact)]">
            <PartnerMark name={name} size={64} />
            <span className="vp-type-caption-m text-foreground-secondary truncate max-w-full">{name}</span>
          </InlineTextButton>)}</div>
        </ScreenSection>
      </>}

      {tab === "contracts" && <PullToRefresh disabled={!!state} refreshing={refreshing} onRefresh={() => setRefreshing(true)}>
        <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)]">
          {refreshing
            ? [0, 1].map(i => <div key={i} role="status" aria-label="Đang tải hợp đồng" className="rounded-[var(--vp-radius-skeleton-card)] bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-md)]"><Skeleton width={180} /><Skeleton width={120} /><Skeleton width={96} /></div>)
            : contractList.length === 0
              ? <EmptyState emptyKind="contracts-empty" title="Chưa có hợp đồng bảo hiểm" description="Mua bảo hiểm để được bảo vệ trước những rủi ro trong cuộc sống" actionLabel="Khám phá ngay" actionProps={{ onClick: () => switchTab("products") }} />
              : contractList.map(c => {
                const card = <ContractCard contract={c} onOpen={() => openContract(c)} onAction={() => host.go(buyHref(c))} />
                return c.status === "pending"
                  ? <SwipeToDelete key={c.id} open={swiped === c.id} onOpenChange={o => setSwiped(o ? c.id : null)} onDelete={() => setConfirm(c)}>{card}</SwipeToDelete>
                  : <div key={c.id}>{card}</div>
              })}
        </div>
      </PullToRefresh>}

      {tab === "faq" && <>
        {/* FAQ header (Figma 3:22720): nền Decor/Green-subtle, Title/M, help-circle 60 mờ 40% */}
        <div className="bg-decor-green-subtle px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)] flex items-center gap-[var(--vp-space-inline-lg)]">
          <p className="flex-1 vp-type-title-m">Câu hỏi thường gặp</p>
          <span aria-hidden className="size-[60px] rounded-[var(--vp-radius-round)] bg-decor-teal opacity-40 flex items-center justify-center text-background"><Icon icon={HelpCircleIcon} size={36} /></span>
        </div>
        <div className="px-[var(--vp-space-screen-inset)]">
          {FAQ.map(item =>
            <InlineTextButton key={item.id} type="button" onClick={() => host.go(`/insurance/faq/${item.id}`)} className="w-full flex items-center gap-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-md)] text-left border-b border-border">
              <span className="flex-1 vp-type-title-xs-subtle">{item.q}</span>
              <Icon icon={ArrowRight01Icon} size={20} />
            </InlineTextButton>)}
        </div>
      </>}
      {/* Chừa chỗ cho thanh GlassBar nổi (cao 119) — khoảng trống cuối danh sách, không phải đệm nội dung. */}
      <div aria-hidden className="h-[120px]" />
    </main>

    <ScreenToast message={toast} onClose={() => setToast(null)} bottom={136} />
    <InsuranceNav active={tab} onChange={switchTab} />
    {push && <PushBanner kind={push} onOpen={() => openPush(push)} />}
    <ProviderSheet open={!!provider} onClose={() => setProvider(null)} name={provider ?? ""} about={PROVIDER.about} />
    <Dialog open={!!confirm} onClose={() => setConfirm(null)} title="Xóa hợp đồng chưa hoàn tất?" description="Chỉ còn vài bước nữa để hoàn tất hợp đồng bảo hiểm của bạn"
      secondaryLabel="Tiếp tục mua" primaryLabel="Xóa"
      footerProps={{ secondaryProps: { onClick: () => confirm && host.go(buyHref(confirm)) }, primaryProps: { intent: "danger", onClick: () => confirm && remove(confirm) } }} />
  </PhoneShell>
}

/* Kéo xuống ở đầu danh sách Hợp đồng để tải lại (PRD 8.3). Kéo quá 64px thì nhả = tải lại. */
function PullToRefresh({ refreshing, disabled, onRefresh, children }: { refreshing: boolean; disabled: boolean; onRefresh: () => void; children: ReactNode }) {
  const start = useRef<number | null>(null)
  const [pull, setPull] = useState(0)
  return <div
    onPointerDown={e => { const scroller = (e.currentTarget.parentElement as HTMLElement | null); if (!disabled && !refreshing && (scroller?.scrollTop ?? 0) <= 0) start.current = e.clientY }}
    onPointerMove={e => { if (start.current !== null) setPull(Math.max(0, Math.min(96, e.clientY - start.current))) }}
    onPointerUp={() => { if (pull > 64) onRefresh(); start.current = null; setPull(0) }}
    onPointerCancel={() => { start.current = null; setPull(0) }}
    className={cn("touch-pan-y", pull === 0 && "transition-transform duration-200")} style={{ transform: `translateY(${pull / 2}px)` }}>
    {children}
  </div>
}

/* Card hợp đồng (Figma 1:15009) — bấm cả card để mở: Chờ thanh toán → bước mua dở; Hết hạn / Đang hoạt động → chi tiết.
   Nút "Hoàn tất hợp đồng" / "Tái tục" đi thẳng vào các bước mua. Card xám nhóm thông tin, inner padding 12, tách nhóm bằng khoảng cách. */
function ContractCard({ contract: c, onOpen, onAction }: { contract: Contract; onOpen: () => void; onAction: () => void }) {
  const cta = c.status === "pending" ? "Hoàn tất hợp đồng" : c.status === "expired" ? "Tái tục" : null
  /* dls-allow: raw-button — card hợp đồng bấm được cả khối (Figma "Bấm vào Card hợp đồng"); DLS chưa có Card pressable và card chứa Button nên không lồng <button> */
  return <div role="button" tabIndex={0} aria-label={`${c.product} ${c.plate}`} onClick={onOpen} onKeyDown={e => { if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onOpen() } }}
    className="rounded-[var(--vp-radius-card-compact)] bg-sub-primary p-[var(--vp-space-card-padding-compact)] cursor-pointer select-none active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
    <div className="flex gap-[var(--vp-space-inline-lg)]">
      <div className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
        <p className="vp-type-title-s">{c.product}</p>
        <p className="vp-type-body-s text-foreground-secondary">{c.status === "pending" ? `Ngày cập nhật: ${c.updatedAt} • ${c.holder}` : c.plate}</p>
      </div>
      <ProductArt product={c.product} className="size-[56px] -my-[var(--vp-space-stack-xs)]" />
    </div>
    <p className="vp-type-body-s text-foreground-secondary pt-[var(--vp-space-stack-lg)]">Hiệu lực bản ghi đến: {c.validUntil}</p>
    <div className="flex items-center justify-between gap-[var(--vp-space-inline-lg)] pt-[var(--vp-space-stack-sm)] min-h-[40px]">
      <StatusBadge status={c.status} />
      {cta && <Button variant="secondary" size="32" onClick={e => { e.stopPropagation(); onAction() }}>{cta}</Button>}
    </div>
  </div>
}

/* Vuốt trái lộ nút "Xóa" (Figma 1:15047 → "Swipe trái" → 1:15051). Kéo quá nửa thì mở, nhả sớm thì đóng. */
const SWIPE_W = 88 // = bề rộng nút Xóa; nền đỏ rộng thêm 14 để nằm dưới góc bo của card
function SwipeToDelete({ open, onOpenChange, onDelete, children }: { open: boolean; onOpenChange: (open: boolean) => void; onDelete: () => void; children: ReactNode }) {
  const [drag, setDrag] = useState<number | null>(null)
  const start = useRef<{ x: number; y: number; base: number; moved: boolean } | null>(null)
  const offset = drag ?? (open ? -SWIPE_W : 0)
  return <div className="relative touch-pan-y" data-align-exempt={offset < 0 ? "Card đang vuốt trái lộ nút Xóa (Figma 1:15051)" : undefined}>
    {offset < 0 && <div className="absolute inset-y-0 right-0 w-[102px] rounded-[var(--vp-radius-card-compact)] bg-danger flex justify-end">
      <InlineTextButton type="button" onClick={onDelete} className="h-full w-[88px] flex items-center justify-center vp-type-title-s text-danger-foreground">Xóa</InlineTextButton>
    </div>}
    <div
      className={cn("relative", drag === null && "transition-transform duration-200 ease-out")}
      style={{ transform: `translateX(${offset}px)` }}
      onPointerDown={e => { start.current = { x: e.clientX, y: e.clientY, base: open ? -SWIPE_W : 0, moved: false } }}
      onPointerMove={e => {
        const s = start.current; if (!s) return
        const dx = e.clientX - s.x
        if (!s.moved && (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - s.y))) return
        s.moved = true
        setDrag(Math.max(-SWIPE_W - 24, Math.min(0, s.base + dx)))
      }}
      onPointerUp={() => { if (start.current?.moved && drag !== null) onOpenChange(drag < -SWIPE_W / 2); setDrag(null) }}
      onPointerCancel={() => { start.current = null; setDrag(null) }}
      onClickCapture={e => { if (start.current?.moved) { e.stopPropagation(); e.preventDefault() } else if (open) { e.stopPropagation(); onOpenChange(false) } start.current = null }}
    >{children}</div>
  </div>
}

/* Push Bảo hiểm (PRD US09: nhắc nháp · phát hành HĐ · nhắc tái tục) vẽ thành banner thông báo phủ lên hub.
   Nhắc nháp theo Figma 1:15060; hai loại còn lại không có Figma (nội dung chi tiết thuộc mục 5.4 PRD gốc). Icon app = logo VinPay. */
const PUSH_COPY: Record<PushKind, { title: string; body: string }> = {
  draft: { title: "Hoàn tất thông tin mua bảo hiểm", body: `Bạn đang dừng lại ở bước nhập thông tin mua ${PENDING_DEMO.product}. Quay lại để tiếp tục mua.` },
  result: { title: "Giấy chứng nhận bảo hiểm đã sẵn sàng", body: "Hợp đồng Bảo hiểm TNDS xe máy biển số 59X1-234.56 đã được phát hành. Chạm để xem giấy chứng nhận." },
  renew: { title: "Hợp đồng bảo hiểm đã hết hạn", body: "Bảo hiểm TNDS ô tô biển số 60G-6363 đã hết hạn. Tái tục để tiếp tục được bảo vệ." },
}
function PushBanner({ kind, onOpen }: { kind: PushKind; onOpen: () => void }) {
  const copy = PUSH_COPY[kind]
  return <div className="absolute inset-x-[var(--vp-space-inline-md)] top-[var(--vp-space-stack-sm)] z-40" data-align-exempt="Push notification hệ điều hành (Figma 1:15060), lề 8 của banner iOS">
    <InlineTextButton type="button" onClick={onOpen} className="w-full rounded-20 bg-background/90 backdrop-blur-md shadow-float p-[var(--vp-space-card-padding-compact)] flex gap-[var(--vp-space-inline-lg)] text-left">
      {/* Tự rà 30/11: logo 192×115 bị ép vuông 40 → méo; icon app = ô bo góc, logo giữ tỉ lệ */}<span aria-hidden className="size-[40px] shrink-0 rounded-[var(--vp-radius-surface-inset)] bg-[var(--vp-color-background-contextual-inverse)] flex items-center justify-center"><WalletLogo width={28} height={17} /></span>
      <span className="flex-1 min-w-0 flex flex-col">
        <span className="flex items-baseline justify-between gap-[var(--vp-space-inline-md)]">
          <span className="vp-type-title-xs truncate">{copy.title}</span>
          <span className="vp-type-caption-m text-foreground-secondary shrink-0">2 phút trước</span>
        </span>
        <span className="vp-type-body-s">{copy.body}</span>
      </span>
    </InlineTextButton>
  </div>
}

/* Đổi ?state= (vd. bấm push → deleted-from-push) thì dựng lại hub để state khởi tạo theo key mới. */
function HubByState() {
  const params = useSearchParams()
  return <InsuranceHub key={params.get("state") ?? ""} />
}

export default function Page() {
  return <Suspense><HubByState /></Suspense>
}
