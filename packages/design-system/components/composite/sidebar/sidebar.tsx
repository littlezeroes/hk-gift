"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "../../ui/rest.css";
import { cva, type VariantProps } from "class-variance-authority";
import { PanelLeftIcon } from "../../base/icon/icon";
import { Slot } from "radix-ui";
import { useIsMobile } from "@vsp/design-system/hooks/use-mobile";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { Button } from "../../base/button/button";
import { Input } from "../../base/input/input";
import { Separator } from "../../base/separator/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "../sheet/sheet";
import { Skeleton } from "../../base/skeleton/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../base/tooltip/tooltip";
import { createRestClassNames } from "../../ui/rest-classes";

const cn = createRestClassNames(mergeClasses);

const SIDEBAR_COOKIE_NAME = "sidebar_state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_WIDTH = "var(--vp-size-rest-sidebar)";
const SIDEBAR_WIDTH_MOBILE = "var(--vp-size-rest-sidebar-mobile)";
const SIDEBAR_WIDTH_ICON = "var(--vp-size-rest-sidebar-icon)";
const SIDEBAR_KEYBOARD_SHORTCUT = "b";

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open]
  );

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper flex vp-rest-min-h-svh vp-rest-w-full vp-rest-has-data-variant-inset-bg-sidebar",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "flex vp-rest-h-full vp-rest-w-sidebar-width flex-col vp-rest-bg-sidebar vp-rest-text-sidebar-foreground",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          className="vp-rest-w-sidebar-width vp-rest-bg-sidebar vp-rest-p-0 vp-rest-text-sidebar-foreground vp-rest--button-hidden"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            } as React.CSSProperties
          }
          side={side}
        >
          <SheetHeader className="vp-rest-sr-only">
            <SheetTitle>Sidebar</SheetTitle>
            <SheetDescription>Displays the mobile sidebar.</SheetDescription>
          </SheetHeader>
          <div data-slot="sidebar" className="flex vp-rest-h-full vp-rest-w-full flex-col">
            {children}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      className="group peer hidden vp-rest-text-sidebar-foreground md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative vp-rest-w-sidebar-width vp-rest-bg-transparent vp-rest-transition-width vp-rest-duration-200 vp-rest-ease-linear",
          "vp-rest-group-data-collapsible-offcanvas-w-0",
          "vp-rest-group-data-side-right-rotate-180",
          variant === "floating" || variant === "inset"
            ? "vp-rest-group-data-collapsible-icon-w-calc-var-sidebar-width-icon-spacing-4"
            : "vp-rest-group-data-collapsible-icon-w-sidebar-width-icon"
        )}
      />
      <div
        data-slot="sidebar-container"
        className={cn(
          "fixed vp-rest-inset-y-0 z-10 hidden vp-rest-h-svh vp-rest-w-sidebar-width vp-rest-transition-left-right-width vp-rest-duration-200 vp-rest-ease-linear md:flex",
          side === "left"
            ? "vp-rest-left-0 vp-rest-group-data-collapsible-offcanvas-left-calc-var-sidebar-width-1"
            : "vp-rest-right-0 vp-rest-group-data-collapsible-offcanvas-right-calc-var-sidebar-width-1",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "vp-rest-p-2 vp-rest-group-data-collapsible-icon-w-calc-var-sidebar-width-icon-spacing-4-2px"
            : "vp-rest-group-data-collapsible-icon-w-sidebar-width-icon vp-rest-group-data-side-left-border-r vp-rest-group-data-side-right-border-l",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="flex vp-rest-h-full vp-rest-w-full flex-col vp-rest-bg-sidebar vp-rest-group-data-variant-floating-rounded-lg vp-rest-group-data-variant-floating-border vp-rest-group-data-variant-floating-border-sidebar-border vp-rest-group-data-variant-floating-shadow-sm"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      variant="secondary"
      size="32"
      className={cn("vp-rest-size-7", className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      {...props}
    >
      <PanelLeftIcon />
      <span data-slot="sidebar-span-2" className="vp-rest-sr-only">
        Toggle Sidebar
      </span>
    </Button>
  );
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute vp-rest-inset-y-0 z-20 hidden vp-rest-w-4 vp-rest--translate-x-1-2 vp-rest-transition-all vp-rest-ease-linear vp-rest-group-data-side-left-right-4 vp-rest-group-data-side-right-left-0 after:absolute vp-rest-after-inset-y-0 vp-rest-after-left-1-2 vp-rest-after-w-var-component-sidebar-w-2 vp-rest-hover-after-bg-sidebar-border sm:flex",
        "vp-rest-in-data-side-left-cursor-w-resize vp-rest-in-data-side-right-cursor-e-resize",
        "vp-rest--data-side-left-data-state-collapsed-cursor-e-resize vp-rest--data-side-right-data-state-collapsed-cursor-w-resize",
        "vp-rest-group-data-collapsible-offcanvas-translate-x-0 vp-rest-group-data-collapsible-offcanvas-after-left-full vp-rest-hover-group-data-collapsible-offcanvas-bg-sidebar",
        "vp-rest--data-side-left-data-collapsible-offcanvas-right-2",
        "vp-rest--data-side-right-data-collapsible-offcanvas-left-2",
        className
      )}
      {...props}
    />
  );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex vp-rest-w-full flex-1 flex-col vp-rest-bg-background",
        "vp-rest-md-peer-data-variant-inset-m-2 vp-rest-md-peer-data-variant-inset-ml-0 vp-rest-md-peer-data-variant-inset-rounded-xl vp-rest-md-peer-data-variant-inset-shadow-sm vp-rest-md-peer-data-variant-inset-peer-data-state-collapsed-ml-2",
        className
      )}
      {...props}
    />
  );
}

function SidebarInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("vp-rest-h-8 vp-rest-w-full vp-rest-bg-background vp-rest-shadow-none", className)}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col vp-rest-gap-2 vp-rest-p-2", className)}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col vp-rest-gap-2 vp-rest-p-2", className)}
      {...props}
    />
  );
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("vp-rest-mx-2 vp-rest-w-auto vp-rest-bg-sidebar-border", className)}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex vp-rest-min-h-0 flex-1 flex-col vp-rest-gap-2 overflow-auto vp-rest-group-data-collapsible-icon-overflow-hidden",
        className
      )}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex vp-rest-w-full vp-rest-min-w-0 flex-col vp-rest-p-2", className)}
      {...props}
    />
  );
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div";

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "flex vp-rest-h-8 shrink-0 items-center vp-rest-rounded-md vp-rest-px-2 vp-rest-text-xs vp-rest-font-medium vp-rest-text-sidebar-foreground-70 vp-rest-ring-sidebar-ring outline-hidden vp-rest-transition-margin-opacity vp-rest-duration-200 vp-rest-ease-linear vp-rest-focus-visible-ring-2 vp-rest--svg-size-4 vp-rest--svg-shrink-0-child",
        "vp-rest-group-data-collapsible-icon-mt-8 vp-rest-group-data-collapsible-icon-opacity-0",
        className
      )}
      {...props}
    />
  );
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "absolute vp-rest-top-3-5 vp-rest-right-3 flex aspect-square vp-rest-w-5 items-center justify-center vp-rest-rounded-md vp-rest-p-0 vp-rest-text-sidebar-foreground vp-rest-ring-sidebar-ring outline-hidden vp-rest-transition-transform vp-rest-hover-bg-sidebar-accent vp-rest-hover-text-sidebar-accent-foreground vp-rest-focus-visible-ring-2 vp-rest--svg-size-4 vp-rest--svg-shrink-0-child",
        // Increases the hit area of the button on mobile.
        "after:absolute vp-rest-after-inset-2 md:after:hidden",
        "vp-rest-group-data-collapsible-icon-hidden",
        className
      )}
      {...props}
    />
  );
}

