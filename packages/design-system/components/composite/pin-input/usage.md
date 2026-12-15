# PinInput

Use underline for OTP or bank codes, with six or eight digits. Use asterisk for six-digit PIN feedback beside KeypadIOS: it is a passive masked indicator, as in core payment, not a native editable field. The box variant preserves the existing cells, including secure dots.

Underline and box support controlled digits, paste, backspace, arrow navigation, disabled inputs and autofocus on mount or controlled reset. Use error and errorMessage together to show validation under the cells. OTP copy: “Mã OTP không đúng”. PIN copy includes attempts remaining: “Mã PIN không chính xác. Bạn còn 4 lần thử.”

In read-only previews autofocus paints the active cell without moving document focus. Asterisk defaults to masked dots; secure=false reveals digits. Contract: `spec.json`; styles: `pin-input.css`.

Bank OTP uses the underline variant and `cellLayout="bank-code"`. Reserve eight equal-width columns with the underline gap. Place six or eight digits from the start of the row.

For existing boxed membership or payment verification, use `ClubPinInput` and `PaymentPinInput`. Both delegate to PinInput for digit filtering, masking, paste, focus and backspace. Their cell height, corner and validation treatments follow the corresponding native surface.
