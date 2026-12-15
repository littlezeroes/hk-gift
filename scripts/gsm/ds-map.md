
## Tokens & fonts

Source: Figma get_variable_defs + get_design_context on a-entry (40026645:251679) and b-confirm (40034300:150021); tokens from packages/tokens/generated/*.css; runtime values probed on http://localhost:3366/gsm/smart-otp?screen=a-entry&brand=gsm.

### How the brand reaches the page
- `app/(core)/layout.tsx` mounts `<BrandSync/>` (apps/core/components/providers/brand-provider.tsx). It reads `?brand=` (else localStorage "vsp-brand") and sets `<html data-brand="gsm">`. Probed live: `document.documentElement.dataset.brand === "gsm"`, no radius profile.
- GSM tokens are plain CSS blocks `[data-brand="gsm"], [data-theme="gsm"] { ... }` in packages/tokens/generated/{color,typography,radius,size,shadow,exceptions}.css, all imported by the root layout (after app/dls-bridge.css, so tokens win).
- Nothing to do in the screen: `?brand=gsm` is enough. Do not re-declare colors in `.gsm-root` (the old _ui/gsm.css hardcodes #080808, #2dccd3, #f7f7f7, #0a0c11; replace with the tokens below).

### Fonts
- Loaded on `<html>`: Inter via next/font/google (`--font-inter`, variable 100-900, latin + vietnamese) and Google Sans Flex via next/font/local `@core/lib/brand-fonts` (`--font-google-sans`, public/fonts/google-sans-flex-variable-vi.woff2, 100-900).
- app/dls-bridge.css adds static @font-face for the RN-style names the DS Text uses: `Inter_400Regular/500Medium/600SemiBold/700Bold` (public/fonts/inter-3.19/*.otf) and `GoogleSansFlex_400Regular/500Medium/600SemiBold/700Bold` (public/fonts/native/*.ttf). They load lazily, only when used.
- Under data-brand="gsm" every DS text style switches to Google Sans Flex: `--vp-type-inputnative-*-family` -> `GoogleSansFlex_*` (used by DS `<Text variant>`), and `--vp-type-*-family` (button, header, input, pin, dialog, sheet...) -> `--vp-font-family-google-sans-flex`.
- Figma is NOT consistent with that:
  - a-entry: every text is Inter (Figma vars `Font/Family/title` = `Font/Family/body` = Inter, the VSP mode): Title/L Inter SemiBold 24/32 -0.25, Body/M Inter Regular 16/24, Body/S Inter Regular 14/20, button Title/S Inter SemiBold 16/24.
  - b-confirm: mixed. GSM-mode vars `heading`/`title`/`body` = Google Sans Flex (amount 100.000 Heading/XL, "đ" Title/L, helptext Body/XS, note Body/S, section title Title/S-Subtle, "Xem tất cả", CTA "Xác nhận giao dịch • " SemiBold + "100.000đ" Bold, expiry label). Still Inter: merchant name + subtitle (`Font/Family/title` Inter SemiBold 16/24, 14/20), method-card values *122 / 137.500đ (Inter SemiBold 14/20), expiry date "25/05/2026 16:30" (Inter SemiBold), header title "Thanh toán" (Inter Bold 18/28, var `font family/font-inter`).
  - Status bar time: SF Pro Semibold (590) 17/22 in a-entry (system font, part of the status bar); b-confirm status bar time is an exported vector.
- Consequence: with brand=gsm, DS Text/Button/Header render Google Sans Flex where a-entry (and parts of b-confirm) use Inter -> glyph shape/width differences are a DS gap (recorded in ds-gaps.md), not something to hack in the screen.

### Typography (Figma style -> DS Text variant; values identical in both brands except family)
| Figma style | size/line/weight/tracking | DS variant (`<Text variant>`) | token prefix |
|---|---|---|---|
| Heading/XL | 48/56 600 -1.5 | headingXl | --vp-type-inputnative-heading-xl-* |
| Title/L | 24/32 600 -0.25 | titleL | --vp-type-inputnative-title-l-* (letter-spacing-compact -0.25px) |
| Title/S | 16/24 600 0 | titleS | --vp-type-inputnative-title-s-* |
| Title/S-Subtle | 16/24 500 0 | titleSSubtle | --vp-type-inputnative-title-s-subtle-* |
| Title/XS | 14/20 600 0 | titleXs | --vp-type-inputnative-title-xs-* |
| Body/M | 16/24 400 0 | bodyM | --vp-type-inputnative-body-m-* |
| Body/S | 14/20 400 0 | bodyS | --vp-type-inputnative-body-s-* |
| Body/XS | 12/20 400 0 | bodyXs | --vp-type-inputnative-body-xs-* |
| Caption 2xs badge | 10/16 | captionS | --vp-type-inputnative-caption-s-* |
| Header title "Thanh toán" | Inter Bold 18/28 | no exact match (titleM = 18/24 600) -> use DS Header's own title, gap |
Primitive scales: --vp-font-size-{10..48}, --vp-font-line-height-{16,20,24,28,32,56}, --vp-font-weight-{regular 400, medium 500, semibold 600, bold 700}, --vp-font-letter-spacing-{normal 0, compact -0.25px, tightest -1.5px}.

### Color (Figma variable -> DS token -> value under gsm)
| Figma variable | DS token | gsm value | match |
|---|---|---|---|
| Foreground/Primary #080808 (a-entry, cards) | --vp-color-foreground-primary (grey-1000) | #080808 | yes |
| Foreground/Primary #0a0c11 (b-confirm header title, merchant name, amount) | --vp-color-foreground-primary | #080808 | no, 2-step off -> gap (old Figma header lib) |
| Foreground/Secondary #262626 | --vp-color-foreground-secondary (grey-800) | #262626 | yes |
| Foreground/Tertiary #828b8c | --vp-color-foreground-tertiary (gsm-grey-450) | #828b8c | yes |
| Foreground/Inverse, Foreground/White #fff | --vp-color-foreground-inverse / -white / -on-brand | #ffffff | yes |
| Foreground/Brand #2dccd3 (text "Xem tất cả", date, selected card border) | --vp-color-foreground-inverse-strong (Text color `foregroundBrand`) / --vp-color-border-inverse-strong | #2dccd3 | yes |
| Button fill #2dccd3 | --vp-color-background-brand / --vp-color-button-primary-background | #2dccd3 | yes |
| Foreground/Success #29bd4e (b-confirm) | --vp-color-foreground-success (gsm-green-550) | #29bd4e | yes |
| Foreground/Success #00b182 (a-entry, only inside exported shield icon) | none (icon is an exported asset) | - | n/a |
| Background/Surface/Primary #fff | --vp-color-background-surface-primary | #ffffff | yes |
| Background/Surface/Sub-primary #f7f7f7 (a-entry details box) | --vp-color-background-surface-sub-primary (gsm-grey-25) | #f5f6f7 | no -> gap (a-entry uses VSP-mode value) |
| Background/Surface/Sub-primary #f5f6f7 (b-confirm method cards) | --vp-color-background-surface-sub-primary | #f5f6f7 | yes |
| Background/Surface/Secondary #f3f3f3 (bank logo circle) | --vp-color-background-surface-secondary (gsm-grey-75) | #eef1f2 | no -> gap (#f3f3f3 is VSP grey-150) |
| Border/Primary #eef1f2 | --vp-color-border-primary (gsm-grey-75) | #eef1f2 | yes |
| Border/OnSurface #fff | --vp-color-border-on-surface | #ffffff | yes |
| Component/Background/Secondary-btn #0a0a0a0d | --vp-color-background-contextual-overlay-btn (grey-550 @ 5%) / --vp-color-button-secondary-background | grey-550 @ 0.051 | check per use |
| Button/Primary/Border/Color #00000021 (b-confirm) | --vp-color-button-primary-border-color | black @ 0.129 (#00000021) | yes |
| Button border #00000014 (a-entry, detached button) | --vp-color-button-primary-border-color | #00000021 | no -> gap (a-entry button not on the variable) |
| Button/Primary/Drop shadow #00000008 0 1 1 -0.5 | --vp-elevation-button-drop (--vp-shadow-button-drop-gsm) | same | yes |
| Button/Primary/Inner shadow #ffffff1f 0 3 3 0 | --vp-elevation-button-inner (--vp-shadow-button-inner-gsm) | same | yes |
| Button/Primary/Border/Width 1 | --vp-size-button-border-primary | 1 (gsm) | yes |
| Button/Primary/Backdrop/Blur 24 (CSS blur 12) | --vp-size-button-backdrop-blur | 12 (gsm) | yes |
| Home indicator #080808 | --vp-color-foreground-primary | #080808 | yes |

### Radius
| Figma | DS token | value |
|---|---|---|
| Button/Primary/Radius, radius/sm 12 | --vp-radius-button-primary (gsm -> --vp-radius-12) | 12px |
| details box / method card 16 | --vp-radius-16 | 16px |
| radius/lg 20 (transfer card) | --vp-radius-20 | 20px |
| 100 (home indicator) | --vp-radius-100 | 100px |
| radius/rounded-circle 10000 (header back button) | --vp-radius-full | 10000px |

### Spacing (Figma number vars are the raw scale -> --vp-space-*)
- Raw scale available: --vp-space-{2,4,6,8,10,12,14,16,20,22,24,28,32,40,48,64}. Every Figma number var seen (0,2,4,6,8,10,12,14,16,22,24,32) has a token; 0 = literal 0.
- Semantic aliases that match the Figma layout: screen side padding 22 = --vp-space-screen-inset; fixedBottom CTA padding 12/22/16 = --vp-space-stack-md / --vp-space-screen-inset / --vp-space-stack-lg; title+desc gap 8 = --vp-space-stack-sm; block gap 24 = --vp-space-section-gap; image->text gap 32 = --vp-space-32; details box padding 12/14 = --vp-space-12 / --vp-space-14; row gap 8 = --vp-space-inline-md; button padding 12/24 = --vp-space-button-padding-lg-block / -inline; button height 48 = DS Button size 48.
- spacing/xxxs 4, spacing/xs 8, spacing/sm 12 -> --vp-space-stack-xs/sm/md.

## Components (Figma instance -> DS component + props)

Source: get_design_context on a-entry, a-pin-empty, a-success-note, a-note-sheet, b-confirm, b-sotp-code, b-pin-empty, b-locked-dialog; get_metadata on a-otp-empty, a-pin-mismatch, a-success, a-failed, a-sotp-home, b-faceid overlay, b-face-fail-1, b-face-capture, b-reactivate-dialog, b-sotp-error, b-pin-error (other ids are state copies). DS read from packages/design-system/components (tsx/css/usage.md).

### Shared setup
- Import pattern: `@vsp/design-system/components/<base|composite>/<name>/<name>` (e.g. `.../composite/header/header`, `.../base/button/button`).
- Overlays (Dialog, BottomSheet, Sheet) portal to `document.body` (outside the 390x844 `.gsm-root`). Wrap overlay screens in `ReadOnlyPreviewContext.Provider value={true}` (`.../composite/preview-context/preview-context`): they then render in place, no portal/focus trap/scroll lock (DS-sanctioned preview mode used by flow-preview).
- Text: `Text` (`.../base/text/text`) `variant` = TextToken, `color` = ColorToken (`foregroundPrimary`, `foregroundBrand`, `foregroundDanger`, `foregroundSuccess`, `foregroundTertiary`...).
- Icons: `Icon` (`.../base/icon/icon`) `icon={XxxIcon}` from `@hugeicons/core-free-icons`, `color` ColorToken; named DS glyphs `ChevronLeft`, `ChevronRight` (arrow-right-01), `X` (close), `Info`.

| Figma instance / variant (screens) | DS import + props | Notes / gaps |
|---|---|---|
| `Header` status-only, 54px, SF Pro 17/22 "9:41", iOS glyphs (a-entry, a-success, a-success-note, a-failed, a-sotp-home) | `Header` `composite/header/header` `showNavigationBar={false}` (or `StatusBar` same file) | DS status bar = `--vp-layout-status-bar` 54 -> height matches. DS StatusBar draws simplified inline glyphs + `--vp-type-header-status-time-*`; Figma uses iOS artwork (exported `public/gsm/smart-otp/sb-*.svg`). Glyph diff -> record gap, don't patch. |
| `[VSP] Header` = `Status bar` iPhone X **44px** + `Top navigation bar - Native app` 56px (back `ic.arrowLeft` 24 in 44 hit, row pl 6) + `Text container` large title px22 pb8 Title/L (a-otp-*, a-pin-*) | `Header variant="large-title" leading={back} largeTitle="Cài đặt mã PIN Smart OTP"`; a-otp: `largeTitle="Nhập mã xác thực OTP" description={<>Vui lòng nhập mã OTP được gửi đến <b>0327724959</b></>}` | Large title in Figma is Google Sans Flex (var `title`) = GSM `titleL`, OK. GAP: Figma status bar 44 vs DS 54 -> everything 10px lower. DS-legal option: Header props `showStatusBar={false}` + `statusChrome={<GsmStatusBar44/>}` (_ui piece from exported `sb2-*.svg`); record gap "Header status bar height 44 vs 54" either way. |
| `[VSP] Header` no title (b-sotp-code/animated/error), title "Thanh toán" (b-confirm, b-faceid) | `Header variant="default" leading={back}` (+ `title="Thanh toán"`) | Same 44/54 gap; title font gap already in ds-gaps.md. b-sotp-* as built: `_ui/sotp-screen` puts `GsmStatusBar size="44"` (DS HeaderStatusChrome) as a sibling above `Header showStatusBar={false} background={false} leading={<IconButton icon="back"/>}` — Header `statusChrome` is only honoured in its `onBack` branch, so it is not passed there. b-confirm header has two 365px blurred ellipses behind it: check `Header background` (wallet header gradient) before exporting them. |
| `[VSP] fixedBottom` CTA Only + `Indicator Only` (pt12 pb16 px22, button 48, home indicator 21): "Kích hoạt ngay" a-entry/a-sotp-home, "Đóng" a-success*, "Thử lại" a-failed, "Xác thực" b-sotp-*, "Xác nhận giao dịch • 100.000đ" b-confirm | `FixedBottom` `composite/fixed-bottom/fixed-bottom` `showHomeIndicator` + child `<Button variant="primary" size="48">` (`base/button/button`) (or `primary={{children}}`) | GSM button (brand fill, radius 12, 1px border, gsm shadows) comes from tokens. b-confirm label = "Xác nhận giao dịch • " semibold + "100.000đ" bold (two spans); its fixedBottom variant is pt16 gap16 + 21px indicator band -> compare with harness. a-pin-* also has a hidden-under-keyboard dark pill "Xác nhận" fixedBottom (not visible, omit). |
| `[VSP] fixedBottom` type Keyboard = `keyboardHeader` ("Xong" 14 semibold brand, right, px24 py8) + `iOS keyboard` (#e6e9ed, top radius 27, keys 50h r8.5 gap 6, side pad 9, top pad 24, no letters, has delete) (a-pin-*) | `FormNumberPad` `composite/keypad-ios/keypad-ios` `doneLabel="Xong" onDone onPress` | Closest: Done toolbar, 50h keys (`--vp-x-keypad-ios-form-key-height`), tertiary bg, home indicator. GAPS: (1) no delete key (Figma has ⌫) = missing element -> needs `_ui` composition; (2) top radius DS `--vp-radius-input` 12 vs 27; (3) key radius 8 vs 8.5; (4) side padding 8 vs 9; (5) "Xong" color: TextButton `secondary` = foreground-info (blue-925) vs Figma brand #2dccd3. |
| `_keyboardFull` iOS numeric keypad with letters, 307h, rounded top (a-otp-empty/typing) | `KeypadIOS` `composite/keypad-ios/keypad-ios` `onPress onDel` (or `Keyboard variant="ios"`) | DS keys 46h (`--vp-x-keypad-ios-key-height`) with letters; verify key height / bg / top radius with harness, record diffs. |
| `[VSP] fixedBottom` custom keypad in sheet (`_customKey` 56h, Title/XL 28/40 -0.75, "000" opacity 0, delete icon 36) (b-pin-*) | `Keyboard variant="payment"` `composite/keyboard/keyboard` (as core-wallet `_parts.tsx`) | Matches 56h keys + title-xl digits. GAPS: (1) DS shows "000" key, Figma keeps it at opacity 0 -> extra visible element (`transfer-pin` blanks it but is 52h/title-l); (2) delete glyph 28 (`--vp-x-keyboard-payment-delete-size`) vs 36. |
| `[VSP] pinAsterisk` 6 x `inputAsterisk` 24x36 gap16; states Default/Typing/Active (cyan ring next cell)/Error (red fill) | `PinInput` `composite/pin-input/pin-input` `variant="asterisk" length={6} value secure error errorMessage autoFocus` | b-pin: Figma py12 gap8 centered + helptext row Body/XS 12/20 (hidden if no error) = DS (`padding-block: stack-md`, `gap: stack-sm`, centered, message min-height). b-pin-error copy "Mã PIN không chính xác. Bạn còn 6 lần thử". GAP a-pin-*: Figma row left-aligned (`items-start`), 36h, no padding-block; a-pin-mismatch error "Mã PIN không trùng khớp, vui lòng thử lại" left-aligned; DS centers row+message and adds 12 padding-block. |
| OTP boxes (6 x ~48, radius ~8, focused cell cyan border + caret) (a-otp-*) | `PinInput variant="box" length={6} autoFocus value` (try `boxAppearance="payment"`) | Verify size/radius/focus color with harness. "Gửi lại mã OTP (128s)" = disabled text action: `TextButton size={24} textRole="title" disabled` (disabled-foreground). |
| `[VSP] informMessage` secondary filled sub-primary, radius 14, px14 py12, wrapper py16, no icon, "Lưu ý " + bullet list Body/S (a-pin-*) | `InformMessage` `composite/inform-message/inform-message` `hierarchy="secondary" icon={null} body={<>Lưu ý <ul>…</ul></>}` | Default presentation "control"; check radius 14; the 16 outer padding is screen layout. Bullets must match Figma text exactly (incl. "123456. 987654,hoặc các dãy lập như 111111, 222222"). |
| `[VSP] informMessage` with 2 rows on sub-primary r16 (a-success, a-success-note): `face-id` 24 + "Dùng sinh trắc học thiết bị thay mã PIN Smart OTP" (Title/XS-Subtle 14 medium) + `toogle` 39x24; `information-circle` 24 + "Lưu ý về Smart OTP" + `iconSwapS/chevronRight` 20 | No single DS match. Compose in `_ui` from `ItemListItem` (`composite/item-list/item-list`) `prefix={<Icon icon={FaceIdIcon}/>} label suffix={<PaymentToggle/>}` and `prefix={<Icon icon={InformationCircleIcon}/>} label showChevron` on a sub-primary card | GAP: InformMessage has no trailing toggle/chevron. Toggle = `Toggle`/`PaymentToggle` `base/toggle/toggle` (off). |
| `[VSP] itemList` below informMessage (a-pin-mismatch/reconfirm) | `ItemListItem` | Under the keyboard (y≥584 vs keyboard top 486) -> not visible, omit. |
| `[VSP] Section v2` (slot wrapper px22, gap 12/24); `🔒Base/Section title` "Nguồn thanh toán" + `[VSP]button/Text` "Xem tất cả" (b-confirm) | `Section` `composite/section/section` `title actionLabel="Xem tất cả"` (or `PaymentSection`) | Section title Title/S-Subtle 16 medium foreground-secondary; action 16 semibold brand. |
| `[VSP] bottomSheet` + `_[VSP] sheetHeader` full: grabber 8, nav 36, `[VSP] sheetIcon` xmark 24 left, title "Lưu ý" Title/M 18 center, top radius 28, bg primary-muted, overlay blur 5 (a-note-sheet) | `BottomSheet` `composite/bottom-sheet/bottom-sheet` `open header={<SheetHeader type="full" title="Lưu ý" leftIcon="close"/>} footer={<FixedBottom showHomeIndicator><Button>Đóng</Button></FixedBottom>}` in ReadOnlyPreviewContext; `SheetHeader` from `composite/sheet-header/sheet-header` | Slot px22 py16, bullet list Body/S. The a-note-sheet ref is sheet + overlay only (no screen behind). |
| `[VSP] bottomSheet` PIN (b-pin-*): sheetHeader xmark only, `square-lock-01` 40 + "Nhập mã PIN Smart OTP" Title/M 20/24, pinAsterisk, `[Content] PIN` row, custom keypad | `BottomSheet` + `SheetHeader type="full" leftIcon="close"` + `Icon icon={SquareLock01Icon}` 40 (hugeicon — not core-wallet's 3D lock) + `Text variant="titleM"` + `PinInput` + row + `Keyboard variant="payment"` | GAP: label Title/M at 20px in Figma vs GSM `titleM` 18. Sheet bg Figma `primrary-evaluated` = white. |
| `[VSP] Button/Brand` secondary 32 "Hiện mã PIN" (px12 py6 r12, surfaceneutral fill, Title/XS) | `Button variant="secondary" size="32"` | Same as core-wallet `SmartPinSheet`. |
| `[VSP]button/Text` 24 "Quên mã PIN?" / "Xem tất cả" (Title/S 16 semibold, brand) | `PaymentTextButton size="24"` `base/text-button/text-button` | GAP: PaymentTextButton = `foreground-brand-secondary` (gsm-cyan-650) vs Figma `foreground/brand` (gsm-cyan-500 #2dccd3); `TextButton` has no brand variant (primary = black, secondary = info blue). |
| `[VSP] dialog` type Icon: overlay blur 5, container px16, card r28 (`--card`) bg primary-muted, content pt20 px24 pb8 gap16, `[VSP] Slot Popup` 36x32.25, title Title/M 20/24, desc Body/S, footer pt16 pb20 px22, `[VSP]buttonGroup` vertical primary 48 + secondary 48 (b-locked-dialog Error "Cài đặt lại"/"Để sau"; b-system-dialog & b-reactivate-dialog Verify shield "Kích hoạt ngay"/"Quay lại") | `Dialog` `composite/dialog/dialog` `open type="icon" iconType="error"` (or `"verify"`) `title description primaryLabel secondaryLabel layout="vertical"` in ReadOnlyPreviewContext | `SlotPopup` (`base/slot-popup/slot-popup`) has exact Figma error/verify paths (36 x 32.25). Secondary button = overlay-btn fill. b-locked copy: "Bạn đã nhập sai PIN quá số lần cho phép" / "Bạn đã nhập sai mã PIN 7 lần. Vui lòng cài đặt PIN mới để tiếp tục." |
| Result hero: `Image` 120x120 3D lock + `title + des` (Title/L center + Body/M center; gap 8 a-entry, 10 success/failed) + `details` card (sub-primary r16 px14 py12, 3 x `Line` 32h with `security-check` 20 + Body/S) (a-entry, a-sotp-home, a-success*, a-failed) | Compose in `_ui` from `Text variant="titleL"` + `Text variant="bodyM"` (center) + exported illustration + `Icon` `SecurityCheckIcon` | GAP: `FeedbackState`/`WalletFeedbackState variant="status"` differs (visual->text `stack-lg` 16 vs 32, title->desc `inline-xs` 4 vs 8/10, illustration 200 vs 120) -> can't use it. Illustrations: export from Figma (`lock-1234.png` exists; success/failed variants still to export). `security-check` is a filled green glyph: check `base/icons-solid`, else export. |
| `Proto Soft OTP` code card: white r14, digits Heading/M 32/40 -1 gap 8, `OTP Progress` 158x6 (secondary track, brand bar, r8); animated variant 2px brand border blur 1 (b-sotp-code/animated/error) | No DS component. Compose in `_ui` from `Text variant="headingM"` + token-styled divs (track `background-surface-secondary`, fill `background-contextual-progress-active` (gsm → gsm-cyan-500), `--vp-radius-8`) | Record DS gap (no OTP code display / countdown bar). `Option2` hero (390x246 circuit bg exported as PNG @2x + 120 lock at top 44): export from Figma. |
| Payment confirm (b-confirm, b-faceid): `[Component] Transfer Card` (merchant 44 + `{Tên Merchant}` Title/S + tertiary subtitle; `[VSP] divider` dash; `[VSP] specialTextField` "100.000" Heading/XL 48/56 + "đ" Title/L opacity .2; helptext "Miễn phí giao dịch" 12/20 success); note "KIEU MANH HUY chuyen tien" + `edit-02` 16; `[List] Method Card Horizontal`; "Thời hạn thanh toán 25/05/2026 16:30" with `clock-01` 16 solid brand | `AmountHero`/`AmountInput readOnly` (`composite/payment-amount/payment-amount`), `Divider lineStyle="dash"` (`base/divider/divider`), `PaymentNoteAction text onEdit` (`composite/payment-note/payment-note`), `MethodCards` (`composite/payment-sources/payment-sources`), `Icon` Clock01 + `Text` | Card r20 + drop shadow 0 8 20 #00000014 (check `Card`/`PayBill`). Bank logos + merchant 3D icon = image assets (export). |
| `iOS Face ID` overlay (bezel 150x150 at top 6, green Face ID symbol) (b-faceid) | `BiometricHud` `composite/screen/biometric-surface` | DS HUD 132x132 vs 150 -> record if harness differs; else export Figma node 40026645:251731 (iOS system element). |
| iOS system alert "Face Not Recognized / Try again / Try Face ID Again / Cancel" over dark overlay + payment bottom sheet (b-face-fail-1/2) | No DS component (iOS system UI): export `Alert` node 40026645:251744; sheet behind = `BottomSheet` + payment parts (`PayBill`, `MethodCards`, `FixedBottom`) | Sheet behind is mostly hidden by the dark overlay. |
| `[Screen] Face authen` (b-face-capture): close X top-left, "Chụp ảnh khuôn mặt" Title/L center, subtitle Body/S, oval photo frame green 4px, caption "Vui lòng giữ trong giây lát", home indicator | `Header icon="close"` + `Text` + `BiometricAlignmentFrame photo` (`composite/screen/biometric-surface`) + `HomeIndicatorBar` (`composite/screen/screen`) | DS frame border `--border-tertiary` vs Figma green oval -> record if different. Face photo: export. |
| `Home Indicator` 139x5 r100 | `FixedBottom showHomeIndicator` / `HomeIndicatorBar` | |
| Icons `ic.arrowLeft`, `xmark`, `face-id`, `information-circle`, `iconSwapS/chevronRight`, `edit-02`, `clock-01`, `checkmark-circle-02`, `square-lock-01`, `security-check`, `bank`, `iconSwapS/add` | `Icon icon={…Icon}` (`@hugeicons/core-free-icons`) or DS glyphs `ChevronLeft`/`ChevronRight`/`X`/`Info` | Hugeicons only; header back/close come from `Header`. |

### Kit replacement
- `_ui/button.tsx` -> `Button` / `FixedBottom`; `_ui/fixed-bottom.tsx` -> `FixedBottom showHomeIndicator`; `_ui/status-bar.tsx` -> `Header`/`StatusBar` (keep only a 44px `statusChrome` composition if the 44/54 gap is accepted); `_ui/hero.tsx` stays as an `_ui` composition of DS `Text` + `Icon` (FeedbackState doesn't fit). `_ui/gsm.css`: keep only `.gsm-root` frame sizing; drop hardcoded hex/type kit.
