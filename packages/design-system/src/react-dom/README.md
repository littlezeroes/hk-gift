# VinClub V15 · React DLS

React DOM components for Home V15 and its embedded Utilities screen. These are regular React components; consumers do not need React Native or Expo.

Use the `web-v15-22` profile when preserving V15. The profile keeps the measured 22px inset, existing typography, glass optics, membership artwork and layout. It extends the canonical VSP DLS export; it does not silently replace it with the 24px native/export profile.

- Web consumers that import V15 styles directly also import `@vsp/tokens/playbook.css` for semantic spacing, colour, radius and layout roles.
- Canonical semantic colours: `src/tokens/generated.ts` → `tokens.css`.
- Versioned preservation values and runtime visual configuration: `tokens/react-dom-v15.json`.
- Component structure and styles: this directory.
- Membership thresholds, account data, API state and route callbacks: consumer application.
- SVG paths, raster assets and procedural geometry remain artwork. Responsive query thresholds and CSS `@property` initial values are compile-time descriptors.
- `HomeHeader`, `HomeStatusBar`, `HomeSearchFrame`, `SiriSearch`, `DiscoveryRail`, `HomeBottomBar`, `HomeQrMark`, `FluidSurface` and `useCardTilt` own Home presentation and interaction. Consumer wrappers retain search fixtures, answer policy, account state and navigation callbacks.
- The versioned profile includes `portableDefaults`, semantic `roles`, named runtime settings and explicit runtime/context variable contracts. `tokens.css` uses zero-specificity defaults so existing app theme/font values keep priority.
- Portable self-hosted fonts live in `assets/fonts` and `fonts.portable.css`; `asset-manifest.json` records membership artwork URLs and hashes. Sync restores these exact URLs. Content images supplied through banner props remain consumer data.
- Utility-based atoms require Tailwind CSS 4 to scan the installed React sources. This CSS framework dependency is explicit in `profile.json`; its required base utility tokens have portable defaults.

Run `node scripts/build-react-dom.mjs` before building the registry. `node scripts/build-registry.mjs` emits `/r/vinclub-v15-react.json`, including React sources, styles and generated tokens. Existing public asset paths are dependencies of the membership/material components.

In `vinclub-prototype`, install with `node scripts/dls/sync.mjs`, then run `node scripts/dls/audit.cjs` and `node scripts/dls/token-parity.cjs`. Installed files are generated copies; edit the DLS source and sync again.

App imports use `@vsp-dls/*`. Existing Button and GlassBar import paths re-export these components so they do not maintain separate implementations.

In `vinclub-prototype`, run `node scripts/dls/audit-home-contract.cjs` for source parity, static token dependencies, literal declarations, consumer UI ownership and artwork hashes. The Home migration evidence under `docs/dls/home-v15-migration/` preserves the original baseline; a passed audit applies to the listed web cases, not every destination or native platform.

## Notification center

`Header` and `Tab` port the current native DLS specs to React DOM, including the x52 left title, V-app chevron, primary40 underline and semantic colours. `NotificationCenter` composes them with `Button` and `NotificationImage`. It uses VSP Inter typography, flat article surfaces and the compact 8px image/action shape.

Generated bell, default, savings and rewards artwork live in `assets/notifications`; prompt provenance is `assets/notifications/prompts.json`. Inter webfonts live in `assets/fonts`. The local sync installer copies `assets/*` into the consumer `public/vsp-dls/*`; those binary files are deliberately excluded from the text registry. Registry-only installs must copy that asset directory too.

The consumer owns notification data and read persistence. Pass `defaultImage` and `notificationIcon`; missing/failed image URLs fall back to the default cover and a failed default ends at a neutral surface without a retry loop. Native status chrome remains OS-owned; `HeaderStatusChrome` is preview-only.

Notification detail correction: `Header background={false}` overlays the full-width hero; `FixedBottom` owns the action group and passes through the original DLS Button size48 variants without radius, colour or background overrides. Bell revision2 is frosted neutral glass; provenance is `assets/notifications/bell-glass-v2-prompt.json`.
