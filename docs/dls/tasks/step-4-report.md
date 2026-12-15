# Step 4 reference components report

Implemented on `dls-refactor`; no commit or push. Architecture was read in full before editing.
Implementation and contracts are present, but these components are **not certified G1–G5 standard**: browser gates
and pixel parity could not be verified, and the compatibility conflicts below remain explicit.

## Component contracts and implementation

Button, Header and FixedBottom have canonical `.tsx`, `spec.json` and `usage.md` files in their architecture folders.
Existing `components/ui` entry points re-export the canonical implementations; consumers retain their import paths.
Button/Header CSS remains in its scoped original files. No new public component variants or behavior props were added.
Existing HTML compatibility props remain accepted. Root and owned slot annotations are present; direct DLS actions in
FixedBottom receive primary/secondary annotations without adding layout wrappers. Nested/adapter actions remain caller-owned.

### Button: value sources before → after

| Property/state | Before | After (all names have `--vp-` prefix) |
|---|---|---|
| Large inline/block padding | `componentTokens.button.largePaddingHorizontal/Vertical` = 24/12 | `space-button-padding-lg-inline/block` |
| Regular inline/block padding | regular padding numbers = 16/8 | `space-button-padding-md-inline/block` |
| Compact inline/block padding | compact padding numbers = 12/6 | `space-button-padding-sm-inline/block` |
| Large/regular gap | component gap = 6 | `space-inline-sm` |
| Compact gap, label content gap | component gap = 4 | `space-inline-xs` |
| Large/regular/compact icon | component sizes = 22/20/16 | `size-button-icon-lg`, `size-icon-md`, `size-icon-sm` |
| Large/regular spinner | component size = 24 | `size-icon-lg` |
| Compact spinner | component size = 20 | `size-icon-md` |
| Normal pressed inline/block inset | component values = 4/2 | `space-button-press-inline/block` |
| Compact pressed inline inset | component value = 2 | `space-button-press-sm-inline` |
| Primary fill/text | legacy buttonPrimaryBackground/Foreground variables | `color-button-primary-background/foreground` |
| Secondary/surface fill/text | legacy buttonSecondaryBackground/Foreground | `color-button-secondary-background/foreground` |
| Disabled fill/text | legacy disabledBackground/Foreground | `color-disabled-background/foreground` |
| Outlined disabled fill | component constant `#f2f2f4` | `color-button-outlined-disabled-background` |
| Danger primary fill/text | legacy contextualDanger/foregroundWhite | `color-background-contextual-danger`, `color-foreground-white` |
| Danger secondary fill/text | legacy contextualDangerSubtle/foregroundDanger | `color-background-contextual-danger-subtle`, `color-foreground-danger` |
| Primary/secondary radius | unitless legacy metric × 1px | `radius-button-primary/secondary`, including GSM mode |
| Primary/secondary border width | unitless legacy metrics | `size-button-border-primary/secondary`, including GSM mode |
| Primary/secondary border color | legacy primaryBorderColor/secondaryOutline | `color-button-primary-border-color`, `color-button-secondary-outline` |
| Drop and inner effects | arithmetic on legacy metrics and colors | `elevation-button-drop/inner`; GSM effects preserve geometry and alpha |
| Backdrop blur | legacy backdrop metric × half a pixel | `size-button-backdrop-blur` (VP zero, GSM 12) |
| Label font family/size/weight/line/tracking | legacy titleS/titleXs tuples | `type-button-s-*`, `type-button-xs-*`; registered web font faces preserved |
| Spinner track/stroke colors | legacy backgroundSurfacePrimary/foregroundPrimary | `color-background-surface-primary`, `color-foreground-primary` |
| Spinner stroke width | component number = 2 | `size-button-stroke` |
| Focus width/color/offset | literal 2 / legacy foreground / literal 3 | `size-focus-ring`, `color-foreground-primary`, `size-focus-offset` |
| Press duration/easing | component 150ms / ease-out | `motion-button-press-duration/easing` |
| Spin duration/easing | component 1000ms / linear | `motion-button-spin-duration/easing` |
| Explicit light surface | legacy variables rebound by selector | `color-background-contextual-white`, `color-foreground-primary` |
| Max width, min content width, transparent root, border reset | component 100%/0; CSS transparent/0 | allowed neutral literals 100%/0/transparent |
| Smooth background geometry | measured box/radius and legacy metric border | measured box/radius and resolved semantic border width; same squircle algorithm |
| Spinner artwork | dimensionless viewBox/circle/path arithmetic | unchanged dimensionless artwork; rendered dimensions/stroke use tokens |

