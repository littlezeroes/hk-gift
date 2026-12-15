'use client';

/** tooltip review implementation; contract: ./spec.json (ARCHITECTURE §4). */

import './tooltip.css';
import * as React from 'react';
import { useReadOnlyPreview } from "../../composite/preview-context/preview-context";
const PreviewOpen = React.createContext(false);
const PreviewAnchorName = React.createContext<string | null>(null);
const PreviewTrigger = React.createContext<React.RefObject<HTMLElement | null> | null>(null);
import { Tooltip as TooltipPrimitive } from 'radix-ui';

import { cn } from '@vsp/design-system/lib/utils';

function TooltipProvider({
  /** Sets the provider delay before opening. */
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />;
}

function Tooltip({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  const anchor = React.useRef<HTMLElement | null>(null);
  const name = '--tt' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <PreviewAnchorName.Provider value={name}>
    <PreviewTrigger.Provider value={anchor}>
      <PreviewOpen.Provider value={props.open ?? props.defaultOpen ?? false}>
        <TooltipPrimitive.Root data-slot="tooltip" {...props} />
      </PreviewOpen.Provider>
    </PreviewTrigger.Provider>
    </PreviewAnchorName.Provider>
  );
}

function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  const anchor = React.useContext(PreviewTrigger);
  const anchorName = React.useContext(PreviewAnchorName);
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      {...props}
      style={{ ...(props.style ?? {}), anchorName: anchorName ?? undefined } as React.CSSProperties}
      ref={(node) => {
        if (anchor) anchor.current = node;
      }}
    />
  );
}

function TooltipContent({
  className,
  /** Offsets content from its trigger. */
  sideOffset = 0,
  children,
  /** Selects the dark or light surface. */
  tone = 'dark',
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content> & { tone?: 'dark' | 'light' }) {
  const light = tone === 'light';
  const readOnly = useReadOnlyPreview();
  const previewOpen = React.useContext(PreviewOpen);
  const anchor = React.useContext(PreviewTrigger);
  const side = (props.side ?? 'top') as 'top' | 'bottom' | 'left' | 'right';
  const align = (props.align ?? 'center') as 'start' | 'center' | 'end';
  const box = React.useRef<HTMLDivElement>(null);
  const [position, setPosition] = React.useState<{ left: string | number; top: string | number }>({
    left: '',
    top: '',
  });
  const [useAnchor, setUseAnchor] = React.useState(true);
  const anchorName = React.useContext(PreviewAnchorName);
  React.useLayoutEffect(() => {
    const trigger = anchor?.current ?? box.current?.parentElement?.querySelector<HTMLElement>('[data-slot=tooltip-trigger]') ?? null;
    if (!readOnly || !trigger) return;
    const
      flow = (trigger.getRootNode() as ShadowRoot).querySelector?.<HTMLElement>('.flow-body');
    const computed = getComputedStyle(box.current ?? trigger);
    const dimension = (name: string) => parseFloat(computed.getPropertyValue(name));
    if (flow) {
      const a = trigger.getBoundingClientRect(),
        b = flow.getBoundingClientRect(),
        scale = b.width / flow.offsetWidth;
      const inset = dimension('--vp-tooltip-preview-inset');
      const right = dimension('--vp-tooltip-preview-right');
      const offset = dimension('--vp-tooltip-preview-offset');
      setPosition({
        left: Math.max(inset, Math.min(right, (a.left - b.left) / scale - offset)),
        top: (a.bottom - b.top) / scale + sideOffset,
      });
      return;
    }
    setUseAnchor(false);
  }, [readOnly, anchor, sideOffset, side, align]);
  if (readOnly && !previewOpen) return null;
  if (readOnly)
    return (
      <div
        ref={box}
        data-slot="tooltip-content"
        data-tone={tone}
        data-side={side}
        className={cn(
          'vp-tooltip-content',
          light
            ? 'vp-tooltip-light'
            : 'vp-tooltip-dark',
          className
        )}
        data-align={align}
        data-preview={useAnchor && anchorName ? 'anchor' : 'measured'}
        style={(useAnchor && anchorName
          ? { positionAnchor: anchorName }
          : position) as React.CSSProperties}
      >
        {children}
        {useAnchor && anchorName && (
          <span
            data-slot="tooltip-arrow"
            aria-hidden="true"
            className={cn('vp-tooltip-preview-arrow vp-tooltip-arrow', light ? 'vp-tooltip-light-arrow' : 'vp-tooltip-dark-arrow')}
          />
        )}
      </div>
    );
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          'vp-tooltip-content vp-tooltip-motion',
          light
            ? 'vp-tooltip-light'
            : 'vp-tooltip-dark',
          className
        )}
        data-tone={tone}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow
          data-slot="tooltip-arrow"
          className={cn(
            'vp-tooltip-arrow vp-tooltip-live-arrow',
            light
              ? 'vp-tooltip-light-arrow'
              : 'vp-tooltip-dark-arrow'
          )}
        />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
