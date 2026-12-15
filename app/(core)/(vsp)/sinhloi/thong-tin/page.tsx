"use client"

/*
 * V-Smart Earn · Thông tin — Figma IjKFkmh6cvBQCwsCeD0iiz "[Screen] Cài đặt" (40019216:17446).
 * Header "Thông tin" (left) · itemList 48 in py-4 rows: Câu hỏi thường gặp · Xem hợp đồng hợp tác · Huỷ đăng ký.
 * user 2026-11-27: không dùng tab bar (bỏ EarnBottomNav); dòng theo Figma k8O71GbRiiWsL0xG0f1qSh 40039592:124878 (Câu hỏi thường gặp ·
 * Xem Hợp đồng Hợp tác kinh doanh · Xem Điều khoản sử dụng) + dòng Huỷ đăng ký (lối vào luồng huỷ).
 * Luồng huỷ theo Figma 40027151:6789 ngay trên màn này, UI theo app (WalletDialog, FaceIdOverlay):
 *   Có giao dịch pending? NO → dialog xác nhận (40027151:6801) → Face ID (40027151:6804) → /sinhloi/result/cancel (40027151:6805)
 *                         YES → dialog "Chưa thể hủy đăng ký" (40027151:6833)
 *   Đã gửi yêu cầu huỷ (?state=cancel-requested): còn 2 dòng (40027249:170762); mở hợp đồng → dialog "Đang chờ hủy đăng ký" (40027151:6802)
 *   Review: ?reviewEarn=cancel-confirm | cancel-blocked | cancel-faceid | cancel-waiting · ?pending=1 có giao dịch đang xử lý.
 *
 * Đề xuất consent "Nhận tiền vào Số dư sinh lời" (review /sinhloi/consent-review):
 *   ?proposal=1            dòng toggle ở đầu danh sách (tắt)
 *   ?proposal=1&auto=on    đã bật
 *   ?proposal=1&state=faceid  đang xác thực Face ID khi bật
 *   &mark=1                tô vị trí thêm mới (chỉ dùng cho review)
 * Bật → Face ID (đổi nơi tiền chuyển đến sẽ vào) · Tắt → không xác thực.
 */
import { goEarnHome } from "../earn-home"
import * as React from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon, ArrowRight01Icon, BubbleChatQuestionIcon, CancelCircleIcon, ContractsIcon, InformationCircleIcon, MoneyReceive01Icon } from "@hugeicons/core-free-icons"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FaceIdOverlay } from "../activate/_faceid"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { useEarnServiceIcon } from "../earn-service-icon"
import { useEarnName } from "@core-app/(vsp)/core-wallet/_brand-name"

const icon = (i: typeof ContractsIcon) => <HugeiconsIcon icon={i} size={24} strokeWidth={1.5} className="text-foreground" />
/* Figma iconSwapS/chevronRight = hugeicons arrow-right-01, 20, Foreground/Primary */
const chevron = <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} className="text-foreground" />
/* Figma: each itemList (48) sits in a py-4 container → 56 pitch, list starts 4 below the header */
const Row = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={`py-[var(--vp-space-stack-xs)] ${className ?? ""}`}>{children}</div>

export default function ThongTinPage() {
  return <React.Suspense fallback={null}><ThongTin /></React.Suspense>
}