Default size remains the existing enum value `48`, not a CSS measurement. Prototype null defaults and opt-in motion
modes remain. The old generic utility-to-inline repair helper remains exported solely for the out-of-scope TextButton;
Button no longer uses it to patch call-site spacing/color/type (architecture P5 and §4.4).

Spec: existing primary/secondary/surface, default/danger/outlined, three sizes, loading, pressed, disabled and focus
states; semantic tokens; slot anatomy; gap/padding hierarchy; touch-target and accessible-name requirements.
The compact label intentionally remains 14/20/600, preserving the existing component; the larger labels are 16/24/600.

### Header: value sources before → after

| Property | Before | After (all names have `--vp-` prefix) |
|---|---|---|
| Surface and normal/white/secondary text | host semantic utility aliases | `color-background-surface-primary`, `color-foreground-primary/white/secondary` |
| Status/nav heights | literal 54/56 utility classes | `layout-status-bar/nav-bar` |
| Status inline inset | literal 16 | `space-stack-lg` |
| Status time size/line | literal 17 / unitless single-line | `size-status-time-font` |
| Status time weight | font-semibold | `type-title-s-weight` |
| Status icon gap | literal 6 | `space-header-back-inset` |
| Signal width/height | literal 17/12 SVG dimensions | `size-status-signal-width`, `size-status-glyph-height` |
| WiFi width/height | literal 16/12 SVG dimensions | `size-status-wifi-width`, `size-status-glyph-height` |
| Battery width/height | literal 22/11 | `size-status-battery-width/height` |
| Battery border, padding, inter-part gap | literal 1 | `size-status-battery-stroke` |
| Battery outline/fill radius | radius utility 3 / literal 1.5 | `size-status-battery-radius` / half that semantic dimension |
| Battery cap width/height | literal 1/4 | `size-status-battery-stroke`, `size-status-battery-cap-height` |
| Battery color/opacity | currentColor / 40% | unchanged decorative currentColor and dimensionless opacity |
| Nav back inset | literal 6 | `space-header-back-inset` |
| Nav main inset | literal 22 | `space-screen-inset` |
| Nav item gap | utility gap-2 = 8 | `space-stack-sm` |
| Centered grid minimum side width | literal 44 | `size-touch-target` |
| Nav title frame height | literal 40 | `size-control-md` |
| Close optical adjustment | literal 2 | `space-header-close-offset` |
| Trailing normal/centered/plain adjustments | literals -10/16/6 | `space-header-trailing-offset`, `space-stack-lg`, `space-header-back-inset` |
| Large-title inline inset | literal 22 | `space-screen-inset` |
| Title-description gap and title block bottom | literal 8 | `space-stack-sm` |
| Host title/body typography | host typo-* utilities | `type-title-m/l/xl/xs-subtle-*`, `type-body-m-*` |
| DLS title/body typography | legacy text titleM/L/Xl/XsSubtle/bodyM variables | `type-header-title-m/l/xl/xs-subtle-*`, `type-header-body-m-*` |
| Expanded host title tracking override | literal -0.25 | `type-title-l-letter-spacing` |
| Standalone SearchBar outer inline/block inset | literal 10/8 | `space-header-trailing-offset`, `space-stack-sm` |
| Search outer field/action gap | literal 12 | `space-stack-md` |
| Header SearchBar inset | literal 22 | `space-screen-inset` |
| Search field fill/radius | secondary/full utility aliases | `color-background-surface-secondary`, `radius-chip` |
| Search field leading/trailing/block padding | literal 14/12/8 | `space-header-search-leading`, `space-stack-md`, `space-stack-sm` |
| Search icon/input gap and icon size | literal 12/24 | `space-stack-md`, `size-icon-lg` |
| Search input/placeholder/icon colors | host foreground aliases | `color-foreground-primary/secondary` |
| Search action and tabs | existing TextButton and Tab | unchanged composition of existing base controls |
| Status/search artwork | dimensionless SVG paths/viewBoxes | unchanged artwork geometry |

