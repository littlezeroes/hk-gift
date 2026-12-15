import * as React from "react"
import {
  FeedbackState as DlsFeedbackState,
  EmptyState as DlsEmptyState,
  type FeedbackStateProps as DlsFeedbackStateProps,
} from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { componentTokens } from "@vsp/tokens/components"

/*
 * Feedback State — rendered by the DLS package (http://127.0.0.1:3314, packages/design-system/components/ui/feedback-state.tsx).
 * Thin adapter that keeps the prototype API (backup: _pre-dls-backup/feedback-state.tsx):
 *   variant "default" | "status" → DLS size "block" | "screen"
 *   imageSrc                     → DLS `visual` = decorative <img> sized from feedbackState.icon / .illustration
 *   icon                         → DLS `icon`, tinted Foreground/Secondary on the block size (old 64px glyph colour)
 *   actionLabel / actionProps    → unchanged (DLS Button primary 48)
 * The DLS writes padding as inline style; a screen that passes its own p-/pt-/pb- class keeps it.
 * The DLS always draws the visual box; with no icon/image the empty box is hidden so the text sits where it did.
 */

export interface FeedbackStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Icon slot — 64×64 (default) or 200×200 illustration (status) */
  icon?: React.ReactNode
  /** Illustration URL. Takes priority over icon; decorative because the text conveys the state. */
  imageSrc?: string
  /** Explicit semantic kind; overrides legacy icon/image slots for empty states. */
  emptyKind?: DlsFeedbackStateProps["emptyKind"]
  visualSize?: DlsFeedbackStateProps["visualSize"]
  /** Main title */
  title: string
  /** Supporting description */
  description?: string
  /** CTA button label (renders [VSP] Button primary size=48 when provided) */
  actionLabel?: string
  /** DLS compact navigation action, placed inside the text group. */
  actionVariant?: DlsFeedbackStateProps["actionVariant"]
  /** Extra props forwarded to the CTA Button */
  actionProps?: DlsFeedbackStateProps["actionProps"]
  /** "default" = _Feedback State (empty/inline), "status" = Status Screen content block */
  variant?: "default" | "status"
}

const f = componentTokens.feedbackState
const PADDING_TOP_CLASS = /(?:^|[\s:])p[ty]?-/
const PADDING_BOTTOM_CLASS = /(?:^|[\s:])p[by]?-/

function FeedbackState({ icon, imageSrc, variant = "default", className, style, ...props }: FeedbackStateProps) {
  const screen = variant === "status"
  const size = screen ? f.illustration : f.icon
  const visual = imageSrc
    ? <img src={imageSrc} alt="" width={size} height={size} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    : icon
      ? <span style={{ display: "contents", color: screen ? undefined : "var(--vsp-colors-foregroundSecondary)" }}>{icon}</span>
      : undefined
  const cls = className ?? ""
  const free: React.CSSProperties = {}
  if (PADDING_TOP_CLASS.test(cls)) free.paddingTop = undefined
  if (PADDING_BOTTOM_CLASS.test(cls)) free.paddingBottom = undefined
  if (props.emptyKind && !screen) {
    return <DlsEmptyState {...props} emptyKind={props.emptyKind} className={["w-full",className].filter(Boolean).join(" ")} style={{...free,...style}} />
  }
  return (
    <DlsFeedbackState
      {...props}
      size={screen ? "screen" : "block"}
      visual={visual}
      /* No visual → hide the DLS's empty visual box (first child of the inner container). */
      className={[visual ? "" : "[&>div>div:first-child:empty]:hidden", "w-full", className].filter(Boolean).join(" ")}
      style={{ ...free, ...style }}
    />
  )
}

FeedbackState.displayName = "FeedbackState"

export { FeedbackState }

/** Empty artwork is selected explicitly by semantic kind at each caller. */
export type EmptyStateProps = Omit<FeedbackStateProps, "variant" | "icon">

export function EmptyState({ imageSrc, ...props }: EmptyStateProps) {
  return <FeedbackState {...props} variant="default" imageSrc={imageSrc} />
}
