/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import { spacing } from "../../../../tokens/generated/tokens";
import "./button-group.css";
import { Button, type ButtonProps } from "../../base/button/button";
export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Preferred action direction; horizontal actions stack when labels do not fit. */
  layout?: "horizontal" | "vertical";
  /** Size passed to both Button children. */
  size?: ButtonProps["size"];
  /** Primary action content. */
  primaryLabel?: React.ReactNode;
  /** Optional secondary action content. */
  secondaryLabel?: React.ReactNode;
  /** Additional primary Button attributes and handlers. */
  primaryProps?: Omit<ButtonProps, "variant" | "size" | "children">;
  /** Additional secondary Button attributes and handlers. */
  secondaryProps?: Omit<ButtonProps, "variant" | "size" | "children">;
}
export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  function ButtonGroup(
    {
      layout = "horizontal",
      size,
      primaryLabel = "Label",
      secondaryLabel,
      primaryProps,
      secondaryProps,
      style,
      className,
      ...props
    },
    forwarded
  ) {
    const ref = React.useRef<HTMLDivElement>(null),
      [stacked, setStacked] = React.useState(false);
    React.useImperativeHandle(forwarded, () => ref.current!);
    React.useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      const measure = () => {
        const labels = [...el.querySelectorAll(".vsp-button-label")];
        const widths = labels.map((l) => {
          const b = l.parentElement!,
            cs = getComputedStyle(b);
          return (
            l.scrollWidth +
            parseFloat(cs.paddingLeft) +
            parseFloat(cs.paddingRight)
          );
        });
        const line = parseFloat(
          getComputedStyle(el).getPropertyValue(
            "--vp-type-title-m-line-height"
          )
        );
        const gap = spacing["space-action-gap"];
        const minHeight = line + gap * 2 + 1;
        setStacked(
          (widths.length > 1 &&
            Math.max(...widths) * 2 + gap > el.clientWidth) ||
            [...el.querySelectorAll("button")].some(
              (b) => b.offsetHeight > minHeight
            )
        );
      };
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      measure();
      return () => ro.disconnect();
    }, [primaryLabel, secondaryLabel, size]);
    const horizontal = layout === "horizontal" && !stacked;
    const primary = (
      <Button
        data-slot="button-group-primary"
        {...primaryProps}
        variant="primary"
        size={size ?? "48"}
        className={`vp-button-group-action ${primaryProps?.className ?? ""}`}
        style={primaryProps?.style}
      >
        {primaryLabel}
      </Button>
    );
    const secondary = secondaryLabel ? (
      <Button
        data-slot="button-group-secondary"
        {...secondaryProps}
        variant="secondary"
        size={size ?? "48"}
        className={`vp-button-group-action ${secondaryProps?.className ?? ""}`}
        style={secondaryProps?.style}
      >
        {secondaryLabel}
      </Button>
    ) : null;
    return (
      <div
        data-slot="button-group"
        {...props}
        ref={ref}
        className={`vp-button-group ${className ?? ""}`}
        data-layout={horizontal && secondary ? "horizontal" : "vertical"}
        style={style}
      >
        {horizontal ? (
          <>
            {secondary}
            {primary}
          </>
        ) : (
          <>
            {primary}
            {secondary}
          </>
        )}
      </div>
    );
  }
);

export interface WalletButtonGroupProps extends ButtonGroupProps {
  showSecondary?: boolean;
}

function walletActionProps(action: ButtonGroupProps['primaryProps']) {
  if (!action) return undefined;
  const { motion: _motion, intent, ...rest } = action;
  return { ...rest, intent: intent ?? undefined };
}

export const WalletButtonGroup = React.forwardRef<HTMLDivElement, WalletButtonGroupProps>(
  ({ showSecondary = true, secondaryLabel = 'Label', primaryProps, secondaryProps, ...props }, ref) =>
    <ButtonGroup {...props} ref={ref} secondaryLabel={showSecondary ? secondaryLabel : undefined}
      primaryProps={walletActionProps(primaryProps)} secondaryProps={walletActionProps(secondaryProps)} />
);
WalletButtonGroup.displayName = 'WalletButtonGroup';
