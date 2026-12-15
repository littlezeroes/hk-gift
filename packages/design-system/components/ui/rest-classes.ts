/* Keeps existing className merging semantics for Batch E components, ARCHITECTURE §4.4.
 * Resolve owned class names to their original utility groups before the host merger runs.
 * This preserves existing caller overrides while the owned styles use semantic tokens. */
import { clsx, type ClassValue } from "clsx";
const utilities: Record<string, string> = {
  "vp-rest-sr-only": "sr-only",
  "vp-rest-inset-0": "inset-0",
  "vp-rest-inset-y-0": "inset-y-0",
  "vp-rest-top-1-5": "top-1.5",
  "vp-rest-top-1-2": "top-1/2",
  "vp-rest-top-3-5": "top-3.5",
  "vp-rest-right-0": "right-0",
  "vp-rest-right-1": "right-1",
  "vp-rest-right-3": "right-3",
  "vp-rest-left-0": "left-0",
  "vp-rest-left-1-2": "left-1/2",
  "vp-rest--mx-1": "-mx-[var(--vp-space-stack-xs)]",
  "vp-rest-mx-2": "mx-[var(--vp-space-stack-sm)]",
  "vp-rest-mx-3-5": "mx-[var(--vp-space-item-content-gap)]",
  "vp-rest-my-0-5": "my-[var(--vp-space-detail-gap)]",
  "vp-rest-ml-auto": "ml-auto",
  "vp-rest-size-4": "size-4",
  "vp-rest-size-7": "size-7",
  "vp-rest-h-2": "h-2",
  "vp-rest-h-2-5": "h-2.5",
  "vp-rest-h-4": "h-4",
  "vp-rest-h-5": "h-5",
  "vp-rest-h-7": "h-7",
  "vp-rest-h-8": "h-8",
  "vp-rest-h-9": "h-9",
  "vp-rest-h-10": "h-10",
  "vp-rest-h-12": "h-12",
  "vp-rest-h-full": "h-full",
  "vp-rest-h-px": "h-px",
  "vp-rest-h-svh": "h-svh",
  "vp-rest-max-h-var-component-command-max-h-300": "max-h-[var(--component-command-max-h-300)]",
  "vp-rest-min-h-0": "min-h-0",
  "vp-rest-min-h-svh": "min-h-svh",
  "vp-rest-w-sidebar-width": "w-(--sidebar-width)",
  "vp-rest-w-0": "w-0",
  "vp-rest-w-1": "w-1",
  "vp-rest-w-2": "w-2",
  "vp-rest-w-2-5": "w-2.5",
  "vp-rest-w-4": "w-4",
  "vp-rest-w-5": "w-5",
  "vp-rest-w-auto": "w-auto",
  "vp-rest-w-full": "w-full",
  "vp-rest-max-w-skeleton-width": "max-w-(--skeleton-width)",
  "vp-rest-max-w-sm": "max-w-sm",
  "vp-rest-min-w-0": "min-w-0",
  "vp-rest-min-w-5": "min-w-5",
  "vp-rest-min-w-8rem": "min-w-[8rem]",
  "vp-rest--translate-x-1-2": "-translate-x-1/2",
  "vp-rest--translate-x-px": "-translate-x-px",
  "vp-rest-translate-x-px": "translate-x-px",
  "vp-rest--translate-y-1-2": "-translate-y-1/2",
  "vp-rest-scroll-py-1": "scroll-py-1",
  "vp-rest-gap-1": "gap-[var(--vp-space-stack-xs)]",
  "vp-rest-gap-1-5": "gap-[var(--vp-space-detail-stack)]",
  "vp-rest-gap-2": "gap-[var(--vp-space-stack-sm)]",
  "vp-rest-gap-4": "gap-[var(--vp-space-stack-lg)]",
  "vp-rest-rounded-14": "rounded-14",
  "vp-rest-rounded-var-component-chart-rounded-2": "rounded-[var(--component-chart-rounded-2)]",
  "vp-rest-rounded-lg": "rounded-lg",
  "vp-rest-rounded-md": "rounded-md",
  "vp-rest-rounded-sm": "rounded-sm",
  "vp-rest-border": "border",
  "vp-rest-border-1-5px": "border-[1.5px]",
  "vp-rest-border-b": "border-b",
  "vp-rest-border-l": "border-l",
  "vp-rest-border-dashed": "border-dashed",
  "vp-rest-border-color-border": "border-(--color-border)",
  "vp-rest-border-border-50": "border-border/50",
  "vp-rest-border-sidebar-border": "border-sidebar-border",
  "vp-rest-bg-color-bg": "bg-(--color-bg)",
  "vp-rest-bg-background": "bg-background",
  "vp-rest-bg-border": "bg-border",
  "vp-rest-bg-overlay": "bg-overlay",
  "vp-rest-bg-popover": "bg-popover",
  "vp-rest-bg-sidebar": "bg-sidebar",
  "vp-rest-bg-sidebar-border": "bg-sidebar-border",
  "vp-rest-bg-transparent": "bg-transparent",
  "vp-rest-p-0": "p-0",
  "vp-rest-p-1": "p-[var(--vp-space-stack-xs)]",
  "vp-rest-p-2": "p-[var(--vp-space-stack-sm)]",
  "vp-rest-p-4": "p-[var(--vp-space-card-padding)]",
  "vp-rest-px-1": "px-[var(--vp-space-stack-xs)]",
  "vp-rest-px-2": "px-[var(--vp-space-stack-sm)]",
  "vp-rest-px-2-5": "px-[var(--vp-space-surface-block-inset)]",
  "vp-rest-px-3": "px-[var(--vp-space-card-padding-compact)]",
  "vp-rest-py-0-5": "py-[var(--vp-space-detail-gap)]",
  "vp-rest-py-1-5": "py-[var(--vp-space-detail-stack)]",
  "vp-rest-py-3": "py-[var(--vp-space-card-padding-compact)]",
  "vp-rest-py-6": "py-[var(--vp-space-section-gap)]",
  "vp-rest-pt-3": "pt-[var(--vp-space-card-padding-compact)]",
  "vp-rest-pb-3": "pb-[var(--vp-space-card-padding-compact)]",
  "vp-rest-font-mono": "font-[family-name:var(--vp-type-body-xs-family)]",
  "vp-rest-text-sm": "text-[length:var(--vp-type-body-s-size)]",
  "vp-rest-text-xs": "text-[length:var(--vp-type-body-xs-size)]",
  "vp-rest-leading-none": "leading-[var(--vp-type-body-xs-line-height)]",
  "vp-rest-font-medium": "font-[number:var(--vp-type-caption-m-subtle-weight)]",
  "vp-rest-tracking-widest": "tracking-[var(--vp-type-caption-m-letter-spacing)]",
  "vp-rest-text-foreground": "text-foreground",
  "vp-rest-text-muted-foreground": "text-muted-foreground",
  "vp-rest-text-popover-foreground": "text-popover-foreground",
  "vp-rest-text-sidebar-foreground": "text-sidebar-foreground",
  "vp-rest-text-sidebar-foreground-70": "text-sidebar-foreground/70",
  "vp-rest-tabular-nums": "tabular-nums",
  "vp-rest-shadow-0-0-0-1px-hsl-var-sidebar-border": "shadow-[0_0_0_1px_hsl(var(--sidebar-border))]",
  "vp-rest-shadow-none": "shadow-none",
  "vp-rest-shadow-xl": "shadow-xl",
  "vp-rest-ring-sidebar-ring": "ring-sidebar-ring",
  "vp-rest-transition-left-right-width": "transition-[left,right,width]",
  "vp-rest-transition-margin-opacity": "transition-[margin,opacity]",
  "vp-rest-transition-width-height-padding": "transition-[width,height,padding]",
  "vp-rest-transition-width": "transition-[width]",
  "vp-rest-transition-all": "transition-all",
  "vp-rest-transition-transform": "transition-transform",
  "vp-rest-duration-200": "duration-200",
  "vp-rest-ease-linear": "ease-linear",
  "vp-rest-group-has-data-sidebar-menu-action-menu-item-pr-8":
    "group-has-data-[sidebar=menu-action]/menu-item:pr-[var(--vp-space-section-group-gap)]",
  "vp-rest-group-data-collapsible-icon-mt-8": "group-data-[collapsible=icon]:-mt-[var(--vp-space-section-group-gap)]",
  "vp-rest-group-data-collapsible-icon-hidden": "group-data-[collapsible=icon]:hidden",
  "vp-rest-important-group-data-collapsible-icon-size-8": "group-data-[collapsible=icon]:size-8!",
  "vp-rest-group-data-collapsible-icon-w-sidebar-width-icon":
    "group-data-[collapsible=icon]:w-(--sidebar-width-icon)",
  "vp-rest-group-data-collapsible-icon-w-calc-var-sidebar-width-icon-spacing-4":
    "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]",
  "vp-rest-group-data-collapsible-icon-w-calc-var-sidebar-width-icon-spacing-4-2px":
    "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]",
  "vp-rest-group-data-collapsible-icon-overflow-hidden": "group-data-[collapsible=icon]:overflow-hidden",
  "vp-rest-important-group-data-collapsible-icon-p-0": "group-data-[collapsible=icon]:p-0!",
  "vp-rest-important-group-data-collapsible-icon-p-2": "group-data-[collapsible=icon]:p-[var(--vp-space-stack-sm)]!",
  "vp-rest-group-data-collapsible-icon-opacity-0": "group-data-[collapsible=icon]:opacity-0",
  "vp-rest-group-data-collapsible-offcanvas-right-calc-var-sidebar-width-1":
    "group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
  "vp-rest-group-data-collapsible-offcanvas-left-calc-var-sidebar-width-1":
    "group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]",
  "vp-rest-group-data-collapsible-offcanvas-w-0": "group-data-[collapsible=offcanvas]:w-0",
  "vp-rest-group-data-collapsible-offcanvas-translate-x-0":
    "group-data-[collapsible=offcanvas]:translate-x-0",
  "vp-rest-group-data-side-left-right-4": "group-data-[side=left]:-right-4",
  "vp-rest-group-data-side-left-border-r": "group-data-[side=left]:border-r",
  "vp-rest-group-data-side-right-left-0": "group-data-[side=right]:left-0",
  "vp-rest-group-data-side-right-rotate-180": "group-data-[side=right]:rotate-180",
  "vp-rest-group-data-side-right-border-l": "group-data-[side=right]:border-l",
  "vp-rest-group-data-variant-floating-rounded-lg": "group-data-[variant=floating]:rounded-lg",
  "vp-rest-group-data-variant-floating-border": "group-data-[variant=floating]:border",
  "vp-rest-group-data-variant-floating-border-sidebar-border":
    "group-data-[variant=floating]:border-sidebar-border",
  "vp-rest-group-data-variant-floating-shadow-sm": "group-data-[variant=floating]:shadow-sm",
  "vp-rest-peer-hover-menu-button-text-sidebar-accent-foreground":
    "peer-hover/menu-button:text-sidebar-accent-foreground",
  "vp-rest-peer-data-active-true-menu-button-text-sidebar-accent-foreground":
    "peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
  "vp-rest-peer-data-size-default-menu-button-top-1-5": "peer-data-[size=default]/menu-button:top-1.5",
  "vp-rest-peer-data-size-lg-menu-button-top-2-5": "peer-data-[size=lg]/menu-button:top-2.5",
  "vp-rest-peer-data-size-sm-menu-button-top-1": "peer-data-[size=sm]/menu-button:top-1",
  "vp-rest-placeholder-text-muted-foreground": "placeholder:text-muted-foreground",
  "vp-rest-after-inset-2": "after:-inset-2",
  "vp-rest-after-inset-y-0": "after:inset-y-0",
  "vp-rest-after-left-1-2": "after:left-1/2",
  "vp-rest-after-w-var-component-sidebar-w-2": "after:w-[var(--component-sidebar-w-2)]",
  "vp-rest-group-data-collapsible-offcanvas-after-left-full":
    "group-data-[collapsible=offcanvas]:after:left-full",
  "vp-rest-hover-bg-sidebar-accent": "hover:bg-sidebar-accent",
  "vp-rest-hover-text-sidebar-accent-foreground": "hover:text-sidebar-accent-foreground",
  "vp-rest-hover-shadow-0-0-0-1px-hsl-var-sidebar-accent":
    "hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]",
  "vp-rest-hover-group-data-collapsible-offcanvas-bg-sidebar":
    "hover:group-data-[collapsible=offcanvas]:bg-sidebar",
  "vp-rest-hover-after-bg-sidebar-border": "hover:after:bg-sidebar-border",
  "vp-rest-focus-visible-ring-2": "focus-visible:ring-2",
  "vp-rest-active-bg-sidebar-accent": "active:bg-sidebar-accent",
  "vp-rest-active-text-sidebar-accent-foreground": "active:text-sidebar-accent-foreground",
  "vp-rest-in-data-side-left-cursor-w-resize": "in-data-[side=left]:cursor-w-resize",
  "vp-rest-in-data-side-right-cursor-e-resize": "in-data-[side=right]:cursor-e-resize",
  "vp-rest-has-data-variant-inset-bg-sidebar": "has-data-[variant=inset]:bg-sidebar",
  "vp-rest-data-active-true-bg-sidebar-accent": "data-[active=true]:bg-sidebar-accent",
  "vp-rest-data-active-true-font-medium": "data-[active=true]:font-[number:var(--vp-type-title-xs-subtle-weight)]",
  "vp-rest-data-active-true-text-sidebar-accent-foreground":
    "data-[active=true]:text-sidebar-accent-foreground",
  "vp-rest-data-disabled-true-pointer-events-none": "data-[disabled=true]:pointer-events-none",
  "vp-rest-data-disabled-true-opacity-50": "data-[disabled=true]:opacity-50",
  "vp-rest-data-selected-true-bg-accent": "data-[selected=true]:bg-accent",
  "vp-rest-data-selected-true-text-accent-foreground": "data-[selected=true]:text-accent-foreground",
  "vp-rest-data-state-open-opacity-100": "data-[state=open]:opacity-100",
  "vp-rest-data-state-open-hover-bg-sidebar-accent": "data-[state=open]:hover:bg-sidebar-accent",
  "vp-rest-data-state-open-hover-text-sidebar-accent-foreground":
    "data-[state=open]:hover:text-sidebar-accent-foreground",
  "vp-rest-md-peer-data-variant-inset-m-2": "md:peer-data-[variant=inset]:m-[var(--vp-space-stack-sm)]",
  "vp-rest-md-peer-data-variant-inset-ml-0": "md:peer-data-[variant=inset]:ml-0",
  "vp-rest-md-peer-data-variant-inset-rounded-xl": "md:peer-data-[variant=inset]:rounded-xl",
  "vp-rest-md-peer-data-variant-inset-shadow-sm": "md:peer-data-[variant=inset]:shadow-sm",
  "vp-rest-md-peer-data-variant-inset-peer-data-state-collapsed-ml-2":
    "md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-[var(--vp-space-stack-sm)]",
  "vp-rest--recharts-cartesian-axis-tick-text-fill-muted-foreground":
    "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground",
  "vp-rest--recharts-cartesian-grid-line-stroke-ccc-stroke-border-50":
    "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50",
  "vp-rest--recharts-curve-recharts-tooltip-cursor-stroke-border":
    "[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border",
  "vp-rest--recharts-dot-stroke-fff-stroke-transparent":
    "[&_.recharts-dot[stroke='#fff']]:stroke-transparent",
  "vp-rest--recharts-layer-outline-hidden": "[&_.recharts-layer]:outline-hidden",
  "vp-rest--recharts-polar-grid-stroke-ccc-stroke-border":
    "[&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border",
  "vp-rest--recharts-radial-bar-background-sector-fill-muted":
    "[&_.recharts-radial-bar-background-sector]:fill-muted",
  "vp-rest--recharts-rectangle-recharts-tooltip-cursor-fill-muted":
    "[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted",
  "vp-rest--recharts-reference-line-stroke-ccc-stroke-border":
    "[&_.recharts-reference-line_[stroke='#ccc']]:stroke-border",
  "vp-rest--recharts-sector-outline-hidden": "[&_.recharts-sector]:outline-hidden",
  "vp-rest--recharts-sector-stroke-fff-stroke-transparent":
    "[&_.recharts-sector[stroke='#fff']]:stroke-transparent",
  "vp-rest--recharts-surface-outline-hidden": "[&_.recharts-surface]:outline-hidden",
  "vp-rest--cmdk-group-heading-px-2": "[&_[cmdk-group-heading]]:px-[var(--vp-space-stack-sm)]",
  "vp-rest--cmdk-group-heading-py-1-5": "[&_[cmdk-group-heading]]:py-[var(--vp-space-detail-stack)]",
  "vp-rest--cmdk-group-heading-text-xs": "[&_[cmdk-group-heading]]:text-[length:var(--vp-type-caption-m-subtle-size)]",
  "vp-rest--cmdk-group-heading-font-medium": "[&_[cmdk-group-heading]]:font-[number:var(--vp-type-caption-m-subtle-weight)]",
  "vp-rest--cmdk-group-heading-text-muted-foreground": "[&_[cmdk-group-heading]]:text-muted-foreground",
  "vp-rest--svg-pointer-events-none": "[&_svg]:pointer-events-none",
  "vp-rest--svg-block": "[&_svg]:block",
  "vp-rest--svg-size-full": "[&_svg]:size-full",
  "vp-rest--svg-shrink-0": "[&_svg]:shrink-0",
  "vp-rest--svg-not-class-size-size-4": "[&_svg:not([class*='size-'])]:size-4",
  "vp-rest--svg-not-class-text-text-muted-foreground": "[&_svg:not([class*='text-'])]:text-muted-foreground",
  "vp-rest--button-hidden": "[&>button]:hidden",
  "vp-rest--span-last-child-truncate": "[&>span:last-child]:truncate",
  "vp-rest--svg-size-4": "[&>svg]:size-4",
  "vp-rest--svg-h-2-5": "[&>svg]:h-2.5",
  "vp-rest--svg-h-3": "[&>svg]:h-3",
  "vp-rest--svg-w-2-5": "[&>svg]:w-2.5",
  "vp-rest--svg-w-3": "[&>svg]:w-3",
  "vp-rest--svg-shrink-0-child": "[&>svg]:shrink-0",
  "vp-rest--svg-text-muted-foreground": "[&>svg]:text-muted-foreground",
  "vp-rest--svg-text-sidebar-accent-foreground": "[&>svg]:text-sidebar-accent-foreground",
  "vp-rest--data-side-left-data-collapsible-offcanvas-right-2":
    "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
  "vp-rest--data-side-left-data-state-collapsed-cursor-e-resize":
    "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize",
  "vp-rest--data-side-right-data-collapsible-offcanvas-left-2":
    "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
  "vp-rest--data-side-right-data-state-collapsed-cursor-w-resize":
    "[[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
};
const ownedClasses = Object.fromEntries(
  Object.entries(utilities).map(([owned, utility]) => [utility, owned])
);
export function createRestClassNames(merge: (...values: ClassValue[]) => string) {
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
