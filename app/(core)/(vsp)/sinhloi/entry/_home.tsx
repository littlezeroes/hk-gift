"use client"

/* GSM app home with the VinPay Earn entry points.
 *   Figma 40045502:240748 — "home" (chưa kích hoạt: hero VinPay Earn banner)
 *   Figma 40045502:240749 — "home" (đã có số dư: balance + VSE / VSPL cards)
 * Host-app (GreenSM) chrome is not a VSP DS component — rebuilt 1:1 from Figma geometry with tokens.
 * Backgrounds (teal ray + white glow) are flattened into webp from the Figma layers. */
import Link from "next/link"
import { useRouter } from "@registry/lib/preview-navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { Add01Icon, ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { StatusBar } from "./_chrome"
import { useEarnName } from "@core-app/(vsp)/core-wallet/_brand-name"

const A = "/sinhloi/entry"

type Props = { active?: boolean; earnHref: string }

export function EntryHome({ active = false, earnHref }: Props) {
  const earn = useEarnName()
  const router = useRouter()
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-[390px] overflow-x-clip bg-background text-foreground">
      {/* Background (Figma "plus_default" / "background" layers) */}
      <img
        src={active ? `${A}/home-active-bg.webp` : `${A}/home-bg.webp`}
        alt=""
        width={390}
        height={active ? 480 : 844}
        decoding="async"
        fetchPriority="high"
        className={cn("pointer-events-none absolute left-0 top-0 w-[390px] select-none", active ? "h-[480px]" : "h-[844px]")}
      />

      <div className="relative flex w-full flex-col pb-[var(--vp-layout-clearance-action)]">
        {/* [VSP] Header — status 44 + nav 56, transparent on hero */}
        <header className="relative w-full">
          <StatusBar tone="light" />
          <div className="relative flex h-[56px] items-center gap-[var(--vp-space-inline-md)] pl-[var(--vp-space-inline-sm)] pr-[var(--vp-space-card-padding)]">
            <button
              type="button"
              aria-label="Quay lại"
              onClick={() => router.push(`${A}/services`)}
              className="flex size-[44px] items-center justify-center rounded-full text-inverse-foreground"
            >
              <HugeiconsIcon icon={ArrowLeft02Icon} size={24} strokeWidth={1.5} />
            </button>
            <div className="h-[40px] flex-1" />
            <span className="relative flex size-[36px] items-center justify-center">
              <span aria-hidden="true" className="absolute inset-0 rounded-full border border-inverse-foreground/30 bg-inverse/10 backdrop-blur-[4px]" />
              <img src={`${A}/ic-bell.svg`} alt="Thông báo" width={20} height={22} className="relative h-[22px] w-[19.5px]" />
              <span className="absolute left-[28px] top-[2px] flex h-[16px] w-[22px] z-[1] -translate-x-1/2 items-center justify-center whitespace-nowrap rounded-full bg-danger font-[family-name:var(--font-inter)] text-[10px] font-bold leading-[12px] text-danger-foreground">9+</span>
            </span>
            <span className="flex size-[36px] items-center justify-center rounded-full border border-inverse-foreground/30 bg-inverse/10 backdrop-blur-[4px]">
              <img src={`${A}/ic-user.svg`} alt="Tài khoản" width={20} height={22} className="h-[21.5px] w-[19.5px]" />
            </span>
          </div>
          <p className="absolute left-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-item-gap-compact))] top-[59.5px] w-[274px] text-center font-title text-[16px] font-semibold leading-[24px] text-inverse-foreground">VinPay</p>
        </header>

        {active ? <BalanceBlock earnHref={earnHref} /> : <HeroBanner earnHref={earnHref} />}

        {/* [VSP] Section v2 — Reminder stack (Smart OTP) */}
        <section aria-label="Nhắc nhở" className={cn("px-[var(--vp-space-card-padding-compact)]", active ? "flex h-[120px] flex-col justify-end" : "pt-[var(--vp-space-section-gap)]")}>
          <div className="grid w-full">
            <div className="col-start-1 row-start-1 justify-self-center h-[56px] w-[91.06%] rounded-[var(--vp-radius-card-medium)] bg-background opacity-60 shadow-[0_-2px_8px_0_color-mix(in_srgb,var(--inverse)_10%,transparent)]" />
            <div className="col-start-1 row-start-1 justify-self-center mt-[var(--vp-space-item-gap-compact)] h-[70px] w-[95.54%] rounded-[var(--vp-radius-card-medium)] border border-border-secondary bg-background opacity-40 shadow-[0_-2px_8px_0_color-mix(in_srgb,var(--inverse)_20%,transparent)]" />
            <div className="relative col-start-1 row-start-1 mt-[var(--vp-space-stack-xl)] flex w-full items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-card-medium)] border border-border-secondary bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-inline-inset)]">
              <img src={`${A}/smart-otp.webp`} alt="" width={44} height={44} decoding="async" className="size-[44px] shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)]">
                <p className="font-title text-[14px] font-semibold leading-[20px] text-foreground">Kích hoạt Smart OTP</p>
                <p className="typo-body-s text-foreground-secondary">Để xác thực giao dịch</p>
              </div>
              <span className="flex max-h-[32px] items-center justify-center rounded-8 border border-foreground/10 bg-foreground/80 p-[var(--vp-space-detail-stack)] font-title text-[14px] font-medium leading-[20px] tracking-[-0.28px] text-sub-primary">Kích hoạt ngay</span>
            </div>
          </div>
        </section>

        {/* Sheet — "Dành cho bạn" + "Khám phá thêm" */}
        <div className="flex w-full flex-col overflow-clip rounded-t-28">
          <section aria-labelledby="for-you" className={cn("flex flex-col gap-[var(--vp-space-stack-md)]", active ? "py-[var(--vp-space-section-group-gap)]" : "py-[var(--vp-space-section-gap)]")}>
            <h2 id="for-you" className="px-[var(--vp-space-screen-inset)] typo-title-m text-foreground">Dành cho bạn</h2>
            <div className="flex gap-[var(--vp-space-inline-lg)] overflow-x-auto px-[var(--vp-space-surface-block-inset)] [scrollbar-width:none]">
              <PromoCard tone="bg-brand/30" title="Quét QR, thanh toán mọi nơi" titleW="w-[125px]">
                <img src={`${A}/promo-qr.webp`} alt="" width={120} height={94} loading="lazy" decoding="async" className="absolute left-[12.83px] top-[86px] h-[94.27px] w-[120.17px]" />
              </PromoCard>
              <Link href={earnHref} aria-label={`Sinh lời mỗi ngày — ${earn}`} className="shrink-0">
                <PromoCard tone="bg-brand-secondary/18" title="Sinh lời mỗi ngày Chi tiêu linh hoạt" titleW="w-[100px]">
                  <img src={`${A}/promo-earn.webp`} alt="" width={107} height={93} loading="lazy" decoding="async" className="absolute left-[12px] top-[74px] h-[92.85px] w-[107px] object-cover" />
                </PromoCard>
              </Link>
              <PromoCard tone="bg-info/20" title="Tín dụng VinPay, ưu đãi độc quyền" titleW="w-[100px]">
                <img src={`${A}/promo-credit.webp`} alt="" width={121} height={86} loading="lazy" decoding="async" className="absolute left-[9.5px] top-[97px] h-[86px] w-[121px] object-cover" />
                <img src={`${A}/promo-credit-flare.svg`} alt="" width={26} height={16} loading="lazy" className="absolute left-[61px] top-[137px] h-[15.86px] w-[25.71px]" />
              </PromoCard>
              <PromoCard tone="bg-info/20" title="Đặt xe với Tín dụng VinPay ngay" titleW="w-[125px]">
                <span className="absolute left-[9.5px] top-[calc(var(--vp-space-section-display-gap)_+_var(--vp-space-stack-lg))] h-[86px] w-[121px] overflow-hidden">
                  <img src={`${A}/promo-ride.webp`} alt="" width={112} height={112} loading="lazy" decoding="async" className="absolute left-[3.72%] top-[-15.12%] h-[130.23%] w-[92.56%] max-w-none" />
                </span>
              </PromoCard>
              <PromoCard tone="bg-info/20" title="Đặt đồ ăn với Tín dụng VinPay ngay" titleW="w-[125px]">
                <img src={`${A}/promo-food.webp`} alt="" width={121} height={86} loading="lazy" decoding="async" className="absolute left-[9.5px] top-[80px] h-[86px] w-[121px] object-contain" />
              </PromoCard>
            </div>
          </section>

          <section aria-labelledby="explore" className={cn("flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-xl)]", active ? "pb-0" : "pb-[var(--vp-space-card-padding)]")}>
            <h2 id="explore" className="px-[var(--vp-space-screen-inset)] typo-title-m text-foreground">{active ? "Khám phá thêm cùng VinPay" : "Khám phá thêm"}</h2>
            <div className="flex h-[108px] items-center justify-center px-[var(--vp-space-card-padding-compact)]">
              <div className="relative h-[92px] w-[358px]">
                <div className="absolute inset-0 flex items-center gap-[var(--vp-space-inline-lg)] rounded-[var(--vp-radius-card-compact)] bg-sub-primary p-[var(--vp-space-card-padding-compact)]">
                  <span className="relative size-[44px] shrink-0 overflow-clip rounded-full bg-secondary">
                    <img src={`${A}/ic-lpbank.svg`} alt="" width={26} height={21} className="absolute left-[20.83%] top-[calc(50%-12.83px+1.92px)] h-[21.25px] w-[25.67px]" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)]">
                    <p className="truncate font-title text-[16px] font-semibold leading-[24px] text-foreground">Tài khoản LPBank</p>
                    <p className="typo-body-s text-foreground-secondary">Liên kết ngay, mở khóa đặc quyền phía trước.</p>
                  </div>
                  <Button size="32" className="shrink-0 px-[var(--vp-space-card-padding-compact)] typo-title-xs-subtle">Tạo ngay</Button>
                </div>
                <span className="absolute left-[245px] right-0 -top-[var(--vp-space-item-content-gap)] flex h-[28px] items-center justify-end rounded-t-8 rounded-bl-8 border-2 border-background bg-info-subtle/80 px-[var(--vp-space-inline-md)] backdrop-blur-[4.5px]">
                  <span className="font-title text-[10px] font-semibold leading-[16px] text-brand-pressed">Hoàn tiền 50.000đ</span>
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* [VSP] itemList — Liên hệ hỗ trợ */}
        <button type="button" className="flex w-full items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-lg)] text-left">
          <img src={`${A}/ic-help.svg`} alt="" width={24} height={24} loading="lazy" className="size-[24px] p-[var(--vp-space-detail-gap)]" />
          <span className="flex-1 font-title text-[16px] font-semibold leading-[24px] text-foreground">Liên hệ hỗ trợ</span>
          <img src={`${A}/ic-chevron-right.svg`} alt="" width={20} height={20} loading="lazy" className="size-[20px]" />
        </button>
      </div>

      <BottomNav />
    </main>
  )
}