function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("vp-rest-w-full vp-rest-text-sm", className)}
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex vp-rest-w-full vp-rest-min-w-0 flex-col vp-rest-gap-1", className)}
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex vp-rest-w-full items-center vp-rest-gap-2 overflow-hidden vp-rest-rounded-md vp-rest-p-2 text-left vp-rest-text-sm vp-rest-ring-sidebar-ring outline-hidden vp-rest-transition-width-height-padding vp-rest-group-has-data-sidebar-menu-action-menu-item-pr-8 vp-rest-important-group-data-collapsible-icon-size-8 vp-rest-important-group-data-collapsible-icon-p-2 vp-rest-hover-bg-sidebar-accent vp-rest-hover-text-sidebar-accent-foreground vp-rest-focus-visible-ring-2 vp-rest-active-bg-sidebar-accent vp-rest-active-text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 vp-rest-data-active-true-bg-sidebar-accent vp-rest-data-active-true-font-medium vp-rest-data-active-true-text-sidebar-accent-foreground vp-rest-data-state-open-hover-bg-sidebar-accent vp-rest-data-state-open-hover-text-sidebar-accent-foreground vp-rest--span-last-child-truncate vp-rest--svg-size-4 vp-rest--svg-shrink-0-child",
  {
    variants: {
      variant: {
        default: "vp-rest-hover-bg-sidebar-accent vp-rest-hover-text-sidebar-accent-foreground",
        outline:
          "vp-rest-bg-background vp-rest-shadow-0-0-0-1px-hsl-var-sidebar-border vp-rest-hover-bg-sidebar-accent vp-rest-hover-text-sidebar-accent-foreground vp-rest-hover-shadow-0-0-0-1px-hsl-var-sidebar-accent",
      },
      size: {
        default: "vp-rest-h-8 vp-rest-text-sm",
        sm: "vp-rest-h-7 vp-rest-text-xs",
        lg: "vp-rest-h-12 vp-rest-text-sm vp-rest-important-group-data-collapsible-icon-p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string | React.ComponentProps<typeof TooltipContent>;
} & VariantProps<typeof sidebarMenuButtonVariants>) {
  const Comp = asChild ? Slot.Root : "button";
  const { isMobile, state } = useSidebar();

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile} {...tooltip} />
    </Tooltip>
  );
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean;
  showOnHover?: boolean;
}) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        "absolute vp-rest-top-1-5 vp-rest-right-1 flex aspect-square vp-rest-w-5 items-center justify-center vp-rest-rounded-md vp-rest-p-0 vp-rest-text-sidebar-foreground vp-rest-ring-sidebar-ring outline-hidden vp-rest-transition-transform vp-rest-peer-hover-menu-button-text-sidebar-accent-foreground vp-rest-hover-bg-sidebar-accent vp-rest-hover-text-sidebar-accent-foreground vp-rest-focus-visible-ring-2 vp-rest--svg-size-4 vp-rest--svg-shrink-0-child",
        // Increases the hit area of the button on mobile.
        "after:absolute vp-rest-after-inset-2 md:after:hidden",
        "vp-rest-peer-data-size-sm-menu-button-top-1",
        "vp-rest-peer-data-size-default-menu-button-top-1-5",
        "vp-rest-peer-data-size-lg-menu-button-top-2-5",
        "vp-rest-group-data-collapsible-icon-hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 vp-rest-peer-data-active-true-menu-button-text-sidebar-accent-foreground vp-rest-data-state-open-opacity-100 md:opacity-0",
        className
      )}
      {...props}
    />
  );
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute vp-rest-right-1 flex vp-rest-h-5 vp-rest-min-w-5 items-center justify-center vp-rest-rounded-md vp-rest-px-1 vp-rest-text-xs vp-rest-font-medium vp-rest-text-sidebar-foreground vp-rest-tabular-nums select-none",
        "vp-rest-peer-hover-menu-button-text-sidebar-accent-foreground vp-rest-peer-data-active-true-menu-button-text-sidebar-accent-foreground",
        "vp-rest-peer-data-size-sm-menu-button-top-1",
        "vp-rest-peer-data-size-default-menu-button-top-1-5",
        "vp-rest-peer-data-size-lg-menu-button-top-2-5",
        "vp-rest-group-data-collapsible-icon-hidden",
        className
      )}
      {...props}
    />
  );
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean;
}) {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`;
  }, []);

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex vp-rest-h-8 items-center vp-rest-gap-2 vp-rest-rounded-md vp-rest-px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton className="vp-rest-size-4 vp-rest-rounded-md" data-sidebar="menu-skeleton-icon" />
      )}
      <Skeleton
        className="vp-rest-h-4 vp-rest-max-w-skeleton-width flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "vp-rest-mx-3-5 flex vp-rest-min-w-0 vp-rest-translate-x-px flex-col vp-rest-gap-1 vp-rest-border-l vp-rest-border-sidebar-border vp-rest-px-2-5 vp-rest-py-0-5",
        "vp-rest-group-data-collapsible-icon-hidden",
        className
      )}
      {...props}
    />
  );
}

function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  );
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean;
  size?: "sm" | "md";
  isActive?: boolean;
}) {
  const Comp = asChild ? Slot.Root : "a";

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex vp-rest-h-7 vp-rest-min-w-0 vp-rest--translate-x-px items-center vp-rest-gap-2 overflow-hidden vp-rest-rounded-md vp-rest-px-2 vp-rest-text-sidebar-foreground vp-rest-ring-sidebar-ring outline-hidden vp-rest-hover-bg-sidebar-accent vp-rest-hover-text-sidebar-accent-foreground vp-rest-focus-visible-ring-2 vp-rest-active-bg-sidebar-accent vp-rest-active-text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 vp-rest--span-last-child-truncate vp-rest--svg-size-4 vp-rest--svg-shrink-0-child vp-rest--svg-text-sidebar-accent-foreground",
        "vp-rest-data-active-true-bg-sidebar-accent vp-rest-data-active-true-text-sidebar-accent-foreground",
        size === "sm" && "vp-rest-text-xs",
        size === "md" && "vp-rest-text-sm",
        "vp-rest-group-data-collapsible-icon-hidden",
        className
      )}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
