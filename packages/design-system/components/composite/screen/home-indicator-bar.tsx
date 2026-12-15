import type { HTMLAttributes } from "react";
import "./screen.css";

export function HomeIndicatorBar({ className, ink = "foreground", ...props }: HTMLAttributes<HTMLDivElement> & {
  ink?: "foreground" | "inverse" | "white";
}) {
  return <div {...props} aria-hidden="true" data-slot="screen-system-home-bar" data-ink={ink} className={className ? `rounded-full ${className}` : "rounded-full"} />;
}

