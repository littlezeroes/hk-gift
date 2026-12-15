"use client"

/* Home ví Driver — scope 30/11 (VinPay SDK chạy trong app GSM Driver)
 *
 * Nguồn yêu cầu: mail PO "[Ví Driver] Home page" + brief 29/10
 *   Giữ:   Noti · Profile · số dư · CTA Nạp/Rút · Reminder · Liên hệ & hỗ trợ · Lịch sử giao dịch
 *   Bỏ:    QR nhận tiền · mở tài khoản LPBank · Trả sau VinPay
 *   Thêm:  2 dịch vụ Sinh lời VinPay + Vay tiền mặt, mỗi cái 2 trạng thái chưa/đã kích hoạt
 *
 * Ngôn ngữ hình ảnh bám Driver Care Home (app/driver-care/opt/h4):
 *   · Nền hero        → aurora-mint.png, một nền brand cyan cố định cho mọi hạng
 *   · Icon dịch vụ    → /driver-care/visuals/finance-ranks/flat-<màu hạng>/ — ĐỔI THEO HẠNG,
 *                       đúng cách rank-config.ts gán financeIcons cho Driver Care
 *   · Tiêu đề section → Title/S, giữ nhịp layout Home ví
 *   · Thẻ             → radius scope dùng chung Home Driver Care, không bóng
 *   · Bottom bar      → components/ui/glass-bar.tsx (DLS), 3 tab có nhãn
 *
 * Ba tầng ảnh, ba chất liệu khác nhau để mắt phân loại được ngay:
 *   thẻ dịch vụ  → 3D bạc + kính, đổi màu theo hạng (bộ Driver Care)
 *   reminder     → cùng bộ icon tài chính theo hạng của Driver Care
 *   banner       → cùng khuôn thẻ "Ưu đãi độc quyền Vingroup" của Driver Care:
 *                  cảnh vật 3D, nền trời cyan cùng phong cách banner Driver Care
 *
 * Thẻ dịch vụ chỉ 2 dòng: tên + con số. Chưa kích hoạt thì con số đổi màu brand (lời mời).
 * Banner "Dành cho bạn" nói TÌNH HUỐNG dùng, không lặp nội dung thẻ phía trên.
 */

import { earnHome } from "../sinhloi/earn-home"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import { WalletBackground } from "../core-wallet/_background"
import { HOME_VISIBLE_CONCEPTS } from "./_concept-catalog"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletLogo } from "../core-wallet/_wallet-logo"
import { useRouter, useSearchParams } from "next/navigation"
import { HomeServices, MoneyActions, ReminderStack } from "./_home-sections"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { cn } from "@core/lib/utils"
import { HomeIcon } from "./_icons"
import { StatusBar } from "@core/components/ui/device"
import exploreStyles from "./home.module.css"
import homeStyles from "@core-app/driver-care/opt/h4/home.module.css"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


type Flag = "off" | "on"
export type Variant = "a" | "b" | "c" | "d" | "e" | "f" | "g"
/** 0 Chưa xếp hạng · 1 Cần cải thiện · 2 Đạt · 3 Tốt · 4 Xuất sắc */
export type Rank = 0 | 1 | 2 | 3 | 4

export type HomeState = {
  funded: boolean
  earn: Flag
  loan: Flag
  otp: Flag
  rank: Rank
}

/* Bộ icon tài chính theo hạng — cùng quy ước với app/driver-care/rank-config.ts */
export const RANK_LABEL: Record<Rank, string> = { 0: "Chưa xếp hạng", 1: "Cần cải thiện", 2: "Đạt", 3: "Tốt", 4: "Xuất sắc" }

/* ── Nội dung theo trạng thái ────────────────────────────────────────── */

