/* Keeps existing className merging semantics for Batch D products, ARCHITECTURE §4.4.
 * Resolve owned class names to their original utility groups before the host merger runs.
 * This preserves existing caller overrides while the owned styles use semantic tokens. */
import { clsx, type ClassValue } from "clsx";
const utilities: Record<string, string> = {
  "vp-product-sr-only": "sr-only",
  "vp-product-inset-0": "inset-0",
  "vp-product-top-full": "top-full",
  "vp-product-bottom-full": "bottom-full",
  "vp-product-left-1-2": "left-1/2",
  "vp-product-my-10px": "my-[var(--vp-space-surface-block-inset)]",
  "vp-product-important--mt-0": "!mt-0",
  "vp-product--mt-1px": "-mt-[1px]",
  "vp-product-mt-1px": "mt-[1px]",
  "vp-product-mt-2px": "mt-[var(--vp-space-detail-gap)]",
  "vp-product-mt-12px": "mt-[var(--vp-space-stack-md)]",
  "vp-product-mt-14px": "mt-[var(--vp-space-item-content-gap)]",
  "vp-product-mb-6px": "mb-[var(--vp-space-inline-sm)]",
  "vp-product-ml-auto": "ml-auto",
  "vp-product-size-32px": "size-[32px]",
  "vp-product-important--h-30px": "!h-[30px]",
  "vp-product-important--h-auto": "!h-auto",
  "vp-product-h-20px": "h-[20px]",
  "vp-product-h-24px": "h-[24px]",
  "vp-product-h-36px": "h-[36px]",
  "vp-product-h-38px": "h-[38px]",
  "vp-product-h-40px": "h-[40px]",
  "vp-product-h-48px": "h-[48px]",
  "vp-product-h-52px": "h-[52px]",
  "vp-product-h-var-component-tip-h-8":
    "h-[var(--vp-size-product-small-inset)]",
  "vp-product-h-full": "h-full",
  "vp-product-important--w-auto": "!w-auto",
  "vp-product-w-2px": "w-[2px]",
  "vp-product-w-48px": "w-[48px]",
  "vp-product-w-52px": "w-[52px]",
  "vp-product-w-144px": "w-[144px]",
  "vp-product-w-var-component-tip-w-8":
    "w-[var(--vp-size-product-small-inset)]",
  "vp-product-w-var-component-tip-w-200":
    "w-[var(--vp-size-product-tip-width)]",
  "vp-product-w-auto": "w-auto",
  "vp-product-w-full": "w-full",
  "vp-product-max-w-full": "max-w-full",
  "vp-product-min-w-0": "min-w-0",
  "vp-product-min-w-96px": "min-w-[96px]",
  "vp-product-min-w-144px": "min-w-[144px]",
  "vp-product-scroll-px-22px": "scroll-px-[var(--vp-space-screen-inset)]",
  "vp-product-scrollbar-none": "scrollbar-none",
  "vp-product-important--gap-2px": "!gap-[var(--vp-space-detail-gap)]",
  "vp-product-gap-3": "gap-3",
  "vp-product-gap-4px": "gap-[var(--vp-space-inline-xs)]",
  "vp-product-gap-6px": "gap-[var(--vp-space-inline-sm)]",
  "vp-product-gap-8px": "gap-[var(--vp-space-stack-sm)]",
  "vp-product-gap-12px": "gap-[var(--vp-space-stack-md)]",
  "vp-product-gap-16px": "gap-[var(--vp-space-stack-lg)]",
  "vp-product-rounded-10": "rounded-10",
  "vp-product-rounded-14": "rounded-14",
  "vp-product-rounded-16": "rounded-16",
  "vp-product-rounded-inherit": "rounded-[inherit]",
  "vp-product-rounded-full": "rounded-full",
  "vp-product-border-1-5px": "border-[1.5px]",
  "vp-product-border-dashed": "border-dashed",
  "vp-product-important--border-var-border-danger":
    "!border-[var(--vp-color-border-danger)]",
  "vp-product-border-inverse": "border-inverse",
  "vp-product-bg-var-wallet-caret-var-foreground":
    "bg-[var(--vp-color-foreground-caret,var(--vp-color-foreground-primary))]",
  "vp-product-bg-background": "bg-background",
  "vp-product-bg-danger-subtle": "bg-danger-subtle",
  "vp-product-bg-foreground": "bg-foreground",
  "vp-product-bg-secondary": "bg-secondary",
  "vp-product-bg-sub-primary": "bg-sub-primary",
  "vp-product-p-8px": "p-[var(--vp-space-stack-sm)]",
  "vp-product-important--px-0": "!px-0",
  "vp-product-px-22px": "px-[var(--vp-space-screen-inset)]",
  "vp-product-px-var-component-tip-px-10":
    "px-[var(--vp-space-surface-block-inset)]",
  "vp-product-py-8px": "py-[var(--vp-space-stack-sm)]",
  "vp-product-py-var-component-tip-py-8": "py-[var(--vp-space-stack-sm)]",
  "vp-product-pt-4px": "pt-[var(--vp-space-stack-xs)]",
  "vp-product-important--pr-8px": "!pr-[var(--vp-space-stack-sm)]",
  "vp-product-important--pr-28px": "!pr-[var(--vp-space-input-option-indent)]",
  "vp-product-pr-12px": "pr-[var(--vp-space-stack-md)]",
  "vp-product-pb-4px": "pb-[var(--vp-space-stack-xs)]",
  "vp-product-pl-4px": "pl-[var(--vp-space-inline-xs)]",
  "vp-product-typo-heading-l": "vp-type-heading-l",
  "vp-product-typo-heading-m": "vp-type-heading-m",
  "vp-product-typo-title-l": "vp-type-title-l",
  "vp-product-typo-title-m": "vp-type-title-m",
  "vp-product-typo-title-xl": "vp-type-title-xl",
  "vp-product-typo-body-m": "vp-type-body-m",
  "vp-product-typo-body-s": "vp-type-body-s",
  "vp-product-typo-body-xs": "vp-type-body-xs",
  "vp-product-typo-title-xs": "vp-type-title-xs",
  "vp-product-text-xs": "vp-type-body-xs",
  "vp-product-text-0-65em": "vp-type-caption-s",
  "vp-product-text-length-var-component-tip-text-11": "vp-type-caption-2xs",
  "vp-product-leading-5": "vp-type-body-xs",
  "vp-product-leading-snug": "vp-type-caption-2xs",
  "vp-product-font-bold": "vp-type-title-xs",
  "vp-product-font-extrabold": "vp-type-title-xs",
  "vp-product-font-normal": "vp-type-body-xs",
  "vp-product-font-semibold": "vp-type-title-xs",
  "vp-product-text-background": "text-background",
  "vp-product-text-disabled-fg": "text-disabled-fg",
  "vp-product-text-foreground": "text-foreground",
  "vp-product-text-foreground-amount-total": "text-foreground-amount-total",
  "vp-product-text-foreground-danger": "text-foreground-danger",
  "vp-product-text-foreground-secondary": "text-foreground-secondary",
  "vp-product-text-foreground-tertiary": "text-foreground-tertiary",
  "vp-product-tabular-nums": "tabular-nums",
  "vp-product-decoration-foreground-secondary-40":
    "decoration-foreground-secondary/40",
  "vp-product-underline-offset-3px": "underline-offset-[3px]",
  "vp-product-shadow-lg": "shadow-lg",
  "vp-product-transition-font-size-line-height":
    "transition-[font-size,line-height]",
  "vp-product-duration-200": "duration-200",
  "vp-product-ease-out": "ease-out",
  "vp-product--corner-shape-inherit": "[corner-shape:inherit]",
  "vp-product-motion-reduce-transition-none": "motion-reduce:transition-none",
  "vp-product-important--a-font-caption": "[&_a]:![font-family:var(--vp-type-caption-s-family)] [&_a]:![font-size:var(--vp-type-caption-s-size)] [&_a]:![line-height:var(--vp-type-caption-s-line-height)] [&_a]:![font-weight:var(--vp-type-caption-s-weight)] [&_a]:![letter-spacing:var(--vp-type-caption-s-letter-spacing)]",
  "vp-product-important--a-text-10px": "[&_a]:![font-family:var(--vp-type-caption-s-family)] [&_a]:![font-size:var(--vp-type-caption-s-size)] [&_a]:![line-height:var(--vp-type-caption-s-line-height)] [&_a]:![font-weight:var(--vp-type-caption-s-weight)] [&_a]:![letter-spacing:var(--vp-type-caption-s-letter-spacing)]",
  "vp-product-important--a-leading-4": "[&_a]:![font-family:var(--vp-type-caption-s-family)] [&_a]:![font-size:var(--vp-type-caption-s-size)] [&_a]:![line-height:var(--vp-type-caption-s-line-height)] [&_a]:![font-weight:var(--vp-type-caption-s-weight)] [&_a]:![letter-spacing:var(--vp-type-caption-s-letter-spacing)]",
  "vp-product-important--a-font-medium": "[&_a]:![font-family:var(--vp-type-caption-s-family)] [&_a]:![font-size:var(--vp-type-caption-s-size)] [&_a]:![line-height:var(--vp-type-caption-s-line-height)] [&_a]:![font-weight:var(--vp-type-caption-s-weight)] [&_a]:![letter-spacing:var(--vp-type-caption-s-letter-spacing)]",
  "vp-product--a-font-medium": "[&_a]:[font-family:var(--vp-type-caption-m-subtle-family)] [&_a]:[font-size:var(--vp-type-caption-m-subtle-size)] [&_a]:[line-height:var(--vp-type-caption-m-subtle-line-height)] [&_a]:[font-weight:var(--vp-type-caption-m-subtle-weight)] [&_a]:[letter-spacing:var(--vp-type-caption-m-subtle-letter-spacing)]",
  "vp-product-important--a-text-foreground-success":
    "[&_a]:!text-foreground-success",
  "vp-product--a-text-foreground": "[&_a]:text-foreground",
  "vp-product--a-uppercase": "[&_a]:uppercase",
  "vp-product--a-no-underline": "[&_a]:no-underline",
  "vp-product-important--a-decoration-dotted": "[&_a]:!decoration-dotted",
  "vp-product--py-var-terms-row-py": "[&>*]:py-[var(--terms-row-py)]",
};
const ownedClasses = Object.fromEntries(
  Object.entries(utilities)
    .filter(([, utility]) => !utility.startsWith("vp-type-") && !utility.includes("--vp-type-"))
    .map(([owned, utility]) => [utility, owned])
);
export function createProductClassNames(
  merge: (...values: ClassValue[]) => string
) {
  return (...values: ClassValue[]) => {
    const ownedByUtility: Record<string, string> = {};
    const original = clsx(values)
      .split(/\s+/)
      .map((name) => {
        const utility = utilities[name];
        if (!utility) return name;
        if (!utility.startsWith("vp-type-") && !utility.includes("--vp-type-")) {
          ownedByUtility[utility] = name;
        }
        return utility;
      })
      .join(" ");
    return merge(original)
      .split(/\s+/)
      .map((name) => ownedByUtility[name] ?? ownedClasses[name] ?? name)
      .join(" ");
  };
}
