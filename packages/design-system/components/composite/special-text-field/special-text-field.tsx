/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";
import * as React from "react";
import "./special-text-field.css";

function Text({
  variant = "bodyM",
  color = "foregroundPrimary",
  as: Tag = "span",
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  /** Typography variant for this internal text slot. */
  variant?: string;
  /** Foreground role for this internal text slot. */
  color?: string;
  /** Native text element for the slot. */
  as?: "span" | "p";
}) {
  return <Tag data-variant={variant} data-color={color} {...props} />;
}
export interface SpecialTextFieldProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "onChange" | "defaultValue" | "prefix"
  > {
  /** Selects the direct amount input or the original formatted field. */
  variant?: "field" | "amount";
  /** Currency suffix for the amount variant. */
  currencySymbol?: string;
  /** Accessible label for the numeric input. */
  label?: string;
  /** Supporting copy below the formatted amount. */
  helpText?: string;
  /** Marks invalid content and optionally replaces supporting copy. */
  error?: string | boolean;
  /** Formats digits as currency, phone or card number. */
  format?: "currency" | "phone" | "card";
  /** Optional text before the formatted value. */
  prefix?: string;
  /** Controlled digit value. */
  value?: string;
  /** Initial digits for uncontrolled usage. */
  defaultValue?: string;
  /** Receives only unformatted digits. */
  onChange?: (value: string) => void;
  /** Compatibility classes on the field root. */
  wrapperClassName?: string;
  /** Shows the focused appearance in previews. */
  forceFocus?: boolean;
}
const digits = (s: string) => s.replace(/\D/g, "");
export function formatSpecialValue(
  /** Formats digits as currency, phone or card number. */
  format: "currency" | "phone" | "card",
  raw: string
) {
  const d = digits(raw);
  return format === "currency"
    ? d.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".")
    : format === "phone"
    ? [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean).join(" ")
    : (d.slice(0, 16).match(/.{1,4}/g) || []).join(" ");
}

const FormattedField = React.forwardRef<
  HTMLInputElement,
  SpecialTextFieldProps
