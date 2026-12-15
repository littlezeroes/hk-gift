"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { Button, type ButtonProps } from "@vsp-dls/payment-button";
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section";

/** Shared template actions compose the canonical VSP component. */
export const TemplateButton = forwardRef<HTMLButtonElement, ButtonProps>(function TemplateButton(
  {variant="primary",size="48",intent="default",...props}, ref,
) {
  return <Button {...props} ref={ref} variant={variant} size={size} intent={intent}
    data-ui-component="button" data-ui-variant={variant} data-ui-size={size} data-ui-intent={intent}/>;
});

/** The existing VSP grouped surface, without adding a new layout wrapper. */
export function TemplateCard({pad=false,className="",children,...props}:HTMLAttributes<HTMLDivElement>&{pad?:boolean}) {
  return <Section {...props} variant="card" className={`uit-card ${className}`}
    data-ui-component="card" data-ui-padding={pad?"default":"composition"}>{children}</Section>;
}
