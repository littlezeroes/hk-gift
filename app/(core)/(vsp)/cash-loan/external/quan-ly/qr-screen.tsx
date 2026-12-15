"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — "Chuyển khoản QR" (③ Thanh toán — dùng chung 248:48380)
 *   64:314715 Loading · 64:314714 Loaded · 64:314733 noti in-app khi nhận tiền
 *   QR corner case 64:314719: 64:314720 Tạo mã QR thất bại (dialog) · 64:314721 Lưu mã thành công · 64:314723 Lưu mã thất bại
 *   (64:314722 "Ảnh lưu về máy" = file ảnh xuất ra, không phải màn).
 * Dựng bằng Core Wallet: mã QR = <QRGraphic> (core-wallet/flows/_qr-screens, sinh từ dữ liệu), logo đối tác
 *   receive-partners.svg + nút Lưu / Chia sẻ + ToastBar lưu ảnh như "Mã nhận tiền" (_qr-codes ReceiveCodeView).
 *   Lỗi tạo mã = DLS <Dialog iconType="warning">, loading = <Skeleton>, ghi chú = <InformMessage hierarchy="primary">.
 * Figma không có màn kết quả thanh toán riêng: thành công = noti in-app (PaymentNoti, ToastBar success) nên không dùng
 *   ResultScreen của Core Wallet (màn kết quả giao dịch ví, dữ liệu nguồn tiền / phí không có ở luồng chuyển khoản QR).
 */

import { useEffect, useRef, useState } from "react"
import { Download04Icon, InformationCircleIcon, Share08Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { QRGraphic } from "../../../core-wallet/flows/_qr-screens"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { PaymentNoti, icon } from "./_shared"
import { QR_AUTO_KEY } from "./pay-screen"

export type QrVariant = "loading" | "loaded" | "error" | "saved" | "save-failed" | "noti"

const REF = "VSP8NJFBA25235"
const AMOUNT = "1.000.000đ"
const PAYLOAD = `vsp-design://loan-repay?ref=${REF}&amount=1000000`

export function QrScreen({ variant }: { variant: QrVariant }) {
  const { go } = useFlow()
  const [loading, setLoading] = useState(variant === "loading")
  const [toast, setToast] = useState<"saved" | "failed" | null>(variant === "saved" ? "saved" : variant === "save-failed" ? "failed" : null)
  const [noti, setNoti] = useState(variant === "noti")
  const graphic = useRef<HTMLDivElement>(null)

  // Đi từ "Thanh toán" (pay-screen đặt cờ) → tự chuyển Loading → Loaded như Figma; mở thẳng id loading thì giữ skeleton.
  useEffect(() => {
    if (variant !== "loading") return
    let auto = false
    try {
      auto = sessionStorage.getItem(QR_AUTO_KEY) === "1"
      sessionStorage.removeItem(QR_AUTO_KEY)
    } catch {}
    if (!auto) return
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [variant])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(t)
  }, [toast])

  const save = () => {
    const svg = graphic.current?.querySelector("svg")
    if (!svg) {
      setToast("failed")
      return
    }
    const url = URL.createObjectURL(new Blob([svg.outerHTML], { type: "image/svg+xml" }))
    const a = document.createElement("a")
    a.href = url
    a.download = `VinPay-thanh-toan-khoan-vay-${REF}.svg`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setToast("saved")
  }
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "Mã QR thanh toán khoản vay", text: `Thanh toán khoản vay ${REF} • ${AMOUNT}` })
    } catch {}
  }

  return (
    <Screen header={<FlowHeader title="Chuyển khoản QR" />}>
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
        {/* Thẻ mã QR — viền brand 4, bo 28 */}
        <section
          className="flex flex-col items-center gap-[var(--vp-space-stack-md)] rounded-28 border-[4px] border-brand bg-background px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-lg)]"
          aria-label="Mã QR thanh toán khoản vay"
          aria-busy={loading || undefined}
        >
          {loading ? (
            <>
              <Skeleton width={200} height={12} />
              <Skeleton width={160} height={32} />
              <Skeleton width={220} height={220} className="rounded-16" />
            </>
          ) : (
            <>
              <p className="typo-body-s text-foreground-secondary">Thanh toán khoản vay {REF}</p>
              <p className="typo-title-xl tabular-nums text-foreground">{AMOUNT}</p>
              <div ref={graphic} className="size-[220px]">
                <QRGraphic payload={PAYLOAD} label={`Mã QR chuyển khoản ${AMOUNT}`} />
              </div>
            </>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/core-wallet/qr-pay/receive-partners.svg" alt="VinPay · VietQR · Napas 247" width={232} height={20} />
          <div className="flex gap-[var(--vp-space-inline-md)]">
            <Button variant="secondary" size="32" leftIcon={icon(Share08Icon, 16)} disabled={loading} onClick={share}>
              Chia sẻ
            </Button>
            <Button variant="secondary" size="32" leftIcon={icon(Download04Icon, 16)} disabled={loading} onClick={save}>
              Lưu về máy
            </Button>
          </div>
        </section>

        <InformMessage
          hierarchy="primary"
          icon={icon(InformationCircleIcon, 20)}
          body="Hệ thống sẽ tự động cập nhật trạng thái dư nợ sau khi xác nhận bạn chuyển khoản thành công."
        />
      </div>

      {toast && (
        <div className="absolute inset-x-0 bottom-[calc(var(--vp-space-section-break)_+_var(--vp-space-detail-gap))] z-40 px-[var(--vp-space-screen-inset)]" data-align-exempt="toast nổi đáy màn">
          <ToastBar
            type={toast === "saved" ? "success" : "error"}
            title={toast === "saved" ? "Đã thêm ảnh vào bộ sưu tập" : "Lưu ảnh xuống thất bại!"}
            onClose={() => setToast(null)}
          />
        </div>
      )}

      {noti && <PaymentNoti onClose={() => go("trang-thai-loans")} />}

      <Dialog
        open={variant === "error"}
        type="icon"
        iconType="warning"
        title="Chưa tạo được mã QR"
        description="Vui lòng thử lại hoặc chọn nguồn tiền khác."
        primaryLabel="Đã hiểu"
        onClose={() => go("quan-ly-pay")}
        footerProps={{ showSecondary: false, primaryProps: { onClick: () => go("quan-ly-pay") } }}
      />
    </Screen>
  )
}

export const qrState = (variant: QrVariant) =>
  function QrState() {
    return <QrScreen variant={variant} />
  }
