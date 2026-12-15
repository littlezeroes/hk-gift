# @vsp/tokens

Shared token package in the handoff monorepo. `tokens/` preserves the exact Native source contracts; `src/tokens/` is generated portable TypeScript and CSS. `legacy/` contains the explicitly separate restored web profile and correspondence inventory.

Run from handoff root: `npm run tokens:generate`, `npm run tokens:check`, `npm run ds:parity`. The strict parity command is expected to fail while runtime bindings remain missing.

Public exports: `@vsp/tokens/generated`, `@vsp/tokens/components`, `@vsp/tokens/web.css`, `@vsp/tokens/legacy`, `@vsp/tokens/legacy.css`, `@vsp/tokens/contracts/*`, `@vsp/tokens/legacy-contracts/*`, `@vsp/tokens/bindings`.

`bindings.json` paths are relative to this package, pointing into `../design-system`. Native source is read-only; override its location with `NATIVE_DLS_ROOT`. Audit reports are written to `apps/design-system-docs/reports`. All three modes retain exact source names, aliases, and values. Canonical definitions matching does not mean every React component has migrated.
