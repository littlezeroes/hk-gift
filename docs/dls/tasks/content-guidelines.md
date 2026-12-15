# Task · VinPay Content Guidelines + machine-readable content rules (ontology layer 5)

Source (read-only, outside repo): `/Users/huykieu/Downloads/Content_Guidelines.md` — written for **Cake**; the file is duplicated (lines ~1–773 and ~775–1524 are the same doc). Use one copy.
**Do not commit or push. Do not touch components, screens, tokens or `packages/design-system/scripts/ontology.mjs`** (another job is editing components now).

## Output 1 · `docs/dls/content/content-guidelines.md` (Vietnamese, VinPay)
- Rewrite for **VinPay** (e-wallet inside VinClub; not a bank). Replace every "Cake / App Cake / ngân hàng số" with VinPay wording. Brand vision/values that are Cake-specific: keep the structure, mark `> Cần VinPay xác nhận` instead of inventing claims.
- **Money: `đ` attached, no space** — `1.000.000đ`, `0đ`, `-50.000đ`, `+1.200.000đ`. Thousands separator dot, no decimals. Foreign currency rule unchanged (`423,200.00 USD`). Fix every example in the doc.
- Remove Cake hotline numbers; add a placeholder `Hotline VinPay: <cần xác nhận>`.
- Keep and adapt: principles, 5C, tone of voice, pronouns, scenario tips (errors, system errors, encouragement…), writing style (punctuation, casing, spacing, dates, times, provinces), display standards (account number 4-4-4-n, card 4-4-4-4, phone, money), templates (push, in-app, dialog, SMS; drop email if not relevant to an in-app wallet — say so).
- **New section: Ngắt dòng (line breaks)** — rules so lines break at meaningful word groups:
  - Never leave one orphan word/syllable on the last line of a title or button (`text-wrap: balance` for titles ≤ 2 lines, `pretty` for body).
  - Never split: amount + `đ` (`500.000đ`), `VinPay`, `VinClub`, product names, a date `24/11/2026`, time `14:30`, account/card/phone groups, `OTP`, a number and its unit (`5 phút`, `10 triệu`), Vietnamese compound words that read as one meaning (`chuyển tiền`, `tài khoản`, `ngân hàng`, `xác thực`, `liên kết`…).
  - Break before a new meaning group, not inside it (e.g. "Liên kết tài khoản chính chủ / để sử dụng Chuyển tiền").
  - Implementation note: non-breaking space (U+00A0) or `white-space: nowrap` span for protected groups; title max 2 lines, button 1 line.
  - Give good/bad examples using real VinPay screens (onboarding, link bank, transfer).
- Keep it scannable: each rule = one line + ✅/❌ example.

## Output 2 · `packages/design-system/content/content-rules.json`
Machine-readable version for the ontology (layer 5) and a future content lint. Array of rules:
`{ "id": "C-money-format", "scope": "money|account|card|phone|date|time|line-break|tone|error|casing|punctuation|template", "rule": "...", "pattern"?: "regex that a valid string matches", "forbid"?: "regex that must not appear", "examples": { "good": [...], "bad": [...] }, "appliesTo"?: ["component ids e.g. header, fixed-bottom, toast-bar, dialog"] }`.
Include at least: money (đ attached), account/card/phone grouping, date/time, no orphan word (line-break), protected groups list, error message tone (no blame, no codes), title length, button label (verb first, ≤ 3 words where possible), pronouns.
Add `scripts/content-rules.test.mjs` under `packages/tokens/scripts/`? No — put a small `packages/design-system/content/content-rules.test.mjs` that checks every good example matches `pattern` / not `forbid`, and every bad example fails. Run it with `node --test`.

## Report
`docs/dls/tasks/content-guidelines-report.md`: what was adapted, what needs VinPay confirmation.
