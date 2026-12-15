/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "./card.css";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);
import { Text } from "../../base/text/text";
export interface CardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional card heading. */
  title?: string;
  /** Optional supporting copy. */
  description?: string;
  /** Optional heading action content. */
  action?: React.ReactNode;
  /** Optional full-bleed media content. */
  media?: React.ReactNode;
  /** Optional footer content. */
  footer?: React.ReactNode;
  /** Primary or secondary semantic surface. */
  tone?: "primary" | "secondary";
  /** Compact, regular or no content inset. */
  padding?: "md" | "lg" | "none";
  /** Compact balance summary used in the funding flow. */
  layout?: "default" | "funding";
  /** Join adjacent content, such as card artwork and a caption. */
  gap?: "default" | "none";
  /** Shows the semantic card border. */
  bordered?: boolean;
  /** Enables click, Enter and Space activation. */
  onPress?: () => void;
}

export function Card({
  title,
  description,
  action,
  media,
  footer,
  tone = "primary",
  padding = "md",
  layout = "default",
  gap = "default",
  bordered = false,
  onPress,
  children,
  className,
  style,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      role={onPress ? "button" : props.role}
      tabIndex={onPress ? 0 : props.tabIndex}
      onClick={onPress ?? props.onClick}
      onKeyDown={
        onPress
          ? (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onPress();
              }
            }
          : props.onKeyDown
      }
      data-slot="card"
      data-tone={tone}
      data-padding={padding}
      data-layout={layout === "funding" ? layout : undefined}
      data-gap={gap === "none" ? gap : undefined}
      data-bordered={bordered || undefined}
      style={style}
      className={cn("vsp-card vp-surface-card", className)}
    >
      {media && (
        <div
          data-slot="card-media"
          className="vp-surface-card-media"
        >
          {media}
        </div>
      )}
      {(title || description || action) && (
        <CardHeader>
          {title && <CardTitle data-slot="card-title">{title}</CardTitle>}
          {description && (
            <CardDescription data-slot="card-description">
              {description}
            </CardDescription>
          )}
          {action && <CardAction data-slot="card-action">{action}</CardAction>}
        </CardHeader>
      )}
      {children}
      {footer && <CardFooter data-slot="card-footer">{footer}</CardFooter>}
    </div>
  );
}
export function CardHeader({
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      data-slot="card-header"
      style={style}
    />
  );
}
export function CardTitle({
  color: _color,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <Text {...props} as="div" variant="titleS" data-slot="card-title" />;
}
export function CardDescription({
  color: _color,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Text
      {...props}
      as="div"
      variant="bodyS"
      color="foregroundSecondary"
      data-slot="card-description"
    />
  );
}
export function CardAction(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} data-slot="card-action" />;
}
export function CardContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div {...props} data-slot="card-content" />;
}
export function CardFooter({
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      data-slot="card-footer"
      style={style}
    />
  );
}

/** Sectioned cards place their insets on the header, content and footer separately. */
function sectionedSlot(slot: string) {
  return function SectionedCardSlot({ className, ...props }: React.ComponentProps<"div">) {
    return <div data-slot={slot} data-card-part={slot} className={className} {...props} />;
  };
}

export const SectionedCard = sectionedSlot("card");
export const SectionedCardHeader = sectionedSlot("card-header");
export const SectionedCardTitle = sectionedSlot("card-title");
export const SectionedCardDescription = sectionedSlot("card-description");
export const SectionedCardAction = sectionedSlot("card-action");
export const SectionedCardContent = sectionedSlot("card-content");
export const SectionedCardFooter = sectionedSlot("card-footer");

export interface WalletActionCardProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  layout?: "notice" | "featured" | "compact" | "summary" | "carousel";
  leading?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export function WalletActionCard({ layout = "notice", leading, title, description, action, children, ...props }: WalletActionCardProps) {
  return <button {...props} data-slot="card-wallet-action" data-layout={layout}>
    {leading && <div data-slot="card-wallet-leading">{leading}</div>}
    {(title || description) && <div data-slot="card-wallet-copy">
      {title && <p data-slot="card-wallet-title">{title}</p>}
      {description && <p data-slot="card-wallet-description">{description}</p>}
    </div>}
    {action}
    {children}
  </button>;
}