export const SERVICE = {
  earn: {
    name: "Sinh lời",
    art: "saving",
    off: { value: "Lên đến 5,7%/năm", invite: true, href: "/sinhloi/intro" },
    on: { value: "5.000.000đ", invite: false, href: earnHome() },
  },
  loan: {
    name: "Vay tiền mặt",
    art: "vay",
    off: { value: "Đến 50 triệu", invite: true, href: "/cash-loan" },
    on: { value: "Còn 30.000.000đ", invite: false, href: "/cash-loan" },
  },
} as const

/* Banner "Dành cho bạn" — DÙNG CHUNG khuôn thẻ "Ưu đãi độc quyền Vingroup" của Driver Care
 * (app/driver-care/opt/h4/home-kit.tsx · MediaCard size="s"): thẻ trắng bo 14, ảnh 4:3 lùi 8px
 * bo 8, tên tối đa 2 dòng, mô tả 1 dòng. Ảnh = nền kính trắng (accent cyan) + ảnh tài xế thật. */
export const PROMO = {
  earn: {
    art: "/driver-home/promo-showroom-matte-v3.png",
    off: { title: "Tiền chờ cuốc vẫn sinh lời", sub: "Sinh lời đến 5,7%/năm", href: "/sinhloi/intro" },
    on: { title: "Để dành cuối ca, lời thêm mỗi ngày", sub: "Xem lãi thực nhận", href: earnHome() },
  },
  loan: {
    art: "/driver-home/promo-cafe-matte-v3.png",
    off: { title: "Quỹ dự phòng khi xe cần sửa gấp", sub: "Hạn mức đến 50 triệu", href: "/cash-loan" },
    on: { title: "Cần gấp? Rút từ quỹ dự phòng", sub: "Giải ngân vào ví ngay", href: "/cash-loan" },
  },
} as const

/* Reminder — việc còn dở của tài khoản (màn "1 reminder / 2 reminders" trong file Figma) */
type Reminder = { id: string; title: string; sub: string; cta: string; href: string }
export const REMINDERS: Reminder[] = [
  { id: "otp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay", href: "#" },
  { id: "bank", title: "Liên kết ngân hàng", sub: "Nạp, rút tiền nhanh hơn", cta: "Liên kết", href: "#" },
]

/* ── Phương án màu ───────────────────────────────────────────────────── */

type Skin = {
  label: string
  note: string
  /** nền hero */
  hero: "light" | "dark" | "none"
  /** giao diện tối (token .dark của DLS) */
  night?: boolean
  onHero: string
  /** màu nút chính — ghi đè bằng token, không hardcode mã màu */
  btnVars?: React.CSSProperties
  balanceCard?: boolean
}

const BLACK_BTN = { "--brand": "var(--foreground)", "--brand-foreground": "var(--background)" } as React.CSSProperties
const WHITE_BTN = { "--brand": "var(--background)", "--brand-foreground": "var(--foreground)" } as React.CSSProperties

/* GreenSM không có dark mode trong Figma DLS — khối [data-brand="gsm"] cố tình ghi đè .dark.
 * Nên các phương án tối khai bề mặt tối ngay trên wrapper, giữ nguyên brand cyan. */
const NIGHT_VARS = {
  "--background": "var(--vp-color-component-driver-home-night-background)",
  "--sub-primary": "var(--vp-color-component-driver-home-night-sub-primary)",
  "--card": "var(--vp-color-component-driver-home-night-card)",
  "--secondary": "var(--vp-color-component-driver-home-night-secondary)",
  "--foreground": "var(--vp-color-component-driver-home-night-foreground)",
  "--foreground-secondary": "var(--vp-color-component-driver-home-night-foreground-secondary)",
  "--foreground-tertiary": "var(--vp-color-component-driver-home-night-foreground-tertiary)",
  "--brand-subtle": "var(--vp-color-component-driver-home-night-brand-subtle)",
  "--border": "var(--vp-color-component-driver-home-night-border)",
  "--overlay-evaluated": "var(--vp-color-component-driver-home-night-overlay-evaluated)",
} as React.CSSProperties

