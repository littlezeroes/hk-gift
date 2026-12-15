"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import { size as productSize } from "../../../../tokens/generated/size";
import "../../ui/products.css";
import { Check } from "../../base/icon/icon";
import css from "../../ui/bank-link-content.module.css";

/** Figma Card / Liên kết tự động (40021077:19915). */
export function AutomaticBankLinkCard() {
  return (
    <div
      data-slot="bank-link-content"
      className={css.benefits}
      data-bank-link-automatic
    >
      {[
        "Tự động chọn tài khoản số dư cao nhất",
        "Có thể đổi tài khoản sau khi liên kết thành công",
      ].map((label) => (
        <div
          data-slot="bank-link-content-benefit"
          className={css.benefit}
          key={label}
        >
          <span data-slot="bank-link-content-check" className={css.check}>
            <Check size="var(--vp-size-product-small-icon)" aria-hidden />
          </span>
          <span data-slot="bank-link-content-span">{label}</span>
        </div>
      ))}
    </div>
  );
}

/** Figma Qua bank lấy OTP: instructions and code entry are two numbered steps. */
export function BankOtpSteps({
  bank,
  logo,
  guide,
  openApp,
  field,
}: {
  bank: string;
  logo: ReactNode;
  guide: ReactNode;
  openApp: ReactNode;
  field: ReactNode;
}) {
  return (
    <div
      data-slot="bank-link-content"
      className={css.steps}
      data-bank-otp-steps
    >
      <div data-slot="bank-link-content-step" className={css.step}>
        <span data-slot="bank-link-content-number" className={css.number}>
          1
        </span>
        <div data-slot="bank-link-content-step-body" className={css.stepBody}>
          <div
            data-slot="bank-link-content-instruction"
            className={css.instruction}
          >
            <div data-slot="bank-link-content-div">
              Mở ứng dụng{" "}
              <strong data-slot="bank-link-content-strong">{bank}</strong> để
              lấy mã xác thực
              <br data-slot="bank-link-content-br" />
              {guide}
            </div>
            <div data-slot="bank-link-content-bank" className={css.bank}>
              {logo}
            </div>
          </div>
          {openApp}
        </div>
      </div>
      <div data-slot="bank-link-content-separator" className={css.separator} />
      <div data-slot="bank-link-content-step-2" className={css.step}>
        <span data-slot="bank-link-content-number-2" className={css.number}>
          2
        </span>
        <div data-slot="bank-link-content-step-body-2" className={css.stepBody}>
          {field}
        </div>
      </div>
    </div>
  );
}

/** Figma 40020704:67569 — grabber sheet, centred error, two distinct recovery cards. */
export function BankLinkMismatchContent({
  bank,
  bankLogo,
  otherBankLogo,
  action,
}: {
  bank: string;
  bankLogo: ReactNode;
  otherBankLogo: ReactNode;
  action: ReactNode;
}) {
  return (
    <div
      data-slot="bank-link-content"
      className={css.mismatch}
      data-bank-link-mismatch
    >
      <div
        data-slot="bank-link-content-mismatch-intro"
        className={css.mismatchIntro}
      >
        <img
          data-slot="bank-link-content-img"
          src="/core-wallet/link/mismatch-error.svg"
          alt=""
          width={productSize["vp-light"]["size-product-mismatch-art-width"]}
          height={productSize["vp-light"]["size-product-mismatch-art-height"]}
        />
        <h2 data-slot="bank-link-content-h2">Thông tin chưa trùng khớp</h2>
        <p data-slot="bank-link-content-p">
          Thông tin tài khoản ngân hàng chưa trùng với thông tin đăng ký ví,
          hoặc bạn chưa có tài khoản thanh toán. Vui lòng thực hiện theo các
          cách dưới đây để tiếp tục liên kết:
        </p>
      </div>
      <div
        data-slot="bank-link-content-recovery-card"
        className={css.recoveryCard}
      >
        <div
          data-slot="bank-link-content-recovery-text"
          className={css.recoveryText}
        >
          <h3 data-slot="bank-link-content-h3">Cách 1: Liên hệ với {bank}</h3>
          <p data-slot="bank-link-content-p-2">
            Cập nhật thông tin hoặc mở tài khoản {bank}, sau đó quay lại liên
            kết.
          </p>
        </div>
        <span
          data-slot="bank-link-content-recovery-logo"
          className={css.recoveryLogo}
        >
          {bankLogo}
        </span>
      </div>
      <div
        data-slot="bank-link-content-recovery-card-2"
        className={css.recoveryCard}
      >
        <div
          data-slot="bank-link-content-recovery-text-2"
          className={css.recoveryText}
        >
          <h3 data-slot="bank-link-content-h3-2">
            Cách 2: Liên kết ngân hàng khác
          </h3>
          <p data-slot="bank-link-content-p-3">
            Chọn ngân hàng khác để liên kết với ví VinPay
          </p>
          <div
            data-slot="bank-link-content-recovery-action"
            className={css.recoveryAction}
          >
            {action}
          </div>
        </div>
        <span
          data-slot="bank-link-content-recovery-logo-2"
          className={css.recoveryLogo}
        >
          {otherBankLogo}
        </span>
      </div>
    </div>
  );
}

/** Figma 40021064:48514 — small issuer label and bold masked account on a white card. */
export function LinkedBankAccountSummary({
  bank,
  account,
  logo,
  action,
}: {
  bank: string;
  account: string;
  logo: ReactNode;
  action: ReactNode;
}) {
  return (
    <div
      data-slot="bank-link-content"
      className={css.accountSummary}
      data-linked-bank-summary
    >
      <div
        data-slot="bank-link-content-account-identity"
        className={css.accountIdentity}
      >
        <span
          data-slot="bank-link-content-recovery-logo-3"
          className={css.recoveryLogo}
        >
          {logo}
        </span>
        <div data-slot="bank-link-content-div-2">
          <p data-slot="bank-link-content-issuer" className={css.issuer}>
            {bank}
          </p>
          <p
            data-slot="bank-link-content-masked-account"
            className={css.maskedAccount}
          >
            {account}
          </p>
        </div>
      </div>
      {action}
    </div>
  );
}
