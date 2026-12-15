"use client"

import { goEarnHome } from "../../earn-home"
import * as React from "react"
import { useRouter, useParams, useSearchParams } from "@registry/lib/preview-navigation"
import { CheckCircle2, AlertCircle, Clock } from "lucide-react"
import { TYPE_ART } from "@registry/lib/fixtures/history-art"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { money } from "@core/lib/money"
import { ReceiptDetailScreen, ReceiptResultScreen, type ReceiptData } from "../../../core-wallet/flows/_receipt-adapter"
import { HistoryAsset, historyStyles as h } from "../../../core-wallet/flows/_history-parts"
import { historyDetailSource } from "@registry/lib/fixtures/receipt-profiles"
import { EarnServiceIcon } from "../../earn-service-icon"
import {
  formatVND,
  SINHLOI_CONFIG,
  MOCK_BALANCE,
  MOCK_USER,
  MOCK_PROFIT,
} from "../../data"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";
import { Button } from "@vsp/design-system/components/base/button/button"
import resultStyles from "../../result-activate/result.module.css"
import { useEarnName, useWalletName, useBrandWalletText } from "@core-app/(vsp)/core-wallet/_brand-name"


/* ── Result Screen ─────────────────────────────────────────────── */
/* deposit / withdraw = a money transaction → the shared Core Payment receipt (TxReceipt), same as Nạp/Chuyển tiền, VAS,
   Bảo hiểm (user 2026-11-17: "cái không đồng bộ này là lỗi thường xuyên"). activate / cancel are registration
   outcomes (no amount, no transaction) and keep their status screen (ResultContent). */
export default function ResultPage() {
  return (
    <React.Suspense fallback={null}>
      <ResultSwitch />
    </React.Suspense>
  )
}

function ResultSwitch() {
  const type = useParams().type as string
  return type === "deposit" || type === "withdraw" ? <TxReceipt deposit={type === "deposit"} /> : <ResultContent />
}

