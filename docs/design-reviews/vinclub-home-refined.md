> SUPERSEDED after user review: this alternative changed IA, visual identity and motion beyond the intended scope. Its passing functional checks do not establish design fidelity. Use vinclub-preservation-first.md and /vinclub-home/explore for the corrected approach.

# VinClub Home — iterative design review

Date: 2026-11-05. Source: `http://localhost:3300/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member`.
Alternative: `/vinclub-home/refined`. The original route and existing user edits were preserved. Port 3300 belongs to `/Users/huykieu/Documents/vinclub-prototype`, not the initially supplied `vsp-ui` workspace.

## Scope and evidence

This is a separate, functioning design prototype for the supplied registered Member state. It reuses VSP Button, Card, Input, StatusBar, FixedBottom and Radix-backed Sheet, plus existing VinClub event photography and tier art. It is not a replacement for all personas or the full application. Existing wallet, commerce and membership transactions are not connected. The prototype states these limits in the relevant detail sheets.

Evidence folder: `/Users/huykieu/Documents/vsp-ui/output/vinclub-refinement/`.
- `before.png`: supplied URL, desktop and its actual phone preview.
- `round-1.png`: first implementation; exposed component wrapper and missing-asset errors.
- `round-2-mobile.png`, `round-2-sheet.png`: second render before density/radius corrections.
- `final/`: final screenshots for 8 viewport/theme combinations, discovery screens, membership sheet, 200% CSS zoom and machine-readable results.

## Standards used

- Nielsen Norman Group usability heuristics: visibility of state, recognition, user control, consistency and restrained information hierarchy: https://www.nngroup.com/articles/ten-usability-heuristics/
- WCAG 2.2 target size minimum: AA is 24 CSS pixels with exceptions. This prototype uses a stronger 44×44 minimum for its visible phone buttons: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- WCAG 2.2 contrast, keyboard, focus, names, roles and reflow assessed with browser inspection and axe; this does not establish full conformance: https://www.w3.org/TR/WCAG22/
- Project rules: Header → Sections → FixedBottom, 22px content axes, 24/12 section-title spacing, named radii, semantic colors, one primary CTA, smooth corners and VSP component composition.

The optional GitHub reference https://github.com/benjitaylor/skills contains Stageshow, intended for illustrative product UI. This task needs functioning app interactions, so no external skill installation or replacement component library was needed.

## Findings and decisions

| Block / flow | Observed evidence | Decision | Customer effect | Tradeoff | Validation |
|---|---|---|---|---|---|
| Account | Baseline screenshot: money and points in a small header pill while membership occupies most of the hero | Place wallet name, balance and VPoint at the screen's 22px text axis; add an explicit privacy toggle | Faster reading and control over sensitive values | Less space for the decorative tier card | Render at 320–1440px, hide/show interaction, large-number checks |
| Membership | `app/(vinclub)/vinclub-home/december/persona-home.tsx` documents Member/Bạc transfer-only VPoint after eKYC; earning on spend begins at Gold | Replace oversized card with an explanatory membership card and one primary action | Understand present eligibility before exploring benefits | Explanatory content delays event imagery | Visual render and membership-sheet interaction; comprehension remains a user-test question |
| Shortcuts | Initial refinement duplicated Membership and Saved destinations already present in bottom navigation | Keep two compact wallet/payment shortcuts | Fewer competing entries and earlier discovery content | Fewer large service icons | Round 2 → final screenshots |
| Discovery | Baseline has a dominant horizontal poster rail; names are visible but exploration competes with asset recognition | One image-led feature followed by compact cards; keep price, partner, date and city outside photography | Compare practical details with stable text contrast | Less cinematic imagery; longer vertical list | Discovery screenshots, no broken images or clipping |
| Finding content | Search affordance is prominent in the baseline; alternative needed a working completion path | Accent-insensitive search, category filters, result count and recoverable no-result state | Find Phú Quốc using “phu quoc”; recover from an empty result | A local filter over five existing sample experiences, not a global service search | Search/filter/clear tests |
| Returning to content | Experience discovery needs a retrievable saved state | Bookmark, dedicated Saved view, local persistence and removal | Find a chosen experience after reload | Saved data is browser-local and has no account sync | Save → Saved → reload → detail → remove tests |
| Details and closure | Modal workflows need predictable keyboard behavior | Reuse Radix Sheet; explicit close, Escape, focus restoration and fallback when the originating card disappears | Maintain orientation during exploration | Prototype sheets disclose unconnected booking/payment | Browser interaction tests and sheet axe scan |
| Visual system | Round 1 showed actual Button content wrapper layout differing from assumed markup; Card retained 12px radius | Style the real VSP content wrapper; scope named radius token application; use existing photography, Lucide family and semantic light/dark colors | Consistent shape, readable labels, balanced controls | Scoped composition CSS is needed because shared component defaults differ | Computed 28px radius, render inspection, target-size measurements |
| Zoom / accessibility | Shared parent viewport disables zoom; first 200% CSS zoom exposed horizontal overflow | Override viewport only for the alternative route; add container-based narrow-layout adjustments | Zoom remains available; large content reflows without inner horizontal spill in the exercised case | Existing parent application's global language and zoom settings are not changed | Meta viewport inspection, 320px layout, 200% CSS zoom at 390px |

