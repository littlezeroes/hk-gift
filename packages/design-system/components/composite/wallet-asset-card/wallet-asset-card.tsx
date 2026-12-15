"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import {
  createElement,
  forwardRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import "../../ui/products.css";
export type WalletAssetCardProps = Omit<
  HTMLAttributes<HTMLElement>,
  "onClick"
> & {
  as?: "div" | "button";
  label?: ReactNode;
  value?: ReactNode;
  note?: ReactNode;
  adornment?: ReactNode;
  onPress?: (event: MouseEvent<HTMLElement>) => void;
};
export const WalletAssetCard = forwardRef<HTMLElement, WalletAssetCardProps>(
  function WalletAssetCard(
    { as = "div", label, value, note, adornment, children, onPress, ...rest },
    ref
  ) {
    return createElement(
      as,
      {
        ...rest,
        "data-slot": "wallet-asset-card",
        ref,
        onClick: onPress,
        ...(as === "button" ? { type: "button" } : {}),
      },
      children ?? (
        <>
          <span data-slot="wallet-asset-card-span">{label}</span>
          {value}
          {note && <small data-slot="wallet-asset-card-small">{note}</small>}
          {adornment}
        </>
      )
    );
  }
);
