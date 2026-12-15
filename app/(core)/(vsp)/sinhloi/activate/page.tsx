"use client"

/*
 * VinPay Earn · Đăng ký VinPay Earn
 * Figma k8O71GbRiiWsL0xG0f1qSh (section 40027140:64324 › Kích hoạt)
 *   default            → 40039592:101442 (chưa tick consent, CTA disabled)
 *   ?state=checked     → 40039592:101564 (đã tick consent, CTA enabled)
 *   ?sheet=nhan-lai    → 40027140:64612 bottomSheet "Thời điểm nhận lợi nhuận" (timeline ref: Export 40027140:64676)
 * CTA "Tiếp tục" → /sinhloi/activate/hop-dong?state=loading ([Modal] Loading/v2) → Hợp đồng.
 */

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { PayoutTimeline } from "./_timeline"
import { SINHLOI_CONFIG, formatVND } from "../data"
import { EarnNav } from "./_nav"
import { useEarnName, useWalletName } from "@core-app/(vsp)/core-wallet/_brand-name"
import { useEarnServiceIcon } from "../earn-service-icon"

export default function ActivatePage() {
  return (
    <React.Suspense fallback={null}>
      <ActivateContent />
    </React.Suspense>
  )
}

const ROWS: { label: string; value: string; tone?: "success" }[] = [
  { label: "Lợi suất đến", value: `${String(SINHLOI_CONFIG.interestRate).replace(".", ",")}%/năm`, tone: "success" },
  { label: "Số dư tối đa", value: formatVND(SINHLOI_CONFIG.maxBalance) },
  { label: "Rút tiền", value: "Tức thì và miễn phí" },
]

function ActivateContent() {
  const earn = useEarnName()
  const wallet = useWalletName()
  const earnIcon = useEarnServiceIcon()
  const router = useRouter()
  const params = useSearchParams()
  const [agreed, setAgreed] = React.useState(params.get("state") === "checked")
  const [sheet, setSheet] = React.useState(params.get("sheet") === "nhan-lai")

  return (
    <div className="relative flex min-h-[100dvh] w-full max-w-[390px] flex-col bg-background text-foreground">
      <EarnNav title={`Đăng ký ${earn}`} onBack={() => router.push("/sinhloi/intro")} />

      {/* [Section] Contract info — pt 22 · px 12 · card px 10 py 14 · radius 20 */}
      <div className="px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-card-padding-spacious)]">
        <div className="flex items-center gap-[var(--vp-space-item-gap)] [border-radius:var(--vp-radius-card-medium)] bg-background px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-surface-inline-inset)] shadow-[var(--vp-elevation-earn-account)]">
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-detail-stack)]">
            <p className="truncate font-body text-[16px] leading-[24px] text-foreground-secondary">Sản phẩm tham gia</p>
            <p className="font-title text-[20px] font-medium leading-[24px] tracking-[-0.1px] text-foreground">{earn}</p>
          </div>
          <img src={earnIcon /* Huy 10/12: icon dịch vụ Sinh lời theo brand (VinClub xu mới, GSM icon cũ) */} alt="" width={79} height={79} decoding="async" className="shrink-0" />{/* user 01/12 "sai icon, con heo chưa đổi": heo → biểu đồ + đồng xu (cùng bộ SL-intro / thẻ Ví Sinh lời), màu xanh như heo cũ */}
        </div>
      </div>

      {/* Section content — title pt 24 pb 12 · px 22 · itemList 44 */}
      <section>
        <h2 className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-md)] pt-[var(--vp-space-section-gap)] font-title text-[16px] font-semibold leading-[24px] text-foreground">
          Tóm tắt sản phẩm
        </h2>
        <div className="px-[var(--vp-space-screen-inset)]">
          {ROWS.map((r, i) => {
            const row = (
              <>
                <span className="truncate font-body text-[14px] leading-[20px] text-foreground">{r.label}</span>
                <span
                  className={`flex-1 truncate text-right font-title text-[16px] font-semibold leading-[24px] ${r.tone === "success" ? "text-foreground-success" : "text-foreground"}`}
                >
                  {r.value}
                </span>
              </>
            )
            return i === 0 ? (
              <button
                key={r.label}
                type="button"
                onClick={() => setSheet(true)}
                className="flex h-[44px] w-full items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)] text-left"
              >
                {row}
              </button>
            ) : (
              <div key={r.label} className="flex h-[44px] items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]">
                {row}
              </div>
            )
          })}
        </div>
      </section>

      {/* [VSP] Section v2 — py 16 · slot px 12 · teal-subtle note */}
      <div className="px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-lg)]">
        {/* user 02/12 "phải đồng bộ với bên onboarding": cùng khung lưu ý của màn Giới thiệu (earn-onboarding informMessage) — nền trắng viền mảnh, body-xs. */}
        <div className="rounded-[var(--vp-radius-list-group)] bg-background p-[var(--vp-space-card-padding-compact)] shadow-[inset_0_0_0_1px_var(--border)]">
          <p className="typo-body-xs text-foreground-secondary">
            {wallet} tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức {wallet} xử lý dữ liệu cá nhân, vui lòng truy cập{" "}
            <Link href="/sinhloi/activate/chinh-sach" className="font-medium text-foreground-info">
              Chính Sách Bảo Vệ Dữ Liệu Cá Nhân
            </Link>
            .
          </p>
        </div>
      </div>

      {/* fixedBottom — (user 02/12 "remove divider": bỏ đường kẻ) gap 4 · T&C px 22 py 8 · CTA pt 12 pb 16 · home indicator */}
      <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] pt-0" style={{ paddingInline: 0 }}>
        <label className="mt-[var(--vp-space-stack-xs)] flex items-start gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-sm)]">
          <Checkbox
            checked={agreed}
            onChange={setAgreed}
            aria-label="Đồng ý chia sẻ dữ liệu cá nhân"
            className={`mt-[var(--vp-space-2)] ${agreed ? "" : "border-border-bold"}`}
          />
          <span className="flex-1 font-body text-[12px] leading-[20px] text-foreground-secondary">
            Tôi xác nhận đồng ý cho {wallet} chia sẻ dữ liệu cá nhân của tôi cho WealthNet để đăng ký, sử dụng sản phẩm {earn} theo{" "}
            <Link href="/sinhloi/activate/chinh-sach" className="font-medium text-foreground-info">
              Danh Sách Dữ Liệu
            </Link>{" "}
            của WealthNet.
          </span>
        </label>
        <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)]">
          <Button
            variant="primary"
            className="w-full"
            disabled={!agreed}
            onClick={() => router.push("/sinhloi/activate/hop-dong?state=loading")}
          >
            Tiếp tục
          </Button>
        </div>
      </FixedBottom>

      <BottomSheet
        open={sheet}
        onClose={() => setSheet(false)}
        className="bg-background-muted"
        title="Thời điểm nhận lợi nhuận"
        onBack={() => setSheet(false)}
        closeIcon="x"
      >
        <PayoutTimeline />
        <div className="-mx-[var(--vp-space-item-gap)] bg-background px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)]">
          <Button variant="primary" className="w-full" onClick={() => setSheet(false)}>
            Đóng
          </Button>
        </div>
      </BottomSheet>
    </div>
  )
}
