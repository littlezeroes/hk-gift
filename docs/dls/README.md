# DLS standard tokens

Read [ARCHITECTURE.md](ARCHITECTURE.md) first; it takes precedence over the older migration notes below and `component-authoring.md` where they disagree. Sources live in `packages/tokens/source/*.tokens.json`; publish with `npm run tokens:publish`, verify with `npm run ds:check`. Keep `packages/tokens/src/` unchanged.

New CSS uses `--vp-` and kebab-case: `--vp-space-card-padding`, `--vp-color-foreground-primary`, `--vp-type-title-m-size`. Colours use the seven Figma roles and modes `vp-light`, `vp-dark`, `gsm`. Primary brand/button fills are gold for VP and cyan for GSM; neutral black brand-era aliases point to `inverse-strong`. Existing `--vsp-*` names are migration aliases only. Typography publishes 23 web styles, including Caption/S-Caps-Dot; native tuples exist only as compatibility aliases. Title/M remains -0.1px.

See [step-3c-report.md](tasks/step-3c-report.md) for mappings, conflicts, compatibility limits and verification evidence. `/tokens` reads generated role references and mode values directly.

---

# React DLS migration · VinClub V15

The Home V15 and embedded Utilities UI consume React DOM components from `@vsp-dls/*`. The local installation lives in `apps/vinclub/dls/react`; its source of truth is `vsp-design-os/src/adapters/react-dom`.

The versioned `web-v15-22` profile preserves the existing design. It keeps 22px insets, actual typography, material colours, corner geometry and motion values, independently of the canonical native/export profile. New UI components are registered in the DLS at `public/r/vinclub-v15-react.json`.

Moved components include Button, TextButton, Skeleton, GlassBar, GlassSurface, AssetSummary, MembershipCardFace, DiscoveryBanner, DiscoverySheet, WalletPanel, ServiceGrid, ServiceItem, ServiceIcon, PaymentGuide, ComposerLoader, ActivationLabel and ContourPattern. The 10 wallet layouts are a DLS example.

Feature code retains balances, membership qualification policy, search data, navigation and flow state. Existing Button/GlassBar import paths re-export the DLS; they do not carry separate implementations.

## Update

In the DLS repository:

```sh
node scripts/build-react-dom.mjs
npm run typecheck
npm run gate:lint
node scripts/build-registry.mjs
```

In this repository:

```sh
node scripts/dls/sync.mjs
node scripts/dls/audit.cjs
node scripts/dls/token-parity.cjs
```

Edit the DLS source and sync; do not edit the installed copies or stylesheet wrappers.

## Evidence

- `audit.json`: 29 migrated stylesheets, 11,381 declarations, zero unbound literal colours or absolute design dimensions in the audited declarations.
- `token-parity.json`: six browser states compare the token-bound render against the same render with those tokens resolved back to their original literal values. Geometry, typography, spacing, colour and shadows match.
- Original Home screenshots at 393×852 and 440×956 were compared with the migrated render: zero changed pixels at pixelmatch threshold 0.1 before the subsequently requested safe-zone and glass/card visual changes.
- DLS TypeScript and existing lint gate pass. The full prototype TypeScript check still reports existing errors elsewhere in the repository; migrated files are checked separately in the DLS.

This is scoped to Home V15, the current embedded Utilities presentation, their local style overlays and the wallet comparison. The rest of the prototype and destination transaction screens are not certified as migrated. SVG paths, image content, viewport proportions and measured runtime geometry are not treated as new palette or spacing constants. Media-query thresholds and CSS `@property` initial values are compile-time descriptors.

See `banner-contract.md` for the final safe-zone and card-ratio rules.
