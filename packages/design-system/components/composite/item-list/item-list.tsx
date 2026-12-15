/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "./item-list.css";
import { ChevronRight } from "../../base/icon/icon";

export interface ItemListItemProps {
  /** Primary row label. */
  label: string;
  /** Secondary label beneath the primary label. */
  sublabel?: string;
  /** Optional additional descriptive line. */
  subtitle?: string;
  /** Default or warning presentation for the subtitle. */
  subtitleTone?: "default" | "warning";
  /** Prevents row activation when disabled. */
  disabled?: boolean;

  /** Primary trailing metadata. */
  metadata?: string;

  /** Secondary trailing metadata. */
  subMetadata?: string;

  /** Content displayed in the leading avatar-sized frame. */
  prefix?: React.ReactNode;
  /** Use an unframed leading icon or keep the circular recipient artwork container. */
  prefixType?: "avatar" | "icon";

  /** Shows a chevron when no suffix is supplied. */
  showChevron?: boolean;

  /** Custom trailing content in place of the chevron. */
  suffix?: React.ReactNode;

  /** Shows the existing bottom divider. */
  divider?: boolean;

  /** Makes the row an interactive button and handles activation. */
  onPress?: () => void;
  /** Compatibility classes for the item or list root. */
  className?: string;
}

function ItemListItem({
  label,
  sublabel,
  subtitle,
  subtitleTone = "default",
  disabled = false,
  metadata,
  subMetadata,
  prefix,
  prefixType,
  showChevron = false,
  suffix,
  divider = false,
  onPress,
  className,
}: ItemListItemProps) {
  const Tag = onPress ? "button" : "div";

  return (
    <Tag
      data-slot="item-list-item"
      data-prefix-type={prefix ? prefixType : undefined}
      data-interactive={!!onPress || undefined}
      data-divider={divider || undefined}
      type={onPress ? "button" : undefined}
      onClick={disabled ? undefined : onPress}
      aria-disabled={disabled || undefined}
      disabled={onPress ? disabled : undefined}
      className={className}
    >
      {prefix && (
        <div
          data-slot="item-list-prefix"
        >
          {prefix}
        </div>
      )}
      <div
        data-slot="item-list-label-group"
      >
        <p
          data-slot="item-list-label"
        >
          {label}
        </p>
        {(sublabel || subtitle) && (
          <p
            data-slot="item-list-sublabel"
          >
            {subtitle ? (
              <>
                {sublabel && (
                  <span
                    data-slot="item-list-subtitle-label"
                  >
                    {sublabel}
                  </span>
                )}
                <span
                  data-slot="item-list-subtitle"
                  data-tone={subtitleTone}
                  data-has-sublabel={!!sublabel || undefined}
                >
                  {subtitle}
                </span>
              </>
            ) : (
              sublabel
            )}
          </p>
        )}
      </div>
      {(metadata || subMetadata) && (
        <div
          data-slot="item-list-metadata-group"
        >
          {metadata && (
            <span
              data-slot="item-list-metadata"
            >
              {metadata}
            </span>
          )}
          {subMetadata && (
            <span
              data-slot="item-list-sub-metadata"
            >
              {subMetadata}
            </span>
          )}
        </div>
      )}
      {suffix ? (
        <span data-slot="item-list-suffix">
          {suffix}
        </span>
      ) : showChevron ? (
        <ChevronRight
          data-slot="item-list-chevron"
        />
      ) : null}
    </Tag>
  );
}

export interface ItemListProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rows rendered by the list container. */
  children: React.ReactNode;
}

function ItemList({ className, children, ...props }: ItemListProps) {
  return (
    <div
      data-slot="item-list"
      className={className}
      {...props}
    >
      {children}
    </div>
  );
}

ItemList.displayName = "VSP_itemList";

export { ItemList, ItemListItem };

/** A destination or contact in the native transfer search and bank picker. */
export function TransferRecipientRow({ leading, label, detail, trailing, inset = "none", density = "compact",
  truncateLabel = false, truncateDetail = false, onClick
}: {
  leading: React.ReactNode;
  label: React.ReactNode;
  detail: React.ReactNode;
  trailing?: React.ReactNode;
  inset?: "none" | "screen";
  density?: "compact" | "regular";
  truncateLabel?: boolean;
  truncateDetail?: boolean;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return <button type="button" data-slot="item-list-recipient" data-inset={inset} data-density={density} onClick={onClick}>
    {leading}
    <div data-slot="item-list-recipient-copy">
      <p data-slot="item-list-recipient-label" data-truncate={truncateLabel || undefined}>{label}</p>
      <p data-slot="item-list-recipient-detail" data-truncate={truncateDetail || undefined}>{detail}</p>
    </div>
    {trailing}
  </button>;
}

/** Recipient identity control embedded in a payment header. */
export function PaymentHeaderRecipient({ leading, label, account, contact, accessibleLabel, onClick }: {
  leading: React.ReactNode;
  label: string;
  account: string;
  contact?: string;
  accessibleLabel: string;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return <button type="button" data-slot="item-list-payment-recipient" data-transfer-recipient
    onClick={onClick} aria-label={accessibleLabel} className="transfer-recipient-pill">
    <span data-slot="item-list-payment-recipient-inner" className="transfer-recipient-inner">
      <span className="shrink-0">{leading}</span>
      <span className="min-w-0 flex flex-col text-left">
        <span data-slot="item-list-payment-recipient-name" className="truncate font-semibold text-foreground">{label}</span>
        {contact && <span className="truncate typo-body-xs text-foreground-secondary">{contact}</span>}
        <span data-slot="item-list-payment-recipient-account" className="truncate text-foreground-secondary">{account}</span>
      </span>
    </span>
  </button>;
}