export const SKINS: Record<Variant, Skin> = {
  a: { label: "A · Sáng, nút đen", note: "Nền brand cyan cố định, sheet và thẻ cùng Driver Care, nút đen.", hero: "light", onHero: "text-foreground", btnVars: BLACK_BTN },
  b: { label: "B · Sáng, nút cyan", note: "Cùng nền sáng, nút lấy màu brand GreenSM.", hero: "light", onHero: "text-foreground" },
  c: { label: "C · Hero đậm, nút trắng", note: "Hero teal đậm (nền VinPay gốc), số dư chữ trắng.", hero: "dark", onHero: "text-inverse-foreground", btnVars: WHITE_BTN },
  d: { label: "D · Thẻ số dư", note: "Không hero. Số dư trong thẻ brand nổi trên nền trắng.", hero: "none", onHero: "text-brand-foreground", balanceCard: true, btnVars: WHITE_BTN },
  e: { label: "E · Tối, nút cyan", note: "Giao diện tối, nút màu brand GreenSM — nút là mảng sáng màu duy nhất.", hero: "dark", night: true, onHero: "text-foreground" },
  f: { label: "F · Tối, nút trắng", note: "Giao diện tối, nút trắng — tương phản cao nhất, đọc nhanh nhất.", hero: "dark", night: true, onHero: "text-foreground", btnVars: BLACK_BTN },
  g: { label: "G · Tối, thẻ số dư cyan", note: "Giao diện tối, số dư trong thẻ brand, nút trắng trong thẻ.", hero: "none", night: true, onHero: "text-brand-foreground", balanceCard: true, btnVars: BLACK_BTN },
}

/* ── Khuôn chung ─────────────────────────────────────────────────────── */

function SectionTitle({ title }: { title: string }) {
  return <h2 className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s text-foreground">{title}</h2>
}

/** Banner — layout ô của Figma: chữ ở trên, ảnh phủ kín ô.
 * Ảnh gen theo chất banner "Ưu đãi độc quyền Vingroup" của Driver Care:
 * nền trời cyan + thành phố + đồ vật 3D cùng phong cách banner Driver Care. */
export function PromoCard({ art, title, sub, label, href }: { art: string; title: string; sub: string; label: string; href: string }) {
  return (
    <Link href={href} aria-label={title}
      className={`relative flex min-w-0 overflow-hidden rounded-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${exploreStyles.promoCard}`}>
      <div className={exploreStyles.promoCopy}>
        <span className="typo-caption-m text-foreground-secondary">{label}</span>
        <h3>{title}</h3>
        <p className="typo-body-s text-foreground-secondary">{sub}</p>
        <span className={exploreStyles.promoDiscover}>Khám phá <ArrowUpRight size={16} /></span>
      </div>
      <Image src={art} alt="" width={200} height={180} className="pointer-events-none absolute object-contain" />
    </Link>
  )
}

/* ── Màn ─────────────────────────────────────────────────────────────── */

