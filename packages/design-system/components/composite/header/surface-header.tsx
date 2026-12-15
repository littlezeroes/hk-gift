import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../../src/react-dom/utils";
import { PaymentTextButton as TextButton } from "../../base/text-button/text-button";
import { PaymentTab } from "../tab/tab";
import { StatusBar, type SearchBarProps, type TabBarProps, type TabItem } from "./header";
import "./surface-header.css";

type Surface = "club" | "payment";
export type { SearchBarProps, TabBarProps, TabItem };

export interface SurfaceHeaderProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "large-title" | "vp-header";
  title?: string;
  largeTitle?: string;
  description?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  showSearch?: boolean;
  searchProps?: SearchBarProps;
  tabs?: TabItem[];
  activeTab?: string;
  onTabChange?: (value: string) => void;
  showStatusBar?: boolean;
}

export function ClubStatusBar({ variant }: { variant?: "default" | "vp" }) {
  return <StatusBar variant={variant} surface="club" />;
}

function SurfaceSearchBar({ surface, wrapperClassName, className, actionLabel, onAction, ...props }: SearchBarProps & { surface: Surface }) {
  return (
    <div className={cn("vp-header-search", wrapperClassName)} data-search-surface={surface}>
      <div className="vp-header-search-field">
        <svg viewBox="0 0 24 24" fill="none" className="vp-header-search-icon" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="m16.5 16.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input type="search" className={cn("vp-header-search-input", surface === "club" ? "text-sm font-medium leading-5" : "typo-title-xs-subtle", className)} {...props} />
      </div>
      {actionLabel && (surface === "club"
        ? <button type="button" className="shrink-0 text-md font-semibold leading-6 text-success focus-visible:outline-none" onClick={onAction}>{actionLabel}</button>
        : <TextButton size="24" onClick={onAction} className="shrink-0">{actionLabel}</TextButton>)}
    </div>
  );
}

export function ClubSearchBar(props: SearchBarProps) { return <SurfaceSearchBar {...props} surface="club" />; }
export function PaymentSearchBar(props: SearchBarProps) { return <SurfaceSearchBar {...props} surface="payment" />; }

export function ClubTabBar({ tabs, activeTab, onTabChange, className }: TabBarProps) {
  return (
    <div role="tablist" className={cn("vp-club-header-tabs", className)}>
      {tabs.map(tab => <button key={tab.value} type="button" role="tab" aria-selected={tab.value === activeTab}
        onClick={() => onTabChange?.(tab.value)} className="vp-club-header-tab text-sm font-semibold leading-5 whitespace-nowrap focus-visible:outline-none transition-colors">
        {tab.label}
        {tab.value === activeTab && <span className="vp-club-header-tab-indicator" />}
      </button>)}
    </div>
  );
}

export function PaymentTabBar(props: TabBarProps) { return <PaymentTab {...props} variant="primary" size="40" />; }

function SurfaceHeader({ surface, variant = "default", title, largeTitle, description, leading, trailing, showSearch,
  searchProps, tabs, activeTab, onTabChange, showStatusBar = true, className, ...props
}: SurfaceHeaderProps & { surface: Surface }) {
  const expanded = variant === "large-title";
  const club = surface === "club";
  const HeaderTabs = club ? ClubTabBar : PaymentTabBar;
  return (
    <div className={cn("w-full bg-background flex flex-col", className)} data-header-surface={surface} data-variant={variant} {...props}>
      {showStatusBar && <StatusBar surface={surface} variant={variant === "vp-header" ? "vp" : "default"} />}
      <div className="vp-header-row">
        {leading && <div className="shrink-0">{leading}</div>}
        {title && !expanded && <div className="vp-header-title"><p className={cn("text-foreground truncate", club ? "vp-club-header-title font-bold leading-7" : "typo-title-m")}>{title}</p></div>}
        {expanded && <div className="flex-1" />}
        {trailing && <div className="shrink-0">{trailing}</div>}
      </div>
      {expanded && (largeTitle || description) && <div className="vp-header-large-title text-foreground">
        {largeTitle && <p className={club ? "vp-club-header-heading text-xl font-bold leading-8" : "typo-title-l"}>{largeTitle}</p>}
        {description && <p className={club ? "text-md font-normal leading-6" : "typo-body-m"}>{description}</p>}
      </div>}
      {showSearch && <SurfaceSearchBar {...searchProps} surface={surface} />}
      {Boolean(tabs?.length) && <HeaderTabs tabs={tabs!} activeTab={activeTab} onTabChange={onTabChange} />}
    </div>
  );
}

export function ClubHeader(props: SurfaceHeaderProps) { return <SurfaceHeader {...props} surface="club" />; }
export function PaymentHeader(props: SurfaceHeaderProps) { return <SurfaceHeader {...props} surface="payment" />; }
