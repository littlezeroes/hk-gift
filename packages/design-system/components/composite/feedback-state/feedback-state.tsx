/* Web implementation; see spec.json. ARCHITECTURE §4. */
import { VisualArtwork, type VisualKey } from "../visual-artwork/visual-artwork";
import "./feedback-state.css";
import { size as surfaceSizes } from "../../../../tokens/generated/size";
const dimensions = surfaceSizes["vp-light"];
import {
  Children,
  isValidElement,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Button, type ButtonProps } from "../../base/button/button";
import { Text } from "../../base/text/text";
import { TextButton } from "../../base/text-button/text-button";
import {
  EmptyVisual,
  EMPTY_VISUAL_SIZE,
  EMPTY_VISUAL_KINDS,
  type EmptyVisualKind,
} from "../empty-visual/empty-visual";

// Legacy callers wrap EmptyVisual or StateArt inside the icon/visual slot.
// Resolve its semantic kind before sizing the slot, so the parent cannot shrink it.
function nestedEmptyKind(node: ReactNode): EmptyVisualKind | undefined {
  let found: EmptyVisualKind | undefined;
  Children.forEach(node, (child) => {
    if (
      found ||
      !isValidElement<{
        kind?: string;
        emptyKind?: string;
        src?: string;
        fallback?: string;
        children?: ReactNode;
      }>(child)
    )
      return;
    const src = child.props.src ?? child.props.fallback ?? "";
    const imageKind = src.includes("/empty/")
      ? src
          .split("/")
          .pop()
          ?.replace(/\.webp(?:\?.*)?$/, "")
      : src.includes("bell-reminder-crystal")
      ? "notifications-empty"
      : src.includes("history-crystal")
      ? "history-empty"
      : undefined;
    const kind =
      child.props.emptyKind ??
      (child.type === EmptyVisual ? child.props.kind : undefined) ??
      imageKind;
    if (kind && EMPTY_VISUAL_KINDS.includes(kind as EmptyVisualKind))
      found = kind as EmptyVisualKind;
    else if (child.props.children)
      found = nestedEmptyKind(child.props.children);
  });
  return found;
}
export interface FeedbackStateProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional icon content used when no illustration or semantic empty visual is selected. */
  icon?: ReactNode;
  /** Optional custom visual content; nested semantic empty artwork is detected. */
  visual?: ReactNode;
  /** Approved task-specific illustration key. */
  illustration?: VisualKey;
  /** Semantic empty artwork kind. */
  emptyKind?: EmptyVisualKind;
  /** Compatibility override for artwork dimensions. */
  visualSize?: number;
  /** Feedback heading. */
  title: string;
  /** Optional explanatory copy. */
  description?: string;
  /** Label for the optional action. */
  actionLabel?: string;
  /** Additional attributes and handlers for the action component. */
  actionProps?: Omit<ButtonProps, "children" | "variant" | "size">;
  /** Called when the action is activated. */
  onAction?: () => void;
  /** Block or screen presentation. */
  size?: "block" | "screen";
  /** Button hierarchy for button actions. */
  actionHierarchy?: "primary" | "secondary";
  /** Renders a button or a text action. */
  actionVariant?: "button" | "text";
}
export function FeedbackState({
  icon,
  visual,
  illustration,
  emptyKind,
  /** Compatibility override for artwork dimensions. */
  visualSize: requestedVisualSize,
  title,
  description,
  actionLabel,
  actionProps,
  onAction,
  size = "block",
  actionHierarchy = "primary",
  actionVariant = "button",
  style,
  ...props
}: FeedbackStateProps) {
  const screen = size === "screen",
    semanticEmpty = emptyKind ?? nestedEmptyKind(visual ?? icon),
    visualSize = semanticEmpty
      ? requestedVisualSize ??
        (screen
          ? dimensions["size-surface-feedback-illustration"]
          : EMPTY_VISUAL_SIZE)
      : requestedVisualSize ??
        (illustration || screen
          ? dimensions["size-surface-feedback-illustration"]
          : dimensions["size-surface-feedback-icon"]);
  const visualKind =
    visualSize === dimensions["size-surface-feedback-icon"] ? "icon" :
    visualSize === dimensions["size-surface-feedback-illustration"] ? "illustration" :
    visualSize === EMPTY_VISUAL_SIZE ? "empty" : "custom";
  return (
    <div
      data-slot="feedback-state"
      data-size={size}
      style={style}
      {...props}
    >
      <div
        data-slot="feedback-state-content"
      >
        <div
          data-slot="feedback-state-visual"
          data-visual-kind={visualKind}
          data-visual-size={visualSize}
        >
          {illustration ? (
            <VisualArtwork
              data-slot="feedback-state-illustration"
              asset={illustration}
              size={visualSize}
            />
          ) : semanticEmpty ? (
            <EmptyVisual
              data-slot="feedback-state-empty-visual"
              kind={semanticEmpty}
              size={visualSize}
            />
          ) : (
            visual ?? icon
          )}
        </div>
        <div
          data-slot="feedback-state-text"
        >
          <Text
            data-slot="feedback-state-title"
            as="h3"
            variant={screen ? "titleL" : "titleMSubtle"}
          >
            {title}
          </Text>
          {description && (
            <Text
              data-slot="feedback-state-description"
              as="p"
              variant={screen ? "bodyM" : "bodyS"}
              color="foregroundSecondary"
            >
              {description}
            </Text>
          )}
          {actionLabel && actionVariant === "text" && (
            <div
              data-slot="feedback-state-text-action"
              data-empty-text-action
            >
              <TextButton
                data-slot="feedback-state-action-label"
                label={actionLabel}
                size={20}
                variant="secondary"
                onClick={onAction}
                {...actionProps}
              />
            </div>
          )}
        </div>
      </div>
      {actionLabel && actionVariant === "button" && (
        <Button
          data-slot="feedback-state-action"
          variant={actionHierarchy}
          size="48"
          onClick={onAction}
          {...actionProps}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export type EmptyStateProps = Omit<
  FeedbackStateProps,
  "icon" | "visual" | "size"
> & { emptyKind: EmptyVisualKind };
export function EmptyState({
  visualSize = EMPTY_VISUAL_SIZE,
  ...props
}: EmptyStateProps) {
  return (
    <FeedbackState
      data-slot="feedback-state"
      {...props}
      data-empty-state={props.emptyKind}
      size="block"
      visualSize={visualSize}
    />
  );
}


/** Wallet feedback selects its artwork from an asset URL, React icon or an empty-state kind. */
export interface WalletFeedbackStateProps extends Omit<FeedbackStateProps, "size" | "visual" | "illustration"> {
  imageSrc?: string;
  variant?: "default" | "status";
}

export function WalletFeedbackState({
  imageSrc, icon, variant = "default", className, ...props
}: WalletFeedbackStateProps) {
  const screen = variant === "status";
  if (props.emptyKind && !screen) {
    return <EmptyState {...props} emptyKind={props.emptyKind}
      data-slot="feedback-state-wallet-empty" className={className} />;
  }

  const imageSize = dimensions[screen ? "size-surface-feedback-illustration" : "size-surface-feedback-icon"];
  const visual = imageSrc
    ? <img data-slot="feedback-state" data-wallet-image src={imageSrc} alt="" width={imageSize} height={imageSize} />
    : icon && <span data-slot="feedback-state-wallet-icon" data-screen={screen || undefined}>{icon}</span>;

  return <FeedbackState data-slot="feedback-state-wallet" {...props} className={className}
    size={screen ? "screen" : "block"} visual={visual} />;
}

export type WalletEmptyStateProps = Omit<WalletFeedbackStateProps, "variant" | "icon">;

export function WalletEmptyState(props: WalletEmptyStateProps) {
  return <WalletFeedbackState data-slot="feedback-state-wallet-empty" {...props} />;
}