export function DriverHome({ state, variant = "a", minimal = false, heroContent, heroTone = "neutral", financialServicesInHeader = false, centeredBalance = false }: { state: HomeState; variant?: Variant; minimal?: boolean; heroContent?: React.ReactNode; heroTone?: "neutral" | "brand" | "ambient" | "cashapp"; financialServicesInHeader?: boolean; centeredBalance?: boolean }) {
  const router = useRouter()
  const params = useSearchParams()
  const count = (key: string, fallback: number, max: number) => Math.min(max, Math.max(1, Number(params.get(key)) || fallback))
  const skin = SKINS[variant]
  const [shown, setShown] = React.useState(true)
  const heroRef = React.useRef<HTMLDivElement>(null)
  React.useLayoutEffect(() => {
    const hero = heroRef.current
    if (!hero || minimal) return
    const syncPaint = () => hero.parentElement?.style.setProperty("--home-header-height", `${hero.getBoundingClientRect().height}px`)
    syncPaint()
    const observer = new ResizeObserver(syncPaint)
    observer.observe(hero)
    return () => observer.disconnect()
  }, [minimal])
  const balance = state.funded ? "5.000.000đ" : "0đ"
  const earn = SERVICE.earn[state.earn]
  const loan = SERVICE.loan[state.loan]
  const promoEarn = PROMO.earn[state.earn]
  const promoLoan = PROMO.loan[state.loan]
  const reminders = (state.otp === "off" ? REMINDERS : REMINDERS.slice(1)).slice(0, count("reminders", 2, 2))
  const heroDark = skin.hero === "dark"

  const balanceBlock = centeredBalance ? <>
    <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
      <TextButton size="20" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(value => !value)} className="text-foreground opacity-75">
        <span className="typo-body-s">Số dư VinPay</span><HomeIcon name={shown ? "view" : "view-off"} size={18} />
      </TextButton>
      <p className="typo-heading-l tabular-nums text-foreground">{shown ? balance : "••••••đ"}</p>
      {state.funded && <TextButton size="20" className="mt-[var(--vp-space-stack-xs)] h-auto min-h-[36px] gap-[var(--vp-space-inline-xs)] text-foreground" onClick={() => router.push(state.earn === "on" ? earnHome() : "/sinhloi/intro")}>
        <span className="typo-caption-m font-normal opacity-75">Số dư đang sinh lời</span><span className="typo-caption-m tabular-nums">{shown ? state.earn === "on" ? "5.000.000đ" : "0đ" : "••••••đ"}</span><ChevronRight size={14} />
      </TextButton>}
    </div>
    <MoneyActions count={count("actions", 4, 4)} />
  </> : (
    <>
      <div className={cn("relative overflow-hidden rounded-28", exploreStyles.balanceCard)}>
                <div className="relative flex items-center justify-between gap-[var(--vp-space-inline-md)]">
          <div className="flex items-center gap-[var(--vp-space-inline-md)]"><WalletLogo width={22} height={15} /><span className="typo-title-xs">VinPay</span></div>
          <Button variant="secondary" motion="none" size="32" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown}
            onClick={() => setShown(value => !value)} className={exploreStyles.balanceEye}><HomeIcon name={shown ? "view" : "view-off"} size={18} /></Button>
        </div>
        <div className="relative flex flex-col items-start gap-[var(--vp-space-stack-xs)] pt-[var(--vp-space-stack-md)]">
          <span className="typo-caption-m">Số dư ví</span>
          <p className="typo-heading-l tabular-nums">{shown ? balance : "••••••đ"}</p>
        </div>
        <div className={exploreStyles.balanceFooter}>
          <Button data-deposit-glass variant="secondary" motion="none" aria-label="Nạp / Rút" className={exploreStyles.cardFunding} leftIcon={<HomeIcon name="arrow-up-down" size={19} />}
            onClick={() => router.push("/core-wallet/flows?flow=F01&state=F01-S02")}>Nạp / Rút</Button>
          <Button variant="secondary" motion="none" onClick={() => router.push(state.earn === "on" ? earnHome() : "/sinhloi/intro")}
            className={exploreStyles.cardEarning}>
            <span className="flex min-w-0 flex-1 flex-col items-start gap-[var(--vp-space-stack-xs)]">
              <span className="typo-caption-s font-normal opacity-75">{state.earn === "on" ? "Đang sinh lời" : "Sinh lời"}</span>
              <span className="typo-title-xs tabular-nums">{state.earn === "on" ? shown ? state.funded ? "5.000.000đ" : "0đ" : "••••••đ" : "Bật ngay"}</span>
            </span>
            <ChevronRight size={16} aria-hidden />
          </Button>
        </div>
      </div>
      <MoneyActions count={count("actions", 4, 4)} hideFunding />
    </>
  )

  return (
    <main
      data-wallet-ui
      data-home-layout={minimal ? "minimal" : "revolut"}
      style={skin.night ? NIGHT_VARS : undefined}
      className={cn("relative mx-auto min-h-dvh w-full max-w-[390px] overflow-x-clip bg-sub-primary text-foreground", homeStyles.dcRadius, exploreStyles.homeBackground, minimal && exploreStyles.minimal, heroTone === "brand" && exploreStyles.brandedHero, heroTone === "ambient" && exploreStyles.ambientHero, heroTone === "cashapp" && exploreStyles.cashappHero)}
    >
      {(!minimal || heroTone === "cashapp") && <WalletBackground />}
      {/* Hero */}
      <div ref={heroRef} className={cn("relative", exploreStyles.hero)}>

        <div className="relative">
          <StatusBar os="notch" transparent />
          {/* NavBar 56 — ‹ · chuông. Profile và Lịch sử nằm ở thanh tab dưới đáy. */}
          <div data-home-navbar className={cn("relative flex h-[56px] items-center pl-[var(--vp-space-inline-sm)] pr-[var(--vp-space-card-padding)]", heroDark && !skin.night ? skin.onHero : "text-foreground")}>
            <SurfaceIconButton type="button" aria-label="Quay lại" onClick={() => router.back()} appearance="round">
              <HomeIcon name="arrow-left-01" />
            </SurfaceIconButton>
            {minimal && <span className="typo-title-s">VinPay</span>}
            <Link href="#" aria-label="Thông báo, 9 tin chưa đọc" className="relative ml-auto flex size-[44px] items-center justify-center">
              <span className={cn("flex size-[36px] items-center justify-center rounded-full", heroDark && !skin.night ? "bg-inverse/15" : "bg-sub-primary")}><HomeIcon name="notification-02" size={20} /></span>
              <span aria-hidden="true" className="absolute right-0 top-0 flex min-w-[16px] h-[16px] items-center justify-center rounded-full bg-danger px-[var(--vp-space-inline-xs)] typo-caption-s leading-none text-danger-foreground">9</span>
            </Link>
          </div>

          {/* Số dư */}
          {heroContent ? <section aria-label="Ví VinPay" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-sm)]">{heroContent}</section> : (
            <section aria-label="Số dư VinPay" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-sm)]">{balanceBlock}</section>
          )}
        </div>
      </div>

      {/* Reminder belongs to the hero canvas, above the content sheet. */}
      {reminders.length > 0 && <section aria-label="Cần hoàn tất" className="relative pt-[var(--vp-space-stack-lg)]">
        <ReminderStack items={reminders.map(r => ({ ...r, art: `/driver-home/rem-${r.id === "otp" ? "otp" : "bank"}.webp`, href: r.id === "otp" ? "/driver-care/smart-otp" : "/driver-care/link" }))} />
      </section>}
      <div data-home-sheet className="relative rounded-t-28 pb-[var(--vp-layout-clearance-glass-navigation)]">
        {(!financialServicesInHeader || count("svc", 2, 12) > 2) && <section aria-label="Dịch vụ tài chính" className="pt-[var(--vp-space-section-gap)]">
          <HomeServices count={count("svc", 2, 12)} rank={state.rank} earn={earn} loan={loan} financialInHeader={financialServicesInHeader} />
        </section>}

        {/* 3 · Dành cho bạn — tình huống dùng, cảnh vật 3D */}
        <section aria-label="Dành cho bạn">
          <SectionTitle title="Dành cho bạn" />
          <div className="grid gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)]">
            <PromoCard art={PROMO.earn.art} label="SINH LỜI" title={promoEarn.title} sub={promoEarn.sub} href={promoEarn.href} />
            <PromoCard art={PROMO.loan.art} label="VAY LINH HOẠT" title={promoLoan.title} sub={promoLoan.sub} href={promoLoan.href} />
          </div>
        </section>
      </div>

      {/* Thanh tab nổi — DLS GlassBar, icon lấy đúng bộ Driver Care */}
      <GlassBar
        bottomFade
        className={`bottom-[var(--vp-space-section-break)] ${exploreStyles.glassBar}`}
        activeItem="home"
        onItemChange={v => { const themeParams = new URLSearchParams([...params.entries()].filter(([key]) => ["brand", "theme"].includes(key))); if (v === "history") router.push(`/core-wallet/flows?embedded=1&nav=home&flow=F22&state=F22-S03&${themeParams}`); if (v === "account") router.push(`/core-wallet/account?${themeParams}`) }}
        items={[
          { value: "home", label: "VinPay", icon: <HomeIcon name="wallet-01" />, activeIcon: <HomeIcon name="wallet-01-solid" /> },
          { value: "history", label: "Lịch sử", icon: <HomeIcon name="clock-01" />, activeIcon: <HomeIcon name="clock-01-solid" /> },
          { value: "account", label: "Tài khoản", icon: <HomeIcon name="user" />, activeIcon: <HomeIcon name="user-solid" /> },
        ]}
      />
      <div aria-hidden="true" className="fixed inset-x-0 bottom-[var(--vp-space-stack-md)] mx-auto flex w-full max-w-[390px] justify-center">
        <HomeIndicatorBar />
      </div>
    </main>
  )
}

