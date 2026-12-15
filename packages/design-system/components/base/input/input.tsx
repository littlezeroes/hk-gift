/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "./input.css";

import { cn } from "@vsp/design-system/lib/utils";

interface InputProps extends React.ComponentProps<"input"> {
  /** Compatibility classes merged with the native control defaults. */
  className?: string;
  /** Native style compatibility forwarded to the control. */
  style?: React.CSSProperties;
  /** Native children compatibility forwarded unchanged. */
  children?: React.ReactNode;
  /** Selects the browser input behavior, including file selection. */
  type?: React.HTMLInputTypeAttribute;
}

function Input({ className, type, ...props }: InputProps) {
  // A legacy shadow utility owns the CSS box-shadow property. Let its ring
  // compose with that shadow while preserving the native DLS focus paint.
  const shadowCompatibility = className && /(?:^|[\s:!])shadow(?:-|$|\s)/.test(className)
    ? "shadow-[var(--input-rest-shadow)] focus-visible:ring-[length:var(--vp-x-input-focus-halo)] focus-visible:ring-[color:var(--input-focus-color)]"
    : undefined;
  return (
    <input
      type={type}
      data-slot="input"
      className={cn("vp-native-input outline-none", shadowCompatibility, className)}
      {...props}
    />
  );
}

export { Input };