function TxReceipt({ deposit }: { deposit: boolean }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const type = deposit ? "deposit" : "withdraw"
  const status = searchParams.get("status") || "success" // success | processing | failed
  const amount = parseInt(searchParams.get("amount") || "0", 10)
  const isSuccess = status === "success"
  const isProcessing = status === "processing"
  const isFailed = !isSuccess && !isProcessing
  const [detail, setDetail] = React.useState(searchParams.get("view") === "detail")
  /* Stable per visit (the old screen re-generated the id on every render). */
  const [{ txnId, timestamp }] = React.useState(() => ({
    // Prototype receipt snapshot must match between SSR and hydration. Real callers
    // can supply the transaction identity/time returned by the payment service.
    txnId: searchParams.get("txnId") ?? `VSE20261120${deposit ? "NAP" : "RUT"}0001`,
    timestamp: searchParams.get("timestamp") ?? "20/11/2026 09:41",
  }))

  const newSinhloiBalance = deposit ? MOCK_BALANCE.balance + amount : MOCK_BALANCE.balance - amount
  const newWalletBalance = deposit ? MOCK_USER.walletBalance - amount : MOCK_USER.walletBalance + amount

  const goDashboard = () => goEarnHome(router.push)
  const goHome = () => router.push("/")
  /* Same labels / routes as the old screen: success → Chi tiết (lịch sử) + Về trang chủ (dashboard); failed → Về trang chủ + Thử lại. */
  const resultActions: ReceiptData["resultActions"] = isSuccess
    ? [{ label: "Chi tiết", variant: "secondary", onClick: () => setDetail(true) }, { label: "Đóng", onClick: goDashboard }]
    : isFailed
    ? [{ label: "Đóng", variant: "secondary", onClick: goHome }, { label: "Thử lại", onClick: () => router.push(`/sinhloi/deposit-withdraw?tab=${type}`) }]
    : [{ label: "Đóng", onClick: goHome }]

  /* Review SL-deposit-success e85b10ac "sai icon service sinh lời" + f6e07d1f "không đồng bộ với các history khác" (20/11):
     bên gửi / bên nhận lấy đúng hồ sơ Earn của Lịch sử giao dịch (receipt-profiles earn-topup / earn-withdraw) — VinPay logo 2D đen,
     heo vàng VinPay Earn trong ô tròn nền trắng viền Border, tên dịch vụ như Core — thay logo kính + icon VAS "saving". */
  const profile = historyDetailSource(deposit ? "earn-topup" : "earn-withdraw")
  const bwt = useBrandWalletText() /* Huy 10/12: GSM "VinPay | Tài khoản" → V-Smart */
  const partyOf = ([name, description, art]: (typeof profile.parties)[number]) => ({ name: bwt(name), description: description && bwt(description), icon: name === "VinPay Earn" ? <EarnServiceIcon className="size-[44px] object-contain" /> /* Huy 09/12: logo VinPay Earn cùng icon dịch vụ Sinh lời mọi bước */ : <HistoryAsset file={art} size={44} className={h.partyLogo} /> })
  const balances = isSuccess
    ? deposit ? [{ label: "Số dư sinh lời mới", value: money(newSinhloiBalance) }]
      : [{ label: "Số dư SL còn lại", value: money(newSinhloiBalance) }, { label: "Số dư ví mới", value: money(newWalletBalance) }]
    : []
  const data: ReceiptData = {
    amount, status: isProcessing ? "pending" : isFailed ? "failed" : "success", id: txnId, time: timestamp,
    title: profile.title, service: profile.service ?? profile.title,
    statusTitle: undefined, /* user 02/12 "text đang xử lý sai": dùng tiêu đề chung "Giao dịch đang xử lý" như Lịch sử */
    statusDescription: isProcessing
      ? deposit ? "Giao dịch nạp tiền đang được xử lý. Kiểm tra lại trong lịch sử giao dịch." : "Giao dịch rút tiền đang được xử lý. Kiểm tra lại trong lịch sử giao dịch."
      : isFailed ? "Vui lòng thử lại hoặc liên hệ CSKH." : undefined,
    parties: profile.parties.map(partyOf),
    incoming: !deposit,
    /* VinPay Earn hero art, same as the Core Earn receipts (history ART.heroEarn). */
    hero: <HistoryAsset file={TYPE_ART[deposit ? "earn-topup" : "earn-withdraw"]} size={56} />,
    metadata: detail ? balances : [{ label: "Số tiền", value: money(amount) }, ...balances],
    fee: { label: "Phí", value: "Miễn phí" },
    resultActions,
    detailActions: [],
  }
  return <div className="relative mx-auto h-dvh w-full max-w-[430px] overflow-hidden">
    {detail
      ? <ReceiptDetailScreen data={data} onClose={() => setDetail(false)} />
      : <ReceiptResultScreen data={data} onClose={goDashboard} onDetail={() => setDetail(true)} />}
  </div>
}


/* user 2026-11-27 "Screen này sai, bám theo Figma": Figma k8O71GbRiiWsL0xG0f1qSh chỉ có một màn kết quả huỷ —
   40027151:6805 [VSP] Status Screen "Đã tiếp nhận yêu cầu huỷ đăng ký" (không có thành công / thất bại).
   UI theo màn trạng thái hiện có của VinPay Earn (result-activate processing); illus thương hiệu giữ từ Figma (hồ sơ kính lúp 150), px-32 gap-40, nút Về trang chủ.
   Tên sản phẩm theo brand (core-wallet/_brand-name): VinClub VinPay Earn, GSM V-Smart Earn. */
