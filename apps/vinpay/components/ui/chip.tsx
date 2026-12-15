"use client";

import { forwardRef } from "react";
import { X } from "lucide-react";
import { Chip as DlsChip, type ChipProps } from "@vsp/design-system/components/base/chip/chip";

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(props, ref) {
  return <DlsChip ref={ref} presentation="surface" closeIcon={<X strokeWidth={2.5} />} {...props} />;
});

export { chipVariants, type ChipProps } from "@vsp/design-system/components/base/chip/chip";
