/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "../../ui/surfaces.css";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative vp-surfaces-w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn(
          "vp-surfaces-w-full caption-bottom vp-surfaces-text-sm",
          className
        )}
        {...props}
      />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("vp-surfaces--tr-border-b", className)}
      {...props}
    />
  );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("vp-surfaces--tr-last-child-border-0", className)}
      {...props}
    />
  );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "vp-surfaces-border-t vp-surfaces-bg-muted-50 vp-surfaces-font-medium vp-surfaces--tr-last-border-b-0",
        className
      )}
      {...props}
    />
  );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "vp-surfaces-border-b vp-surfaces-transition-colors vp-surfaces-hover-bg-muted-50 vp-surfaces-has-aria-expanded-bg-muted-50 vp-surfaces-data-state-selected-bg-muted",
        className
      )}
      {...props}
    />
  );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "vp-surfaces-h-10 vp-surfaces-px-2 text-left align-middle vp-surfaces-font-medium whitespace-nowrap vp-surfaces-text-foreground vp-surfaces--has-role-checkbox-pr-0 vp-surfaces--role-checkbox-translate-y-2px",
        className
      )}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "vp-surfaces-p-2 align-middle whitespace-nowrap vp-surfaces--has-role-checkbox-pr-0 vp-surfaces--role-checkbox-translate-y-2px",
        className
      )}
      {...props}
    />
  );
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(
        "vp-surfaces-mt-4 vp-surfaces-text-sm vp-surfaces-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
};
