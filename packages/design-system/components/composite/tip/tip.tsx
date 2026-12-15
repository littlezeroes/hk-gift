"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "../../ui/products.css";

export function Tip({
  children,
  text,
}: {
  children: React.ReactNode;
  text: string;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    if (!open) return;
    function close(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [open]);

  return (
    <span data-slot="tip" ref={ref} className="relative inline">
      <button
        data-slot="tip-button"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="underline decoration-dotted vp-product-decoration-foreground-secondary-40 vp-product-underline-offset-3px cursor-help"
      >
        {children}
      </button>
      {open && (
        <span
          data-slot="tip-span-2"
          className="absolute vp-product-bottom-full vp-product-left-1-2 -translate-x-1/2 vp-product-mb-6px vp-product-w-var-component-tip-w-200 vp-product-bg-foreground vp-product-text-background vp-product-rounded-10 vp-product-px-var-component-tip-px-10 vp-product-py-var-component-tip-py-8 z-50 vp-product-shadow-lg vp-product-text-length-var-component-tip-text-11 vp-product-leading-snug vp-product-font-normal text-center pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {text}
          <span
            data-slot="tip-span-3"
            className="absolute vp-product-top-full vp-product-left-1-2 -translate-x-1/2 vp-product--mt-1px vp-product-w-var-component-tip-w-8 vp-product-h-var-component-tip-h-8 vp-product-bg-foreground rotate-45"
          />
        </span>
      )}
    </span>
  );
}
