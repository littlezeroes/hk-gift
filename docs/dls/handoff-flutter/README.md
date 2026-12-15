# VSP DLS → Flutter handoff

This folder is the whole design system, written for an AI or developer who rebuilds it in Flutter. It is generated from the design system's sources (`npm run ds:handoff`); do not edit it by hand.

## Read in this order
1. This file (rules and how to convert).
2. `tokens.json` — every design token with its resolved value per theme and its Flutter name.
3. `components/{id}.md` — one file per component: parts, parameters, states, which token paints which part, spacing, usage rules, relations; `components/{id}.png` shows every variant of the web reference build. Build Base components before the Composites that contain them.

## Themes
Three themes, same token names: `vspLight`, `vspDark`, `greenSm` (the GreenSM brand). Implement each token group as a `ThemeExtension` (`VpColors`, `VpSpace`, `VpType`, `VpRadius`, `VpSize`, `VpShadow`, `VpLayout`, `VpMotion`) with one instance per theme. Values without a theme split (`value.all`) are the same in every theme. Sizes are logical pixels (`px` = Flutter logical pixel). Colours with 8 hex digits carry alpha in the last two digits (`#RRGGBBAA` → `Color(0xAARRGGBB)`).

## Token rules
- Components use only these tokens. Never hard-code a number or colour.
- A token named `x-{component}-{name}` in a component file is a one-off value of that component: make it a private constant inside that widget. Named artwork and device-frame radii are listed by owner under `componentRadii` in `tokens.json` in logical pixels.
- Typography tokens (`type-…`) are one `TextStyle` each (family, size, line height, weight, letter spacing); Flutter `height` = line height ÷ font size.

## How to read a component file
- **Parts** are the pieces of the widget, in visual order. A part marked "Is component" is another DLS component.
- **Tokens by part**: `fill` = background colour · `stroke` / `stroke-width` = border colour / width · `radius`  = corner radius · `min-font-size` = lower bound when fitting text · `text` = text style · `text-color`, `icon-color` · `icon-size`, `size`, `width`, `height`, `min-height`, `min-width` · `padding-inline` (start/end) / `padding-block` (top/bottom) · `gap` = space between the part's children · `shadow` · `opacity` · `motion` = duration/curve of the state change.
- **When** = the state or parameter value in which the entry applies; "default" applies otherwise. Apply the default first, then each matching override.
- **Spacing** lists the gap between two named things and its token.
- Web-only parameters (class names, style, children) are already removed; `on…` callbacks are listed separately.

## Flutter mapping
| Contract | Flutter |
|---|---|
| `fill` | `BoxDecoration.color` |
| `stroke`, `stroke-width` | `Border.all(color:, width:)` |
| `radius` | `BorderRadius.circular`; the design uses smooth (squircle) corners where noticeable — `ContinuousRectangleBorder` or a squircle package |
| `text`, `text-color` | `TextStyle` + `copyWith(color:)` |
| `padding-inline`, `padding-block` | `EdgeInsetsDirectional.symmetric(horizontal:, vertical:)` |
| `gap` | `Row`/`Column` `spacing:` or `SizedBox` |
| `size`, `min-height` | `SizedBox` / `ConstrainedBox` |
| `shadow` | `BoxDecoration.boxShadow` |
| `motion` | `AnimatedContainer(duration:, curve:)` |
| states (pressed, focused, disabled, error…) | `WidgetState` + `WidgetStateProperty`, or explicit parameters |

## Fixed product rules
- **Icons**: Hugeicons only (Flutter package `hugeicons`), as in the Figma DLS — Stroke style by default, Solid for an active or main item. No Material/Cupertino icons in DS components.
- **Money**: always the letter đ attached to the number: `500.000đ` — never `₫`, never a space, never VND. Thousands separated by dots.
- **Language**: copy is Vietnamese; usage rules are written in Vietnamese.
- **Touch target** ≥ 44 logical px (`VpSize.touchTarget`).
- **Glass material** (Glass Bar blur/lens) is not tokenised: reproduce it with `BackdropFilter` visually from the picture.

