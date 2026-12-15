"use client";

/* A simulated iOS keyboard for the desktop phone frame (real phones show the native one).
   iPhone geometry: 336pt tall with the predictive bar, 42pt keys, 6pt gaps, emoji/dictation strip and home indicator.
   Keys never take focus, so the search field keeps the caret; the physical keyboard keeps working too. */

import { useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { ArrowBigUp, Delete, Mic, Smile } from "../../components/base/icon/icon";

import {v15Runtime} from "./runtime";
export const SIM_KEYBOARD_HEIGHT:number = v15Runtime.searchUI.keyboardHeight;

const ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

type Props = {
  shown: boolean;
  suggestions: string[];
  canReturn: boolean;
  /** shift starts on when the field is empty, like iOS auto-capitalisation */
  autoShift: boolean;
  onChar: (c: string) => void;
  onBackspace: () => void;
  onReturn: () => void;
  onSuggestion: (s: string) => void;
};

const keep = (e: RPointerEvent) => e.preventDefault(); // don't steal focus from the field

function Key({ children, className = "", label, onPress }: { children: ReactNode; className?: string; label?: string; onPress: () => void }) {
  return (
    <button type="button" tabIndex={-1} aria-label={label} className={`sk-key ${className}`} onPointerDown={keep} onClick={onPress}>
      {children}
    </button>
  );
}

export function SimKeyboard({ shown, suggestions, canReturn, autoShift, onChar, onBackspace, onReturn, onSuggestion }: Props) {
  const [shift, setShift] = useState<boolean | null>(null); // null = follow autoShift
  const upper = shift ?? autoShift;
  const type = (c: string) => {
    onChar(upper ? c.toUpperCase() : c);
    setShift(null);
  };
  return (
    <div className="sk" data-shown={shown || undefined} aria-hidden>
      <div className="sk-predict">
        {suggestions.slice(0, 3).map((s, i) => (
          <button key={`${s}-${i}`} type="button" tabIndex={-1} onPointerDown={keep} onClick={() => onSuggestion(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="sk-rows">
        <div className="sk-row">
          {[...ROWS[0]].map((c) => (
            <Key key={c} onPress={() => type(c)}>{upper ? c.toUpperCase() : c}</Key>
          ))}
        </div>
        <div className="sk-row sk-row--inset">
          {[...ROWS[1]].map((c) => (
            <Key key={c} onPress={() => type(c)}>{upper ? c.toUpperCase() : c}</Key>
          ))}
        </div>
        <div className="sk-row">
          <Key className="sk-fn sk-shift" label="Shift" onPress={() => setShift(!upper)}>
            <ArrowBigUp size={v15Runtime.icon.lg} strokeWidth={1.8} fill={upper ? "currentColor" : "none"} />
          </Key>
          <span className="sk-gap" />
          {[...ROWS[2]].map((c) => (
            <Key key={c} onPress={() => type(c)}>{upper ? c.toUpperCase() : c}</Key>
          ))}
          <span className="sk-gap" />
          <Key className="sk-fn sk-shift" label="Xoá" onPress={onBackspace}>
            <Delete size={v15Runtime.icon.lg} strokeWidth={1.8} />
          </Key>
        </div>
        <div className="sk-row">
          <Key className="sk-fn sk-123" onPress={() => {}}>123</Key>
          <Key className="sk-space" onPress={() => onChar(" ")}>dấu cách</Key>
          <Key className={`sk-fn sk-return${canReturn ? " sk-return--on" : ""}`} onPress={() => canReturn && onReturn()}>
            Tìm
          </Key>
        </div>
      </div>
      <div className="sk-bottom">
        <Smile size={v15Runtime.icon.navigation} strokeWidth={1.6} />
        <Mic size={v15Runtime.icon.navigation} strokeWidth={1.6} />
      </div>
      <i className="sk-home" />
    </div>
  );
}
