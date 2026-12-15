# BankLogo

Use the issuer name to select packaged bank artwork. The VietinBank SVG keeps its shipped rotation. Unknown issuers use the Bank Solid glyph. Recipient lists set `fallbackTone="muted"` for the tertiary glyph.

Payment source cards use the square fit. In recipient rows, `fit="intrinsic"` uses the issuer aspect ratio at the same width. Both use `size-product-bank-icon` by default. Existing larger illustrations may supply a numeric size.

Use `variant="recipient"` for the recipient row treatment, including its generic fallback for VinPay. `AddLinkedBankRow` provides the existing add-bank action row.
