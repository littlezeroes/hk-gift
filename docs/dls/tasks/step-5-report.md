# Step 5 component migration report

## Batch A · base controls · 2026-11-24

Implemented on `dls-refactor`. No commit or push. Batches B–E were not migrated.
All 16 Batch A controls now have canonical `.tsx`, `spec.json`, and `usage.md` files in
`packages/design-system/components/base/<id>/`. Existing `components/ui/<id>.tsx` files re-export them.
Styles remain scoped in `components/ui/*.css`, following Step 4. Ontology now includes 19 component specs
(the three Step 4 references plus all sixteen Batch A controls).

### Components completed

| Components              | Preserved contract and implementation notes                                                                                                                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| text-button             | Existing 24/20 sizes, primary/secondary, disabled, icons and pressed marker; label no longer depends on the out-of-scope legacy Text implementation. Existing prototype children/string-size mapping retained.                                           |
| icon-button             | Both standalone DLS and prototype implementations migrated; their existing circle artwork/composition remains distinct. Back/close glyphs, compact size, tones and accessible label preserved.                                                           |
| checkbox, radio, toggle | Controlled/uncontrolled state and callbacks preserved. Existing SVG geometry and enlarged touch regions retained; toggle keeps its transition and disabled thumb opacity. Prototype radio still reports false when an already-checked option is clicked. |
| chip                    | Existing filled/outline, sm/md, selected, icon, dismissal and onClick → onPress order preserved. Dismissal stops propagation.                                                                                                                            |
| badge                   | Existing status/dot variants retained; prototype-only BadgeIndicator retains label/number/dot and outline. Legacy variable injection removed.                                                                                                            |
| label                   | Existing appearance aliases, ResizeObserver and squircle background retained. Numeric squircle radius is read from the semantic CSS token.                                                                                                               |
| divider, separator      | Labeled/inset/full divider and Radix separator retained. Prototype solid/dash/big and horizontal/vertical behavior retained; legacy variable injection removed.                                                                                          |
| avatar                  | All six existing exports retained, including Radix loading/fallback, group overlap, badges and size-dependent SVG treatment.                                                                                                                             |
| icon                    | All named glyph exports, path fallback, ColorToken names, explicit overrides and library metadata retained. Legacy color names map to semantic tokens; numeric default stroke reads the generated semantic size token.                                   |
| input-caret, clear-icon | Existing inert mirror, multiline behavior, native caret color, clear hit area, focus treatment and approved solid artwork retained.                                                                                                                      |
| skeleton                | Existing shapes, dimensions, pulse, still and reduced-motion states retained. Prototype shape/null mapping and caller-owned dimensions retained. Radius is in CSS rather than inline.                                                                    |
| tooltip                 | Existing Radix composition, dark/light tones, preview visibility/clamping and motion preserved. Preview measurements read semantic dimensions; live Radix offset props remain unchanged.                                                                 |

Root and owned rendered slots carry `data-slot`; SVG paths remain artwork within their annotated glyph slot.
Radix Provider/Root contexts do not create DOM elements, so their annotations are primitive props, as before.
No wrappers, public variants, props, gestures or keyboard behavior were added.

### Token publishing

All existing source entries were preserved exactly. New entries have descriptions, core references and mode
metadata where required. Existing mode-identical semantic colors were reused. Six additional `color.component.control-*`
semantics preserve host utility colors where host dark/GSM values differ from legacy DLS colors; this avoids
silently changing the appearance during token migration. Palette values were not added or changed.
Generated token/alias outputs and ontology were produced by their publishers, never edited by hand.

Added **88 source tokens** (core plus semantic). Exact inventory follows.

### color.tokens.json · 6 additions

| Source token                                   | Value/reference                                                                                                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `color.component.control-background`           | `{palette.grey.0}; modes vp-light: {palette.grey.0}, vp-dark: {palette.grey.950}, gsm: {palette.grey.0}`           |
| `color.component.control-foreground`           | `{palette.grey.1000}; modes vp-light: {palette.grey.1000}, vp-dark: {palette.grey.25}, gsm: {palette.grey.1000}`   |
| `color.component.control-muted-foreground`     | `{palette.grey.500}; modes vp-light: {palette.grey.500}, vp-dark: {palette.grey.500}, gsm: {palette.gsm-grey.450}` |
| `color.component.control-ring`                 | `{palette.grey.1000}; modes vp-light: {palette.grey.1000}, vp-dark: {palette.grey.0}, gsm: {palette.gsm-cyan.500}` |
| `color.component.control-foreground-secondary` | `{palette.grey.800}; modes vp-light: {palette.grey.800}, vp-dark: {palette.grey.200}, gsm: {palette.grey.800}`     |
| `color.component.control-foreground-danger`    | `{palette.red.500}; modes vp-light: {palette.red.500}, vp-dark: {palette.red.400}, gsm: {palette.gsm-red.500}`     |

### motion.tokens.json · 13 additions

| Source token               | Value/reference        |
| -------------------------- | ---------------------- |
| `duration.200`             | `200ms`                |
| `duration.2000`            | `2000ms`               |
| `easing.ease-in-out`       | `[0.42, 0, 0.58, 1]`   |
| `easing.pulse`             | `[0.4, 0, 0.6, 1]`     |
| `easing.standard`          | `[0.4, 0, 0.2, 1]`     |
| `easing.ease`              | `[0.25, 0.1, 0.25, 1]` |
| `motion.toggle-duration`   | `{duration.200}`       |
| `motion.toggle-easing`     | `{easing.ease-in-out}` |
| `motion.skeleton-duration` | `{duration.2000}`      |
| `motion.skeleton-easing`   | `{easing.pulse}`       |
| `motion.control-duration`  | `{duration.150}`       |
| `motion.control-easing`    | `{easing.standard}`    |
| `motion.tooltip-easing`    | `{easing.ease}`        |

### radius.tokens.json · 7 additions

| Source token                | Value/reference |
| --------------------------- | --------------- |
| `radius.checkbox`           | `{radius.8}`    |
| `radius.label`              | `{radius.6}`    |
| `radius.skeleton-text`      | `{radius.12}`   |
| `radius.skeleton-rect`      | `{radius.12}`   |
| `radius.skeleton-card`      | `{radius.16}`   |
| `radius.tooltip`            | `{radius.6}`    |
| `radius.tooltip-arrow-base` | `{radius.4}`    |

### size.tokens.json · 45 additions

| Source token                    | Value/reference |
| ------------------------------- | --------------- |
| `size.selection`                | `{size.24}`     |
| `size.selection-stroke`         | `{size.1}`      |
| `size.selection-glyph`          | `{size.16}`     |
| `size.39`                       | `39px`          |
| `size.toggle-track`             | `{size.39}`     |
| `size.toggle-thumb`             | `{size.20}`     |
| `size.text-button-lg`           | `{size.24}`     |
| `size.text-button-sm`           | `{size.20}`     |
| `size.28`                       | `28px`          |
| `size.chip-sm`                  | `{size.28}`     |
| `size.36`                       | `36px`          |
| `size.chip-md`                  | `{size.36}`     |
| `size.badge`                    | `{size.22}`     |
| `size.6`                        | `6px`           |
| `size.badge-dot`                | `{size.6}`      |
| `size.badge-indicator`          | `{size.16}`     |
| `size.8`                        | `8px`           |
| `size.badge-indicator-dot`      | `{size.8}`      |
| `size.divider-stroke`           | `{size.1}`      |
| `size.divider-block`            | `{size.4}`      |
| `size.avatar-sm`                | `{size.24}`     |
| `size.avatar-md`                | `{size.32}`     |
| `size.avatar-lg`                | `{size.40}`     |
| `size.avatar-badge-sm`          | `{size.8}`      |
| `size.10`                       | `10px`          |
| `size.avatar-badge-md`          | `{size.10}`     |
| `size.avatar-badge-lg`          | `{size.12}`     |
| `size.icon-stroke-base`         | `{size.3}`      |
| `size.14`                       | `14px`          |
| `size.chip-close`               | `{size.14}`     |
| `size.caret-stroke-base`        | `{size.3}`      |
| `size.skeleton-text`            | `{size.12}`     |
| `size.tooltip-arrow`            | `{size.10}`     |
| `size.349`                      | `349px`         |
| `size.tooltip-preview-max`      | `{size.349}`    |
| `size.120`                      | `120px`         |
| `size.tooltip-preview-top`      | `{size.120}`    |
| `size.220`                      | `220px`         |
| `size.tooltip-preview-right`    | `{size.220}`    |
| `size.100`                      | `100px`         |
| `size.tooltip-preview-offset`   | `{size.100}`    |
| `size.icon-button-circle`       | `{size.36}`     |
| `size.icon-xs`                  | `{size.12}`     |
| `size.icon-button-focus-offset` | `{size.2}`      |
| `size.clear-focus-offset`       | `{size.4}`      |

### spacing.tokens.json · 14 additions

| Source token                 | Value/reference |
| ---------------------------- | --------------- |
| `space.text-button-hit`      | `{space.8}`     |
| `space.icon-button-block`    | `{space.10}`    |
| `space.icon-button-leading`  | `{space.8}`     |
| `space.icon-button-trailing` | `{space.12}`    |
| `space.icon-button-circle`   | `{space.4}`     |
| `space.toggle-inset`         | `{space.2}`     |
| `space.chip-inset`           | `{space.12}`    |
| `space.badge-inset`          | `{space.8}`     |
| `space.divider-inset`        | `{space.16}`    |
| `space.divider-label`        | `{space.8}`     |
| `space.avatar-overlap`       | `{space.8}`     |
| `space.tooltip-inline`       | `{space.12}`    |
| `space.tooltip-block`        | `{space.6}`     |
| `space.clear-hit`            | `{space.14}`    |

