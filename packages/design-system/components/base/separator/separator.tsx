'use client';

/** separator review implementation; contract: ./spec.json (ARCHITECTURE §4). */

import '../../ui/separator.css';
import * as React from 'react';
import { Separator as SeparatorPrimitive } from 'radix-ui';

import { cn } from '@vsp/design-system/lib/utils';

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'shrink-0 vp-separator-bg-border vp-separator-data-orientation-horizontal-h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full vp-separator-data-orientation-vertical-w-px',
        className
      )}
      {...props}
    />
  );
}

export { Separator };
