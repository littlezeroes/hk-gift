"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronDown, ChevronLeft, ChevronUp, X } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { cn } from "@core/lib/utils"
import { useDC } from "../../_ui"
import { EXIT, NEXT_GROUP, nextPath, prevPath, type Branch, type Step } from "./_flow"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


const art = "/driver-care/vay-nhanh/ekyc/"

/* ── Shared shell pieces ─────────────────────────────────────────────── */

function Screen({ className, children }: { className?: string; children: React.ReactNode }) {
  return <main className={cn("relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground", className)}>{children}</main>
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <SurfaceIconButton type="button" aria-label={label} onClick={onClick} appearance="round">
      {children}
    </SurfaceIconButton>
  )
}

/** [VSP] Header with the title centred like Figma (trailing spacer balances the 44px leading button). */
function NavHeader({ title, leading, className }: { title?: string; leading: React.ReactNode; className?: string }) {
  return (
    <Header hostTypography
      title={title}
      leading={leading}
      trailing={title ? <span aria-hidden className="block size-[44px]" /> : undefined}
      className={cn("[&_.typo-title-m]:w-full [&_.typo-title-m]:text-center", className)}
    />
  )
}

const bottom = "mx-auto max-w-[390px]"

/* ── 1. Chụp mặt trước / mặt sau (camera mock) ───────────────────────── */

function Capture({ side, onShoot, onClose }: { side: "front" | "back"; onShoot: () => void; onClose: () => void }) {
  return (
    <Screen className="overflow-hidden bg-inverse text-inverse-foreground">
      {/* Camera feed mock — Figma "BG của Trusting Social" + 65% scrim */}
      <img src={art + "camera-bg.jpg"} alt="" aria-hidden className="absolute inset-0 size-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-inverse/65" />

      <div className="relative flex min-h-dvh flex-col">
        <NavHeader
          className="bg-transparent [&_*]:!text-inverse-foreground"
          leading={<IconButton label="Đóng" onClick={onClose}><X size={24} /></IconButton>}
        />
        <div className="flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-break)] text-center">
          <h1 className="typo-title-m">Chụp {side === "front" ? "mặt trước" : "mặt sau"} CCCD/CC gắn chip</h1>
          <p className="typo-body-s">Đưa CCCD/CC vào trước camera. Canh vừa vào 4 góc hình và giữ yên khi bấm nút chụp</p>
        </div>

        {/* _Scan ID card — viewfinder */}
        <div className="px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)]">
          <div className="relative aspect-[346/244] w-full overflow-hidden rounded-28 border-3 border-on-surface">
            <div className="absolute inset-[7.6%_1.8%_7.3%_2.1%] overflow-hidden rounded-14 bg-background">
              <img src={art + (side === "front" ? "cccd-front.png" : "cccd-back.png")} alt={side === "front" ? "CCCD mặt trước" : "CCCD mặt sau"} className="size-full object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-col items-center gap-[calc(2_*_var(--vp-space-section-heading-inset))]">
          <button type="button" aria-label="Chụp ảnh" onClick={onShoot} className="rounded-full">
            <img src={art + "btn-camera.svg"} alt="" width={81} height={81} />
          </button>
          <div className="flex h-[21px] w-full items-end justify-center pb-[var(--vp-space-stack-sm)]" aria-hidden>
            <HomeIndicatorBar ink="inverse" />
          </div>
        </div>
      </div>
    </Screen>
  )
}

/* ── 2. Xem lại ảnh mặt trước / mặt sau ──────────────────────────────── */

