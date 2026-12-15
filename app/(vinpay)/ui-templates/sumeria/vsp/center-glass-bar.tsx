"use client";

/* user 2026-11-25 "glassbar đúng source, chỉ khác là glassbar có center QR".
   DS-LOCK: GlassBar gốc (DLS glass-bar) chỉ đọc và chỉ có nút chính ở ô riêng bên phải. Component này ghép lại từ chính
   CSS module + glass lens của GlassBar gốc (cùng khung kính, bóng, thumb, nhãn, home indicator); khác duy nhất: nút chính nằm
   giữa dãy tab, chiếm một ô (tính vào --glass-count để thumb vẫn đúng ô của tab đang chọn). */
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useLiquidGlass } from "@vsp/design-system/react-dom/liquid-glass";
import styles from "@vsp/design-system/react-dom/glass-bar.module.css";

export type CenterGlassBarItem = { value: string; label: string; icon: ReactNode; activeIcon: ReactNode };

export function CenterGlassBar({ items, value, onChange, center, className = "" }: {
  items: CenterGlassBarItem[];
  value: string;
  onChange?: (value: string) => void;
  /** Nút chính giữa (QR). Bỏ trống = chỉ các tab (thanh island của Bảo hiểm, user 30/11 "đồng bộ bottom bar với home"). */
  center?: { icon: ReactNode; accessibilityLabel: string; onPress?: () => void; background?: ReactNode };
  className?: string;
}) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const glass = useLiquidGlass(tabsRef);
  const half = Math.ceil(items.length / 2);
  const slots: ({ kind: "item"; item: CenterGlassBarItem } | { kind: "center" })[] = [
    ...items.slice(0, half).map(item => ({ kind: "item" as const, item })),
    ...(center ? [{ kind: "center" as const }] : []),
    ...items.slice(half).map(item => ({ kind: "item" as const, item })),
  ];
  const index = slots.findIndex(slot => slot.kind === "item" && slot.item.value === value);
  return <footer data-vsp-glass-bar data-center-glass-bar className={`${styles.root} ${styles.floating} ${className}`}>
    <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.defs}><defs>{glass.filter}</defs></svg>
    <div className={styles.menu}>
      <div ref={tabsRef} role="tablist" aria-label="Điều hướng chính" className={styles.tabs} data-liquid-glass={glass.active ? "refraction" : "fallback"} style={{ "--glass-lens": `url(#${glass.id})`, "--glass-count": slots.length, "--glass-index": Math.max(0, index) } as CSSProperties}>
        {index >= 0 && <span aria-hidden="true" className={styles.thumb} />}
        {slots.map(slot => slot.kind === "center"
          ? <span key="center" className="cgb-center">{center && <button type="button" className="cgb-main" aria-label={center.accessibilityLabel} onClick={center.onPress}>{center.background && <span className="cgb-main-bg" aria-hidden="true">{center.background}</span>}<span className="cgb-main-icon" aria-hidden="true">{center.icon}</span></button>}</span>
          : <button type="button" role="tab" key={slot.item.value} aria-label={slot.item.label} aria-selected={slot.item.value === value} className={styles.item} onClick={() => onChange?.(slot.item.value)}><span aria-hidden="true" className={styles.icon}>{slot.item.value === value ? slot.item.activeIcon : slot.item.icon}</span><span className={styles.label}>{slot.item.label}</span></button>)}
      </div>
    </div>
    <div aria-hidden="true" className={`${styles.home} ${styles.autoHome}`}><span /></div>
  </footer>;
}
