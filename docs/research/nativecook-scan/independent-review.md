# NativeCook → VinClub: independent semantic review

**Decision:** use NativeCook as a library of content compositions and continuity mechanisms. Do not assemble Home from a collection of spectacular demo effects. The best opportunity beyond the existing Holo adaptation is to improve **grouping, the dominant content object, the order of reading, and the relationship between overview and detail**.

Scope: all **766 full public specs** read in category batches; truncated tool segments explicitly reread. This is a complete catalog/spec scan, **not** a claim that 766 implementations, videos, rendered examples or accessibility behaviors were inspected. No NativeCook code/video was inspected in this scan. The parent's deeper finalist inspection is separate. Source inputs are `/tmp/nativecook-api.json` and the public code-index snapshot `/tmp/nativecook-tree.json`. The public [catalog](https://nativecook.dev/blocks/) currently reports766 blocks for React Native, Swift and Kotlin. The selected mechanisms require adaptation to Next.js/web and the existing component library; native packages are not an adoption plan.

The latest user constraint permits substantial changes to layout, hierarchy and grouping while retaining the full information and necessary flows. The earlier immutable-IA/skeleton assumption no longer applies. A review that insists on a large tier rectangle → search → rail would miss the request again.

## Coverage and evidence

| Category | Specs read | Category | Specs read |
|---|---:|---|---:|
| Cards |84| Onboarding |75|
| Gestures |55| Progress |53|
| Media |52| Buttons |49|
| Pickers |43| Lists |43|
| Forms |41| Charts |38|
| Inputs |37| Navigation |36|
| Modals |33| Text |32|
| Playground |26| Sheets |24|
| Animations |24| Splash |21|

Total766 across18 active categories; taxonomy also contains an inactive overlays category. Catalog specs describe intended behavior, not proof of actual backend integrations, measured FPS, accessibility or native/web equivalence. Each shortlist item's adoption is a hypothesis requiring implementation evidence. Unlisted blocks are not endorsed or automatically rejected: many serve unrelated product domains or first-launch marketing.

Current source inspected: `rethink/page.tsx` and its original imports; source-line mapping checked with `rg`. The current manifest in `docs/design-reviews/home-rethink/brief.md` remains the completeness gate. In particular, wallet28.650.000₫, VPoint store balance, actual tier/holder, profile/notifications, global search states, five original experiences, bottom navigation and truthful QR feedback remain reachable. Existing sample data must stay disclosed. Member/Bạc spending does not earn VPoint; transfer reception requires eKYC and spending accrual begins atGold.

## Strongest25

Detailed machine-readable decisions, adoption constraints, source owners and C01–C20 mappings are in [independent-shortlist.json](independent-shortlist.json). Ordered by combined fit and novelty, **not** measured user preference:

| Native ID | Best placement | Decision and existing coverage |
|---|---|---|
| `bento-expand-grid` | Atelier / Daily | Strongest structural reference: unequal useful tiles with continuity into detail. Current account bento already covers grouping partly; preserve existing Card/Button and destinations. |
| `folio-feature-library` | Daily | One invitation, compact categories, secondary list. Feature plus list/grid partly exists; borrow hierarchy, not Generate/New fake features. |
| `for-you-insights` | Editorial / Daily | Metadata-rich row expands its art into a detail hero; same content identity throughout. Existing ExperienceRail owns the event flow. |
| `auric-redeem-points` | Atelier / Daily | Inspect eligibility/active/expired conditions without changing balance. Existing benefits store and points destination remain owners. |
| `holo-cash-card` | Atelier | Already partially adapted: foil/light-following spring only. Retain instead of duplicating it; reject auto-accrual and boost/rate behavior. |
| `season-tier-medals` | Atelier | Tier progression and conditions inside real tier detail. Current TierCard already has sample next-tier progress; policy reconciliation precedes visual invention. |
| `prismatic-game-profile` | Atelier | Same portrait/name/pass continues into profile. Existing pass flight covers much of it; discard game currencies/achievements. |
| `rubber-chain-list` | Atelier | Compact event list with bounded inline expansion and explicit price/CTA. Current rows are a good baseline; do not spring every text line. |
| `origami-fold-list` | Atelier / Daily | One detail expansion pushes neighbours; conditions stay inspectable. Test versus original overlay, not alongside a redundant detail system. |
| `expanding-trip-card` | Editorial | Photo becomes detail header; real itinerary and existing booking entry follow. No invented reservations. |
| `stay-booking-card` | Editorial / Daily | High-value decision unit: photo, place, date, price and explicit action. A useful control against overly decorative variants. |
| `escape-poster-cards` | Editorial | A consistent event-art family with stable external metadata; optional controlled flip, no autoplay hiding facts. |
| `frosted-destination-carousel` | Editorial | Immersive feature with readable bounded metadata; adopt panel/scrim selectively, not another rail everywhere. |
| `tilt-poster-parallax` | Editorial | One properly layered illustration with subtle depth. Existing material hook provides a restrained input model; metadata remains static. |
| `city-event-hero` | Editorial | A genuine branded event scene becomes the dominant object. Reject unrelated fireworks, invented attendees/countdowns. |
| `chip-morph-menu` | Daily / Editorial | Filter origin and selected scope stay continuous. Only if real filtering is needed for the same event inventory. |
| `liquid-search-morph` | All | Already substantially covered by SiriSearch; refine consistency and query/focus return, not another search implementation. |
| `thinking-frame-search` | All | Query → honest busy state → results in one bounded region. Existing SiriSearch covers state ownership; do not misrepresent mock processing. |
| `jelly-sheet` | Editorial | Photo context and bounded detents with stable price/action. Existing overlay/BottomSheet should own focus/inert/Escape. Membrane wobble optional. |
| `detent-method-sheet` | Wallet scope | Clear real funding methods, speed/fee and selection. Home hands off to VinPay; do not duplicate its internals. |
| `sheet-card-handoff` | Daily | A persisted asset moves from confirmation into its actual list. Conditional on genuine completed state; inspection alone never grants a voucher. |
| `wallet-transactions` | Wallet / Daily | Concise balance plus clear ledger hierarchy. Existing wallet host owns the ledger; Home should not invent a parallel one. |
| `folding-week-agenda` | Daily, conditional | Real next booking compresses into agenda/list. Current Home has promotional discovery, not an owned-bookings feed. |
| `collapsing-player-header` | Daily / Editorial | Same account/status object compresses on scroll to release content area. Borrow compression, discard player metaphor; test search competition. |
| `event-pass-share` | Editorial / Atelier, conditional | Share actual event information/pass with clear semantics. An information QR is never payment or admission proof. |