/* "suggestion" — hero carousel slide (chưa kích hoạt). */
function HeroBanner({ earnHref }: { earnHref: string }) {
  const earn = useEarnName()
  return (
    <section aria-label={earn} className="flex w-full flex-col items-center px-[var(--vp-space-screen-inset)]">
      <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)]">
        <span className="relative h-[91px] w-[100px] overflow-hidden">
          <img src={`${A}/hero-earn.webp`} alt="" width={82} height={98} decoding="async" fetchPriority="high" className="absolute left-[11.28%] top-[-0.21%] h-[107.35%] w-[82.31%] max-w-none" />
        </span>
        <div className="flex w-full flex-col items-center gap-[var(--vp-space-stack-sm)]">
          <span className="rounded-full border border-inverse-foreground/60 bg-inverse/10 px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-gap)] font-title text-[14px] font-semibold leading-[20px] text-inverse-foreground backdrop-blur-[4px]">{earn}</span>
          <h1 className="relative top-px w-[340px] text-center font-title text-[28px] font-semibold leading-[40px] tracking-[-0.75px] text-inverse-foreground">Sinh lời 5,75%/năm trên tiền nhàn rỗi của bạn</h1>
        </div>
        <Link href={earnHref} className="flex h-[48px] w-[346px] items-center justify-center rounded-[var(--vp-radius-surface-inset)] border border-foreground/5 bg-sub-primary p-[var(--vp-space-card-padding-compact)] font-title text-[16px] font-semibold leading-[24px] text-foreground shadow-[0_2px_1.5px_-0.5px_color-mix(in_srgb,var(--inverse)_3%,transparent)] backdrop-blur-[12px]">
          Kích hoạt ngay Sinh lời VinPay
        </Link>
        <img src={`${A}/dots.svg`} alt="" width={68} height={20} className="h-[20px] w-[68px]" />
      </div>
    </section>
  )
}