>(function SpecialTextField(
  {
    label = "Số tiền",
    helpText,
    error,
    format = "currency",
    prefix,
    value,
    defaultValue = "",
    onChange,
    wrapperClassName = "",
    className = "",
    forceFocus = false,
    disabled,
    onFocus,
    onBlur,
    style,
    ...props
  },
  ref
) {
  const [inner, setInner] = React.useState(digits(defaultValue)),
    [focus, setFocus] = React.useState(false),
    [fit, setFit] = React.useState(1),
    row = React.useRef<HTMLDivElement>(null),
    id = React.useId(),
    raw = value ?? inner,
    display = formatSpecialValue(format, raw),
    focused = (focus || forceFocus) && !disabled,
    help = typeof error === "string" ? error : helpText;
  React.useLayoutEffect(() => {
    const node = row.current;
    if (!node) return;
    const measure = () => {
      if (!display) {
        setFit(1);
        return;
      }
      const cs = getComputedStyle(node),
        canvas = document.createElement("canvas"),
        ctx = canvas.getContext("2d");
      if (!ctx) return;
      const size = parseFloat(
          cs.getPropertyValue("--vp-type-inputnative-heading-xl-size")
        ),
        family = cs.getPropertyValue("--vp-type-inputnative-heading-xl-family"),
        weight = cs.getPropertyValue("--vp-type-inputnative-heading-xl-weight");
      ctx.font = `${weight} ${size}px ${family}`;
      const natural = ctx.measureText(display).width;
      setFit(
        Math.min(
          1,
          Math.max(
            0.1,
            (node.clientWidth -
              (format === "currency"
                ? parseFloat(cs.getPropertyValue("--vp-size-icon-lg"))
                : 0) -
              parseFloat(cs.getPropertyValue("--vp-space-stack-md"))) /
              Math.max(1, natural)
          )
        )
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    let active = true;
    document.fonts.ready.then(() => {
      if (active) measure();
    });
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [display, format]);
  const caret = (typing: boolean) => (
    <span
      data-slot="special-text-field-caret"
      className="vp-special-caret"
      data-typing={typing || undefined}
      data-special-caret
      aria-hidden="true"
    />
  );
  return (
    <div
      data-slot="special-text-field"
      className={"vsp-special-field " + wrapperClassName}
      data-focused={focused || undefined}
      data-empty={!display || undefined}
      data-invalid={!!error || undefined}
      data-disabled={disabled || undefined}
    >
      <div
        data-slot="special-text-field-row"
        ref={row}
        className="vsp-special-field-row"
      >
        {prefix && (
          <Text
            data-slot="special-text-field-prefix"
            color="foregroundSecondary"
          >
            {prefix}
          </Text>
        )}
        {display ? (
          <>
            <Text
              data-slot="special-text-field-value"
              aria-hidden="true"
              variant="headingXl"
              style={{ "--vp-x-special-text-field-fit": fit } as React.CSSProperties}
            >
              {display}
            </Text>
            {focused && (
              <span
                data-slot="special-text-field-typing-caret"
              >
                {caret(true)}
              </span>
            )}
            {format === "currency" && (
              <Text
                data-slot="special-text-field-currency"
                aria-hidden="true"
                variant="titleL"
              >
                đ
              </Text>
            )}
          </>
        ) : (
          <>
            {focused && (
              <span
                data-slot="special-text-field-empty-caret"
              >
                {caret(false)}
              </span>
            )}
            <span
              data-slot="special-text-field-placeholder"
              aria-hidden="true"
            >
              <Text
                data-slot="special-text-field-placeholder-value"
                variant="headingXl"
                color="foregroundTertiary"
              >
                0
              </Text>
              {format === "currency" && (
                <Text
                  data-slot="special-text-field-placeholder-currency"
                  variant="titleM"
                >
                  đ
                </Text>
              )}
            </span>
            {format === "currency" && !focused && (
              <span
                data-slot="special-text-field-currency-spacer"
                aria-hidden="true"
              />
            )}
          </>
        )}
        <input
          data-slot="special-text-field-input"
          {...props}
          ref={ref}
          className={"vsp-special-field-input " + className}
          style={style}
          type="text"
          inputMode="numeric"
          autoComplete={props.autoComplete ?? "off"}
          disabled={disabled}
          value={display}
          placeholder="0"
          aria-label={props["aria-label"] ?? label}
          aria-invalid={!!error || undefined}
          aria-describedby={help ? id : props["aria-describedby"]}
          onFocus={(e) => {
            setFocus(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocus(false);
            onBlur?.(e);
          }}
          onChange={(e) => {
            let d = digits(e.currentTarget.value).slice(
              0,
              format === "phone" ? 10 : format === "card" ? 16 : 15
            );
            if (format === "currency") d = d.replace(/^0+/, "");
            if (value === undefined) setInner(d);
            onChange?.(d);
          }}
        />
      </div>
      <div
        data-slot="special-text-field-help-container"
      >
        {help && (
          <Text
            data-slot="special-text-field-help"
            id={id}
            as="p"
            role={error ? "alert" : undefined}
            variant="bodyXs"
            color={error ? "foregroundDanger" : "foregroundSecondary"}
          >
            {help}
          </Text>
        )}
      </div>
    </div>
  );
});

const AmountField = React.forwardRef<HTMLInputElement, SpecialTextFieldProps>(
  function AmountField({ label: _label, helpText, error, currencySymbol = "đ", prefix: _prefix,
    value, onChange, disabled, className = "", wrapperClassName = "", variant: _variant,
    format: _format, forceFocus: _forceFocus, ...props }, ref) {
    const displayValue = value ? digits(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "";
    return (
      <div data-slot="special-text-field-amount-root" className={`vsp-special-amount ${wrapperClassName}`}>
        <label data-slot="special-text-field-amount-label">
          <span data-slot="special-text-field-amount-measure">
            <span data-slot="special-text-field-amount-sizer" aria-hidden="true" className={className}>{displayValue || "0"}</span>
            <input data-slot="special-text-field-amount-input" ref={ref} disabled={disabled}
              inputMode="numeric" value={displayValue}
              onChange={(event) => onChange?.(digits(event.target.value))}
              placeholder="0" className={className} {...props} />
          </span>
          <span data-slot="special-text-field-amount-currency" data-filled={!!displayValue || undefined}>{currencySymbol}</span>
        </label>
        {(helpText || error) && <p data-slot="special-text-field-amount-help" data-error={!!error || undefined}>{typeof error === "string" ? error : helpText}</p>}
      </div>
    );
  }
);

export const SpecialTextField = React.forwardRef<HTMLInputElement, SpecialTextFieldProps>(
  function SpecialTextField({ variant = "field", currencySymbol, ...props }, ref) {
    return variant === "amount"
      ? <AmountField {...props} currencySymbol={currencySymbol} ref={ref} />
      : <FormattedField {...props} ref={ref} />;
  }
);
