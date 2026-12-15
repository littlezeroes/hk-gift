"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ImageOff, WifiOff, RotateCw } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { cn } from "@core/lib/utils"
import { X } from "../../_icons"

/* Trạng thái Home Driver Care (brief 19/10) — xem thử qua query:
 *   ?state=loading | slow | error | retry-fail | offline | offline-cached   (toàn trang)
 *   ?z=offers:error,eco:empty  hoặc  ?z=all:loading                           (từng zone)
 *     zone: rank · finance · offers · offline · eco · rewards
 *     state: loading · error · empty · one · none (chỉ rank = Chưa có thứ hạng)
 *   ?item=img | expired                                                        (item đầu mỗi carousel) */
export type ZoneKey = "rank" | "finance" | "offers" | "offline" | "eco" | "rewards"
/** maintenance: zone vẫn hiện nội dung (như default), component tự vẽ trạng thái bảo trì (vd. finance) */
export type ZoneState = "default" | "loading" | "error" | "empty" | "one" | "none" | "maintenance"
export type PageState = "default" | "loading" | "slow" | "error" | "retry-fail" | "offline" | "offline-cached"

export function useHomeStates() {
  const sp = useSearchParams()
  const query = sp.get("z") ?? ""
  const parsed = React.useMemo(() => Object.fromEntries(query.split(",").filter(Boolean).map(s => s.split(":"))) as Record<string, ZoneState>, [query])
  const [over, setOver] = React.useState<Partial<Record<ZoneKey, ZoneState>>>({})
  const [page, setPage] = React.useState<PageState>(() => (sp.get("state") as PageState) ?? "default")
  const [failedOnce, setFailedOnce] = React.useState(false)
  const timers = React.useRef<number[]>([])
  React.useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const later = (fn: () => void, ms = 900) => { timers.current.push(window.setTimeout(fn, ms)) }

  const zone = (k: ZoneKey): ZoneState => over[k] ?? parsed[k] ?? parsed.all ?? "default"
  /** Thử lại 1 zone: loading ngắn rồi hiện nội dung */
  const retryZone = (k: ZoneKey) => { setOver(o => ({ ...o, [k]: "loading" })); later(() => setOver(o => ({ ...o, [k]: "default" }))) }
  /** Thử lại toàn trang: retry-fail lỗi thêm 1 lần trước khi thành công */
  const retryPage = () => {
    const failAgain = page === "retry-fail" && !failedOnce
    setPage("loading")
    later(() => { if (failAgain) { setFailedOnce(true); setPage("retry-fail") } else setPage("default") }, 1200)
  }
  return { page, zone, retryZone, retryPage, failedOnce, item: sp.get("item") }
}

/* ── Zone-level ── */

export function ZoneError({ onRetry, className }: { onRetry: () => void; className?: string }) {
  return <div role="alert" className={cn("mx-[var(--vp-space-item-gap)] rounded-14 bg-secondary p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]", className)}>
    {/* Lỗi 1 zone có nút Thử lại ngay → không nói "thử lại sau"; chung chung, không nhắc lỗi hệ thống */}
    <span className="min-w-0 flex-1 flex flex-col">
      <span className="typo-title-xs">Chưa tải được nội dung</span>
      <span className="typo-body-s text-foreground-secondary">Bấm Thử lại để tải lại.</span>
    </span>
    <Button variant="secondary" size="32" onClick={onRetry}><RotateCw size={16} />Thử lại</Button>
  </div>
}

/** Zone trống: minh hoạ hộp quà rỗng + tiêu đề + mô tả, không nền (20/10) */
export function ZoneEmpty({ title, description }: { title: string; description: string }) {
  return <div className="mx-[var(--vp-space-item-gap)] py-[var(--vp-space-stack-sm)] flex flex-col items-center gap-[var(--vp-space-stack-xs)] text-center">
    <img src="/driver-care/visuals/empty/zone-empty.webp" alt="" width={96} height={96} loading="lazy" decoding="async" className="size-[96px] object-contain grayscale opacity-60" />
    <p className="mt-[var(--vp-space-stack-sm)] typo-title-s">{title}</p>
    <p className="typo-body-s text-foreground-secondary">{description}</p>
  </div>
}

/** Đổi nội dung zone theo trạng thái; tiêu đề zone luôn giữ để người dùng biết vùng nào lỗi/trống */
export function ZoneBody({ state, onRetry, skeleton, empty, children }: {
  state: ZoneState; onRetry: () => void; skeleton: React.ReactNode; empty?: React.ReactNode; children: React.ReactNode
}) {
  if (state === "loading") return <div aria-busy="true" aria-label="Đang tải">{skeleton}</div>
  if (state === "error") return <ZoneError onRetry={onRetry} />
  if (state === "empty" && empty) return empty
  return children
}

