"use client"


import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
/* Figma 40029112:280421 "placeholder page" — GSM Services hub (375 wide; rendered at 390 with the
 * same 16px gutters, 4-column tile grid keeps Figma proportions). "VinPay Earn" → service loading. */
import { ImageArtwork } from "@vsp/design-system/components/composite/image-frame/artwork-shape";
import Link from "next/link"
import { useRouter } from "@registry/lib/preview-navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons"
import { cn } from "@core/lib/utils"
import { useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"

const A = "/sinhloi/entry"

type Tile = {
  label: string
  img: string
  /** Figma image box inside the 48px icon frame + crop of the bitmap inside that box */
  cropShape?: "service-crop"
  box: string
  crop?: string
  accent?: boolean
  href?: string
  lines?: [string, string]
}

const GROUPS: { title: string; tiles: Tile[] }[] = [
  {
    title: "Book a ride",
    tiles: [
      { label: "Car", img: "svc-car", box: "inset-[-6.25%]" },
      { label: "Bike", img: "svc-bike", box: "inset-[-8.33%_-8.33%_-12.5%_-12.5%]" },
      { label: "Airport ride", img: "svc-airport", box: "inset-[2.08%_4.17%_4.17%_4.17%] -scale-x-100", lines: ["Airport", "ride"] },
      { label: "Vinbus", img: "svc-vinbus", box: "inset-[14.58%_2.08%_13.61%_4.17%] overflow-hidden", crop: "left-[-6.12%] top-[-23.77%] h-[150.19%] w-[116.03%]" },
      { label: "InterCity", img: "svc-intercity", box: "left-1/2 top-[6.25%] bottom-[-33.33%] w-[42px] -translate-x-1/2 overflow-hidden", crop: "left-0 top-[-0.91%] h-[104.3%] w-full" },
    ],
  },
  {
    title: "Place order",
    tiles: [
      { label: "Food", img: "svc-food", box: "inset-[2.08%_10.07%_-2.08%_12.15%] overflow-hidden", crop: "left-[-36.91%] top-[0.22%] h-[100.22%] w-[196.13%]" },
      { label: "Express", img: "svc-express", box: "inset-[6.25%_4.17%_2.08%_4.17%]" },
      { label: "Van transport", img: "svc-van", box: "inset-[2%_0_-0.08%_-2.08%]", lines: ["Van", "transport"] },
    ],
  },
  {
    title: "Green Financial",
    tiles: [
      { label: "VinPay", img: "svc-vsmart", cropShape: "service-crop", box: "inset-[6.25%_4.17%_2.08%_4.17%] overflow-hidden", crop: "left-[-75.95%] top-[-27.65%] h-[160.5%] w-[247.74%]", href: `${A}/home` },
      { label: "VinPay Earn", img: "svc-earn", box: "inset-[6.25%_4.17%_2.08%_4.17%] overflow-hidden", crop: "left-[-3.6%] top-[-5.98%] size-[111.6%]", href: `${A}/loading` },
      { label: "VinPay Later", img: "svc-paylater", box: "inset-[2%_0_-0.08%_-2.08%]", lines: ["VinPay", "Pay Later"] },
      { label: "Cash loan", img: "svc-cashloan", box: "inset-[2%_0_-0.08%_-2.08%]" },
    ],
  },
  {
    title: "Others",
    tiles: [
      { label: "Buy VinFast", img: "svc-vinfast", box: "inset-[-2.08%]" },
      { label: "Xe có lái", img: "svc-driver", box: "inset-[-4.17%_-2.08%_-8.33%_-10.42%]" },
      { label: "Tour", img: "svc-tour", box: "left-[calc(50%-0.5px)] top-[8.33%] bottom-0 aspect-[140/189] -translate-x-1/2 overflow-hidden", crop: "left-[-40.71%] top-[-22.22%] h-[168.25%] w-[151.43%]" },
      { label: "Gift cards", img: "svc-gift", box: "inset-[-13.61%_-19.25%_-32.09%_-26.46%] -rotate-15" },
      { label: "Subscription", img: "svc-sub", box: "inset-[18.75%_11.98%_18.75%_10.94%] overflow-hidden", crop: "left-[-28.12%] top-[-38.46%] h-[184.62%] w-[150%]" },
    ],
  },
]

export default function ServicesHub() {
  const router = useRouter()
  return (
    <main className="mx-auto min-h-dvh w-full max-w-[390px] bg-background pb-[var(--vp-space-section-group-gap)] text-foreground">
      {/* pageHeader — iOS status bar (50) + back + title */}
      <header className="relative flex flex-col gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-lg)] pt-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-detail-stack))]">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-[50px] items-start pt-[var(--vp-space-screen-inset)]">
          <span className="flex flex-1 justify-center pl-[var(--vp-space-card-padding)] pr-[var(--vp-space-inline-sm)] text-[17px] font-semibold leading-[22px] text-foreground [font-family:-apple-system,'SF_Pro',system-ui,sans-serif]">9:41</span>
          <span className="h-[10px] w-[124px] shrink-0" />
          <span className="flex flex-1 items-center justify-center gap-[var(--vp-space-inline-sm)] pl-[var(--vp-space-inline-sm)] pr-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)]">
            <img src={`${A}/sb/ios-signal.svg`} alt="" width={19} height={12} className="h-[12.226px] w-[19.2px]" />
            <img src={`${A}/sb/ios-wifi.svg`} alt="" width={17} height={12} className="h-[12.328px] w-[17.142px]" />
            <img src={`${A}/sb/ios-battery.svg`} alt="" width={27} height={13} className="h-[13px] w-[27.328px]" />
          </span>
        </div>
        <SurfaceIconButton type="button" aria-label="Quay lại" onClick={() => router.push(`${A}/home`)} className="flex size-[32px] items-center justify-center p-[var(--vp-space-detail-stack)] text-foreground-secondary">
          <HugeiconsIcon icon={ArrowLeft02Icon} size={20} strokeWidth={1.5} />
        </SurfaceIconButton>
        <h1 className="flex h-[32px] translate-y-px items-center font-title text-[20px] font-semibold leading-[28px] tracking-[-0.3px]">Services</h1>
      </header>

      <div className="flex flex-col gap-[var(--vp-space-section-gap)]">
        {GROUPS.map((g) => (
          <section key={g.title} aria-label={g.title} className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)]">
            <h2 className="flex h-[32px] items-center pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-xs)] box-content font-title text-[16px] font-semibold leading-[24px] tracking-[-0.2px]">{g.title}</h2>
            <div className="grid grid-cols-4 gap-x-[var(--vp-space-inline-md)] gap-y-[var(--vp-space-stack-md)]">
              {g.tiles.map((t, i) => <ServiceTile key={t.label} t={t} lazy={g.title === "Others" || i > 7} />)}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

function ServiceTile({ t, lazy }: { t: Tile; lazy: boolean }) {
  const bt = useBrandText()
  const body = (
    <>
      <span className={cn("relative size-[48px] shrink-0", t.label === "Car" || t.label === "Airport ride" || t.label === "Vinbus" || t.label === "Food" ? "overflow-clip" : "")}>
        <ImageArtwork kind={t.cropShape} className={cn("absolute", t.box)}>
          <img
            src={`${A}/${t.img}.webp`}
            alt=""
            width={48}
            height={48}
            loading={lazy ? "lazy" : undefined}
            decoding="async"
            className={cn("absolute max-w-none", t.crop ?? "inset-0 size-full object-cover")}
          />
        </ImageArtwork>
      </span>
      <span className="w-full whitespace-nowrap px-[var(--vp-space-inline-xs)] text-center font-body text-[12px] leading-[16px] tracking-[0.1px] text-foreground">
        {t.lines ? <>{t.lines[0]}<br />{t.lines[1]}</> : bt(t.label)}
      </span>
    </>
  )
  const cls = cn(
    "flex h-[92px] flex-col items-center justify-center gap-[var(--vp-space-stack-xs)] rounded-[var(--vp-radius-card-medium)] py-[var(--vp-space-stack-xs)]",
    t.accent ? "bg-brand-subtle" : "bg-secondary",
  )
  return t.href ? <Link href={t.href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>
}
