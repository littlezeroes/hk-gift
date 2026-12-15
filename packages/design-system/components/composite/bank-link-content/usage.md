# AutomaticBankLinkCard / BankOtpSteps / BankLinkMismatchContent / LinkedBankAccountSummary

Render the existing automatic-link benefits, bank OTP steps, mismatch recovery and linked-account summary. The shipped code is the source of truth; no variants or content are added.

Existing states in code: automatic-benefits, otp-steps, mismatch-recovery, account-summary.

Screen call sites (all matching package/prototype imports; JSX attributes preserve the actual variant expressions):

- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:204` — `BankLinkMismatchContent bank={bank} bankLogo={<BankLogo name={bank} size={26} />} otherBankLogo={<BankLogo name="" size={26} />} action={<Button variant="primary" size="32" onClick={() => { setOverlay(null); to(p, "banks-default") }}>Liên kết ngân hàng khác</Button>}` (import `@vsp/design-system/components/ui/bank-link-content`).
- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:221` — `AutomaticBankLinkCard ` (import `@vsp/design-system/components/ui/bank-link-content`).
- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:299` — `BankOtpSteps bank={bank} logo={<BankLogo name={bank} size={36} />} guide={<TextButton size="20" onClick={() => setGuide(true)}>Xem hướng dẫn</TextButton>} openApp={<Button variant="secondary" className="w-full" onClick={() => setSheet(true)}>Mở ứng dụng</Button>} field={<CodeField label="Nhập mã 8 chữ số" labelAction={<PasteAction onClick={async () => { try { const value = (await navigator.clipboard.readText()).replace(/\D/g, "").slice(0, 8); change(value) } catch { p.toast("Vui lòng nhập mã xác thực") } }} />} length={8} value={code} onChange={change} error={error} disabled={loading} errorMessage={error ? "Mã OTP không đúng" : undefined} />}` (import `@vsp/design-system/components/ui/bank-link-content`).
- `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:363` — `LinkedBankAccountSummary bank={bank} account={\`\*\*\*\* ${account}\`} logo={<BankLogo name={bank} size={44} />} action={<TextButton size="20" onClick={() => setChange(true)}>Đổi tài khoản</TextButton>}`(import`@vsp/design-system/components/ui/bank-link-content`).

Compatibility: preserve the existing TypeScript exports, caller content, native attributes and class/style hooks. Do not infer a new variant from an example value.

Styling: semantic variables in `../../ui/products.css` and the existing component stylesheet; all owned radii are in CSS. SVG paths, foil geometry, neutral zero/percent values and runtime measurements remain existing artwork/geometry. Host-styled wallet/service wrappers retain their original classes and inherit their screen styles without adding default layout.

Variants used by these screen call sites (dynamic expressions are kept verbatim):

- `size={26}; size={26}; variant="primary"; size="32"` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:204`.
- `Existing default composition` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:221`.
- `size={36}; size="20"; variant="secondary"; as; disabled={loading}` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:299`.
- `size={44}; size="20"` — `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:363`.