/** Lấy danh sách theo trạng thái zone: empty → [], one → 1 item */
export const byZone = <T,>(state: ZoneState, list: readonly T[]): T[] => state === "empty" ? [] : state === "one" ? list.slice(0, 1) : [...list]

/* Skeleton theo đúng hình khối Trang chủ (20/10): card trắng trên nền sub-primary, cùng bo góc/tỉ lệ với nội dung thật */
/** Vé đặc quyền offline: cuống icon · đường xé · 3 dòng · nút */
export const SkRow = ({ n = 3 }: { n?: number }) => <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]">
  {Array.from({ length: n }, (_, i) => <div key={i} className="h-[84px] rounded-14 bg-background flex items-center">
    <span className="w-[72px] flex justify-center"><Skeleton variant="circle" className="size-[44px]" /></span>
    <span className="h-[56px] w-px border-l border-dashed border-border" />
    <span className="flex-1 px-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-detail-stack)]"><Skeleton width="55%" /><Skeleton height={20} width="35%" /><Skeleton variant="shape" width="40%" /></span>
    <Skeleton variant="shape" className="mr-[var(--vp-space-inline-lg)] h-[32px] w-[52px] rounded-full" />
  </div>)}
</div>
/** Dải thẻ ảnh: w=160 → ảnh 4:3 (voucher) · w=240 → ảnh 16:9 */
export const SkCarousel = ({ w = 240 }: { w?: number; h?: number }) => <div className="px-[var(--vp-space-card-padding)] flex gap-[var(--vp-space-inline-md)] overflow-hidden">
  {[0, 1, 2].map(i => <div key={i} className="shrink-0 rounded-14 bg-background overflow-hidden" style={{ width: w }}>
    <span className={cn("block", w <= 180 && "p-[var(--vp-space-inline-md)] pb-0")}><Skeleton variant="rect" className={cn("w-full rounded-8", w <= 180 ? "aspect-[4/3]" : "aspect-[16/9] rounded-none")} /></span>
    <span className="block p-[var(--vp-space-card-padding-compact)] space-y-[var(--vp-space-stack-sm)]"><Skeleton width="80%" /><Skeleton variant="shape" width="60%" /></span>
  </div>)}
</div>
/** Khối ví: card trắng 3 cột (icon · tên · số dư) */
export const SkFinance = () => <div className="px-[var(--vp-space-card-padding)]">
  <div className="rounded-28 bg-background p-[var(--vp-space-card-padding)] grid grid-cols-3 gap-[var(--vp-space-inline-lg)]">
    {[0, 1, 2].map(i => <span key={i} className="flex flex-col gap-[var(--vp-space-stack-sm)]"><Skeleton variant="circle" className="size-[32px]" /><Skeleton variant="shape" width="70%" /><Skeleton height={20} width="90%" /></span>)}
  </div>
</div>
export const SkTitle = () => <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]"><Skeleton width={160} /></div>

/* ── Item-level: ảnh lỗi ── */

/** Ảnh có fallback: lỗi tải (hoặc ?item=img) → ảnh mặc định (fallbackSrc) nếu có, không thì khung xám + icon; giữ nguyên kích thước */
export function SafeImg({ broken, className, fallbackClassName, fallbackSrc, ...props }: React.ImgHTMLAttributes<HTMLImageElement> & { broken?: boolean; fallbackClassName?: string; fallbackSrc?: string }) {
  const [failed, setFailed] = React.useState(false)
  // eslint-disable-next-line @next/next/no-img-element
  if ((broken || failed) && fallbackSrc) return <img src={fallbackSrc} alt="" loading={props.loading} decoding="async" className={className} />
  if (broken || failed) return <span aria-hidden="true" className={cn("flex items-center justify-center bg-secondary text-foreground-tertiary", className, fallbackClassName)}><ImageOff size={24} strokeWidth={1.5} /></span>
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt ?? ""} className={className} onError={() => setFailed(true)} />
}

/** Nhãn hết hạn trên item */
export const ExpiredTag = () => <span className="rounded-8 bg-secondary px-[var(--vp-space-inline-sm)] py-[var(--vp-space-detail-gap)] typo-caption-m text-foreground-secondary whitespace-nowrap">Đã hết hạn</span>

/* ── Page-level ── */

