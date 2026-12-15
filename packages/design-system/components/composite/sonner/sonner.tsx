/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import { Loader2Icon } from "../../base/icon/icon";
import "../../ui/surfaces.css";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const SuccessIcon = () => (
  <svg
    data-slot="sonner-success-glyph"
    width="var(--vp-size-icon-sm)"
    height="var(--vp-size-icon-sm)"
    viewBox="0 0 16 16"
    fill="none"
  >
    <circle cx="8" cy="8" r="8" fill="currentColor" />
    <path
      d="M5 8l2 2 4-4"
      stroke="var(--vp-color-foreground-white)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ErrorIcon = () => (
  <svg
    data-slot="sonner-svg-2"
    width="var(--vp-size-icon-sm)"
    height="var(--vp-size-icon-sm)"
    viewBox="0 0 16 16"
    fill="none"
  >
    <circle cx="8" cy="8" r="8" fill="currentColor" />
    <path
      d="M6 6l4 4M10 6l-4 4"
      stroke="var(--vp-color-foreground-white)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const WarningIcon = () => (
  <svg
    data-slot="sonner-svg-3"
    width="var(--vp-size-icon-sm)"
    height="var(--vp-size-icon-sm)"
    viewBox="0 0 16 16"
    fill="none"
  >
    <path
      d="M7.134 2.5a1 1 0 011.732 0l5.196 9a1 1 0 01-.866 1.5H2.804a1 1 0 01-.866-1.5l5.196-9z"
      fill="currentColor"
    />
    <path
      d="M8 6v3"
      stroke="var(--vp-color-foreground-white)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="8" cy="11" r=".75" fill="var(--vp-color-foreground-white)" />
  </svg>
);

const InfoSolidIcon = () => (
  <svg
    data-slot="sonner-svg-4"
    width="var(--vp-size-icon-sm)"
    height="var(--vp-size-icon-sm)"
    viewBox="0 0 16 16"
    fill="none"
  >
    <circle cx="8" cy="8" r="8" fill="currentColor" />
    <path
      d="M8 7v4"
      stroke="var(--vp-color-foreground-white)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="8" cy="5" r=".75" fill="var(--vp-color-foreground-white)" />
  </svg>
);

export interface DlsToasterProps extends ToasterProps {
  profile?: "default" | "vinclub";
  loadingIcon?: React.ReactNode;
}

const Toaster = ({ profile = "default", loadingIcon, ...props }: DlsToasterProps) => {
  const { theme = "system" } = useTheme();
  const vinclub = profile === "vinclub";
  const dark = theme === "dark";
  const vinclubStatus = vinclub ? {
    "--success-bg": dark ? "var(--vp-color-component-sonner-success-surface-dark)" : "var(--vp-color-component-sonner-success-surface)",
    "--success-border": "var(--vp-color-component-sonner-success-border)",
    "--error-bg": dark ? "var(--vp-color-component-sonner-error-surface-dark)" : "var(--vp-color-component-sonner-error-surface)",
    "--error-border": "var(--vp-color-component-sonner-error-border)",
    "--warning-bg": dark ? "var(--vp-color-component-sonner-warning-surface-dark)" : "var(--vp-color-component-sonner-warning-surface)",
    "--warning-border": "var(--vp-color-component-sonner-warning-border)",
    "--info-bg": dark ? "var(--vp-color-component-sonner-info-surface-dark)" : "var(--vp-color-component-sonner-info-surface)",
    "--info-border": "var(--vp-color-component-sonner-info-border)",
    "--border-radius": "var(--vp-radius-input)",
  } : undefined;

  return (
    <Sonner
      data-slot="sonner"
      theme={theme as ToasterProps["theme"]}
      className="toaster group vp-surface-sonner"
      icons={{
        success: (
          <span data-slot="sonner-span-6" className="vp-surfaces-text-success">
            <SuccessIcon data-slot="sonner-success-icon-7" />
          </span>
        ),
        info: (
          <span
            data-slot="sonner-span-8"
            className="vp-surfaces-text-var-vsp-colors-foregroundinfo"
            style={vinclub ? { color: "var(--vp-color-decor-foreground-blue)" } : undefined}
          >
            <InfoSolidIcon data-slot="sonner-info-solid-icon-9" />
          </span>
        ),
        warning: (
          <span
            data-slot="sonner-span-10"
            className="vp-surfaces-text-var-vsp-colors-foregroundwarning"
            style={vinclub ? { color: "var(--vp-color-decor-foreground-orange)" } : undefined}
          >
            <WarningIcon data-slot="sonner-warning-icon-11" />
          </span>
        ),
        error: (
          <span
            data-slot="sonner-span-12"
            className="vp-surfaces-text-destructive"
          >
            <ErrorIcon data-slot="sonner-error-icon-13" />
          </span>
        ),
        loading: loadingIcon ?? (
          <Loader2Icon
            data-slot="sonner-loader2-icon-14"
            className="vp-surfaces-size-4 vp-surfaces-animate-spin"
          />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--vp-color-background-surface-primary)",
          "--normal-text": "var(--vp-color-foreground-primary)",
          "--normal-border": "var(--vp-color-border-primary)",
          "--success-bg":
            "var(--vp-color-background-contextual-success-subtle)",
          "--success-text": "var(--vp-color-foreground-primary)",
          "--success-border": "var(--vp-color-border-success)",
          "--error-bg": "var(--vp-color-background-contextual-danger-subtle)",
          "--error-text": "var(--vp-color-foreground-primary)",
          "--error-border": "var(--vp-color-border-danger)",
          "--warning-bg":
            "var(--vp-color-background-contextual-warning-subtle)",
          "--warning-text": "var(--vp-color-foreground-primary)",
          "--warning-border": "var(--vp-color-border-warning)",
          "--info-bg": "var(--vp-color-background-contextual-info-subtle)",
          "--info-text": "var(--vp-color-foreground-primary)",
          "--info-border": "var(--vp-color-border-info)",
          ...vinclubStatus,
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