function ThongTin() {
  const earn = useEarnName()
  const earnIcon = useEarnServiceIcon()
  const router = useRouter()
  const q = useSearchParams()
  const proposal = q.get("proposal") === "1"
  const mark = q.get("mark") === "1"
  const pinned = q.get("state") === "faceid"
  const [auto, setAuto] = React.useState(q.get("auto") === "on")
  const [auth, setAuth] = React.useState(pinned)
  const review = q.get("reviewEarn")
  const requested = q.get("state") === "cancel-requested" || q.get("reviewEarn") === "cancel-waiting" /* case cũ "Đang chờ hủy" → nay là lưu ý trên màn, không dialog */
  const pending = q.get("pending") === "1" || review === "cancel-blocked"
  const [dialog, setDialog] = React.useState<"confirm" | "blocked" | null>(
    review === "cancel-confirm" ? "confirm" : review === "cancel-blocked" ? "blocked" : null)
  const [cancelAuth, setCancelAuth] = React.useState(review === "cancel-faceid")
  React.useEffect(() => {
    if (!cancelAuth || review === "cancel-faceid") return
    const t = setTimeout(() => router.push("/sinhloi/result/cancel"), 1200)
    return () => clearTimeout(t)
  }, [cancelAuth, review, router])

  React.useEffect(() => {
    if (!auth || pinned) return
    const t = setTimeout(() => { setAuto(true); setAuth(false) }, 1200)
    return () => clearTimeout(t)
  }, [auth, pinned])

  return (
    <div className={`relative w-full max-w-[390px] min-h-dvh mx-auto overflow-x-clip bg-background text-foreground pb-[var(--vp-layout-clearance-action)]`}>
      <Header hostTypography title="Thông tin" leading={<SurfaceIconButton aria-label="Quay lại" onClick={() => goEarnHome(router.push)}><HugeiconsIcon icon={ArrowLeft02Icon} size={24} /></SurfaceIconButton>} />

      <div className="px-[var(--vp-space-screen-inset)]">
        <ItemList>
          {proposal && (
            <Row className={mark ? "-mx-[var(--vp-space-item-gap-compact)] px-[var(--vp-space-surface-block-inset)] rounded-14 bg-warning-subtle shadow-[inset_0_0_0_1.5px_var(--warning)]" : undefined}>
              <ItemListItem
                prefix={icon(MoneyReceive01Icon)}
                prefixType="icon"
                label="Nhận tiền vào Số dư sinh lời"
                sublabel="Tiền chuyển đến sẽ tự sinh lời"
                suffix={<Toggle checked={auto} onChange={(next: boolean) => (next ? setAuth(true) : setAuto(false))} aria-label="Nhận tiền vào Số dư sinh lời" />}
              />
            </Row>
          )}
          <Row><ItemListItem prefix={icon(BubbleChatQuestionIcon)} prefixType="icon" label="Câu hỏi thường gặp" suffix={chevron} onPress={() => {}} /></Row>
          <Row><ItemListItem prefix={icon(ContractsIcon)} prefixType="icon" label="Xem Hợp đồng Hợp tác kinh doanh" suffix={chevron} onPress={() => router.push("/sinhloi/activate/hop-dong")} /></Row>
          {!requested && <Row><ItemListItem prefix={icon(InformationCircleIcon)} prefixType="icon" label="Xem Điều khoản sử dụng" suffix={chevron} onPress={() => {}} /></Row>}
          {/* user 02/12 "hủy xong thì phải hiện inform message chứ ko phải dialog, disable và hiện dưới": đã gửi yêu cầu huỷ → dòng Huỷ đăng ký mờ (không bấm được), lưu ý ngay dưới danh sách. */}
          <Row><ItemListItem prefix={icon(CancelCircleIcon)} prefixType="icon" label={`Huỷ đăng ký ${earn}`} suffix={chevron} disabled={requested} onPress={() => setDialog(pending ? "blocked" : "confirm")} /></Row>
        </ItemList>
        {requested && <InformMessage className="mt-[var(--vp-space-stack-md)]" hierarchy="secondary" icon={icon(InformationCircleIcon)} body={<span><b>Đang chờ hủy đăng ký.</b> Bạn sẽ không thể sử dụng một số tính năng của {earn}.</span>} />}
      </div>

      {auth && <FaceIdOverlay onFail={() => setAuth(false)} />}
      {cancelAuth && <FaceIdOverlay onFail={() => setCancelAuth(false)} />}

      {/* Figma 40027151:6801 — icon 3D, nút dọc: tiếp tục sinh lời (chính) / huỷ đăng ký (phụ) */}
      <Dialog
        open={dialog === "confirm"}
        onClose={() => setDialog(null)}
        type="image"
        layout="vertical"
        className="[&_[data-slot=dialog-wallet-image]]:bg-transparent [&_[data-slot=dialog-wallet-image]]:h-[80px] [&_[data-slot=dialog-wallet-image]]:w-[80px]"
        image={/* illus thương hiệu Figma 40027151:6801 Slot popup/Image view 80 · user 01/12 "sai icon service": dùng icon dịch vụ VinPay Earn (biểu đồ + xu + mũi tên) */ <ImageFrame src={earnIcon /* Huy 10/12: icon dịch vụ theo brand */} alt="" ratio={null} className="mx-auto !w-[80px] !h-[80px] !bg-transparent [&_img]:object-contain" />}
        title={`Bạn có chắc muốn huỷ đăng ký ${earn} không?`}
        description="Nếu bạn huỷ đăng ký, số dư của bạn sẽ không nhận được mức sinh lời tối ưu nữa."
        primaryLabel="Tôi muốn tiếp tục sinh lời"
        secondaryLabel="Tôi muốn huỷ đăng ký"
        footerProps={{ primaryProps: { onClick: () => setDialog(null) }, secondaryProps: { onClick: () => { setDialog(null); setCancelAuth(true) } } }}
      />
      {/* Figma 40027151:6833 — có giao dịch đang xử lý */}
      <Dialog
        open={dialog === "blocked"}
        onClose={() => setDialog(null)}
        title="Chưa thể hủy đăng ký"
        description={`${earn} của bạn có giao dịch đang xử lý. Bạn chỉ có thể hủy đăng ký sau khi giao dịch này hoàn tất.`}
        primaryLabel="Đã hiểu"
        footerProps={{ showSecondary: false, primaryProps: { onClick: () => setDialog(null) } }}
      />
    </div>
  )
}
