# Plan · 2 days · one source, DS components, tokens, UI unchanged

Owner goal (25/11): at the end everything is **consistent**: screens use **DS components**, values are **tokens**, each component has **one source** (the DLS) — no copies, no forwarding files — and the **UI does not change**. If the shipped UI differs from the DLS, the DLS component is changed to match the UI. Purpose: the Flutter team's AI reads the source and maps component → widget, token → Dart token.
Screens in scope: only those in the Design Engine (http://localhost:3312/) — `docs/dls/SCOPE.md`, `docs/ui/scope-routes.txt`. Everything else (driver-care, sinhloi, concept/exploration screens) is out of scope. Work slowly and correctly; nothing counts as done without its gates.

## 0. Numbers at the start (measured 25/11, scripts in `scripts/dls/`)
| Measure | Script | Start | Target |
|---|---|---|---|
| Uses of shared components by screens that resolve to a DLS component passing every check | `component-origins.mjs` | 940 / 1,350 (70%) | 1,350 / 1,350 |
| Implementations outside the DLS with the same name as a DLS component | (one-source check, §2.1) | 78 | 0 |
| Forwarding files (pure re-exports = second import path) | same | 160 | 0 |
| Shared components that exist only outside the DLS (`registry`, `react-dom`, `vinclub/dls`, adapters) | same | ~80 | 0 (moved into the DLS) |
| DLS components used by screens that fail a check | `component-status.json` | 20 | 0 |
| Token coverage in screen source: spacing / radius / colour / typography | `token-coverage.mjs` | 97.8% / 69.7% / 19.1% / 0.2% | reported per area; see Phase 4–5 |
| Screen files importing no shared component (possibly hand-built UI) | Phase 0 | 415 files, unclassified | classified; hand-built list with owner decision |

## 1. Roles
| Who | Does | Never does |
|---|---|---|
| **Scripts** (deterministic, written and run by Claude) | measuring, import rewrites, deleting forwarding files, value-proven replacements, screenshots, gates, the packet runner | anything needing a design judgement |
| **Codex** (strong model, limited quota) | packets that need judgement: merging a copy's variants into the DLS component, moving a product block into the DLS with a correct contract | choosing scope, editing gates/baselines, pushing |
| **FreeLLMAPI agent** (free models behind one endpoint, weaker and uneven) | small, fully specified packets whose result is checked by machine: bringing one DLS component to 13/13, rewriting one `spec.json` contract, doc comments; second-opinion review of a diff | multi-file refactors of screens, anything without a machine gate |
| **Claude** | writes scripts and packets, runs the runner, reads diffs, looks at pictures, merges, reports to the owner in Vietnamese | claiming done without gates |

Every agent run goes through the **packet runner** (§2.3). Agents never decide to retry or continue; the runner does, with hard limits.

## 2. Infrastructure (Phase 0 — Claude, scripts, ~3 h, no UI change)
### 2.1 One-source check → part of `npm run ds:check`
`scripts/dls/one-source.mjs`: counts (a) implementations outside `packages/design-system/components/{base,composite}` whose name equals a DLS component, (b) pure re-export files, (c) shared components outside the DLS. Stores the allowed maximum in `docs/ui/one-source-budget.json`; fails if any count rises; the budget is lowered by the runner after each passing packet. Final budget: 0 / 0 / 0.
### 2.2 Screen baseline (the "UI does not change" proof)
`scripts/dls/route-shots.mjs`: list every `page.tsx` route under `app/` except excluded areas and DS check pages; for each route capture at 430×932 with frozen time (`page.clock`), replayed focus, images complete, two equal consecutive frames; brands: default and GSM where the route supports a brand switch. Output `~/Documents/vsp-ui/dls-baselines/routes/{brand}/{route}.png` + `routes.json` (route → source files it imports, from the import graph). A route that cannot be made stable in 3 captures is marked `unstable` and excluded from gating (listed in the report, never silently). Existing: playbook pages (`playbook-shots.mjs`), 120 core-wallet states (`core-payment-shots.mjs`, to be given the same stabilisation).
### 2.3 Packet runner (no infinite loops by construction)
`scripts/dls/run-packet.mjs <packet.json> --agent codex|free`:
1. Refuse to start unless the working tree is clean. Record `HEAD`.
2. Start the agent with the packet's prompt, **time limit 30 min** (process killed at the limit).
3. Run the packet's gates (below). All pass → commit `DLS packet {id}` and lower the one-source budget. Any fail → `git reset --hard HEAD && git clean -fd` (scoped to the repo), append the failing gate output to `docs/ui/packets/{id}.log`.
4. **At most 2 attempts per packet** (second attempt gets the first failure log in the prompt). After that the packet is `needs-human`; the runner moves on. No agent is ever told "repeat until it passes".
5. Writes `docs/ui/packets/status.json` (queued / done / needs-human, attempts, minutes). One packet at a time per working tree; parallel lanes only via `git worktree` + own dev-server port, max 3, lanes grouped so they do not touch the same shared files; Claude merges lanes.
Gates per packet (exact commands are generated into the packet):
- `npm run tokens:publish && npm run ds:ontology && npm run ds:check` (includes one-source budget).
- architecture status of every DLS component named in the packet = all checks pass.
- pixels: playbook pages named in the packet = `IDENTICAL` (or exactly the listed pages changed when the packet says the DLS must take the shipped look); route shots for every route that imports a touched file = `IDENTICAL`; core-wallet states `IDENTICAL` when a core component is touched. `FAILED` (invalid capture) = rerun once, then counts as fail.
- `git diff --name-only` ⊆ the packet's allowed paths.
- `npx tsc --noEmit` reports no error that is not in the stored baseline (`docs/ui/tsc-baseline.txt`).
### 2.4 FreeLLMAPI set-up (owner action needed)
Not installed on this machine (nothing on :3001). The owner installs it and adds provider keys (Claude does not create accounts or handle keys). Then `npx freellmapi setup-codex` or an OpenAI-compatible agent CLI is pointed at `http://localhost:3001`. Before use, a **qualification run**: 3 known packets (one DLS component each, already solved in git history) — the free agent is used only if it passes ≥2 of 3 through the gates; otherwise all packets go to Codex/Claude. Note: source code is sent to third-party free providers.
### 2.5 Hand-built screen inventory
`scripts/dls/screen-inventory.mjs`: for the 415 screen files with no shared component: classify (data/helper, pure layout, hand-built UI) by JSX content; for hand-built UI list the raw elements that correspond to a DLS component (button, input, list row, sheet, tab…). Output per route: % of interactive/visual elements that are DLS components. This sizes Phase 6; no code change.

## 3. Phases (order is fixed; each phase ends with Claude's own verification, push, and a short report)
### Phase 1 · DLS components used by screens → all checks pass (≈20 packets, agent: free if qualified else Codex)
From `component-status.json`: every DLS component with `coreUse`/screen use > 0 and `pass < total`, most used first: `screen` (89 uses), `image-frame`, `search-bar`, `wallet-asset-card`, … One packet = one component. Brief = `docs/dls/tasks/ds-standard.md` (contract first, own CSS, tokens by meaning, no rename of queried classes/slots). Allowed paths: that component's folder, `packages/tokens/source/exceptions.tokens.json`, the batch CSS file it leaves, generated files.
Done when: 0 used DLS components fail.
### Phase 2 · One source for components that already exist in the DLS (78 copies; agent: Codex)
Packets generated from `component-origins.json`, one per **component name** (all its copies together), most used first: text-field, bottom-sheet, item-list, chip, sheet, toast-bar, radio, checkbox, text-area, search-bar, button, …
Steps inside a packet:
1. Diff each copy against the DLS component: props, DOM, classes, behaviour. Every difference the screens rely on becomes a **declared variant/prop of the DLS component** (`spec.json` first, then CSS/TSX) so the DLS renders exactly what each copy rendered.
2. Run `node scripts/dls/rewrite-imports.mjs {name}` (script, written in Phase 0): every import of a copy or forwarding file in `app/`, `apps/`, `registry/` now points to `@vsp/design-system/components/{tier}/{name}/{name}`; named imports adjusted from a table in the packet.
3. Delete the copies and forwarding files (`apps/*/components/ui/{name}.tsx`, `apps/vinclub/dls/react/{name}.tsx`, `packages/design-system/src/react-dom/{name}.tsx`, `packages/design-system/components/ui/{name}.tsx`).
4. Gates of §2.3, with route shots for every route importing the component.
If the gates cannot pass in 2 attempts the packet is `needs-human` with the picture diff; Claude then decides (usually: the missing variant) and re-issues a narrower packet once.
Done when: implementations-with-DLS-name = 0 and forwarding files = 0.
### Phase 3 · Shared components that live only outside the DLS (≈80; agent: Codex)
`registry/blocks|features`, `packages/design-system/src/react-dom`, `apps/vinclub/dls/react`, adapter-only components (`device`, …), most used first (wallet-logo, device, bank-logo, phone-frame, history screens, home-header, …). One packet = one component: **move** (git mv) into `packages/design-system/components/composite/{name}/`, write `spec.json` (contract by meaning), own CSS with tokens, `usage.md`; rewrite imports by script; delete the old location; gates. Components used by a single screen and not reusable stay with the screen but must themselves be built from DLS components (they are then "screen parts", listed, not counted as shared).
Done when: shared components outside the DLS = 0.
### Phase 4 · Tokens by meaning at the definition layer (Claude + script, ≈3 h)
Intermediate names (`--foreground`, `--secondary`, `--radius-14`, `typo-title-s`, Tailwind theme colours…) are mapped to Semantic tokens **by meaning**, in a reviewed table `docs/ui/name-to-token.json` (Claude writes it; the owner can read it): e.g. `--foreground` → `color-foreground-primary`, `typo-title-s` → `type-title-s`. A script then checks the value of each pair in light, dark and GSM:
- equal → the definition is rewritten to `var(--vp-…)` (no UI change);
- different → **the DLS token is wrong for the shipped UI**: listed in `docs/ui/ds-vs-ui.md` with both values; Claude fixes the DLS token to the UI's value when it is the same role everywhere, otherwise the owner decides. Never pick another token just because its number matches.
Done when: every intermediate name used by screens resolves to exactly one Semantic token, or is on the owner-decision list.
### Phase 5 · Literals left in screens (script, ≈3 h)
Hex/rgb, `[Npx]`, off-token radius and font sizes in `app/`, `apps/`, `registry/`: replaced only when the property's role is clear from where it is used and a Semantic token has the same value (spacing between components → spacing role by hierarchy level; text → a `type-…` style when size + line height + weight all match). Odd values are **not rounded** (UI must not change): they are listed for the owner (rule "even numbers, 2px" can then be applied by decision, area by area, as an explicit UI change). Gate: route shots IDENTICAL.
### Phase 6 · Hand-built screens (size known only after §2.5)
For each route from the inventory, in order of product importance (core-wallet, transfer, vas, insurance, mua sắm, cash-loan, vinclub…): replace hand-built elements with the DLS component that renders the same thing; when no DLS component renders it, the DLS gets the variant first (Phase 2 rule). One packet = one route (or one shared renderer when several routes use it). Gates: route shots IDENTICAL + inventory % for that route = 100.
This phase will probably **not** finish inside the two days; the plan delivers the measured list and as many routes as fit, in priority order.
### Phase 7 · Deliver
`npm run ds:handoff` extended with: `screens/{route}.md` (component tree per screen with props and layout tokens, generated from source), `name-to-token.json`, the final measures of §0, open decisions. Zip for the Flutter team.

## 4. Schedule
| When | Work |
|---|---|
| Day 1 · 0–3 h | Phase 0 (scripts, baselines, runner, inventory, tsc baseline); owner sets up FreeLLMAPI; qualification run |
| Day 1 · 3–5 h | Phase 1 (lanes: free agent if qualified, Codex otherwise) |
| Day 1 · 5–10 h | Phase 2 in order of use; runner keeps going unattended, 2-attempt limit |
| Day 2 · 0–3 h | Phase 2 remainder + `needs-human` packets; Phase 3 starts |
| Day 2 · 3–6 h | Phase 3; Phase 4 in parallel (different files) |
| Day 2 · 6–8 h | Phase 5; Phase 6 as far as time allows, top routes first |
| Day 2 · last hour | Phase 7, final measures, report |
Report to the owner after each phase: the measures of §0 before/after, packets done / needs-human with reasons, what was looked at by eye.

## 5. Risks stated up front
- A copy renders differently from the DLS in ways not visible in the captured states → mitigated by route shots of every importing route in two brands; not eliminated for states that need interaction.
- Free models may fail qualification → then only Codex and Claude work; Phase 3 and 6 shrink.
- Codex quota may run out → runner pauses at a packet boundary; work so far is committed packet by packet.
- Phase 6 size is unknown until measured.
