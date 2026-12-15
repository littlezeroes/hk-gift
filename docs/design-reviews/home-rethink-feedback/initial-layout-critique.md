# Independent feedback — rethink Home

## Decision-changing finding

The prior exploration preserved the wrong thing. All 20 composition thumbnails keep the same major topology: tiny account controls → prominent membership card → search in a white sheet → photography rail. They vary proportions, caption position and material, but they do not materially reconsider what Home should help the Member do first.

**Observed evidence:** `/Users/huykieu/Documents/vsp-ui/output/vinclub-premium-loop/original-round1.png` and `20-compositions-final.png`.

**Source evidence:** `app/(vinclub)/vinclub-home/ref-layouts.tsx:496–503` renders MemberArea, TierCard and a single ExperienceRail in that order. `page.tsx:385–395` owns the four navigation destinations, QR and SiriSearch. The current user instruction permits reordering/regrouping as long as information and needed flows remain complete.

## Observations and hypotheses

- **Observed:** the baseline allocates its largest stable object before discovery to membership identification. Account money/points are a small top pill. A first large event nearly fills the remaining viewport. This prioritizes tier display and one aspirational event.
- **Observed:** the contact sheet repeats a sizable, mostly empty membership surface. Some options enlarge this empty surface further. Increasing that surface is not a new user-value hypothesis.
- **Source documented:** `HOME-USER-NEEDS.md:65–73` calls for contextual tasks, Member/Bạc VPoint education, relevant offers, events and news. The currently rendered branch does not establish that all those planned blocks exist. Do not describe the document's intended content as the current live IA.
- **Source documented:** Member/Bạc do not earn VPoint on spend; they receive transferred points after eKYC. Any new explanatory content must respect this rule.
- **Hypothesis:** the best rethink will reduce the visual dominance of static identity, make assets or a curated next action easier to understand, and reserve the largest emotional image for a meaningful invitation. This needs task validation, not a cosmetic preference vote.

## Three genuinely different Home structures

### A. Daily command center

Reading order: personal header with compact tier badge → readable wallet and VPoint → one contextual Member action → discovery mosaic/list → existing fixed navigation.

| Block | Role and attention | Treatment | Entry/destination | Tradeoff | Validation |
|---|---|---|---|---|---|
| Profile + notifications + tier | Recognition, low/medium | One 56px header; membership as compact tactile pass/badge | Existing profile, notifications and membership flows | Less large-scale card theatre | Find current tier and enter/return from membership |
| Money + VPoint | Owned state, medium/high | Two readable values with explicit labels, common 22px axis; distinct click targets | Existing wallet/points destinations | More financial than cinematic at first glance | Read both values and choose the right asset without guessing |
| Member next action | Explain eligibility, medium | One concise contextual card; no invented reward or fake progression | Existing membership/points/verification action as applicable | Requires truthful state-aware text | Explain whether Member earns on spend, locate next action |
| Experiences | Discovery, emotional high | One landscape feature plus compact items with partner/date/place/price | Existing event/booking flows | Less photography area per secondary item | Compare two events and identify price/location before opening |

This is a functional Home: the largest object is no longer a static tier card. Premium comes from composition, typography, restraint and tactile asset treatment, not a blanket glass skin.

### B. Editorial concierge

Reading order: minimal personal header → featured experience invitation with contextual search → compact asset strip → small membership pass → remaining experiences as editorial rows → fixed navigation.

| Block | Role and attention | Treatment | Entry/destination | Tradeoff | Validation |
|---|---|---|---|---|---|
| Featured invitation | Emotional high | Edge-to-edge or framed editorial photograph with readable headline and a deliberate CTA | Existing featured event | Assets no longer the first substantive block | Can user find the feature and still locate assets quickly? |
| Search | Global action, medium | Direct entry attached to the discovery context; morph opens from actual geometry | Existing SiriSearch states | Hero/search can compete if both heavily decorated | Open, ask, close and recover original scroll/context |
| Assets + tier | Utility and status, medium | Slim readable strip and smaller membership pass below the hero | Existing wallet, points, membership | Account-centric users scroll further | Locate account values and recover after entering membership |
| Remaining content | Compare and choose, medium | Editorial list with picture, partner, metadata and price | Same event destinations | Fewer huge cards | Find a second event by date/place with less lateral searching |

This is an experience-led Home. Do not put an unreadable white headline on busy photography; the premium visual must survive contrast and crop checks.

### C. Member atelier / asymmetric bento

Reading order: personal header → asymmetrical owned-assets composition → short action band → panoramic feature → compact list → fixed navigation.

| Block | Role and attention | Treatment | Entry/destination | Tradeoff | Validation |
|---|---|---|---|---|---|
| Owned assets | State and identity, high | Wallet/points occupy the large cell; a compact membership pass sits in the smaller cell | Existing asset and tier flows | More demanding responsive composition | Read all values at 320px; no label/number clipping |
| Action band | Act quickly, medium | Two or three needed actions using existing library components | Only existing real destinations | Risks duplicating the bottom navigation | Every action should serve a distinct task, with understandable names |
| Panoramic feature | Discover, emotional high | One lower, wider event with clear branded caption | Existing event flow | Cropping can lose faces/context | Check photo subject and metadata in full and compact viewports |
| Secondary events | Compare, medium | Compact picture rows or a small grid | Same information and destinations | Less cinematic secondary content | Compare partner/date/place/price; keyboard and target checks |

This is a new grouping, dominant object and content format. It can retain NativeCook's light-following material/physical response on the small membership pass without retaining the original Home's whole layout.

## Review contract

The machine-readable contract is `contract.json` in this directory. Its gate is **complete information and working flows**, not preserved markup order. A genuine rethink changes at least two of grouping, dominant object, reading order or content format.

Weights retain continuity with the earlier rubric: identity/WOW 25, craft 25, hierarchy 20, motion 15, usability 15. A score is an expert opinion backed by a state and artifact. A missing motion video means motion is unreviewed; it does not get an assumed 4/5. Do not manufacture a total by dropping unreviewed dimensions.

Recommended first build: A or C. They challenge the main weakness directly: static identity occupies disproportionate attention while owned state and next actions remain small. B should be kept as a deliberately experience-led alternative rather than automatically assuming an editorial hero improves every user's task.

No candidate scores are assigned at this stage. No new candidate render or interaction has been inspected yet.
