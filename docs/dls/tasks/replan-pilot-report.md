# Re-plan pilot report · 24 November 2026

Authority: `ARCHITECTURE.md` §14 / DS-20261124-02. No commit or push. Gate scripts, baselines, gallery/playbook, and application screens were not edited. The three layout files only received the explicitly requested exception stylesheet import.

## Step 0 · exception layer

Retained: `packages/tokens/source/exceptions.tokens.json`, `packages/tokens/scripts/publish-exceptions.mjs`, `exceptions.test.mjs`, generated `exceptions.css` / `exceptions.ts`, `package.json` (`ds:check`), and the import in `app/(core)/layout.tsx`, `app/(vinpay)/layout.tsx`, `app/(vinclub)/layout.tsx`.

`publish-all.mjs` already discovers every `publish-*.mjs` publisher and forwards `--check`; its existing mechanism includes exceptions without a special-case edit. The publisher validates component scope, description, type and direct primitive references, including mode overrides; resolves nested primitive references for TS; and uses the existing deterministic generated-file writer. The generated exception stylesheet loads motion primitives/roles previously supplied through Button CSS. Tests cover valid component ids (including `text-field`), generated parity, invalid scope, missing description, missing references, and forbidden semantic/literal references. The pilot adds no semantic tokens. DS-20261124-02 governs the exception debt.

## Button · reverted

Attempted files: `packages/design-system/components/base/button/{button.tsx,button.css,spec.json,usage.md}`, `packages/design-system/components/ui/{button.tsx,button.css}`, `apps/core/components/ui/{button.tsx,button-motion.module.css}`, exception source/generated files, motion source/generated files, and generated ontology/status/playbook data. All Button-specific changes and attempted primitive/exception additions were reverted.

Moved in the attempt: wallet-only auto/none/glow/pulse feedback, Reduce Motion rules, null normalization, transparent-fill compatibility, and the exported legacy TextButton class override helper. Both adapters became pure re-exports. Styles moved from the old UI CSS and core motion module to component-owned `vp-button` classes.

Blocker: Button Group queries `.vsp-button-label` to measure labels (`packages/design-system/components/composite/button-group/button-group.tsx`). Renaming the slot to `vp-button-label` changes its stacking decision. The bank-link dialog in F05-S13 changed from stacked primary/secondary actions to a horizontal row (56,199 pixels). Other screen CSS also targets the old Button classes. Fixing those consumers exceeds this component's permitted scope; retaining legacy DOM class aliases would leave the requested naming migration incomplete. Button was reverted rather than changing another component or a screen.

Exception tokens (attempted; all reverted):

| Token | Value / primitive | Why no semantic fits |
|---|---|---|
| `--vp-x-button-glow-duration` | 5200ms `{duration.5200}` | Button wallet motion glow-duration has no shared semantic role. |
| `--vp-x-button-pulse-duration` | 2200ms `{duration.2200}` | Button wallet motion pulse-duration has no shared semantic role. |
| `--vp-x-button-glow-inset` | 1px `{size.1}` | Button wallet motion glow-inset has no shared semantic role. |
| `--vp-x-button-pulse-inset` | 3px `{size.3}` | Button wallet motion pulse-inset has no shared semantic role. |
| `--vp-x-button-glow-blur` | 4px `{size.4}` | Button wallet motion glow-blur has no shared semantic role. |
| `--vp-x-button-motion-stroke` | 1px `{size.1}` | Button wallet motion motion-stroke has no shared semantic role. |
| `--vp-x-button-color-button-outlined-disabled-background` | vp-light: #f2f2f4 `{palette.gsm-grey.0}`; vp-dark: #f2f2f4 `{palette.gsm-grey.0}`; gsm: #f2f2f4 `{palette.gsm-grey.0}` | button: preserves color-button-outlined-disabled-background for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-elevation-button-drop` | vp-light: {"color": "{palette.shadow-button-drop}", "offsetX": {"value": 0, "unit": "px"}, "offsetY": {"value": 0, "unit": "px"}, "blur": {"value": 0, "unit": "px"}, "spread": {"value": 0, "unit": "px"}} `{shadow.button-drop-flat}`; vp-dark: {"color": "{palette.shadow-button-drop}", "offsetX": {"value": 0, "unit": "px"}, "offsetY": {"value": 0, "unit": "px"}, "blur": {"value": 0, "unit": "px"}, "spread": {"value": 0, "unit": "px"}} `{shadow.button-drop-flat}`; gsm: {"color": "{palette.shadow-button-drop}", "offsetX": {"value": 0, "unit": "px"}, "offsetY": {"value": 1, "unit": "px"}, "blur": {"value": 1, "unit": "px"}, "spread": {"value": -0.5, "unit": "px"}} `{shadow.button-drop-gsm}` | button: preserves elevation-button-drop for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-elevation-button-inner` | vp-light: {"color": "{palette.shadow-button-inner}", "offsetX": {"value": 0, "unit": "px"}, "offsetY": {"value": 0, "unit": "px"}, "blur": {"value": 0, "unit": "px"}, "spread": {"value": 0, "unit": "px"}} `{shadow.button-inner-flat}`; vp-dark: {"color": "{palette.shadow-button-inner}", "offsetX": {"value": 0, "unit": "px"}, "offsetY": {"value": 0, "unit": "px"}, "blur": {"value": 0, "unit": "px"}, "spread": {"value": 0, "unit": "px"}} `{shadow.button-inner-flat}`; gsm: {"color": "{palette.shadow-button-inner}", "offsetX": {"value": 0, "unit": "px"}, "offsetY": {"value": 3, "unit": "px"}, "blur": {"value": 3, "unit": "px"}, "spread": {"value": 0, "unit": "px"}} `{shadow.button-inner-gsm}` | button: preserves elevation-button-inner for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-radius-button-primary` | vp-light: 10000px `{radius.full}`; vp-dark: 10000px `{radius.full}`; gsm: 12px `{radius.12}` | button: preserves radius-button-primary for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-radius-button-secondary` | vp-light: 100px `{radius.100}`; vp-dark: 100px `{radius.100}`; gsm: 12px `{radius.12}` | button: preserves radius-button-secondary for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-size-button-backdrop-blur` | vp-light: 0px `{size.0}`; vp-dark: 0px `{size.0}`; gsm: 12px `{size.12}` | button: preserves size-button-backdrop-blur for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-size-button-border-primary` | vp-light: 0px `{size.0}`; vp-dark: 0px `{size.0}`; gsm: 1px `{size.1}` | button: preserves size-button-border-primary for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-size-button-border-secondary` | 0px `{size.0}` | button: preserves size-button-border-secondary for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-size-button-icon-lg` | 22px `{size.22}` | button: preserves size-button-icon-lg for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-padding-lg-block` | 12px `{space.12}` | button: preserves space-button-padding-lg-block for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-padding-lg-inline` | 24px `{space.24}` | button: preserves space-button-padding-lg-inline for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-padding-md-block` | 8px `{space.8}` | button: preserves space-button-padding-md-block for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-padding-md-inline` | 16px `{space.16}` | button: preserves space-button-padding-md-inline for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-padding-sm-block` | 6px `{space.6}` | button: preserves space-button-padding-sm-block for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-padding-sm-inline` | 12px `{space.12}` | button: preserves space-button-padding-sm-inline for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-press-inline` | 4px `{space.4}` | button: preserves space-button-press-inline for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-space-button-press-sm-inline` | 2px `{space.2}` | button: preserves space-button-press-sm-inline for this component only; no shared semantic role fits this treatment. |
| `--vp-x-button-motion-accent` | vp-light: #00dda3 `{palette.green.500}`; vp-dark: #33e4b5 `{palette.green.400}`; gsm: #00dda3 `{palette.green.500}` | Wallet CTA perimeter accent preserves legacy Green.500/400; shared foreground roles use different brand shades. |

