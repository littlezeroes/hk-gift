"use client";

import { forwardRef, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { useLiquidGlass } from './liquid-glass';
import styles from './glass-bar.module.css';

export type GlassBarItem = { value: string; label: string; icon: ReactNode; activeIcon: ReactNode; accessibilityLabel?: string; controls?: string };
export type GlassBarProps = Omit<HTMLAttributes<HTMLElement>, 'onChange'> & {
  items: GlassBarItem[];
  value: string;
  onChange?: (value: string) => void;
  mainItem?: { icon: ReactNode; accessibilityLabel: string; onPress?: () => void; background?: ReactNode; style?: CSSProperties };
  reserveActionSpace?: boolean;
  /** auto: fake indicator only in a preview iframe; real phones use safe-area-inset-bottom. */
  homeIndicator?: boolean | 'auto';
  floating?: boolean;
};

/** React DOM adapter of organisms/GlassBar: the same 64 / 6 / 52 / 28 / 22 geometry. */
export const GlassBar = forwardRef<HTMLElement, GlassBarProps>(function GlassBar({ items, value, onChange, mainItem, reserveActionSpace = !!mainItem, homeIndicator = true, floating = true, className = '', ...rest }, ref) {
  /* Liquid glass: khúc xạ ở dải mép + viền sáng (liquid-glass.tsx); ngoài Chromium dùng nền mờ đục. */
  const tabsRef = useRef<HTMLDivElement>(null);
  const glass = useLiquidGlass(tabsRef);
  const index = items.findIndex(item => item.value === value);
  return <footer {...rest} ref={ref} data-vsp-glass-bar className={`${styles.root} ${floating ? styles.floating : ''} ${className}`}>
    <svg width="0" height="0" aria-hidden="true" focusable="false" className={styles.defs}><defs>{glass.filter}</defs></svg>
    <div className={styles.menu}>
      <div ref={tabsRef} role="tablist" aria-label="Điều hướng chính" className={styles.tabs} data-liquid-glass={glass.active ? 'refraction' : 'fallback'} style={{ '--glass-lens': `url(#${glass.id})`, '--glass-count': items.length, '--glass-index': Math.max(0, index) } as CSSProperties}>
        {index >= 0 && <span aria-hidden="true" className={styles.thumb} />}
        {items.map((item, i) => <button type="button" role="tab" key={item.value} aria-label={item.accessibilityLabel ?? item.label} aria-selected={item.value === value} aria-controls={item.controls} tabIndex={i === (index < 0 ? 0 : index) ? 0 : -1} className={styles.item} onClick={() => onChange?.(item.value)} onKeyDown={event => {
          let target: number;
          if (event.key === 'ArrowRight') target = (i + 1) % items.length;
          else if (event.key === 'ArrowLeft') target = (i + items.length - 1) % items.length;
          else if (event.key === 'Home') target = 0;
          else if (event.key === 'End') target = items.length - 1;
          else return;
          event.preventDefault();
          const next = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role=tab]')[target];
          next?.focus();
          onChange?.(items[target].value);
        }}><span aria-hidden="true" className={styles.icon}>{item.value === value ? item.activeIcon : item.icon}</span><span className={styles.label}>{item.label}</span></button>)}
      </div>
      {(mainItem || reserveActionSpace) && <div className={styles.actionSlot}>{mainItem && <button type="button" className={styles.action} data-vsp-main-action style={mainItem.style} aria-label={mainItem.accessibilityLabel} onClick={mainItem.onPress}>{mainItem.background&&<span className={styles.actionBackground} aria-hidden="true">{mainItem.background}</span>}<span className={styles.actionIcon} aria-hidden="true">{mainItem.icon}</span></button>}</div>}
    </div>
    <div aria-hidden="true" className={`${styles.home} ${homeIndicator === 'auto' ? styles.autoHome : ''} ${homeIndicator === false ? styles.safeArea : ''}`}><span /></div>
  </footer>;
});
