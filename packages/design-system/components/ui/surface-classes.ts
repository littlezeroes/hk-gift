/* Keeps existing className merging semantics for Batch C controls, ARCHITECTURE §4.4.
 * Resolve owned class names to their original utility groups before the host merger runs.
 * This preserves existing caller overrides while the owned styles use semantic tokens. */
import { clsx, type ClassValue } from "clsx";
const utilities: Record<string, string> = {
  "vp-surfaces-sr-only": "sr-only",
  "vp-surfaces-inset-0": "inset-0",
  "vp-surfaces-inset-x-0": "inset-x-0",
  "vp-surfaces-inset-y-0": "inset-y-0",
  "vp-surfaces-top-0": "top-0",
  "vp-surfaces-top-1-2": "top-1/2",
  "vp-surfaces-top-4": "top-4",
  "vp-surfaces-right-0": "right-0",
  "vp-surfaces-right-4": "right-4",
  "vp-surfaces-right-22px": "right-[var(--vp-space-screen-inset)]",
  "vp-surfaces-bottom-0": "bottom-0",
  "vp-surfaces-bottom-24px": "bottom-[var(--vp-space-section-gap)]",
  "vp-surfaces-left-0": "left-0",
  "vp-surfaces-left-1-2": "left-1/2",
  "vp-surfaces-left-22px": "left-[var(--vp-space-screen-inset)]",
  "vp-surfaces-mx-auto": "mx-auto",
  "vp-surfaces-mt-1": "mt-1",
  "vp-surfaces-mt-4": "mt-4",
  "vp-surfaces-mt-5": "mt-5",
  "vp-surfaces-mt-auto": "mt-auto",
  "vp-surfaces-mb-12px": "mb-[var(--vp-space-stack-md)]",
  "vp-surfaces-aspect-1-2": "aspect-[1/2]",
  "vp-surfaces-aspect-2-1": "aspect-[2/1]",
  "vp-surfaces-aspect-2-3": "aspect-[2/3]",
  "vp-surfaces-aspect-3-1": "aspect-[3/1]",
  "vp-surfaces-aspect-3-2": "aspect-[3/2]",
  "vp-surfaces-aspect-3-4": "aspect-[3/4]",
  "vp-surfaces-aspect-4-1": "aspect-[4/1]",
  "vp-surfaces-aspect-4-3": "aspect-[4/3]",
  "vp-surfaces-aspect-4-5": "aspect-[4/5]",
  "vp-surfaces-aspect-5-4": "aspect-[5/4]",
  "vp-surfaces-aspect-9-16": "aspect-[9/16]",
  "vp-surfaces-size-4": "size-4",
  "vp-surfaces-size-6": "size-6",
  "vp-surfaces-size-8": "size-8",
  "vp-surfaces-size-9": "size-9",
  "vp-surfaces-size-20": "size-20",
  "vp-surfaces-size-6px": "size-[6px]",
  "vp-surfaces-size-8px": "size-[8px]",
  "vp-surfaces-size-46px": "size-[46px]",
  "vp-surfaces-size-full": "size-full",
  "vp-surfaces-h-2-5": "h-2.5",
  "vp-surfaces-h-5": "h-5",
  "vp-surfaces-h-6": "h-6",
  "vp-surfaces-h-9": "h-9",
  "vp-surfaces-h-10": "h-10",
  "vp-surfaces-h-11": "h-11",
  "vp-surfaces-h-5px": "h-[5px]",
  "vp-surfaces-h-6px": "h-[6px]",
  "vp-surfaces-h-21px": "h-[21px]",
  "vp-surfaces-h-24px": "h-[24px]",
  "vp-surfaces-h-46px": "h-[46px]",
  "vp-surfaces-h-56px": "h-[56px]",
  "vp-surfaces-h-calc-100dvh-44px": "h-[calc(100dvh-44px)]",
  "vp-surfaces-h-var-component-bottom-sheet-h-5":
    "h-[var(--vp-size-home-indicator-height)]",
  "vp-surfaces-h-var-component-bottom-sheet-h-6":
    "h-[var(--vp-size-surface-grabber-height)]",
  "vp-surfaces-h-var-component-bottom-sheet-h-21":
    "h-[var(--vp-size-surface-home-area)]",
  "vp-surfaces-h-var-component-dialog-h-80":
    "h-[var(--vp-size-surface-dialog-image)]",
  "vp-surfaces-h-auto": "h-auto",
  "vp-surfaces-h-full": "h-full",
  "vp-surfaces-max-h-790px": "max-h-[790px]",
  "vp-surfaces-max-h-calc-100dvh-44px": "max-h-[calc(100dvh-44px)]",
  "vp-surfaces-min-h-0": "min-h-0",
  "vp-surfaces-w-2-5": "w-2.5",
  "vp-surfaces-w-3-4": "w-3/4",
  "vp-surfaces-w-5": "w-5",
  "vp-surfaces-w-6": "w-6",
  "vp-surfaces-w-9": "w-9",
  "vp-surfaces-w-11": "w-11",
  "vp-surfaces-w-72": "w-72",
  "vp-surfaces-w-20px": "w-[20px]",
  "vp-surfaces-w-66px": "w-[66px]",
  "vp-surfaces-w-139px": "w-[139px]",
  "vp-surfaces-w-calc-100-32px": "w-[calc(100%-32px)]",
  "vp-surfaces-w-var-component-bottom-sheet-w-139":
    "w-[var(--vp-size-home-indicator-width)]",
  "vp-surfaces-w-full": "w-full",
  "vp-surfaces-max-w-full": "max-w-full",
  "vp-surfaces-max-w-sm": "max-w-sm",
  "vp-surfaces-min-w-0": "min-w-0",
  "vp-surfaces-min-w-180px": "min-w-[180px]",
  "vp-surfaces-animate-pulse": "animate-pulse",
  "vp-surfaces-animate-spin": "animate-spin",
  "vp-surfaces-gap-1": "gap-1",
  "vp-surfaces-gap-1-5": "gap-1.5",
  "vp-surfaces-gap-2": "gap-2",
  "vp-surfaces-gap-3": "gap-3",
  "vp-surfaces-gap-4": "gap-4",
  "vp-surfaces-gap-4px": "gap-[var(--vp-space-inline-xs)]",
  "vp-surfaces-gap-8px": "gap-[var(--vp-space-stack-sm)]",
  "vp-surfaces-gap-12px": "gap-[var(--vp-space-stack-md)]",
  "vp-surfaces-gap-var-component-image-frame-gap-8":
    "gap-[var(--vp-space-stack-sm)]",
  "vp-surfaces-gap-var-component-inform-message-gap-6":
    "gap-[var(--vp-space-inline-sm)]",
  "vp-surfaces-gap-var-component-pagination-gap-8":
    "gap-[var(--vp-space-stack-sm)]",
  "vp-surfaces-gap-var-component-toast-bar-gap-4":
    "gap-[var(--vp-space-inline-xs)]",
  "vp-surfaces-rounded": "rounded",
  "vp-surfaces-rounded-8": "rounded-8",
  "vp-surfaces-rounded-12": "rounded-12",
  "vp-surfaces-rounded-14": "rounded-14",
  "vp-surfaces-rounded-28": "rounded-28",
  "vp-surfaces-rounded-inherit": "rounded-[inherit]",
  "vp-surfaces-rounded-full": "rounded-full",
  "vp-surfaces-rounded-md": "rounded-md",
  "vp-surfaces-rounded-none": "rounded-none",
  "vp-surfaces-rounded-xs": "rounded-xs",
  "vp-surfaces-rounded-t-28": "rounded-t-28",
  "vp-surfaces-rounded-tl-28px": "rounded-tl-[var(--vp-radius-card)]",
  "vp-surfaces-rounded-tr-28px": "rounded-tr-[var(--vp-radius-card)]",
  "vp-surfaces-border": "border",
  "vp-surfaces-border-t": "border-t",
  "vp-surfaces-border-r": "border-r",
  "vp-surfaces-border-b": "border-b",
  "vp-surfaces-border-l": "border-l",
  "vp-surfaces-border-border": "border-border",
  "vp-surfaces-border-t-transparent": "border-t-transparent",
  "vp-surfaces-border-l-transparent": "border-l-transparent",
  "vp-surfaces-bg-var-vsp-colors-backgroundcontextualdangersubtle":
    "bg-[var(--vp-color-background-contextual-danger-subtle)]",
  "vp-surfaces-bg-var-vsp-colors-backgroundcontextualinfosubtle":
    "bg-[var(--vp-color-background-contextual-info-subtle)]",
  "vp-surfaces-bg-var-vsp-colors-backgroundcontextualoverlay":
    "bg-[var(--vp-color-background-contextual-overlay)]",
  "vp-surfaces-bg-var-vsp-colors-backgroundcontextualsuccesssubtle":
    "bg-[var(--vp-color-background-contextual-success-subtle)]",
  "vp-surfaces-bg-var-vsp-colors-backgroundsurfacetertiary":
    "bg-[var(--vp-color-background-surface-tertiary)]",
  "vp-surfaces-bg-background": "bg-background",
  "vp-surfaces-bg-background-muted": "bg-background-muted",
  "vp-surfaces-bg-border": "bg-border",
  "vp-surfaces-bg-brand": "bg-brand",
  "vp-surfaces-bg-danger-subtle": "bg-danger-subtle",
  "vp-surfaces-bg-foreground": "bg-foreground",
  "vp-surfaces-bg-muted-50": "bg-muted/50",
  "vp-surfaces-bg-overlay": "bg-overlay",
  "vp-surfaces-bg-overlay-evaluated": "bg-overlay-evaluated",
  "vp-surfaces-bg-popover": "bg-popover",
  "vp-surfaces-bg-secondary": "bg-secondary",
  "vp-surfaces-bg-success-subtle": "bg-success-subtle",
  "vp-surfaces-bg-tertiary": "bg-tertiary",
  "vp-surfaces-bg-toast": "bg-toast",
  "vp-surfaces-bg-warning-subtle": "bg-warning-subtle",
  "vp-surfaces-p-2": "p-2",
  "vp-surfaces-p-4": "p-4",
  "vp-surfaces-p-var-component-toast-bar-p-14":
    "p-[var(--vp-space-surface-inline-inset)]",
  "vp-surfaces-p-px": "p-px",
  "vp-surfaces-px-2": "px-2",
  "vp-surfaces-px-6": "px-6",
  "vp-surfaces-px-8px": "px-[var(--vp-space-stack-sm)]",
  "vp-surfaces-px-16px": "px-[var(--vp-space-stack-lg)]",
  "vp-surfaces-px-22px": "px-[var(--vp-space-screen-inset)]",
  "vp-surfaces-px-var-component-bottom-sheet-px-22":
    "px-[var(--vp-space-screen-inset)]",
  "vp-surfaces-px-var-component-dialog-px-22":
    "px-[var(--vp-space-screen-inset)]",
  "vp-surfaces-px-var-component-inform-message-px-14":
    "px-[var(--vp-space-surface-inline-inset)]",
  "vp-surfaces-py-3": "py-3",
  "vp-surfaces-py-8px": "py-[var(--vp-space-stack-sm)]",
  "vp-surfaces-py-10px": "py-[10px]",
  "vp-surfaces-py-16px": "py-[var(--vp-space-stack-lg)]",
  "vp-surfaces-py-var-component-bottom-sheet-py-8":
    "py-[var(--vp-space-stack-sm)]",
  "vp-surfaces-py-var-component-dialog-py-20":
    "py-[var(--vp-space-surface-amount-inset)]",
  "vp-surfaces-py-var-component-inform-message-py-4":
    "py-[var(--vp-space-inline-xs)]",
  "vp-surfaces-py-var-component-inform-message-py-12":
    "py-[var(--vp-space-stack-md)]",
  "vp-surfaces-py-var-component-toast-bar-py-4":
    "py-[var(--vp-space-inline-xs)]",
  "vp-surfaces-pt-5": "pt-5",
  "vp-surfaces-pt-4px": "pt-[var(--vp-space-inline-xs)]",
  "vp-surfaces-pt-8px": "pt-[var(--vp-space-stack-sm)]",
  "vp-surfaces-pt-24px": "pt-[var(--vp-space-section-gap)]",
  "vp-surfaces-pt-var-component-dialog-pt-16": "pt-[var(--vp-space-stack-lg)]",
  "vp-surfaces-pb-2": "pb-2",
  "vp-surfaces-pb-4": "pb-4",
  "vp-surfaces-pb-24px": "pb-[var(--vp-space-section-gap)]",
  "vp-surfaces-pb-var-component-bottom-sheet-pb-4":
    "pb-[var(--vp-space-inline-xs)]",
  "vp-surfaces-pb-var-component-dialog-pb-20":
    "pb-[var(--vp-space-surface-amount-inset)]",
  "vp-surfaces-typo-title-m": "vp-type-title-m",
  "vp-surfaces-typo-caption-m-caps": "vp-type-caption-m-caps",
  "vp-surfaces-typo-body-s": "vp-type-body-s",
  "vp-surfaces-typo-caption-s": "vp-type-caption-s",
  "vp-surfaces-typo-title-s": "vp-type-title-s",
  "vp-surfaces-text-lg": "text-[length:var(--vp-type-title-m-size)]",
  "vp-surfaces-text-md": "text-[length:var(--vp-type-body-m-size)]",
  "vp-surfaces-text-sm": "text-[length:var(--vp-type-body-s-size)]",
  "vp-surfaces-text-xs": "text-[length:var(--vp-type-body-xs-size)]",
  "vp-surfaces-leading-5": "leading-[var(--vp-type-body-s-line-height)]",
  "vp-surfaces-leading-6": "leading-[var(--vp-type-body-m-line-height)]",
  "vp-surfaces-font-medium": "font-[number:var(--vp-type-title-s-subtle-weight)]",
  "vp-surfaces-font-normal": "font-[number:var(--vp-type-body-m-weight)]",
  "vp-surfaces-font-semibold": "font-[number:var(--vp-type-title-s-weight)]",
  "vp-surfaces-tracking-0-005em": "tracking-[var(--vp-type-title-m-letter-spacing)]",
  "vp-surfaces-tracking-wider": "tracking-[var(--vp-type-caption-m-caps-letter-spacing)]",
  "vp-surfaces--text-foreground-warning": "!text-foreground-warning",
  "vp-surfaces-text-var-vsp-colors-foregroundinfo":
    "text-[var(--vp-color-foreground-info)]",
  "vp-surfaces-text-var-vsp-colors-foregroundwarning":
    "text-[var(--vp-color-foreground-warning)]",
  "vp-surfaces-text-background": "text-background",
  "vp-surfaces-text-brand-foreground": "text-brand-foreground",
  "vp-surfaces-text-destructive": "text-destructive",
  "vp-surfaces-text-foreground": "text-foreground",
  "vp-surfaces-text-foreground-danger": "text-foreground-danger",
  "vp-surfaces-text-foreground-info": "text-foreground-info",
  "vp-surfaces-text-foreground-secondary": "text-foreground-secondary",
  "vp-surfaces-text-foreground-success": "text-foreground-success",
  "vp-surfaces-text-foreground-warning": "text-foreground-warning",
  "vp-surfaces-text-muted-foreground": "text-muted-foreground",
  "vp-surfaces-text-popover-foreground": "text-popover-foreground",
  "vp-surfaces-text-success": "text-success",
  "vp-surfaces-text-warning": "text-warning",
  "vp-surfaces-shadow-lg": "shadow-lg",
  "vp-surfaces-shadow-md": "shadow-md",
  "vp-surfaces-shadow-sheet": "shadow-sheet",
  "vp-surfaces-shadow-xl": "shadow-xl",
  "vp-surfaces-ring-offset-background": "ring-offset-background",
  "vp-surfaces-backdrop-blur-5px": "backdrop-blur-[5px]",
  "vp-surfaces-backdrop-blur-10px": "backdrop-blur-[10px]",
  "vp-surfaces-transition": "transition",
  "vp-surfaces-transition-color-box-shadow": "transition-[color,box-shadow]",
  "vp-surfaces-transition-all": "transition-all",
  "vp-surfaces-transition-colors": "transition-colors",
  "vp-surfaces-transition-opacity": "transition-opacity",
  "vp-surfaces-duration-100": "duration-100",
  "vp-surfaces-duration-150": "duration-150",
  "vp-surfaces-duration-200": "duration-200",
  "vp-surfaces-ease-in-out": "ease-in-out",
  "vp-surfaces-hover-bg-muted-50": "hover:bg-muted/50",
  "vp-surfaces-hover-text-foreground": "hover:text-foreground",
  "vp-surfaces-focus-ring-2": "focus:ring-2",
  "vp-surfaces-focus-ring-ring": "focus:ring-ring",
  "vp-surfaces-focus-ring-offset-2": "focus:ring-offset-2",
  "vp-surfaces-focus-visible-ring-1": "focus-visible:ring-1",
  "vp-surfaces-focus-visible-ring-2": "focus-visible:ring-2",
  "vp-surfaces-focus-visible-ring-3px": "focus-visible:ring-[3px]",
  "vp-surfaces-focus-visible-ring-ring": "focus-visible:ring-ring",
  "vp-surfaces-focus-visible-ring-ring-50": "focus-visible:ring-ring/50",
  "vp-surfaces-focus-visible-outline-1": "focus-visible:outline-1",
  "vp-surfaces-active-bg-brand-pressed": "active:bg-brand-pressed",
  "vp-surfaces-active-bg-secondary": "active:bg-secondary",
  "vp-surfaces-has-aria-expanded-bg-muted-50": "has-aria-expanded:bg-muted/50",
  "vp-surfaces-data-side-bottom-slide-in-from-top-2":
    "data-[side=bottom]:slide-in-from-top-2",
  "vp-surfaces-data-side-left-slide-in-from-right-2":
    "data-[side=left]:slide-in-from-right-2",
  "vp-surfaces-data-side-right-slide-in-from-left-2":
    "data-[side=right]:slide-in-from-left-2",
  "vp-surfaces-data-side-top-slide-in-from-bottom-2":
    "data-[side=top]:slide-in-from-bottom-2",
  "vp-surfaces-data-state-closed-animate-out":
    "data-[state=closed]:animate-out",
  "vp-surfaces-data-state-closed-duration-300":
    "data-[state=closed]:duration-300",
  "vp-surfaces-data-state-closed-fade-out-0": "data-[state=closed]:fade-out-0",
  "vp-surfaces-data-state-closed-zoom-out-95":
    "data-[state=closed]:zoom-out-95",
  "vp-surfaces-data-state-closed-slide-out-to-bottom":
    "data-[state=closed]:slide-out-to-bottom",
  "vp-surfaces-data-state-closed-slide-out-to-left":
    "data-[state=closed]:slide-out-to-left",
  "vp-surfaces-data-state-closed-slide-out-to-right":
    "data-[state=closed]:slide-out-to-right",
  "vp-surfaces-data-state-closed-slide-out-to-top":
    "data-[state=closed]:slide-out-to-top",
  "vp-surfaces-data-state-open-animate-in": "data-[state=open]:animate-in",
  "vp-surfaces-data-state-open-bg-secondary": "data-[state=open]:bg-secondary",
  "vp-surfaces-data-state-open-duration-500": "data-[state=open]:duration-500",
  "vp-surfaces-data-state-open-fade-in-0": "data-[state=open]:fade-in-0",
  "vp-surfaces-data-state-open-zoom-in-95": "data-[state=open]:zoom-in-95",
  "vp-surfaces-data-state-open-slide-in-from-bottom":
    "data-[state=open]:slide-in-from-bottom",
  "vp-surfaces-data-state-open-slide-in-from-left":
    "data-[state=open]:slide-in-from-left",
  "vp-surfaces-data-state-open-slide-in-from-right":
    "data-[state=open]:slide-in-from-right",
  "vp-surfaces-data-state-open-slide-in-from-top":
    "data-[state=open]:slide-in-from-top",
  "vp-surfaces-data-state-selected-bg-muted": "data-[state=selected]:bg-muted",
  "vp-surfaces-sm-max-w-sm": "sm:max-w-sm",
  "vp-surfaces-sm-gap-2-5": "sm:gap-2.5",
  "vp-surfaces-dark-bg-danger-subtle": "dark:bg-danger-subtle",
  "vp-surfaces-dark-bg-muted": "dark:bg-muted",
  "vp-surfaces-dark-bg-success-subtle": "dark:bg-success-subtle",
  "vp-surfaces-dark-bg-warning-subtle": "dark:bg-warning-subtle",
  "vp-surfaces--p-text-foreground-tertiary": "[&_p]:!text-foreground-tertiary",
  "vp-surfaces--span-text-foreground-danger": "[&_span]:text-foreground-danger",
  "vp-surfaces--svg-text-foreground-danger": "[&_svg]:text-foreground-danger",
  "vp-surfaces--tr-border-b": "[&_tr]:border-b",
  "vp-surfaces--tr-last-child-border-0": "[&_tr:last-child]:border-0",
  "vp-surfaces--has-data-history-keyboard-data-sheet-home-hidden":
    "[&:has([data-history-keyboard])>[data-sheet-home]]:hidden",
  "vp-surfaces--has-data-history-keyboard-data-sheet-scroll-pb-0":
    "[&:has([data-history-keyboard])>[data-sheet-scroll]]:pb-0",
  "vp-surfaces--has-role-checkbox-pr-0": "[&:has([role=checkbox])]:pr-0",
  "vp-surfaces--h-20px": "[&>*]:h-[20px]",
  "vp-surfaces--w-20px": "[&>*]:w-[20px]",
  "vp-surfaces--role-checkbox-translate-y-2px":
    "[&>[role=checkbox]]:translate-y-[2px]",
  "vp-surfaces--div-first-child-size-6": "[&>div:first-child]:size-6",
  "vp-surfaces--div-first-child-h-auto": "[&>div:first-child]:h-auto",
  "vp-surfaces--div-first-child-overflow-visible":
    "[&>div:first-child]:overflow-visible",
  "vp-surfaces--div-first-child-rounded-none":
    "[&>div:first-child]:rounded-none",
  "vp-surfaces--div-first-child-bg-transparent":
    "[&>div:first-child]:bg-transparent",
  "vp-surfaces--div-first-child-text-foreground":
    "[&>div:first-child]:text-foreground",
  "vp-surfaces--div-first-child-data-slot-avatar-fallback-bg-transparent":
    "[&>div:first-child_[data-slot=avatar-fallback]]:!bg-transparent",
  "vp-surfaces--div-first-child-data-slot-avatar-bg-transparent":
    "[&>div:first-child_[data-slot=avatar]]:!bg-transparent",
  "vp-surfaces--div-first-child-has-data-slot-service-icon-data-art-3d-overflow-visible":
    "[&>div:first-child:has([data-slot=service-icon],[data-art-3d])]:overflow-visible",
  "vp-surfaces--div-first-child-has-data-slot-service-icon-data-art-3d-rounded-none":
    "[&>div:first-child:has([data-slot=service-icon],[data-art-3d])]:rounded-none",
  "vp-surfaces--div-first-child-has-data-slot-service-icon-data-art-3d-bg-transparent":
    "[&>div:first-child:has([data-slot=service-icon],[data-art-3d])]:bg-transparent",
  "vp-surfaces--div-div-first-child-empty-hidden":
    "[&>div>div:first-child:empty]:hidden",
  "vp-surfaces--svg-size-3-5": "[&>svg]:size-3.5",
  "vp-surfaces--tr-last-border-b-0": "[&>tr]:last:border-b-0",
};
const ownedClasses = Object.fromEntries(
  Object.entries(utilities).map(([owned, utility]) => [utility, owned])
);
export function createSurfaceClassNames(
  merge: (...values: ClassValue[]) => string
) {
  return (...values: ClassValue[]) => {
    const ownedByUtility: Record<string, string> = {};
    const original = clsx(values)
      .split(/\s+/)
      .map((name) => {
        const utility = utilities[name];
        if (!utility) return name;
        ownedByUtility[utility] = name;
        return utility;
      })
      .join(" ");
    return merge(original)
      .split(/\s+/)
      .map((name) => ownedByUtility[name] ?? ownedClasses[name] ?? name)
      .join(" ");
  };
}
