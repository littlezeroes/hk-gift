/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import "../../ui/products.css";
import { Screen, HomeIndicator } from "../screen/screen";
import { Header } from "../header/header";
import { ButtonGroup } from "../button-group/button-group";
export function FormScreen({
  title,
  children,
  primaryLabel,
  secondaryLabel,
  disabled,
  onSubmit,
  onSecondary,
  header,
}: {
  title: string;
  children: ReactNode;
  primaryLabel: string;
  secondaryLabel?: string;
  disabled?: boolean;
  onSubmit?: () => void;
  onSecondary?: () => void;
  header?: ReactNode;
}) {
  return (
    <Screen
      header={header ?? <Header title={title} />}
      footer={
        <div
          data-slot="template-form-div"
          className="vp-product-inline-template-form-1"
        >
          <ButtonGroup
            primaryLabel={primaryLabel}
            secondaryLabel={secondaryLabel}
            primaryProps={{ disabled, onClick: onSubmit }}
            secondaryProps={{ onClick: onSecondary }}
          />
          <HomeIndicator />
        </div>
      }
    >
      <div
        data-slot="template-form-div-2"
        className="vp-product-inline-template-form-2"
      >
        {children}
      </div>
    </Screen>
  );
}
