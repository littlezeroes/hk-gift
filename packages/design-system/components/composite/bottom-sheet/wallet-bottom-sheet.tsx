/* In-tree wallet presentation. Product sheets can be embedded inside a phone frame. */
"use client";
import { useReadOnlyPreview } from "../preview-context/preview-context";
import "./bottom-sheet.css";

import * as React from "react";
import { motion } from "../../../../tokens/generated/motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

export interface WalletBottomSheetProps {
  open?: boolean;
  onClose?: () => void;
  children?: React.ReactNode;
  className?: string;

  inline?: boolean;

  showHomeIndicator?: boolean;

  height?: "hug" | "max";

  slotLayout?: "vertical" | "horizontal";

  title?: React.ReactNode;

  onBack?: () => void;

  closeIcon?: "chevron" | "x";

  headerRight?: React.ReactNode;
}

export function WalletBottomSheet({
  open,
  onClose,
  children,
  className,
  height = "hug",
  slotLayout = "vertical",
  title,
  onBack,
  closeIcon = "chevron",
  headerRight,
  inline = false,
  showHomeIndicator = true,
}: WalletBottomSheetProps) {
  const readOnly = useReadOnlyPreview();
  React.useEffect(() => {
    if (inline || readOnly || document.documentElement.hasAttribute("data-flow-preview")) return;
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, inline, readOnly]);

  // Vuốt xuống để đóng (kéo từ header/grabber, hoặc từ nội dung khi đã cuộn lên đầu)
  const panel = React.useRef<HTMLDivElement>(null);
  const drag = React.useRef<{ y0: number; dy: number; on: boolean } | null>(
    null
  );
  const onTouchStart = (e: React.TouchEvent) => {
    const scroller = (e.target as HTMLElement).closest("[data-sheet-scroll]");
    if (scroller && scroller.scrollTop > 0) return;
    drag.current = { y0: e.touches[0].clientY, dy: 0, on: false };
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const d = drag.current,
      el = panel.current;
    if (!d || !el) return;
    d.dy = Math.max(0, e.touches[0].clientY - d.y0);
    if (d.dy > 6) d.on = true;
    if (d.on) {
      el.style.transition = "none";
      el.style.transform = `translateY(${d.dy}px)`;
    }
  };
  const onTouchEnd = () => {
    const d = drag.current,
      el = panel.current;
    drag.current = null;
    if (!d?.on || !el) return;
    const close = d.dy > Math.min(140, el.offsetHeight * 0.25);
    el.style.transition =
      "transform var(--vp-motion-surface-sheet-snap-duration) var(--vp-motion-surface-sheet-snap-easing)";
    el.style.transform = close ? "translateY(100%)" : "";
    window.setTimeout(() => {
      el.style.transition = "";
      el.style.transform = "";
      if (close) onClose?.();
    }, parseFloat(motion["motion-surface-sheet-dismiss-delay"]));
  };

  const home = <div data-slot="bottom-sheet-wallet-home" data-sheet-home aria-hidden="true"><div data-slot="bottom-sheet-wallet-home-bar" /></div>;
  if (inline) return (
    <div data-slot="bottom-sheet-wallet-panel" data-inline className={className}>
      <div data-slot="bottom-sheet-wallet-inline-content" data-direction={slotLayout}>{children}</div>
      {showHomeIndicator && home}
    </div>
  );
  if (!open) return null;
  return (
    <div data-slot="bottom-sheet-wallet-overlay" onClick={onClose}>
      <div data-slot="bottom-sheet-wallet-panel" ref={panel} onTouchStart={onTouchStart} onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd} onTouchCancel={onTouchEnd} role="dialog" aria-modal="true"
        aria-label={typeof title === "string" && title ? title : undefined} data-height={height}
        className={className}
        onClick={event => event.stopPropagation()}>
        {title !== undefined ? (
          <div data-slot="bottom-sheet-wallet-header">
            <div data-slot="bottom-sheet-wallet-header-row">
              {onBack && <button data-slot="bottom-sheet-wallet-back" type="button" onClick={onBack} aria-label={closeIcon === "x" ? "Đóng" : "Back"}>
                <HugeiconsIcon icon={closeIcon === "x" ? Cancel01Icon : ArrowLeft01Icon} size="var(--vp-size-icon-lg)" strokeWidth={1.5} />
              </button>}
              {title ? <h2 data-slot="bottom-sheet-wallet-heading">{title}</h2> : null}
              {headerRight && <div data-slot="bottom-sheet-wallet-trailing">{headerRight}</div>}
            </div>
          </div>
        ) : <div data-slot="bottom-sheet-grabber"><div data-slot="bottom-sheet-handle" /></div>}
        <div data-slot="bottom-sheet-wallet-content" data-sheet-scroll data-direction={slotLayout}>{children}</div>
        {home}
      </div>
    </div>
  );
}