### typography.tokens.json · 3 additions

| Source token           | Value/reference                                                                                                                                                                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type.control.label`   | `fontFamily={font.family.inter}; fontSize={font.size.14}; lineHeight={font.line-height.20}; fontWeight={font.weight.medium}; letterSpacing={font.letter-spacing.normal}; modes gsm: {'fontFamily': '{font.family.google-sans-flex}'}`  |
| `type.control.caption` | `fontFamily={font.family.inter}; fontSize={font.size.12}; lineHeight={font.line-height.16}; fontWeight={font.weight.medium}; letterSpacing={font.letter-spacing.normal}; modes gsm: {'fontFamily': '{font.family.google-sans-flex}'}`  |
| `type.divider.label`   | `fontFamily={font.family.inter}; fontSize={font.size.12}; lineHeight={font.line-height.16}; fontWeight={font.weight.regular}; letterSpacing={font.letter-spacing.normal}; modes gsm: {'fontFamily': '{font.family.google-sans-flex}'}` |

### Validation

- `npm run tokens:publish` and `npm run ds:ontology`: passed; 19 specs validate against schema and semantic references.
- `npm run ds:check`: passed; 61 tests passed, one optional Chromium test skipped. This covers deterministic source/output checks, legacy alias parity (including signed zero), and the existing token gates.
- Additional temporary baseline/current React DOM comparison: 153 cases passed for rendered text, accessibility attributes, SVG path artwork, controlled/uncontrolled selections, disabled behavior, chip callback order/dismissal and prototype radio compatibility. Includes Avatar composition, named Icon exports, closed Tooltip composition, and all prototype IconButton back/close, circle/plain, size and tone combinations. This is behavioral/source evidence, not a pixel test; tooltip portal/preview positioning was not browser-tested.
- All 16 owned stylesheets (including shared selection styles and prototype CSS) parse through Lightning CSS. Every literal `var(--vp-*)` reference in those styles resolves in generated CSS; all named migration classes have definitions.
- `tsc --noEmit --incremental false`: repository typecheck remains failing in unrelated application code, `special-text-field.tsx`, and the existing `ui/text.tsx`; no Batch A implementation/adapter diagnostics remain.
- `git diff --check`: passed.
- Browser G1/G4, Inspector rendering and pixel parity: **unverified**. Localhost:3355 is unavailable; the Playwright bundled browser is missing and installed Chrome exits on launch in this sandbox. No full G1–G5 standard certification or screenshot parity is claimed.

### Literals retained and conflicts

1. SVG artwork: Checkbox rectangles/check/mixed paths; Radio circles; ClearIcon path/viewBox; Icon's approved path strings and imported Hugeicons/solid/navigation geometry. Existing 1.7/1.75/2.5 stroke geometry and zero solid strokes remain artwork literals; rendered layout dimensions use semantic tokens. Label's measured box and squircle path remain runtime geometry.
2. Neutral/dimensionless CSS: zero, percentages, currentColor/transparent, positioning/display keywords, z-index, opacity (.4/.5/.7/.8/1), pulse percentages, rotations, scale/fade fractions, and arithmetic factors remain. Caret height/alignment remain font-relative arithmetic (`1em × 1.2`, `1em × -.16`) so inherited input type continues to determine its geometry. Motion durations/curves and scaled dimensions are token-bound.
3. DS-LOCK versus strict prop constraints: existing Skeleton width/height, Icon/IconButton/ClearIcon dimensions, Hugeicons strokes, Tooltip offsets/delays and DOM style/class hooks accept raw caller values. Removing those APIs would violate the explicit lock. They are retained as compatibility APIs and documented; new usage must use the semantic contract. The schema has no string-or-number union, so Skeleton width/height and Icon size describe that union in prose.
4. P5 versus existing compatibility: TextButton retains its existing prototype class-override adapter, and Skeleton retains caller-owned width/height behavior. Removing these would change current screens; no new repair or screen override was introduced. Their existing compatibility is documented instead of claiming complete call-site enforcement.
5. Compact controls versus R-touch-target: existing compact intrinsic sizes remain. Checkbox/Radio/Toggle and TextButton retain their expanded hit regions; callers still own adequate targets for the other compact controls. No accessibility behavior was invented to conceal existing limitations (including Chip's existing non-tabbable close span).
6. Styling versus SmoothCornersProvider: all owned border radii are in CSS. Existing externally supplied style props are passed through for compatibility; no broad typography/alignment selector was introduced. Legacy `-0px` alias handling remains untouched.
7. Scope: Inspector `token-source.ts` still classifies `--vp-*` as “other”, as documented in Step 4. Check pages and Batch B–E implementations were not changed. This migration does not certify the Inspector gate.
8. Architecture §10 asks for a commit; the explicit user instruction prohibits commits/pushes and takes precedence.


## Batch B · inputs · 2026-11-24

Completed Batch B only. No commit or push. Batches C–E and existing Batch A implementations remain unchanged.

### Components completed

All 19 existing TSX entries have a canonical implementation, `spec.json`, and `usage.md`. Their original
`components/ui/` paths re-export the canonical modules. Ontology contains 38 contracts (19 existing plus 19 Batch B).

| Components | Preserved implementation and API |
| --- | --- |
| input | Native type/file/invalid/disabled/focus states and existing DOM props. |
| text-field, text-area | Existing floating labels, error precedence, clear/focus callbacks, preview caret, native refs, multiline resizing and character count. Prototype capture-handler ordering remains intact. |
| special-text-field | Currency/phone/card digit formatting, controlled/uncontrolled values, forced focus, resize/font-ready fitting, native type faces and currency sign/caret geometry. Prototype amount/currencySymbol behavior remains separate. |
| search-bar | Query/clear callbacks, preview caret and disabled/read-only behavior; prototype trailing, measured action, glass and GlassSearchBar composition. Batch C glass material is consumed unchanged. |
| select, dropdown-menu | Every original Radix export, portal, keyboard/focus interaction, selection/checkbox/radio/submenu state, primitive props, offsets and custom slots. Dropdown menu default offset reads generated semantic spacing. |
| select-box | Controlled/uncontrolled selection, prevented clicks, radius compatibility, selected corner and original Figma check asset. |
| dropdown, date-field | Existing outside-click/Escape/select behavior, native date picker, min/max bounds, formatting, helper/error and disabled states. |
| calendar | DayPicker modes, locale/formatters, component/class overrides, focus and ranges. Existing `--cell-size` customization remains; its default references a semantic size. |
| pin-input | Standalone digit input, paste, backspace and arrow behavior. Prototype lengths 4/6/8, box/underline/asterisk, secure mode, autofocus, reset and error-message behavior remain. |
| otp-phone | OtpPhone and OtpDescription exports, masked-phone regex, emphasis and fragment-only output. |
| keypad-ios, keyboard | Numeric/delete callbacks, blank key, lettering and prototype delete glyph. Keyboard remains an alias of KeypadIOS. |
| stepper, segment-tab, tab, tabs | Progress clamping, labeled/numbers states, controlled selection, disabled-option arrow navigation, reduced motion, active-tab scrolling, compact/dot/pill prototype behavior and all Radix tab exports/variants. |

`selection` has no TSX implementation or exported component. Its shared `ui/selection.css` was already migrated in
Batch A and uses semantic tokens. It was inspected and left unchanged; no artificial Selection API or duplicate
ontology contract was introduced.

Owned roots and rendered slots have `data-slot`; Radix context/portal components do not invent DOM wrappers.
Radii remain in CSS. Scoped input rules preserve the original utility ordering, selectors and state precedence.
`input-classes.ts` lets the existing host class merger recognize the owned classes, preserving caller override
behavior. Its utility strings are inert compatibility metadata; component styling comes from semantic CSS.
Legacy variable injection was removed from Batch B adapters. No public variants, props or interactions were added.

### Tokens added

All pre-existing source token entries are unchanged. New semantic entries reference core tokens, include descriptions,
and preserve modes. In particular, native on-brand foreground remains white/black/white rather than inheriting the
primary Button's gold contrast. Generated files were written only through their publishers.

Added **75 source entries** (core plus semantic). Exact inventory follows.

### spacing.tokens.json · 5 additions

| Source token | Reference/value |
| --- | --- |
| `space.input-menu-indent` | `{space.32}` |
| `space.input-amount-inset` | `{space.20}` |
| `space.input-block-inset` | `{space.10}` |
| `space.input-inline-inset` | `{space.14}` |
| `space.input-label-gap` | `{space.2}` |

### color.tokens.json · 5 additions

| Source token | Reference/value |
| --- | --- |
| `palette.shadow-input-soft` | `rgba(0,0,0,0.1)` |
| `palette.shadow-input-faint` | `rgba(0,0,0,0.05)` |
| `color.component.input-shadow-soft` | `{palette.shadow-input-soft}; modes {"vp-light":"{palette.shadow-input-soft}","vp-dark":"{palette.shadow-input-soft}","gsm":"{palette.shadow-input-soft}"}` |
| `color.component.input-shadow-faint` | `{palette.shadow-input-faint}; modes {"vp-light":"{palette.shadow-input-faint}","vp-dark":"{palette.shadow-input-faint}","gsm":"{palette.shadow-input-faint}"}` |
| `color.component.input-on-brand` | `{palette.grey.0}; modes {"vp-light":"{palette.grey.0}","vp-dark":"{palette.grey.1000}","gsm":"{palette.grey.0}"}` |

### typography.tokens.json · 16 additions

| Source token | Reference/value |
| --- | --- |
| `font.size.22` | `22px` |
| `font.line-height.10` | `10px` |
| `font.letter-spacing.key-letter` | `2px` |
| `type.input.text` | `fontFamily={font.family.inter}, fontSize={font.size.14}, lineHeight={font.line-height.20}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.input.base` | `fontFamily={font.family.inter}, fontSize={font.size.16}, lineHeight={font.line-height.24}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.input.caption` | `fontFamily={font.family.inter}, fontSize={font.size.12}, lineHeight={font.line-height.16}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.input.helper` | `fontFamily={font.family.inter}, fontSize={font.size.12}, lineHeight={font.line-height.20}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.input.key-digit` | `fontFamily={font.family.inter}, fontSize={font.size.22}, lineHeight={font.line-height.24}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.input.key-letter` | `fontFamily={font.family.inter}, fontSize={font.size.8}, lineHeight={font.line-height.10}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.key-letter}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.inputnative.heading-xl` | `fontFamily={font.family.inter-semibold}, fontSize={font.size.48}, lineHeight={font.line-height.56}, fontWeight={font.weight.semibold}, letterSpacing={font.letter-spacing.tightest}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.title-l` | `fontFamily={font.family.inter-semibold}, fontSize={font.size.24}, lineHeight={font.line-height.32}, fontWeight={font.weight.semibold}, letterSpacing={font.letter-spacing.compact}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.title-m` | `fontFamily={font.family.inter-semibold}, fontSize={font.size.18}, lineHeight={font.line-height.24}, fontWeight={font.weight.semibold}, letterSpacing={font.letter-spacing.native-title}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.title-xs` | `fontFamily={font.family.inter-semibold}, fontSize={font.size.14}, lineHeight={font.line-height.20}, fontWeight={font.weight.semibold}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.body-m` | `fontFamily={font.family.inter-regular}, fontSize={font.size.16}, lineHeight={font.line-height.24}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-regular}"}}` |
| `type.inputnative.body-xs` | `fontFamily={font.family.inter-regular}, fontSize={font.size.12}, lineHeight={font.line-height.20}, fontWeight={font.weight.regular}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-regular}"}}` |
| `type.inputnative.caption-m` | `fontFamily={font.family.inter-semibold}, fontSize={font.size.12}, lineHeight={font.line-height.20}, fontWeight={font.weight.semibold}, letterSpacing={font.letter-spacing.normal}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |

### radius.tokens.json · 4 additions

| Source token | Reference/value |
| --- | --- |
| `radius.input-key` | `{radius.8}` |
| `radius.input-option` | `{radius.16}` |
| `radius.input-corner` | `{radius.6}` |
| `radius.input-corner-small` | `{radius.4}` |

### size.tokens.json · 37 additions

| Source token | Reference/value |
| --- | --- |
| `size.15` | `15px` |
| `size.18` | `18px` |
| `size.42` | `42px` |
| `size.46` | `46px` |
| `size.58` | `58px` |
| `size.128` | `128px` |
| `size.150` | `150px` |
| `size.210` | `210px` |
| `size.232` | `232px` |
| `size.inputs-stroke` | `{size.1}` |
| `size.inputs-key-inset` | `{size.8}` |
| `size.inputs-small-icon` | `{size.14}` |
| `size.inputs-icon` | `{size.16}` |
| `size.inputs-key-gap` | `{size.6}` |
| `size.inputs-pin-dot` | `{size.18}` |
| `size.inputs-trailing-icon` | `{size.20}` |
| `size.inputs-leading-icon` | `{size.24}` |
| `size.inputs-compact-control` | `{size.32}` |
| `size.inputs-control` | `{size.36}` |
| `size.inputs-focus-stroke` | `{size.2}` |
| `size.inputs-key-caption` | `{size.10}` |
| `size.inputs-pin-caret` | `{size.28}` |
| `size.inputs-underline-cell` | `{size.42}` |
| `size.inputs-key` | `{size.46}` |
| `size.inputs-pin-width` | `{size.48}` |
| `size.inputs-search-dock` | `{size.64}` |
| `size.inputs-field` | `{size.58}` |
| `size.inputs-text-area` | `{size.120}` |
| `size.inputs-select-box` | `{size.150}` |
| `size.inputs-menu-minimum` | `{size.128}` |
| `size.inputs-connector-offset` | `{size.4}` |
| `size.inputs-shadow-blur` | `{size.15}` |
| `size.inputs-focus-halo` | `{size.3}` |
| `size.inputs-stepper-track` | `{size.210}` |
| `size.inputs-segment-track` | `{size.232}` |
| `size.inputs-menu-maximum` | `{size.220}` |
| `size.inputs-pin-height` | `{size.56}` |

### motion.tokens.json · 8 additions

| Source token | Reference/value |
| --- | --- |
| `duration.100` | `100ms` |
| `duration.320` | `320ms` |
| `easing.segment` | `[0.22,1,0.36,1]` |
| `motion.input-control-duration` | `{duration.150}` |
| `motion.input-quick-duration` | `{duration.100}` |
| `motion.input-tab-duration` | `{duration.200}` |
| `motion.input-segment-duration` | `{duration.320}` |
| `motion.input-segment-easing` | `{easing.segment}` |

### Validation

- `tokens:publish`, `ds:ontology`, and `ds:check` pass. Ontology validates 38 contracts and all referenced tokens/rules/decisions; five Batch B spacing hierarchies validate in all modes. The existing token suite reports 61 passed and one optional Chromium test skipped.
- Temporary baseline/current React DOM comparison: 166 cases pass for text, accessibility attributes, rendered classes, existing class-merging behavior and resolved inline styles. Includes native Input, Calendar, prototype PIN variants/lengths and compact/dot/pill tabs. The removed legacy injection style nodes and moved caret radius are explicitly normalized.
- Temporary interaction comparison: seven scenarios pass with explicit expected results: select-box toggle, prevented select-box click, dropdown selection/closure, segmented disabled-option keyboard skip/focus, keypad digit/delete, PIN backspace/arrow focus, and currency/phone/card formatting.
- Source CSS comparison: 1,629 utility declarations and 384 existing stylesheet declarations match after semantic resolution in VP light, VP dark and GSM. Equivalent time/easing/color spelling, full-radius clamping, runtime Calendar cell size and dimensionless scalar calculations are normalized. This checks declaration values, not browser cascade or pixels.
- Owned CSS parses and every literal semantic variable reference resolves. No active legacy/core token reference, `componentTokens`, owned inline radius or arbitrary styling utility remains in Batch B implementations/adapters. The compatibility lookup table retains utility syntax solely to preserve the existing class merger.
- Repository `tsc --noEmit --incremental false` still fails in existing unrelated application code and legacy `ui/text.tsx`; no Batch B implementation/adapter diagnostics remain. This is not a passing repository-wide typecheck.
- `git diff --check` passes.
- Browser G1/G4, screenshot/pixel parity and Inspector certification remain **unverified**: localhost:3355 is unavailable and the Playwright bundled browser executable is missing. Source/DOM checks do not certify pixel identity. The existing Inspector still categorizes `--vp-*` as “other”; check pages were outside scope.

### Literals retained and conflicts

1. **Artwork and geometry:** SelectBox retains the exported check asset's 7.60004 × 6.60004 bounds and 6.2/4.7 offsets. Existing SVG artwork is untouched. Runtime measured widths, canvas text measurements, font-fit ratios, segment count/index, and Radix positioning variables remain runtime geometry.
2. **Neutral/dimensionless values:** zero, percentages, opacity, scale/rotation, z-index, display/position keywords, transparent/currentColor, unitless line height and proportional letter spacing remain. Tailwind `@property` registrations retain neutral initial values and empty fallbacks required for ring/shadow/numeric composition. Tokenizing or removing those framework mechanics would alter CSS behavior.
3. **Off-scale existing spacing:** native Tabs and SegmentTab have 3px padding; underline PIN and amount caret/sign use existing optical offsets. Values are preserved through semantic references/arithmetic. No off-scale core spacing token was added. The strict scale/proximity rules cannot certify these pre-existing layouts without a visible change, which DS-LOCK forbids. For example, the TextField icon gap exceeds its inline padding; that relationship is not falsely declared as passing.
4. **Compatibility APIs:** inherited style/class hooks, numeric Radix offsets, DayPicker customization and prototype-only variants remain accepted as before. The lookup table contains arbitrary utility syntax as merge-group metadata, not styling. Removing those APIs or the lookup would change existing screens. New callers should use the semantic contract.
5. **Dependency tiers:** SegmentTab is a base control, so Tab depends downward; KeypadIOS is composite because it consumes the base Icon. Keyboard is a composite compatibility export of that same function, not a second composition. Folder/tier metadata changes preserve all existing imports and behavior. Radix contexts and native elements keep their original primitive responsibilities.
6. **Scope:** shared `selection.css` already complies, and prototype glass material belongs to Batch C. Neither was rewritten. Inspector/check-page fixes and browser certification remain separate work. No screen or token `src/` import was changed.
7. **Commit instruction:** architecture §10 requests a commit; the user's explicit no-commit/no-push instruction takes precedence.

## Batch C · surfaces & overlays

Implemented on the existing `dls-refactor` branch. No commit or push.

### Components and scope

All 23 requested names have canonical implementation, `spec.json` and `usage.md` under
`packages/design-system/components/composite/`: card, section, item-list, bottom-sheet, sheet, sheet-header,
dialog, popover, toast-bar, sonner, inform-message, feedback-state, glass-bar, glass-surface, scroll-area, screen,
top-nav-bar, button-group, pagination, breadcrumb, table, empty-visual and image-frame.

The 22 existing `components/ui/` entry points remain compatibility exports. SheetHeader was an existing export
inside `sheet.tsx`; it now has its own canonical folder, and the existing Sheet export path still exports it.
No new SheetHeader UI entry point, props, variants or behavior were added. Root and owned anatomy slots are
annotated on rendered elements; virtual Radix roots and Sonner-generated children retain library responsibilities.

All ten matching prototype adapters were migrated: section, item-list, bottom-sheet, dialog, toast-bar,
inform-message, feedback-state, glass-bar, image-frame and button-group. Existing prototype-only mappings remain.
The Home glass renderers also live beside their contracts; `src/react-dom/glass-bar.tsx` and `glass-surface.tsx`
are compatibility exports. Their shared CSS module and the prototype glass fade use semantic variables.

`surfaces.css` preserves the original utility declarations, ordering and state selectors. `surface-classes.ts`
retains the existing class-merging groups. A three-entry addition to the shared Batch B `input-classes.ts` table
recognizes the glass material exported to SearchBar; this is required to preserve SearchBar's existing background,
blur and shadow overrides. No Batch B component implementation or contract was changed.

### Pitfalls

- Owned radius declarations are in CSS, including Card/media, Screen's home indicator and Sonner's radius variable.
- Existing typography/alignment selectors were preserved; no broad heading or slot override was introduced.
- The alias planner and its signed-zero handling were untouched. Existing alias parity tests pass.
- `rounded-14` retains its compiled 16px value through `radius-field`, including InformMessage and ImageFrame.
  Browser computed-style inspection could not run; this mapping is corroborated by the Batch B verification fix
  and the existing Tailwind compiler's declarations, compared in all three modes.
- Label `special` and all Batch A files remain unchanged: black background and `foreground-inverse` white text.
  The distinct prototype glass main action keeps its actual existing on-action colors through mode-aware tokens.

### Added tokens

104 source entries were added: 81 semantic entries and 23 primitives. Every previous token source entry is
structurally unchanged. Semantic entries have descriptions and reference core values; colors include all modes.
Generated outputs were produced only by `tokens:publish` and `ds:ontology`.

The inventory below lists every added entry, including supporting primitives. Typography tuples preserve the
existing metrics; component utilities apply only the original properties. The caption/dialog tracking utilities
use ratios of typography tokens to preserve their proportional em behavior. Half-pixel glass edges and glyph
strokes derive from integer semantic dimensions; no off-scale core spacing token was introduced.

#### spacing.tokens.json · 7 additions

| Source token | Value/reference |
| --- | --- |
| `space.surface-amount-inset` | `{space.20}` |
| `space.surface-feedback-block-inset` | `{space.40}` |
| `space.surface-feedback-text-gap` | `{space.10}` |
| `space.surface-feedback-screen-gap` | `{space.32}` |
| `space.surface-feedback-screen-inset` | `{space.40}` |
| `space.surface-inline-inset` | `{space.14}` |
| `space.surface-block-inset` | `{space.10}` |

#### color.tokens.json · 14 additions

| Source token | Value/reference |
| --- | --- |
| `palette.glass-shadow-faint` | `#0808081a` |
| `palette.glass-shadow-strong` | `#08080833` |
| `color.component.glass-surface` | `{palette.dark-matter.0}; modes {"vp-light":"{palette.dark-matter.0}","vp-dark":"{palette.dark-matter.0}","gsm":"{palette.dark-matter.0}"}` |
| `color.component.glass-ink` | `{palette.grey.1000}; modes {"vp-light":"{palette.grey.1000}","vp-dark":"{palette.grey.1000}","gsm":"{palette.grey.1000}"}` |
| `color.component.glass-muted` | `{palette.grey.500}; modes {"vp-light":"{palette.grey.500}","vp-dark":"{palette.grey.500}","gsm":"{palette.grey.500}"}` |
| `color.component.glass-action` | `{palette.grey.850}; modes {"vp-light":"{palette.grey.850}","vp-dark":"{palette.grey.850}","gsm":"{palette.grey.850}"}` |
| `color.component.glass-shadow-faint` | `{palette.glass-shadow-faint}; modes {"vp-light":"{palette.glass-shadow-faint}","vp-dark":"{palette.glass-shadow-faint}","gsm":"{palette.glass-shadow-faint}"}` |
| `color.component.glass-shadow-strong` | `{palette.glass-shadow-strong}; modes {"vp-light":"{palette.glass-shadow-strong}","vp-dark":"{palette.glass-shadow-strong}","gsm":"{palette.glass-shadow-strong}"}` |
| `color.component.surface-on-action` | `{palette.grey.0}; modes {"vp-light":"{palette.grey.0}","vp-dark":"{palette.grey.1000}","gsm":"{palette.grey.0}"}` |
| `color.component.surface-danger` | `{palette.red.650}; modes {"vp-light":"{palette.red.650}","vp-dark":"{palette.red.250}","gsm":"{palette.gsm-red.500}"}` |
| `color.component.surface-warning` | `{palette.yellow.450}; modes {"vp-light":"{palette.yellow.450}","vp-dark":"{palette.yellow.350}","gsm":"{palette.gsm-orange.500}"}` |
| `color.component.surface-muted` | `{palette.grey.500}; modes {"vp-light":"{palette.grey.500}","vp-dark":"{palette.grey.400}","gsm":"{palette.gsm-grey.450}"}` |
| `color.component.surface-ring` | `{palette.grey.1000}; modes {"vp-light":"{palette.grey.1000}","vp-dark":"{palette.grey.250}","gsm":"{palette.gsm-grey.750}"}` |
| `color.component.surface-action-pressed` | `{palette.grey.950}; modes {"vp-light":"{palette.grey.950}","vp-dark":"{palette.grey.25}","gsm":"{palette.gsm-cyan.650}"}` |

