/** Core Wallet reference geometry: 40026531:7910 and 40026556:66628.
 * The requested faithful preview keeps the source's 22px gutters.
 * Shared DLS primitives are composed in _parts.tsx; screen paints in fidelity.module.css.
 */
export const CW = {
  screen: "relative w-[390px] h-[844px] bg-background flex flex-col overflow-hidden [transform:translateZ(0)]",
  header: {
    root: "relative shrink-0 w-full overflow-hidden text-foreground mb-[var(--vp-space-detail-gap)]",
    heightMerchant: 114,
    heightPerson: 123,
    nav: "absolute left-0 bottom-[var(--vp-space-stack-lg)] h-[var(--vp-layout-nav-bar)] flex items-center pl-[var(--vp-space-inline-sm)]",
    navButton:
      "p-[var(--vp-space-surface-block-inset)] min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full active:bg-[color-mix(in_srgb,var(--vp-color-foreground-white)_10%,transparent)]",
    row: "absolute left-[var(--vp-space-section-break-spacious)] right-[var(--vp-space-card-padding)] top-[calc(var(--vp-layout-status-bar)+var(--vp-space-stack-xl))] -translate-y-1/2 flex items-center gap-[var(--vp-space-item-gap)]",
    logo: "size-[44px] rounded-full bg-overlay overflow-hidden flex items-center justify-center",
    flag: "absolute left-[var(--vp-space-section-heading-inset)] top-[var(--vp-space-section-heading-inset)]",
    titleGroup: "min-w-0 flex-1 flex flex-col justify-center",
    eyebrow: "vp-type-caption-2xs uppercase text-foreground-secondary/80 truncate",
    title: "vp-type-title-s-subtle text-foreground truncate",
    caption: "vp-type-body-xs text-foreground/60 truncate",
  },

  sheet: "relative flex-1 min-h-0 pt-[var(--vp-space-card-padding)]",

  gutter: "px-[var(--vp-space-screen-inset)]",

  amountSection: "flex-1 min-h-0 flex flex-col items-start justify-start pb-[var(--vp-space-card-padding)]",

  hero: {
    root: "w-full h-[48px] flex items-start gap-[var(--vp-space-inline-sm)] px-[var(--vp-space-screen-inset)]",
    value: "truncate text-foreground",
    valueSize: "vp-type-heading-l",
    valueSizeLong: "vp-type-heading-m",
    valueSizeLonger: "vp-type-title-xl",
    caret: "shrink-0 mt-[var(--vp-space-detail-gap)] w-[2px] h-[38px] rounded-full bg-[var(--vp-color-foreground-caret,var(--vp-color-foreground-primary))]",
    unit: "shrink-0 w-[48px] mt-[var(--vp-space-item-content-gap)] vp-type-title-l text-foreground-tertiary",
  },

  convertRow: "w-full flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-xs)]",
  convertText: "vp-type-body-m text-foreground-secondary truncate",

  note: {
    root: "w-full px-[var(--vp-space-screen-inset)] mt-[var(--vp-space-stack-md)]",
    row: "w-full max-w-full min-w-0 h-[36px] flex items-center py-[var(--vp-space-stack-sm)]",
    text: "min-w-0 vp-type-body-s text-foreground-tertiary truncate",
  },

  sourceSection: "w-full shrink-0 pb-[var(--vp-space-card-padding-compact)]",
  sourceInner: "w-full flex flex-col gap-[var(--vp-space-stack-sm)]",
  sourceTitleRow: "w-full px-[var(--vp-space-screen-inset)] flex items-center gap-[var(--vp-space-inline-md)]",
  sourceTitle: "flex-1 min-w-0 vp-type-title-xs text-foreground-secondary opacity-50 truncate",
  sourceAction: "shrink-0 vp-type-title-xs text-foreground active:opacity-60", /* user 30/11: "Xem tất cả" Nguồn thanh toán giữ đen ("không phải tất cả text button đều xanh") */
  sourceSlot:
    "flex items-center gap-[var(--vp-space-inline-md)] px-[var(--vp-space-screen-inset)] overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-px-[var(--vp-space-screen-inset)] scroll-smooth vp-scroll-fade", /* right-edge fade, same as DLS PaymentSources (user 2026-11-26 "white 100-0%", mọi nguồn thanh toán) */

  methodCard: {
    base: "relative h-[52px] shrink-0 snap-start rounded-[var(--vp-radius-card-compact)] p-[var(--vp-space-inline-md)] flex items-center gap-[var(--vp-space-inline-sm)] active:opacity-60",
    selected: "bg-background w-[144px]",
    idle: "bg-secondary w-auto pr-[var(--vp-space-card-padding-compact)]", /* user 2026-11-19: thẻ chưa chọn ôm nội dung (logo + số cuối) thay 131px cố định */
    add: "bg-secondary w-[52px] justify-center",
    /* inset 0 → same radius as the card (R trong = R ngoài − 0); rounded-14 left a step under the corner tick (bug 2026-11-17). */
    border: "pointer-events-none absolute inset-0 rounded-[inherit] [corner-shape:inherit] border-[1.5px] border-inverse", /* user 2026-11-19: ô chọn = token Background/Contextual/Inverse (đen) mọi brand, cùng Radio / Checkbox / SelectBox */
    logo: "size-[32px] shrink-0 rounded-full bg-secondary flex items-center justify-center",
    /* Alert: user 2026-11-18 dời sát mép phải thẻ (góc trên phải, cách viền 8px) — xem MethodCards. */
    nameRow: "flex items-center gap-[var(--vp-space-inline-xs)]",
    name: "vp-type-body-xs text-foreground-secondary whitespace-nowrap",
    amount: "vp-type-title-xs text-foreground whitespace-nowrap",
    check: "shrink-0 text-foreground",
  },


  sheetRow: "w-full flex items-center justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-surface-block-inset)]",
  sheetLabel: "vp-type-body-m text-foreground-secondary",
  sheetValue: "vp-type-body-m text-foreground",
  sheetTotalLabel: "vp-type-title-s-subtle text-foreground",
  sheetTotalValue: "vp-type-title-s text-foreground",
  sheetClose: "w-full pt-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-stack-xs)]",

  fixedBottom: "w-full bg-card",
  cta: "w-full px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-card-padding-compact)] pb-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]",
  ctaDisabled: "bg-disabled-bg text-disabled-fg pointer-events-none shadow-none",
  keyboard: {
    wrap: "pt-[var(--vp-space-card-padding-compact)]",
    grid: "w-full flex flex-wrap pb-[var(--vp-space-card-padding)]",
    key: "w-[130px] h-[56px] flex items-center justify-center py-[var(--vp-space-stack-xs)] active:opacity-50 transition-opacity",
    glyph: "vp-type-title-xl text-foreground",
    keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "000", "0", "del"] as const,
  },
  homeBar: "h-[21px] bg-transparent",
} as const