/* "balance" — wallet balance + product cards (đã có số dư). */
function BalanceBlock({ earnHref }: { earnHref: string }) {
  return (
    <section aria-label="Số dư VinPay" className="flex w-full flex-col pt-[var(--vp-space-section-break-spacious)]">
      <div className="ml-[var(--vp-space-stack-xl)] flex w-[346px] flex-col items-center gap-[var(--vp-space-section-group-gap)]">
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-md)]">
          <div className="flex items-center gap-[var(--vp-space-inline-xs)]">
            <span className="typo-body-s text-inverse-foreground opacity-80">Số dư VinPay</span>
            <img src={`${A}/ic-eye.svg`} alt="" width={18} height={13} className="mx-[var(--vp-space-detail-gap)] h-[13.17px] w-[18.17px]" />
          </div>
          <p className="w-[271px] text-center font-title text-[40px] font-semibold leading-[48px] tracking-[-1.5px] text-inverse-foreground">5.000.000đ</p>
        </div>
        <Link href="/sinhloi/deposit-withdraw" className="flex h-[48px] w-[346px] items-center justify-center gap-[var(--vp-space-inline-xs)] rounded-[var(--vp-radius-surface-inset)] border border-foreground/5 bg-sub-primary p-[var(--vp-space-card-padding-compact)] font-title text-[16px] font-semibold leading-[24px] text-foreground backdrop-blur-[12px]">
          <HugeiconsIcon icon={Add01Icon} size={24} strokeWidth={1.5} className="text-foreground" />
          Nạp / Rút tiền
        </Link>
      </div>
      <div className="mt-[var(--vp-space-section-break)] flex justify-center gap-[var(--vp-space-item-gap)]">
        <Link href={earnHref} className="flex h-[134px] w-[179px] shrink-0 flex-col justify-between overflow-clip rounded-[var(--vp-radius-card-compact)] bg-background/75 p-[var(--vp-space-card-padding-compact)] shadow-[0_8px_20px_0_color-mix(in_srgb,var(--inverse)_8%,transparent)]">
          <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
            <p className="typo-title-xs-subtle text-foreground">Sinh lời VinPay</p>
            <p className="w-[155px] typo-title-xs text-foreground">Sinh lời lên đến <br />5,75% / năm</p>
          </div>
          <span className="py-[var(--vp-space-detail-gap)] font-title text-[16px] font-semibold leading-[24px] text-foreground-brand">Kích hoạt ngay</span>
        </Link>
        <div className="flex h-[134px] w-[179px] shrink-0 flex-col justify-between overflow-clip rounded-[var(--vp-radius-card-compact)] bg-background/75 p-[var(--vp-space-card-padding-compact)] shadow-[0_8px_20px_0_color-mix(in_srgb,var(--inverse)_8%,transparent)]">
          <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
            <p className="typo-title-xs-subtle text-foreground">Trả sau VinPay</p>
            <p className="w-[155px] typo-title-xs text-foreground">Hạn mức lên đến 5.000.000đ</p>
          </div>
          <span className="py-[var(--vp-space-detail-gap)] font-title text-[16px] font-semibold leading-[24px] text-foreground-brand">Kích hoạt ngay</span>
        </div>
      </div>
    </section>
  )
}