## Iterations completed

1. Analyze the exact live source, registered Member persona, rendered screen and component library. Identify small account values, dominant decorative membership, missing Member eligibility explanation and weak content retrieval.
2. Implement separate route. Inspect real render. Fix the missing tier asset, incorrect Button wrapper assumptions and undefined semantic accent reference.
3. Inspect mobile and dark renders. Fix inherited Card radius, remove duplicated shortcuts, expose empty states and complete search/save/detail loops. Exercise focus restoration and wait for sheet closure correctly.
4. Run the responsive/accessibility matrix and a zoom stress case. The stress case revealed 16px of internal overflow; add a narrow container treatment and verify 195px available CSS width equals 195px scroll width. Rerun the matrix after changes.

## Validation and practical limits

- Eight viewport/theme cases: 320, 390, 430 and 1440px; light and dark.
- Checks include runtime errors, internal/document overflow, loaded images, computed radius, 44px button targets, home indicator and zoom-enabling viewport metadata.
- Interaction checks: membership detail, Escape, focus restoration; balance privacy; accent-insensitive search; empty recovery; category filtering; saving; reload persistence; detail and removal.
- Axe runs the WCAG 2 A/AA, 2.1 AA and 2.2 AA tagged rules against the alternative shell. The separate membership-sheet scan found no violations but left color contrast marked incomplete; gradient/image contrast and focus appearance still require human judgment.
- Production build passed. Standalone `tsc --noEmit` reports pre-existing errors in other files, including vehicle insurance and brand-splash geometry; no errors reference the new route. Build success is not evidence of a clean repository-wide TypeScript check.
- No user research or conversion measurements were performed. Financial amounts, prices, dates and event availability remain sample data from the prototype. Nothing here proves booking availability, real balances, benefit entitlement or conversion uplift.
- Figma DLS was not independently audited in this pass; local VSP tokens/components were used. Therefore do not label the result Figma-verified.

## Repeatable loop

Run `node scripts/vinclub-refined/check.cjs` with the dev server on port 3300 and matching Playwright Chromium installed. Optional environment variables: `VINCLUB_BASE_URL`, `VINCLUB_QA_OUTPUT`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

For each subsequent change: capture the same Member state → identify the highest-impact task failure → write an observable hypothesis → change one hierarchy/interaction decision → rerun the matrix and inspect screenshots → log the tradeoff. Stop when scoped tasks have no blocking defects; do not mistake repeated visual polishing for usability evidence.

Next human validation: ask people to (1) read their balance, (2) explain whether Member earns points on spend, (3) find a Phú Quốc event and its price, (4) save and retrieve it, and (5) close details and return. Alternate baseline/refinement order with identical data. Record completion, misunderstandings and recovery; use these observations to decide whether the educational card should stay expanded. The principal unresolved hypothesis is whether that card's clarity justifies delaying the first experience below the initial viewport on shorter devices.
