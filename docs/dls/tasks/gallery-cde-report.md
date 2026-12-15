# Gallery C / D / E report

Added 66 blocks and navigation entries (139 rendered cells, 29 Missing cells). All 98 base/composite directories now have a unique block ID and matching navigation link. Existing gallery examples remain in place; the OTP Phone cell now uses its real children API.

## Validation

- Server rendering through React succeeded: 98 blocks, 98 unique IDs, every directory represented and every navigation target present. CSS/assets were stubbed for this structural check; this does not certify browser layout or client effects.
- TypeScript: no errors in `app/(core)/component-gallery/page.tsx`. The repository-wide command still reports pre-existing errors elsewhere (including VAS `"tv"` ServiceId and package contract mismatches).
- Requested Playwright check attempted using `require("playwright")` resolved from `/Users/huykieu/Documents/vsp-ui/prototype/package.json`, `channel: "chrome"`. Chrome exited during launch with SIGABRT / EPERM; no page loaded. Next could not listen on either `0.0.0.0:3366` or `127.0.0.1:3366` (EPERM). Therefore **0 browser page errors is unverified**.
- No components, tokens or screens changed. No commit or push.

## Source and coverage limitations

The requested combination of “render every supported prop/state” and “copy props/content from a real screen call site” cannot be fully satisfied for unused exports. These blocks explicitly show contract/evidence Notes rather than fabricated UI. **This is a coverage limitation, not a claim that the code lacks those variants.**

Blocks without a compatible screen-backed rendering: `icons-home`, `icons-navigation`, `icons-solid`, `input-caret`, `text`, `breadcrumb`, `chart`, `command`, `dropdown-menu`, `figma-embed`, `funding-summary`, `onboarding`, `pagination`, `popover`, `preview-context`, `receipt-header`, `receipt-status`, `scroll-area`, `service-grid`, `sidebar`, `sonner`, `table`, `template-form`, `template-result`, `tip`, `top-nav-bar`, `uploader`, `icon`.

Each component’s `spec.json` and `usage.md` was read, and JSX consumers were searched in both `app/` and `apps/`. Same-name local implementations are not treated as package consumers. Where a source uses a prototype adapter, only canonical supported props are retained; differences are recorded below. Dynamic branches use their existing fixture data; transaction/navigation callbacks are inert so review never navigates, transacts or calls alert(). Labels describe the render; source locations identify the original live callback.

Gallery-only `PhonePreview` uses the existing `ReadOnlyPreviewContext` for open bottom sheets/dialogs/tooltips. Fixed descendants are contained by a 390px transformed phone. Sheet uses its actual portal with an anchored gallery container and nonmodal/focus-suppressed review props; Chrome positioning remains unverified.

Some host components own CSS and slots outside the extracted package. Gallery cells retain copied classes where present. Wallet panel styles are imported for GlassSurface; omitted larger screen composition is not represented as a new variant.

## Per-component cells

### icons-home

Contract: `packages/design-system/components/base/icons-home/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### icons-navigation

Contract: `packages/design-system/components/base/icons-navigation/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 3 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=stroke — Không có call site màn hình để sao chép trạng thái này.
- state=solid — Không có call site màn hình để sao chép trạng thái này.

### icons-solid

