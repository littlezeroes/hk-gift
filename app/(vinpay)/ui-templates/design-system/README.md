# VSP design system explorer

Route: `/ui-templates/design-system`.

The page reads the canonical generated manifest from `../_dls/manifest.json`: all 586 tokens, 22 text styles, the complete spacing scale and 37 registry entries. Both light/dark token definitions are shown alongside the browser’s resolved value in the selected theme. Color swatches use CSS token references, with no private palette.

`api.json` is extracted from the canonical `components/ui/*.tsx` TypeScript AST, including actual Props interfaces, inherited types, component signatures, CVA variant keys and literal-union props. This corrects stale registry examples such as Header’s old onBack prop and the missing Button size=40 option. Props not explicitly redeclared remain available through the displayed inherited React type.

`samples.tsx` imports 20 actual components for interactive examples. The PIN example also composes KeypadIOS. Inputs, selection controls, tabs, variants and action feedback are interactive. The Card registry entry is explicitly marked legacy code-only and is not used as a DLS surface; Section provides grouped surfaces.

The shared provider supplies VSP light and dark tokens. The explorer owns no global theme state and changes no canonical component files. All four app libraries and the Figma DLS are linked from its header. Source and component SHA-256 hashes are available in the page.

Validation: scoped TypeScript passes. Browser verification uses the coordinating agent’s isolated preview server after its source snapshot refresh.

Regenerate the API with `node scripts/ui-templates/sync-component-api.cjs`. Override the source using `--source=/path/to/canonical-vsp` or `VSP_DLS_SOURCE`. Use `--check` to verify the generated API without writing files. The helper also exports `syncComponentAPI({ source, check })` for the main DLS sync command.

Final production-preview QA (`localhost:3202`): all 586 token rows, 22 type samples, 37 component entries and 20 live samples render without runtime errors. Category counts sum exactly to 586 (85 semantic, 25 radius, 143 typography, 14 effects, 3 component, 34 layout/spacing, 282 primitives/aliases). Token search and keyboard focus work. Theme switch changes computed canvas background from `rgb(255,255,255)` to `rgb(18,18,18)` and foreground from `rgb(8,8,8)` to `rgb(253,253,253)`. Checkbox, invalid-email validation and PIN keypad interactions pass. Mobile width 393px has no horizontal overflow. Legacy Card warning is present. API generation and `--check` pass.