#### typography.tokens.json · 6 additions

| Source token | Value/reference |
| --- | --- |
| `font.letter-spacing.surface-caption` | `0.6px` |
| `font.letter-spacing.surface-dialog` | `-0.1px` |
| `type.surface.title` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.20}","lineHeight":"{font.line-height.32}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.surface.caption` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.12}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.surface-caption}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.surface.measure-title` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.16}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.surface.dialog` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.20}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.surface-dialog}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |

#### radius.tokens.json · 4 additions

| Source token | Value/reference |
| --- | --- |
| `radius.surface-corner-small` | `{radius.4}` |
| `radius.surface-key` | `{radius.8}` |
| `radius.surface-corner` | `{radius.6}` |
| `radius.surface-glass-thumb` | `{radius.24}` |

#### size.tokens.json · 54 additions

| Source token | Value/reference |
| --- | --- |
| `size.25` | `25px` |
| `size.52` | `52px` |
| `size.66` | `66px` |
| `size.80` | `80px` |
| `size.112` | `112px` |
| `size.140` | `140px` |
| `size.160` | `160px` |
| `size.180` | `180px` |
| `size.200` | `200px` |
| `size.288` | `288px` |
| `size.384` | `384px` |
| `size.480` | `480px` |
| `size.790` | `790px` |
| `size.surface-stroke` | `{size.1}` |
| `size.surface-icon` | `{size.16}` |
| `size.surface-leading-icon` | `{size.24}` |
| `size.surface-compact-control` | `{size.32}` |
| `size.surface-dialog-icon` | `{size.36}` |
| `size.surface-dialog-image` | `{size.80}` |
| `size.surface-grabber-height` | `{size.6}` |
| `size.surface-key-inset` | `{size.8}` |
| `size.surface-glass-action` | `{size.46}` |
| `size.surface-scrollbar` | `{size.10}` |
| `size.surface-close-control` | `{size.20}` |
| `size.surface-medium-control` | `{size.40}` |
| `size.surface-touch-control` | `{size.44}` |
| `size.surface-overlay-blur` | `{size.5}` |
| `size.surface-home-area` | `{size.21}` |
| `size.surface-pin-height` | `{size.56}` |
| `size.surface-sheet-maximum` | `{size.790}` |
| `size.surface-popover` | `{size.288}` |
| `size.surface-glass-item` | `{size.66}` |
| `size.surface-home-indicator` | `{size.139}` |
| `size.surface-dialog` | `{size.384}` |
| `size.surface-glass-minimum` | `{size.180}` |
| `size.surface-shadow-blur` | `{size.15}` |
| `size.surface-focus-halo` | `{size.3}` |
| `size.surface-connector-offset` | `{size.4}` |
| `size.surface-focus-stroke` | `{size.2}` |
| `size.surface-shadow-extent` | `{size.25}` |
| `size.surface-small-icon` | `{size.14}` |
| `size.surface-home-width` | `{size.140}` |
| `size.surface-feedback-stroke` | `{size.3}` |
| `size.surface-feedback-illustration` | `{size.200}` |
| `size.surface-feedback-icon` | `{size.64}` |
| `size.surface-empty-visual` | `{size.112}` |
| `size.surface-glass-maximum` | `{size.480}` |
| `size.surface-glass-thumb` | `{size.52}` |
| `size.surface-glass-edge` | `{size.1}` |
| `size.surface-bottom-fade` | `{size.160}` |
| `size.surface-caption` | `{size.12}` |
| `size.surface-key-gap` | `{size.6}` |
| `size.surface-pin-dot` | `{size.18}` |
| `size.surface-search-dock` | `{size.64}` |

#### motion.tokens.json · 19 additions

| Source token | Value/reference |
| --- | --- |
| `duration.220` | `220ms` |
| `duration.300` | `300ms` |
| `duration.500` | `500ms` |
| `duration.210` | `210ms` |
| `easing.sheet-snap` | `[0.2,0.8,0.2,1]` |
| `easing.glass-thumb` | `[0.22,0.8,0.22,1]` |
| `motion.surface-pulse-duration` | `{duration.2000}` |
| `motion.surface-quick-duration` | `{duration.100}` |
| `motion.surface-control-duration` | `{duration.150}` |
| `motion.surface-tab-duration` | `{duration.200}` |
| `motion.surface-sheet-snap-duration` | `{duration.220}` |
| `motion.surface-sheet-snap-easing` | `{easing.sheet-snap}` |
| `motion.surface-glass-thumb-duration` | `{duration.320}` |
| `motion.surface-glass-thumb-easing` | `{easing.glass-thumb}` |
| `motion.surface-pulse-easing` | `{easing.pulse}` |
| `motion.surface-exit-duration` | `{duration.300}` |
| `motion.surface-enter-duration` | `{duration.500}` |
| `motion.surface-animation-easing` | `{easing.ease}` |
| `motion.surface-sheet-dismiss-delay` | `{duration.210}` |

### Validation

- `npm run tokens:publish`, `npm run ds:ontology` and `npm run ds:check` pass. Ontology validates 61 total
  component contracts, including all 23 Batch C contracts. The token suite reports 61 passed, one optional
  Chromium test skipped. Eleven declared Batch C hierarchy inequalities validate in VP light, VP dark and GSM.
- Temporary baseline/current React DOM comparison: **126 cases pass**, including accessibility attributes,
  text, class-merging behavior and resolved inline styles. Covers Card padding/tone/outline/media; Section
  variants; row metadata/disabled states; feedback sizes/actions/artwork; image states; Screen clearance;
  glass tabs/material; primitive families; open read-only dialogs/sheets; all four prototype dialog glyphs;
  prototype inline/overlay hug/max/full/grabber sheets; and SearchBar glass mode with caller overrides.
- Temporary interaction comparison: **seven scenarios pass** with explicit expected results for Card click and
  Enter/Space activation, disabled item rows, toast action/dismiss, pagination selection, glass tab keyboard
  navigation/focus, image fallback/load/error, and ButtonGroup wrapping with a caller gap override.
- CSS declaration comparison: **1,116 utility declarations** and **381 shared/prototype glass stylesheet
  declarations** match after semantic resolution across VP light, VP dark and GSM. Equivalent animation names,
  easing notation, color-mix alpha, clamped full radii and proportional tracking are normalized. These are source
  declaration checks, not browser cascade or screenshot comparisons. Empty Tailwind variable fallbacks and
  neutral `@property` registrations are retained; removing them would break ring/backdrop composition.
- All referenced semantic variables resolve; no tier-1/legacy variable or `componentTokens` reference remains in
  owned Batch C styles/implementations. Compatibility merge metadata uses semantic variables. No owned inline
  radius remains. Existing token source entries, alias-planner code, screens, check pages, rules, decisions,
  schemas, package manifests and token `src/` imports are unchanged. `git diff --check` passes.
- Repository `tsc --noEmit --incremental false` still fails in unrelated application code and legacy
  `components/ui/text.tsx`; it reports no Batch C implementation/adapter or supporting-helper diagnostics.
  This is not a passing repository-wide typecheck.
- Browser G1/G4, Inspector interaction and screenshot/pixel parity remain **unverified**. Localhost:3355 was
  unavailable, Playwright's bundled browser executable is missing, and installed Chrome cannot launch in this
  sandbox. The existing Inspector also still classifies direct `--vp-*` variables as “other”. No G1–G5 standard
  certification or pixel-identical screenshot result is claimed.

### Literals retained and conflicts

1. **Artwork and runtime geometry:** existing SVG paths, viewBoxes, filter image/displacement geometry and glyph
   stroke proportions remain. Prototype popup glyph bounds retain their source aspect ratios while rendered
   dimensions derive from semantic sizes. Measured label widths/heights, tab count/index, lens URLs and drag
   distance/threshold arithmetic remain runtime geometry. The original numeric EmptyVisual export and numeric
   artwork-size compatibility APIs are preserved through generated semantic outputs; custom caller sizes remain.
2. **Neutral/structural values:** zero, percentages, aspect ratios, opacity, scale/rotation, z-index, display/position
   keywords, transparent/currentColor, inherited radius and unitless line heights remain. Existing responsive
   media-query thresholds (including the Home glass auto-indicator breakpoint) cannot use ordinary CSS custom
   properties and remain literal. Existing framework composition variables and empty fallbacks remain mechanics.
3. **Frozen behavior versus rules:** compact pagination/close controls retain their intrinsic dimensions; callers
   still own adequate touch areas. Existing Section/Card padding differences, feedback's derived screen inset,
   dialog footer variants and prototype sheet header/close behavior remain. Rules that require a visible change
   cannot be certified under DS-LOCK. No artificial passing proximity assertion was added for inconsistent layouts.
4. **Existing composite delegation:** TopNavBar delegates to Header; Dialog delegates to ButtonGroup; SheetContent
   uses its existing overlay/portal helpers. These pre-existing composite relationships conflict with a strict
   base-only Tier 4 reading. They are documented rather than replaced with duplicate logic or changed UI.
5. **Third-party and inherited APIs:** native/Radix/Sonner props, class/style hooks, placements and caller-owned
   content remain accepted. Sonner owns its internal toast layout and timings; this wrapper tokenizes its own
   authored configuration. Text/VisualArtwork and other out-of-batch dependencies remain their existing APIs.
   The old UI GlassBar entry point retains its legacy CSS side-effect import to preserve existing consumers;
   the migrated implementation itself uses semantic material tokens. No generated legacy source was edited.
6. **Scope support:** relocating the Home glass renderers/CSS and the three SearchBar merge-table entries is
   necessary to complete the named glass components without changing behavior. No other batch was implemented.
   Inspector repair and browser certification remain outstanding environment/separate-task work.
7. **Commit instruction:** the explicit user prohibition overrides architecture §10's commit requirement.


## Batch D · product composites · 2026-11-24

Completed the 23 named Batch D entries on `dls-refactor`. No commit or push. Each entry has a canonical
implementation, `spec.json`, and `usage.md` under `packages/design-system/components/composite/<id>/`;
its old `components/ui/` path re-exports it. Ontology now contains **84 contracts** (61 prior + 23 Batch D).
No Batch E component, screen, check page, token publisher, rule, schema, decision or package manifest was edited.

### Components completed

| Entries | Preserved shipped behavior |
| --- | --- |
| bank-link-content | Automatic benefits, two OTP steps, mismatch recovery and linked-account summary; existing Vietnamese copy and supplied slots. |
| bank-logo | The ten issuer SVGs, fallback glyph, numeric size API and VietinBank rotation. Asset URLs still resolve to the same files. |
| linked-account-card | Issuer shader, light-only accent behavior, pending unlink message, disabled menu, BankLinkScope and exported stylesheet names used by real link screens. |
| linked-bank-picker | Popular grid, search/list/feedback branches, disabled banks and maintenance badge. |
| history-transaction-row | Status, signed amount, glyph/image/v2/ride artwork, existing row selectors and time fallback. |
| funding-summary | Balance-only/yield row, controlled toggle and original animated ring. |
| payment-amount | AmountHero/AmountInput, existing fitting, digit-entry/shake/resize motion, read-only/invalid states, alignment and numeric input overlay. |
| payment-parts, pay-bill, payment-note, payment-sources | Original note action, source rail and fee bill. The three public aliases still delegate to payment-parts; no wrapper, eligibility rule or fee logic is added. |
| receipt-header, receipt-status | Cached texture/foil/marks and existing success/pending/failed amount presentation. |
| template-form, template-result, onboarding | Existing Screen/Header/feedback/action composition and caller-supplied content. |
| terms, tip, uploader | Existing checkbox/fixed-bottom/group adapter styling; click/outside-click tip; upload/drag/drop/preview/removal/disabled behavior. |
| wallet-actions, wallet-asset-card, service-grid, service-icon | Exact host-styled markup, polymorphic/ref behavior and attributes. Both package src/react-dom and the four exact duplicate apps/vinclub/dls/react modules now re-export the canonical implementations. |

The history prototype adapter was already a compatibility export and remains intact. Terms retains its separate
prototype API. Owned DOM roots/slots carry `data-slot`; pure aliases use payment-parts slots. Existing Screen and
ItemListItem roots retain their own slot IDs because their APIs do not forward a product-specific root slot;
adding wrappers or changing another batch would break the lock. Specs explicitly describe that delegation.

### Source of truth and call-site audit

All JSX occurrences of the Batch D export names in `app/` and `apps/` were reviewed with import provenance.
Each usage document lists actual package/prototype screen calls and the variant attributes/expressions used there.
Same-name screen-local `_parts.tsx`, `_history-screens.tsx`, `_bank-logo.tsx` and registry implementations were
excluded from package usage claims. Many package entries currently have no direct screen consumer; those usage
documents say so and provide no invented screen example, placeholder copy or alleged shipped variant.
Internal adapter calls are distinguished from real screen examples. The four `@vsp-dls/` wrappers resolve through
apps/vinclub and now delegate to the exact matching package implementation; their existing host CSS remains host-owned.

### Tokens added

Added **86 source entries**: 2 colors, 59 sizes, 2 spacing entries, 8 typography entries and 15 motion entries.
Every previous token entry is structurally unchanged, including its descriptions, mode metadata and references.
The fixed radius scale is unchanged: the existing tip radius is derived from semantic input radius minus semantic
inset. Raw CSS radii and utility radii were evaluated separately; no field-radius substitution was inferred from
its class name. The signed-zero alias planner is unchanged. All outputs were produced by tokens:publish and
ds:ontology, never edited by hand.

Exact added source inventory (including supporting primitives):

#### color.tokens.json · 2 additions

| Source token | Value/reference |
| --- | --- |
| `color.component.product-account-vinpay-accent` | `"{palette.gold.550}"; modes {"vp-light":"{palette.gold.550}","vp-dark":"{palette.gold.550}","gsm":"{palette.gold.550}"}` |
| `color.component.product-account-fallback-accent` | `"{palette.grey.800}"; modes {"vp-light":"{palette.grey.800}","vp-dark":"{palette.grey.800}","gsm":"{palette.grey.800}"}` |

#### size.tokens.json · 59 additions

| Source token | Value/reference |
| --- | --- |
| `size.7` | `{"value":7,"unit":"px"}` |
| `size.26` | `{"value":26,"unit":"px"}` |
| `size.30` | `{"value":30,"unit":"px"}` |
| `size.33` | `{"value":33,"unit":"px"}` |
| `size.38` | `{"value":38,"unit":"px"}` |
| `size.84` | `{"value":84,"unit":"px"}` |
| `size.86` | `{"value":86,"unit":"px"}` |
| `size.96` | `{"value":96,"unit":"px"}` |
| `size.104` | `{"value":104,"unit":"px"}` |
| `size.116` | `{"value":116,"unit":"px"}` |
| `size.144` | `{"value":144,"unit":"px"}` |
| `size.148` | `{"value":148,"unit":"px"}` |
| `size.162` | `{"value":162,"unit":"px"}` |
| `size.188` | `{"value":188,"unit":"px"}` |
| `size.product-stroke` | `"{size.1}"` |
| `size.product-source-logo` | `"{size.32}"` |
| `size.product-compact-caret` | `"{size.30}"` |
| `size.product-menu-icon` | `"{size.20}"` |
| `size.product-bank-icon` | `"{size.24}"` |
| `size.product-mismatch-art-width` | `"{size.36}"` |
| `size.product-amount-caret` | `"{size.38}"` |
| `size.product-amount-size` | `"{size.40}"` |
| `size.product-history-art` | `"{size.48}"` |
| `size.product-source-card` | `"{size.52}"` |
| `size.product-focus-stroke` | `"{size.2}"` |
| `size.product-selected-source` | `"{size.144}"` |
| `size.product-source-minimum` | `"{size.96}"` |
| `size.product-motion-distance` | `"{size.3}"` |
| `size.product-badge-icon` | `"{size.10}"` |
| `size.product-tip-shadow-blur` | `"{size.15}"` |
| `size.product-art-inset` | `"{size.4}"` |
| `size.product-benefit-gap` | `"{size.6}"` |
| `size.product-icon` | `"{size.16}"` |
| `size.product-benefit-icon` | `"{size.22}"` |
| `size.product-bank-tile` | `"{size.64}"` |
| `size.product-bank-logo` | `"{size.44}"` |
| `size.product-account-card` | `"{size.188}"` |
| `size.product-small-inset` | `"{size.8}"` |
| `size.product-toast-clearance` | `"{size.112}"` |
| `size.product-change-toast-clearance` | `"{size.162}"` |
| `size.product-mismatch-art-height` | `"{size.33}"` |
| `size.product-popular-bank-tile` | `"{size.86}"` |
| `size.product-history-row` | `"{size.84}"` |
| `size.product-history-metadata` | `"{size.100}"` |
| `size.product-status-badge` | `"{size.18}"` |
| `size.product-bill-tooth-height` | `"{size.7}"` |
| `size.product-bill-tooth-radius` | `"{size.5}"` |
| `size.product-tip-text` | `"{size.11}"` |
| `size.product-caption` | `"{size.12}"` |
| `size.product-receipt-header` | `"{size.116}"` |
| `size.product-wordmark-width` | `"{size.104}"` |
| `size.product-remove-control` | `"{size.28}"` |
| `size.product-upload-tile` | `"{size.80}"` |
| `size.product-receipt-status` | `"{size.148}"` |
| `size.product-small-icon` | `"{size.14}"` |
| `size.product-total-placeholder` | `"{size.150}"` |
| `size.product-bank-mark` | `"{size.26}"` |
| `size.product-tip-width` | `"{size.200}"` |
| `size.product-upload-glyph` | `"{size.40}"` |

#### spacing.tokens.json · 2 additions

| Source token | Value/reference |
| --- | --- |
| `space.input-option-indent` | `"{space.28}"` |
| `space.product-account-identity-offset` | `"{space.64}"` |

#### typography.tokens.json · 8 additions

| Source token | Value/reference |
| --- | --- |
| `font.weight.extrabold` | `800` |
| `type.inputnative.heading-l` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.40}","lineHeight":"{font.line-height.48}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.tightest}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.heading-m` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.32}","lineHeight":"{font.line-height.40}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.tighter}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.title-xl` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.28}","lineHeight":"{font.line-height.40}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.tight}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.title-s` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.16}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.body-s` | `{"fontFamily":"{font.family.inter-regular}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-regular}"}}` |
| `type.product.bold` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.bold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.product.extrabold` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.extrabold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |

#### motion.tokens.json · 15 additions

| Source token | Value/reference |
| --- | --- |
| `duration.180` | `{"value":180,"unit":"ms"}` |
| `duration.260` | `{"value":260,"unit":"ms"}` |
| `duration.700` | `{"value":700,"unit":"ms"}` |
| `duration.3000` | `{"value":3000,"unit":"ms"}` |
| `easing.product-bill-print` | `[0.22,0.9,0.24,1]` |
| `easing.product-digit-enter` | `[0.22,1,0.36,1]` |
| `easing.product-resize` | `[0,0,0.2,1]` |
| `motion.product-amount-resize-duration` | `"{duration.200}"` |
| `motion.product-funding-ring-duration` | `"{duration.3000}"` |
| `motion.product-bill-print-duration` | `"{duration.700}"` |
| `motion.product-bill-print-easing` | `"{easing.product-bill-print}"` |
| `motion.product-digit-enter-duration` | `"{duration.260}"` |
| `motion.product-amount-error-duration` | `"{duration.180}"` |
| `motion.product-digit-enter-easing` | `"{easing.product-digit-enter}"` |
| `motion.product-resize-easing` | `"{easing.product-resize}"` |

### Validation

- `npm run tokens:publish`, `npm run ds:ontology`, and `npm run ds:check` pass. The suite reports **61 passed,
  one optional Chromium test skipped**. All 84 specs validate against the schema and semantic references.
