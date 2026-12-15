"use client"

import { goEarnHome } from "../earn-home"
import { returnToWallet } from "../host-return"
import { illustrationVisualUrl, gsmIllustrationVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual"
import { useEffect, useState } from "react"

/*
 * VinPay Earn · Kết quả kích hoạt
 * Figma k8O71GbRiiWsL0xG0f1qSh
 *   ?state=success (default) → 40027140:64822 "[Screen] Ket qua kich hoat"
 *   ?state=failed            → 40027140:64824 "[VSP] Status Screen" (thất bại)
 *   ?state=processing        → 40027140:64825 "[VSP] Status Screen" (đang xử lý · note 40027140:64827)
 */

import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { SINHLOI_CONFIG } from "../data"
import s from "./result.module.css"
import { useEarnServiceIcon } from "../earn-service-icon"
import { useEarnName, useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"

type State = "success" | "failed" | "processing"

const STATUS: Record<Exclude<State, "success">, { img: string; title: React.ReactNode; desc: string }> = {
  failed: {
    img: illustrationVisualUrl("bank-link-failed"),
    title: "Đăng ký thất bại", /* tên sản phẩm theo brand: dựng ở render */
    desc: "Vui lòng thử lại hoặc liên hệ CSKH.", /* Huy 10/12 "bug tùm lum": bỏ chữ giữ chỗ "Description theo từng case lỗi…"; dùng câu lỗi chung của kết quả Nạp/Rút Sinh lời đến khi đối tác có mã lỗi */
  },
  processing: {
    img: illustrationVisualUrl("contract-pending"),
    title: "Đang xử lý yêu cầu",
    desc: "Bạn sẽ nhận được thông báo khi có kết quả đăng ký VinPay Earn",
  },
}

export default function ResultActivatePage() {
  const earn = useEarnName()
  const earnIcon = useEarnServiceIcon()
  const bt = useBrandText()
  const router = useRouter()
  const params = useSearchParams()
  const raw = params.get("state")
  const state: State = raw === "failed" || raw === "processing" ? raw : "success"
  const brand = params.get("brand")
  /* user 30/11 "chưa đổi theo theme GSM": hình trạng thái lấy bộ GSM khi brand GSM (query hoặc html[data-brand] còn giữ sau điều hướng) */
  const [gsm, setGsm] = useState(brand === "gsm")
  useEffect(() => { setGsm(brand === "gsm" || document.documentElement.dataset.brand === "gsm") }, [brand])
  const statusImg = (st: Exclude<State, "success">) => gsm ? gsmIllustrationVisualUrl(st === "failed" ? "bank-link-failed" : "contract-pending") : STATUS[st].img
  const go = (path: string) => router.push(brand ? `${path}${path.includes("?") ? "&" : "?"}brand=${brand}` : path)

  return (
    <div className="relative w-full max-w-[390px] min-h-dvh mx-auto bg-background text-foreground flex flex-col">
      <Header hostTypography showStatusBar className={s.header} />

      {state === "success" ? (
        /* Figma 2569:33580 — top 101, px-32, gap-32 */
        <main className="mt-[var(--vp-space-detail-gap)] flex flex-col items-center gap-[var(--vp-space-section-group-gap)] px-[var(--vp-space-section-group-gap)] pb-[var(--vp-layout-clearance-stacked-actions)]">
          <div className="relative flex size-[200px] shrink-0 items-center justify-center" aria-hidden="true">
            <img src={earnIcon} /* Huy 10/12: icon dịch vụ theo brand (VinClub xu mới, GSM icon cũ) · user 01/12 "con heo chưa đổi": heo → biểu đồ + đồng xu + mũi tên xanh như heo cũ */ alt="" width={160} height={160} decoding="async" fetchPriority="high" className="size-[160px] object-contain" />
            <img className="absolute bottom-[var(--vp-space-stack-lg)] right-[var(--vp-space-stack-lg)] size-[52px] object-contain" src="/sinhloi/intro/earn-check-3d-v1.png" width={52} height={52} alt="" />
          </div>
          <div className="w-[346px] shrink-0 flex flex-col gap-[var(--vp-space-section-group-gap)]">
            <div className="flex flex-col gap-[var(--vp-space-item-gap-compact)] text-center">
              <h1 className="typo-title-l">Đăng ký {earn}<br />thành công</h1>
              <p className="typo-body-m">Bạn có thể nạp tiền ngay hôm nay để bắt đầu sinh lời</p>
            </div>
            <div className="flex flex-col">
              <div className="h-[44px] py-[var(--vp-space-stack-sm)] flex items-center justify-between gap-[var(--vp-space-inline-lg)]">
                <span className="typo-body-s">Lợi suất đến</span>
                <span className="typo-title-s text-foreground-success">5,75%/năm</span>
              </div>
              <div className="h-[44px] py-[var(--vp-space-stack-sm)] flex items-center justify-between gap-[var(--vp-space-inline-lg)]">
                <span className="typo-body-m">Số dư tối đa</span>
                <span className="typo-title-s">{SINHLOI_CONFIG.maxBalance.toLocaleString("vi-VN")}đ</span>
              </div>
            </div>
          </div>
        </main>
      ) : (
        /* [VSP] Status Screen — container px-32 gap-40, centred between header & fixedBottom.
           Figma failed header = 54px (status bar only) vs 100px here → pb-[46px] keeps the same centre. */
        <main className={`flex-1 flex flex-col items-center justify-center gap-[var(--vp-space-section-break)] px-[var(--vp-space-section-group-gap)] ${state === "failed" ? "pb-[calc(3_*_var(--vp-space-section-break-spacious))]" : "pb-[calc(2_*_var(--vp-space-section-break-spacious)_+_var(--vp-space-detail-gap))]"}`}>
          <img
            src={statusImg(state)}
            alt=""
            width={150}
            height={150}
            decoding="async"
            fetchPriority="high"
            className="size-[150px] shrink-0 object-contain"
          />
          <div className="w-full flex flex-col gap-[var(--vp-space-item-gap-compact)] text-center">
            <h1 className="typo-title-l">{state === "failed" ? <>Đăng ký {earn}<br />thất bại</> : STATUS[state].title}</h1>
            <p className="typo-body-m">{bt(STATUS[state].desc)}</p>
          </div>
        </main>
      )}

      {/* fixedBottom — CTA px-22 pt-12 pb-16 + Home Indicator Bar */}
      <FixedBottom showHomeIndicator className="left-1/2 right-auto -translate-x-1/2 w-full max-w-[390px] px-[var(--vp-space-screen-inset)]">
        <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
          {state === "success" ? (
            <>
              <Button variant="primary" className="w-full h-[48px]" onClick={() => go("/sinhloi/deposit-withdraw")}>
                Nạp tiền ngay
              </Button>
              <Button variant="secondary" className="w-full h-[48px]" onClick={() => goEarnHome(go)}>
                Xem chi tiết {earn}
              </Button>
            </>
          ) : (
            <Button variant="primary" className="w-full h-[48px]" onClick={() => returnToWallet(false) || go("/sinhloi/entry/home")}>
              Về trang chủ
            </Button>
          )}
        </div>
      </FixedBottom>
    </div>
  )
}
