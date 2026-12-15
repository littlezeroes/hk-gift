"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "../../ui/rest.css";
import { Command as CommandPrimitive } from "cmdk";
import { SearchIcon } from "../../base/icon/icon";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { Dialog as DialogPrimitive } from "radix-ui";
import { createRestClassNames } from "../../ui/rest-classes";

const cn = createRestClassNames(mergeClasses);

function Command({ className, ...props }: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex vp-rest-h-full vp-rest-w-full flex-col overflow-hidden vp-rest-rounded-md vp-rest-bg-popover vp-rest-text-popover-foreground",
        className
      )}
      {...props}
    />
  );
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command",
  children,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root> & { title?: string; description?: string }) {
  return (
    <DialogPrimitive.Root data-slot="command-root" {...props}>
      <DialogPrimitive.Portal data-slot="command-portal">
        <DialogPrimitive.Overlay
          data-slot="command-overlay"
          className="fixed vp-rest-inset-0 z-50 vp-rest-bg-overlay"
        />
        <DialogPrimitive.Content
          data-slot="command-content"
          className="fixed vp-rest-left-1-2 vp-rest-top-1-2 z-50 vp-rest-w-full vp-rest-max-w-sm vp-rest--translate-x-1-2 vp-rest--translate-y-1-2 vp-rest-rounded-14 vp-rest-bg-background vp-rest-p-4"
        >
          <DialogPrimitive.Title data-slot="command-title">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description data-slot="command-description">
            {description}
          </DialogPrimitive.Description>
          <Command>{children}</Command>
          <DialogPrimitive.Close data-slot="command-close">Close</DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex vp-rest-h-9 items-center vp-rest-gap-2 vp-rest-border-b vp-rest-px-3"
    >
      <SearchIcon className="vp-rest-size-4 shrink-0 opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "flex vp-rest-h-10 vp-rest-w-full vp-rest-rounded-md vp-rest-bg-transparent vp-rest-py-3 vp-rest-text-sm outline-hidden vp-rest-placeholder-text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    </div>
  );
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        "vp-rest-max-h-var-component-command-max-h-300 vp-rest-scroll-py-1 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
    />
  );
}

function CommandEmpty({ ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className="vp-rest-py-6 text-center vp-rest-text-sm"
      {...props}
    />
  );
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden vp-rest-p-1 vp-rest-text-foreground vp-rest--cmdk-group-heading-px-2 vp-rest--cmdk-group-heading-py-1-5 vp-rest--cmdk-group-heading-text-xs vp-rest--cmdk-group-heading-font-medium vp-rest--cmdk-group-heading-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn("vp-rest--mx-1 vp-rest-h-px vp-rest-bg-border", className)}
      {...props}
    />
  );
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "relative flex cursor-default items-center vp-rest-gap-2 vp-rest-rounded-sm vp-rest-px-2 vp-rest-py-1-5 vp-rest-text-sm outline-hidden select-none vp-rest-data-disabled-true-pointer-events-none vp-rest-data-disabled-true-opacity-50 vp-rest-data-selected-true-bg-accent vp-rest-data-selected-true-text-accent-foreground vp-rest--svg-pointer-events-none vp-rest--svg-shrink-0 vp-rest--svg-not-class-size-size-4 vp-rest--svg-not-class-text-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "vp-rest-ml-auto vp-rest-text-xs vp-rest-tracking-widest vp-rest-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
