/* Web implementation; see spec.json. ARCHITECTURE §4. */

"use client";

import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import type { ReactNode } from "react";
import "./keyboard.css";
import { Delete } from "../../base/icon/icon";

export const KeypadDeleteIcon = [
  ["path", { key: "0", stroke: "currentColor", strokeLinejoin: "round", d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" }],
  ["path", { key: "1", stroke: "currentColor", strokeLinecap: "round", d: "m12 9 6 6m0-6-6 6" }],
] as unknown as IconSvgElement

const letters: Record<string, string> = {
  "2": "ABC",
  "3": "DEF",
  "4": "GHI",
  "5": "JKL",
  "6": "MNO",
  "7": "PQRS",
  "8": "TUV",
  "9": "WXYZ",
};

export interface KeyboardProps {
  variant?: "ios" | "payment" | "transfer-amount" | "transfer-pin";
  disabled?: boolean;
  /** Reports the digit pressed. */
  onPress: (digit: string) => void;
  /** Requests deletion of the last digit. */
  onDel: () => void;

  /** Replaces the default delete glyph. */
  deleteIcon?: ReactNode;
}

export function Keyboard({ onPress, onDel, deleteIcon, variant = "ios", disabled }: KeyboardProps) {
  if (variant !== "ios") {
    const transfer = variant !== "payment";
    const keys = ["1","2","3","4","5","6","7","8","9",variant === "transfer-pin" ? "" : "000","0","del"];
    return <div data-slot="keyboard" data-variant={variant} role="group" aria-label="Bàn phím số">
      {keys.map(key => key ? (
        <button type="button" key={key} data-key={key} data-slot="keyboard-key" disabled={disabled}
          aria-label={key === "del" ? "Xóa" : key}
          onMouseDown={transfer ? undefined : event => event.preventDefault()}
          onClick={() => key === "del" ? onDel() : onPress(key)}>
          {key === "del" ? deleteIcon ?? (transfer ? "⌫" : <HugeiconsIcon icon={KeypadDeleteIcon} data-slot="keyboard-delete-icon" aria-hidden="true" strokeWidth={2} />)
            : transfer ? key : <span data-slot="keyboard-digit">{key}</span>}
        </button>
      ) : <div key="spacer" aria-hidden="true" />)}
    </div>;
  }
  return (
    <div
      data-slot="keyboard"
      data-align-exempt="Bàn phím hệ thống iOS tràn chiều ngang màn hình; không thuộc cột nội dung có screen inset"
      className="vp-keyboard vp-inputs-gap-6px vp-inputs-bg-secondary vp-inputs-pt-12px vp-inputs-pb-8px"
    >
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"].map(
        (key, index) =>
          key ? (
            <button
              data-slot="keyboard-key"
              key={key}
              type="button"
              disabled={disabled}
              aria-label={key === "delete" ? "Xóa số" : key}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => (key === "delete" ? onDel() : onPress(key))}
              data-key={key}
              className={`vp-keyboard-key vp-inputs-h-46px vp-inputs-rounded-8 vp-inputs-border-0 vp-inputs-p-0 vp-inputs-font-normal vp-inputs-text-foreground ${
                key === "delete"
                  ? "vp-inputs-bg-transparent"
                  : "vp-inputs-bg-background vp-inputs-shadow-sm"
              }`}
            >
              {key === "delete" ? (
                deleteIcon ?? (
                  <Delete
                    data-slot="keyboard-delete-icon"
                  />
                )
              ) : (
                <span
                  data-slot="keyboard-key-content"
                  className="vp-keyboard-key-content"
                >
                  <span
                    data-slot="keyboard-digit"
                    className="vp-keyboard-digit vp-inputs-text-22px vp-inputs-leading-24px vp-inputs-font-normal"
                  >
                    {key}
                  </span>
                  <span
                    data-slot="keyboard-letters"
                    aria-hidden="true"
                    className="vp-keyboard-letters vp-inputs-h-10px vp-inputs-text-8px vp-inputs-leading-10px vp-inputs-tracking-2px vp-inputs-text-foreground-secondary"
                  >
                    {letters[key] ?? ""}
                  </span>
                </span>
              )}
            </button>
          ) : (
            <span
              data-slot="keyboard-blank"
              key={`blank-${index}`}
              aria-hidden="true"
            />
          )
      )}
    </div>
  );
}

/** Compatibility export retains the canonical KeypadIOS implementation. */
export { KeypadIOS } from "../keypad-ios/keypad-ios";
