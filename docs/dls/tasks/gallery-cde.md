# Task · Component Gallery: add every component from batches C, D, E (+ missing B ones)

Page: `app/(core)/component-gallery/page.tsx` (read it fully first — follow its existing pattern: `Block`, `V`, `Missing`, `Note`, constants, CSS). Do not change any component, token or screen. Do not commit or push.

## What to add
One `Block` per component in `packages/design-system/components/{base,composite}/` that is not yet on the page (C: card, section, bottom-sheet, sheet, sheet-header, dialog, popover, toast-bar, sonner, inform-message, feedback-state, glass-bar, glass-surface, scroll-area, screen, top-nav-bar, button-group, pagination, breadcrumb, table, empty-visual, image-frame; D: product components; E: remaining; B leftovers: input, select, dropdown-menu, tabs, keyboard). Add each to the `nav` list.

## Variants: exactly as real screens use them, never invented
1. For each component read its `spec.json` (props, states) and `usage.md` (cited call sites).
2. Render every Figma axis value listed in `docs/dls/figma/variant-axes.json` for that component. If code cannot produce a Figma value, add a `<Missing label="Figma: …" />` cell.
3. Render every prop/state the code supports (from spec.json). Label each cell with the exact props.
4. **Content and props must be copied from a real call site** (grep `app/` and `apps/` for `<ComponentName`). Use the same wrapper sizes, logos (`@registry/blocks/recipient/bank-logo` BankLogo size 26 inside item prefixes), copy text, amounts (`500.000đ`, đ attached). Never placeholder text like "Lorem" or "Label".
5. Overlays (sheet, dialog, popover, toast, tooltip): render open, inside a 390-wide `cg-phone` frame with enough height; use the same props real screens pass. Never trigger `alert()`.
6. Components that only make sense in a screen (screen, scroll-area, top-nav-bar, glass-bar): render inside `cg-phone`.
7. Interaction-only states → `<Note>` cell.

## Check before finishing
- Load http://localhost:3366/component-gallery with Playwright (`require('playwright')` from `/Users/huykieu/Documents/vsp-ui/prototype/package.json`, channel 'chrome'): 0 page errors, every block id present. If the browser cannot launch, say so in the summary.
- Report in `docs/dls/tasks/gallery-cde-report.md`: per component, cells added, Missing cells (Figma has, code lacks), and the call site each cell copies.
