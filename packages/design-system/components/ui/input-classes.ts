/* Keeps existing className merging semantics for Batch B controls, ARCHITECTURE §4.4.
 * Resolve owned class names to their original utility groups before the host merger runs.
 * This preserves existing caller overrides while the owned styles use semantic tokens. */
import { clsx, type ClassValue } from "clsx";
const utilities: Record<string, string> = {
  // Batch C exports glassMaterial to SearchBar; retain its existing merge groups.
  "vp-surfaces-bg-overlay-evaluated": "bg-overlay-evaluated",
  "vp-surfaces-backdrop-blur-10px": "backdrop-blur-[10px]",
  "vp-surfaces-shadow-sheet": "shadow-sheet",
  "vp-inputs-sr-only": "sr-only",
  "vp-inputs-inset-0": "inset-0",
  "vp-inputs-inset-x-0": "inset-x-0",
  "vp-inputs-top-0": "top-0",
  "vp-inputs-top-1-2": "top-1/2",
  "vp-inputs-top-7px": "top-[7px]",
  "vp-inputs-right-0": "right-0",
  "vp-inputs-right-2": "right-2",
  "vp-inputs-right-search-bar-px-16": "right-[var(--vp-space-stack-lg)]",
  "vp-inputs-bottom-0": "bottom-0",
  "vp-inputs-left-0": "left-0",
  "vp-inputs-left-1-2": "left-1/2",
  "vp-inputs-left-2": "left-2",
  "vp-inputs--mx-1": "-mx-1",
  "vp-inputs-my-1": "my-1",
  "vp-inputs-mt-1": "mt-1",
  "vp-inputs-mt-2": "mt-2",
  "vp-inputs-mt-2px": "mt-[2px]",
  "vp-inputs-ml-2": "ml-2",
  "vp-inputs-ml-auto": "ml-auto",
  "vp-inputs-size-cell-size": "size-(--cell-size)",
  "vp-inputs-size-2": "size-2",
  "vp-inputs-size-3-5": "size-3.5",
  "vp-inputs-size-4": "size-4",
  "vp-inputs-size-6px": "size-[6px]",
  "vp-inputs-size-18px": "size-[18px]",
  "vp-inputs-size-auto": "size-auto",
  "vp-inputs-h-cell-size": "h-(--cell-size)",
  "vp-inputs-h-4": "h-4",
  "vp-inputs-h-5": "h-5",
  "vp-inputs-h-6": "h-6",
  "vp-inputs-h-8": "h-8",
  "vp-inputs-h-9": "h-9",
  "vp-inputs-h-2px": "h-[2px]",
  "vp-inputs-h-10px": "h-[10px]",
  "vp-inputs-h-16px": "h-[16px]",
  "vp-inputs-h-28px": "h-[28px]",
  "vp-inputs-h-36px": "h-[36px]",
  "vp-inputs-h-42px": "h-[42px]",
  "vp-inputs-h-46px": "h-[46px]",
  "vp-inputs-h-48px": "h-[48px]",
  "vp-inputs-h-64px": "h-[64px]",
  "vp-inputs-h-calc-100-1px": "h-[calc(100%-1px)]",
  "vp-inputs-h-pin-input-h-56": "h-[var(--vp-size-inputs-pin-height)]",
  "vp-inputs-h-search-bar-h-44": "h-[var(--vp-size-touch-target)]",
  "vp-inputs-h-tab-h-2": "h-[var(--vp-size-inputs-focus-stroke)]",
  "vp-inputs-h-var-radix-select-trigger-height":
    "h-[var(--radix-select-trigger-height)]",
  "vp-inputs-h-full": "h-full",
  "vp-inputs-h-px": "h-px",
  "vp-inputs-max-h-radix-dropdown-menu-content-available-height":
    "max-h-(--radix-dropdown-menu-content-available-height)",
  "vp-inputs-max-h-radix-select-content-available-height":
    "max-h-(--radix-select-content-available-height)",
  "vp-inputs-max-h-dropdown-max-h-220":
    "max-h-[var(--vp-size-inputs-menu-maximum)]",
  "vp-inputs-min-h-20px": "min-h-[20px]",
  "vp-inputs-min-h-date-field-min-h-58": "min-h-[var(--vp-size-inputs-field)]",
  "vp-inputs-min-h-dropdown-min-h-44": "min-h-[var(--vp-size-touch-target)]",
  "vp-inputs-min-h-dropdown-min-h-58": "min-h-[var(--vp-size-inputs-field)]",
  "vp-inputs-min-h-tab-min-h-44": "min-h-[var(--vp-size-touch-target)]",
  "vp-inputs-min-h-text-area-min-h-120":
    "min-h-[var(--vp-size-inputs-text-area)]",
  "vp-inputs-min-h-text-field-min-h-58": "min-h-[var(--vp-size-inputs-field)]",
  "vp-inputs-w-cell-size": "w-(--cell-size)",
  "vp-inputs-w-4": "w-4",
  "vp-inputs-w-5": "w-5",
  "vp-inputs-w-6": "w-6",
  "vp-inputs-w-20px": "w-[20px]",
  "vp-inputs-w-24px": "w-[24px]",
  "vp-inputs-w-48px": "w-[48px]",
  "vp-inputs-w-150px": "w-[150px]",
  "vp-inputs-w-pin-input-w-48": "w-[var(--vp-size-inputs-pin-width)]",
  "vp-inputs-w-fit": "w-fit",
  "vp-inputs-w-full": "w-full",
  "vp-inputs-w-max": "w-max",
  "vp-inputs-w-px": "w-px",
  "vp-inputs-max-w-full": "max-w-full",
  "vp-inputs-max-w-none": "max-w-none",
  "vp-inputs-min-w-cell-size": "min-w-(--cell-size)",
  "vp-inputs-min-w-0": "min-w-0",
  "vp-inputs-min-w-8rem": "min-w-[8rem]",
  "vp-inputs-min-w-var-radix-select-trigger-width":
    "min-w-[var(--radix-select-trigger-width)]",
  "vp-inputs-min-w-full": "min-w-full",
  "vp-inputs-animate-in": "animate-in",
  "vp-inputs-scroll-my-1": "scroll-my-1",
  "vp-inputs-gap-1": "gap-1",
  "vp-inputs-gap-1-5": "gap-1.5",
  "vp-inputs-gap-2": "gap-2",
  "vp-inputs-gap-4": "gap-4",
  "vp-inputs-gap-4px": "gap-[var(--vp-space-inline-xs)]",
  "vp-inputs-gap-6px": "gap-[var(--vp-space-inline-sm)]",
  "vp-inputs-gap-8px": "gap-[var(--vp-space-stack-sm)]",
  "vp-inputs-gap-12px": "gap-[var(--vp-space-stack-md)]",
  "vp-inputs-gap-16px": "gap-[var(--vp-space-stack-lg)]",
  "vp-inputs-gap-24px": "gap-[var(--vp-space-section-gap)]",
  "vp-inputs-gap-date-field-gap-2": "gap-[var(--vp-space-input-label-gap)]",
  "vp-inputs-gap-date-field-gap-16": "gap-[var(--vp-space-stack-lg)]",
  "vp-inputs-gap-dropdown-gap-2": "gap-[var(--vp-space-input-label-gap)]",
  "vp-inputs-gap-dropdown-gap-16": "gap-[var(--vp-space-stack-lg)]",
  "vp-inputs-gap-pin-input-gap-8": "gap-[var(--vp-space-stack-sm)]",
  "vp-inputs-gap-search-bar-gap-8": "gap-[var(--vp-space-stack-sm)]",
  "vp-inputs-gap-text-field-gap-2": "gap-[var(--vp-space-input-label-gap)]",
  "vp-inputs-gap-text-field-gap-16": "gap-[var(--vp-space-stack-lg)]",
  "vp-inputs-rounded-8": "rounded-8",
  "vp-inputs-rounded-14": "rounded-14",
  "vp-inputs-rounded-16": "rounded-16",
  "vp-inputs-rounded-full": "rounded-full",
  "vp-inputs-rounded-lg": "rounded-lg",
  "vp-inputs-rounded-md": "rounded-md",
  "vp-inputs-rounded-none": "rounded-none",
  "vp-inputs-rounded-sm": "rounded-sm",
  "vp-inputs-rounded-t-full": "rounded-t-full",
  "vp-inputs-rounded-l-md": "rounded-l-md",
  "vp-inputs-rounded-r-md": "rounded-r-md",
  "vp-inputs-rounded-bl-8": "rounded-bl-8",
  "vp-inputs-border": "border",
  "vp-inputs-border-0": "border-0",
  "vp-inputs-border-2": "border-2",
  "vp-inputs-border-1-5px": "border-[1.5px]",
  "vp-inputs-border-b": "border-b",
  "vp-inputs-border-b-2": "border-b-2",
  "vp-inputs-border-caret-accent": "border-[var(--vp-color-decor-foreground-blue)]",
  "vp-inputs-border-disabled-foreground": "border-[var(--vp-color-disabled-foreground)]",
  "vp-inputs-border-borderfocusring":
    "border-[var(--vp-color-border-focus-ring)]",
  "vp-inputs-border-borderprimary": "border-[var(--vp-color-border-primary)]",
  "vp-inputs-border-border": "border-border",
  "vp-inputs-border-border-bold": "border-border-bold",
  "vp-inputs-border-border-brand": "border-border-brand",
  "vp-inputs-border-border-secondary": "border-border-secondary",
  "vp-inputs-border-danger": "border-danger",
  "vp-inputs-border-disabled-border": "border-disabled-border",
  "vp-inputs-border-foreground-danger": "border-foreground-danger",
  "vp-inputs-border-input": "border-input",
  "vp-inputs-border-transparent": "border-transparent",
  "vp-inputs--bg-overlay-evaluated": "!bg-overlay-evaluated",
  "vp-inputs-bg-foregroundcaret": "bg-[var(--vp-color-foreground-caret)]",
  "vp-inputs-bg-accent": "bg-accent",
  "vp-inputs-bg-background": "bg-background",
  "vp-inputs-bg-background-brand-secondary": "bg-background-brand-secondary",
  "vp-inputs-bg-background-muted": "bg-background-muted",
  "vp-inputs-bg-border": "bg-border",
  "vp-inputs-bg-border-brand": "bg-border-brand",
  "vp-inputs-bg-border-secondary": "bg-border-secondary",
  "vp-inputs-bg-danger": "bg-danger",
  "vp-inputs-bg-disabled-bg": "bg-disabled-bg",
  "vp-inputs-bg-disabled-fg": "bg-disabled-fg",
  "vp-inputs-bg-foreground": "bg-foreground",
  "vp-inputs-bg-foreground-danger": "bg-foreground-danger",
  "vp-inputs-bg-muted": "bg-muted",
  "vp-inputs-bg-popover": "bg-popover",
  "vp-inputs-bg-search": "bg-search",
  "vp-inputs-bg-secondary": "bg-secondary",
  "vp-inputs-bg-transparent": "bg-transparent",
  "vp-inputs-p-0": "p-0",
  "vp-inputs-p-1": "p-1",
  "vp-inputs-p-3": "p-3",
  "vp-inputs-p-10px": "p-[var(--vp-space-input-block-inset)]",
  "vp-inputs-p-tabs-p-3": "p-[var(--vp-space-inline-sm)]",
  "vp-inputs-px-cell-size": "px-(--cell-size)",
  "vp-inputs-px-0": "px-0",
  "vp-inputs-px-2": "px-2",
  "vp-inputs-px-3": "px-3",
  "vp-inputs-px-4px": "px-[var(--vp-space-inline-xs)]",
  "vp-inputs-px-10px": "px-[var(--vp-space-input-block-inset)]",
  "vp-inputs-px-14px": "px-[var(--vp-space-input-inline-inset)]",
  "vp-inputs-px-16px": "px-[var(--vp-space-stack-lg)]",
  "vp-inputs-px-24px": "px-[var(--vp-space-section-gap)]",
  "vp-inputs-px-date-field-px-14": "px-[var(--vp-space-input-inline-inset)]",
  "vp-inputs-px-dropdown-px-14": "px-[var(--vp-space-input-inline-inset)]",
  "vp-inputs-px-search-bar-px-16": "px-[var(--vp-space-stack-lg)]",
  "vp-inputs-px-text-area-px-14": "px-[var(--vp-space-input-inline-inset)]",
  "vp-inputs-px-text-field-px-14": "px-[var(--vp-space-input-inline-inset)]",
  "vp-inputs-py-1": "py-1",
  "vp-inputs-py-1-5": "py-1.5",
  "vp-inputs-py-2": "py-2",
  "vp-inputs-py-6px": "py-[var(--vp-space-inline-sm)]",
  "vp-inputs-py-8px": "py-[var(--vp-space-stack-sm)]",
  "vp-inputs-py-10px": "py-[var(--vp-space-input-block-inset)]",
  "vp-inputs-py-12px": "py-[var(--vp-space-stack-md)]",
  "vp-inputs-py-date-field-py-10": "py-[var(--vp-space-input-block-inset)]",
  "vp-inputs-py-dropdown-py-10": "py-[var(--vp-space-input-block-inset)]",
  "vp-inputs-py-text-area-py-10": "py-[var(--vp-space-input-block-inset)]",
  "vp-inputs-py-text-field-py-10": "py-[var(--vp-space-input-block-inset)]",
  "vp-inputs-pt-12px": "pt-[var(--vp-space-stack-md)]",
  "vp-inputs-pr-1": "pr-1",
  "vp-inputs-pr-2": "pr-2",
  "vp-inputs-pr-8": "pr-8",
  "vp-inputs-pr-2px": "pr-[var(--vp-space-input-label-gap)]",
  "vp-inputs-pb-8px": "pb-[var(--vp-space-stack-sm)]",
  "vp-inputs-pl-2": "pl-2",
  "vp-inputs-pl-8": "pl-8",
  "vp-inputs-typo-heading-xl": "[font-family:var(--vp-type-heading-xl-family)] text-[length:var(--vp-type-heading-xl-size)] leading-[var(--vp-type-heading-xl-line-height)] font-[number:var(--vp-type-heading-xl-weight)] tracking-[var(--vp-type-heading-xl-letter-spacing)]",
  "vp-inputs-typo-title-l": "[font-family:var(--vp-type-title-l-family)] text-[length:var(--vp-type-title-l-size)] leading-[var(--vp-type-title-l-line-height)] font-[number:var(--vp-type-title-l-weight)] tracking-[var(--vp-type-title-l-letter-spacing)]",
  "vp-inputs-typo-title-m": "[font-family:var(--vp-type-title-m-family)] text-[length:var(--vp-type-title-m-size)] leading-[var(--vp-type-title-m-line-height)] font-[number:var(--vp-type-title-m-weight)] tracking-[var(--vp-type-title-m-letter-spacing)]",
  "vp-inputs-typo-title-m-subtle": "[font-family:var(--vp-type-title-m-subtle-family)] text-[length:var(--vp-type-title-m-subtle-size)] leading-[var(--vp-type-title-m-subtle-line-height)] font-[number:var(--vp-type-title-m-subtle-weight)] tracking-[var(--vp-type-title-m-subtle-letter-spacing)]",
  "vp-inputs-typo-body-s": "[font-family:var(--vp-type-body-s-family)] text-[length:var(--vp-type-body-s-size)] leading-[var(--vp-type-body-s-line-height)] font-[number:var(--vp-type-body-s-weight)] tracking-[var(--vp-type-body-s-letter-spacing)]",
  "vp-inputs-typo-body-xs": "[font-family:var(--vp-type-body-xs-family)] text-[length:var(--vp-type-body-xs-size)] leading-[var(--vp-type-body-xs-line-height)] font-[number:var(--vp-type-body-xs-weight)] tracking-[var(--vp-type-body-xs-letter-spacing)]",
  "vp-inputs-typo-caption-m": "[font-family:var(--vp-type-caption-m-family)] text-[length:var(--vp-type-caption-m-size)] leading-[var(--vp-type-caption-m-line-height)] font-[number:var(--vp-type-caption-m-weight)] tracking-[var(--vp-type-caption-m-letter-spacing)]",
  "vp-inputs-typo-caption-m-subtle": "[font-family:var(--vp-type-caption-m-subtle-family)] text-[length:var(--vp-type-caption-m-subtle-size)] leading-[var(--vp-type-caption-m-subtle-line-height)] font-[number:var(--vp-type-caption-m-subtle-weight)] tracking-[var(--vp-type-caption-m-subtle-letter-spacing)]",
  "vp-inputs-typo-title-xs": "[font-family:var(--vp-type-title-xs-family)] text-[length:var(--vp-type-title-xs-size)] leading-[var(--vp-type-title-xs-line-height)] font-[number:var(--vp-type-title-xs-weight)] tracking-[var(--vp-type-title-xs-letter-spacing)]",
  "vp-inputs-typo-title-xs-subtle": "[font-family:var(--vp-type-title-xs-subtle-family)] text-[length:var(--vp-type-title-xs-subtle-size)] leading-[var(--vp-type-title-xs-subtle-line-height)] font-[number:var(--vp-type-title-xs-subtle-weight)] tracking-[var(--vp-type-title-xs-subtle-letter-spacing)]",
  "vp-inputs-text-base": "text-[length:var(--vp-type-body-m-size)]",
  "vp-inputs-text-sm": "text-[length:var(--vp-type-body-s-size)]",
  "vp-inputs-text-xl": "text-[length:var(--vp-type-body-l-size)]",
  "vp-inputs-text-xs": "text-[length:var(--vp-type-body-xs-size)]",
  "vp-inputs-text-0-8rem": "text-[length:var(--vp-type-caption-m-size)]",
  "vp-inputs-text-8px": "text-[length:var(--vp-type-input-key-letter-size)]",
  "vp-inputs-text-22px": "text-[length:var(--vp-type-input-key-digit-size)]",
  "vp-inputs-leading-5": "leading-5",
  "vp-inputs-leading-10px": "leading-[var(--vp-type-input-key-letter-line-height)]",
  "vp-inputs-leading-24px": "leading-[var(--vp-type-body-m-line-height)]",
  "vp-inputs-leading-none": "leading-none",
  "vp-inputs-font-medium": "font-[number:var(--vp-type-control-label-weight)]",
  "vp-inputs-font-normal": "font-[number:var(--vp-type-body-m-weight)]",
  "vp-inputs-font-semibold": "font-[number:var(--vp-type-title-s-weight)]",
  "vp-inputs-tracking-2px": "tracking-[var(--vp-type-input-key-letter-letter-spacing)]",
  "vp-inputs-tracking-widest": "tracking-widest",
  "vp-inputs-text-color-disabledforeground":
    "text-[color:var(--vp-color-disabled-foreground)]",
  "vp-inputs-text-color-foregrounddanger":
    "text-[color:var(--vp-color-foreground-danger)]",
  "vp-inputs-text-color-foregroundprimary":
    "text-[color:var(--vp-color-foreground-primary)]",
  "vp-inputs-text-color-foregroundsecondary":
    "text-[color:var(--vp-color-foreground-secondary)]",
  "vp-inputs-text-foregroundplaceholder":
    "text-[var(--vp-color-foreground-placeholder)]",
  "vp-inputs-text-accent-foreground": "text-accent-foreground",
  "vp-inputs-text-danger": "text-danger",
  "vp-inputs-text-disabled-fg": "text-disabled-fg",
  "vp-inputs-text-foreground": "text-foreground",
  "vp-inputs-text-foreground-danger": "text-foreground-danger",
  "vp-inputs-text-foreground-secondary": "text-foreground-secondary",
  "vp-inputs-text-foreground-tertiary": "text-foreground-tertiary",
  "vp-inputs-text-foreground-60": "text-foreground/60",
  "vp-inputs-text-muted-foreground": "text-muted-foreground",
  "vp-inputs-text-popover-foreground": "text-popover-foreground",
  "vp-inputs-tabular-nums": "tabular-nums",
  "vp-inputs-caret-foregroundcaret": "caret-[var(--vp-color-foreground-caret)]",
  "vp-inputs-caret-transparent": "caret-transparent",
  "vp-inputs-shadow-0-0-4px-caret-accent": "shadow-[0_0_4px_var(--vp-color-decor-foreground-blue)]",
  "vp-inputs-shadow-inset-0-0-0-1px-borderfocusring":
    "shadow-[inset_0_0_0_1px_var(--vp-size-inputs-stroke)]",
  "vp-inputs-shadow-inset-0-0-0-2px-borderfocusring":
    "shadow-[inset_0_0_0_2px_var(--vp-size-inputs-focus-stroke)]",
  "vp-inputs-shadow-lg": "shadow-lg",
  "vp-inputs-shadow-md": "shadow-md",
  "vp-inputs-shadow-sm": "shadow-sm",
  "vp-inputs-shadow-xs": "shadow-xs",
  "vp-inputs-transition-background-color-border-color-box-shadow":
    "transition-[background-color,border-color,box-shadow]",
  "vp-inputs-transition-color-box-shadow": "transition-[color,box-shadow]",
  "vp-inputs-transition-all": "transition-all",
  "vp-inputs-transition-colors": "transition-colors",
  "vp-inputs-transition-transform": "transition-transform",
  "vp-inputs-duration-100": "duration-100",
  "vp-inputs-duration-150": "duration-150",
  "vp-inputs-duration-200": "duration-200",
  "vp-inputs--cell-size-spacing-8": "[--cell-size:--spacing(8)]",
  "vp-inputs-group-data-focused-true-day-relative":
    "group-data-[focused=true]/day:relative",
  "vp-inputs-group-data-focused-true-day-z-10":
    "group-data-[focused=true]/day:z-10",
  "vp-inputs-group-data-focused-true-day-border-ring":
    "group-data-[focused=true]/day:border-ring",
  "vp-inputs-group-data-focused-true-day-ring-3px":
    "group-data-[focused=true]/day:ring-[3px]",
  "vp-inputs-group-data-focused-true-day-ring-ring-50":
    "group-data-[focused=true]/day:ring-ring/50",
  "vp-inputs-group-data-orientation-horizontal-tabs-h-9":
    "group-data-[orientation=horizontal]/tabs:h-9",
  "vp-inputs-group-data-orientation-vertical-tabs-h-fit":
    "group-data-[orientation=vertical]/tabs:h-fit",
  "vp-inputs-group-data-orientation-vertical-tabs-w-full":
    "group-data-[orientation=vertical]/tabs:w-full",
  "vp-inputs-group-data-orientation-vertical-tabs-flex-col":
    "group-data-[orientation=vertical]/tabs:flex-col",
  "vp-inputs-group-data-orientation-vertical-tabs-justify-start":
    "group-data-[orientation=vertical]/tabs:justify-start",
  "vp-inputs-group-data-variant-line-tabs-list-bg-transparent":
    "group-data-[variant=line]/tabs-list:bg-transparent",
  "vp-inputs-selection-bg-primary": "selection:bg-primary",
  "vp-inputs-selection-bg-transparent": "selection:bg-transparent",
  "vp-inputs-selection-text-primary-foreground":
    "selection:text-primary-foreground",
  "vp-inputs-file-h-7": "file:h-7",
  "vp-inputs-file-border-0": "file:border-0",
  "vp-inputs-file-bg-transparent": "file:bg-transparent",
  "vp-inputs-file-text-sm": "file:text-[length:var(--vp-type-body-s-size)]",
  "vp-inputs-file-font-medium": "file:font-[number:var(--vp-type-control-label-weight)]",
  "vp-inputs-file-text-foreground": "file:text-foreground",
  "vp-inputs-placeholder-font-normal": "placeholder:font-[number:var(--vp-type-body-m-weight)]",
  "vp-inputs-placeholder-text-color-foregroundtertiary":
    "placeholder:text-[color:var(--vp-color-foreground-tertiary)]",
  "vp-inputs-placeholder-text-foregroundplaceholder":
    "placeholder:text-[var(--vp-color-foreground-placeholder)]",
  "vp-inputs-placeholder-text-muted-foreground":
    "placeholder:text-muted-foreground",
  "vp-inputs-before-inset-0": "before:inset-0",
  "vp-inputs-before-rounded-inherit": "before:rounded-[inherit]",
  "vp-inputs-before-border": "before:border",
  "vp-inputs-before-border-1-5px": "before:border-[1.5px]",
  "vp-inputs-before-border-border": "before:border-border",
  "vp-inputs-before-border-disabled-border": "before:border-disabled-border",
  "vp-inputs-before-border-inverse": "before:border-inverse",
  "vp-inputs-after-bg-foreground": "after:bg-foreground",
  "vp-inputs-after-transition-opacity": "after:transition-opacity",
  "vp-inputs-group-data-orientation-horizontal-tabs-after-inset-x-0":
    "group-data-[orientation=horizontal]/tabs:after:inset-x-0",
  "vp-inputs-group-data-orientation-horizontal-tabs-after-bottom-5px":
    "group-data-[orientation=horizontal]/tabs:after:bottom-[-5px]",
  "vp-inputs-group-data-orientation-horizontal-tabs-after-h-0-5":
    "group-data-[orientation=horizontal]/tabs:after:h-0.5",
  "vp-inputs-group-data-orientation-vertical-tabs-after-inset-y-0":
    "group-data-[orientation=vertical]/tabs:after:inset-y-0",
  "vp-inputs-group-data-orientation-vertical-tabs-after-right-1":
    "group-data-[orientation=vertical]/tabs:after:-right-1",
  "vp-inputs-group-data-orientation-vertical-tabs-after-w-0-5":
    "group-data-[orientation=vertical]/tabs:after:w-0.5",
  "vp-inputs-hover-bg-secondary": "hover:bg-secondary",
  "vp-inputs-hover-text-foreground": "hover:text-foreground",
  "vp-inputs-focus-border-1-5px": "focus:border-[1.5px]",
  "vp-inputs-focus-border-borderfocusring":
    "focus:border-[var(--vp-color-border-focus-ring)]",
  "vp-inputs-focus-border-border-brand": "focus:border-border-brand",
  "vp-inputs-focus-border-foreground": "focus:border-foreground",
  "vp-inputs-focus-bg-accent": "focus:bg-accent",
  "vp-inputs-focus-text-accent-foreground": "focus:text-accent-foreground",
  "vp-inputs-focus-shadow-inset-0-0-0-1px-borderfocusring":
    "focus:shadow-[inset_0_0_0_1px_var(--vp-size-inputs-stroke)]",
  "vp-inputs-focus-visible-border-ring": "focus-visible:border-ring",
  "vp-inputs-focus-visible-ring-2": "focus-visible:ring-2",
  "vp-inputs-focus-visible-ring-3px": "focus-visible:ring-[3px]",
  "vp-inputs-focus-visible-ring-ring": "focus-visible:ring-ring",
  "vp-inputs-focus-visible-ring-ring-50": "focus-visible:ring-ring/50",
  "vp-inputs-focus-visible-ring-offset-2": "focus-visible:ring-offset-2",
  "vp-inputs-focus-visible-outline-1": "focus-visible:outline-1",
  "vp-inputs-focus-visible-outline-ring": "focus-visible:outline-ring",
  "vp-inputs-has-focus-border-ring": "has-focus:border-ring",
  "vp-inputs-has-focus-ring-3px": "has-focus:ring-[3px]",
  "vp-inputs-has-focus-ring-ring-50": "has-focus:ring-ring/50",
  "vp-inputs-aria-invalid-border-destructive":
    "aria-invalid:border-destructive",
  "vp-inputs-aria-invalid-ring-destructive-20":
    "aria-invalid:ring-destructive/20",
  "vp-inputs-aria-selected-text-muted-foreground":
    "aria-selected:text-muted-foreground",
  "vp-inputs-data-disabled-pointer-events-none":
    "data-[disabled]:pointer-events-none",
  "vp-inputs-data-disabled-opacity-50": "data-[disabled]:opacity-50",
  "vp-inputs-data-inset-pl-8": "data-[inset]:pl-8",
  "vp-inputs-data-orientation-horizontal-flex-col":
    "data-[orientation=horizontal]:flex-col",
  "vp-inputs-data-placeholder-text-muted-foreground":
    "data-[placeholder]:text-muted-foreground",
  "vp-inputs-data-range-end-true-rounded-md":
    "data-[range-end=true]:rounded-md",
  "vp-inputs-data-range-end-true-rounded-r-md":
    "data-[range-end=true]:rounded-r-md",
  "vp-inputs-data-range-end-true-bg-primary":
    "data-[range-end=true]:bg-primary",
  "vp-inputs-data-range-end-true-text-primary-foreground":
    "data-[range-end=true]:text-primary-foreground",
  "vp-inputs-data-range-middle-true-rounded-none":
    "data-[range-middle=true]:rounded-none",
  "vp-inputs-data-range-middle-true-bg-accent":
    "data-[range-middle=true]:bg-accent",
  "vp-inputs-data-range-middle-true-text-accent-foreground":
    "data-[range-middle=true]:text-accent-foreground",
  "vp-inputs-data-range-start-true-rounded-md":
    "data-[range-start=true]:rounded-md",
  "vp-inputs-data-range-start-true-rounded-l-md":
    "data-[range-start=true]:rounded-l-md",
  "vp-inputs-data-range-start-true-bg-primary":
    "data-[range-start=true]:bg-primary",
  "vp-inputs-data-range-start-true-text-primary-foreground":
    "data-[range-start=true]:text-primary-foreground",
  "vp-inputs-data-selected-single-true-bg-primary":
    "data-[selected-single=true]:bg-primary",
  "vp-inputs-data-selected-single-true-text-primary-foreground":
    "data-[selected-single=true]:text-primary-foreground",
  "vp-inputs-data-selected-true-rounded-none":
    "data-[selected=true]:rounded-none",
  "vp-inputs-data-side-bottom-translate-y-1":
    "data-[side=bottom]:translate-y-1",
  "vp-inputs-data-side-bottom-slide-in-from-top-2":
    "data-[side=bottom]:slide-in-from-top-2",
  "vp-inputs-data-side-left-translate-x-1": "data-[side=left]:-translate-x-1",
  "vp-inputs-data-side-left-slide-in-from-right-2":
    "data-[side=left]:slide-in-from-right-2",
  "vp-inputs-data-side-right-translate-x-1": "data-[side=right]:translate-x-1",
  "vp-inputs-data-side-right-slide-in-from-left-2":
    "data-[side=right]:slide-in-from-left-2",
  "vp-inputs-data-side-top-translate-y-1": "data-[side=top]:-translate-y-1",
  "vp-inputs-data-side-top-slide-in-from-bottom-2":
    "data-[side=top]:slide-in-from-bottom-2",
  "vp-inputs-data-size-default-h-9": "data-[size=default]:h-9",
  "vp-inputs-data-size-sm-h-8": "data-[size=sm]:h-8",
  "vp-inputs--data-slot-select-value-line-clamp-1":
    "*:data-[slot=select-value]:line-clamp-1",
  "vp-inputs--data-slot-select-value-flex": "*:data-[slot=select-value]:flex",
  "vp-inputs--data-slot-select-value-items-center":
    "*:data-[slot=select-value]:items-center",
  "vp-inputs--data-slot-select-value-gap-2": "*:data-[slot=select-value]:gap-2",
  "vp-inputs-data-state-active-bg-background":
    "data-[state=active]:bg-background",
  "vp-inputs-data-state-active-text-foreground":
    "data-[state=active]:text-foreground",
  "vp-inputs-group-data-variant-default-tabs-list-data-state-active-shadow-sm":
    "group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm",
  "vp-inputs-group-data-variant-line-tabs-list-data-state-active-bg-transparent":
    "group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent",
  "vp-inputs-group-data-variant-line-tabs-list-data-state-active-shadow-none":
    "group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none",
  "vp-inputs-group-data-variant-line-tabs-list-data-state-active-after-opacity-100":
    "group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",
  "vp-inputs-data-state-closed-animate-out": "data-[state=closed]:animate-out",
  "vp-inputs-data-state-closed-fade-out-0": "data-[state=closed]:fade-out-0",
  "vp-inputs-data-state-closed-zoom-out-95": "data-[state=closed]:zoom-out-95",
  "vp-inputs-data-state-open-animate-in": "data-[state=open]:animate-in",
  "vp-inputs-data-state-open-bg-accent": "data-[state=open]:bg-accent",
  "vp-inputs-data-state-open-text-accent-foreground":
    "data-[state=open]:text-accent-foreground",
  "vp-inputs-data-state-open-fade-in-0": "data-[state=open]:fade-in-0",
  "vp-inputs-data-state-open-zoom-in-95": "data-[state=open]:zoom-in-95",
  "vp-inputs-data-variant-destructive-text-destructive":
    "data-[variant=destructive]:text-destructive",
  "vp-inputs-data-variant-destructive-focus-bg-destructive-10":
    "data-[variant=destructive]:focus:bg-destructive/10",
  "vp-inputs-data-variant-destructive-focus-text-destructive":
    "data-[variant=destructive]:focus:text-destructive",
  "vp-inputs-data-variant-line-rounded-none":
    "data-[variant=line]:rounded-none",
  "vp-inputs-md-text-sm": "md:text-[length:var(--vp-type-body-s-size)]",
  "vp-inputs-dark-bg-input-30": "dark:bg-input/30",
  "vp-inputs-dark-text-muted-foreground": "dark:text-muted-foreground",
  "vp-inputs-dark-hover-bg-input-50": "dark:hover:bg-input/50",
  "vp-inputs-dark-hover-text-accent-foreground":
    "dark:hover:text-accent-foreground",
  "vp-inputs-dark-hover-text-foreground": "dark:hover:text-foreground",
  "vp-inputs-dark-aria-invalid-ring-destructive-40":
    "dark:aria-invalid:ring-destructive/40",
  "vp-inputs-dark-data-state-active-border-input":
    "dark:data-[state=active]:border-input",
  "vp-inputs-dark-data-state-active-bg-input-30":
    "dark:data-[state=active]:bg-input/30",
  "vp-inputs-dark-data-state-active-text-foreground":
    "dark:data-[state=active]:text-foreground",
  "vp-inputs-dark-group-data-variant-line-tabs-list-data-state-active-border-transparent":
    "dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent",
  "vp-inputs-dark-group-data-variant-line-tabs-list-data-state-active-bg-transparent":
    "dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent",
  "vp-inputs-dark-data-variant-destructive-focus-bg-destructive-20":
    "dark:data-[variant=destructive]:focus:bg-destructive/20",
  "vp-inputs--svg-pointer-events-none": "[&_svg]:pointer-events-none",
  "vp-inputs--svg-shrink-0": "[&_svg]:shrink-0",
  "vp-inputs--svg-not-class-size-size-4":
    "[&_svg:not([class*='size-'])]:size-4",
  "vp-inputs--svg-not-class-text-text-muted-foreground":
    "[&_svg:not([class*='text-'])]:text-muted-foreground",
  "vp-inputs--first-child-data-selected-true-button-rounded-l-md":
    "[&:first-child[data-selected=true]_button]:rounded-l-md",
  "vp-inputs-rtl-rdp-button-next-svg-rotate-180":
    "rtl:**:[.rdp-button\\_next>svg]:rotate-180",
  "vp-inputs-rtl-rdp-button-previous-svg-rotate-180":
    "rtl:**:[.rdp-button\\_previous>svg]:rotate-180",
  "vp-inputs--span-last-flex": "*:[span]:last:flex",
  "vp-inputs--span-last-items-center": "*:[span]:last:items-center",
  "vp-inputs--span-last-gap-2": "*:[span]:last:gap-2",
  "vp-inputs-data-variant-destructive-svg-text-destructive":
    "data-[variant=destructive]:*:[svg]:text-destructive!",
  "vp-inputs--last-child-data-selected-true-button-rounded-r-md":
    "[&:last-child[data-selected=true]_button]:rounded-r-md",
  "vp-inputs--nth-child-2-data-selected-true-button-rounded-l-md":
    "[&:nth-child(2)[data-selected=true]_button]:rounded-l-md",
  "vp-inputs--div-pr-calc-search-bar-px-16-var-sb-action-w-search-bar-gap-8":
    "[&>div]:pr-[calc(var(--vp-space-stack-lg)+var(--sb-action-w)+var(--vp-space-stack-sm))]",
  "vp-inputs--span-text-xs": "[&>span]:text-[length:var(--vp-type-body-xs-size)]",
  "vp-inputs--span-opacity-70": "[&>span]:opacity-70",
  "vp-inputs--svg-size-3-5": "[&>svg]:size-3.5",
  "vp-inputs--svg-text-muted-foreground": "[&>svg]:text-muted-foreground",
  "vp-inputs--data-slot-card-content-bg-transparent":
    "[[data-slot=card-content]_&]:bg-transparent",
  "vp-inputs--data-slot-popover-content-bg-transparent":
    "[[data-slot=popover-content]_&]:bg-transparent",
};
const ownedClasses = Object.fromEntries(
  Object.entries(utilities).map(([owned, utility]) => [utility, owned])
);
export function createInputClassNames(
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