Spec: all five existing variants, status/navigation toggles, background/text theme, host typography selection,
leading/trailing nodes, expanded title/description, search and tabs. Status is 54, nav 56, expanded title x=22,
gap=8. `large-title-28` remains 28/40/600; `large-title` remains 24/32/600. Large titles stay left-aligned;
normal navigation titles preserve the existing centered layout. Supplied back controls own their 44-square target.

### FixedBottom: value sources before → after

| Property | Before | After (all names have `--vp-` prefix) |
|---|---|---|
| Surface fill | bg-background alias | `color-background-surface-primary` |
| Inline inset | legacy component-fixed-bottom-px-22 + adapter's injected legacy map | `space-screen-inset` |
| Top padding | legacy component-fixed-bottom-pt-12 | `space-stack-md` |
| Bottom clearance | legacy component-fixed-bottom-pb-34 | `layout-home-indicator` |
| Adapter home-indicator margin/frame | literal 16/21 | `space-stack-lg`, `size-home-indicator-frame` |
| Adapter home-indicator width/height | literal 139/5 | `size-home-indicator-width/height` |
| Indicator fill/radius | foreground/full utility aliases | `color-foreground-primary`, `radius-chip` |
| Bottom padding when indicator shown | pb-0 | neutral inline zero owned by the adapter |
| Border, shadow, fixed edges | absent/none and zero offsets | unchanged neutral values |
| Full-width large primary/action gap | caller composition | still caller composition: `size-control-lg`, `space-action-gap` in contract |

Spec: generic action container, caller-owned primary/secondary slots, disabled/loading children, prototype-only
home indicator extension, padding hierarchy and accessible-control requirements. It does not add a new DLS prop,
new layout wrapper, primary action or secondary action. Existing children and their layout remain accepted.

## Added token inventory

Every new semantic entry has a description and references core tokens; brand variants use modes. The following
inventory is generated here from the source diff (not manually edited generated token outputs).

### color.tokens.json

| New source token | Value/reference |
|---|---|
| `palette.shadow-button-drop` | `"#00000008"` |
| `palette.shadow-button-inner` | `"#ffffff1f"` |
| `color.button.outlined-disabled-background` | `"{palette.gsm-grey.0}"; modes {"vp-light":"{palette.gsm-grey.0}","vp-dark":"{palette.gsm-grey.0}","gsm":"{palette.gsm-grey.0}"}` |

### motion.tokens.json

| New source token | Value/reference |
|---|---|
| `duration.150` | `{"value":150,"unit":"ms"}` |
| `duration.1000` | `{"value":1000,"unit":"ms"}` |
| `easing.ease-out` | `[0,0,0.58,1]` |
| `easing.linear` | `[0,0,1,1]` |
| `motion.button-press-duration` | `"{duration.150}"` |
| `motion.button-spin-duration` | `"{duration.1000}"` |
| `motion.button-press-easing` | `"{easing.ease-out}"` |
| `motion.button-spin-easing` | `"{easing.linear}"` |

### shadow.tokens.json

