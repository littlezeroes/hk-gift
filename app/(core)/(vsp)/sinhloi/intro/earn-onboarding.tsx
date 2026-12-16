"use client"


/*
 * VinPay Earn onboarding — Figma k8O71GbRiiWsL0xG0f1qSh · 40055979:28992 (= 40027285:174254, identical copy).
 * 390×1377 long scroll: Header → hero + USP card → chart → FAQ → disclosure → FixedBottom.
 * `product="home"` (Driver Care "Ví mua nhà") swaps name/hero/sub and keeps the Driver Care routing.
 */

import { returnToWallet } from "../host-return"
import { useEffect, useState, type CSSProperties } from "react"
import "@vsp/design-system/components/ui/earn-onboarding.css"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { useDC } from "@core-app/driver-care/_ui"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { IcChevronRight } from "./_icons"
import { EarnSheet, SheetLai } from "./_sheet"
import { PayoutTimeline } from "../activate/_timeline"
import { useBrandWalletText as useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"
import { EARN_SERVICE_ICON } from "../earn-service-icon"
import { useBrand } from "@core/components/providers/brand-provider"
import { EarnWelcome } from "./earn-welcome"

/* Huy 10/12 "animation cho sinh lời giống onboarding": copy màn chào động — chỉ dùng câu đã có trong app (QA 10/12 RE-05):
   video Kích hoạt ví ("Tiền nhàn rỗi tự sinh lời mỗi ngày"), màn Giới thiệu (tiêu đề, dòng phụ, "Cung cấp bởi WealthNet"), thẻ Sinh lời ở Tiện ích ("Vừa chi tiêu vừa sinh lời"), reminder "Bật Sinh lời".
   Chương cuối là lời mời — trình đọc màn hình đọc chương này. */
const WELCOME_COPY = {
  chapters: [
    { title: "Tiền nhàn rỗi tự sinh lời mỗi ngày", sub: "Tối ưu tiền nhàn rỗi để tạo lợi nhuận" },
    { title: "Cơ hội sinh lời đến 5,75%/năm", sub: "Tỷ suất lợi nhuận có thể thay đổi theo từng thời kỳ" },
    { title: "Vừa chi tiêu vừa sinh lời", sub: "Cung cấp bởi WealthNet" },
  ],
  cta: "Bật Sinh lời",
} as const

const I = "/sinhloi/intro/"
const PRODUCT = {
  earn: { name: "VinPay Earn", hero: I + "hero.webp", sub: "Tối ưu tiền nhàn rỗi để tạo lợi nhuận" },
  home: { name: "Ví mua nhà", hero: driverAsset("/driver-care/noxh/vi-mua-nha-hero.png")!, sub: "Tích lũy mỗi tháng để sớm có nhà" },
} as const

/* Figma renders these layers in Inter even in the GreenSM mode (font fallback 'Inter:*' in the layer styles) — matched 1:1. */
const INTER = "font-[family-name:var(--font-inter)]"

const TIMING_TITLE = "Thời điểm nhận lợi nhuận"

export function EarnOnboarding({ product = "earn" }: { product?: keyof typeof PRODUCT }) {
  const bt = useBrandText()
  const P = { ...PRODUCT[product], name: bt(PRODUCT[product].name) }
  const router = useRouter()
  const sp = useSearchParams()
  const { href, lv } = useDC()
  const [timing, setTiming] = useState(false)
  const [formula, setFormula] = useState(sp.get("sheet") === "lai")
  /* ?welcome=1 (Ví mở Sinh lời khi chưa bật): màn chào động trước; Bật Sinh lời → trang Giới thiệu này (đọc lợi suất, điều khoản rồi Tiếp tục đăng ký), X → về Ví. */
  const [welcome, setWelcome] = useState(product === "earn" && sp.get("welcome") === "1")
  const [brand] = useBrand()
  /* GSM: phần đầu nền teal tối → xin khung host (Home) status bar chữ trắng khi màn này hiện (cùng cách màn quét QR). */
  const gsmEarn = brand === "gsm" && product === "earn"
  /* ?peek=x,y,w,r: vị trí thẻ Sinh lời trên ví lúc bấm (ví GSM gửi) → thẻ đầu màn đặt đúng chỗ đó (CSS globals, chỉ GSM). */
  /* ?peekWait=1: khung tải sẵn trong ví GSM (ẩn) — báo sẵn sàng, nhận vị trí thẻ qua postMessage lúc mở (không tải lại trang) */
  const [peekMsg, setPeekMsg] = useState<number[] | null>(null)
  useEffect(() => {
    if (sp.get("peekWait") !== "1" || window.parent === window) return
    const target = document.referrer ? new URL(document.referrer).origin : window.location.origin
    const on = (e: MessageEvent) => { if (e.source === window.parent && e.data?.type === "vsp:earn-peek" && Array.isArray(e.data.peek)) { setPeekMsg(e.data.peek.map(Number)); window.parent.postMessage({ type: "vsp:status-ink", light: true }, target) } }
    window.addEventListener("message", on)
    window.parent.postMessage({ type: "vsp:earn-intro-ready" }, target)
    return () => window.removeEventListener("message", on)
  }, [sp])
  /* đã vẽ thẻ đúng chỗ → báo ví hiện lớp này (sau 2 khung hình để chắc đã vẽ) */
  useEffect(() => { if (!peekMsg) return; const target = document.referrer ? new URL(document.referrer).origin : window.location.origin; let f2 = 0; const f1 = requestAnimationFrame(() => { f2 = requestAnimationFrame(() => window.parent.postMessage({ type: "vsp:earn-peek-applied" }, target)) }); return () => { cancelAnimationFrame(f1); cancelAnimationFrame(f2) } }, [peekMsg])
  const peek = peekMsg ?? (sp.get("peek") ?? "").split(",").map(Number)
  const peekStyle = peek.length >= 4 && peek.every(Number.isFinite) ? { "--peek-x": `${peek[0]}px`, "--peek-y": `${peek[1]}px`, "--peek-w": `${peek[2]}px`, "--peek-r": `${peek[3]}px`, ...(peek[4] ? { "--earn-peek-h": `${peek[4]}px` } : {}) } as CSSProperties : undefined
  const darkHead = gsmEarn && !welcome
  useEffect(() => {
    if (!darkHead || window.parent === window) return
    const target = document.referrer ? new URL(document.referrer).origin : window.location.origin
    window.parent.postMessage({ type: "vsp:status-ink", light: true }, target)
    return () => window.parent.postMessage({ type: "vsp:status-ink", light: false }, target)
  }, [darkHead])

  /* Sinhloi flow keeps ?brand; Driver Care keeps its own params via useDC().href */
  const go = (path: string) => {
    const brand = sp.get("brand")
    router.push(brand ? `${path}?brand=${brand}` : path)
  }
  const back = () => product === "home" ? router.push(href("/driver-care/opt/h4")) : returnToWallet(false) ? undefined : go("/sinhloi/entry/home")
  const next = () => product === "home"
    ? router.push(href(lv === "l0" ? "/driver-care/activate" : lv === "l1" ? "/driver-care/ekyc" : "/sinhloi/activate", { from: "saving" }))
    : go("/sinhloi/activate")

  if (welcome) return <EarnWelcome copy={WELCOME_COPY} gsm={brand === "gsm"} onStart={() => setWelcome(false)} onClose={back} />

  return (
    <main style={peekStyle} data-flow-preview-height="1377" data-earn-onboarding data-earn-tone={product === "earn" ? "light" : undefined} className="relative isolate mx-auto min-h-dvh w-full max-w-[390px] bg-background pb-[calc(var(--vp-layout-clearance-action-spacious)_+_var(--vp-space-stack-xl))] text-foreground">
      {/* BG — Figma 240px gradient */}
      <div aria-hidden data-earn-hero-bg className="absolute inset-x-0 top-0 -z-10 h-[240px] bg-[linear-gradient(var(--earn-hero-start),var(--earn-hero-middle)_70.865%,transparent)]" />{/* GSM: CSS globals :root[data-brand=gsm] [data-earn-onboarding] đổi nền đầu thành chất liệu thẻ Sinh lời GSM (Huy 15/12 "trong đây làm sao phù hợp với cái thẻ đi") */}
      <Header hostTypography title={gsmEarn ? "Kích hoạt Sinh lời" /* Huy 15/12 "title là … Kích hoạt Sinh Lời" (GSM) */ : undefined} background={false} textTheme={brand === "gsm" && product === "earn" ? "white" : "default"} leading={<WalletIconButton icon="back" label="Quay lại" tone={brand === "gsm" && product === "earn" ? "white" : "inherit"} onClick={back} />} />{/* user 03/12 "màn giới thiệu mất status bar": nhánh onBack của Header không vẽ status bar → dùng pattern leading chuẩn */}

      <div data-earn-sheet className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
        {/* Brand quyết bằng CSS theo <html data-brand> (gắn trước lần vẽ đầu ở app/(core)/layout.tsx), không theo state React → mở từ ví không chớp bản VinPay rồi mới sang GSM. */}
        {/* Huy 15/12 "hay làm cái sheet show cái thẻ ở trên … 1 bên, icon 1 bên, cái thẻ với cùng background": GSM — nền ví Aurora phía sau, nội dung là sheet trắng,
            đầu sheet là thẻ cùng chất liệu thẻ Sinh lời trên ví: chữ bên trái, icon bên phải (CSS globals :root[data-brand=gsm] [data-earn-onboarding]). */}
        {product === "earn" ? <span className="earn-hero-art">{/* user 01/12 (SL-intro) "Con heo đổi thành chart và đồng xu cùng style": biểu đồ kính + đồng xu vàng (cùng bộ 3D kính tx-earn-profit) */}<img data-earn-art="vsp" src={EARN_SERVICE_ICON /* Huy 10/12: VinClub dùng icon dịch vụ Sinh lời mới (xu + mũi tên) như Đăng ký, biên lai, Tiện ích */} alt="" width={96} height={96} /><img data-earn-art="gsm" src={"/vinclub-visual/service-icons-v2/gsm/earn.png" /* Huy 15/12 "nó là của GSM": icon Sinh lời gốc GSM */} alt="" width={96} height={96} /></span> : <img src={P.hero} alt={P.name} width={82} height={82} decoding="async" fetchPriority="high" className="size-[82px] object-cover" />}

        {/* Summary */}
        <div className="flex w-[370px] max-w-[calc(100%+20px)] flex-col items-center gap-[var(--vp-space-stack-lg)]">
          <div data-earn-hero-card={product === "earn" || undefined} className="flex w-full flex-col items-center gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding-compact)] text-center">
            {<h2 data-earn-name className={`text-[20px] font-semibold leading-[24px] tracking-[-0.02px] ${INTER}`}>{P.name}</h2>/* Huy 15/12 "bỏ chữ Sinh lời" (GSM) */}
            <h1 className="typo-title-l">Cơ hội sinh lời<br /><span data-earn-rate className="text-foreground-success" /* user 02/12: lãi suất màu xanh lá */>đến 5,75%/năm*</span></h1>
            <p className="typo-body-s w-full pb-[var(--vp-space-stack-sm)]">{P.sub}</p>
            <div className="flex items-center gap-[var(--vp-space-inline-md)]">
              <span className="typo-body-xs text-foreground-tertiary">Cung cấp bởi</span>
              <img data-earn-provider src={I + "wealthnet-provider.webp"} alt="WealthNet" width={76} height={20} decoding="async" className="h-[20px] w-[76px]" />
            </div>
            {product === "earn" && <img data-earn-hero-icon src="/sinhloi/intro/gsm/hero-earn.webp" /* Huy 16/12 "bỏ xanh lá đi gen lại": chồng xu mũi tên teal */ alt="" width={88} height={88} />}
          </div>

          {/* USP card */}
          <div className="flex w-full justify-center rounded-[var(--earn-benefits-radius)] bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] shadow-[inset_-1px_1px_0_var(--earn-benefits-outline),var(--earn-benefits-shadow)]">
            {[
              { src: "usp-safe", label: <>An toàn &amp;<br />bảo đảm</>, px: "px-[var(--vp-space-card-padding-compact)]" },
              { src: "usp-rate", label: <>Lãi suất<br />Cạnh tranh</>, px: "px-[var(--vp-space-card-padding-compact)]" },
              { src: "usp-withdraw", label: <>Rút tiền<br />24/7</>, px: "px-[var(--vp-space-surface-block-inset)]" },
            ].map((u) => (
              <div key={u.src} className={`flex h-[108px] min-w-0 flex-1 -translate-x-[0.5px] flex-col items-center gap-[var(--vp-space-stack-xs)] ${u.px}`}>
                <span className="earn-benefit-art" aria-hidden>
                  <img data-earn-art="vsp" src={`/sinhloi/intro/${u.src}.webp` /* review SL-intro 41ee894e (PO 02/12 "các icon này ko tốt như bản cũ"): bỏ bộ v3 giản lược, về bộ chi tiết cùng bố cục bản GSM (khiên + người, mũi tên + tiền, đồng hồ + vòng) */} alt="" width={64} height={64} decoding="async" />
                  <img data-earn-art="gsm" src={`/sinhloi/intro/gsm/${u.src}.webp` /* GSM: đúng bộ icon lợi ích của bản GSM đang chạy */} alt="" width={64} height={64} decoding="async" />
                </span>
                <p className="typo-title-xs-subtle w-full text-center">{u.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chart — "Thảnh thơi nhận lợi nhuận". Review SL-intro 1b3b0641 (20/11) "bug": thẻ này hẹp hơn thẻ 3 lợi ích bên trên và
            khối thông tin bên dưới (lệch mép trái/phải) → cùng bề ngang 370 với hai thẻ kia. */}
        <section aria-label="So sánh cơ hội sinh lời" className="relative w-[370px] max-w-[calc(100%+20px)] overflow-hidden rounded-[var(--earn-chart-radius)] bg-[var(--earn-chart-bg)] px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xl)] shadow-[inset_0_0_0_1px_var(--border),var(--earn-chart-shadow)] backdrop-blur-[12px]">
          <div className="h-[64px]">
            <h2 className="typo-title-m tracking-[-0.018px]">Thảnh thơi nhận lợi nhuận</h2>
            <p className="typo-body-s mt-[var(--vp-space-stack-sm)]">Hãy để {P.name} giúp bạn sinh lời tối đa</p>
          </div>
          <div className="relative flex h-[207px] items-end">
            <div className="flex min-w-0 flex-1 flex-col items-center gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-screen-inset)]">
              <strong className={`typo-title-s text-foreground-secondary ${INTER}`}>0%</strong>
              <div className="h-[3px] w-full rounded-t-[var(--vp-radius-input)] bg-tertiary" />
              <div className="flex w-full flex-col items-center text-center">
                <strong className="typo-title-s w-full truncate">Chưa đăng ký</strong>
                <span className={`typo-body-s text-foreground-secondary ${INTER}`}>{P.name}</span>
              </div>
            </div>
            <div className="flex h-[207px] min-w-0 flex-1 flex-col items-center justify-end gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-screen-inset)]">
              <div className="flex items-baseline justify-center gap-[var(--vp-space-inline-xs)] whitespace-nowrap">
                <span className={`typo-body-xs text-foreground-secondary ${INTER}`}>đến</span>
                <strong className={`typo-title-s text-foreground-success ${INTER}`}>5,75%/năm</strong>
              </div>
              <div className="h-[113px] w-full rounded-t-[var(--vp-radius-input)] bg-[linear-gradient(var(--foreground-success),transparent)]" />
              <div className="flex w-full flex-col items-center text-center">
                <strong className="typo-title-s w-full truncate">Đã đăng ký</strong>
                <span className={`typo-body-s text-foreground-secondary ${INTER}`}>{P.name}</span>
              </div>
            </div>
            {/* Vector 2 — dashed baseline 6/6, round caps */}
            <span aria-hidden className="absolute bottom-[52px] left-1/2 h-px w-[334px] -translate-x-1/2 bg-[linear-gradient(to_right,var(--foreground-brand)_6px,transparent_6px)] bg-[length:11.93px_1px] bg-[position:-2.93px_0] bg-repeat-x" />
          </div>
        </section>

        {/* [VSP] divider — dash 4/4 */}
        <div aria-hidden className="h-px w-full bg-[linear-gradient(to_right,var(--tertiary)_4.5px,transparent_4.5px)] bg-[length:7.95px_1px] bg-[position:6px_0] bg-repeat-x" />

        {/* FAQ */}
        <div className="w-full pb-[var(--vp-space-detail-gap)]">
          {/* user 02/12 "check lại figma": Figma màn Giới thiệu (40055979:28992) có dòng Công thức tính lợi nhuận cho cả Sinh lời */}<button type="button" onClick={() => setFormula(true)} className="flex h-[48px] w-full items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-input)] py-[var(--vp-space-stack-md)] text-left"><span className={`typo-title-s-subtle flex-1 ${INTER}`}>Công thức tính lợi nhuận</span><span className="flex w-[24px] justify-end text-foreground-tertiary"><IcChevronRight /></span></button>
          <button type="button" onClick={() => setTiming(true)} className="flex h-[48px] w-full items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-input)] py-[var(--vp-space-stack-md)] text-left">
            <span className={`typo-title-s-subtle flex-1 whitespace-nowrap ${INTER}`}>{TIMING_TITLE}</span>
            <span className="flex w-[24px] justify-end text-foreground-tertiary"><IcChevronRight /></span>
          </button>
        </div>

        {/* [VSP] informMessage */}
        <aside className="w-[370px] max-w-[calc(100%+20px)] pb-[var(--vp-space-stack-lg)]">
          <div className="flex h-[232px] flex-col justify-center gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-list-group)] bg-background p-[var(--vp-space-card-padding-compact)] shadow-[inset_0_0_0_1px_var(--border)]">
            <p className="typo-body-xs text-foreground-secondary">{P.name} là sản phẩm tài chính được cung cấp bởi Công ty Cổ phần WealthNet, giúp Khách hàng góp vốn hợp tác kinh doanh với WealthNet trên nền tảng Ứng dụng <span className="whitespace-nowrap">{bt("VinPay")}</span>. Số tiền góp vốn đầu tư do Khách hàng chuyển vào tài khoản {P.name} sẽ được ủy thác đầu tư cho Công ty Cổ phần Quản lý Quỹ Kỹ thương và được lưu ký tại Ngân hàng TMCP Kỹ Thương Việt Nam. Để làm rõ, {P.name} là hoạt động đầu tư linh hoạt, không phải tiền gửi tiết kiệm.</p>
            <div className="flex items-center justify-center gap-[var(--vp-space-item-gap)]">
              <img src={I + "wealthnet.webp"} alt="WealthNet" width={66} height={16} loading="lazy" decoding="async" className="h-[16px] w-[66px]" />
              <img src={I + "techcom-capital.webp"} alt="Techcom Capital" width={108} height={16} loading="lazy" decoding="async" className="h-[16px] w-[108px]" />
            </div>
          </div>
        </aside>
      </div>

      <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-[var(--vp-space-screen-inset)] pt-0">
        <p className={`typo-caption-m-subtle pt-[var(--vp-space-card-padding-compact)] text-foreground-secondary ${INTER}`}>(*) Tỷ suất lợi nhuận có thể thay đổi theo từng thời kỳ.</p>
        <Button variant="primary" className="mt-[var(--vp-space-stack-md)] w-full" onClick={next}>Tiếp tục</Button>
      </FixedBottom>

      <SheetLai open={formula} onClose={() => setFormula(false)} />
      <EarnSheet open={timing} title={TIMING_TITLE} onClose={() => setTiming(false)}>
        <PayoutTimeline className="-my-[var(--vp-space-stack-lg)]" />
      </EarnSheet>
    </main>
  )
}
