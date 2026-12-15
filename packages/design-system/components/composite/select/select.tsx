/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "../../ui/inputs.css";
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "../../base/icon/icon";
import { Select as SelectPrimitive } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectGroup({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default";
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        "flex vp-inputs-w-fit items-center justify-between vp-inputs-gap-2 vp-inputs-rounded-md vp-inputs-border vp-inputs-border-input vp-inputs-bg-transparent vp-inputs-px-3 vp-inputs-py-2 vp-inputs-text-sm whitespace-nowrap vp-inputs-shadow-xs vp-inputs-transition-color-box-shadow outline-none vp-inputs-focus-visible-border-ring vp-inputs-focus-visible-ring-3px vp-inputs-focus-visible-ring-ring-50 disabled:cursor-not-allowed disabled:opacity-50 vp-inputs-aria-invalid-border-destructive vp-inputs-aria-invalid-ring-destructive-20 vp-inputs-data-placeholder-text-muted-foreground vp-inputs-data-size-default-h-9 vp-inputs-data-size-sm-h-8 vp-inputs--data-slot-select-value-line-clamp-1 vp-inputs--data-slot-select-value-flex vp-inputs--data-slot-select-value-items-center vp-inputs--data-slot-select-value-gap-2 vp-inputs-dark-bg-input-30 vp-inputs-dark-hover-bg-input-50 vp-inputs-dark-aria-invalid-ring-destructive-40 vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4 vp-inputs--svg-not-class-text-text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon data-slot="select-content" asChild>
        <ChevronDownIcon
          data-slot="select-chevrondownicon-2"
          className="vp-inputs-size-4 opacity-50"
        />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          "relative z-50 vp-inputs-max-h-radix-select-content-available-height vp-inputs-min-w-8rem origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto vp-inputs-rounded-md vp-inputs-border vp-inputs-bg-popover vp-inputs-text-popover-foreground vp-inputs-shadow-md vp-inputs-data-side-bottom-slide-in-from-top-2 vp-inputs-data-side-left-slide-in-from-right-2 vp-inputs-data-side-right-slide-in-from-left-2 vp-inputs-data-side-top-slide-in-from-bottom-2 vp-inputs-data-state-closed-animate-out vp-inputs-data-state-closed-fade-out-0 vp-inputs-data-state-closed-zoom-out-95 vp-inputs-data-state-open-animate-in vp-inputs-data-state-open-fade-in-0 vp-inputs-data-state-open-zoom-in-95",
          position === "popper" &&
            "vp-inputs-data-side-bottom-translate-y-1 vp-inputs-data-side-left-translate-x-1 vp-inputs-data-side-right-translate-x-1 vp-inputs-data-side-top-translate-y-1",
          className
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton data-slot="select-selectscrollupbutton-3" />
        <SelectPrimitive.Viewport
          data-slot="select-selectprimitive-viewport-4"
          className={cn(
            "vp-inputs-p-1",
            position === "popper" &&
              "vp-inputs-h-var-radix-select-trigger-height vp-inputs-w-full vp-inputs-min-w-var-radix-select-trigger-width vp-inputs-scroll-my-1"
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton data-slot="select-selectscrolldownbutton-5" />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "vp-inputs-px-2 vp-inputs-py-1-5 vp-inputs-text-xs vp-inputs-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex vp-inputs-w-full cursor-default items-center vp-inputs-gap-2 vp-inputs-rounded-sm vp-inputs-py-1-5 vp-inputs-pr-8 vp-inputs-pl-2 vp-inputs-text-sm outline-hidden select-none vp-inputs-focus-bg-accent vp-inputs-focus-text-accent-foreground vp-inputs-data-disabled-pointer-events-none vp-inputs-data-disabled-opacity-50 vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4 vp-inputs--svg-not-class-text-text-muted-foreground vp-inputs--span-last-flex vp-inputs--span-last-items-center vp-inputs--span-last-gap-2",
        className
      )}
      {...props}
    >
      <span
        data-slot="select-item-indicator"
        className="absolute vp-inputs-right-2 flex vp-inputs-size-3-5 items-center justify-center"
      >
        <SelectPrimitive.ItemIndicator data-slot="select-selectprimitive-itemindicator-6">
          <CheckIcon
            data-slot="select-checkicon-7"
            className="vp-inputs-size-4"
          />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText data-slot="select-selectprimitive-itemtext-8">
        {children}
      </SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "pointer-events-none vp-inputs--mx-1 vp-inputs-my-1 vp-inputs-h-px vp-inputs-bg-border",
        className
      )}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "flex cursor-default items-center justify-center vp-inputs-py-1",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
        data-slot="select-chevronupicon-9"
        className="vp-inputs-size-4"
      />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "flex cursor-default items-center justify-center vp-inputs-py-1",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
        data-slot="select-chevrondownicon-10"
        className="vp-inputs-size-4"
      />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