Semantic tokens used in the attempt:

`--vp-color-background-contextual-danger`, `--vp-color-background-contextual-danger-subtle`, `--vp-color-background-contextual-white`, `--vp-color-background-surface-primary`, `--vp-color-button-primary-background`, `--vp-color-button-primary-border-color`, `--vp-color-button-primary-foreground`, `--vp-color-button-secondary-background`, `--vp-color-button-secondary-foreground`, `--vp-color-button-secondary-outline`, `--vp-color-disabled-background`, `--vp-color-disabled-foreground`, `--vp-color-foreground-danger`, `--vp-color-foreground-primary`, `--vp-color-foreground-white`, `--vp-motion-button-press-duration`, `--vp-motion-button-press-easing`, `--vp-motion-button-spin-duration`, `--vp-motion-button-spin-easing`, `--vp-size-button-stroke`, `--vp-size-focus-offset`, `--vp-size-focus-ring`, `--vp-size-icon-lg`, `--vp-size-icon-md`, `--vp-size-icon-sm`, `--vp-space-button-press-block`, `--vp-space-inline-sm`, `--vp-space-inline-xs`, `--vp-type-button-s-family`, `--vp-type-button-s-letter-spacing`, `--vp-type-button-s-line-height`, `--vp-type-button-s-size`, `--vp-type-button-s-weight`, `--vp-type-button-xs-family`, `--vp-type-button-xs-letter-spacing`, `--vp-type-button-xs-line-height`, `--vp-type-button-xs-size`, `--vp-type-button-xs-weight`.

Batch tokens left **to rename**: none.

Gate output for the rejected attempt:

`npm run tokens:publish && npm run ds:ontology && npm run ds:check`