function Review({ side, onNext, onRetry, onClose }: { side: "front" | "back"; onNext: () => void; onRetry: () => void; onClose: () => void }) {
  const img = side === "front"
    ? { src: "cccd-front-review.png", pos: "left-[2.73%] top-[6.39%] w-[95.13%] h-[84.28%]" }
    : { src: "cccd-back.png", pos: "left-[1.92%] top-[7.11%] w-[96.53%] h-[82.8%]" }
  return (
    <Screen>
      <NavHeader title={side === "front" ? "Xem lại ảnh mặt trước" : "Xem lại ảnh mặt sau"} leading={<IconButton label="Đóng" onClick={onClose}><X size={24} /></IconButton>} />
      <section className="flex flex-col items-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] pt-[calc(2_*_var(--vp-space-section-display-gap)_+_var(--vp-space-section-gap))] pb-[calc(var(--vp-layout-clearance-glass-navigation)_+_var(--vp-space-section-break-spacious))]">
        <div className="relative aspect-[346/244] w-full overflow-hidden rounded-28 border-3 border-border-secondary bg-secondary">
          <img src={art + img.src} alt={side === "front" ? "Ảnh CCCD mặt trước" : "Ảnh CCCD mặt sau"} className={cn("absolute max-w-none", img.pos)} />
        </div>
        <p className="typo-body-s text-center">Hãy đảm bảo hình ảnh không bị mờ loá, mất góc. Bạn có thể chụp lại để có ảnh tốt hơn!</p>
      </section>
      <FixedBottom showHomeIndicator className={bottom}>
        <ButtonGroup layout="vertical" primaryLabel="Tiếp tục" secondaryLabel="Thử lại" primaryProps={{ onClick: onNext }} secondaryProps={{ onClick: onRetry }} />
      </FixedBottom>
    </Screen>
  )
}

/* ── 3. Đang xác thực (status) ───────────────────────────────────────── */

function Verifying({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 3000)
    return () => window.clearTimeout(t)
    // Fire once per mount — the callback only navigates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <Screen>
      <Header hostTypography />
      <section className="flex flex-col items-center gap-[var(--vp-space-section-heading-inset)] px-[var(--vp-space-card-padding)] pt-[calc(2_*_var(--vp-space-section-display-gap)_+_var(--vp-space-item-content-gap))]">
        <img src={art + "verifying.gif"} alt="" width={200} height={200} className="size-[200px] object-cover" />
        <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] text-center" role="status">
          <h1 className="typo-title-l">Đang xác thực</h1>
          <p className="typo-body-m">Chúng tôi đang xác thực và đối chiếu với thông tin của bạn. Vui lòng chờ trong giây lát</p>
        </div>
      </section>
      <FixedBottom showHomeIndicator className={cn(bottom, "pt-0 [&>div]:mt-0")} />
    </Screen>
  )
}

/* ── 4. NFC reader ───────────────────────────────────────────────────── */

function Nfc({ onStart, onClose }: { onStart: () => void; onClose: () => void }) {
  return (
    <Screen>
      <Header hostTypography variant="large-title" largeTitle="Bổ sung thông tin từ căn cước gắn chíp" leading={<IconButton label="Đóng" onClick={onClose}><X size={24} /></IconButton>} />
      <section className="flex flex-col gap-[var(--vp-space-stack-xl)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)] pb-[calc(var(--vp-layout-clearance-tabbar)_+_var(--vp-space-stack-sm))]">
        {/* Video hướng dẫn (Figma "Video" placeholder) */}
        <div className="flex h-[287px] w-full items-end justify-center bg-brand-subtle pb-[var(--vp-space-section-gap)]">
          <p className="typo-title-xs">Tháo vỏ bọc thẻ &amp; làm sạch bề mặt chip</p>
        </div>
        <div className="flex items-start gap-[var(--vp-space-inline-lg)]">
          <div className="flex flex-1 flex-col gap-[var(--vp-space-item-gap-compact)]">
            <h2 className="typo-title-s">iPhone 15 Pro Max</h2>
            <p className="typo-body-s">Vị trí đọc NFC nằm ở mặt lưng điện thoại (vùng được đánh dấu trên hình minh họa).</p>
          </div>
          <img src={art + "nfc-phone.png"} alt="Vị trí NFC ở mặt lưng iPhone 15 Pro Max" width={103} height={201} className="w-[103px] shrink-0 aspect-[276/539] object-cover" />
        </div>
      </section>
      <FixedBottom showHomeIndicator className={bottom}>
        <Button variant="primary" className="w-full" onClick={onStart}>Bắt đầu quét</Button>
      </FixedBottom>
    </Screen>
  )
}

