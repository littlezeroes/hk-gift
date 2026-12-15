/* Reads semantic layout tokens; renders FixedBottom. Contract: ./spec.json; ARCHITECTURE §4. */
import * as React from 'react';
import './fixed-bottom.css';
import { HomeIndicatorBar } from '../screen/home-indicator-bar';
import { Button } from '../../base/button/button';
import { ClubButton, type SurfaceButtonProps } from '../../base/button/surface-button';
import { TextButton } from "../../base/text-button/text-button";
import { cn } from '@vsp/design-system/lib/utils';

export interface FixedBottomProps extends React.HTMLAttributes<HTMLDivElement> {
  primary?: SurfaceButtonProps;
  secondary?: SurfaceButtonProps;
  presentation?: "control" | "club" | "native-payment";
  placement?: "viewport" | "payment";
  /** Include the device home indicator below the screen actions. */
  showHomeIndicator?: boolean;
  /** primary/secondary pair: "club" = black pill (VinClub), "brand" = DS Button filled with the brand token (follows data-brand, e.g. GSM cyan). Huy 15/12 "dùng call to action của GSM". */
  surface?: "club" | "brand";
}

const FixedBottom = React.forwardRef<HTMLDivElement, FixedBottomProps>(
  ({ className, children, style, primary, secondary, presentation = "control", placement = "viewport", showHomeIndicator = false, surface = "club", ...props }, ref) => primary ? (
    <footer className={cn("vp-fixed-bottom-actions", className)} data-vsp-fixed-bottom="vertical" style={style} {...props} ref={ref as React.Ref<HTMLElement>}>
      {surface === "brand" ? <Button {...(primary as React.ComponentProps<typeof Button>)} variant="primary" size="48" /> : <ClubButton {...primary} variant="primary" size="48" />}
      {secondary && (surface === "brand" ? <Button {...(secondary as React.ComponentProps<typeof Button>)} variant="secondary" size="48" /> : <ClubButton {...secondary} variant="secondary" size="48" />)}
    </footer>
  ) : (
    <div
      {...props}
      ref={ref}
      data-slot="fixed-bottom"
      data-native-surface={presentation === "control" ? undefined : presentation}
      data-home-indicator={showHomeIndicator || undefined}
      data-placement={placement === "payment" ? placement : undefined}
      className={cn('vp-fixed-bottom', className)}
      style={style}
    >
      {placement === "payment" || presentation !== "control" ? children : React.Children.map(children, (child) => {
        if (!React.isValidElement<{ 'data-slot'?: string; variant?: string }>(child)) return child;
        if (child.props['data-slot']) return child;
        if (child.type === Button) {
          const buttonProps = child.props as React.ComponentProps<typeof Button>;
          return child.props.variant && child.props.variant !== 'primary'
            ? <Button {...buttonProps} key={child.key} data-slot="fixed-bottom-secondary" />
            : <Button {...buttonProps} key={child.key} data-slot="fixed-bottom-primary" />;
        }
        if (child.type === TextButton) {
          const textProps = child.props as React.ComponentProps<typeof TextButton>;
          return <TextButton {...textProps} key={child.key} data-slot="fixed-bottom-secondary" />;
        }
        return child;
      })}
      {showHomeIndicator && <div data-slot="fixed-bottom-home-indicator" aria-hidden="true">
        {presentation === "control" ? <div data-slot="fixed-bottom-home-indicator-bar" /> : <HomeIndicatorBar />}
      </div>}
    </div>
  )
);

FixedBottom.displayName = 'VSP_FixedBottom';
export { FixedBottom };

export const ClubFixedBottom = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function ClubFixedBottom(props, ref) {
  return <FixedBottom {...props} ref={ref} presentation="club" showHomeIndicator={false} />;
});

export const PaymentFixedBottom = React.forwardRef<HTMLDivElement, FixedBottomProps>(function PaymentFixedBottom(props, ref) {
  return <FixedBottom {...props} ref={ref} presentation="native-payment" />;
});