/** bg: ảnh nền hạng (đã biết hạng trước khi tải) → hiện ngay, khối skeleton trên phần đầu dùng trắng mờ thay vì xám */
export function HomeSkeleton({ slow, bg, fit }: { slow?: boolean; bg?: string; fit?: boolean }) {
  return <main aria-busy="true" aria-label="Đang tải Trang chủ" className={cn("relative w-full max-w-[390px] mx-auto bg-sub-primary", fit ? "h-screen overflow-hidden" : "min-h-screen")}>
    <div className={fit ? "h-full overflow-hidden" : undefined}>
    <div className="relative isolate bg-brand-subtle pb-[var(--vp-space-section-break)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {bg && <img aria-hidden="true" fetchPriority="high" decoding="async" src={bg} alt="" className="absolute inset-0 -bottom-[28px] -z-10 h-[calc(100%+28px)] w-full object-cover object-top dark:opacity-20" />}
      <Header hostTypography className="bg-transparent" leading={<span className="size-[44px] flex items-center justify-center"><X size={22} /></span>} />
      <div className="px-[var(--vp-space-card-padding)] flex items-start justify-between">
        <span className="flex flex-col gap-[var(--vp-space-stack-sm)]"><Skeleton variant="shape" width={88} className="bg-background/70" /><Skeleton height={28} width={140} className="bg-background/70" /></span>
        <Skeleton variant="circle" className="size-[104px] -mt-[var(--vp-space-section-break-spacious)] bg-background/50" />
      </div>
    </div>
    <div className="relative -mt-[var(--vp-space-section-heading-inset)] rounded-t-28 bg-sub-primary pt-[var(--vp-space-stack-lg)] pb-[calc(var(--vp-layout-clearance-action)_+_var(--vp-space-section-gap))]">
      {slow && <p role="status" className="mx-[var(--vp-space-item-gap)] mb-[var(--vp-space-stack-lg)] rounded-14 bg-secondary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] typo-body-xs text-foreground-secondary">Đang tải lâu hơn bình thường. Vui lòng chờ trong giây lát.</p>}
      <SkFinance />
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]"><Skeleton variant="rect" className="w-full aspect-[1074/384] rounded-14" /></div>
      <SkTitle /><SkCarousel w={240} />
      <SkTitle /><SkCarousel w={160} />
      <SkTitle /><SkRow />
    </div>
    </div>
  </main>
}

/** Lỗi toàn trang (20/10, theo Figma Cash Loan, section "Error"):
 *  · Lỗi hệ thống → [VSP] Status Screen: nút X (đóng = quay lại) · illus 3D 200px · tiêu đề + mô tả (màu phụ) · "Thử lại"
 *  · Mất mạng → [VSP] dialog "Mất kết nối mạng" đè lên khung Trang chủ (354:55785) */
export function HomeFailure({ kind, onRetry, backHref, retried, bg }: { kind: "error" | "offline"; onRetry: () => void; backHref: string; retried?: boolean; bg?: string }) {
  const router = useRouter()
  if (kind === "offline") return <>
    {/* Nền skeleton cao đúng 1 màn (không kéo dài) + popup giữa màn */}
    <HomeSkeleton bg={bg} fit />
    <Dialog open title="Mất kết nối mạng" description="Kiểm tra mạng rồi tải lại nhé." primaryLabel="Tải lại" footerProps={{ showSecondary: false, primaryProps: { onClick: onRetry } }} />
  </>
  // Thử lại vẫn lỗi: popup giữa màn trên nền skeleton 1 màn (cùng kiểu Mất kết nối); "Đã hiểu" → thoát về màn trước
  if (retried) return <>
    <HomeSkeleton bg={bg} fit />
    <Dialog open title="Dịch vụ đang được cập nhật" description="Vui lòng thử lại sau ít phút." primaryLabel="Đã hiểu" footerProps={{ showSecondary: false, primaryProps: { onClick: () => router.push(backHref) } }} />
  </>
  // Lỗi lần đầu: popup giữa màn, nút Thử lại
  return <>
    <HomeSkeleton bg={bg} fit />
    <Dialog open title="Có lỗi xảy ra" description="Vui lòng thử lại sau." primaryLabel="Thử lại" footerProps={{ showSecondary: false, primaryProps: { onClick: onRetry } }} />
  </>
}

/** Mất mạng nhưng còn dữ liệu cũ: giữ nội dung, báo ở đầu sheet */
export const OfflineBanner = () => <div role="status" className="mx-[var(--vp-space-item-gap)] mb-[var(--vp-space-stack-sm)] rounded-14 bg-secondary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] flex items-center gap-[var(--vp-space-inline-md)]">
  <WifiOff size={18} className="shrink-0 text-foreground-secondary" />
  <span className="typo-body-s text-foreground-secondary">Mất kết nối · đang hiện dữ liệu cũ</span>
</div>