/* ── 5. Kiểm tra thông tin ───────────────────────────────────────────── */

const PERSONAL: [string, string][] = [
  ["Loại giấy tờ", "Căn cước công dân"],
  ["CCCD", "079079079079"],
  ["Họ và tên", "Nguyễn Văn A"],
]
const PERSONAL_MORE: [string, string][] = [
  ["Ngày sinh", "12/12/2000"],
  ["Giới tính", "Nam"],
  ["Ngày cấp", "10/10/2025"],
  ["Nơi cấp", "Bộ Công An"],
  ["Địa chỉ thường trú", "24 Nguyễn Văn Trỗi, Phường 17, Quận 1, Thành phố Hồ Chí Minh"],
]
const EXTRA: Record<"default" | "ocr", [string, string][]> = {
  default: [
    ["Nghề nghiệp", "Nhân viên văn phòng"],
    ["Chức vụ", "Nhân viên"],
    ["Mã số thuế", "0912880123801"],
    ["Nguồn thu nhập", "Tiền lương"],
    ["Địa chỉ tạm trú", "Nguyễn Văn A"],
    ["Thuộc đối tượng", "Người cư trú"],
  ],
  ocr: [
    ["Nghề nghiệp", "Cán bộ / Công chức viên chức nhà nước"],
    ["Chức vụ", "Trưởng phòng/Giám sát"],
    ["Mã số thuế", "0912880123801"],
    ["Nguồn thu nhập", "Kinh doanh"],
    ["Địa chỉ tạm trú", "Ấp 12, Xã Vĩnh Hi, Phường Nhiêu Lộc, TP Hồ Chí Minh"],
    ["Thuộc đối tượng", "Người cư trú"],
  ],
}

/* itemList row as in Figma: label Body/M secondary · value Title/S-Subtle, wraps right-aligned */
const row = cn(
  "py-[var(--vp-space-surface-block-inset)]",
  "[&>div:first-child>p]:typo-body-m [&>div:first-child>p]:text-foreground-secondary",
  "[&>div:last-child]:shrink [&>div:last-child]:max-w-[50%]",
  "[&>div:last-child>span]:typo-title-s-subtle",
)

function InfoCard({ title, action, rows }: { title: string; action: React.ReactNode; rows: [string, string][] }) {
  return (
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] rounded-28 bg-background p-[var(--vp-space-card-padding-compact)]">
      <div className="flex items-start justify-between gap-[var(--vp-space-inline-md)]">
        <h2 className="typo-title-s">{title}</h2>
        {action}
      </div>
      <div className="flex flex-col">
        {rows.map(([k, v]) => <ItemListItem key={k} label={k} metadata={v} className={row} />)}
      </div>
    </div>
  )
}

function CheckInfo({ variant, expandedInit, onBack, onNext, onEdit }: { variant: "default" | "ocr"; expandedInit: boolean; onBack: () => void; onNext: () => void; onEdit: () => void }) {
  const [expanded, setExpanded] = useState(expandedInit)
  return (
    <Screen className="bg-secondary">
      <NavHeader title="Kiểm tra thông tin" leading={<IconButton label="Quay lại" onClick={onBack}><ChevronLeft size={24} /></IconButton>} />
      <section className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] pb-[calc(var(--vp-layout-clearance-tabbar)_+_var(--vp-space-stack-sm))]">
        <InfoCard
          title="Thông tin cá nhân"
          rows={expanded ? [...PERSONAL, ...PERSONAL_MORE] : PERSONAL}
          action={
            <TextButton size="24" aria-expanded={expanded} onClick={() => setExpanded(v => !v)} className="gap-[var(--vp-space-inline-xs)] text-foreground-brand">
              {expanded ? "Thu gọn" : "Xem thêm"}
              {expanded ? <ChevronUp size={22} /> : <ChevronDown size={22} />}
            </TextButton>
          }
        />
        <InfoCard
          title="Thông tin bổ sung"
          rows={EXTRA[variant]}
          action={<TextButton size="24" onClick={onEdit} className="text-foreground-brand">Chỉnh sửa</TextButton>}
        />
      </section>
      <FixedBottom showHomeIndicator className={bottom}>
        <Button variant="primary" className="w-full" onClick={onNext}>Tiếp tục</Button>
      </FixedBottom>
    </Screen>
  )
}

