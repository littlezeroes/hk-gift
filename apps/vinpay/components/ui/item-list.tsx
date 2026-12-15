import * as React from "react"
import { ChevronRight } from "lucide-react"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_itemList
 * Figma (VSP-DLS): https://www.figma.com/design/KzwbNKTQUkX6xnRSJhx411?node-id=5120-11342
 *   page "List Item" 3666:3046 · sub-parts: _🔒 titleGroup 481:15743 · _🔒 dataGroup 481:8277
 *   _🔒 Prefix 3549:7049 · _🔒 Suffix 63:8834
 * No Brand variant in Figma — brand switches via tokens only (typo-* follow brand font).
 *
 * Figma props → React props:
 *   Prefix   = true | false   → prefix (+ prefixType: "avatar" 44px | "icon" 24px)
 *   Metadata = true | false   → metadata / subMetadata
 *   Suffix   = true | false   → showChevron | suffix
 *   titleGroup label/title/subTitle → label / sublabel / subtitle
 *
 * Tokens (Figma match):
 *   Row py         → 12px (py-3)
 *   Row gap        → 12px (gap-3)
 *   Prefix avatar  → 44×44px circle, bg Background/Surface/Secondary → bg-secondary
 *                    (Figma Prefix type=image / Bank)
 *   Prefix icon    → 24×24px, no bg (Figma Prefix type=icon / checkbox / Radio)
 *   Suffix chevron → 20px, stroke 1.5, Foreground/Tertiary → text-foreground-tertiary
 *
 *   Label          → Title/S (16/24 semibold) · Foreground/Primary   → typo-title-s text-foreground
 *   Sublabel       → Body/M  (16/24 regular)  · Foreground/Secondary → typo-body-m text-foreground-secondary
 *   Subtitle       → Body/S  (14/20 regular)  · Foreground/Secondary → typo-body-s text-foreground-secondary
 *   Metadata       → Title/S · Foreground/Primary   · text-right
 *   Sub-metadata   → Body/M  · Foreground/Secondary · text-right
 *
 *   Text gap       → 4px (gap-1) between label and sublabel
 */

export interface ItemListItemProps {
  label: string
  /** Secondary line — Body/M (Figma titleGroup "title") */
  sublabel?: string
  /** Tertiary line — Body/S (Figma titleGroup "subTitle") */
  subtitle?: string
  /** Right-aligned main metadata (semibold) */
  metadata?: string
  /** Right-aligned sub-metadata (regular) */
  subMetadata?: string
  /** Prefix slot (avatar, icon, checkbox, radio) */
  prefix?: React.ReactNode
  /** "avatar" = 44px circle on bg-secondary (default) · "icon" = bare 24px slot */
  prefixType?: "avatar" | "icon"
  /** Show trailing chevron (24px) */
  showChevron?: boolean
  /** Custom trailing slot (overrides showChevron) */
  suffix?: React.ReactNode
  /** Bottom border divider */
  divider?: boolean
  /** Makes row interactive (button) */
  onPress?: () => void
  className?: string
}

function ItemListItem({
  label,
  sublabel,
  subtitle,
  metadata,
  subMetadata,
  prefix,
  prefixType = "avatar",
  showChevron = false,
  suffix,
  divider = false,
  onPress,
  className,
}: ItemListItemProps) {
  const Tag = onPress ? "button" : "div"

  return (
    <Tag
      type={onPress ? "button" : undefined}
      onClick={onPress}
      className={cn(
        "w-full flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)] text-left",
        divider && "border-b border-border",
        onPress && [
          "cursor-pointer transition-colors duration-100",
          "active:bg-secondary",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
        ],
        className
      )}
    >
      {/* Prefix — avatar 44×44px circle | icon 24×24px */}
      {prefix && (
        <div
          className={cn(
            "shrink-0 flex items-center justify-center",
            prefixType === "icon"
              ? "w-6 h-6 text-foreground"
              : "w-11 h-11 rounded-full overflow-hidden bg-secondary"
          )}
        >
          {prefix}
        </div>
      )}

      {/* Label group — gap-1 (4px) */}
      <div className="flex-1 min-w-0 flex flex-col gap-[var(--vp-space-stack-xs)]">
        {/* Label: Title/S */}
        <p className="typo-title-s text-foreground truncate">{label}</p>
        {sublabel && (
          /* Sublabel: Body/M / foreground-secondary */
          <p className="typo-body-m text-foreground-secondary truncate">
            {sublabel}
          </p>
        )}
        {subtitle && (
          /* Subtitle: Body/S / foreground-secondary */
          <p className="typo-body-s text-foreground-secondary truncate">
            {subtitle}
          </p>
        )}
      </div>

      {/* Metadata group — right-aligned, gap-1 */}
      {(metadata || subMetadata) && (
        <div className="shrink-0 flex flex-col gap-[var(--vp-space-stack-xs)] items-end">
          {metadata && (
            /* Metadata: Title/S */
            <span className="typo-title-s text-foreground text-right">
              {metadata}
            </span>
          )}
          {subMetadata && (
            /* Sub-metadata: Body/M / foreground-secondary */
            <span className="typo-body-m text-foreground-secondary text-right">
              {subMetadata}
            </span>
          )}
        </div>
      )}

      {/* Suffix / chevron — 20px, Foreground/Tertiary */}
      {suffix ? (
        <span className="shrink-0">{suffix}</span>
      ) : showChevron ? (
        <ChevronRight size={20} strokeWidth={1.5} className="text-foreground-tertiary shrink-0" />
      ) : null}
    </Tag>
  )
}

/* ── Container ───────────────────────────────────────────────────────── */
export interface ItemListProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

function ItemList({ className, children, ...props }: ItemListProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      {children}
    </div>
  )
}

ItemList.displayName = "VSP_itemList"

export { ItemList, ItemListItem }
