# Independent feedback — round 3

**Verdict: ready_with_limits for the scoped Member Home prototype. No evidenced P0/P1 remains in the supplied final packet. This is not final premium/WOW approval.**

## What was independently examined

All nine rest-state captures (Atelier/Daily/Editorial × 320/390/430), the refreshed Editorial status capture, Atelier secondary rows at 390/320, tier detail, profile tier, search answer and event/drive sheets. The report and harness show information/geometry/privacy/flow checks. Contact sheets extracted from `home-flow.webm` and `foil-motion.webm` were examined alongside runtime motion evidence.

Evidence root: `/Users/huykieu/Documents/vsp-ui/output/vinclub-rethink/final/`. Extracted contact sheets are in this feedback directory's `round-3-evidence/`.

## Stable issue verification

| ID | Final status | Evidence-supported conclusion |
|---|---|---|
| HOME-001 | Verified | Search has a real slot. Context title/body and heading no longer overlap it; nine matrix cases report no overlap. |
| HOME-002 | Verified | Compact tier and full holder fit across the tested widths. The shorter label is readable. Tier expansion/return is exercised. |
| HOME-003 | Verified | Time/icons are now painted with the reserved 54px region. The fix covers both inherited visibility and transparent WebKit text fill, rather than only geometry. |
| HOME-004 | Verified | Full wallet value/unit fits at all tested widths. Daily 320 omits a decorative chevron instead of clipping required data, while retaining the wallet entry. |
| HOME-005 | Verified | Hide state changes visible content and wallet/points accessible names; harness waits for actual state, not an immediate post-click assumption. |
| HOME-006 | Verified | Composition switch no longer leaves search attached to an obsolete anchor. Mounting is gated on committed layout; same-page matrix exercises the switching path. |
| HOME-007 | Verified | Drive booking now has scoped Escape dismissal and background inert handling. Targeted result confirms open/dismiss. No booking or lead was submitted. |
| HOME-P2-001 | Verified | Editorial's battery now shares the light status ink. Latest 390 capture is consistent; earlier 320/430 captures predate that minor correction. |

The new loop found real failure modes: DOM presence did not imply painted content; visibility did not imply nontransparent glyph ink; isolated page captures did not reveal stale portal anchors during switching; inherited source components did not guarantee Escape handling. These findings were corrected and verified, rather than hidden by a high score.

## Layout judgment

**Atelier is a genuine rethink.** Money/points and membership are grouped into an asymmetric owned-state composition; the next action has an explicit position; discovery uses a panorama plus compact rows. The old tiny account pill and dominant empty tier rectangle are no longer the organizing structure.

Daily provides a clearer equal-asset/dashboard alternative. Editorial makes a coherent experience-first choice and deliberately pushes account information lower. That is a tradeoff, not universal superiority. Existing destination and information coverage remains the constraint; old visual order no longer is.

The revised primary composition has clear asset emphasis, controlled warm-paper/black-metal contrast and a restrained branded material detail. The secondary rows now expose partner, location/date and price/action clearly in the supplied 390/320 scroll captures. Do not reverse this into another large-card rail simply to maximize imagery.

## Provisional independent expert score: 72/100

| Dimension | Rating | Weighted points | Reason |
|---|---:|---:|---|
| Identity / WOW | 3/5 | 15/25 | Coherent VinClub material/image system with a useful tactile pass, but still a familiar finance/travel composition. Exceptional ownability or WOW response is not demonstrated. |
| Visual craft | 4/5 | 20/25 | Main overlap, type and status defects are corrected; responsive primary/secondary surfaces are controlled. Caption sizing and arbitrary-data coverage remain limits. |
| Hierarchy | 4/5 | 16/20 | Owned assets now lead intentionally; action/search/discovery are distinct and the three compositions express real priority differences. |
| Motion | 4/5 | 12/15 | Supplied video frames/runtime data support card/search continuity, pointer response/release and reduced-motion. This does not certify physical-device smoothness. |
| Usability / accessibility | 3/5 | 9/15 | Important prototype entries, return/focus/inert, privacy and Escape paths are exercised. Human task understanding, full focus-trap/tab-order/contrast testing and real financial completion are unproven. |

This is a comparative expert opinion, not a user-study result. It is intentionally not inflated to 85. A green layout/flow gate does not establish an exceptional premium design. `ready_with_limits` accepts the scoped prototype for the next design decision; it does not certify a final “world-class” interface.

## Explicit limits and nonblocking tradeoffs

- No human usability/comprehension or preference evidence. The next design decision should compare account-first versus experience-first tasks under the same data.
- QR remains an explicitly unavailable source-prototype action with feedback. Wallet-host and event-sheet checks do not prove payments, ticket purchase, booking submission or partner confirmation.
- Search answers and balances remain prototype sample content; no backend truth or real-time financial answer is established here.
- Motion evidence is browser-based, including extracted contact frames and numeric pose/timing results. Native gesture feel, haptics, GPU/FPS and real-device conditions are not certified.
- Complete accessibility conformance, arbitrary long data and all alternate below-fold/cross-flow states were not established. Some narrow secondary labels remain small and should be checked with realistic user text scaling.
- The parent reports the isolated production build completed successfully. Whole-repository TypeScript still has existing errors; its changed-path check is clean after the ReactNode import fix. These are separate checks, not evidence of visual quality.
- The refreshed Editorial 390 image verifies the minor ink fix. The width-independent CSS applies to the other widths, but their older images are not presented as new pixels.

## Loop handoff

No further product change is requested by this review for the scoped prototype. Preserve history and the verified IDs. A future concrete P0/P1 or obtainable missing evidence starts another review batch autonomously; a three-round batch cap never authorizes a false pass or stopping fixable work. Cosmetic score chasing alone is not a reason for endless changes.
