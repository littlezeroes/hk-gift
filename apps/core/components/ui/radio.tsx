"use client";

import * as React from "react";
import { Radio as DlsRadio, type RadioProps } from "@vsp/design-system/components/base/radio/radio";

/** Original controlled callers also receive onChange(false) when they press the checked option. */
const Radio = React.forwardRef<HTMLButtonElement, RadioProps>(({ checked, onChange, onPress, ...props }, ref) => (
  <DlsRadio ref={ref} {...props} checked={checked} onChange={checked === undefined ? onChange : undefined}
    onPress={next => {
      if (checked !== undefined) onChange?.(next);
      onPress?.(next);
    }} />
));
Radio.displayName = "VSP_Radio";

export { Radio, type RadioProps };
