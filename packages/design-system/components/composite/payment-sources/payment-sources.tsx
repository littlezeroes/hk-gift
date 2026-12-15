"use client";
import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Alert02SolidIcon } from "../../ui/icons-solid";
import { BankLogo } from "../bank-logo/bank-logo";
import { TextButton } from "../../base/text-button/text-button";
import "./payment-sources.css";

export interface SourceOption {
  id: string;
  name: string;
  /** Dòng mô tả dưới tên — ví VinPay là số dư, nguồn liên kết là mô tả */
  desc?: string;
  /** Chưa liên kết → hàng hành động thêm liên kết */
  action?: boolean;
  /** Không đủ số dư → mờ đi, kèm nút nạp thêm (flow VietQR Pay) */
  disabled?: boolean;
  insufficient?: boolean;
  icon?: React.ReactNode;
  bank?: boolean;
}

export function MethodCards({
  label = "Nguồn thanh toán",
  options,
  selectedId,
  onSelect,
  onSeeAll,
  onAddLink,
  /** "all" bày hết nguồn (cuộn ngang) · "single" chỉ thẻ đang chọn */
  mode = "all",
  invalid = false,
}: {
  label?: string;
  options: SourceOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  onSeeAll?: () => void;
  onAddLink?: () => void;
  mode?: "all" | "single";
  /** Selected source cannot cover the payment (Figma 23148): red border + warning badge. */
  invalid?: boolean;
}) {
  const slot = React.useRef<HTMLDivElement>(null);
  const [showOther, setShowOther] = React.useState(true);
  const constrained = !!onSeeAll;
  const optionsKey = options
    .map((option) =>
      [
        option.id,
        option.name,
        option.desc,
        option.disabled,
        option.action,
      ].join(":")
    )
    .join("|");
  React.useLayoutEffect(() => {
    const node = slot.current;
    if (!node || !constrained) {
      setShowOther(true);
      return;
    }
    const measure = () => {
      if (document.documentElement.hasAttribute("data-flow-preview")) {
        const root = node.getRootNode(),
          cell =
            root instanceof ShadowRoot
              ? root.host.closest("[data-flow-cell]")
              : null;
        if (cell) {
          const box = cell.getBoundingClientRect();
          if (
            box.right < 0 ||
            box.bottom < 0 ||
            box.left > innerWidth ||
            box.top > innerHeight
          )
            return;
        }
      }
      const style = getComputedStyle(node);
      const children = [...node.children] as HTMLElement[];
      const available =
        node.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      const needed =
        children.reduce((sum, child) => sum + child.offsetWidth, 0) +
        Math.max(0, children.length - 1) * (parseFloat(style.columnGap) || 0);
      setShowOther(needed <= available + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    for (const child of node.children) observer.observe(child);
    return () => observer.disconnect();
  }, [selectedId, optionsKey, constrained]);
  /* user 2026-11-19 "bug bị cắt": hàng nguồn chỉ bày số thẻ vừa trục 22px (thẻ đang chọn + 1 nguồn khác + ô Thêm liên kết 52px),
     không thẻ nào bị mép màn cắt chữ; nguồn còn lại nằm trong "Xem tất cả". Không có "Xem tất cả" thì giữ cả hàng cuộn. */
  const fit = (() => {
    if (!onSeeAll) return options;
    const sel = options.find((o) => o.id === selectedId && !o.action);
    const other = options.find(
      (o) => o.id !== selectedId && !o.action && !o.disabled
    );
    const add = options.find((o) => o.action);
    const keep = new Set([sel, other, add].filter(Boolean));
    return options.filter((o) => keep.has(o));
  })();
  const shown =
    mode === "single"
      ? options.filter((option) => option.id === selectedId)
      : fit;
  return (
    <div data-slot="payment-sources">
      <div data-slot="payment-sources-header">
        <p data-slot="payment-sources-title">{label}</p>
        {onSeeAll && <TextButton size={20} textRole="title" label="Xem tất cả" onClick={onSeeAll} />}
      </div>
      <div data-slot="payment-sources-track" ref={slot}>
        {shown.map(option => {
          if (option.action) return (
            <button key={option.id} type="button" data-slot="payment-sources-add" data-add-account
              aria-label={option.name} onClick={onAddLink}>
              <HugeiconsIcon icon={Add01Icon} size="var(--vp-size-product-bank-icon)" />
            </button>
          );
          const selected = option.id === selectedId;
          const hidden = constrained && !showOther && !selected;
          return (
            <button key={option.id} type="button" data-slot="payment-sources-card"
              aria-pressed={selected} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined}
              disabled={option.disabled} data-bank-source={option.bank ? option.id : undefined}
              data-method-secondary={!selected || undefined} data-invalid={selected && invalid || undefined}
              aria-label={option.bank ? `${option.name} ${option.desc ?? ""}` : undefined}
              onClick={() => onSelect(option.id)}>
              {selected && <span data-slot="payment-sources-outline" data-smooth-inherit="true" aria-hidden="true" />}
              {selected && !invalid && <span data-slot="payment-sources-corner" data-smooth-inherit="true" aria-hidden="true">
                <HugeiconsIcon icon={Tick02Icon} size="var(--vp-size-product-badge-icon)" strokeWidth={3} />
              </span>}
              <span data-slot="payment-sources-logo">{option.icon ?? <BankLogo name="vinpay" size={22.4} />}</span>
              <span data-slot="payment-sources-copy">
                {(!option.bank || selected) && <span data-slot="payment-sources-name">{option.name}</span>}
                <span data-slot="payment-sources-detail">{option.desc}</span>
              </span>
              {selected && invalid && <HugeiconsIcon data-slot="payment-sources-alert" icon={Alert02SolidIcon}
                size="var(--vp-size-product-icon)" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