- Temporary baseline/current render comparison: **117 cases pass**, including copy, accessibility attributes,
  asset URLs, SVG artwork, original utility groups and resolved inline declarations. Covers all bank logos,
  bank-link exports, picker states, account pending/menu behavior, history statuses/art, funding rows, receipt
  states, Terms and its adapter, uploader, amount states/scales, note/sources/bill, templates and host wrappers.
- Temporary interaction comparison: **nine scenarios pass** with explicit expected results for tip open/outside
  dismissal, Terms checkbox callbacks, upload/input reset/drop, preview removal, disabled upload, bank selection,
  disabled pending-account menu, note edit, and source/add-link callbacks.
- **537 utility declarations and 1,692 original stylesheet declarations match** across VP light, VP dark and GSM.
  Comparisons normalize equivalent CSS quotes, units, full pill radii and alpha-only mask colors. The original
  framework property registrations and empty variable fallbacks remain. These are source declaration/render
  comparisons, not browser cascade or screenshot tests.
- No legacy/tier-1 variable reference, componentTokens access, authored inline radius, raw pixel/color styling
  or Tailwind arbitrary styling remains in owned Batch D implementations/styles (runtime geometry and artwork
  exceptions below). Every directly referenced semantic variable resolves in generated CSS. No existing token
  source entry changed; source and generated output checks are deterministic. `git diff --check` passes.
