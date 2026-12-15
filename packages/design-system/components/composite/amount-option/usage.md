# AmountOption

Use when: the user picks one fixed denomination or package from a grid — Nạp tiền điện thoại, Mua mã thẻ, Mua data (decisions DS-20261201-01, DS-20261201-02, owner 2026-12-01).
Don't use when: choosing a payment source, a provider, a term or any card with rich content → SelectBox / PaymentSources. An amount the user types → SpecialTextField; quick suggestions above the keypad stay as they are.

Rules:
- Selected = the SelectBox compact look (white fill, normal text) with the outline and the corner check in strong blue (Border/Selection-strong, blue-925). The selected payment source card keeps the black outline + check, so the two choices differ by colour only.
- Never fill the selected cell with colour or turn its text white (owner 2026-12-01: "chỉ đổi màu cái border và check thôi").
- A light Elevation/Subtle shadow lifts the selected cell; it adds no colour.
- One option is selected at a time; the caller owns the grid (3 columns) and the selection state.
- `label` is the money or volume (`500.000đ`, `7GB`); `caption` is an optional second line (package price).
- An option that cannot be bought now is `disabled` (dimmed), never hidden.

Do: 3-column grid, gap = item gap compact, one selected cell. Don't: mix AmountOption and SelectBox in the same grid; recolour the cell at the call site.
