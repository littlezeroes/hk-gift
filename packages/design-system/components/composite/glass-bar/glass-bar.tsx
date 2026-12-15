/* Web implementation and Home renderer; see spec.json. ARCHITECTURE §4. */
"use client";

import {
  Fragment as ReactFragment,
  forwardRef,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useLiquidGlass } from "../../../src/react-dom/liquid-glass";
import "./glass-bar.css";

export type HomeGlassBarItem = {
  value: string;
  label: string;
  icon: ReactNode;
  activeIcon: ReactNode;
  accessibilityLabel?: string;
  controls?: string;
};
export type HomeGlassBarProps = Omit<
  HTMLAttributes<HTMLElement>,
  "onChange"
> & {
  /** Navigation positions around the optional centered action. */
  items: HomeGlassBarItem[];
  value: string;
  onChange?: (value: string) => void;
  mainItem?: {
    icon: ReactNode;
    accessibilityLabel: string;
    onPress?: () => void;
    background?: ReactNode;
    style?: CSSProperties;
  };
  /** Reserves the centered action position without its content. */
  reserveActionSpace?: boolean;
  /** Fill shares available width; Hug preserves measured item width. */
  layout?: "fill" | "hug";
  /** auto: fake indicator only in a preview iframe; real phones use safe-area-inset-bottom. */
  homeIndicator?: boolean | "auto";
  floating?: boolean;
  presentation?: "standard" | "vinclub";
};

/** Shared reference implementation for GlassBar and the compatibility Home export. */
export const HomeGlassBar = forwardRef<HTMLElement, HomeGlassBarProps>(
  function GlassBar(
    {
      items,
      value,
      onChange,
      mainItem,
      reserveActionSpace = !!mainItem,
      homeIndicator = true,
      floating = true,
      layout = "hug",
      presentation = "standard",
      className = "",
      ...rest
    },
    ref
  ) {
    const tabsRef = useRef<HTMLDivElement>(null);
    const glass = useLiquidGlass(tabsRef);
    const index = items.findIndex((item) => item.value === value);
    function renderMainItem() {
      return (
        <div
          data-slot="glass-bar-action-slot"
          className="vp-glass-bar-action-slot"
        >
          {mainItem && (
            <button
              data-slot="glass-bar-action"
              type="button"
              className="vp-glass-bar-action"
              data-vsp-main-action
              style={mainItem.style}
              aria-label={mainItem.accessibilityLabel}
              onClick={mainItem.onPress}
            >
              {mainItem.background && (
                <span
                  data-slot="glass-bar-action-background"
                  className="vp-glass-bar-action-background"
                  aria-hidden="true"
                >
                  {mainItem.background}
                </span>
              )}
              <span
                data-slot="glass-bar-action-icon"
                className="vp-glass-bar-action-icon"
                aria-hidden="true"
              >
                {mainItem.icon}
              </span>
            </button>
          )}
        </div>
      );
    }
    return (
      <footer
        data-slot="glass-bar"
        {...rest}
        ref={ref}
        data-vsp-glass-bar
        data-layout={layout}
        data-presentation={presentation}
        data-floating={floating || undefined}
        className={`vp-glass-bar ${className}`}
      >
        <svg
          data-slot="glass-bar-lens"
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
          className="vp-glass-bar-lens"
        >
          <defs>{glass.filter}</defs>
        </svg>
        <div data-slot="glass-bar-menu" className="vp-glass-bar-menu">
          <div
            ref={tabsRef}
            data-slot="glass-bar-tabs"
            data-liquid-glass={glass.active ? "refraction" : "fallback"}
            role="tablist"
            aria-label="Điều hướng chính"
            className="vp-glass-bar-tabs"
            style={
              {
                "--glass-lens": `url(#${glass.id})`,
                ...(presentation === "vinclub" ? { "--glass-count": items.length, "--glass-index": Math.max(0, index) } : {}),
              } as CSSProperties
            }
          >
            {presentation === "vinclub" && index >= 0 && <span data-slot="glass-bar-thumb" aria-hidden="true" />}
            {items.map((item, i) => (
              <ReactFragment key={item.value}>
                {presentation !== "vinclub" && i === Math.ceil(items.length / 2) && (mainItem || reserveActionSpace) && renderMainItem() }
                <button
                  data-slot="glass-bar-item"
                  type="button"
                  role="tab"
                  key={item.value}
                  aria-label={item.accessibilityLabel ?? item.label}
                  aria-selected={item.value === value}
                  aria-controls={item.controls}
                  tabIndex={i === (index < 0 ? 0 : index) ? 0 : -1}
                  className="vp-glass-bar-item"
                  onClick={() => onChange?.(item.value)}
                  onKeyDown={(event) => {
                    let target: number;
                    if (event.key === "ArrowRight")
                      target = (i + 1) % items.length;
                    else if (event.key === "ArrowLeft")
                      target = (i + items.length - 1) % items.length;
                    else if (event.key === "Home") target = 0;
                    else if (event.key === "End") target = items.length - 1;
                    else return;
                    event.preventDefault();
                    const next =
                      event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                        "[role=tab]"
                      )[target];
                    next?.focus();
                    onChange?.(items[target].value);
                  }}
                >
                  <span
                    data-slot="glass-bar-icon"
                    aria-hidden="true"
                    className="vp-glass-bar-icon"
                  >
                    {item.value === value ? item.activeIcon : item.icon}
                  </span>
                  <span data-slot="glass-bar-label" className="vp-glass-bar-label">
                    {item.label}
                  </span>
                </button>
              </ReactFragment>
            ))}
          </div>
          {presentation === "vinclub" && (mainItem || reserveActionSpace) && renderMainItem()}
        </div>
        <div
          data-slot="glass-bar-home"
          aria-hidden="true"
          className="vp-glass-bar-home"
          data-indicator={homeIndicator}
        >
          <span data-slot="glass-bar-home-bar" />
        </div>
      </footer>
    );
  }
);