function CancelRequested() {
  const earn = useEarnName()
  const wallet = useWalletName()
  const router = useRouter()
  return (
    <div className="relative w-full max-w-[390px] min-h-dvh mx-auto bg-background text-foreground flex flex-col">
      <Header hostTypography showStatusBar className={resultStyles.header} />
      <main className="flex-1 flex flex-col items-center justify-center gap-[var(--vp-space-section-break)] px-[var(--vp-space-section-group-gap)] pb-[var(--vp-layout-clearance-stacked-actions)]">
        <img src="/sinhloi/cancel/cancel-requested-v3.webp" /* user 02/12 "không cùng style illus của app": hồ sơ kính trong + xu + đồng hồ cát, đen-vàng như bộ icon giao dịch v3 (docs/imagegen/earn-cancel-requested-v2.md) */ alt="" width={150} height={150} decoding="async" fetchPriority="high" className="size-[150px] shrink-0 object-contain" />
        <div className="w-full flex flex-col gap-[var(--vp-space-item-gap-compact)] text-center">
          <h1 className="typo-title-l">Đã tiếp nhận yêu cầu<br />huỷ đăng ký {earn}</h1>
          <p className="typo-body-m">Kết quả sẽ được thông báo trong tối đa 7 ngày làm việc. Số dư và lợi nhuận (nếu có) sẽ được trả về ví {wallet} của bạn.</p>
          <p className="typo-body-m">Sau khi hủy đăng ký thành công, bạn sẽ không thể truy cập lại thông tin và lịch sử giao dịch của {earn}.</p>
        </div>
      </main>
      <FixedBottom showHomeIndicator className="left-1/2 right-auto -translate-x-1/2 w-full max-w-[390px] px-[var(--vp-space-screen-inset)]">
        <Button variant="primary" className="w-full h-[48px]" onClick={() => router.push("/sinhloi/entry/home")}>Về trang chủ</Button>
      </FixedBottom>
    </div>
  )
}

