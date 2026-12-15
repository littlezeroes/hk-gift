/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./dialog.css";
import { useReadOnlyPreview } from "../preview-context/preview-context";
import { Dialog as Modal } from "radix-ui";
import { SlotPopup, type SlotPopupType } from "../../base/slot-popup/slot-popup";
import {
  ButtonGroup, WalletButtonGroup, type WalletButtonGroupProps,
} from "../button-group/button-group";

export interface DialogProps {
  /** Shows the modal while true. */
  open?: boolean;
  /** Runs when the modal requests dismissal. */
  onClose?: () => void;

  /** Chooses the default, icon or image composition. */
  type?: "default" | "icon" | "image";

  surface?: "wallet";
  iconType?: SlotPopupType;
  intent?: "action" | "choice";
  layout?: "horizontal" | "vertical";

  /** Supplies the image frame content. */
  image?: React.ReactNode;

  /** Supplies the optional leading illustration. */
  icon?: React.ReactNode;
  /** Sets the modal heading. */
  title?: string;
  /** Sets the supporting message. */
  description?: string;
  /** Labels the primary action. */
  primaryLabel?: string;
  /** Labels the secondary action. */
  secondaryLabel?: string;
  /** Configures the composed action group. */
  footerProps?: Omit<
    WalletButtonGroupProps,
    "layout" | "primaryLabel" | "secondaryLabel"
  >;
  /** Preserves inherited class hooks. */
  className?: string;
}

function StaticDialogContent({
  onOpenAutoFocus: _open,
  onCloseAutoFocus: _close,
  ...props
}: React.ComponentProps<typeof Modal.Content>) {
  return <div data-slot="dialog" {...props} role="dialog" data-state="open" />;
}

function Dialog({
  open,
  onClose,
  type = "default",
  surface, iconType, intent, layout,
  image,
  icon,
  title,
  description,
  primaryLabel = "Confirm",
  secondaryLabel = "Cancel",
  footerProps,
  className,
}: DialogProps) {
  const readOnly = useReadOnlyPreview();
  const trigger = React.useRef<HTMLElement | null>(null);
  const Portal = readOnly ? React.Fragment : Modal.Portal;
  const Overlay = readOnly ? "div" : Modal.Overlay;
  const Content = readOnly ? StaticDialogContent : Modal.Content;
  const Actions = surface === "wallet" ? WalletButtonGroup : ButtonGroup;
  const popupIcon = icon ?? (iconType && <SlotPopup type={iconType} />);
  if (!open) return null;

  const isImage = type === "image";

  return (
    <Modal.Root
      modal={!readOnly}
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose?.();
      }}
    >
      <Portal>
        <Overlay
          data-slot="dialog-overlay"
        />
        <Content
          data-slot="dialog"
          data-type={type}
          onOpenAutoFocus={(event) => {
            trigger.current = document.activeElement as HTMLElement;

            event.preventDefault();
            const panel = event.currentTarget as HTMLElement | null;
            if (panel) {
              panel.focus({ preventScroll: true });
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
          data-dialog-surface={surface}
          className={className}
        >
          {isImage && image && (
            <div data-slot="dialog-image">
              {surface === "wallet" ? <div data-slot="dialog-wallet-image">{image}</div> : image}
            </div>
          )}

          <div data-slot="dialog-body">
            {type === "icon" && popupIcon && (
              <div data-slot="dialog-icon">
                {popupIcon}
              </div>
            )}

            <div data-slot="dialog-text">
              {title && (
                <Modal.Title data-slot="dialog-title" asChild>
                  <h2 data-slot="dialog-title">
                    {title}
                  </h2>
                </Modal.Title>
              )}
              {description && (
                <Modal.Description data-slot="dialog-description" asChild>
                  <p data-slot="dialog-description">
                    {description}
                  </p>
                </Modal.Description>
              )}
            </div>
          </div>

          <div data-slot="dialog-footer">
            <Actions
              data-slot="dialog-actions"
              layout={layout ?? (intent === "action" ? "vertical" : "horizontal")}
              size="48"
              primaryLabel={primaryLabel}
              secondaryLabel={secondaryLabel}
              {...footerProps}
            />
          </div>
        </Content>
      </Portal>
    </Modal.Root>
  );
}

Dialog.displayName = "VSP_Dialog";

export { Dialog };

export function WalletDialog(props: DialogProps) { return <Dialog {...props} surface="wallet" />; }
