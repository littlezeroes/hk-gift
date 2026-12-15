/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import { spacing } from "../../../../tokens/generated/tokens";

import "../../ui/inputs.css";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "../../base/icon/icon";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

function DropdownMenu({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  );
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  );
}

function DropdownMenuContent({
  className,
  sideOffset = spacing["space-inline-xs"],
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 vp-inputs-max-h-radix-dropdown-menu-content-available-height vp-inputs-min-w-8rem origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto vp-inputs-rounded-md vp-inputs-border vp-inputs-bg-popover vp-inputs-p-1 vp-inputs-text-popover-foreground vp-inputs-shadow-md vp-inputs-data-side-bottom-slide-in-from-top-2 vp-inputs-data-side-left-slide-in-from-right-2 vp-inputs-data-side-right-slide-in-from-left-2 vp-inputs-data-side-top-slide-in-from-bottom-2 vp-inputs-data-state-closed-animate-out vp-inputs-data-state-closed-fade-out-0 vp-inputs-data-state-closed-zoom-out-95 vp-inputs-data-state-open-animate-in vp-inputs-data-state-open-fade-in-0 vp-inputs-data-state-open-zoom-in-95",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  );
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        "relative flex cursor-default items-center vp-inputs-gap-2 vp-inputs-rounded-sm vp-inputs-px-2 vp-inputs-py-1-5 vp-inputs-text-sm outline-hidden select-none vp-inputs-focus-bg-accent vp-inputs-focus-text-accent-foreground vp-inputs-data-disabled-pointer-events-none vp-inputs-data-disabled-opacity-50 vp-inputs-data-inset-pl-8 vp-inputs-data-variant-destructive-text-destructive vp-inputs-data-variant-destructive-focus-bg-destructive-10 vp-inputs-data-variant-destructive-focus-text-destructive vp-inputs-dark-data-variant-destructive-focus-bg-destructive-20 vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4 vp-inputs--svg-not-class-text-text-muted-foreground vp-inputs-data-variant-destructive-svg-text-destructive",
        className
      )}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "relative flex cursor-default items-center vp-inputs-gap-2 vp-inputs-rounded-sm vp-inputs-py-1-5 vp-inputs-pr-2 vp-inputs-pl-8 vp-inputs-text-sm outline-hidden select-none vp-inputs-focus-bg-accent vp-inputs-focus-text-accent-foreground vp-inputs-data-disabled-pointer-events-none vp-inputs-data-disabled-opacity-50 vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span
        data-slot="dropdown-menu-content"
        className="pointer-events-none absolute vp-inputs-left-2 flex vp-inputs-size-3-5 items-center justify-center"
      >
        <DropdownMenuPrimitive.ItemIndicator data-slot="dropdown-menu-dropdownmenuprimitive-itemindicator-2">
          <CheckIcon
            data-slot="dropdown-menu-checkicon-3"
            className="vp-inputs-size-4"
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}

function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  );
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(
        "relative flex cursor-default items-center vp-inputs-gap-2 vp-inputs-rounded-sm vp-inputs-py-1-5 vp-inputs-pr-2 vp-inputs-pl-8 vp-inputs-text-sm outline-hidden select-none vp-inputs-focus-bg-accent vp-inputs-focus-text-accent-foreground vp-inputs-data-disabled-pointer-events-none vp-inputs-data-disabled-opacity-50 vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4",
        className
      )}
      {...props}
    >
      <span
        data-slot="dropdown-menu-span-4"
        className="pointer-events-none absolute vp-inputs-left-2 flex vp-inputs-size-3-5 items-center justify-center"
      >
        <DropdownMenuPrimitive.ItemIndicator data-slot="dropdown-menu-dropdownmenuprimitive-itemindicator-5">
          <CircleIcon
            data-slot="dropdown-menu-circleicon-6"
            className="vp-inputs-size-2 fill-current"
          />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        "vp-inputs-px-2 vp-inputs-py-1-5 vp-inputs-text-sm vp-inputs-font-medium vp-inputs-data-inset-pl-8",
        className
      )}
      {...props}
    />
  );
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(
        "vp-inputs--mx-1 vp-inputs-my-1 vp-inputs-h-px vp-inputs-bg-border",
        className
      )}
      {...props}
    />
  );
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "vp-inputs-ml-auto vp-inputs-text-xs vp-inputs-tracking-widest vp-inputs-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        "flex cursor-default items-center vp-inputs-gap-2 vp-inputs-rounded-sm vp-inputs-px-2 vp-inputs-py-1-5 vp-inputs-text-sm outline-hidden select-none vp-inputs-focus-bg-accent vp-inputs-focus-text-accent-foreground vp-inputs-data-inset-pl-8 vp-inputs-data-state-open-bg-accent vp-inputs-data-state-open-text-accent-foreground vp-inputs--svg-pointer-events-none vp-inputs--svg-shrink-0 vp-inputs--svg-not-class-size-size-4 vp-inputs--svg-not-class-text-text-muted-foreground",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon
        data-slot="dropdown-menu-chevronrighticon-7"
        className="vp-inputs-ml-auto vp-inputs-size-4"
      />
    </DropdownMenuPrimitive.SubTrigger>
  );
}

function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        "z-50 vp-inputs-min-w-8rem origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden vp-inputs-rounded-md vp-inputs-border vp-inputs-bg-popover vp-inputs-p-1 vp-inputs-text-popover-foreground vp-inputs-shadow-lg vp-inputs-data-side-bottom-slide-in-from-top-2 vp-inputs-data-side-left-slide-in-from-right-2 vp-inputs-data-side-right-slide-in-from-left-2 vp-inputs-data-side-top-slide-in-from-bottom-2 vp-inputs-data-state-closed-animate-out vp-inputs-data-state-closed-fade-out-0 vp-inputs-data-state-closed-zoom-out-95 vp-inputs-data-state-open-animate-in vp-inputs-data-state-open-fade-in-0 vp-inputs-data-state-open-zoom-in-95",
        className
      )}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