```text
> tokens:publish
> node packages/tokens/scripts/publish-all.mjs

Published 75 spacing tokens, 140 identical aliases; 72 unmatched legacy names preserved.
Published 428 color tokens; 222 aliases.
Published 24 component exceptions.
Published 7 layout tokens; 0 scoped aliases; 0 unmatched names.
Published 73 motion tokens.
Published 37 radius tokens; 210 scoped aliases; 42 unmatched names.
Published 15 shadow tokens; 0 scoped aliases; 0 unmatched names.
Published 278 size tokens; 291 scoped aliases; 205 unmatched names.
Published typography.css and typography.ts
> ds:ontology
> node packages/design-system/scripts/ontology.mjs && node packages/design-system/scripts/playbook-data.mjs

Published 101 component specs.
playbook: 1038 token rows; components 3/101 pass all checks
> ds:check
> node packages/tokens/scripts/publish-all.mjs --check && node packages/design-system/scripts/ontology.mjs --check && node packages/design-system/scripts/playbook-data.mjs --check && node --test packages/tokens/scripts/spacing.test.mjs packages/tokens/scripts/color.test.mjs packages/tokens/scripts/typography.test.mjs packages/tokens/scripts/radius.test.mjs packages/tokens/scripts/size.test.mjs packages/tokens/scripts/shadow.test.mjs packages/tokens/scripts/layout.test.mjs packages/tokens/scripts/exceptions.test.mjs

Checked 75 spacing tokens, 140 identical aliases; 72 unmatched legacy names preserved.
Checked 428 color tokens; 222 aliases.
Checked 24 component exceptions.
Checked 7 layout tokens; 0 scoped aliases; 0 unmatched names.
Checked 73 motion tokens.
Checked 37 radius tokens; 210 scoped aliases; 42 unmatched names.
Checked 15 shadow tokens; 0 scoped aliases; 0 unmatched names.
Checked 278 size tokens; 291 scoped aliases; 205 unmatched names.
Checked typography.css and typography.ts
Checked 101 component specs.
playbook: 1038 token rows; components 3/101 pass all checks
✔ every palette path follows the standard grid or an owner/purpose name (2.415334ms)
✔ publisher rejects off-grid steps, malformed owners and nested purpose names (26.687792ms)
✔ all added swatches and bank owner identities retain their shipped values (1.388333ms)
✔ all original palette families and duplicate swatches survive verbatim (9.589209ms)
✔ every semantic has a role, description, all modes, and resolving references (1.158084ms)
✔ brand, buttons, neutral inverse, overrides and alpha retain shipped values (0.080875ms)
✔ published aliases preserve every inventoried declaration in their namespace (101.622458ms)
✔ color: rejects raw semantic colors (3.682417ms)
✔ color: rejects dangling palette references (1.6385ms)
✔ color: rejects missing descriptions (1.608458ms)
✔ color: rejects out-of-range alpha (1.604709ms)
✔ all outputs are deterministic and generated solely from source (11.271083ms)
✔ exceptions: primitive references, descriptions, component scopes and generated parity (47.496125ms)
✔ exceptions: rejects unresolved references and semantic references (85.26775ms)
✔ exceptions: rejects missing description and unknown component id (33.037542ms)
✔ layout: semantic descriptions and references resolve in every mode (0.577875ms)
✔ layout: rejects raw semantic dimensions (40.213ms)
✔ layout: rejects missing semantic descriptions (35.354ms)
✔ layout: rejects dangling semantic references (38.053375ms)
✔ layout: publishing is deterministic (38.975375ms)
✔ layout: G5 matches every generated artifact (2.272125ms)
✔ layout: only semantic tokens, exact dimensions and calculated clearance (0.279792ms)
✔ all app layouts import all four CSS files directly after typography (0.904333ms)
✔ central legacy stylesheet loads radius and size migration aliases (1.063875ms)
✔ radius: semantic descriptions and references resolve in every mode (0.550084ms)
✔ radius: rejects raw semantic dimensions (38.639333ms)
✔ radius: rejects missing semantic descriptions (31.385416ms)
✔ radius: rejects dangling semantic references (35.536167ms)
✔ radius: publishing is deterministic (33.489333ms)
✔ radius: G5 matches every generated artifact (8.123833ms)
✔ radius: every legacy alias preserves units, values and selectors; all other names are listed (31.536458ms)
✔ radius: core scale matches the architecture (0.598334ms)
✔ radius: every brand resolves the specified roles (0.348542ms)
✔ radius: migrate identical legacy values and preserve unmatched names (0.291125ms)
✔ shadow: semantic descriptions and references resolve in every mode (0.562625ms)
✔ shadow: rejects raw semantic dimensions (38.625792ms)
✔ shadow: rejects missing semantic descriptions (36.708958ms)
✔ shadow: rejects dangling semantic references (28.30575ms)
✔ shadow: publishing is deterministic (38.287041ms)
✔ shadow: G5 matches every generated artifact (3.403792ms)
✔ shadow: effects retain exact Figma values (0.19675ms)
✔ shadow: core colors reference the palette (0.141834ms)
✔ shadow: Glass retains its backdrop blur (0.062791ms)
✔ size: semantic descriptions and references resolve in every mode (1.65225ms)
✔ size: rejects raw semantic dimensions (45.023458ms)
✔ size: rejects missing semantic descriptions (36.402084ms)
✔ size: rejects dangling semantic references (30.86275ms)
✔ size: publishing is deterministic (64.197667ms)
✔ size: G5 matches every generated artifact (1.830458ms)
✔ size: every legacy alias preserves units, values and selectors; all other names are listed (20.388208ms)
✔ size: architecture roles have exact px values (0.207125ms)
✔ W3C dimensions and semantic references match the read-only spacing-system source (12.268125ms)
✔ every legacy alias preserves all existing declared values; unmatched names are documented (13.907667ms)
✔ all global app entries load new token CSS after the existing token bridge (3.436083ms)
✔ all composites reference typed core values, carry descriptions and preserve host measurements (7.555666ms)
✔ typography: rejects raw semantic values (0.658708ms)
✔ typography: rejects references to the wrong core type (0.450291ms)
✔ typography: rejects dangling core references (0.381625ms)
✔ typography: rejects blank descriptions (0.36325ms)
✔ typography: rejects missing GSM modes (0.49175ms)
✔ typography: rejects non-pixel core dimensions (0.315375ms)
✔ typography: rejects divergent legacy tuples (0.766208ms)
✔ generated outputs are deterministic and --check detects missing outputs and drift without writing (316.033833ms)
﹣ Chromium: brand metrics and pixel-identical existing typography with versus without generated CSS (0.150833ms) # Set VSP_TYPOGRAPHY_BROWSER=1 on a host that permits Chromium and local HTTP servers.
✔ native semantic styles are removed; legacy tuples retain exact core references (3.1305ms)
ℹ tests 65
ℹ suites 0
ℹ pass 64
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 842.803458
```