| New source token | Value/reference |
|---|---|
| `shadow.button-drop-flat` | `{"color":"{palette.shadow-button-drop}","offsetX":{"value":0,"unit":"px"},"offsetY":{"value":0,"unit":"px"},"blur":{"value":0,"unit":"px"},"spread":{"value":0,"unit":"px"}}` |
| `shadow.button-drop-gsm` | `{"color":"{palette.shadow-button-drop}","offsetX":{"value":0,"unit":"px"},"offsetY":{"value":1,"unit":"px"},"blur":{"value":1,"unit":"px"},"spread":{"value":-0.5,"unit":"px"}}` |
| `shadow.button-inner-flat` | `{"color":"{palette.shadow-button-inner}","offsetX":{"value":0,"unit":"px"},"offsetY":{"value":0,"unit":"px"},"blur":{"value":0,"unit":"px"},"spread":{"value":0,"unit":"px"}}` |
| `shadow.button-inner-gsm` | `{"color":"{palette.shadow-button-inner}","offsetX":{"value":0,"unit":"px"},"offsetY":{"value":3,"unit":"px"},"blur":{"value":3,"unit":"px"},"spread":{"value":0,"unit":"px"}}` |
| `elevation.button-drop` | `"{shadow.button-drop-flat}"; modes {"vp-light":"{shadow.button-drop-flat}","vp-dark":"{shadow.button-drop-flat}","gsm":"{shadow.button-drop-gsm}"}` |
| `elevation.button-inner` | `"{shadow.button-inner-flat}"; modes {"vp-light":"{shadow.button-inner-flat}","vp-dark":"{shadow.button-inner-flat}","gsm":"{shadow.button-inner-gsm}"}` |

### size.tokens.json

| New source token | Value/reference |
|---|---|
| `size.22` | `{"value":22,"unit":"px"}` |
| `size.button-icon-lg` | `"{size.22}"` |
| `size.2` | `{"value":2,"unit":"px"}` |
| `size.button-stroke` | `"{size.2}"` |
| `size.0` | `{"value":0,"unit":"px"}` |
| `size.button-border-primary` | `"{size.0}"; modes {"vp-light":"{size.0}","vp-dark":"{size.0}","gsm":"{size.1}"}` |
| `size.button-border-secondary` | `"{size.0}"` |
| `size.focus-ring` | `"{size.2}"` |
| `size.3` | `{"value":3,"unit":"px"}` |
| `size.focus-offset` | `"{size.3}"` |
| `size.17` | `{"value":17,"unit":"px"}` |
| `size.status-signal-width` | `"{size.17}"` |
| `size.12` | `{"value":12,"unit":"px"}` |
| `size.status-glyph-height` | `"{size.12}"` |
| `size.status-wifi-width` | `"{size.16}"` |
| `size.status-battery-width` | `"{size.22}"` |
| `size.11` | `{"value":11,"unit":"px"}` |
| `size.status-battery-height` | `"{size.11}"` |
| `size.1` | `{"value":1,"unit":"px"}` |
| `size.status-battery-cap-width` | `"{size.1}"` |
| `size.4` | `{"value":4,"unit":"px"}` |
| `size.status-battery-cap-height` | `"{size.4}"` |
| `size.status-battery-stroke` | `"{size.1}"` |
| `size.139` | `{"value":139,"unit":"px"}` |
| `size.home-indicator-width` | `"{size.139}"` |
| `size.5` | `{"value":5,"unit":"px"}` |
| `size.home-indicator-height` | `"{size.5}"` |
| `size.21` | `{"value":21,"unit":"px"}` |
| `size.home-indicator-frame` | `"{size.21}"` |
| `size.button-backdrop-blur` | `"{size.0}"; modes {"vp-light":"{size.0}","vp-dark":"{size.0}","gsm":"{size.12}"}` |
| `size.status-time-font` | `"{size.17}"` |
| `size.status-battery-radius` | `"{size.3}"` |

### spacing.tokens.json

