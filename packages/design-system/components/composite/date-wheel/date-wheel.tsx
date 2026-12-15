/* Web implementation; see spec.json. Figma "_Use system" 5153:31812 (hour/day/month/year). */
"use client";
import * as React from "react";
import "./date-wheel.css";

type Col = "day" | "month" | "year" | "weekday" | "hour" | "minute";
const WEEKDAYS = ["chủ nhật", "thứ hai", "thứ ba", "thứ tư", "thứ năm", "thứ sáu", "thứ bảy"];

export interface DateWheelProps {
  /** Selected date and time used to position each column. */
  value: Date;
  /** Receives a new date after a wheel selection. */
  onChange?: (value: Date) => void;
  /** Shows the day-of-month column. */
  day?: boolean;
  /** Shows the month column. */
  month?: boolean;
  /** Shows the year column. */
  year?: boolean;
  /** Shows hour and minute columns. */
  hour?: boolean;
  /** Figma day-only variant lists weekdays. */
  /** Replaces date columns with the weekday column. */
  weekday?: boolean;
  /** Inclusive first and last year for the year column. */
  yearRange?: [number, number];
  /** Compatibility classes on the wheel root. */
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

function Column({ items, index, onPick, label, loop }: { items: string[]; index: number; onPick: (i: number) => void; label: string; loop?: boolean }) {
  const n = items.length;
  const shown = loop ? [...items, ...items, ...items] : items;
  const at = loop ? index + n : index;
  const last = React.useRef(0);
  const step = (d: number) => { const i = loop ? (index + d + n) % n : Math.max(0, Math.min(n - 1, index + d)); if (i !== index) onPick(i); };
  return (
    <div className="vp-wheel-col" role="listbox" aria-label={label} tabIndex={0} data-slot="date-wheel-column"
      onWheel={(e) => { const now = Date.now(); if (now - last.current < 60) return; last.current = now; step(e.deltaY > 0 ? 1 : -1); }}
      onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); step(1); } if (e.key === "ArrowUp") { e.preventDefault(); step(-1); } }}>
      <div className="vp-wheel-track" data-slot="date-wheel-track"
        style={{ "--vp-x-date-wheel-track-position": 2 - at } as React.CSSProperties}>
        {shown.map((t, i) => (
          <button key={i} type="button" role="option" aria-selected={i === at} tabIndex={-1} className="vp-wheel-item" data-slot="date-wheel-item" onClick={() => onPick(i % n)}>{t}</button>
        ))}
      </div>
    </div>
  );
}

export function DateWheel({ value, onChange, day = true, month = true, year = true, hour = false, weekday = false, yearRange = [1950, 2100], className }: DateWheelProps) {
  const set = (fn: (d: Date) => void) => { const d = new Date(value); fn(d); onChange?.(d); };
  const cols: Col[] = weekday ? ["weekday"] : [...(day ? ["day"] : []), ...(month ? ["month"] : []), ...(year ? ["year"] : []), ...(hour ? ["hour", "minute"] : [])] as Col[];
  const short = cols.length >= 5;
  const dim = new Date(value.getFullYear(), value.getMonth() + 1, 0).getDate();
  const years = Array.from({ length: yearRange[1] - yearRange[0] + 1 }, (_, i) => yearRange[0] + i);
  const spec: Record<Col, [string[], number, (i: number) => void, string]> = {
    day: [Array.from({ length: dim }, (_, i) => pad(i + 1)), value.getDate() - 1, (i) => set((d) => d.setDate(i + 1)), "Ngày"],
    month: [Array.from({ length: 12 }, (_, i) => `${short ? "thg" : "tháng"} ${i + 1}`), value.getMonth(), (i) => set((d) => { const dd = Math.min(d.getDate(), new Date(d.getFullYear(), i + 1, 0).getDate()); d.setDate(1); d.setMonth(i); d.setDate(dd); }), "Tháng"],
    year: [years.map(String), value.getFullYear() - yearRange[0], (i) => set((d) => d.setFullYear(years[i])), "Năm"],
    weekday: [WEEKDAYS, value.getDay(), (i) => set((d) => d.setDate(d.getDate() + i - d.getDay())), "Thứ"],
    hour: [Array.from({ length: 24 }, (_, i) => pad(i)), value.getHours(), (i) => set((d) => d.setHours(i)), "Giờ"],
    minute: [Array.from({ length: 60 }, (_, i) => pad(i)), value.getMinutes(), (i) => set((d) => d.setMinutes(i)), "Phút"],
  };
  return (
    <div data-slot="date-wheel" className={["vp-wheel", className].filter(Boolean).join(" ")}>
      {cols.map((c) => { const [items, idx, pick, label] = spec[c]; return <Column key={c} items={items} index={idx} onPick={pick} label={label} loop={c !== "year"} />; })}
    </div>
  );
}
