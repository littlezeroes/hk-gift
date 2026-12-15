"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "./qr-graphic.css";
import QRCode from "qrcode";
import { color } from "../../../../tokens/generated/color";
import { size } from "../../../../tokens/generated/size";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createRestClassNames } from "../../ui/rest-classes";

const sizes = size["vp-light"];
const cn = createRestClassNames(mergeClasses);

/** Canonical SVG QR renderer. Caller owns its dimensions; no Wallet screen imports. */
export interface QRGraphicProps {
  payload: string;
  label: string;
  className?: string;
}

export function QRGraphic({ payload, label, className }: QRGraphicProps) {
  const [svg, setSvg] = React.useState("");
  React.useEffect(() => {
    let alive = true;
    const generate = async () => {
      const style = getComputedStyle(document.documentElement);
      const rendered = await QRCode.toString(payload, {
        type: "svg",
        width: sizes["size-rest-qr-export"],
        margin: 2,
        color: {
          dark:
            style.getPropertyValue("--vp-color-foreground-black").trim() ||
            color["vp-light"]["color-foreground-primary"],
          light:
            style.getPropertyValue("--vp-color-foreground-white").trim() ||
            color["vp-light"]["color-foreground-white"],
        },
      });
      if (alive) setSvg(rendered);
    };
    void generate();
    const observer = new MutationObserver(() => {
      void generate();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-brand", "data-theme"],
    });
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [payload]);
  return (
    <div
      data-slot="qr-graphic"
      className={cn("vp-rest--svg-block vp-rest--svg-size-full", className)}
      role="img"
      aria-label={label}
      data-qr-image
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