| New source token | Value/reference |
|---|---|
| `space.button-padding-lg-inline` | `"{space.24}"` |
| `space.button-padding-lg-block` | `"{space.12}"` |
| `space.button-padding-md-inline` | `"{space.16}"` |
| `space.button-padding-md-block` | `"{space.8}"` |
| `space.button-padding-sm-inline` | `"{space.12}"` |
| `space.button-padding-sm-block` | `"{space.6}"` |
| `space.button-press-inline` | `"{space.4}"` |
| `space.button-press-block` | `"{space.2}"` |
| `space.button-press-sm-inline` | `"{space.2}"` |
| `space.header-back-inset` | `"{space.6}"` |
| `space.header-trailing-offset` | `"{space.10}"` |
| `space.header-close-offset` | `"{space.2}"` |
| `space.header-status-inset` | `"{space.16}"` |
| `space.header-search-inset` | `"{space.10}"` |
| `space.header-search-leading` | `"{space.14}"` |

### typography.tokens.json

| New source token | Value/reference |
|---|---|
| `type.button.s` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.16}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.button.xs` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.header.title-m` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.18}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.native-title}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.header.title-xs-subtle` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.header.title-l` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.24}","lineHeight":"{font.line-height.32}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.compact}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.header.title-xl` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.28}","lineHeight":"{font.line-height.40}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.tight}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.header.body-m` | `{"fontFamily":"{font.family.inter-regular}","fontSize":"{font.size.16}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-regular}"}}` |

## Ontology and gates

`ds:ontology` now reads every component spec, every rule JSON, decisions, and all W3C token sources. It validates
specs against the existing JSON Schema, verifies referenced semantic tokens/rules/decisions, rejects duplicate
component IDs and checks each hierarchy inequality in VP light/dark and GSM modes. Output includes component
contracts, used tokens and graph nodes/edges for uses/obeys/decided-by relations. Graph endpoint validation passed:
161 unique nodes, 180 edges. Sorting is deterministic; `--check` compares without writing.

The source already contains two decisions with ID `DS-20261123-07`. Both are retained; graph decision IDs include
scope to avoid collisions. No design decision was invented, removed or rewritten.

- `npm run ds:check`: passed; 61 tests passed, one optional Chromium test skipped.
- `node --test packages/tokens/scripts/*.test.mjs`: passed; 63 passed, one optional Chromium test skipped.
- `npm run tokens:publish` and `npm run ds:ontology`, followed by checks: deterministic generated outputs.
- Source scan: no literal px/hex, `--component-*`, `--vsp-*` or `componentTokens` in the changed component code,
  including the canonical implementations. Dimensionless SVG coordinates, rotations, arithmetic and opacity are
  artwork/geometry rather than token-scaled layout; neutral zeros, percentages and CSS keywords remain.
- Schema and hierarchy validation: all three contracts pass through the ontology generator.
- `tsc --noEmit --incremental false`: repository errors remain in unrelated application/components; no diagnostics
  in the changed Button/Header/FixedBottom implementations or adapters. This is not a passing repository typecheck.
- Browser gates G1/G4, `/component-standards` “Khớp”, Inspector interaction, and onboarding A-* pixel parity:
  **unverified**. Playwright's bundled executable is absent; installed Chrome exits with SIGABRT/EPERM in the
  sandbox. Localhost:3355 also was not reachable. No screenshot/pixel-diff success is claimed.

## Conflicts and scope resolutions

1. **Folder/source conflict:** task says retain source files in `ui/` and add only spec/usage folders;
   architecture §4.1/§9 requires the implementation beside its contract. Architecture wins: canonical `.tsx`
   files live beside spec/usage; original paths are compatibility re-exports. CSS stays at its scoped original path.
2. **Commit conflict:** architecture §10 requests a commit; the explicit user instruction prohibits committing
   or pushing and takes precedence. Existing branch `dls-refactor` was used; no commit or push occurred.
3. **Token sources versus scope:** the task explicitly permits adding missing tier-2 tokens and republishing.
   Source additions and their generated outputs therefore extend its initial scope list. Motion values also needed
   source and deterministic publishing to meet its allowed-literals rule. Added `publish-motion.mjs` reuses the
   existing source/resolution/writer modules rather than duplicating source I/O.