/* ── Thanh đổi trạng thái (chỉ để duyệt thiết kế, không thuộc màn) ───── */

export function StateBar({ state }: { state: HomeState }) {
  const router = useRouter()
  const q = useSearchParams()
  const set = (k: string, v: string) => {
    const p = new URLSearchParams(q.toString())
    p.set(k, v)
    router.replace(`/driver-home?${p.toString()}`)
  }
  const renderGroup = ({ label, k, cur, opts }: { label: string; k: string; cur: string; opts: [string, string][] }) => (
    <div className="flex items-center gap-[var(--vp-space-inline-sm)]">
      <span className="typo-caption-m text-foreground-secondary">{label}</span>
      {opts.map(([v, l]) => (
        <button key={v} type="button" onClick={() => set(k, v)} className={cn("rounded-full px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-xs)] typo-caption-m", cur === v ? "bg-foreground text-background" : "bg-secondary text-foreground-secondary")}>{l}</button>
      ))}
    </div>
  )
  return (
    <div className="mx-auto flex w-full max-w-[390px] flex-wrap items-center gap-x-[var(--vp-space-inline-lg)] gap-y-[var(--vp-space-stack-sm)] bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-block-inset)]">
      {renderGroup({ label: "Home", k: "concept", cur: q.get("concept") ?? "", opts: [...HOME_VISIBLE_CONCEPTS.map(item => [item.id, item.name] as [string, string])] })}
      {renderGroup({ label: "Hạng", k: "rank", cur: String(state.rank), opts: [["0", "Chưa"], ["1", "Cần CT"], ["2", "Đạt"], ["3", "Tốt"], ["4", "XS"]] })}
      {renderGroup({ label: "Số dư", k: "bal", cur: state.funded ? "5m" : "0", opts: [["0", "0đ"], ["5m", "5 triệu"]] })}
      {renderGroup({ label: "Sinh lời", k: "earn", cur: state.earn, opts: [["off", "Chưa KH"], ["on", "Đã KH"]] })}
      {renderGroup({ label: "Vay tiền mặt", k: "loan", cur: state.loan, opts: [["off", "Chưa KH"], ["on", "Đã KH"]] })}
      {renderGroup({ label: "Smart OTP", k: "otp", cur: state.otp, opts: [["off", "Chưa bật"], ["on", "Đã bật"]] })}
      {renderGroup({ label: "Phương án", k: "v", cur: q.get("v") ?? "a", opts: [["a", "A"], ["b", "B"], ["c", "C"], ["d", "D"], ["e", "E"], ["f", "F"], ["g", "G"]] })}
    </div>
  )
}