Requested status command:

```text
button 10/10 []
text-field 9/10 [["css",["../../ui/inputs.css"]]]
tab 8/10 [["css",["../../ui/inputs.css"]],["adapter",["apps/core/components/ui/tab.tsx (143 dòng): className=, style=, cn(, variant ==="]]]
```

`node scripts/playbook-shots.mjs /tmp/pb-now ~/Documents/vsp-ui/dls-baselines/pb`

```text
pages 58; errors 0
CHANGED
select-box: 451 px
linked-bank-picker: 828 px
```

`node scripts/core-payment-shots.mjs /tmp/cp-now ~/Documents/vsp-ui/dls-baselines/cp`

```text
states 120; page errors 0
CHANGED
F05-S13: 56199 px
```

The first playbook capture was interrupted by dev recompilation (`Execution context was destroyed`). Earlier/retried playbook captures also intermittently omitted unrelated SVG images (Select Box / Linked Bank Picker). The stable Button-specific failure is the core-payment stacking regression above.

## Text Field · retained

Files: `packages/design-system/components/composite/text-field/{text-field.tsx,text-field.css,spec.json,usage.md}`, `apps/core/components/ui/text-field.tsx`, `packages/design-system/components/ui/inputs.css`, and generated ontology/status. The existing DLS ui adapter already was a pure re-export and required no change.

The canonical component now imports only its own stylesheet, uses `vp-text-field` / slot classes and `data-*` state modifiers, and owns layout, resting/floating labels, disabled/error/focus precedence, clear-button styling and helper alignment. Removed `createInputClassNames` and internal Tailwind utility strings. Shared ClearIcon, InputCaret and preview context remain shared components. The core adapter's redundant Fragment/ref/slot wrapper was replaced by a pure re-export; the DLS implementation already owns the root slot and forwarded ref. Native input props remain forwarded. The spec lists the code's states, native compatibility props, and directly used design tokens.

After a repository-wide consumer search across `app`, `apps` and DLS components (excluding the mapping table), these unused rules were removed from `inputs.css`: 

`vp-inputs-label-resting`, `vp-inputs-value-resting`.

The remaining legacy aliases were retained because `createInputClassNames` still references and can emit them from caller utilities: `vp-inputs-h-6`, `vp-inputs-w-6`, `vp-inputs-min-h-text-field-min-h-58`, `vp-inputs-gap-text-field-gap-2`, `vp-inputs-gap-text-field-gap-16`, `vp-inputs-border-borderprimary`, `vp-inputs-px-text-field-px-14`, and `vp-inputs-py-text-field-py-10`. Literal class searches alone miss this dynamic use; the final CSS removal is deliberately limited to the two component-only resting rules.

Exception tokens:

None: all design roles are shared.

Semantic tokens used:

`--vp-color-background-contextual-danger`, `--vp-color-background-surface-secondary`, `--vp-color-border-focus-ring`, `--vp-color-border-primary`, `--vp-color-disabled-border`, `--vp-color-disabled-foreground`, `--vp-color-foreground-placeholder`, `--vp-color-foreground-primary`, `--vp-color-foreground-secondary`, `--vp-color-foreground-tertiary`, `--vp-motion-control-duration`, `--vp-motion-control-easing`, `--vp-motion-input-control-duration`, `--vp-radius-field`, `--vp-size-clear-focus-offset`, `--vp-size-focus-ring`, `--vp-size-icon-lg`, `--vp-size-icon-sm`, `--vp-size-inputs-field`, `--vp-size-inputs-icon`, `--vp-size-inputs-leading-icon`, `--vp-size-inputs-stroke`, `--vp-space-clear-hit`, `--vp-space-inline-xs`, `--vp-space-input-block-inset`, `--vp-space-input-inline-inset`, `--vp-space-input-label-gap`, `--vp-space-stack-lg`, `--vp-type-body-m-line-height`, `--vp-type-body-m-size`, `--vp-type-body-m-weight`, `--vp-type-body-s-weight`, `--vp-type-control-label-weight`, `--vp-type-input-caption-line-height`, `--vp-type-input-caption-size`, `--vp-type-input-helper-line-height`, `--vp-type-input-text-line-height`, `--vp-type-input-text-size`.

Batch tokens left **to rename**: `--vp-size-inputs-field`, `--vp-size-inputs-icon`, `--vp-size-inputs-leading-icon`, `--vp-size-inputs-stroke`.

Shared consumers (existing specs and batch rules retained):

- `--vp-size-inputs-field`: dropdown, date-field.
- `--vp-size-inputs-icon`: tabs, dropdown, calendar, search-bar, dropdown-menu, select-box, select.
- `--vp-size-inputs-leading-icon`: stepper, keypad-ios, pin-input.
- `--vp-size-inputs-stroke`: tabs, dropdown, date-field, calendar, text-area, dropdown-menu, stepper, select-box, special-text-field, select, keypad-ios, pin-input, input, segment-tab.

Final gates:

`npm run tokens:publish && npm run ds:ontology && npm run ds:check`