Contract: `packages/design-system/components/base/icons-solid/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### input

Contract: `packages/design-system/components/base/input/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 5 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<Input aria-label="Hỏi VinClub AI" placeholder="Bạn muốn VinClub giúp gì hôm nay?" value="" onChange={() =>` | `app/(vinclub)/vinclub-dualsurface/ai-chat.tsx:89` |
| 2. `<Input type="tel" autoComplete="tel" value="" onChange={() =>` | `apps/vinclub/components/vinclub/shopping-journey.tsx:113` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=focus-visible — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=file — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### input-caret

Contract: `packages/design-system/components/base/input-caret/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 4 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=empty — Không có call site màn hình để sao chép trạng thái này.
- state=value — Không có call site màn hình để sao chép trạng thái này.
- state=multiline — Không có call site màn hình để sao chép trạng thái này.

### text

Contract: `packages/design-system/components/base/text/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 168 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=headingXl — Không có call site màn hình để sao chép trạng thái này.
- state=headingL — Không có call site màn hình để sao chép trạng thái này.
- state=headingM — Không có call site màn hình để sao chép trạng thái này.
- state=titleXl — Không có call site màn hình để sao chép trạng thái này.
- state=titleL — Không có call site màn hình để sao chép trạng thái này.
- state=titleM — Không có call site màn hình để sao chép trạng thái này.
- state=titleMSubtle — Không có call site màn hình để sao chép trạng thái này.
- state=titleS — Không có call site màn hình để sao chép trạng thái này.
- state=titleSSubtle — Không có call site màn hình để sao chép trạng thái này.
- state=titleXs — Không có call site màn hình để sao chép trạng thái này.
- state=titleXsSubtle — Không có call site màn hình để sao chép trạng thái này.
- state=bodyL — Không có call site màn hình để sao chép trạng thái này.
- state=bodyM — Không có call site màn hình để sao chép trạng thái này.
- state=bodyS — Không có call site màn hình để sao chép trạng thái này.
- state=bodyXs — Không có call site màn hình để sao chép trạng thái này.
- state=captionM — Không có call site màn hình để sao chép trạng thái này.
- state=captionMSubtle — Không có call site màn hình để sao chép trạng thái này.
- state=caption2xs — Không có call site màn hình để sao chép trạng thái này.
- state=captionS — Không có call site màn hình để sao chép trạng thái này.
- state=captionLCaps — Không có call site màn hình để sao chép trạng thái này.
- state=captionMCaps — Không có call site màn hình để sao chép trạng thái này.
- state=captionSCaps — Không có call site màn hình để sao chép trạng thái này.
- state=captionSCapsDot — Không có call site màn hình để sao chép trạng thái này.
- variant="headingXl" — contract hỗ trợ; không tự tạo call site.
- variant="headingL" — contract hỗ trợ; không tự tạo call site.
- variant="headingM" — contract hỗ trợ; không tự tạo call site.
- variant="titleXl" — contract hỗ trợ; không tự tạo call site.
- variant="titleL" — contract hỗ trợ; không tự tạo call site.
- variant="titleM" — contract hỗ trợ; không tự tạo call site.
- variant="titleMSubtle" — contract hỗ trợ; không tự tạo call site.
- variant="titleS" — contract hỗ trợ; không tự tạo call site.
- variant="titleSSubtle" — contract hỗ trợ; không tự tạo call site.
- variant="titleXs" — contract hỗ trợ; không tự tạo call site.
- variant="titleXsSubtle" — contract hỗ trợ; không tự tạo call site.
- variant="bodyL" — contract hỗ trợ; không tự tạo call site.
- variant="bodyM" — contract hỗ trợ; không tự tạo call site.
- variant="bodyS" — contract hỗ trợ; không tự tạo call site.
- variant="bodyXs" — contract hỗ trợ; không tự tạo call site.
- variant="captionM" — contract hỗ trợ; không tự tạo call site.
- variant="captionMSubtle" — contract hỗ trợ; không tự tạo call site.
- variant="caption2xs" — contract hỗ trợ; không tự tạo call site.
- variant="captionS" — contract hỗ trợ; không tự tạo call site.
- variant="captionLCaps" — contract hỗ trợ; không tự tạo call site.
- variant="captionMCaps" — contract hỗ trợ; không tự tạo call site.
- variant="captionSCaps" — contract hỗ trợ; không tự tạo call site.
- variant="captionSCapsDot" — contract hỗ trợ; không tự tạo call site.
- color="buttonPrimaryBackground" — contract hỗ trợ; không tự tạo call site.
- color="buttonPrimaryForeground" — contract hỗ trợ; không tự tạo call site.
- color="foregroundPrimary" — contract hỗ trợ; không tự tạo call site.
- color="foregroundSecondary" — contract hỗ trợ; không tự tạo call site.
- color="foregroundTertiary" — contract hỗ trợ; không tự tạo call site.
- color="foregroundInverse" — contract hỗ trợ; không tự tạo call site.
- color="foregroundBrand" — contract hỗ trợ; không tự tạo call site.
- color="foregroundBrandSecondary" — contract hỗ trợ; không tự tạo call site.
- color="foregroundInfo" — contract hỗ trợ; không tự tạo call site.
- color="foregroundWarning" — contract hỗ trợ; không tự tạo call site.
- color="foregroundDanger" — contract hỗ trợ; không tự tạo call site.
- color="foregroundSuccess" — contract hỗ trợ; không tự tạo call site.
- color="foregroundWhite" — contract hỗ trợ; không tự tạo call site.
- color="foregroundBlack" — contract hỗ trợ; không tự tạo call site.
- color="foregroundNative" — contract hỗ trợ; không tự tạo call site.
- color="foregroundOnBrand" — contract hỗ trợ; không tự tạo call site.
- color="foregroundSuccessOnInverse" — contract hỗ trợ; không tự tạo call site.
- color="foregroundCaret" — contract hỗ trợ; không tự tạo call site.
- color="foregroundPlaceholder" — contract hỗ trợ; không tự tạo call site.
- color="foregroundHint" — contract hỗ trợ; không tự tạo call site.
- color="foregroundAmountTotal" — contract hỗ trợ; không tự tạo call site.
- color="backgroundSurfacePrimary" — contract hỗ trợ; không tự tạo call site.
- color="backgroundSurfacePrimaryMuted" — contract hỗ trợ; không tự tạo call site.
- color="backgroundSurfacePrimraryEvaluated" — contract hỗ trợ; không tự tạo call site.
- color="backgroundSurfaceSubPrimary" — contract hỗ trợ; không tự tạo call site.
- color="backgroundSurfaceSecondary" — contract hỗ trợ; không tự tạo call site.
- color="backgroundSurfaceTertiary" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBrand" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBrandSubtle" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBrandSecondary" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBrandSsecondarySubtle" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBrandPressed" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualInfo" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualInfoPressed" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualWarning" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualDanger" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualSuccess" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBrandSubtleAlt" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualInfoSubtle" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualWarningSubtle" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualDangerSubtle" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualSuccessSubtle" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualInverse" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualWhite" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualBlack" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualOverlay" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualOverlayEvaluated" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualOverlayBtn" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualProgressActive" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualOverlayStrong" — contract hỗ trợ; không tự tạo call site.
- color="backgroundContextualGlass" — contract hỗ trợ; không tự tạo call site.
- color="borderBoldPrimary" — contract hỗ trợ; không tự tạo call site.
- color="borderPrimary" — contract hỗ trợ; không tự tạo call site.
- color="borderSecondary" — contract hỗ trợ; không tự tạo call site.
- color="borderTertiary" — contract hỗ trợ; không tự tạo call site.
- color="borderOnsurface" — contract hỗ trợ; không tự tạo call site.
- color="borderBrand" — contract hỗ trợ; không tự tạo call site.
- color="borderBrandSecondary" — contract hỗ trợ; không tự tạo call site.
- color="borderInfo" — contract hỗ trợ; không tự tạo call site.
- color="borderWarning" — contract hỗ trợ; không tự tạo call site.
- color="borderDanger" — contract hỗ trợ; không tự tạo call site.
- color="borderSuccess" — contract hỗ trợ; không tự tạo call site.
- color="borderGlass" — contract hỗ trợ; không tự tạo call site.
- color="borderFocusRing" — contract hỗ trợ; không tự tạo call site.
- color="borderDangerSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundLime" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundIndigo" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundRose" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundCyan" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundGreen" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundPurple" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundOrange" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundTeal" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundYellow" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundFuchsia" — contract hỗ trợ; không tự tạo call site.
- color="decorForegroundBlue" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundLimeSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundIndigoSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundRoseSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundCyanSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundGreenSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundPurpleSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundOrangeSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundTealSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundYellowSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundFuchsiaSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundBlueSubtle" — contract hỗ trợ; không tự tạo call site.
- color="decorBackgroundBlueSubtle2" — contract hỗ trợ; không tự tạo call site.
- color="disabledForeground" — contract hỗ trợ; không tự tạo call site.
- color="disabledBackground" — contract hỗ trợ; không tự tạo call site.
- color="disabledBorder" — contract hỗ trợ; không tự tạo call site.
- color="componentBackgroundToast" — contract hỗ trợ; không tự tạo call site.
- color="componentBackgroundIsland" — contract hỗ trợ; không tự tạo call site.
- color="componentBackgroundSearch" — contract hỗ trợ; không tự tạo call site.
- color="componentBackgroundSecondaryBtn" — contract hỗ trợ; không tự tạo call site.
- color="componentBackgroundMaskerTop" — contract hỗ trợ; không tự tạo call site.
- color="componentBackgroundMaskerBot" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentBackground" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentForeground" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentShaderA" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentShaderB" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentShaderC" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentShaderD" — contract hỗ trợ; không tự tạo call site.
- color="headerPaymentFoil" — contract hỗ trợ; không tự tạo call site.
- color="cardReceiveShaderA" — contract hỗ trợ; không tự tạo call site.
- color="cardReceiveShaderB" — contract hỗ trợ; không tự tạo call site.
- color="cardReceiveShaderC" — contract hỗ trợ; không tự tạo call site.
- color="cardReceiveShaderD" — contract hỗ trợ; không tự tạo call site.
- color="bankCardAccentTechcombank" — contract hỗ trợ; không tự tạo call site.
- color="bankCardAccentVietcombank" — contract hỗ trợ; không tự tạo call site.
- color="bankCardAccentBidv" — contract hỗ trợ; không tự tạo call site.
- color="bankCardAccentVietinbank" — contract hỗ trợ; không tự tạo call site.
- color="bankCardAccentMb" — contract hỗ trợ; không tự tạo call site.
- color="bankCardAccentLpbank" — contract hỗ trợ; không tự tạo call site.
- color="buttonPrimaryDropShadowColor" — contract hỗ trợ; không tự tạo call site.
- color="buttonPrimaryInnerShadowColor" — contract hỗ trợ; không tự tạo call site.
- color="buttonPrimaryBorderColor" — contract hỗ trợ; không tự tạo call site.
- color="buttonSecondaryBorderColor" — contract hỗ trợ; không tự tạo call site.
- color="buttonSecondaryBackground" — contract hỗ trợ; không tự tạo call site.
- color="buttonSecondaryForeground" — contract hỗ trợ; không tự tạo call site.
- color="buttonSecondaryOutline" — contract hỗ trợ; không tự tạo call site.

### bank-link-content

Contract: `packages/design-system/components/composite/bank-link-content/spec.json`; usage: sibling `usage.md`.

5 rendered / 0 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `default` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:221` |
| 2. `AutomaticBankLinkCard (default)` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:221` |
| 3. `bank="Techcombank" · bankLogo size=26 · otherBankLogo size=26 · action` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:204` |
| 4. `bank="VPBank" · account="**** 45" · logo size=44 · action` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:363` |
| 5. `bank="VPBank" · account="**** 87" · logo size=44 · action` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:363` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=automatic-benefits — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=otp-steps — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=mismatch-recovery — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=account-summary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### bank-logo

Contract: `packages/design-system/components/composite/bank-logo/spec.json`; usage: sibling `usage.md`.

4 rendered / 0 Missing / 3 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `name="Vietcombank" · size={26}` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:115–122 (bank picker options)` |
| 2. `name="Techcombank" · size={26}` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:115–122 (bank picker options)` |
| 3. `name="VietinBank" · size={26}` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:115–122 (bank picker options)` |
| 4. `name="" · size={26}` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:115–122 (bank picker options)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=known-bank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=fallback-bank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=vietinbank-rotation — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### bottom-sheet

Contract: `packages/design-system/components/composite/bottom-sheet/spec.json`; usage: sibling `usage.md`.

1 rendered / 3 Missing / 7 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<BottomSheet open onClose={() =>` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:202` |

Missing (Figma value / absent canonical API):

- height=Hug content · Slot layout=Horizontal (không có height/Slot layout API)
- height=Max height · Slot layout=Vertical (không có height/Slot layout API)
- height=Max height · Slot layout=Horizontal (không có height/Slot layout API)

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=read-only-preview — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=grabber-hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=header — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=footer — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- Figma: height=Hug content · Slot layout=Vertical — open auto-height, vertical children.

### breadcrumb

Contract: `packages/design-system/components/composite/breadcrumb/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 4 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=link — Không có call site màn hình để sao chép trạng thái này.
- state=current-page — Không có call site màn hình để sao chép trạng thái này.
- state=ellipsis — Không có call site màn hình để sao chép trạng thái này.

### button-group

Contract: `packages/design-system/components/composite/button-group/spec.json`; usage: sibling `usage.md`.

9 rendered / 0 Missing / 10 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `primaryLabel="Tiếp tục" · secondaryLabel="Chụp lại" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}` | `app/(core)/driver-care/ekyc/cccd/page.tsx:25` |
| 2. `layout="vertical" · primaryLabel="Quét NFC bằng điện thoại" · secondaryLabel="Xác thực qua ứng dụng VNeID" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}` | `app/(core)/driver-care/ekyc/nfc/page.tsx:29` |
| 3. `layout="vertical" · primaryLabel="Thử lại" · secondaryLabel="Để sau" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}` | `app/(core)/driver-care/ekyc/result/page.tsx:19` |
| 4. `layout="vertical" · primaryLabel="Thực hiện lại" · secondaryLabel="Về Driver Care" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}` | `app/(core)/driver-care/link/result/page.tsx:22` |
| 5. `layout="vertical" · primaryLabel="Tiếp tục" · secondaryLabel="Thử lại" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}` | `app/(core)/driver-care/vay-nhanh/ekyc/_screens.tsx:103` |
| 6. `layout="horizontal" · primaryLabel="Xác nhận" · secondaryLabel="Huỷ" · primaryProps.disabled=false · primaryProps.isLoading=false` | `app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259` |
| 7. `layout="horizontal" · primaryLabel="Xác nhận" · secondaryLabel="Huỷ" · primaryProps.disabled=true · primaryProps.isLoading=false` | `app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259` |
| 8. `layout="horizontal" · primaryLabel="Xác nhận" · secondaryLabel="Huỷ" · primaryProps.disabled=false · primaryProps.isLoading=true` | `app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259` |
| 9. `layout="horizontal" · primaryLabel="Xác nhận" · secondaryLabel="Huỷ" · primaryProps.disabled=true · primaryProps.isLoading=true` | `app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=horizontal — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=vertical — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=auto-stacked — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=secondary-hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=loading — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- layout="horizontal" — contract hỗ trợ; không tự tạo call site.
- layout="vertical" — contract hỗ trợ; không tự tạo call site.
- Figma: layout=Vertical — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: layout=Horizontal — đối chiếu contract; chỉ render khi có call site tương thích.

### card

Contract: `packages/design-system/components/composite/card/spec.json`; usage: sibling `usage.md`.

5 rendered / 0 Missing / 12 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `className="rounded-28 border-0 bg-secondary shadow-none px-[22px] py-[24px] gap-[8px]"` | `app/(vinclub)/vinclub-dualsurface/experiences.tsx:123` |
| 2. `aria-hidden="true" · className="ds-bill-deck-back ds-bill-deck-back-far rounded-28 border-0 bg-foreground/10 p-0 shadow-none"` | `app/(vinclub)/vinclub-dualsurface/my-space.tsx:73` |
| 3. `aria-hidden="true" · className="ds-bill-deck-back ds-bill-deck-back-near rounded-28 border-0 bg-secondary p-0 shadow-none"` | `app/(vinclub)/vinclub-dualsurface/my-space.tsx:73` |
| 4. `className="vrf-membership rounded-28"` | `app/(vinclub)/vinclub-home/refined/page.tsx:79` |
| 5. `className="ur-bill-reminder rounded-14 border-0 shadow-none"` | `app/(vinclub)/vinclub-home/utilities-redesign/utilities-redesign.tsx:117` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=primary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=secondary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=bordered — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=interactive — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=media — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=footer — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- tone="primary" — contract hỗ trợ; không tự tạo call site.
- tone="secondary" — contract hỗ trợ; không tự tạo call site.
- padding="md" — contract hỗ trợ; không tự tạo call site.
- padding="lg" — contract hỗ trợ; không tự tạo call site.
- padding="none" — contract hỗ trợ; không tự tạo call site.

### chart

Contract: `packages/design-system/components/composite/chart/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 17 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=no-color-config — Không có call site màn hình để sao chép trạng thái này.
- state=color-config — Không có call site màn hình để sao chép trạng thái này.
- state=tooltip-inactive — Không có call site màn hình để sao chép trạng thái này.
- state=tooltip-empty — Không có call site màn hình để sao chép trạng thái này.
- state=tooltip-active — Không có call site màn hình để sao chép trạng thái này.
- state=dot — Không có call site màn hình để sao chép trạng thái này.
- state=line — Không có call site màn hình để sao chép trạng thái này.
- state=dashed — Không có call site màn hình để sao chép trạng thái này.
- state=label-hidden — Không có call site màn hình để sao chép trạng thái này.
- state=indicator-hidden — Không có call site màn hình để sao chép trạng thái này.
- state=legend-empty — Không có call site màn hình để sao chép trạng thái này.
- state=legend-top — Không có call site màn hình để sao chép trạng thái này.
- state=legend-bottom — Không có call site màn hình để sao chép trạng thái này.
- indicator="line" — contract hỗ trợ; không tự tạo call site.
- indicator="dot" — contract hỗ trợ; không tự tạo call site.
- indicator="dashed" — contract hỗ trợ; không tự tạo call site.

### command

Contract: `packages/design-system/components/composite/command/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 7 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.
- state=dialog-closed — Không có call site màn hình để sao chép trạng thái này.
- state=dialog-open — Không có call site màn hình để sao chép trạng thái này.
- state=empty — Không có call site màn hình để sao chép trạng thái này.
- state=selected — Không có call site màn hình để sao chép trạng thái này.
- state=disabled — Không có call site màn hình để sao chép trạng thái này.

### dialog

Contract: `packages/design-system/components/composite/dialog/spec.json`; usage: sibling `usage.md`.

3 rendered / 4 Missing / 12 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `open=true · type="default" · title · description · primaryLabel · secondaryLabel` | `app/(core)/(vsp)/cash-loan/external/bo-sung/bo-sung-form.tsx:458` |
| 2. `open=true · type="icon" · title · description · primaryLabel` | `app/(core)/(vsp)/cash-loan/external/quan-ly/qr-screen.tsx:136 (iconType unsupported)` |
| 3. `open=true · type="image" · image · title · description · primaryLabel="Tiếp tục" · secondaryLabel="Bỏ qua"` | `app/(core)/(vsp)/core-wallet/flows/_recipient-screens.tsx:205 (CONTACT_COPY :83)` |

Missing (Figma value / absent canonical API):

- slot-popup type=Warning (package không có iconType / semantic popup glyph)
- slot-popup type=Error (package không có iconType / semantic popup glyph)
- slot-popup type=Info (package không có iconType / semantic popup glyph)
- slot-popup type=Verify (package không có iconType / semantic popup glyph)

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=read-only-preview — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=icon — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=image — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- type="default" — contract hỗ trợ; không tự tạo call site.
- type="icon" — contract hỗ trợ; không tự tạo call site.
- type="image" — contract hỗ trợ; không tự tạo call site.
- Figma: type=Icon — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: type=Image — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: type=default — đối chiếu contract; chỉ render khi có call site tương thích.

### dropdown-menu

Contract: `packages/design-system/components/composite/dropdown-menu/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 11 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=closed — Không có call site màn hình để sao chép trạng thái này.
- state=open — Không có call site màn hình để sao chép trạng thái này.
- state=highlighted — Không có call site màn hình để sao chép trạng thái này.
- state=checked — Không có call site màn hình để sao chép trạng thái này.
- state=unchecked — Không có call site màn hình để sao chép trạng thái này.
- state=disabled — Không có call site màn hình để sao chép trạng thái này.
- state=destructive — Không có call site màn hình để sao chép trạng thái này.
- state=submenu-open — Không có call site màn hình để sao chép trạng thái này.
- variant="default" — contract hỗ trợ; không tự tạo call site.
- variant="destructive" — contract hỗ trợ; không tự tạo call site.

### earn-benefits

Contract: `packages/design-system/components/composite/earn-benefits/spec.json`; usage: sibling `usage.md`.

8 rendered / 0 Missing / 11 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `current=getEarnBenefit("base") · onPress` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:87` |
| 2. `open=true · current=base · levels=EARN_BENEFITS · upgrade=getEarnUpgrade("base")` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:171` |
| 3. `current=getEarnBenefit("companion") · onPress` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:87` |
| 4. `open=true · current=companion · levels=EARN_BENEFITS · upgrade=getEarnUpgrade("companion")` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:171` |
| 5. `current=getEarnBenefit("priority") · onPress` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:87` |
| 6. `open=true · current=priority · levels=EARN_BENEFITS · upgrade=getEarnUpgrade("priority")` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:171` |
| 7. `current=getEarnBenefit("privilege") · onPress` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:87` |
| 8. `open=true · current=privilege · levels=EARN_BENEFITS · upgrade=getEarnUpgrade("privilege")` | `app/(core)/(vsp)/sinhloi/dashboard/page.tsx:171` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=summary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=sheet-closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=sheet-open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=next-rank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=highest-rank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=conditions-present — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=conditions-empty — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=condition-met — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=condition-unmet — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disclosure-closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disclosure-open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### earn-pig

Contract: `packages/design-system/components/composite/earn-pig/spec.json`; usage: sibling `usage.md`.

4 rendered / 0 Missing / 2 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `size={79}` | `app/(core)/(vsp)/sinhloi/activate/page.tsx:56` |
| 2. `size={112}` | `app/(core)/driver-care/activate/wallet-unpack/WalletUnpackWelcome.tsx:106` |
| 3. `size={79}` | `app/(core)/(vsp)/sinhloi/activate/page.tsx:56` |
| 4. `size={112}` | `app/(core)/driver-care/activate/wallet-unpack/WalletUnpackWelcome.tsx:106` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=animated — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=reduced-motion — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### empty-visual

Contract: `packages/design-system/components/composite/empty-visual/spec.json`; usage: sibling `usage.md`.

17 rendered / 0 Missing / 19 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `kind="search"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 2. `kind="bank-unlinked"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 3. `kind="bills-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 4. `kind="contacts-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 5. `kind="history-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 6. `kind="contracts-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 7. `kind="vouchers-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 8. `kind="phones-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 9. `kind="products-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 10. `kind="packages-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 11. `kind="dues-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 12. `kind="pending-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 13. `kind="events-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 14. `kind="tickets-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 15. `kind="notifications-empty"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 16. `kind="load-error"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |
| 17. `kind="link-invalid"` | `app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=custom-size — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- kind="search" — contract hỗ trợ; không tự tạo call site.
- kind="bank-unlinked" — contract hỗ trợ; không tự tạo call site.
- kind="bills-empty" — contract hỗ trợ; không tự tạo call site.
- kind="contacts-empty" — contract hỗ trợ; không tự tạo call site.
- kind="history-empty" — contract hỗ trợ; không tự tạo call site.
- kind="contracts-empty" — contract hỗ trợ; không tự tạo call site.
- kind="vouchers-empty" — contract hỗ trợ; không tự tạo call site.
- kind="phones-empty" — contract hỗ trợ; không tự tạo call site.
- kind="products-empty" — contract hỗ trợ; không tự tạo call site.
- kind="packages-empty" — contract hỗ trợ; không tự tạo call site.
- kind="dues-empty" — contract hỗ trợ; không tự tạo call site.
- kind="pending-empty" — contract hỗ trợ; không tự tạo call site.
- kind="events-empty" — contract hỗ trợ; không tự tạo call site.
- kind="tickets-empty" — contract hỗ trợ; không tự tạo call site.
- kind="notifications-empty" — contract hỗ trợ; không tự tạo call site.
- kind="load-error" — contract hỗ trợ; không tự tạo call site.
- kind="link-invalid" — contract hỗ trợ; không tự tạo call site.

### feedback-state

Contract: `packages/design-system/components/composite/feedback-state/spec.json`; usage: sibling `usage.md`.

4 rendered / 2 Missing / 13 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `title="Không tìm thấy bước này"` | `app/(core)/driver-care/activate/flow.tsx:256` |
| 2. `title="Không tìm thấy chương trình" · description="Chương trình này không còn trong danh sách." · actionLabel="Về trang chủ" · acti` | `app/(core)/driver-care/opt/h4/programs/[id]/page.tsx:21` |
| 3. `title="Không tìm thấy voucher" · description="Voucher này không còn trong danh sách ưu đãi." · actionLabel="Về trang chủ" · acti` | `app/(core)/driver-care/opt/h4/voucher/[id]/page.tsx:82` |
| 4. `title="Không tìm thấy quyền lợi" · description="Quyền lợi này không còn trong danh sách." · actionLabel="Về trang chủ" · acti` | `app/(core)/driver-care/opt/h4/welfare/[id]/page.tsx:29` |

Missing (Figma value / absent canonical API):

- onboarding Property 1=Layout 1 (không có Figma layout API)
- onboarding Property 1=Layout 2 (không có Figma layout API)

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=block — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=screen — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=illustration — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=semantic-empty — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=text-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=button-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=no-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- size="block" — contract hỗ trợ; không tự tạo call site.
- size="screen" — contract hỗ trợ; không tự tạo call site.
- actionHierarchy="primary" — contract hỗ trợ; không tự tạo call site.
- actionHierarchy="secondary" — contract hỗ trợ; không tự tạo call site.
- actionVariant="button" — contract hỗ trợ; không tự tạo call site.
- actionVariant="text" — contract hỗ trợ; không tự tạo call site.

### figma-embed

Contract: `packages/design-system/components/composite/figma-embed/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### funding-summary

Contract: `packages/design-system/components/composite/funding-summary/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 5 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=balance-only — Không có call site màn hình để sao chép trạng thái này.
- state=yield-row — Không có call site màn hình để sao chép trạng thái này.
- state=enabled — Không có call site màn hình để sao chép trạng thái này.
- state=disabled — Không có call site màn hình để sao chép trạng thái này.

### glass-bar

Contract: `packages/design-system/components/composite/glass-bar/spec.json`; usage: sibling `usage.md`.

3 rendered / 0 Missing / 15 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `activeItem="home" · items · onItemChange` | `app/(core)/(vsp)/driver-home/_concepts.tsx:97–100` |
| 2. `activeItem="history" · items · onItemChange` | `app/(core)/(vsp)/driver-home/_concepts.tsx:97–100` |
| 3. `activeItem="account" · items · onItemChange` | `app/(core)/(vsp)/driver-home/_concepts.tsx:97–100` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=selected — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=unselected — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=main-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=reserve-action-space — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=floating — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=safe-area — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=preview-home — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=focus-visible — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- homeIndicator=true — contract hỗ trợ; không tự tạo call site.
- homeIndicator=false — contract hỗ trợ; không tự tạo call site.
- homeIndicator="auto" — contract hỗ trợ; không tự tạo call site.
- Figma: Has main item=True — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Has main item=False — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Auto layout=Fill — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Auto layout=Hug — đối chiếu contract; chỉ render khi có call site tương thích.

### glass-surface

Contract: `packages/design-system/components/composite/glass-surface/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 1 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<GlassSurface className="v15-wallet-card" role="tabpanel" aria-label="Tài khoản VPoint">` | `apps/vinclub/dls/react/wallet-panel.tsx:22–25 (vpoint branch)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### history-transaction-row

Contract: `packages/design-system/components/composite/history-transaction-row/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 7 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `t=MONTHS[0].rows[0]` | `app/(core)/(vsp)/cash-loan/external/quan-ly/history-screen.tsx:91 (row :26–43)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=success — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=pending — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=failed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=incoming — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=v2-art — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=ride-art — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=custom-glyph — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### image-frame

Contract: `packages/design-system/components/composite/image-frame/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 10 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `src=park.image · alt=park.name · ratio="wide" · className="rounded-28"` | `app/(vinclub)/vinclub-home/experience/partner/native.tsx:258; partner/data.ts:46` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=square — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=wide — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=tall — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=loading — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=loaded — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=fallback — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=error — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- ratio="square" — contract hỗ trợ; không tự tạo call site.
- ratio="wide" — contract hỗ trợ; không tự tạo call site.
- ratio="tall" — contract hỗ trợ; không tự tạo call site.

### inform-message

Contract: `packages/design-system/components/composite/inform-message/spec.json`; usage: sibling `usage.md`.

6 rendered / 3 Missing / 6 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `hierarchy="secondary" · body="Chỉ hiện ngân hàng hỗ trợ liên kết với VinClub. Tài khoản phải đứng tên bạn để bảo vệ giao dịch."` | `app/(core)/driver-care/activate/vinclub-flow.tsx:125` |
| 2. `hierarchy="secondary" · body="Điểm thay đổi: cập nhật tên thương hiệu VinPay trong điều khoản và nội dung đồng ý chia sẻ dữ liệu."` | `app/(core)/driver-care/activate/vinclub-flow.tsx:161` |
| 3. `hierarchy="primary" · icon={<Info />} · body="Thông tin này được dùng để liên hệ chỉ khi khoản vay gặp vấn đề cần giải quyết. Dữ liệu được bảo mật theo quy định."` | `app/(core)/driver-care/vay-nhanh/bo-sung-2/_form.tsx:233` |
| 4. `body="Email và số điện thoại dùng để đăng nhập và liên kết thương hiệu nên không thể thay đổi."` | `app/(vinclub)/vinclub-home/visual-10/gold-profile.tsx:134` |
| 5. `body="Do you know and trust the payee? Never transfer money to someone claiming your account is unsafe."` | `app/(vinpay)/ui-templates/revolut/screens.tsx:36` |
| 6. `hierarchy="primary" · icon · body` | `app/(core)/(vsp)/cash-loan/external/bo-sung/bo-sung-form.tsx:343` |

Missing (Figma value / absent canonical API):

- hierarchy=Warning
- hierarchy=Success
- hierarchy=Error

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=primary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=secondary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=icon — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- hierarchy="primary" — contract hỗ trợ; không tự tạo call site.
- hierarchy="secondary" — contract hỗ trợ; không tự tạo call site.

### keyboard

Contract: `packages/design-system/components/composite/keyboard/spec.json`; usage: sibling `usage.md`.

1 rendered / 17 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<Keyboard onPress={() =>` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:420 (KeypadIOS alias)` |

Missing (Figma value / absent canonical API):

- type=Letters · Home indicator=False · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Letters · Home indicator=True · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Letters · Home indicator=Custom · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Numbers · Home indicator=True · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Numbers · Home indicator=Custom · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=keyboardBody · Home indicator=False · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=keyboardBody · Home indicator=True · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=keyboardBody · Home indicator=Custom · theme=Light (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Letters · Home indicator=False · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Letters · Home indicator=True · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Letters · Home indicator=Custom · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Numbers · Home indicator=False · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Numbers · Home indicator=True · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=Numbers · Home indicator=Custom · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=keyboardBody · Home indicator=False · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=keyboardBody · Home indicator=True · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)
- type=keyboardBody · Home indicator=Custom · theme=Dark (Keyboard chỉ alias KeypadIOS, không có các trục này)

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=pressed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=delete — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=blank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### linked-account-card

Contract: `packages/design-system/components/composite/linked-account-card/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `bank="Techcombank" · label="Tài khoản Techcombank" · value="****8910" · pending=false · onMenu` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:443` |
| 2. `bank="Techcombank" · label="Tài khoản Techcombank" · value="****8910" · pending=true · onMenu` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:443` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=pending-unlink — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=menu-present — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=menu-absent — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### linked-bank-picker

Contract: `packages/design-system/components/composite/linked-bank-picker/spec.json`; usage: sibling `usage.md`.

3 rendered / 0 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `searching=false · search · options · onPick` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:131` |
| 2. `searching=true · search · options · onPick` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:131` |
| 3. `searching=true · options=[] · feedback` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:131` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=popular-and-other — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=searching — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=feedback — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disabled-bank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### onboarding

Contract: `packages/design-system/components/composite/onboarding/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### pagination

Contract: `packages/design-system/components/composite/pagination/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 7 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=active — Không có call site màn hình để sao chép trạng thái này.
- state=inactive — Không có call site màn hình để sao chép trạng thái này.
- state=focus-visible — Không có call site màn hình để sao chép trạng thái này.
- Figma: position=Begin — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: position=Middle — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: position=End — đối chiếu contract; chỉ render khi có call site tương thích.

### pay-bill

Contract: `packages/design-system/components/composite/pay-bill/spec.json`; usage: sibling `usage.md`.

3 rendered / 0 Missing / 7 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `rows · total · state="shown" · invalid=false · details` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:315 (rows/total :261–268)` |
| 2. `rows · total · state="loading" · invalid=false · details` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:315 (rows/total :261–268)` |
| 3. `rows · total · state="hidden" · invalid=false · details` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:315 (rows/total :261–268)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=shown — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=loading — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state="shown" — contract hỗ trợ; không tự tạo call site.
- state="loading" — contract hỗ trợ; không tự tạo call site.
- state="hidden" — contract hỗ trợ; không tự tạo call site.

### payment-amount

Contract: `packages/design-system/components/composite/payment-amount/spec.json`; usage: sibling `usage.md`.

8 rendered / 0 Missing / 13 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `inlineLabel=true · amountSize="default" · label="Số tiền" · value="" · unit="đ" · invalid=false` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 2. `inlineLabel=true · amountSize="default" · label="Số tiền" · value="500.000" · unit="đ" · invalid=false` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 3. `inlineLabel=true · amountSize="total" · label="Số tiền" · value="" · unit="đ" · invalid=false` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 4. `inlineLabel=true · amountSize="total" · label="Số tiền" · value="500.000" · unit="đ" · invalid=false` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 5. `inlineLabel=true · amountSize="default" · label="Số tiền" · value="" · unit="đ" · invalid=true` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 6. `inlineLabel=true · amountSize="default" · label="Số tiền" · value="500.000" · unit="đ" · invalid=true` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 7. `inlineLabel=true · amountSize="total" · label="Số tiền" · value="" · unit="đ" · invalid=true` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |
| 8. `inlineLabel=true · amountSize="total" · label="Số tiền" · value="500.000" · unit="đ" · invalid=true` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:296` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=empty — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=filled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=read-only — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=inline-label — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=start — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=end — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=total — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- align="start" — contract hỗ trợ; không tự tạo call site.
- align="end" — contract hỗ trợ; không tự tạo call site.
- amountSize="default" — contract hỗ trợ; không tự tạo call site.
- amountSize="total" — contract hỗ trợ; không tự tạo call site.

### payment-note

Contract: `packages/design-system/components/composite/payment-note/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `text="Thanh toan hoa don abc"` | `app/(core)/(vsp)/core-wallet/_screen.tsx:108–110; _parts.tsx:263 (NoteButton implementation)` |
| 2. `text="Thanh toan hoa don abc" · onEdit` | `app/(core)/(vsp)/core-wallet/_screen.tsx:108–110; _parts.tsx:263 (NoteButton implementation)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=empty — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=text — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=editable — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=read-only — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### payment-parts

Contract: `packages/design-system/components/composite/payment-parts/spec.json`; usage: sibling `usage.md`.

9 rendered / 0 Missing / 12 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `options=SOURCES · selectedId="vsmart" · mode="all" · invalid=false · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 2. `options=SOURCES · selectedId="vsmart" · mode="all" · invalid=true · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 3. `options=SOURCES · selectedId="vsmart" · mode="single" · invalid=false · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 4. `options=SOURCES · selectedId="vsmart" · mode="single" · invalid=true · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 5. `rows · total · state="shown" · invalid=false · details` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:315 (rows/total :261–268)` |
| 6. `rows · total · state="loading" · invalid=false · details` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:315 (rows/total :261–268)` |
| 7. `rows · total · state="hidden" · invalid=false · details` | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:315 (rows/total :261–268)` |
| 8. `text="Thanh toan hoa don abc"` | `app/(core)/(vsp)/core-wallet/_screen.tsx:108–110; _parts.tsx:263 (NoteButton implementation)` |
| 9. `text="Thanh toan hoa don abc" · onEdit` | `app/(core)/(vsp)/core-wallet/_screen.tsx:108–110; _parts.tsx:263 (NoteButton implementation)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=note — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=sources-all — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=sources-single — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=source-invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=bill-shown — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=bill-loading — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=bill-hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- mode="all" — contract hỗ trợ; không tự tạo call site.
- mode="single" — contract hỗ trợ; không tự tạo call site.
- state="shown" — contract hỗ trợ; không tự tạo call site.
- state="loading" — contract hỗ trợ; không tự tạo call site.
- state="hidden" — contract hỗ trợ; không tự tạo call site.

### payment-sources

Contract: `packages/design-system/components/composite/payment-sources/spec.json`; usage: sibling `usage.md`.

4 rendered / 0 Missing / 7 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `options=SOURCES · selectedId="vsmart" · mode="all" · invalid=false · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 2. `options=SOURCES · selectedId="vsmart" · mode="all" · invalid=true · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 3. `options=SOURCES · selectedId="vsmart" · mode="single" · invalid=false · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |
| 4. `options=SOURCES · selectedId="vsmart" · mode="single" · invalid=true · onSelect/onSeeAll/onAddLink` | `app/(core)/(vsp)/core-wallet/_screen.tsx:154 (SOURCES :54); flows/_ui.tsx:132 (mode/invalid)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=all — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=single — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=selected — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- mode="all" — contract hỗ trợ; không tự tạo call site.
- mode="single" — contract hỗ trợ; không tự tạo call site.

### popover

Contract: `packages/design-system/components/composite/popover/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 10 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=closed — Không có call site màn hình để sao chép trạng thái này.
- state=open — Không có call site màn hình để sao chép trạng thái này.
- state=top — Không có call site màn hình để sao chép trạng thái này.
- state=right — Không có call site màn hình để sao chép trạng thái này.
- state=bottom — Không có call site màn hình để sao chép trạng thái này.
- state=left — Không có call site màn hình để sao chép trạng thái này.
- align="start" — contract hỗ trợ; không tự tạo call site.
- align="center" — contract hỗ trợ; không tự tạo call site.
- align="end" — contract hỗ trợ; không tự tạo call site.

### preview-context

Contract: `packages/design-system/components/composite/preview-context/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 3 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=normal — Không có call site màn hình để sao chép trạng thái này.
- state=read-only-preview — Không có call site màn hình để sao chép trạng thái này.

### qr-graphic

Contract: `packages/design-system/components/composite/qr-graphic/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 3 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `payload="vsp-design://loan-repay?ref=VSP8NJFBA25235&amount=1000000" · label="Mã QR chuyển khoản 1.000.000đ"` | `app/(core)/(vsp)/cash-loan/external/quan-ly/qr-screen.tsx:101 (constants :29–32)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=before-effect — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=generated — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=theme-regeneration — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### receipt-header

Contract: `packages/design-system/components/composite/receipt-header/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### receipt-status

Contract: `packages/design-system/components/composite/receipt-status/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 7 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=success — Không có call site màn hình để sao chép trạng thái này.
- state=pending — Không có call site màn hình để sao chép trạng thái này.
- state=failed — Không có call site màn hình để sao chép trạng thái này.
- status="success" — contract hỗ trợ; không tự tạo call site.
- status="pending" — contract hỗ trợ; không tự tạo call site.
- status="failed" — contract hỗ trợ; không tự tạo call site.

### screen

Contract: `packages/design-system/components/composite/screen/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 6 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<Screen header={<Header />` | `app/(core)/(vsp)/cash-loan/external/onboarding/ineligible.tsx:19–34 (supported header/content slots)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=safe-top — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=header — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=footer — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=tab-bar — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=scroll — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=static — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### scroll-area

Contract: `packages/design-system/components/composite/scroll-area/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 7 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=vertical — Không có call site màn hình để sao chép trạng thái này.
- state=horizontal — Không có call site màn hình để sao chép trạng thái này.
- state=scrolling — Không có call site màn hình để sao chép trạng thái này.
- state=focus-visible — Không có call site màn hình để sao chép trạng thái này.
- orientation="vertical" — contract hỗ trợ; không tự tạo call site.
- orientation="horizontal" — contract hỗ trợ; không tự tạo call site.

### section

Contract: `packages/design-system/components/composite/section/spec.json`; usage: sibling `usage.md`.

12 rendered / 0 Missing / 14 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `title="PHÁP LÝ"` | `app/(core)/(vsp)/sinhloi/settings/page.tsx:67` |
| 2. `default` | `app/(core)/(vsp)/sinhloi/settings/page.tsx:245` |
| 3. `default` | `app/(vinpay)/ui-templates/design-system/page.tsx:67` |
| 4. `default` | `app/(vinpay)/ui-templates/revolut/screens.tsx:33` |
| 5. `default` | `app/(vinpay)/ui-templates/revolut/screens.tsx:33` |
| 6. `className="flex flex-col gap-[12px]"` | `app/(vinpay)/vinclub/dls/event-screens.tsx:96` |
| 7. `default` | `app/(vinpay)/vinclub/dls/event-screens.tsx:104` |
| 8. `default` | `app/(vinpay)/vinclub/dls/event-screens.tsx:135` |
| 9. `default` | `app/(vinpay)/vinclub/dls/event-screens.tsx:166` |
| 10. `default` | `app/(vinpay)/vinclub/dls/event-screens.tsx:172` |
| 11. `title="Luồng 1"` | `app/(vinpay)/vinclub/exploration/page.tsx:211` |
| 12. `title="Luồng 2"` | `app/(vinpay)/vinclub/exploration/page.tsx:211` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=title — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=no-title — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=vertical — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=horizontal — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=padding-disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- direction="vertical" — contract hỗ trợ; không tự tạo call site.
- direction="horizontal" — contract hỗ trợ; không tự tạo call site.
- Figma: Padding top=True — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Padding top=False — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Padding bottom=True — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Padding bottom=False — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Slot auto layout=Horizontal — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Slot auto layout=Vertical — đối chiếu contract; chỉ render khi có call site tương thích.

### select

Contract: `packages/design-system/components/composite/select/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 13 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<Select value="" onValueChange={() =>` | `app/(core)/driver-care/opt/h4/noxh/dang-ky/page.tsx:51–57` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=highlighted — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=selected — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- size="sm" — contract hỗ trợ; không tự tạo call site.
- size="default" — contract hỗ trợ; không tự tạo call site.
- position="item-aligned" — contract hỗ trợ; không tự tạo call site.
- position="popper" — contract hỗ trợ; không tự tạo call site.
- align="start" — contract hỗ trợ; không tự tạo call site.
- align="center" — contract hỗ trợ; không tự tạo call site.
- align="end" — contract hỗ trợ; không tự tạo call site.

### service-artwork

Contract: `packages/design-system/components/composite/service-artwork/spec.json`; usage: sibling `usage.md`.

4 rendered / 0 Missing / 2 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `name="saving"` | `app/(core)/(vsp)/sinhloi/_history-data.tsx:15` |
| 2. `name="saving" · size={82}` | `app/(core)/(vsp)/sinhloi/intro/earn-onboarding.tsx:71` |
| 3. `name="saving"` | `app/(core)/(vsp)/sinhloi/_history-data.tsx:15` |
| 4. `name="saving" · size={82}` | `app/(core)/(vsp)/sinhloi/intro/earn-onboarding.tsx:71` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=vsp — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=gsm — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### service-grid

Contract: `packages/design-system/components/composite/service-grid/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### service-icon

Contract: `packages/design-system/components/composite/service-icon/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `treatment="outline" · children=SmartPhone01Icon` | `app/(vinpay)/ui-templates/sumeria/vsp/service-glyph.tsx:12 (svc-phone branch)` |
| 2. `treatment="duotone" · children=SmartPhone01Icon` | `app/(vinpay)/ui-templates/sumeria/vsp/service-glyph.tsx:12 (svc-phone branch)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=outline — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=duotone — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- treatment="outline" — contract hỗ trợ; không tự tạo call site.
- treatment="duotone" — contract hỗ trợ; không tự tạo call site.

### sheet

Contract: `packages/design-system/components/composite/sheet/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 11 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `open=true · SheetContent side="bottom" · SheetHeader · SheetTitle · SheetDescription` | `app/(vinclub)/vinclub-dualsurface/payment-home.tsx:55 (heading composition; gallery-only nonmodal focus/position)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=top — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=right — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=bottom — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=left — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=close-hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- side="top" — contract hỗ trợ; không tự tạo call site.
- side="right" — contract hỗ trợ; không tự tạo call site.
- side="bottom" — contract hỗ trợ; không tự tạo call site.
- side="left" — contract hỗ trợ; không tự tạo call site.

### sheet-header

Contract: `packages/design-system/components/composite/sheet-header/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 1 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `className="px-[22px] pt-[24px] pb-[12px]"` | `app/(vinclub)/vinclub-dualsurface/payment-home.tsx:55` |
| 2. `className="px-[22px] pt-[24px] pb-[12px]"` | `app/(vinclub)/vinclub-dualsurface/payment-home.tsx:56` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### sidebar

Contract: `packages/design-system/components/composite/sidebar/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 30 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=desktop — Không có call site màn hình để sao chép trạng thái này.
- state=mobile — Không có call site màn hình để sao chép trạng thái này.
- state=expanded — Không có call site màn hình để sao chép trạng thái này.
- state=collapsed — Không có call site màn hình để sao chép trạng thái này.
- state=offcanvas — Không có call site màn hình để sao chép trạng thái này.
- state=icon — Không có call site màn hình để sao chép trạng thái này.
- state=none — Không có call site màn hình để sao chép trạng thái này.
- state=sidebar — Không có call site màn hình để sao chép trạng thái này.
- state=floating — Không có call site màn hình để sao chép trạng thái này.
- state=inset — Không có call site màn hình để sao chép trạng thái này.
- state=left — Không có call site màn hình để sao chép trạng thái này.
- state=right — Không có call site màn hình để sao chép trạng thái này.
- state=active — Không có call site màn hình để sao chép trạng thái này.
- state=disabled — Không có call site màn hình để sao chép trạng thái này.
- state=skeleton — Không có call site màn hình để sao chép trạng thái này.
- side="left" — contract hỗ trợ; không tự tạo call site.
- side="right" — contract hỗ trợ; không tự tạo call site.
- variant="sidebar" — contract hỗ trợ; không tự tạo call site.
- variant="floating" — contract hỗ trợ; không tự tạo call site.
- variant="inset" — contract hỗ trợ; không tự tạo call site.
- variant="default" — contract hỗ trợ; không tự tạo call site.
- variant="outline" — contract hỗ trợ; không tự tạo call site.
- collapsible="offcanvas" — contract hỗ trợ; không tự tạo call site.
- collapsible="icon" — contract hỗ trợ; không tự tạo call site.
- collapsible="none" — contract hỗ trợ; không tự tạo call site.
- size="default" — contract hỗ trợ; không tự tạo call site.
- size="sm" — contract hỗ trợ; không tự tạo call site.
- size="lg" — contract hỗ trợ; không tự tạo call site.
- size="md" — contract hỗ trợ; không tự tạo call site.

### sonner

Contract: `packages/design-system/components/composite/sonner/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 9 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=system — Không có call site màn hình để sao chép trạng thái này.
- state=light — Không có call site màn hình để sao chép trạng thái này.
- state=dark — Không có call site màn hình để sao chép trạng thái này.
- state=success — Không có call site màn hình để sao chép trạng thái này.
- state=info — Không có call site màn hình để sao chép trạng thái này.
- state=warning — Không có call site màn hình để sao chép trạng thái này.
- state=error — Không có call site màn hình để sao chép trạng thái này.
- state=loading — Không có call site màn hình để sao chép trạng thái này.

### table

Contract: `packages/design-system/components/composite/table/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 6 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.
- state=selected — Không có call site màn hình để sao chép trạng thái này.
- state=expanded — Không có call site màn hình để sao chép trạng thái này.
- state=hover — Không có call site màn hình để sao chép trạng thái này.
- state=checkbox-cell — Không có call site màn hình để sao chép trạng thái này.

### tabs

Contract: `packages/design-system/components/composite/tabs/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 12 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<Tabs value="membership" onValueChange={() =>` | `app/(vinclub)/vinclub-dualsurface/membership.tsx:155–161 (tab strip)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=horizontal — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=vertical — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=line — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=active — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=inactive — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=focus-visible — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- orientation="horizontal" — contract hỗ trợ; không tự tạo call site.
- orientation="vertical" — contract hỗ trợ; không tự tạo call site.
- variant="default" — contract hỗ trợ; không tự tạo call site.
- variant="line" — contract hỗ trợ; không tự tạo call site.

### template-form

Contract: `packages/design-system/components/composite/template-form/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 2 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=default — Không có call site màn hình để sao chép trạng thái này.

### template-result

Contract: `packages/design-system/components/composite/template-result/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 9 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=success — Không có call site màn hình để sao chép trạng thái này.
- state=pending — Không có call site màn hình để sao chép trạng thái này.
- state=failed — Không có call site màn hình để sao chép trạng thái này.
- state=description-present — Không có call site màn hình để sao chép trạng thái này.
- state=secondary-action-present — Không có call site màn hình để sao chép trạng thái này.
- status="success" — contract hỗ trợ; không tự tạo call site.
- status="pending" — contract hỗ trợ; không tự tạo call site.
- status="failed" — contract hỗ trợ; không tự tạo call site.

### terms

Contract: `packages/design-system/components/composite/terms/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 7 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `withCheckbox · checked=false · onChange` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:168 (content :148)` |
| 2. `withCheckbox · checked=true · onChange` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:168 (content :148)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=text — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=checkbox — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=checked — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=unchecked — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=prototype-default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=prototype-fixed-bottom — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=prototype-group — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### tip

Contract: `packages/design-system/components/composite/tip/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 3 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=closed — Không có call site màn hình để sao chép trạng thái này.
- state=open — Không có call site màn hình để sao chép trạng thái này.

### toast-bar

Contract: `packages/design-system/components/composite/toast-bar/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 11 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `type="error" · body · onClose` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:368` |
| 2. `type="success" · body · onClose` | `app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:368` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=error — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=success — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=dismissible — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- type="default" — contract hỗ trợ; không tự tạo call site.
- type="error" — contract hỗ trợ; không tự tạo call site.
- type="success" — contract hỗ trợ; không tự tạo call site.
- Figma: type=Default — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: type=Error — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: type=Success — đối chiếu contract; chỉ render khi có call site tương thích.

### top-nav-bar

Contract: `packages/design-system/components/composite/top-nav-bar/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 4 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=title — Không có call site màn hình để sao chép trạng thái này.
- state=back — Không có call site màn hình để sao chép trạng thái này.
- state=trailing — Không có call site màn hình để sao chép trạng thái này.

### uploader

Contract: `packages/design-system/components/composite/uploader/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 10 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=empty — Không có call site màn hình để sao chép trạng thái này.
- state=preview — Không có call site màn hình để sao chép trạng thái này.
- state=disabled — Không có call site màn hình để sao chép trạng thái này.
- state=dragging — Không có call site màn hình để sao chép trạng thái này.
- state=remove-present — Không có call site màn hình để sao chép trạng thái này.
- Figma: state=Empty — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: state=Uploaded — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Disabled=False — đối chiếu contract; chỉ render khi có call site tương thích.
- Figma: Disabled=True — đối chiếu contract; chỉ render khi có call site tương thích.

### visual-artwork

Contract: `packages/design-system/components/composite/visual-artwork/spec.json`; usage: sibling `usage.md`.

2 rendered / 0 Missing / 4 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `asset="illustration--voucher-vinwonders" · size={104}` | `app/(core)/driver-care/activate/vinclub-flow.tsx:151` |
| 2. `asset="illustration--voucher-vinwonders" · size={104}` | `app/(core)/driver-care/activate/vinclub-flow.tsx:151` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=vsp — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=gsm-counterpart-present — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=alt-present — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=decorative — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### wallet-actions

Contract: `packages/design-system/components/composite/wallet-actions/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 1 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `items=VPOINT_ACTIONS · aria-label="Thao tác VPoint"` | `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1421; VPOINT_ACTIONS :259–263` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.

### wallet-asset-card

Contract: `packages/design-system/components/composite/wallet-asset-card/spec.json`; usage: sibling `usage.md`.

1 rendered / 0 Missing / 6 contract/evidence Notes.

| Cell / exact rendered props | Copied call site |
| --- | --- |
| 1. `<WalletAssetCard as="button" className="vh-card vh-card-vpoint" data-member-tier="gold">` | `app/(vinpay)/ui-templates/sumeria/vsp/client.tsx:1392 (V15 content; logo slot documented below)` |

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- state=div — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=button — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=children — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- state=default-content — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host.
- as="div" — contract hỗ trợ; không tự tạo call site.
- as="button" — contract hỗ trợ; không tự tạo call site.

### icon

Contract: `packages/design-system/components/base/icon/spec.json`; usage: sibling `usage.md`.

0 rendered / 0 Missing / 6 contract/evidence Notes.

Notes (source: this component’s spec/usage and the app/apps consumer search; no rendered call site is claimed):

- Named glyphs are already used by the gallery; no JSX consumer of the generic Icon export was found in app/ or apps/.
- Không có call site tương thích trong app/ hoặc apps/; không tạo nội dung mẫu.
- state=glyph — Không có call site màn hình để sao chép trạng thái này.
- state=paths — Không có call site màn hình để sao chép trạng thái này.
- state=empty — Không có call site màn hình để sao chép trạng thái này.
- state=solid — Không có call site màn hình để sao chép trạng thái này.

## Adapter differences retained as evidence gaps

- BottomSheet: screen `height`, `slotLayout`, `title`, `onBack`, `closeIcon`, inline preview and home-indicator APIs differ from the canonical header/footer/grabber composition.
- Dialog: screen `iconType`, layout and `showSecondary` are absent from the canonical contract. The icon sample retains `type="icon"` but cannot display the screen’s semantic warning glyph. The image sample retains its source image and copy.
- InformMessage: canonical hierarchy supports primary/secondary; Warning/Success/Error are Missing despite the prototype accepting those names.
- SheetHeader: the package export is a heading/description wrapper; the full/back/close prototype header API is not passed to it.
- Keyboard is an alias of KeypadIOS: Numbers/Light/no home is the shipped rendering; other Figma keyboard axes have no matching canonical API.
- TextButton: screen children/string size adapters map to canonical label/numeric size for the linked-account summary.
- Screen: package footer differs from the local loan screen bottom slot. Only shared header/content is copied; no footer variant is claimed.
- HistoryTransactionRow, payment note, source cards and bill: values come from the cited existing local adapter fixtures; package renderers preserve only their public presentation.
- Figma supported-but-unused values appear as evidence Notes. A Note is not counted as a rendered variant. Full prop/state render coverage remains incomplete where no real call site is available.
