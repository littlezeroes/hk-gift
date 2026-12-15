/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./search-bar.css";
import { Search } from "../../base/icon/icon";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { glassMaterial } from "../glass-bar/glass-bar";
import { WalletIconButton as IconButton } from "../../base/icon-button/wallet-icon-button";
import { ClearIcon } from "../../base/clear-icon/clear-icon";
import { InputCaret } from "../../base/input-caret/input-caret";
import { useReadOnlyPreview } from "../preview-context/preview-context";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  /** Transfer sheet search preserves the compact and recipient treatments. */
  appearance?: "default" | "transfer-compact" | "transfer-recipient";
  /** Controlled search query. */
  value?: string;

  /** Receives the updated search query. */
  onChange?: (value: string) => void;

  /** Prompt shown when the query is empty. */
  placeholder?: string;

  /** Called when the clear action is pressed. */
  onClear?: () => void;

  /** Compatibility classes on the search container. */
  className?: string;
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      value,
      appearance = "default",
      onChange,
      placeholder = "Search",
      onClear,
      className,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const preview = useReadOnlyPreview();
    const [focused, setFocused] = React.useState(false);
    const showFocus =
      !props.disabled &&
      !props.readOnly &&
      (focused || (preview && !!props.autoFocus));
    const hasValue = value !== undefined && value !== "";

    const handleClear = () => {
      onChange?.("");
      onClear?.();
    };

    if (appearance !== "default") {
      return (
        <div data-slot="search-bar" data-appearance={appearance} className={mergeClasses("vp-transfer-search", className)}>
          <Search className="vp-transfer-search-icon" aria-hidden="true" />
          <input {...props} ref={ref} type={props.type ?? "text"} value={value}
            onChange={event => onChange?.(event.target.value)} onFocus={onFocus} onBlur={onBlur}
            placeholder={placeholder} data-slot="search-bar-input" className="vp-transfer-search-input" />
          {hasValue && <button type="button" data-slot="search-bar-clear" aria-label="Xóa tìm kiếm" onClick={handleClear} className="vp-transfer-search-clear">
            <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" />
          </button>}
        </div>
      );
    }

    return (
      <div
        data-slot="search-bar"
        data-focused={showFocus || undefined}
        className={cn("vp-search-bar", className)}
      >
        <span
          data-slot="search-bar-leading"
          className="vp-search-bar-leading"
        >
          <Search
            data-slot="search-bar-search-glyph"
            
          />
        </span>

        <div
          data-slot="search-bar-value"
          className="vp-search-bar-value"
        >
          <input
            data-slot="search-bar-input"
            ref={ref}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            placeholder={placeholder}
            
            className="vp-search-bar-input"
            {...props}
          />
          {preview && showFocus && (
            <InputCaret data-slot="search-bar-preview-caret" value={value} />
          )}
        </div>

        {hasValue && (
          <button
            data-slot="search-bar-clear"
            type="button"
            onClick={handleClear}
            className="vp-search-bar-clear"
            aria-label="Clear search"
          >
            <ClearIcon data-slot="search-bar-clear-glyph" />
          </button>
        )}
      </div>
    );
  }
);

SearchBar.displayName = "VSP_SearchBar";

export { SearchBar };

export interface CoreSearchBarProps extends SearchBarProps {
  trailing?: React.ReactNode;

  action?: React.ReactNode;

  glass?: boolean;
}

const CoreSearchBar = React.forwardRef<HTMLInputElement, CoreSearchBarProps>(
  (
    {
      trailing,
      action,
      glass = false,
      className,
      onFocus,
      onBlur,
      onFocusCapture,
      onBlurCapture,
      ...props
    },
    ref
  ) => {
    const hasValue = props.value !== undefined && props.value !== "";
    const showAction = !!action && !hasValue;
    const actionRef = React.useRef<HTMLSpanElement>(null);
    const [actionWidth, setActionWidth] = React.useState(0);

    React.useLayoutEffect(() => {
      const el = actionRef.current;
      if (!showAction || !el) return setActionWidth(0);
      const measure = () => setActionWidth(el.getBoundingClientRect().width);
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      return () => observer.disconnect();
    }, [showAction]);

    let bar: React.ReactNode = (
      <SearchBar
        data-slot="search-bar"
        ref={ref}
        {...props}
        onFocusCapture={(e) => {
          onFocusCapture?.(e);
          onFocus?.(e);
        }}
        onBlurCapture={(e) => {
          onBlurCapture?.(e);
          onBlur?.(e);
        }}
        className={cn(glass && glassMaterial, className)}
      />
    );

    if (showAction) {
      bar = (
        <div
          data-slot="search-bar-div-2"
          className="vp-search-action-wrap"
          style={{ ["--sb-action-w" as string]: `${actionWidth}px` }}
        >
          <div
            data-slot="search-bar-div-3"
            className="vp-search-action-field"
          >
            {bar}
          </div>
          <span
            data-slot="search-bar-span-4"
            ref={actionRef}
            className="vp-search-action"
          >
            {action}
          </span>
        </div>
      );
    }

    return (
      <>
        {trailing ? (
          <div
            data-slot="search-bar-div-5"
            className="vp-search-trailing-row"
          >
            <div
              data-slot="search-bar-div-6"
              className="vp-search-flex"
            >
              {bar}
            </div>
            <span data-slot="search-bar-span-7" className="vp-search-trailing">
              {trailing}
            </span>
          </div>
        ) : (
          bar
        )}
      </>
    );
  }
);

CoreSearchBar.displayName = "VSP_SearchBar";

export interface GlassSearchBarProps
  extends Omit<CoreSearchBarProps, "glass" | "trailing"> {
  onClose: () => void;
  closeLabel?: string;

  rowClassName?: string;

  rowProps?: React.HTMLAttributes<HTMLDivElement> &
    Record<`data-${string}`, string | boolean | undefined>;
}

const GlassSearchBar = React.forwardRef<HTMLInputElement, GlassSearchBarProps>(
  (
    { onClose, closeLabel = "Đóng tìm kiếm", rowClassName, rowProps, ...props },
    ref
  ) => (
    <div
      {...rowProps}
      className={cn(
        "vp-glass-search-row",
        rowClassName
      )}
      data-slot="glass-search"
    >
      <div data-slot="search-bar-div-8" className="vp-search-flex">
        <CoreSearchBar
          data-slot="search-bar-searchbar-9"
          ref={ref}
          glass
          {...props}
        />
      </div>
      <IconButton
        data-slot="search-bar-iconbutton-10"
        icon="close"
        label={closeLabel}
        tone="default"
        onClick={onClose}
        className={cn(glassMaterial, "vp-glass-search-close")}
      />
    </div>
  )
);

GlassSearchBar.displayName = "VSP_GlassSearchBar";

export { CoreSearchBar, GlassSearchBar };