```text
> tokens:publish
> node packages/tokens/scripts/publish-all.mjs

Published 75 spacing tokens, 140 identical aliases; 72 unmatched legacy names preserved.
Published 428 color tokens; 222 aliases.
Published 0 component exceptions.
Published 7 layout tokens; 0 scoped aliases; 0 unmatched names.
Published 72 motion tokens.
Published 37 radius tokens; 210 scoped aliases; 42 unmatched names.
Published 15 shadow tokens; 0 scoped aliases; 0 unmatched names.
Published 278 size tokens; 291 scoped aliases; 205 unmatched names.
Published typography.css and typography.ts
> ds:ontology
> node packages/design-system/scripts/ontology.mjs && node packages/design-system/scripts/playbook-data.mjs

Published 101 component specs.
playbook: 1037 token rows; components 3/101 pass all checks
> ds:check
> node packages/tokens/scripts/publish-all.mjs --check && node packages/design-system/scripts/ontology.mjs --check && node packages/design-system/scripts/playbook-data.mjs --check && node --test packages/tokens/scripts/spacing.test.mjs packages/tokens/scripts/color.test.mjs packages/tokens/scripts/typography.test.mjs packages/tokens/scripts/radius.test.mjs packages/tokens/scripts/size.test.mjs packages/tokens/scripts/shadow.test.mjs packages/tokens/scripts/layout.test.mjs packages/tokens/scripts/exceptions.test.mjs

Checked 75 spacing tokens, 140 identical aliases; 72 unmatched legacy names preserved.
Checked 428 color tokens; 222 aliases.
Checked 0 component exceptions.
Checked 7 layout tokens; 0 scoped aliases; 0 unmatched names.
Checked 72 motion tokens.
Checked 37 radius tokens; 210 scoped aliases; 42 unmatched names.
Checked 15 shadow tokens; 0 scoped aliases; 0 unmatched names.
Checked 278 size tokens; 291 scoped aliases; 205 unmatched names.
Checked typography.css and typography.ts
Checked 101 component specs.
playbook: 1037 token rows; components 3/101 pass all checks
✔ every palette path follows the standard grid or an owner/purpose name (0.597375ms)
✔ publisher rejects off-grid steps, malformed owners and nested purpose names (12.615917ms)
✔ all added swatches and bank owner identities retain their shipped values (1.119583ms)
✔ all original palette families and duplicate swatches survive verbatim (5.882041ms)
✔ every semantic has a role, description, all modes, and resolving references (1.151708ms)
✔ brand, buttons, neutral inverse, overrides and alpha retain shipped values (0.105083ms)
✔ published aliases preserve every inventoried declaration in their namespace (64.699542ms)
✔ color: rejects raw semantic colors (2.249ms)
✔ color: rejects dangling palette references (1.842542ms)
✔ color: rejects missing descriptions (1.996834ms)
✔ color: rejects out-of-range alpha (1.557542ms)
✔ all outputs are deterministic and generated solely from source (11.447875ms)
✔ exceptions: primitive references, descriptions, component scopes and generated parity (107.625375ms)
✔ exceptions: rejects unresolved references and semantic references (71.096291ms)
✔ exceptions: rejects missing description and unknown component id (62.934541ms)
✔ exceptions: publishes a valid component token in all modes (20.90775ms)
✔ exceptions: validates every mode override (25.7835ms)
✔ layout: semantic descriptions and references resolve in every mode (1.355584ms)
✔ layout: rejects raw semantic dimensions (50.092291ms)
✔ layout: rejects missing semantic descriptions (28.876833ms)
✔ layout: rejects dangling semantic references (23.980125ms)
✔ layout: publishing is deterministic (21.379375ms)
✔ layout: G5 matches every generated artifact (0.914042ms)
✔ layout: only semantic tokens, exact dimensions and calculated clearance (0.168084ms)
✔ all app layouts import all four CSS files directly after typography (2.175583ms)
✔ central legacy stylesheet loads radius and size migration aliases (1.666333ms)
✔ radius: semantic descriptions and references resolve in every mode (0.543375ms)
✔ radius: rejects raw semantic dimensions (41.267083ms)
✔ radius: rejects missing semantic descriptions (34.970209ms)
✔ radius: rejects dangling semantic references (20.301667ms)
✔ radius: publishing is deterministic (23.669375ms)
✔ radius: G5 matches every generated artifact (0.799333ms)
✔ radius: every legacy alias preserves units, values and selectors; all other names are listed (17.601417ms)
✔ radius: core scale matches the architecture (0.216666ms)
✔ radius: every brand resolves the specified roles (0.110792ms)
✔ radius: migrate identical legacy values and preserve unmatched names (0.11625ms)
✔ shadow: semantic descriptions and references resolve in every mode (0.558458ms)
✔ shadow: rejects raw semantic dimensions (26.434375ms)
✔ shadow: rejects missing semantic descriptions (32.245333ms)
✔ shadow: rejects dangling semantic references (33.042ms)
✔ shadow: publishing is deterministic (31.855458ms)
✔ shadow: G5 matches every generated artifact (0.638583ms)
✔ shadow: effects retain exact Figma values (0.168417ms)
✔ shadow: core colors reference the palette (0.132208ms)
✔ shadow: Glass retains its backdrop blur (0.060708ms)
✔ size: semantic descriptions and references resolve in every mode (0.534958ms)
✔ size: rejects raw semantic dimensions (42.973541ms)
✔ size: rejects missing semantic descriptions (27.786417ms)
✔ size: rejects dangling semantic references (22.927667ms)
✔ size: publishing is deterministic (33.160458ms)
✔ size: G5 matches every generated artifact (1.083125ms)
✔ size: every legacy alias preserves units, values and selectors; all other names are listed (19.10825ms)
✔ size: architecture roles have exact px values (0.159459ms)
✔ W3C dimensions and semantic references match the read-only spacing-system source (4.871333ms)
✔ every legacy alias preserves all existing declared values; unmatched names are documented (11.955125ms)
✔ all global app entries load new token CSS after the existing token bridge (8.84875ms)
✔ all composites reference typed core values, carry descriptions and preserve host measurements (8.253125ms)
✔ typography: rejects raw semantic values (0.7635ms)
✔ typography: rejects references to the wrong core type (0.628ms)
✔ typography: rejects dangling core references (0.748375ms)
✔ typography: rejects blank descriptions (0.835375ms)
✔ typography: rejects missing GSM modes (0.483417ms)
✔ typography: rejects non-pixel core dimensions (0.319375ms)
✔ typography: rejects divergent legacy tuples (0.690875ms)
✔ generated outputs are deterministic and --check detects missing outputs and drift without writing (282.607291ms)
﹣ Chromium: brand metrics and pixel-identical existing typography with versus without generated CSS (0.168958ms) # Set VSP_TYPOGRAPHY_BROWSER=1 on a host that permits Chromium and local HTTP servers.
✔ native semantic styles are removed; legacy tuples retain exact core references (3.033042ms)
ℹ tests 67
ℹ suites 0
ℹ pass 66
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 589.125291
```

