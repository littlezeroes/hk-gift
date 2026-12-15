"use client"

/*
 * VSP_SearchBar — rendered by the React DLS (packages/design-system, http://127.0.0.1:3314).
 * Previous prototype implementation: ./_pre-dls-backup/search-bar.tsx
 *
 * Adapter over the DLS SearchBar (value, onChange(value), placeholder, onClear, className):
 *  - adds the DLS `--component-search-bar-*` sizing variables (DlsComponentVars);
 *  - caller onFocus/onBlur go in as onFocusCapture/onBlurCapture, because the DLS input spreads
 *    rest props after its own focus handlers (a caller's onFocus would drop the DLS focus state);
 *  - prototype-only props, no DLS equivalent yet:
 *      trailing → laid out beside the DLS bar (row gap 12);
 *      action   → overlaid at the right end of the DLS bar while it is empty, the bar's right
 *                 padding grows by the action's width so the text never runs under it;
 *      glass    → DLS bar with the GlassBar material (glassMaterial) instead of the search fill.
 *  - GlassSearchBar (Figma glassSearch) is built from the DLS bar + IconButton close.
 */

import * as React from "react"
import { cn } from "@core/lib/utils"
import {
  SearchBar as DlsSearchBar,
  type SearchBarProps as DlsSearchBarProps,
} from "@vsp/design-system/components/composite/search-bar/search-bar"
import { glassMaterial } from "@core/components/ui/glass-bar"
import { IconButton } from "@core/components/ui/icon-button"
import { DlsComponentVars } from "./_dls-component-vars"

export interface SearchBarProps extends DlsSearchBarProps {
  /** Optional trailing action outside the bar (Figma default: "Đóng" text button) */
  trailing?: React.ReactNode
  /** Optional action inside the bar, right side, shown while the field is empty (e.g. "Dán" paste) */
  action?: React.ReactNode
  /** Liquid glass material (Figma glassSearch) — for search docked over content / keyboard. */
  glass?: boolean
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    { trailing, action, glass = false, className, onFocus, onBlur, onFocusCapture, onBlurCapture, ...props },
    ref
  ) => {
    const hasValue = props.value !== undefined && props.value !== ""
    const showAction = !!action && !hasValue
    const actionRef = React.useRef<HTMLSpanElement>(null)
    const [actionWidth, setActionWidth] = React.useState(0)

    React.useLayoutEffect(() => {
      const el = actionRef.current
      if (!showAction || !el) return setActionWidth(0)
      const measure = () => setActionWidth(el.getBoundingClientRect().width)
      measure()
      const observer = new ResizeObserver(measure)
      observer.observe(el)
      return () => observer.disconnect()
    }, [showAction])

    let bar: React.ReactNode = (
      <DlsSearchBar
        ref={ref}
        {...props}
        onFocusCapture={(e) => { onFocusCapture?.(e); onFocus?.(e) }}
        onBlurCapture={(e) => { onBlurCapture?.(e); onBlur?.(e) }}
        className={cn(glass && glassMaterial, className)}
      />
    )

    if (showAction) {
      bar = (
        <div
          className="relative w-full"
          style={{ ["--sb-action-w" as string]: `${actionWidth}px` }}
        >
          <div className="[&>div]:pr-[calc(var(--component-search-bar-px-16)+var(--sb-action-w)+var(--component-search-bar-gap-8))]">
            {bar}
          </div>
          <span
            ref={actionRef}
            className="absolute right-[var(--component-search-bar-px-16)] top-1/2 -translate-y-1/2 flex items-center"
          >
            {action}
          </span>
        </div>
      )
    }

    return (
      <>
        <DlsComponentVars />
        {trailing ? (
          <div className="w-full flex items-center gap-[12px]">
            <div className="min-w-0 flex-1">{bar}</div>
            <span className="shrink-0">{trailing}</span>
          </div>
        ) : (
          bar
        )}
      </>
    )
  }
)

SearchBar.displayName = "VSP_SearchBar"

export interface GlassSearchBarProps extends Omit<SearchBarProps, "glass" | "trailing"> {
  /** Close (xmark) — leaves search mode. */
  onClose: () => void
  closeLabel?: string
  /** Row className (positioning is the screen's job). */
  rowClassName?: string
  /** Extra attributes for the row (data-* hooks for the screen). */
  rowProps?: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | boolean | undefined>
}

/** Figma [Component] glassSearch — glass DLS search bar + glass close circle, row h 64 / p 10 / gap 8. */
const GlassSearchBar = React.forwardRef<HTMLInputElement, GlassSearchBarProps>(
  ({ onClose, closeLabel = "Đóng tìm kiếm", rowClassName, rowProps, ...props }, ref) => (
    <div {...rowProps} className={cn("flex h-[64px] items-start gap-[8px] p-[10px]", rowClassName)} data-slot="glass-search">
      <div className="min-w-0 flex-1"><SearchBar ref={ref} glass {...props} /></div>
      <IconButton icon="close" label={closeLabel} tone="default" onClick={onClose} className={cn(glassMaterial, "!bg-overlay-evaluated")} />
    </div>
  )
)

GlassSearchBar.displayName = "VSP_GlassSearchBar"

export { SearchBar, GlassSearchBar }
