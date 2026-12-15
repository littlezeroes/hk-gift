/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "./tab.css";
import { HomeIndicatorBar } from "../screen/home-indicator-bar";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";

const cn = mergeClasses;

export interface TabItem {
  /** Visible tab label. */
  label: string;
  /** Stable tab identity. */
  value: string;
  /** Adds a notification dot. */
  dot?: boolean;
  unread?: boolean;
}

export interface TabProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds screen inset to the standard scrolling list. */
  presentation?: "control" | "club" | "payment" | "notification";
  idPrefix?: string;
  controls?: string;
  label?: string;
  layout?: "fill" | "scroll";
  inset?: "none" | "screen";
  /** Selects primary underline tabs or secondary pills. */
  variant?: "primary" | "secondary" | "funding";
  /** Selects regular or compact presentation. */
  size?: "40" | "32";
  /** TabItem[] with label, value and optional notification dot boolean. */
  tabs: TabItem[];
  /** Existing activeTab API: string. */
  activeTab?: string;
  /** Existing onTabChange API: (value: string) => void. */
  onTabChange?: (value: string) => void;
}

const Tab = React.forwardRef<HTMLDivElement, TabProps>(
  (
    {
      tabs,
      activeTab,
      onTabChange,
      variant = "primary",
      size = "40",
      presentation = "control",
      inset = "none",
      idPrefix,
      controls,
      label,
      layout = "scroll",
      className,
      style,
      ...props
    },
    ref
  ) => {
    const isPrimary = variant === "primary";
    const is32 = size === "32";
    const standard = presentation === "club" || (presentation === "control" && isPrimary && !is32 && !tabs.some((tab) => tab.dot));
    const scrollRef = React.useRef<HTMLDivElement>(null);
    const notificationRow = React.useRef<HTMLDivElement>(null);
    const [indicator, setIndicator] = React.useState({ left: 0, width: 0 });
    React.useLayoutEffect(() => {
      /* notification + standard: one shared indicator slides to the selected tab (user 2026-11-26 "tab chưa có animation khi chọn qua lại"). */
      if (presentation !== "notification" && !standard) return;
      const measure = () => {
        const item = notificationRow.current?.querySelector<HTMLElement>('[aria-selected="true"]');
        if (item) setIndicator({ left: item.offsetLeft, width: item.offsetWidth });
      };
      measure();
      const observer = new ResizeObserver(measure);
      if (notificationRow.current) observer.observe(notificationRow.current);
      document.fonts.ready.then(measure);
      return () => observer.disconnect();
    }, [activeTab, tabs, presentation, standard]);
    React.useEffect(() => {
      const el = scrollRef.current;
      if (!el || inset !== "screen") return;
      const items = [...el.querySelectorAll<HTMLElement>('[role="tab"]')];
      const active = items.find(
        (item) => item.getAttribute("aria-selected") === "true"
      );
      if (!active) return;
      if (active === items[0]) {
        el.scrollLeft = 0;
        return;
      }
      if (active === items[items.length - 1]) {
        el.scrollLeft = el.scrollWidth;
        return;
      }
      const box = el.getBoundingClientRect(),
        item = active.getBoundingClientRect(),
        pad = parseFloat(
          getComputedStyle(el).getPropertyValue("--vp-space-screen-inset")
        );
      if (item.left < box.left + pad)
        el.scrollLeft += item.left - box.left - pad;
      else if (item.right > box.right - pad)
        el.scrollLeft += item.right - box.right + pad;
    }, [activeTab, inset]);
    if (presentation === "notification")
      return (
        <div data-slot="tab" data-tab-surface="notification" data-layout={layout}
          data-vsp-tab="primary-40" role="tablist" aria-label={label} ref={ref}
          className={cn("vp-tab-notification", className)} style={style} {...props}>
          <div data-slot="tab-list" className="vp-tab-notification-list" ref={notificationRow}>
            {tabs.map((tab, index) => {
              const selected = tab.value === activeTab;
              return <button data-slot="tab-trigger" className="vp-tab-notification-trigger"
                type="button" role="tab" key={tab.value} id={`${idPrefix}-${tab.value}`}
                aria-controls={controls} aria-selected={selected} tabIndex={selected ? 0 : -1}
                onClick={() => onTabChange?.(tab.value)} onKeyDown={(event) => {
                  let next: number;
                  if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
                  else if (event.key === "ArrowLeft") next = (index + tabs.length - 1) % tabs.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = tabs.length - 1;
                  else return;
                  event.preventDefault();
                  onTabChange?.(tabs[next].value);
                  document.getElementById(`${idPrefix}-${tabs[next].value}`)?.focus();
                }}>
                {tab.label}{tab.unread && <span data-slot="tab-dot" className="vp-tab-dot" aria-label="Có thông báo chưa đọc" />}
              </button>;
            })}
            <span data-slot="tab-indicator" className="vp-tab-notification-indicator" aria-hidden="true"
              style={{ left: indicator.left, width: indicator.width }} />
          </div>
        </div>
      );
    if (!standard)
      return (
        <div
          data-tab-surface={presentation === "control" ? undefined : presentation}
          data-slot="tab"
          ref={ref}
          className={cn("vp-tab-alternate", className)}
          data-variant={variant}
          data-size={size}
          data-tab-count={tabs.length}
          role="tablist"
          style={style}
          {...props}
        >
          {isPrimary && (
            <span
              data-slot="tab-track"
              className="vp-tab-track"
              aria-hidden="true"
            />
          )}
          <div data-slot="tab-list" className="vp-tab-alternate-list">
            {tabs.map((tab) => {
              const isActive = tab.value === activeTab;
              return (
                <button
                  data-slot="tab-trigger"
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange?.(tab.value)}
                  className="vp-tab-alternate-trigger"
                >
                  {tab.label}
                  {tab.dot && (
                    <span
                      data-slot="tab-dot"
                      className="vp-tab-dot"
                      aria-hidden="true"
                    />
                  )}
                  {isPrimary && isActive && (
                    <span
                      data-slot="tab-indicator"
                      className="vp-tab-alternate-indicator"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      );
    return (
      <div
        data-tab-surface={presentation === "control" ? undefined : presentation}
        data-slot="tab"
        ref={(node) => {
          scrollRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("vp-tab-standard", className)}
        role="tablist"
        style={style}
        data-tab-inset={inset}
        data-tab-count={tabs.length}
        {...props}
      >
        {/* The indicator is the list's ::after, placed by CSS vars: SmoothCornersProvider rewrites every rounded element after any
            change in the bar (transition:none while it measures), which killed the slide. Pseudo-elements and the unrounded list are left alone. */}
        <div data-slot="tab-list" className="vp-tab-standard-list" ref={notificationRow}
          style={{ "--vp-tab-indicator-left": `${indicator.left}px`, "--vp-tab-indicator-width": `${indicator.width}px` } as React.CSSProperties}>
          {tabs.map((tab) => {
            const isActive = tab.value === activeTab;
            return (
              <button
                data-slot="tab-trigger"
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange?.(tab.value)}
                className="vp-tab-standard-trigger"
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

Tab.displayName = "VSP_Tab";

export { Tab };
export const ClubTab = React.forwardRef<HTMLDivElement, TabProps>(function ClubTab(props, ref) { return <Tab {...props} ref={ref} presentation="club" />; });
export const PaymentTab = React.forwardRef<HTMLDivElement, TabProps>(function PaymentTab(props, ref) { return <Tab {...props} ref={ref} presentation="payment" />; });

/** Opaque navigation strip used by the compact wallet information architecture. */
export function NavigationTabs({ labels, active, onTabChange }: {
  labels: readonly string[];
  active: string;
  onTabChange?: (label: string) => void;
}) {
  return (
    <nav data-slot="tab-navigation" aria-label="Điều hướng chính">
      <div data-slot="tab-navigation-list">
        {labels.map(label => (
          <button key={label} type="button" aria-current={label === active ? "page" : undefined}
            data-slot="tab-navigation-action" onClick={onTabChange ? () => onTabChange(label) : undefined}>
            <span data-slot="tab-navigation-glyph" aria-hidden="true" />
            <span data-slot="tab-navigation-label">{label}</span>
          </button>
        ))}
      </div>
      <div data-slot="tab-navigation-home"><HomeIndicatorBar /></div>
    </nav>
  );
}
