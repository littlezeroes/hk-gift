# Codex brief — execute docs/dls/PLAN-2DAYS.md

Screens in scope: only those in the Design Engine (http://localhost:3312/), listed in `docs/ui/scope-routes.txt` (`docs/dls/SCOPE.md`).

Read `AGENTS.md`, `docs/dls/PLAN-2DAYS.md`, `docs/dls/ARCHITECTURE.md`. Goal: one source per component (the DLS), screens use DS components, tokens by meaning, **UI unchanged**. Excluded: driver-care, sinhloi. Commit locally after each finished unit; never push.

Tools already in the repo (use them, do not rewrite them):
- `node scripts/dls/one-source.mjs [--list|--lower]` — copies / forwarding files / outside-DLS counts; part of `npm run ds:check`; budget only goes down.
- `node scripts/dls/route-shots.mjs <out> [<base>]` (env ROUTES, AFFECTED, BRANDS, CONC, PORT) — screen pixel gate.
- `node scripts/playbook-shots.mjs <out> <base>` (env ONLY) — playbook pixel gate. Baselines: `~/Documents/vsp-ui/dls-baselines/{pb,routes}`.
- `node scripts/dls/component-origins.mjs`, `screen-inventory.mjs`, `token-coverage.mjs` — measures.
- `docs/ui/tsc-baseline.txt` — 19 pre-existing TS errors; no new ones allowed.

## Order (finish each step before the next)
0. **Route baseline** (no source change before this is done). The dev server runs under `scripts/dls/dev-supervisor.sh` (auto-restart after out-of-memory); never start another server on :3366 and do not warm all routes in parallel. Run `CONC=2 node scripts/dls/route-shots.mjs ~/Documents/vsp-ui/dls-baselines/routes`; then run it again against that baseline: must print IDENTICAL; routes that differ between the two runs are marked unstable in `docs/ui/unstable-routes.txt` and skipped by gates.
1. **Phase 1** — the 12 DLS components used by screens that fail checks: screen, image-frame, wallet-asset-card, icons-home, preview-context, search-bar, service-icon, bank-link-content, earn-benefits, linked-account-card, linked-bank-picker, tabs. Per component: `docs/dls/tasks/ds-standard.md` rules; done = 13/13 + `ds:check` + playbook page IDENTICAL + `AFFECTED=<its files> route-shots` IDENTICAL.
2. **Phase 2** — copies → one source (83 copies, 184 forwarding files; list with `one-source.mjs --list`), one component name at a time, most used first (`docs/ui/component-origins.json`). Steps per PLAN §3 Phase 2: copy's differences become declared DLS variants; rewrite imports to `@vsp/design-system/components/{tier}/{name}/{name}`; delete copies and forwarding files; gates. `one-source.mjs --lower` after each.
3. **Phase 3** — shared components outside the DLS → moved into the DLS (git mv, contract, own CSS, tokens), imports rewritten, old location deleted.
4. **Phase 4** — tokens by meaning at the definition layer (PLAN §3 Phase 4): a reviewed `docs/ui/name-to-token.json`; values equal in all 3 themes → rewrite definition; different → list in `docs/ui/ds-vs-ui.md`, do not pick another token by value.
5. **Phase 5** — literals in screens replaced only when a same-value token with the right role exists; odd values not rounded, listed.
6. **Phase 6** — hand-built screens (`docs/ui/screen-inventory.json`), core-wallet, transfer, vas, insurance, mua-sam, cash-loan first.
7. `npm run ds:handoff`; final measures into `docs/ui/PROGRESS.md`.

## Hard limits (no endless loops)
- At most **2 attempts per unit**. A unit that fails its gates twice: `git checkout -- . && git clean -fd packages apps app registry`, write it to `docs/ui/needs-human.md` with the failing gate output, move on.
- Never edit gate scripts, baselines, `docs/ui/tsc-baseline.txt`, or the one-source budget upwards.
- `FAILED` from a pixel script = invalid capture: rerun once; still FAILED = the unit fails.
- Keep `docs/ui/PROGRESS.md` updated after every unit: unit, result, minutes, measures (one-source counts, % DS components from component-origins).
- Stop when Phase 7 is done or when nothing is left that passes its gates.