/* ── 6. Xác thực khuôn mặt (camera mock) ─────────────────────────────── */

function Face({ onDone, onClose }: { onDone: () => void; onClose: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 4000)
    return () => window.clearTimeout(t)
    // Fire once per mount — the callback only navigates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const ring = art + "face-ring.svg"
  // Each quarter SVG also strokes its straight inner edges; clip those so the joins stay seamless (as rendered in Figma).
  const seam = "[clip-path:polygon(0_0,100%_0,100%_100%,calc(100%-4px)_100%,calc(100%-4px)_calc(100%-4px),4px_calc(100%-4px),4px_4px,0_4px)]"
  return (
    <Screen>
      <Header hostTypography leading={<IconButton label="Đóng" onClick={onClose}><X size={24} /></IconButton>} />
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)] text-center">
        <h1 className="typo-title-l">Chụp ảnh khuôn mặt</h1>
      </div>
      <section className="flex flex-col items-center gap-[var(--vp-space-section-gap)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] pb-[var(--vp-space-section-display-gap)]">
        {/* _faceCaptureStatus Type=Good — 4 quarter arcs around the oval preview */}
        <button type="button" aria-label="Chụp ảnh khuôn mặt" onClick={onDone} className="relative h-[376px] w-[276px] shrink-0">
          <img src={ring} alt="" aria-hidden width={138} height={188} className={cn("absolute left-0 top-0 -scale-x-100", seam)} />
          <img src={ring} alt="" aria-hidden width={138} height={188} className={cn("absolute left-[138px] top-0", seam)} />
          <img src={ring} alt="" aria-hidden width={138} height={188} className={cn("absolute left-0 top-[188px] rotate-180", seam)} />
          <img src={ring} alt="" aria-hidden width={138} height={188} className={cn("absolute left-[138px] top-[188px] -scale-y-100", seam)} />
          <img src={art + "face.jpg"} alt="Khuôn mặt trong khung hình" className="absolute left-[8px] top-[8px] h-[360px] w-[260px] rounded-full border-4 border-background object-cover" />
        </button>
        <p className="typo-body-m" role="status">Vui lòng giữ trong giây lát</p>
      </section>
      <FixedBottom showHomeIndicator className={cn(bottom, "pt-0 [&>div]:mt-0")} />
    </Screen>
  )
}

/* ── Router ──────────────────────────────────────────────────────────── */

export function EkycScreen({ branch, step }: { branch: Branch | null; step: Step }) {
  const router = useRouter()
  const { href, state } = useDC()
  const go = (path: string) => router.push(href(path))
  const next = () => go(nextPath(branch, step))
  const close = () => go(EXIT)

  switch (step) {
    case "chup-mat-truoc":
      return <Capture side="front" onShoot={next} onClose={close} />
    case "chup-mat-sau":
      return <Capture side="back" onShoot={next} onClose={close} />
    case "xem-lai-mat-truoc":
      return <Review side="front" onNext={next} onRetry={() => go(prevPath(branch, step))} onClose={close} />
    case "xem-lai-mat-sau":
      return <Review side="back" onNext={next} onRetry={() => go(prevPath(branch, step))} onClose={close} />
    case "dang-xac-thuc":
      return <Verifying onDone={() => router.replace(href(nextPath(branch, step)))} />
    case "nfc":
      return <Nfc onStart={next} onClose={close} />
    case "kiem-tra-thong-tin":
      return (
        <CheckInfo
          variant={branch === "ocr" ? "ocr" : "default"}
          expandedInit={state === "expanded"}
          onBack={() => go(prevPath(branch, step))}
          onNext={next}
          onEdit={() => go("/driver-care/vay-nhanh/hop-dong/chinh-sua")}
        />
      )
    case "xac-thuc-khuon-mat":
      return <Face onDone={() => next()} onClose={close} />
  }
}