The last several are **conditional extensions or refinements**, not claims that the current Home needs25 new components. Some strongest references are already partly covered. Port only the missing useful mechanism.

## Fifteen traps to reject

| Native ID | Mechanism to reject for this Home |
|---|---|
| `aura-wallet-widget` | Amount rises and recipient drag implies sending/balance mutation. |
| `drag-card-to-send` | Release-to-send gesture plus changed balance and countdown undo. |
| `slingshot-send-money` | Pull anywhere past a threshold substitutes choreography for explicit transaction review. |
| `send-money-cards` | Money-card drag to contacts adds unsupported transfer semantics. |
| `perforated-coupon-tear` | Local tear marks REDEEMED and sends coupon to wallet. |
| `payment-check-burst` | Fake payment-complete receipt plus an unearned+400points claim. |
| `cashback-cloud-card` | Squeezing a cloud transfers invented cashback. |
| `lucky-task-hub` | Random games, invented missions/ranking and reward balances masquerade as engagement. |
| `tap-earn-coin` | Repeated taps manufacture financial/loyalty earnings. |
| `dice-board-rewards` | Die outcome automatically pays coins/gifts/coupons. |
| `raffle-drum-spin` | Random winner, gold ticket, entry number and claim without authoritative state. |
| `confetti-gift-offer` | Fake-70% scarcity/countdown and guilt-framed dismissal. |
| `frost-wipe-alert` | Essential advisory and controls unreadable until the user wipes them clear. |
| `rotating-suggestions-input` | Moving suggestions automatically type and submit a query. Populate an editable draft instead. |
| `aquarium-feed-list` | Ambient animals/caustics dominate a list without helping comparison or action. |

These are contextual rejections, not judgments that the demos are badly made. Material may be salvaged without importing its action semantics. Apply the same rejection to the **auto-accrual portion of `holo-cash-card`**, which is deliberately absent from its existing partial web adaptation. No new random rewards, autosubmit, financial mutation, redeemed state, booking confirmation or security promise is authorized by selecting a visual reference.

## Reworking the20 composition ideas

C01–C20 are existing proposal identifiers in `public/vinclub-ui-100/catalog.json`, not NativeCook block IDs. Each should represent a different dominant object, grouping or reading order; swapping five materials on the same skeleton is still five skins.

