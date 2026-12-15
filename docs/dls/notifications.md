# VSP notifications

Source: https://www.figma.com/design/k8O71GbRiiWsL0xG0f1qSh?node-id=40050476-132715

React DLS source: vsp-design-os/src/adapters/react-dom/notification-center.tsx and notification-center.module.css. Installed with node scripts/dls/sync.mjs. Visual declarations use the versioned DLS tokens; font-face weights are compile-time descriptors.

Home bell and profile notifications open the same full-screen center. Three categories, date grouping, truncated preview copy, exact exported assets, detail view, local read persistence, keyboard tabs, Escape/back and focus return are implemented. Content is Figma fixture data; no backend or real transaction notification delivery is connected. Detail actions dismiss the preview.

Standalone preview: /vinclub-home/notifications. Native Home suppresses fake status/home chrome; the framed V15 preview shows it.

Browser validation: 375, 393, 430 and 440px widths, no horizontal overflow; all three tabs, open/close details, reload persistence, Escape, focus return, no page errors, and QR shader canvas retained. DLS typecheck and lint passed. Root prototype typecheck has existing errors outside the changed notification files.

The MCP reference asset for the information icon incorrectly contained a plus. information.svg is an exact SVG_STRING export from the visible Figma iconSystem node; see notification-assets.json.

## DLS refinement · 2026-11-09

Header now composes the React DLS Header (left Title/M 18/24, x52, original DLS chevron) and primary40 Tab with semantic black/grey colours. Typography is VSP Inter. The layered 28px article shape is replaced by a flat surface; cover and compact actions use radius8, with a 1px secondary footer separator.

Four new images were generated with the built-in image tool: transparent glass bell, default envelope, savings growth, rewards gift. Originals remain untouched; optimized copies live at `public/vsp-dls/notifications`, with source assets and fonts in the React DLS asset directory. Prompt set: notification-art-prompts.json.

Validation: DLS typecheck/lint pass; all three tabs and keyboard switching; local read persistence; missing image default; aborted image request default; Home bell open/close and focus return; QR canvas retained; no horizontal overflow at widths375/393/430/440. Render/token evidence is in notification-check.json and notification-token-check.json.

### Detail correction

Header uses the transparent DLS variant over the edge-to-edge image. Footer composes the new React DLS FixedBottom port with untouched Button atoms (48px, original primary/secondary and full radius). Previous notification-specific button overrides were removed. Bell2 is neutral frosted glass without the metal/gold rim. See notification-detail-check.json and public/vsp-dls/notifications/bell-glass-v2-prompt.json.

### Reminder glass reference

The approved material reference is the existing Reminder pack: /ui-templates/sumeria/home/icons/clear/{otp,bill,offer}@3x.png, consumed by wallet-reminders.tsx. The source material kit is clear-crystal in visual-system/data.ts: clear optical crystal, thick refractive edges, black lacquer symbol/details. Bell revision3 is generated against those exact three images; material provenance and full built-in imagegen prompt live at public/vsp-dls/notifications/reminder-crystal-style.json.