function PromoCard({ tone, title, titleW, children }: { tone: string; title: string; titleW: string; children: React.ReactNode }) {
  return (
    <div className={cn("relative h-[160px] w-[140px] shrink-0 overflow-clip rounded-[var(--vp-radius-card-thumbnail)] p-[var(--vp-space-card-padding-compact)]", tone)}>
      <p className={cn("relative font-title text-[14px] font-semibold leading-[20px] text-foreground", titleW)}>{title}</p>
      {children}
    </div>
  )
}

/* "botNav CashLoan" — GSM host-app floating nav (home · QR · history) + home indicator. */
function BottomNav() {
  return (
    <nav aria-label="Điều hướng chính" className="fixed bottom-0 left-1/2 z-10 flex h-[100px] w-full max-w-[390px] -translate-x-1/2 flex-col items-center justify-center bg-gradient-to-b from-transparent to-secondary to-80% px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-break)] pt-[var(--vp-space-stack-md)]">
      <div className="flex h-[64px] w-[209px] items-center justify-center rounded-full border border-foreground-secondary/20 bg-background/60 p-[var(--vp-space-inline-md)] shadow-[0_5px_13px_0_color-mix(in_srgb,var(--inverse)_8%,transparent)] backdrop-blur-[3px]">
        <Link href={`${A}/home`} aria-label="Trang chủ" className="flex h-[48px] w-[64px] items-center justify-center">
          <img src={`${A}/ic-home.svg`} alt="" width={20} height={21} className="h-[20.95px] w-[19.5px]" />
        </Link>
        <span aria-label="Quét QR" className="relative flex h-[48px] w-[65px] items-center justify-center overflow-clip rounded-[var(--vp-radius-card-medium)] border-[0.927px] border-foreground-tertiary bg-gradient-to-b from-inverse from-[42.857%] to-foreground-tertiary shadow-[inset_0_0_7.4px_0_var(--background)]">
          <span className="relative size-[32px]">
            <img src={`${A}/nav-qr.webp`} alt="" width={32} height={32} className="absolute inset-0 size-full" />
            <img src={`${A}/ic-qr.svg`} alt="" width={27} height={27} className="absolute inset-[8.33%]" />
          </span>
        </span>
        <span aria-label="Lịch sử" className="flex h-[48px] w-[64px] items-center justify-center opacity-20">
          <img src={`${A}/ic-clock.svg`} alt="" width={18} height={18} className="size-[17.92px]" />
        </span>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[34px]">
        <div className="absolute bottom-[8px] left-[calc(50%+0.5px)] h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-inverse" />
      </div>
    </nav>
  )
}
