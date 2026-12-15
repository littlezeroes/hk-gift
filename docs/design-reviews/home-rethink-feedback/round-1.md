# Independent feedback — round 1

**Verdict: iterate. Structural rethink: pass. Visual readiness: not yet. Total score: null.**

The three candidates now test genuinely different Home priorities. Atelier puts assets and a compact membership pass in a bento, Daily uses equal asset panels and a horizontal pass, and Editorial leads with the event before presenting account information. A vertical list or compact grid replaces the old repeated large rail. This is a material change in grouping, dominant object, reading order and content format, not another texture study.

Evidence: `/Users/huykieu/Documents/vsp-ui/output/vinclub-rethink/round-1/{atelier,daily,editorial}.png`, plus `rethink/page.tsx` and `rethink/rethink.css`.

## Must fix

| ID | Evidence and impact | Correction | Acceptance |
|---|---|---|---|
| HOME-001 · P1 | Atelier search at approximately y333–380 paints over the contextual action title. The invitation is not completely readable. CSS uses a negative top tied to preceding geometry. | Give search a true layout slot and reflow context/heading around it. | Search, context title/body and section heading have nonintersecting painted regions at 320/390/430px, at rest and after scrolling. |
| HOME-002 · P1 | Atelier portrait pass wraps “Thành / viên” and the holder into an awkward short last line. Inherited large-card type has defeated the intended compact treatment. | Resolve computed type and content width, not just the class declaration. | Tier and full holder remain legible with intentional wrapping and stable expansion/return geometry at narrow and target widths. |
| HOME-003 · P1 | Intended status region is missing in all three supplied images, despite StatusBar being rendered and a declared 54px region. | Restore the painted status region and re-budget the first viewport, including Editorial absolute header/search positions. | One visible status region at intended height, with no new overlaps or duplicate status. |
| HOME-004 · P1 | Daily wallet value consumes its narrow panel and the right-side action cue is absent from the supplied image. Exact boxes need measurement. | Allocate number/unit/action as one measured row, with a nonshrinking action gutter or width-aware type. | Full value, baseline-aligned unit and chevron fit without clipping/collision at 320/390/430px. |
| HOME-005 · P1 | Source `page.tsx:54–55` masks visible values while leaving their exact values in wallet/points aria-labels. | Make accessible names state-aware. | Hidden state omits exact values visually and in accessible names; shown state restores them. |

The gray appearance in the partial secondary row is not yet a confirmed blocker from the top screenshots. Inspect its full render, but prioritize the demonstrated collision, type and structure defects first.

## Provisional expert ratings

For the primary Atelier direction: identity/WOW **3/5**, craft **2/5**, hierarchy **3/5**. Its grouping is purposeful and the warm paper/black material/photo system is coherent; the visible execution defects prevent a stronger premium judgment. Motion and usability remain **unreviewed**, so the total is deliberately **null**.

These are visual/source opinions, not user-test measurements. Daily is the clearest account-first hypothesis. Editorial has the strongest initial emotional invitation but deliberately makes account values less immediate. Do not erase this tradeoff by claiming one is universally best.

## Next review evidence

Provide information/flow coverage, scroll continuation, normal-motion pass expansion/return and search video, reduced-motion exercise, and actual detail/back/tab/privacy/keyboard results. Re-render after fixes under the same persona and viewport. Stable findings stay open until the reviewer verifies their acceptance criteria against those artifacts.
