/* Web implementation; see spec.json. ARCHITECTURE §4. */
import type { HTMLAttributes, ReactNode } from "react";
import "./section.css";
import { Text } from "../../base/text/text";
import { PaymentTextButton, TextButton } from "../../base/text-button/text-button";
export interface SectionProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional section heading. */
  title?: string;
  /** Label for the default trailing text action. */
  actionLabel?: string;
  /** Called when the default trailing action is activated. */
  onActionPress?: () => void;
  /** Custom trailing action that replaces the default text action. */
  action?: ReactNode;
  /** Adds the standard section inset above the content. */
  paddingTop?: boolean;
  /** Adds the standard section inset below the content. */
  paddingBottom?: boolean;
  /** Direction of the section content layout. */
  direction?: "vertical" | "horizontal";
}
export function Section({
  title,
  actionLabel,
  onActionPress,
  action,
  paddingTop = true,
  paddingBottom = true,
  direction = "vertical",
  children,
  style,
  ...props
}: SectionProps) {
  return (
    <section
      data-slot="section"
      data-direction={direction}
      data-padding-top={paddingTop}
      data-padding-bottom={paddingBottom}
      style={style}
      {...props}
    >
      {title && (
        <div
          data-slot="section-heading"
        >
          <Text
            data-slot="section-title"
            as="h2"
            variant="titleS"
          >
            {title}
          </Text>
          {action ??
            (actionLabel && (
              <TextButton
                data-slot="section-action"
                label={actionLabel}
                size={24}
                onClick={onActionPress}
              />
            ))}
        </div>
      )}
      <div
        data-slot="section-content"
      >
        {children}
      </div>
    </section>
  );
}

export interface SurfaceSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: string;
  children: ReactNode;
  variant?: 'card' | 'page';
  action?: string;
  onAction?: () => void;
  actionIcon?: ReactNode;
  titlePrefix?: ReactNode;
  paddingTop?: boolean;
  paddingBottom?: boolean;
  layout?: 'vertical' | 'horizontal';
  contentClassName?: string;
}

type SectionSurface = 'club' | 'payment' | 'wallet';
const contentPaddingClasses = /(^|\s)!?-?p[xytblrse]?-/;

function SurfaceSection({
  surface, title, children, variant = 'card', action, onAction, actionIcon, titlePrefix,
  paddingTop = true, paddingBottom = true, layout = 'vertical', contentClassName, className, ...props
}: SurfaceSectionProps & { surface: SectionSurface }) {
  if (variant === 'card') {
    return <div {...props} className={className} data-slot="section-card" data-section-surface={surface}>
      {title && <p data-slot="section-card-title">{title}</p>}
      {children}
    </div>;
  }

  if (surface === 'wallet' && !titlePrefix && !contentPaddingClasses.test(contentClassName ?? '')) {
    return <Section {...props} className={className} data-section-variant="page" title={title}
      actionLabel={actionIcon ? undefined : action} onActionPress={onAction}
      action={action && actionIcon ? <TextButton size="24" onClick={onAction} rightIcon={actionIcon} className="shrink-0">{action}</TextButton> : undefined}
      paddingTop={paddingTop} paddingBottom={paddingBottom} direction={layout}>
      {contentClassName
        ? <div data-slot="section-inner-content" data-direction={layout} className={contentClassName}>{children}</div>
        : children}
    </Section>;
  }

  return <section {...props} data-slot="section-page" data-section-variant="page" data-section-surface={surface}
    data-padding-top={surface === "wallet" || paddingTop} data-padding-bottom={surface === "wallet" || paddingBottom} className={className}>
    {title && <div data-slot="section-page-heading">
      {titlePrefix && <span data-slot="section-page-prefix">{titlePrefix}</span>}
      <h2 data-slot="section-page-title">{title}</h2>
      {action && (surface === 'payment'
        ? <PaymentTextButton size="24" onClick={onAction} className="shrink-0">{action}</PaymentTextButton>
        : <TextButton size="24" onClick={onAction} rightIcon={actionIcon} className="shrink-0">{action}</TextButton>)}
    </div>}
    <div data-slot="section-page-content" data-direction={layout} className={contentClassName}>{children}</div>
  </section>;
}

export function WalletSection(props: SurfaceSectionProps) { return <SurfaceSection {...props} surface="wallet" />; }
export function PaymentSection(props: SurfaceSectionProps) { return <SurfaceSection {...props} surface="payment" />; }
export function ClubSection(props: Pick<SurfaceSectionProps, keyof HTMLAttributes<HTMLDivElement> | 'children'>) {
  return <SurfaceSection {...props} surface="club" variant="card" />;
}