/* Web implementation; see spec.json. ARCHITECTURE §4. */

export interface GlassBarItem {
  icon: ReactNode;
  activeIcon?: ReactNode;
  label: string;
  value: string;
  href?: string;
  accessibilityLabel?: string;
}
export interface GlassBarProps
  extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  items: GlassBarItem[];
  activeItem?: string;
  onItemChange?: (value: string) => void;
  mainItem?: HomeGlassBarProps["mainItem"];
  homeIndicator?: boolean | "auto";
  floating?: boolean;
  /** Fill shares available width; Hug preserves measured position widths. */
  layout?: "fill" | "hug";
}

export function GlassBar({
  items,
  activeItem,
  onItemChange,
  homeIndicator = true,
  floating = false,
  ...props
}: GlassBarProps) {
  return (
    <HomeGlassBar
      {...props}
      floating={floating}
      homeIndicator={homeIndicator}
      items={items.map((item) => ({
        ...item,
        activeIcon: item.activeIcon ?? item.icon,
      }))}
      value={activeItem ?? items[0]?.value ?? ""}
      onChange={onItemChange}
    />
  );
}

/** Material shared with the wallet SearchBar. */
export const glassMaterial = "vp-glass-floating-material";

export type FloatingGlassBarMainItem = { icon: ReactNode; label: string; onClick?: () => void };
export interface FloatingGlassBarProps extends HTMLAttributes<HTMLDivElement> {
  items: GlassBarItem[];
  activeItem?: string;
  onItemChange?: (value: string) => void;
  mainItem?: FloatingGlassBarMainItem;
  bottomFade?: boolean;
}

function FloatingGlassBar({
  items, activeItem, onItemChange, mainItem, bottomFade, surface, className, ...props
}: FloatingGlassBarProps & { surface: "wallet" | "payment" }) {
  const renderTab = (item: GlassBarItem) => {
    const selected = item.value === activeItem;
    return <button type="button" key={item.value} data-slot="glass-bar-floating-item" aria-current={selected ? "page" : undefined}
      onClick={() => onItemChange?.(item.value)}>
      <span data-slot="glass-bar-floating-icon">{selected ? item.activeIcon ?? item.icon : item.icon}</span>
      <span data-slot="glass-bar-floating-caption"><span data-slot="glass-bar-floating-label">{item.label}</span></span>
    </button>;
  };
  const split = mainItem ? Math.ceil(items.length / 2) : items.length;
  return <>
    {bottomFade && <div data-slot="glass-bar-floating-fade" data-glass-bar-fade aria-hidden="true" />}
    <div {...props} data-slot="glass-bar-floating" data-glass-surface={surface}
      className={className ? glassMaterial + " " + className : glassMaterial}>
      {items.slice(0, split).map(renderTab)}
      {mainItem && <span data-slot="glass-bar-floating-position">
        <button data-slot="glass-bar-floating-action" type="button" aria-label={mainItem.label} onClick={mainItem.onClick}>
          <span data-slot="glass-bar-floating-action-icon">{mainItem.icon}</span>
        </button>
      </span>}
      {items.slice(split).map(renderTab)}
    </div>
  </>;
}

export function WalletGlassBar(props: FloatingGlassBarProps) { return <FloatingGlassBar {...props} surface="wallet" />; }
export function PaymentGlassBar(props: Omit<FloatingGlassBarProps, "bottomFade">) { return <FloatingGlassBar {...props} surface="payment" />; }