## Shared rules
- R-no-hardcode — all spacing, colour, type, radius and shadow come from tokens.
- R-tier-dependency — components use Semantic tokens (this file's tokens), never raw values.
- R-spacing-scale — spacing only from the scale.
- R-spacing-proximity — space inside a group ≤ space between groups.
- R-one-primary — at most one primary button per screen.
- R-touch-target — touch target ≥ 44.
- R-icon-set — Hugeicons only.

## Known gaps (read before converting)
- Some token entries use `@…` for a **parameter value** rather than a state (e.g. Button `@compact` = `size: 32`, `@regular` = `size: 40`); infer from the component's parameters and picture.
- **Layout direction** (row vs column, alignment) is not in the contract yet: take it from the picture.
- Behaviour beyond styling (focus order, keyboard, animation choreography) is described only in usage rules where present.

## Components
| Group | Component | Purpose |
|---|---|---|
| Actions | [Button](./components/button.md) | Trigger one user action with consistent intent, size and busy feedback. |
| Actions | [TextButton](./components/text-button.md) | Trigger a lightweight inline action. |
| Actions | [IconButton](./components/icon-button.md) | Trigger an action represented by one icon. |
| Actions | [ButtonGroup](./components/button-group.md) | Arrange primary and secondary actions and stack them when labels do not fit. |
| Actions | [FixedBottom](./components/fixed-bottom.md) | Anchor caller-provided action content to the bottom of a screen. |
| Actions | [GlassBar](./components/glass-bar.md) | Navigate between tabs using the existing glass navigation material. |
| Actions | [WalletActions](./components/wallet-actions.md) | Render wallet shortcuts, the compact VinClub balance action, and the full-width membership CTA. |
| Forms | [TextField](./components/text-field.md) | Enter a labeled value with clear, helper and error feedback. |
| Forms | [SpecialTextField](./components/special-text-field.md) | Enter formatted currency, phone or card digits in the existing amount view. |
| Forms | [PaymentAmount](./components/payment-amount.md) | Render the shipped payment amount field with inline label, fitted digits, unit, caret and existing input behavior. |
| Forms | [TextArea](./components/text-area.md) | Enter multiline text with optional helper and character count. |
| Forms | [SearchBar](./components/search-bar.md) | Enter and clear a search query. |
| Forms | [Dropdown](./components/dropdown.md) | Choose an option from a labeled dropdown field. |
| Forms | [DateField](./components/date-field.md) | Enter a date through the native date picker. |
| Forms | [DateWheel](./components/date-wheel.md) | Pick a date/time by scrolling columns. Figma _Use system 5153:31812 (hour/day/month/year). |
| Forms | [PinInput](./components/pin-input.md) | Enter numeric PIN or OTP digits with the existing cell navigation. |
| Forms | [OtpPhone](./components/otp-phone.md) | Emphasize the destination phone within OTP instructions. |
| Forms | [KeypadIos](./components/keypad-ios.md) | Enter numeric digits through the shared iOS keypad. |
| Forms | [Keyboard](./components/keyboard.md) | Enter digits on the payment keypad or use the system text keyboard for search and payment notes. |
| Forms | [Input](./components/input.md) | Render a native single-line form control. |
| Selections | [PaymentSources](./components/payment-sources.md) | Display selectable funding sources, an optional full-list action and an add-link action. |
| Selections | [Checkbox](./components/checkbox.md) | Select an independent option or a mixed group. |
| Selections | [Radio](./components/radio.md) | Select an option from a mutually exclusive group. |
| Selections | [Toggle](./components/toggle.md) | Switch one setting on or off. |
| Selections | [Chip](./components/chip.md) | Select or dismiss a compact filter. |
| Selections | [SelectBox](./components/select-box.md) | Toggle a card-shaped option with caller-owned content. |
| Navigation | [Tab](./components/tab.md) | Switch controlled standard/compact underline tabs or secondary pills using the core payment presentation. |
| Navigation | [SegmentTab](./components/segment-tab.md) | Switch between existing controlled segmented options. |
| Navigation | [Header](./components/header.md) | Present status, navigation, expanded title, optional search and tabs at the top of a screen. |
| Navigation | [Stepper](./components/stepper.md) | Show read-only progress through a sequence of steps. |
| Feedback | [FeedbackState](./components/feedback-state.md) | Present block or screen feedback with artwork, copy and an optional action. |
| Feedback | [ToastBar](./components/toast-bar.md) | Present a compact status message with optional action and dismiss control. |
| Feedback | [InformMessage](./components/inform-message.md) | Present contextual information and an optional inline action. |
| Feedback | [EmptyVisual](./components/empty-visual.md) | Display decorative artwork selected by semantic empty-state kind. |
| Modals | [Dialog](./components/dialog.md) | Present a modal decision with optional icon or image and an action group. |
| Modals | [SlotPopup](./components/slot-popup.md) | Semantic glyph for the Dialog icon slot. Figma [VSP] Slot Popup 4451:494. |
| Modals | [Tooltip](./components/tooltip.md) | Explain a focused or hovered trigger without changing the flow. |
| Modals | [BottomSheet](./components/bottom-sheet.md) | Present bottom-anchored modal content with optional header, footer and home indicator. |
| Indicator | [Badge](./components/badge.md) | Communicate passive status with Badge or compact label, number and dot BadgeIndicator. |
| Indicator | [Label](./components/label.md) | Display a compact status with a smooth background. |
| Indicator | [Avatar](./components/avatar.md) | Identify a person with an image or fallback. |
| Indicator | [BankLogo](./components/bank-logo.md) | Render the existing issuer SVG or bank glyph with the original VietinBank rotation. |
| Interface elements | [Screen](./components/screen.md) | Arrange the screen header, scrollable content, footer and navigation clearance. |
| Interface elements | [Terms](./components/terms.md) | Render the existing terms text and optional controlled checkbox. |
| Interface elements | [ItemList](./components/item-list.md) | Present labeled rows with optional prefixes, metadata and trailing actions. |
| Interface elements | [Section](./components/section.md) | Group a titled section with an optional trailing action and directional content. |
| Interface elements | [Card](./components/card.md) | Group related content and optional media, heading and actions on a surface. |
| Interface elements | [FundingSummary](./components/funding-summary.md) | Render the existing wallet balance and optional yield toggle row. |
| Interface elements | [PayBill](./components/pay-bill.md) | Display the payment breakdown, optional total and optional details action. |
| Interface elements | [PaymentNote](./components/payment-note.md) | Open the payment note editor and display its saved text or placeholder. |
| Support | [Skeleton](./components/skeleton.md) | Represent content that is still loading. |
| Support | [ImageFrame](./components/image-frame.md) | Display an image with existing aspect, loading, fallback and error states. |
| Support | [QrGraphic](./components/qr-graphic.md) | Render a supplied QR payload or the shipped camera finder and its labelled controls. |
| Support | [Divider](./components/divider.md) | Separate adjacent content groups with an optional label. |
| Support | [ClearIcon](./components/clear-icon.md) | Draw the approved solid field-clear glyph. |