Requested status command:

```text
button 8/10 [["css",["../../ui/button.css"]],["adapter",["apps/core/components/ui/button.tsx (131 dòng): className=, style=, cn("]]]
text-field 10/10 []
tab 8/10 [["css",["../../ui/inputs.css"]],["adapter",["apps/core/components/ui/tab.tsx (143 dòng): className=, style=, cn(, variant ==="]]]
```

`node scripts/playbook-shots.mjs /tmp/pb-now ~/Documents/vsp-ui/dls-baselines/pb`

```text
pages 58; errors 0
IDENTICAL
```

`node scripts/core-payment-shots.mjs /tmp/cp-now ~/Documents/vsp-ui/dls-baselines/cp`

```text
states 120; page errors 0
IDENTICAL
```

Earlier captures, retained as evidence of transient image loading:

```text
pages 58; errors 0
CHANGED
bank-link-content: 560 px
bank-logo: 485 px
history-transaction-row: 676 px
linked-bank-picker: 1798 px
```

```text
pages 58; errors 0
IDENTICAL
```

```text
pages 58; errors 0
CHANGED
linked-bank-picker: 828 px
```

```text
states 120; page errors 1
IDENTICAL
```

```text
states 120; page errors 0
CHANGED
F08-S01: page.goto: net::ERR_ABORTED at http://localhost:3366/core-wa
```

```text
states 120; page errors 0
IDENTICAL
```

```text
pages 58; errors 0
CHANGED
linked-bank-picker: 828 px
```

The first core run printed IDENTICAL but counted one page error without exposing its message. A separate direct Text Field browser inspection reported no page errors and six fields. The final rerun above is the authoritative result.

## Tab · reverted

Attempted files: `packages/design-system/components/composite/tab/{tab.tsx,tab.css,spec.json,usage.md}`, `apps/core/components/ui/tab.tsx`, `packages/design-system/components/ui/inputs.css`, exceptions source/generated files, and generated ontology/status. The DLS ui entry already was a pure re-export. All Tab-specific changes were reverted, preserving the accepted Text Field migration.

The attempt moved compact primary, secondary pills and notification dots from the core adapter into DLS, retained standard-primary inset/scroll behavior, added an explicit dark tone, used owned slot classes/data modifiers, and made the core adapter a pure re-export. Eight component-scoped typography exceptions were attempted; none survive.

Blocker: the existing canonical secondary variant renders SegmentTab, while the core adapter renders a different pill layout under the same variant/size contract. Applying the core presentation to the single implementation changes the gallery's two secondary examples. The Tab playbook page changed by 8,923 pixels. Selecting the old SegmentTab default instead would discard the current core adapter behavior. Reconciliation requires an explicit presentation/API and caller decision, prohibited by this task's frozen gallery/screens. The attempt also inherited alternate-list padding on standard primary tabs; that is locally fixable, but cannot resolve the secondary-contract conflict. The whole component was reverted as instructed.

The attempted batch-rule removal also needed to account for `createInputClassNames`' dynamic output, not only literal class consumers. All rejected Tab removals were restored. Additional playbook differences outside Tab were not separately certified as image-only; their exact outputs are preserved below rather than excused.

Exception tokens (attempted; all reverted):

| Token | Value / primitive | Why no semantic fits |
|---|---|---|
| `--vp-x-tab-type-caption-m-family` | ["Inter", "system-ui", "sans-serif"] `{font.family.inter}` | tab: preserves type-caption-m-family for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-line-height` | 20px `{font.line-height.20}` | tab: preserves type-caption-m-line-height for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-size` | 12px `{font.size.12}` | tab: preserves type-caption-m-size for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-subtle-family` | ["Inter", "system-ui", "sans-serif"] `{font.family.inter}` | tab: preserves type-caption-m-subtle-family for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-subtle-line-height` | 20px `{font.line-height.20}` | tab: preserves type-caption-m-subtle-line-height for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-subtle-size` | 12px `{font.size.12}` | tab: preserves type-caption-m-subtle-size for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-subtle-weight` | 500 `{font.weight.medium}` | tab: preserves type-caption-m-subtle-weight for this component only; no shared semantic role fits this treatment. |
| `--vp-x-tab-type-caption-m-weight` | 600 `{font.weight.semibold}` | tab: preserves type-caption-m-weight for this component only; no shared semantic role fits this treatment. |

Semantic tokens used in the attempt:

`--vp-color-background-contextual-danger`, `--vp-color-background-contextual-white`, `--vp-color-background-surface-secondary`, `--vp-color-border-focus-ring`, `--vp-color-border-inverse-strong`, `--vp-color-border-primary`, `--vp-color-border-secondary`, `--vp-color-foreground-black`, `--vp-color-foreground-primary`, `--vp-color-foreground-secondary`, `--vp-color-foreground-white`, `--vp-motion-control-duration`, `--vp-motion-control-easing`, `--vp-motion-input-tab-duration`, `--vp-radius-chip`, `--vp-size-focus-ring`, `--vp-size-inputs-control`, `--vp-size-inputs-focus-stroke`, `--vp-size-inputs-key-gap`, `--vp-size-touch-target`, `--vp-space-inline-sm`, `--vp-space-inline-xs`, `--vp-space-input-block-inset`, `--vp-space-input-inline-inset`, `--vp-space-screen-inset`, `--vp-space-section-gap`, `--vp-space-stack-lg`, `--vp-space-stack-md`, `--vp-space-stack-sm`, `--vp-type-body-s-family`, `--vp-type-body-s-line-height`, `--vp-type-body-s-size`, `--vp-type-body-s-weight`, `--vp-type-body-xs-family`, `--vp-type-body-xs-line-height`, `--vp-type-body-xs-size`, `--vp-type-body-xs-weight`, `--vp-type-control-label-weight`, `--vp-type-input-text-line-height`, `--vp-type-input-text-size`, `--vp-type-title-xs-family`, `--vp-type-title-xs-line-height`, `--vp-type-title-xs-size`, `--vp-type-title-xs-subtle-family`, `--vp-type-title-xs-subtle-line-height`, `--vp-type-title-xs-subtle-size`, `--vp-type-title-xs-subtle-weight`, `--vp-type-title-xs-weight`.

Batch tokens left **to rename**: `--vp-size-inputs-control`, `--vp-size-inputs-focus-stroke`, `--vp-size-inputs-key-gap`.

Shared consumers (existing specs and batch rules retained):

- `--vp-size-inputs-control`: tabs, special-text-field, select, pin-input, input, segment-tab.
- `--vp-size-inputs-focus-stroke`: tabs, calendar, search-bar, dropdown-menu, select-box, special-text-field, select, keypad-ios, pin-input, input, segment-tab.
- `--vp-size-inputs-key-gap`: dropdown, dropdown-menu, select, segment-tab.

Gates for the rejected Tab attempt:

`npm run tokens:publish && npm run ds:ontology && npm run ds:check`

