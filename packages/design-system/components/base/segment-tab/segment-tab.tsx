/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";
import * as React from "react";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";
import "./segment-tab.css";

const cn = createInputClassNames(mergeClasses);
export interface SegmentTabItem {
  value: string;
  label: string;
  disabled?: boolean;
}
export interface SegmentTabProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items: SegmentTabItem[];
  appearance?: "default" | "camera";
  value: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

export function SegmentTab({
  items,
  value,
  appearance = "default",
  onChange,
  disabled,
  className,
  style,
  ...props
}: SegmentTabProps) {
  const index = items.findIndex((item) => item.value === value);
  return (
    <div
      data-slot="segment-tab"
      {...props}
      data-appearance={appearance}
      role="tablist"
      aria-label={props["aria-label"] ?? "Chọn giao dịch"}
      className={cn(appearance === "camera" ? "vsp-camera-segment" : "vsp-segment-tab", className)}
      style={
        {
          "--segment-count": items.length,
          "--segment-index": Math.max(index, 0),
          ...style,
        } as React.CSSProperties
      }
    >
      {appearance === "default" && <span
        data-slot="segment-tab-thumb"
        className="vsp-segment-thumb"
        aria-hidden="true"
      />}
      {items.map((item, i) => (
        <button
          data-slot="segment-tab-option"
          key={item.value}
          type="button"
          role="tab"
          disabled={disabled || item.disabled}
          aria-selected={item.value === value}
          tabIndex={appearance === "camera" || index === i ? 0 : -1}
          onClick={() => onChange?.(item.value)}
          onKeyDown={(event) => {
            const direction =
              event.key === "ArrowRight"
                ? 1
                : event.key === "ArrowLeft"
                ? -1
                : 0;
            if (!direction) return;
            event.preventDefault();
            let next = i;
            for (let n = 0; n < items.length; n++) {
              next = (next + direction + items.length) % items.length;
              if (!items[next].disabled) break;
            }
            if (items[next].disabled) return;
            onChange?.(items[next].value);
            event.currentTarget.parentElement
              ?.querySelectorAll<HTMLButtonElement>("[role=tab]")
              [next]?.focus();
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