4. **Checks versus frozen scope:** the old spacing test asserted a permanently fixed count of 31 tokens, which
   conflicts with the task's explicit permission to add semantic tokens and architecture §3/§8. The smallest useful
   correction retains every original reference-table assertion and validates all added semantic entries instead.
   The typography test likewise retains its host-reference checks and validates added component web styles while
   allowing more than its original 23 styles. No native platform typography set was reintroduced: these are the
   registered font faces and metrics already used by the web components.
5. **Signed-zero migration bug:** the newly needed zero size primitive exposed aliasing of legacy `-0px` as
   `0px`. To satisfy exact migration parity in §3.4/G5, the shared alias planner now leaves signed zero unmatched.
   This is a narrow supporting-script change outside the initial scope list; existing alias parity tests verify it.
6. **Touch target versus intrinsic compact sizes:** architecture R-touch-target requires at least 44, while
   task explicitly preserves 32/40 sizes and bans behavior/UI changes. Intrinsic sizes remain; specs require caller
   touch-area accommodation and do not assert those controls automatically pass measured G1–G5.
7. **Prescribed FixedBottom composition versus existing API:** task describes an internally owned full-width
   primary, secondary gap and home indicator. Shipped DLS is a generic `children` container, with home indicator
   only in the prototype adapter. Adding that composition or props would violate the task's DS-LOCK and architecture
   §11 UI-preservation requirement. The contract accurately distinguishes container tokens from caller-owned
   action composition; 48/full-width/12 are usage requirements, not invented behavior. Nested actions cannot be
   annotated without traversing arbitrary consumer components, so their slots remain caller-owned.
8. **Label/title shorthand versus existing variants:** task's 16/24 Button label and 28/40 Header title describe
   the large/reference states. Existing compact Button is 14/20 and `large-title` is 24/32. Those variants are
   documented separately and retained rather than changing their size or removing variants.
9. **Call-site repairs versus pixel identity:** architecture P5/§4.4 prohibits screen spacing/color overrides.
   Button's utility-to-inline repair is no longer applied to Button. Existing call sites that depended on that
   repair may differ; they were not edited because screens are outside scope. Pixel identity is therefore not
   certified. Its exported helper remains for the out-of-scope TextButton import.
10. **Inspector recognition versus read-only check pages:** current `token-source.ts` recognizes only `--vsp-*`
    as belonging to the DLS and categorizes direct `--vp-*` as “other”. Architecture §3.2 requires `--vp-*` and §9
    makes check pages read-only; those pages were not modified. The token source is correct, but the existing
    Inspector cannot display every new property as DLS “Token” until its classifier is updated in a separate task.
11. **Generated JSON versus mandatory header:** architecture §7 says every generated file starts with
    `/* GENERATED — do not edit */`, including `ontology.json`. That requirement wins; the output is a header plus
    JSON payload. A strict JSON consumer must strip the first comment before parsing; the graph verification did so.
12. **Architecture sample versus semantic-token rules:** §4.2's illustrative `space-12`/`color-bg-surface` and
    sample `showHomeIndicator` are not copied: §2/§3's semantic-token requirements and the actual locked API govern.

The changed files beyond the initial scope are exactly the canonical implementation files required by §4.1,
token sources/generated outputs, the motion publisher, shared signed-zero alias fix, and the two token-test
extension assertions described above. Existing token `src/` imports, screens, schema, rules, decisions and package
manifests were not edited. G2 scale and hierarchy are checked at source level; G1/G4 and full standard certification
remain outstanding for the reasons listed above.

## Claude verification fixes
- Home indicator bar: radius moved from inline style to `fixed-bottom.module.css` (SmoothCornersProvider rewrote the inline radius to 0).
- Header: removed added `[data-slot=header-heading]` rule (forced Title/L letter-spacing and left-align, broke Title/XL and centred sheet titles); removed Title/L tracking override on `large-title-28`.
- Result: 13 onboarding screens pixel-identical (max diff ≤16) vs before step 4.
- Open: Inspector classifier (`token-source.ts`) still labels `--vp-*` as "other" — next task.