```text
> tokens:publish
> node packages/tokens/scripts/publish-all.mjs

Published 75 spacing tokens, 140 identical aliases; 72 unmatched legacy names preserved.
Published 428 color tokens; 222 aliases.
Published 8 component exceptions.
Published 7 layout tokens; 0 scoped aliases; 0 unmatched names.
Published 72 motion tokens.
Published 37 radius tokens; 210 scoped aliases; 42 unmatched names.
Published 15 shadow tokens; 0 scoped aliases; 0 unmatched names.
Published 278 size tokens; 291 scoped aliases; 205 unmatched names.
Published typography.css and typography.ts
> ds:ontology
> node packages/design-system/scripts/ontology.mjs && node packages/design-system/scripts/playbook-data.mjs

Published 101 component specs.
playbook: 1037 token rows; components 4/101 pass all checks
> ds:check
> node packages/tokens/scripts/publish-all.mjs --check && node packages/design-system/scripts/ontology.mjs --check && node packages/design-system/scripts/playbook-data.mjs --check && node --test packages/tokens/scripts/spacing.test.mjs packages/tokens/scripts/color.test.mjs packages/tokens/scripts/typography.test.mjs packages/tokens/scripts/radius.test.mjs packages/tokens/scripts/size.test.mjs packages/tokens/scripts/shadow.test.mjs packages/tokens/scripts/layout.test.mjs packages/tokens/scripts/exceptions.test.mjs

Checked 75 spacing tokens, 140 identical aliases; 72 unmatched legacy names preserved.
Checked 428 color tokens; 222 aliases.
Checked 8 component exceptions.
Checked 7 layout tokens; 0 scoped aliases; 0 unmatched names.
Checked 72 motion tokens.
Checked 37 radius tokens; 210 scoped aliases; 42 unmatched names.
Checked 15 shadow tokens; 0 scoped aliases; 0 unmatched names.
Checked 278 size tokens; 291 scoped aliases; 205 unmatched names.
Checked typography.css and typography.ts
Checked 101 component specs.
playbook: 1037 token rows; components 4/101 pass all checks
✔ every palette path follows the standard grid or an owner/purpose name (1.398291ms)
✔ publisher rejects off-grid steps, malformed owners and nested purpose names (10.516458ms)
✔ all added swatches and bank owner identities retain their shipped values (0.55875ms)
✔ all original palette families and duplicate swatches survive verbatim (3.546708ms)
✔ every semantic has a role, description, all modes, and resolving references (1.055ms)
✔ brand, buttons, neutral inverse, overrides and alpha retain shipped values (0.112542ms)
✔ published aliases preserve every inventoried declaration in their namespace (58.522958ms)
✔ color: rejects raw semantic colors (1.958292ms)
✔ color: rejects dangling palette references (1.8075ms)
✔ color: rejects missing descriptions (2.125708ms)
✔ color: rejects out-of-range alpha (1.551125ms)
✔ all outputs are deterministic and generated solely from source (6.023417ms)
✔ exceptions: primitive references, descriptions, component scopes and generated parity (93.802083ms)
✔ exceptions: rejects unresolved references and semantic references (84.13275ms)
✔ exceptions: rejects missing description and unknown component id (31.957375ms)
✔ exceptions: publishes a valid component token in all modes (11.397792ms)
✔ exceptions: validates every mode override (22.808208ms)
✔ layout: semantic descriptions and references resolve in every mode (0.536625ms)
✔ layout: rejects raw semantic dimensions (26.499167ms)
✔ layout: rejects missing semantic descriptions (21.600708ms)
✔ layout: rejects dangling semantic references (23.838917ms)
✔ layout: publishing is deterministic (16.633833ms)
✔ layout: G5 matches every generated artifact (0.497625ms)
✔ layout: only semantic tokens, exact dimensions and calculated clearance (0.125209ms)
✔ all app layouts import all four CSS files directly after typography (0.902583ms)
✔ central legacy stylesheet loads radius and size migration aliases (0.425542ms)
✔ radius: semantic descriptions and references resolve in every mode (0.560542ms)
✔ radius: rejects raw semantic dimensions (38.0925ms)
✔ radius: rejects missing semantic descriptions (20.803125ms)
✔ radius: rejects dangling semantic references (23.269416ms)
✔ radius: publishing is deterministic (18.524417ms)
✔ radius: G5 matches every generated artifact (0.651208ms)
✔ radius: every legacy alias preserves units, values and selectors; all other names are listed (15.657959ms)
✔ radius: core scale matches the architecture (0.191625ms)
✔ radius: every brand resolves the specified roles (0.103458ms)
✔ radius: migrate identical legacy values and preserve unmatched names (0.11675ms)
✔ shadow: semantic descriptions and references resolve in every mode (0.517458ms)
✔ shadow: rejects raw semantic dimensions (28.082083ms)
✔ shadow: rejects missing semantic descriptions (22.319459ms)
✔ shadow: rejects dangling semantic references (23.990042ms)
✔ shadow: publishing is deterministic (18.277292ms)
✔ shadow: G5 matches every generated artifact (0.496958ms)
✔ shadow: effects retain exact Figma values (0.126042ms)
✔ shadow: core colors reference the palette (0.128833ms)
✔ shadow: Glass retains its backdrop blur (0.063166ms)
✔ size: semantic descriptions and references resolve in every mode (0.618ms)
✔ size: rejects raw semantic dimensions (33.638417ms)
✔ size: rejects missing semantic descriptions (21.5635ms)
✔ size: rejects dangling semantic references (20.393167ms)
✔ size: publishing is deterministic (24.7985ms)
✔ size: G5 matches every generated artifact (0.801667ms)
✔ size: every legacy alias preserves units, values and selectors; all other names are listed (16.470417ms)
✔ size: architecture roles have exact px values (0.266ms)
✔ W3C dimensions and semantic references match the read-only spacing-system source (3.339334ms)
✔ every legacy alias preserves all existing declared values; unmatched names are documented (18.631417ms)
✔ all global app entries load new token CSS after the existing token bridge (4.042042ms)
✔ all composites reference typed core values, carry descriptions and preserve host measurements (5.86775ms)
✔ typography: rejects raw semantic values (0.657667ms)
✔ typography: rejects references to the wrong core type (0.393834ms)
✔ typography: rejects dangling core references (0.335625ms)
✔ typography: rejects blank descriptions (0.343083ms)
✔ typography: rejects missing GSM modes (0.366833ms)
✔ typography: rejects non-pixel core dimensions (0.291ms)
✔ typography: rejects divergent legacy tuples (0.649541ms)
✔ generated outputs are deterministic and --check detects missing outputs and drift without writing (311.563ms)
﹣ Chromium: brand metrics and pixel-identical existing typography with versus without generated CSS (0.128833ms) # Set VSP_TYPOGRAPHY_BROWSER=1 on a host that permits Chromium and local HTTP servers.
✔ native semantic styles are removed; legacy tuples retain exact core references (2.850666ms)
ℹ tests 67
ℹ suites 0
ℹ pass 66
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 590.364958
```

Requested status command:

```text
button 8/10 [["css",["../../ui/button.css"]],["adapter",["apps/core/components/ui/button.tsx (131 dòng): className=, style=, cn("]]]
text-field 10/10 []
tab 10/10 []
```

`node scripts/playbook-shots.mjs /tmp/pb-now ~/Documents/vsp-ui/dls-baselines/pb`

```text
pages 58; errors 0
CHANGED
select-box: 1169 px
tab: 8923 px
item-list: 681 px
card: 2095 px
image-frame: 83917 px
```

`node scripts/core-payment-shots.mjs /tmp/cp-now ~/Documents/vsp-ui/dls-baselines/cp`

```text
states 120; page errors 0
IDENTICAL
```

## Final result / not done

Retained: the exception publishing/validation layer and Text Field migration. No component exceptions or new semantic tokens remain. Text Field is 10/10; Button and Tab are back to their original 8/10 architecture status and retain their adapters/batch styles. Their migrations are not complete; the exact blockers and rejected gate outputs are above. Shared batch tokens remain explicitly "to rename" until their other consumers migrate. No other component or screen was changed to bypass a failed gate.

The final retained tree passed the token/ontology/test gates and both prescribed pixel gates. `git diff --check` passed. The optional typography browser test remains skipped by its existing environment switch; the mandatory playbook and core-payment browser gates were run. No gate script, baseline, gallery/playbook, frozen component set, commit or remote was changed.
