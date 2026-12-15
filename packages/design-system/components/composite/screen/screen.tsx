/* Screen layout and its conditional system insets. */
import type { ReactNode, CSSProperties } from "react";
import type { ColorToken } from "@vsp/tokens/generated";
import "./screen.css";

export { HomeIndicatorBar } from "./home-indicator-bar";

export function HomeIndicator({ placement = "default" }: { placement?: "default" | "payment" } = {}) {
  return <div data-slot="screen-home" data-placement={placement} aria-hidden="true">
    <div data-slot="screen-home-bar" />
  </div>;
}

export interface ScreenProps {
  header?: ReactNode;
  footer?: ReactNode;
  tabBar?: ReactNode;
  tabBarHomeIndicator?: boolean;
  children?: ReactNode;
  scroll?: boolean;
  background?: Extract<
    ColorToken,
    | "backgroundSurfacePrimary"
    | "backgroundSurfaceSubPrimary"
    | "backgroundSurfaceSecondary"
  >;
  safeTop?: boolean;
  className?: string;
  style?: CSSProperties;
}
export function Screen({
  header, footer, tabBar, tabBarHomeIndicator = true, children,
  scroll = true, background = "backgroundSurfacePrimary", safeTop = true, className, style,
}: ScreenProps) {
  return (
    <div data-slot="screen" data-dls-screen="" data-background={background} className={className} style={style}>
      {header ?? (safeTop ? <div data-slot="screen-safe-top" /> : null)}
      <div data-slot="screen-content" data-scroll={scroll || undefined}
        data-tab-bar={tabBar ? (tabBarHomeIndicator ? "with-indicator" : "without-indicator") : undefined}>
        {children}
      </div>
      {footer}
      {!footer && !tabBar && <HomeIndicator />}
      {tabBar && <div data-slot="screen-tab-bar">{tabBar}</div>}
    </div>
  );
}