| Idea | Useful NativeCook reference | Distinct experiment |
|---|---|---|
| C01 Panorama lounge | `stay-booking-card` | Wide feature with decision facts, compact account support. |
| C02 Portrait gallery | `for-you-insights` | Portrait-index overview expands the selected same object. |
| C03 Editorial masthead | `city-event-hero` | Title/event identity leads; account tray follows. |
| C04 Cover story | `expanding-trip-card` | Single cover opens a fact-rich itinerary/detail page. |
| C05 Double feature | `folio-feature-library` | Two deliberately unequal invitations, then concise list. |
| C06 Jewel membership | `bento-expand-grid`, `auric-redeem-points` | Member assets grouped by ownership; eligibility inspection separated from spend. |
| C07 Concierge compact | `collapsing-player-header` | Accounts compress as task/search/discovery take space. |
| C08 Print caption | `rubber-chain-list` | Information-rich compact rows with one expanded caption. |
| C09 Partner signature | `event-pass-share` | Partner + explicit event identity within a real invitation. |
| C10 Grand billboard | `city-event-hero` | A genuine branded event dominates; no decorative fictional data. |
| C11 Framed photograph | `frosted-destination-carousel` | Bounded image plus persistent readable decision panel. |
| C12 Typography first | `thinking-frame-search` | Query and helpful task/results hierarchy lead; no perpetual kinetic headline. |
| C13 Triptych discovery | `folio-feature-library`, `chip-morph-menu` | Three meaningful categories scope one inventory, not three unrelated rails. |
| C14 Cinema strip | `escape-poster-cards` | Readable event poster strip with stable facts and explicit detail. |
| C15 Tall escape | `expanding-trip-card`, `jelly-sheet` | Tall photo stays in context as detail grows; fixed price/action. |
| C16 Gallery plaque | `for-you-insights`, `origami-fold-list` | Metadata plaque is the comparison surface, image expands on selection. |
| C17 Immersive window | `tilt-poster-parallax` | One layered image supplies depth; facts outside moving art. |
| C18 Pocket collection | `bento-expand-grid`, `sheet-card-handoff` | Actual owned items and discoverable items have different groups/states. No fabricated saved inventory. |
| C19 Monument card | `holo-cash-card`, `season-tier-medals` | One tactile membership object leads; information remains visible. |
| C20 Floating invitation | `event-pass-share`, `jelly-sheet` | Invitation expands into real detail; no false ticket/attendance state. |

This matrix does not justify shipping all20. C03/C10, C04/C15 and C06/C19 can still converge unless the actual ordering/grouping/density differences are demonstrated in renders.

## Three compositional strategies to pursue

**Atelier — ownership first.** Keep wallet/points as legible factual summaries and the member pass as the single tactile signature. Use `bento-expand-grid` to make that grouping deliberate, `auric-redeem-points` for eligibility inspection, then panorama + `rubber-chain-list` for discovery. This is strongest when checking owned value is the main return task. Tradeoff: a dominant pass can again displace useful discovery; inspect actual viewport area, not a claim of luxury.

**Daily — action and continuity.** Keep concise account summaries, one truthful context action, search, then utility/discovery choices grouped like `folio-feature-library`. Compress an account/status object on scroll only if it improves access. Use `sheet-card-handoff` after real persisted changes; use `folding-week-agenda` only if actual owned reservations become available. Tradeoff: denser Home can feel generic; material is quieter, and exceptional craft must come from hierarchy, type and exact continuity.

**Editorial — one event worth entering.** Lead with a genuine event photo/artwork and complete decision facts, then search/account tray, then comparable remaining experiences. Combine `city-event-hero` or `escape-poster-cards` with `expanding-trip-card`/`jelly-sheet`; use one restrained parallax family if the artwork warrants it. Tradeoff: balances arrive later. Test whether users can find their wallet/tier without scrolling aimlessly and whether the hero encourages a useful action rather than hiding the rest.

Shared visual contract: consistent warm paper + controlled dark metal/foil + photographic event art, existing icon family and semantic tokens. Reserve refractive/glossy treatment for ownership or an exceptional invitation. Do not mix clay creatures, neon chrome, glass every panel, random typography and noisy ambient motion on one Home.

## Feedback loop after implementation

Retain the existing independent-agent workflow. For each strategy, choose **one** structural hypothesis and at most one signature motion before adding refinements. Compare the same five events, actual account values/tier and tasks at320/390/430px. Record which two structural dimensions changed: grouping, order, dominant object, density/format, overview-detail relationship or contextual state. A palette change does not satisfy this gate.

Hard gates precede aesthetic scoring: complete information; original flow owner and back path; readable prices/conditions; truthful unavailable/confirmed states; keyboard/focus/inert/Escape; no hidden accessible balances; motion optional. Capture rest, detail, return and reduced-motion evidence. Full specs alone cannot pass any implementation gate. Benchmark against the current72/100 expert review only after real renders and transitions, with weighted WOW25/craft25/hierarchy20/motion15/usability15. Unknown dimensions stay unknown. No automatic85, no claims of conversion, physical-device smoothness or WCAG certification.

**Recommendation:** prototype missing grouping/detail-continuity mechanisms first. The existing foil material is already sufficient to test ownership identity. A collection of more shaders will not resolve composition or prove a world-class interface.
