/* Web implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import "./otp-phone.css";

interface OtpContentProps {
  /** Phone content, or a description whose phone substrings should be emphasized. */
  children: ReactNode;
}

export function OtpPhone({ children }: OtpContentProps) {
  return (
    <strong
      data-slot="otp-phone"
      data-otp-phone
    >
      {children}
    </strong>
  );
}

export function OtpDescription({ children }: OtpContentProps) {
  if (typeof children !== "string") return <>{children}</>;
  const parts = children.split(/(\+?\d[\d*•xX ()-]{5,}\d)/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 ? (
          <OtpPhone key={index}>
            {part}
          </OtpPhone>
        ) : (
          part
        )
      )}
    </>
  );
}
