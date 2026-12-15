/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "../../ui/surfaces.css";
import { ChevronRight, MoreHorizontal } from "../../base/icon/icon";
import { Slot } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

function Breadcrumb({ ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center vp-surfaces-gap-1-5 vp-surfaces-text-sm break-words vp-surfaces-text-muted-foreground vp-surfaces-sm-gap-2-5",
        className
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center vp-surfaces-gap-1-5", className)}
      {...props}
    />
  );
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "vp-surfaces-transition-colors vp-surfaces-hover-text-foreground",
        className
      )}
      {...props}
    />
  );
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn(
        "vp-surfaces-font-normal vp-surfaces-text-foreground",
        className
      )}
      {...props}
    />
  );
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("vp-surfaces--svg-size-3-5", className)}
      {...props}
    >
      {children ?? <ChevronRight data-slot="breadcrumb" />}
    </li>
  );
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex vp-surfaces-size-9 items-center justify-center",
        className
      )}
      {...props}
    >
      <MoreHorizontal
        data-slot="breadcrumb-breadcrumb-ellipsis-2"
        className="vp-surfaces-size-4"
      />
      <span
        data-slot="breadcrumb-breadcrumb-ellipsis-3"
        className="vp-surfaces-sr-only"
      >
        More
      </span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
