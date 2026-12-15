/* Web implementation; see spec.json. ARCHITECTURE §4. */

"use client";

import type { ReactNode } from "react";
import "./keypad-ios.css";
import { Delete } from "../../base/icon/icon";
import { TextButton } from "../../base/text-button/text-button";
import { HomeIndicatorBar } from "../screen/home-indicator-bar";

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

export interface KeypadIOSProps {
  /** Receives the digit selected on the keypad. */
  onPress: (digit: string) => void;
  /** Deletes the preceding digit. */
  onDel: () => void;

  /** Optional replacement for the delete glyph. */
  deleteIcon?: ReactNode;
}

export function KeypadIOS(props: KeypadIOSProps) {
  return <KeypadRows {...props} />;
}

/** Digit-only form keypad with the Done toolbar used by Driver Care. */
export function FormNumberPad({ onPress, onDone, doneLabel }: Pick<KeypadIOSProps, "onPress"> & {
  onDone: () => void;
  doneLabel: string;
}) {
  return <div data-slot="keypad-ios-form">
    <div data-slot="keypad-ios-toolbar">
      <TextButton size="20" variant="secondary" textRole="title" onClick={onDone}>{doneLabel}</TextButton>
    </div>
    <KeypadRows onPress={onPress} />
    <div data-slot="keypad-ios-home" aria-hidden="true"><HomeIndicatorBar /></div>
  </div>;
}

function KeypadRows({ onPress, onDel, deleteIcon }: Pick<KeypadIOSProps, "onPress"> &
  Partial<Pick<KeypadIOSProps, "onDel" | "deleteIcon">>) {
  const form = onDel === undefined;
  return (
    <div
      data-slot="keypad-ios"
      data-form={form || undefined}
      data-align-exempt="Bàn phím hệ thống iOS tràn chiều ngang màn hình; không thuộc cột nội dung của màn hình"
      className="vp-keypad-ios"
    >
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", form ? "" : "delete"].map(
        (key, index) =>
          key ? (
            <button
              data-slot="keypad-ios-key"
              data-delete={key === "delete" || undefined}
              key={key}
              type="button"
              aria-label={key === "delete" ? "Xóa số" : key}
              onMouseDown={form ? undefined : (event) => event.preventDefault()}
              onClick={() => (key === "delete" ? onDel?.() : onPress(key))}
              className="vp-keypad-ios-key"
            >
              {key === "delete" ? (
                deleteIcon ?? (
                  <Delete
                    data-slot="keypad-ios-delete-glyph"
                  />
                )
              ) : (
                <span
                  data-slot="keypad-ios-key-content"
                  className="vp-keypad-ios-key-content"
                >
                  <span
                    data-slot="keypad-ios-digit"
                    className="vp-keypad-ios-digit"
                  >
                    {key}
                  </span>
                  {!form && <span
                    data-slot="keypad-ios-letters"
                    aria-hidden="true"
                    className="vp-keypad-ios-letters"
                  >
                    {letters[key] ?? ""}
                  </span>}
                </span>
              )}
            </button>
          ) : (
            <span
              data-slot="keypad-ios-spacer"
              key={`blank-${index}`}
              aria-hidden="true"
            />
          )
      )}
    </div>
  );
}
