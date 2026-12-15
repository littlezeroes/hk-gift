"use client";
/* Shipped payment amount renderer; contract: spec.json. Controller owns amount validation. */
import * as React from "react";
import "./payment-amount.css";

function AmountDigits({ value }: { value: string }) {
  const total = value.replace(/\D/g, "").length;
  let digits = 0;
  return <>{value.split("").map(char => {
    const isDigit = /\d/.test(char);
    if (isDigit) digits++;
    const key = isDigit ? `d${digits}-${char}` : `s${total - digits}`;
    return <span key={key} data-k={key} data-slot={isDigit ? "payment-amount-digit" : "payment-amount-separator"}
      className={isDigit ? "amount-digit" : "amount-separator"} aria-hidden="true">{char}</span>;
  })}<span data-slot="payment-amount-spoken-value">{value}</span></>;
}

function useAmountMotion(ref: React.RefObject<HTMLSpanElement | null>, value: string, invalid: boolean) {
  const previous = React.useRef(new Set<string>());
  React.useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-k]")];
    root.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && previous.current.size) {
      const cs = getComputedStyle(root);
      items.forEach(element => {
        if (!previous.current.has(element.dataset.k!) && element.classList.contains("amount-digit"))
          element.animate([
            { transform: "translateY(60%)", opacity: 0, filter: `blur(${cs.getPropertyValue("--payment-amount-motion-distance").trim()})` },
            { transform: "translateY(0)", opacity: 1, filter: "blur(0)" },
          ], { duration: parseFloat(cs.getPropertyValue("--payment-amount-digit-duration")), easing: cs.getPropertyValue("--payment-amount-digit-easing").trim() });
      });
    }
    previous.current = new Set(items.map(element => element.dataset.k!));
  }, [ref, value]);
  const wasInvalid = React.useRef(invalid);
  React.useEffect(() => {
    const root = ref.current;
    if (root && invalid && !wasInvalid.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const cs = getComputedStyle(root), distance = cs.getPropertyValue("--payment-amount-motion-distance").trim();
      root.animate([{ transform: "translateX(0)" }, { transform: `translateX(calc(-1 * ${distance}))` },
        { transform: `translateX(${distance})` }, { transform: "translateX(0)" }],
        { duration: parseFloat(cs.getPropertyValue("--payment-amount-error-duration")), easing: cs.getPropertyValue("--payment-amount-error-easing").trim() });
    }
    wasInvalid.current = invalid;
  }, [ref, invalid]);
}

export interface AmountHeroProps {
  /** Formatted digits from the transaction controller. */
  value: string;
  /** Currency suffix from the transaction. */
  unit: string;
  /** Fixed amounts hide the editable caret. */
  readOnly?: boolean;
  /** Triggers the shipped invalid-amount feedback. */
  invalid?: boolean;
  /** Standalone hero or inline trailing amount alignment. */
  align?: "start" | "end";
  /** Shipped transfer scale or funding/total scale. */
  amountSize?: "default" | "total";
}

export function AmountHero({ value, unit, readOnly, invalid = false, align = "start", amountSize = "default" }: AmountHeroProps) {
  const empty = value === "", valueRef = React.useRef<HTMLSpanElement>(null), rootRef = React.useRef<HTMLDivElement>(null);
  useAmountMotion(valueRef, value, invalid);
  React.useLayoutEffect(() => {
    const root = rootRef.current, span = valueRef.current;
    if (!root || !span) return;
    const measure = () => {
      span.style.fontSize = "";
      span.style.lineHeight = "";
      const cs = getComputedStyle(root), base = parseFloat(getComputedStyle(span).fontSize), gap = parseFloat(cs.columnGap || cs.gap) || 0;
      const others = [...root.children].filter(child => child !== span).reduce((sum, child) => sum + (child as HTMLElement).offsetWidth + gap, 0);
      const available = root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - others;
      const natural = span.scrollWidth;
      const next = Math.max(parseFloat(cs.getPropertyValue("--payment-amount-fit-min")), Math.min(base, natural > available ? base * available / natural : base));
      // Runtime geometry preserves the shipped fitting ratio, not an authored design size.
      span.style.fontSize = `${next}px`;
      span.style.lineHeight = `${Math.round(next * 1.2)}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    let active = true;
    document.fonts.ready.then(() => { if (active) measure(); });
    return () => { active = false; observer.disconnect(); };
  }, [value, align, amountSize]);
  const caret = <span data-slot="payment-amount-caret" aria-hidden="true" />;
  return <div ref={rootRef} data-slot="payment-amount-hero" data-amount-size={amountSize}
    data-align={align} data-empty={empty || undefined} data-read-only={readOnly || undefined} className="vp-payment-amount-hero">
    {empty && !readOnly && caret}
    <span ref={valueRef} data-slot="payment-amount-value" className="amount-motion">{empty ? "0" : <AmountDigits value={value} />}</span>
    {!empty && !readOnly && caret}
    <span data-slot="payment-amount-unit" data-foreign={unit !== "đ" || undefined}>{unit}</span>
  </div>;
}

export interface AmountInputProps extends Omit<AmountHeroProps, "align"> {
  /** Visible label in inline mode; accessible name in both modes. */
  label: string;
  /** Reports native input text without changing domain filtering rules. */
  onChange: (raw: string) => void;
  /** Connects screen-owned validation copy to the input. */
  describedBy?: string;
  /** Uses the shipped label-left, amount-right payment row. */
  inlineLabel?: boolean;
}
export function AmountInput({ value, unit, label, invalid = false, readOnly, onChange, describedBy, inlineLabel = false, amountSize = "default" }: AmountInputProps) {
  const hero = <AmountHero value={value} unit={unit} readOnly={readOnly} invalid={invalid} align={inlineLabel ? "end" : "start"} amountSize={amountSize} />;
  return <div data-slot="payment-amount" className="vp-payment-amount" data-inline={inlineLabel || undefined}>
    {inlineLabel ? <><span data-slot="payment-amount-label">{label}</span><div data-slot="payment-amount-field">{hero}</div></> : hero}
    <input data-slot="payment-amount-input" aria-label={label} aria-invalid={invalid} aria-describedby={describedBy}
      inputMode="numeric" value={value} onChange={event => onChange(event.target.value)} readOnly={readOnly} />
  </div>;
}
