import { cn } from "@core/lib/utils"

/* Figma iOS "Status bar / iPhone X (or newer)" — 44px (5155:14844). Glyphs are the exact Figma SVGs;
 * `tone="light"` = white glyphs for the GSM home hero, `tone="dark"` = Foreground/Primary glyphs. */
export function StatusBar({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const p = `/sinhloi/entry/sb/${tone}`
  return (
    <div aria-hidden="true" data-status-bar className={cn("relative h-[44px] w-full shrink-0 overflow-clip", className)}>
      <img src={`${p}-time.svg`} alt="" width={28} height={11} className="absolute left-[33.45px] top-[17.17px] h-[11.089px] w-[28.426px]" />
      <img src={`${p}-signal.svg`} alt="" width={17} height={11} className="absolute right-[64.33px] top-[17.67px] h-[10.667px] w-[17px]" />
      <img src={`${p}-wifi.svg`} alt="" width={15} height={11} className="absolute right-[44.03px] top-[17.33px] h-[10.966px] w-[15.272px]" />
      <img src={`${p}-battery.svg`} alt="" width={22} height={11} className="absolute right-[17px] top-[17.33px] h-[11.333px] w-[22px]" />
      <img src={`${p}-level.svg`} alt="" width={18} height={7} className="absolute right-[19px] top-[19.33px] h-[7.333px] w-[18px]" />
      <img src={`${p}-cap.svg`} alt="" width={1} height={4} className="absolute right-[14.67px] top-[21px] h-[4px] w-[1.328px]" />
    </div>
  )
}

/* Figma "VSP_fixedBottom/Indicator Only" — 21px, py-8, 140×5 bar. */
export function HomeIndicator({ className, width = 140 }: { className?: string; width?: 134 | 139 | 140 }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none flex h-[21px] items-center justify-center", className)}>
      <div className={cn("h-[5px] rounded-full bg-foreground", width === 134 ? "w-[134px]" : width === 139 ? "w-[139px]" : "w-[140px]")} />
    </div>
  )
}