- Repository TypeScript checking still fails in unrelated application code and legacy ui/text.tsx; there are no
  diagnostics in Batch D canonical implementations, adapters or helpers. This is not a passing whole-repo typecheck.
- **Browser G1/G4, Inspector interaction, computed-cascade radius verification and screenshot/pixel parity remain
  unverified.** Playwright Chromium is absent; installed Chrome exits during sandbox launch. The Inspector's
  existing --vp classification issue remains outside this batch. No full G1–G5 certification is claimed.

### Looks off, kept as is

- Uploader's legacy `space.iconLg` means **40**, while its remove glyph means 16. The upload glyph stays 40;
  tile radius remains the original explicit 14. No value was inferred from the token's apparent name.
- LinkedAccountCard previously injected themes.light for shader accents even in dark/GSM hosts. VinPay and the
  fallback keep their light colors through dedicated semantic modes. Issuer accents keep their original colors.
- BankLogo still rotates VietinBank by 90 degrees. History still has a failed-row opacity of .4 and the existing
  time fallback and stale selector behavior; no attempt was made to repair its text alignment.
- The bill retains its existing tooth geometry, source-card inset differences, hidden bill space, strong-row
  typography and constrained-source visibility rules. No proximity improvement or new passing hierarchy assertion
  was invented. FundingSummary's explicit 14 radius and the tile's explicit 16 radius remain different.
