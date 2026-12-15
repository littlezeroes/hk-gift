/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";
import * as React from "react";
import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import "./stepper.css";

export interface StepperProps extends React.HTMLAttributes<HTMLElement> {
  /** Labels for the ordered progress steps. */
  steps: readonly string[];

  /** Zero-based index of the active step, clamped to the list. */
  current: number;
  /** Shows only numbers or markers with labels. */
  variant?: "numbers" | "labeled";
}

export function Stepper({
  steps,
  current,
  variant = "labeled",
  className = "",
  "aria-label": label = "Tiến trình",
  ...props
}: StepperProps) {
  const active = Math.max(0, Math.min(current, steps.length - 1));
  return (
    <nav
      {...props}
      data-slot="stepper"
      data-variant={variant}
      aria-label={label}
      className={`vsp-stepper ${className}`}
    >
      <ol data-slot="stepper-list">
        {steps.map((name, i) => (
          <li
            data-slot="stepper-item"
            key={`${i}-${name}`}
            data-state={
              i < active ? "done" : i === active ? "current" : "upcoming"
            }
            aria-current={i === active ? "step" : undefined}
            aria-label={`Bước ${i + 1}: ${name}${
              i < active ? " (đã xong)" : ""
            }`}
          >
            <span data-slot="stepper-marker" data-step-marker aria-hidden>
              {i < active && variant === "labeled" ? (
                <HugeiconsIcon
                  data-slot="stepper-complete-glyph"
                  icon={Tick02Icon}


                />
              ) : (
                i + 1
              )}
            </span>
            {variant === "labeled" && (
              <span data-slot="stepper-label" data-step-label>
                {name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
