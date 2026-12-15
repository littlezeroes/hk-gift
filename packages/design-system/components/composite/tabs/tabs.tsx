/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "../../ui/inputs.css";
import { cva, type VariantProps } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "group/tabs flex vp-inputs-gap-2 vp-inputs-data-orientation-horizontal-flex-col",
        className
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex vp-inputs-w-fit items-center justify-center vp-inputs-rounded-lg vp-inputs-p-tabs-p-3 vp-inputs-text-muted-foreground vp-inputs-group-data-orientation-horizontal-tabs-h-9 vp-inputs-group-data-orientation-vertical-tabs-h-fit vp-inputs-group-data-orientation-vertical-tabs-flex-col vp-inputs-data-variant-line-rounded-none",
  {
    variants: {
      variant: {
        default: "vp-inputs-bg-muted",
        line: "vp-inputs-gap-1 vp-inputs-bg-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex vp-inputs-h-calc-100-1px flex-1 items-center justify-center vp-inputs-gap-1-5 vp-inputs-rounded-md vp-inputs-border vp-inputs-border-transparent vp-inputs-px-2 vp-inputs-py-1 vp-inputs-text-sm vp-inputs-font-medium whitespace-nowrap vp-inputs-text-foreground-60 vp-inputs-transition-all vp-inputs-group-data-orientation-vertical-tabs-w-full vp-inputs-group-data-orientation-vertical-tabs-justify-start vp-inputs-hover-text-foreground vp-inputs-focus-visible-border-ring vp-inputs-focus-visible-ring-3px vp-inputs-focus-visible-ring-ring-50 vp-inputs-focus-visible-outline-1 vp-inputs-focus-visible-outline-ring disabled:pointer-events-none disabled:opacity-50 vp-inputs-group-data-variant-default-tabs-list-data-state-active-shadow-sm vp-inputs-group-data-variant-line-tabs-list-data-state-active-shadow-none vp-inputs-dark-text-muted-foreground vp-inputs-dark-hover-text-foreground vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4",
        "vp-inputs-group-data-variant-line-tabs-list-bg-transparent vp-inputs-group-data-variant-line-tabs-list-data-state-active-bg-transparent vp-inputs-dark-group-data-variant-line-tabs-list-data-state-active-border-transparent vp-inputs-dark-group-data-variant-line-tabs-list-data-state-active-bg-transparent",
        "vp-inputs-data-state-active-bg-background vp-inputs-data-state-active-text-foreground vp-inputs-dark-data-state-active-border-input vp-inputs-dark-data-state-active-bg-input-30 vp-inputs-dark-data-state-active-text-foreground",
        "after:absolute vp-inputs-after-bg-foreground after:opacity-0 vp-inputs-after-transition-opacity vp-inputs-group-data-orientation-horizontal-tabs-after-inset-x-0 vp-inputs-group-data-orientation-horizontal-tabs-after-bottom-5px vp-inputs-group-data-orientation-horizontal-tabs-after-h-0-5 vp-inputs-group-data-orientation-vertical-tabs-after-inset-y-0 vp-inputs-group-data-orientation-vertical-tabs-after-right-1 vp-inputs-group-data-orientation-vertical-tabs-after-w-0-5 vp-inputs-group-data-variant-line-tabs-list-data-state-active-after-opacity-100",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