function ResultContent() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  if ((params.type as string) === "cancel") return <CancelRequested />

  const type = params.type as string // activate | cancel (deposit / withdraw → TxReceipt)
  const status = searchParams.get("status") || (type === "cancel" ? "processing" : "success") // success | processing | failed
  const errorCode = searchParams.get("error")

  const isSuccess = status === "success"
  const isProcessing = status === "processing"
  const isFailed = !isSuccess && !isProcessing
  const isNonRetryable = errorCode === "non-retryable"

  const isActivate = type === "activate"
  const isCancel = type === "cancel"

  const totalProfit = MOCK_PROFIT.reduce((sum, y) => sum + y.total, 0)

  const productName = "Sinh lời tự động"

  /* ── Dynamic content per type + status ────────────────────────── */
  const getIcon = () => {
    if (isCancel && isProcessing) return <img src="/sinhloi/result/cancel-processing.png" alt="" width={200} height={200} />
    if (isSuccess)
      return <CheckCircle2 size={64} className="text-success" />
    if (isProcessing)
      return <Clock size={64} className="text-foreground-secondary" />
    return <AlertCircle size={64} className="text-danger" />
  }

  const getTitle = () => {
    if (isActivate) {
      if (isSuccess) return `Đăng ký ${productName}\nthành công`
      if (isProcessing) return "Đang xử lý"
      if (isNonRetryable) return "Không thể đăng ký"
      return "Đăng ký thất bại"
    }
    if (isCancel) {
      if (isSuccess) return "Huỷ đăng ký thành công"
      if (isProcessing) return "Đang xử lý"
      return "Huỷ thất bại"
    }
    return "Đang xử lý"
  }

  const getDescription = () => {
    if (isActivate) {
      if (isSuccess) return "Bạn có thể nạp tiền ngay hôm nay để bắt đầu sinh lời"
      if (isProcessing) return "Yêu cầu đăng ký đang được xử lý. Vui lòng kiểm tra lại sau."
      if (isNonRetryable) return "Tài khoản không đủ điều kiện. Vui lòng liên hệ CSKH."
      return "Đã xảy ra lỗi. Vui lòng thử lại."
    }
    if (isCancel) {
      if (isSuccess) return "Tài khoản sinh lời đã được huỷ. Tiền lãi (nếu có) sẽ được trả vào cuối tháng."
      if (isProcessing) return "Yêu cầu huỷ đang được xử lý. Kiểm tra lại sau."
      return "Không thể huỷ đăng ký sinh lời lúc này. Vui lòng thử lại sau."
    }
    return undefined
  }

  /* ── Navigation handlers ──────────────────────────────────────── */
  const goHome = () => router.push("/")
  const goDashboard = () => goEarnHome(router.push)

  const getRetryRoute = () => {
    if (isActivate) return "/sinhloi/activate"
    if (isCancel) return "/sinhloi/cancel"
    return `/sinhloi/deposit-withdraw?tab=${type}`
  }

  /* ── Primary / Secondary button labels + handlers ──────────────── */
  const getPrimaryLabel = () => {
    if (isFailed && !isNonRetryable) return "Thử lại"
    if (isSuccess && isActivate) return "Nạp tiền ngay"
    return "Đóng"
  }

  const getSecondaryLabel = () => {
    if (isFailed && !isNonRetryable) return "Đóng"
    if (isSuccess && isActivate) return "Chi tiết sinh lời"
    return "Đóng"
  }

  const handlePrimary = () => {
    if (isFailed && !isNonRetryable) {
      router.push(getRetryRoute())
    } else if (isSuccess && isActivate) {
      router.push("/sinhloi/deposit-withdraw?tab=deposit")
    } else {
      goHome()
    }
  }

  const handleSecondary = () => {
    if (isFailed && !isNonRetryable) {
      goHome()
    } else if (isSuccess && isActivate) {
      goDashboard()
    } else {
      goHome()
    }
  }

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col pb-[var(--vp-layout-clearance-action)]">
      {/* Status bar only — Header with no title, no back */}
      <Header hostTypography variant="default" showStatusBar={true} />

      {/* Illustration placeholder — 200x200, centered */}
      <div className="flex items-center justify-center mt-[calc(2_*_var(--vp-space-section-heading-inset))]">
        <div className="w-[200px] h-[200px] flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      {/* Content — px-32, centered text */}
      <div className="flex flex-col items-center gap-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
        {/* Title + Description */}
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)]">
          {/* Title: 24px semibold, centered, multiline */}
          <h2 className="text-xl font-semibold leading-8 text-foreground text-center whitespace-pre-line">
            {getTitle()}
          </h2>
          {getDescription() && (
            <p className="text-md font-normal leading-6 text-foreground text-center">
              {getDescription()}
            </p>
          )}
        </div>

        {/* Activate success details */}
        {isActivate && isSuccess && (
          <div className="w-full">
            <ItemList>
              <ItemListItem
                label="Sinh lời lên đến"
                suffix={
                  <span className="text-md font-semibold leading-6 text-success">
                    {`${SINHLOI_CONFIG.interestRate}%/năm`}
                  </span>
                }
                divider
              />
              <ItemListItem
                label="Số dư tối đa"
                metadata={formatVND(SINHLOI_CONFIG.maxBalance)}
              />
            </ItemList>
          </div>
        )}

        {/* Cancel success — total profit */}
        {isCancel && isSuccess && (
          <div className="w-full">
            <ItemList>
              <ItemListItem
                label="Tổng lợi nhuận đã nhận"
                metadata={`+${totalProfit.toLocaleString("vi-VN")}₫`}
              />
            </ItemList>
          </div>
        )}
      </div>

      <div className="flex-1" />

      {/* FixedBottom with ButtonGroup VERTICAL */}
      <FixedBottom>
        <ButtonGroup
          layout="vertical"
          primaryLabel={getPrimaryLabel()}
          secondaryLabel={getSecondaryLabel()}
          primaryProps={{ onClick: handlePrimary }}
          secondaryProps={{ onClick: handleSecondary }}
        />
      </FixedBottom>

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] pointer-events-none">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}