- Many package receipt/payment/onboarding entries have no direct screen import, while current wallet screens use
  separate local/registry components. They were documented faithfully rather than replacing those screen flows.

### Literals retained and conflicts

1. **Artwork and runtime geometry:** receipt foil paths, 45-curve loop and brand mark viewBoxes/paths; bank asset
   artwork and rotation; icon strokes; WalletLogo's existing 22.4/13.48 aspect geometry; amount digit keys,
   scroll/fit measurements and measured pixel writes remain. Rendered static dimensions use semantic variables
   or numeric generated semantic sizes; native image width/height attributes stay numeric.
2. **Neutral CSS/framework mechanics:** zero, percentages, opacity, aspect/scale/rotation, z-index, transparent,
   currentColor, display/position keywords, inherited radius, unitless line height and numeric/font-feature
   composition remain. Framework @property neutral initial values and empty fallbacks preserve the original
   Tailwind shadow and numeric composition. External host custom properties retain their existing behavior.
3. **DS-LOCK versus stricter architecture APIs:** existing numeric size/style/class hooks, caller-provided content,
   sub-44 controls and inherited host styling remain. Wallet/service wrappers receive no new default layout;
   migrating their screen-owned CSS would exceed Batch D. Existing composite-to-composite delegation is retained.
4. **SmoothCorners and cascade:** all owned radii moved to CSS. Existing caller style props still pass through.
   ResultScreen keeps its semantic background style prop because Screen's own inline background would otherwise
   override a class. Narrow original-node classes preserve per-variant typography/alignment; no blanket type rule
   was added. Label special and all other-batch implementations remain unchanged.
5. **Scope and certification:** relocation of the four exact duplicate prototype wrappers and src/react-dom
   compatibility paths supports the named Batch D components. No screen, external host stylesheet or token src/
   import was changed. Browser computed styles and pixel certification remain pending the available browser host.
6. **Commit instruction:** the explicit user prohibition overrides architecture §10; no commit or push occurred.


## Batch E · remaining components · 2026-11-24

Completed all **14 remaining component modules** on `dls-refactor`; no commit or push.
Canonical `.tsx`, `spec.json`, and `usage.md` files now live under `components/base/` or
`components/composite/`. The old UI module paths are compatibility exports. Ontology contains
**98 contracts** (84 previous + 14 Batch E). No application screen, check page, previous-batch
component implementation, rule, decision, schema, package manifest or legacy token `src/` output was edited.

### Components completed

| Canonical modules | Shipped behavior retained |
| --- | --- |
| text | All 23 named typography tuples, every ColorToken, polymorphic element and caller style precedence. Exact legacy color values are matched in all three modes; foregroundOnBrand remains inverse where the old alias was inverse. |
| visual-artwork, service-artwork | Every asset, URL alias/version, alt/aria rule, VSP/GSM swap, numeric size and style override. Source maps now sit beside their consumers, with old-path compatibility exports. |
| earn-pig | Pig body, three coins, 3.3-second drop, 1.1-second stagger, supplied size and reduced-motion behavior. |
| earn-benefits | Existing rank image, summary, controlled sheet, current/next/highest rank, backend-supplied conditions, progress and disclosure. Every original Vietnamese string is retained. |
| icons-home, icons-solid, icons-navigation | Every named SVG/data export, path, transform, stroke, fallback and SVG prop override. Solid/navigation canonical files use `.tsx` beside their contracts although they export data. |
| chart | Existing Recharts container/initial dimensions, caller series colors, configured theme CSS, tooltip/legend branches, indicator variants and formatters. |
| command | Existing cmdk primitives, Radix dialog, original English defaults, filtering, focus and selection. |
| sidebar | Existing desktop/mobile branches, variants, menu primitives, controlled/uncontrolled state, keyboard shortcut, cookie and randomized skeleton. |
| figma-embed | Existing URL conversion/query flags, iframe title/height and frame. |
| qr-graphic | Same QRCode SVG generation, payload, margin/module geometry, color fallbacks and document-attribute regeneration. Existing core adapter already re-exports the package and remains unchanged. |
| preview-context | Same context default, Provider and hook; no DOM or wrapper added. |

Owned DOM elements carry data-slot; existing annotations are retained. SVG data modules and the context create
no DOM and cannot receive a rendered root without changing their behavior. CSS remains at the scoped UI paths,
as in Step 4. The standalone `earn-onboarding.css` is also migrated to semantic colors and artwork dimensions;
its existing screen-owned DOM and import path remain unchanged.

### Shipped-source and variant audit

Reviewed the JSX occurrences in `app/` and `apps/` using TypeScript import resolution, including named aliases
and chained re-exports. Each usage document cites every resolved JSX occurrence, with actual variant attributes
and dynamic expressions. Actual calls include the earn dashboard/wallet deck, activation/unpack flows,
VinClub activation visuals, and payment/receive QR screens. QR calls through `_qr-screens` resolve through the
existing core adapter to this package. Same-name local Sidebar and unrelated chart implementations are excluded.

Text, icon sets, Chart, Command, Sidebar and FigmaEmbed have no resolved direct screen consumer. Their documents
explicitly say so; no sample screen, copy or allegedly used variant is invented. PreviewContext's real Provider
and hook imports are cited. Data-only asset URL helpers retain their independent consumers.

### Tokens and supporting publisher change

Every pre-existing source token is structurally unchanged. Added semantic entries have descriptions and core
references; color modes preserve shipped values. No spacing or radius scale entry was added. The chart's 2px
corner is derived from semantic radius-label / 3. Generated outputs were produced by their publishers.

Chart's existing font-mono stack requires `ui-monospace` and `monospace` to remain CSS generic families.
The typography publisher now recognizes these two generic family names rather than quoting them as named
fonts. The existing typography gate retains every host/GSM assertion and explicitly verifies this one
unchanged monospace stack in GSM and its generated CSS. This narrow publisher/test change is required for
font fallback parity, not a new typography design. The signed-zero alias planner is untouched.

Added **59 source entries** (including supporting primitives). Exact inventory follows.

#### color.tokens.json · 4 additions

| Source token | Value/reference |
| --- | --- |
| `palette.shadow-rest` | `"rgba(0, 0, 0, 0.1)"` |
| `color.component.rest-sidebar` | `"{palette.grey.50}"; modes {"vp-light":"{palette.grey.50}","vp-dark":"{palette.grey.900}","gsm":"{palette.gsm-grey.25}"}` |
| `color.component.rest-sidebar-foreground` | `"{palette.grey.1000}"; modes {"vp-light":"{palette.grey.1000}","vp-dark":"{palette.grey.0}","gsm":"{palette.gsm-grey.100}"}` |
| `color.component.rest-shadow` | `"{palette.shadow-rest}"; modes {"vp-light":"{palette.shadow-rest}","vp-dark":"{palette.shadow-rest}","gsm":"{palette.shadow-rest}"}` |

#### size.tokens.json · 26 additions

| Source token | Value/reference |
| --- | --- |
| `size.256` | `{"value":256,"unit":"px"}` |
| `size.300` | `{"value":300,"unit":"px"}` |
| `size.320` | `{"value":320,"unit":"px"}` |
| `size.450` | `{"value":450,"unit":"px"}` |
| `size.800` | `{"value":800,"unit":"px"}` |
| `size.rest-command-list` | `"{size.300}"` |
| `size.rest-benefits-sheet-maximum` | `"{size.800}"` |
| `size.rest-visual` | `"{size.112}"` |
| `size.rest-service` | `"{size.44}"` |
| `size.rest-pig` | `"{size.96}"` |
| `size.rest-embed` | `"{size.450}"` |
| `size.rest-home-icon` | `"{size.24}"` |
| `size.rest-sidebar` | `"{size.256}"` |
| `size.rest-sidebar-mobile` | `"{size.288}"` |
| `size.rest-sidebar-icon` | `"{size.48}"` |
| `size.rest-chart-initial-width` | `"{size.320}"` |
| `size.rest-chart-initial-height` | `"{size.200}"` |
| `size.rest-qr-export` | `"{size.232}"` |
| `size.rest-rank-icon` | `"{size.44}"` |
| `size.rest-rank-summary` | `"{size.48}"` |
| `size.rest-rank-current` | `"{size.56}"` |
| `size.rest-rank-list` | `"{size.36}"` |
| `size.rest-benefit-glyph-note` | `"{size.16}"` |
| `size.rest-benefit-glyph-condition` | `"{size.18}"` |
| `size.rest-benefit-glyph-action` | `"{size.20}"` |
| `size.rest-pig-coin` | `"{size.22}"` |

