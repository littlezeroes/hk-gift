# EarnRankIcon / EarnBenefitSummary / EarnBenefitsSheet

Render the existing rank artwork, benefit summary and controlled benefit sheet. The existing implementation and screens are the source of truth.

Existing implementation states: summary, sheet-closed, sheet-open, next-rank, highest-rank, conditions-present, conditions-empty, condition-met, condition-unmet, disclosure-closed, disclosure-open. These are descriptions, not new public variants.

Actual JSX calls in `app/` and `apps/`, resolved through import/re-export provenance. Every observed variant expression is retained below; dynamic values are not replaced with invented examples.

- `app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:143` — `EarnBenefitSummary current={active.benefit} onPress={()=>setBenefitsOpen(true)}` (import `./earn-benefits`).
- `app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:150` — `EarnBenefitsSheet open={benefitsOpen} current={active.benefit} levels={EARN_BENEFITS} upgrade={getEarnUpgrade(active.benefit.id)} onClose={()=>setBenefitsOpen(false)}` (import `./earn-benefits`).

Resolved imports (including hooks, constants and re-export adapters):

- `app/(vinpay)/ui-templates/sumeria/vsp/earn-benefits.tsx:1` — `EarnBenefit` from `@vsp/design-system/components/ui/earn-benefits`.
- `app/(vinpay)/ui-templates/sumeria/vsp/earn-benefits.tsx:1` — `EarnUpgradeCondition` from `@vsp/design-system/components/ui/earn-benefits`.
- `app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:9` — `EarnBenefitSummary` from `./earn-benefits`.
- `app/(vinpay)/ui-templates/sumeria/vsp/wallet-deck.tsx:9` — `EarnBenefitsSheet` from `./earn-benefits`.

Keep the existing exports, controlled/uncontrolled behavior, native props and caller style/class hooks. No new defaults, copy, wrappers or variants are introduced.

Owned radii are CSS declarations; caller style props remain untouched. SVG paths/viewBoxes, runtime QR module geometry, image intrinsic dimensions, opacity, percentages and rotations remain artwork/geometry. The old `ui/` entry point re-exports this canonical module.

The existing optional `muted` prop on EarnRankIcon is accepted but unused. Rank names, rates, conditions, balances and condition labels come from the actual screen data; no sample benefit is added here.

Existing numeric size overrides remain accepted; defaults use generated semantic sizes. Image width/height attributes remain numeric for the native image API.