#### typography.tokens.json · 20 additions

| Source token | Value/reference |
| --- | --- |
| `font.family.mono` | `["ui-monospace","SFMono-Regular","Menlo","Monaco","Consolas","Liberation Mono","Courier New","monospace"]` |
| `font.line-height.18` | `{"value":18,"unit":"px"}` |
| `font.line-height.28` | `{"value":28,"unit":"px"}` |
| `font.line-height.36` | `{"value":36,"unit":"px"}` |
| `font.letter-spacing.earn-heading` | `{"value":-0.5,"unit":"px"}` |
| `type.inputnative.title-m-subtle` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.20}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.slight}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.title-s-subtle` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.16}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.title-xs-subtle` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.body-l` | `{"fontFamily":"{font.family.inter-regular}","fontSize":"{font.size.20}","lineHeight":"{font.line-height.24}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.slight}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-regular}"}}` |
| `type.inputnative.caption-m-subtle` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.12}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.caption2xs` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.11}","lineHeight":"{font.line-height.16}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.caption-s` | `{"fontFamily":"{font.family.inter-semibold}","fontSize":"{font.size.10}","lineHeight":"{font.line-height.16}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-semibold}"}}` |
| `type.inputnative.caption-l-caps` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.14}","lineHeight":"{font.line-height.16}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.caption-m-caps` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.12}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.caption-s-caps` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.10}","lineHeight":"{font.line-height.16}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.inputnative.caption-s-caps-dot` | `{"fontFamily":"{font.family.inter-medium}","fontSize":"{font.size.10}","lineHeight":"{font.line-height.16}","fontWeight":"{font.weight.medium}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex-medium}"}}` |
| `type.rest.chart-mono` | `{"fontFamily":"{font.family.mono}","fontSize":"{font.size.12}","lineHeight":"{font.line-height.20}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.mono}"}}` |
| `type.rest.earn-heading` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.28}","lineHeight":"{font.line-height.36}","fontWeight":"{font.weight.semibold}","letterSpacing":"{font.letter-spacing.earn-heading}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.rest.earn-note` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.12}","lineHeight":"{font.line-height.18}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |
| `type.rest.earn-summary` | `{"fontFamily":"{font.family.inter}","fontSize":"{font.size.12}","lineHeight":"{font.line-height.28}","fontWeight":"{font.weight.regular}","letterSpacing":"{font.letter-spacing.normal}"}; modes {"gsm":{"fontFamily":"{font.family.google-sans-flex}"}}` |

#### motion.tokens.json · 9 additions

| Source token | Value/reference |
| --- | --- |
| `duration.1100` | `{"value":1100,"unit":"ms"}` |
| `duration.2200` | `{"value":2200,"unit":"ms"}` |
| `duration.3300` | `{"value":3300,"unit":"ms"}` |
| `easing.rest-pig` | `[0.42,0,1,1]` |
| `motion.rest-pig-easing` | `"{easing.rest-pig}"` |
| `motion.rest-sidebar-duration` | `"{duration.200}"` |
| `motion.rest-pig-drop-duration` | `"{duration.3300}"` |
| `motion.rest-pig-stagger-duration` | `"{duration.1100}"` |
| `motion.rest-pig-second-stagger-duration` | `"{duration.2200}"` |

### Validation

- `npm run tokens:publish`, `npm run ds:ontology`, and `npm run ds:check` pass; all 98 contracts validate.
  The token suite reports **61 passed, one optional Chromium test skipped**.
- Temporary baseline/current React DOM and icon-data comparisons: **8,678 passed** across VP light, VP dark
  and GSM. Covers all 23 Text tuples with every named color, home SVG exports/overrides, exact solid/navigation
  data, image URLs and alt behavior, service aliases, earn summary/closed sheet/rank, pig sizes/stagger, iframe
  URLs/heights, QR initial render, cmdk primitives, and desktop sidebar composition/variants.
- **864 original utility declarations and 801 original stylesheet declarations match**, with zero mismatches
  across the three modes. Equivalent generic-font quoting, rem/px, scalar calculations, ease-in curves and
  font-relative tracking are normalized. Framework empty fallbacks are explicitly retained after formatting.
  These checks compare source declarations/SSR markup, not the full browser cascade or pixels.
- No authored legacy/tier-1 variable reference, componentTokens access, inline radius, raw CSS pixel/color
  styling or Tailwind arbitrary styling remains in the owned Batch E implementations/styles. The new
  rest-classes helper contains original utility strings solely as merger metadata, like the previous batches.
- Repository TypeScript checking still fails in unrelated application code; no diagnostics remain in the
  Batch E canonical implementations or existing adapters. Text's existing polymorphic JSX type error was
  resolved with a type-only element cast, preserving the runtime tag and attributes.
- `git diff --check` passes. No existing token source entry changed, no generated output was hand-edited.
- **Browser G1/G4, Inspector rendering, computed-style radius verification and screenshot/pixel parity remain
  unverified.** Playwright Chromium is absent; installed Chrome fails on launch in the sandbox. No full
  G1–G5 certification or screenshot success is claimed. Radius mapping follows the original compiled CSS
  declarations; it is not inferred from a class's name. No form-field radius was changed.

### Looks off, kept as is

- Sidebar outline shadows retain the original `hsl(var(--sidebar-border))` / accent shape around host colors
  that are hex values. They may be invalid in the browser; replacing the color function would change shipped
  behavior. Cookie timing, keyboard shortcut and randomized skeleton width also remain.
- Chart indicators retain 2px corners, 1.5px dashed borders, original nested-label layout and caller-owned
  series colors. Recharts selectors still match the original #ccc/#fff artwork attributes.
- Earn headings retain 36px and 28px line heights, -0.5px tracking, the existing compact rank captions and
  mismatched rank image sizes. EarnRankIcon's optional muted prop remains accepted but unused.
- QRGraphic retains its original fire-and-forget generation and lack of an error UI. FigmaEmbed retains
  its original unconditional query-parameter append. No validation, loading state or recovery UI is added.
- Text foregroundOnBrand preserves the actual legacy inverse behavior in VP modes; adopting the differently
  colored semantic foreground-on-brand value would change the shipped text. Label special is untouched.

### Literals retained and conflicts

1. **Artwork:** all home SVG paths/viewBoxes/strokes; solid/navigation path/circle/rect/transform data,
   including the former componentTokens geometry 1.25, 1.5 and 2.5; asset-map names, URLs and query versions;
   pig coin percentages, rotations and animation keyframe fractions; QR margin of two modules and generated
   SVG module/path geometry. Numeric image attributes and library initial dimensions read generated semantics.
2. **Neutral/framework mechanics:** zero, percentages, opacity, currentColor/transparent, z-index, viewport
   units, aspect ratios, display/position keywords, dimensionless font-relative arithmetic and inherited
   library variables remain. The original responsive breakpoints cannot use ordinary CSS custom properties.
   Framework empty variable fallbacks and host override variables retain their original semantics.
3. **Locked APIs:** inherited native/cmdk/Radix/Recharts props, caller colors, style/class hooks, formatter
   content and numeric size/height overrides remain. Removing them or padding compact controls to 44 would
   change existing UI/behavior. These contracts do not claim new enforced touch targets or proximity rules.
4. **Architecture versus existing composition:** Sidebar keeps its Sheet/Tooltip composition; these are
   existing composite dependencies. Context-only PreviewContext uses a logical context anatomy entry because
   the schema requires composite anatomy; it adds no DOM slot. Icon data modules have no rendered slots.
5. **Canonical versus support files:** canonical implementations and contracts are migrated. Existing UI
   CSS stays scoped at its original paths. `input-classes.ts`, `surface-classes.ts`, `product-classes.ts`
   remain unchanged shared merger metadata from earlier batches; new `rest-classes.ts` performs the same job
   for E. They are support modules, not visual components, so no fake component contract was created.
6. **Assets intentionally retained:** `components/ui/assets/` is unchanged so earlier-batch URL imports and
   the original shipped pixels remain exact. These are standalone artwork files, not component modules.
   Their baked SVG pigments/paths and raster pixels are not rewritten into CSS variables:

   - `assets/banks/acb.svg`.
   - `assets/banks/bidv.svg`.
   - `assets/banks/lpbank.svg`.
   - `assets/banks/mbbank.svg`.
   - `assets/banks/sacombank.svg`.
   - `assets/banks/techcombank.svg`.
   - `assets/banks/vietcombank.svg`.
   - `assets/banks/vietinbank.svg`.
   - `assets/banks/vinpay.svg`.
   - `assets/banks/vpbank.svg`.
   - `assets/gsm-nav-back.svg`.
   - `assets/header-shader.webp`.
   - `assets/result-shader.webp`.
   - `assets/select-box-check.svg`.
   - `assets/vas-carrier-viettel.png`.
   - `assets/vinpay-glass.webp`.
   - `assets/vinpay-wordmark.svg`.

7. **Remaining unmigrated component files:** none. The retained artwork files and shared support modules
   above are the intentional non-component exclusions. No screen-owned local implementation was moved into
   the package or substituted for an existing component.
8. **Commit instruction:** the explicit user prohibition overrides architecture §10; no commit or push.
