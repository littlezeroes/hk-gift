# VSP DLS · Standard Architecture

| | |
|---|---|
| Version | 0.3 · 2026-11-24 (supersedes 0.2; DS-20261124-02; component rules DS-20261124-03, -04) |
| Scope | The design system only: tokens, components, rules, decisions, ontology. Screens and app adapters are a later phase and are not part of "done" here (DS-20261124-03) |
| Audience | Designers, web and Flutter developers, AI agents |
| Source of truth | `packages/tokens`, `packages/design-system` in repo `littlezeroes/vinclub-handoff`, branch `dls-refactor` |
| Where things are | Tokens §3 · Components §4 (list: §4.1) · Rules §5 · Decisions §6 · Ontology §7 · Gates §9 |

---

## 0. Goals

The DLS is the **single source of truth** for VSP UI. It must be:

1. **Consistent:** the same intent always produces the same value, on every screen.
2. **Expressive of hierarchy:** spacing, type and colour show what matters and what belongs together.
3. **Machine-readable:** AI can look up, generate and check without guessing.
4. **Platform-independent:** intent is written once. Web is the review build; other platforms implement the same intent.
5. **Measurable:** every rule in this document has an automated check (section 8).

---

## 1. Principles

| # | Principle | Consequence |
|---|---|---|
| P1 | **One source, many outputs** | Edit only the source. CSS, TS and ontology are published by a script |
| P2 | **Meaning before value** | Screens and components use **semantic** tokens (`space-card-padding`), never values (`16`) |
| P3 | **Proximity is hierarchy** | Closer means more related: spacing inside a group ≤ spacing between groups |
| P4 | **Few choices, explicit decisions** | One right way per need. Where there is a choice, there is a rule for choosing (`usage.md`) |
| P5 | **Never patch at the call site** | Fix the layer that causes the issue, never override it in a screen |
| P6 | **Explainable** | Every decision has a date, a reason and an owner (`decisions.json`) |
| P7 | **Written for AI** | Short, structured, progressively disclosed: index → spec → examples |

---

## 2. Layers

```
┌──────────────────────────────────────────────────────────────────────┐
│ Composite          Header · FixedBottom · Dialog · ItemList          │  composed from Base
├──────────────────────────────────────────────────────────────────────┤
│ Base               Button · TextButton · Checkbox · Badge            │  built from Semantic tokens
├──────────────────────────────────────────────────────────────────────┤
│ Semantic token     space-card-padding · color-foreground-primary     │  a role; references a Primitive
│   + Exception      x-otp-input-cell-size                             │  one component's one-off value
├──────────────────────────────────────────────────────────────────────┤
│ Primitive token    space-16 · palette-gold-400 · font-size-16        │  raw values on a scale
└──────────────────────────────────────────────────────────────────────┘
   Rules (§5) · Decisions (§6) · Ontology (§7) span every layer
```

| Layer | Definition | May use | Must not use |
|---|---|---|---|
| Primitive (tier 1) | Raw value on a scale, no meaning | — | — (never referenced by components or screens) |
| Semantic (tier 2) | A value bound to a role | Primitive | Raw numbers |
| Exception | A one-off value of one component (§3.3) | Primitive | Another component's exception |
| Base | Smallest element with behaviour | Semantic, own Exception | Primitive, literals, Composite |
| Composite | Fixed composition of Base components | Semantic, own Exception, Base | Primitive, literals |
| Screen (later phase) | Core payment screens | Semantic, components | Primitive, literals, Exception, overriding a component's style |

**Dependency rule:** depend only downwards; never sideways; never skip down to Primitive.

---

## 3. Tokens

### 3.1 Format

New sources live in `packages/tokens/source/*.tokens.json`; new outputs live in `packages/tokens/generated/`. Keep `packages/tokens/src/` and its existing generated imports unchanged.

Token sources follow the **W3C Design Tokens** format (`.tokens.json`) so Figma, Style Dictionary and AI all read the same file.

```json
{
  "space": {
    "12": { "$type": "dimension", "$value": { "value": 12, "unit": "px" } },
    "16": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } },
    "card-padding": {
      "$type": "dimension",
      "$value": "{space.16}",
      "$description": "Default card padding",
      "$extensions": { "vsp": { "level": 3, "relation": "card frame ↔ content" } }
    }
  }
}
```

- Semantic tokens **always reference** a core token (`{space.16}`); they never hold a number.
- `$description` is required on semantic tokens.
- `$extensions.vsp` holds VSP-specific data: hierarchy level, relation, platform notes.

### 3.2 Naming

Pattern: `{group}-{name}`, lowercase, kebab-case. CSS adds the `--vp-` prefix (VP = VinPay; legacy `--vsp-*` names are aliases only).

| Group | Primitive | Semantic |
|---|---|---|
| **Spacing** | `space-{px}`: even numbers `2…64` only, one exception `22` | `space-{role}-{size}`: `space-card-padding`, `space-stack-sm` |
| **Color** | `palette-{hue}-{step}`: `palette-gold-400`, `palette-grey-1000`, `palette-gsm-cyan-70` | `color-{role}-{name}-{state?}`, roles follow Figma (DS-20261123-05): `foreground`, `background`, `border`, `decor`, `disabled`, `component`, `button`. E.g. `color-foreground-primary`, `color-background-surface-primary`, `color-background-brand`, `color-border-primary`, `color-disabled-foreground`, `color-button-primary-background` |
| **Typography** | `font-size-{px}`, `font-weight-{name}`, `line-height-{px}` | `type-{role}-{size}`: `type-title-xl`, `type-body-m` (bundles size, line height, weight, letter spacing) |
| **Radius** | `radius-{px}`: 0, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 14.5, 15, 16, 18, 20, 22, 22.5, 23, 24, 25, 26, 27, 28, 30, 32, 34, 36, 38, 39, 40, 42, 44, 45, 46, 47, 48, 52, 55, 60, 64, 67, 100, 160, `radius-full` | `radius-card` 28, `radius-list-group` 14, `radius-button-primary` full (VP) / 12 (GSM), `radius-button-secondary` 100 / 12, `radius-chip` full, `radius-sheet` 24, `radius-input` 12 |
| **Size** | `size-{px}` | `size-touch-target` 44, `size-icon-sm/md/lg` 16/20/24, `size-control-sm/md/lg` 32/40/48, `size-avatar` 44 |
| **Shadow** | effect values from Figma | `elevation-border`, `elevation-subtle`, `elevation-card`, `elevation-sheet`, `elevation-glass` |
| **Layout** | — | `layout-screen-width` 390, `layout-inset` 22, `layout-status-bar` 54, `layout-nav-bar` 56, `layout-tab-bar` 64, `layout-home-indicator` 34, `layout-clearance-tabbar` = tab-bar + home-indicator + space-24 |
| **Motion** | `duration-{ms}`, `easing-{name}` | `motion-{role}`: `motion-sheet-enter` |

**Naming rules:**
1. Tier 1 is named by **value or step**; tier 2 by **role**. Tier 2 names never contain a px value.
2. Only values on the scale get a tier-1 token. There is no `space-13`.
3. Names describe **purpose**, not appearance: `color-text-danger`, not `color-red`.
4. Light/dark and brand variants are **modes** of the same token, not new names. Modes: `vp-light`, `vp-dark`, `gsm`.
5. Colour **values** follow the shipped component colours (DS-20261123-06); every semantic value references a `palette-*` token in every mode. No raw hex in tier 2.
6. **Brand**: `color-background-brand` is the brand colour of each mode (VP gold `palette-gold-400`, GSM `palette-gsm-cyan-70`); `color-button-primary-*` references it. Neutral black surfaces use `color-background-inverse-strong`, never `brand`.
7. Primitives **without a numeric step** (transparent, overlays) are named by purpose, never given a fake step: `palette-white-transparent`, `palette-overlay-button-light`, `palette-overlay-button-dark`, `palette-overlay-grey-60` (DS-20261123-08).
8. Palette steps come only from the standard grid: 0, 25, 50, 75, 100, 150, 200, 250 … 900 (every 50), 925, 950, 975, 1000. A new colour takes the free grid step closest to its lightness within its hue family; never invent off-grid numbers (e.g. 533, 910). Third-party brand colours (banks, partners) are named by owner, not step: `palette-bank-techcombank`, `palette-bank-vietcombank`. (DS-20261123-10)

### 3.3 The three token layers

| Layer | What | Where | Rule |
|---|---|---|---|
| Primitive | raw values on a scale | `packages/tokens/source/*.tokens.json` | never used by components or screens |
| Semantic | roles; names and order follow Figma Variables (colour: Foreground, Background/Surface, Background/Contextual, Border, …) and §3.2. Component roles such as `radius-button-primary`, `space-button-padding-*` are semantic | same files | always references a Primitive in every mode. A new semantic token needs an entry in `decisions.json` |
| Exception | a value only one component needs and no role fits | `packages/tokens/source/exceptions.tokens.json`, grouped by component id; published as `--vp-x-{component}-{name}` | references a Primitive; `$description` says why no role fits; listed in that component's `spec.json`; used only by that component. Exceptions are debt: the minority, never the default |
| Extra (colour) | a screen colour with a clear role (foreground / background / border) that no Semantic token has yet — kept apart from the Figma-aligned set (user 25/11/2026) | `packages/tokens/source/color.tokens.json` group `color.extra.{role}.{purpose}`, published as `--vp-color-extra-{role}-{purpose}` | references a Primitive in every mode (light, dark, gsm) like any Semantic token; named by purpose, never by value; each token's `$description` says where it is used. Review later: promote into the Semantic set, or merge into an existing token. |

Never mint a semantic token to rename a literal. Namespaces named after refactor batches (`*-inputs-*`, `*-surface-*`, `*-product-*`, `*-rest-*`) are being dissolved: a shared one becomes a real role, a single-use one becomes its component's exception.

### 3.4 Spacing

**Tier 1:** `space-2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 64`. Single exception: `space-22` (screen inset).

**Tier 2 by hierarchy level:**

| Level | Relation | Semantic token | px |
|---|---|---|---|
| 0 · within an element | icon ↔ label | `space-inline-xs`, `space-inline-sm` | 4, 6 |
| 1 · within a cluster | label ↔ value, title ↔ description | `space-stack-xs`, `space-stack-sm` | 4, 8 |
| 2 · between items in a group | row ↔ row, primary ↔ secondary action | `space-stack-md`, `space-action-gap` | 12 |
| 3 · between groups | group ↔ group, card padding | `space-stack-lg`, `space-card-padding` | 16 |
| 4 · between sections | section ↔ section | `space-section-gap` | 24 |
| Frame | screen edge | `space-screen-inset` | 22 |

**Clearance** (room reserved for the tab bar, FixedBottom, keyboard) **is not spacing**. It is `layout-clearance-*`, derived from the size of the thing it clears, not taken from the scale.

### 3.5 Legacy tokens

Every legacy set (`--vsp-*`, `--component-*`, `--background`, `--foreground`…) is published as an **alias** to the new token in `generated/legacy-aliases*.css`. Aliases exist only for migration; new code must not use them; they are removed in roadmap step 7.

### 3.6 The final token set

All eight groups are final (roadmap step 2). This is the complete Semantic set and the Primitive scales behind it.

<!-- GENERATED:tokens:start -->

Generated from `packages/tokens/source/*.tokens.json` by `npm run ds:ontology`; do not edit between the markers. Values show the Primitive each Semantic token references (per mode where modes differ). Exact resolved values: playbook → Token pages.

Not listed: 256 tokens in refactor-batch namespaces (`*-inputs-*`, `*-surface-*`, `*-product-*`, `*-rest-*`) that §3.3 dissolves into roles or component exceptions; and Exception tokens (`exceptions.tokens.json`), which belong to their component's `spec.json`.

#### Color · 821 semantic · 958 primitive

**Foreground**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-foreground-primary` | `palette.grey.1000` | `palette.grey.250` | `palette.grey.1000` |
| `color-foreground-secondary` | `palette.grey.800` | `palette.grey.350` | `palette.grey.800` |
| `color-foreground-tertiary` | `palette.grey.500` | `palette.grey.400` | `palette.gsm-grey.450` |
| `color-foreground-inverse` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-foreground-inverse-strong` | `palette.grey.1000` | `palette.grey.25` | `palette.gsm-cyan.500` |
| `color-foreground-brand-secondary` | `palette.green.600` | `palette.green.500` | `palette.gsm-cyan.650` |
| `color-foreground-info` | `palette.blue.925` | `palette.blue.400` | `palette.blue.925` |
| `color-foreground-warning` | `palette.yellow.850` | `palette.yellow.250` | `palette.gsm-orange.650` |
| `color-foreground-danger` | `palette.red.650` | `palette.red.250` | `palette.gsm-red.500` |
| `color-foreground-success` | `palette.green.650` | `palette.green.350` | `palette.gsm-green.650` |
| `color-foreground-white` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-foreground-black` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-foreground-native` | `palette.grey.1000` | `palette.grey.250` | `palette.gsm-grey.100` |
| `color-foreground-on-brand` | `palette.gold.900` | `palette.gold.900` | `palette.grey.0` |
| `color-foreground-success-on-inverse` | `palette.green.600` | `palette.green.500` | `palette.gsm-green.550` |
| `color-foreground-caret` | `palette.gold.400` | `palette.gold.400` | `palette.gsm-cyan.650` |
| `color-foreground-placeholder` | `palette.grey.500` | `palette.grey.400` | `palette.gsm-grey.450` |
| `color-foreground-hint` | `palette.grey.500` | `palette.grey.400` | `palette.gsm-grey.450` |
| `color-foreground-amount-total` | `palette.blue.925` | `palette.blue.350` | `palette.gsm-cyan.650` |
| `color-foreground-absolute-black` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |

**Background / Contextual**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-background-inverse-strong` | `palette.grey.850` | `palette.grey.0` | `palette.gsm-cyan.500` |
| `color-background-contextual-brand-subtle` | `palette.grey.850 · 5%` | `palette.grey.25 · 5%` | `palette.gsm-cyan.500 · 5%` |
| `color-background-contextual-brand-secondary` | `palette.green.600` | `palette.green.400` | `palette.gsm-cyan.500` |
| `color-background-contextual-brand-secondary-subtle` | `palette.green.600 · 5%` | `palette.green.400 · 5%` | `palette.gsm-cyan.500 · 5%` |
| `color-background-inverse-strong-pressed` | `palette.grey.950` | `palette.grey.25` | `palette.gsm-cyan.650` |
| `color-background-contextual-info` | `palette.blue.500` | `palette.blue.450` | `palette.blue.500` |
| `color-background-contextual-info-pressed` | `palette.blue.600` | `palette.blue.500` | `palette.blue.600` |
| `color-background-contextual-warning` | `palette.yellow.450` | `palette.yellow.350` | `palette.gsm-orange.500` |
| `color-background-contextual-danger` | `palette.red.650` | `palette.red.250` | `palette.gsm-red.500` |
| `color-background-contextual-success` | `palette.green.650` | `palette.green.350` | `palette.gsm-green.550` |
| `color-background-contextual-info-subtle` | `palette.blue.50` | `palette.blue.950` | `palette.blue.50` |
| `color-background-contextual-warning-subtle` | `palette.yellow.75` | `palette.yellow.925` | `palette.gsm-orange.25` |
| `color-background-contextual-danger-subtle` | `palette.red.25` | `palette.red.750` | `palette.gsm-red.25` |
| `color-background-contextual-success-subtle` | `palette.green.25` | `palette.green.750` | `palette.gsm-green.25` |
| `color-background-contextual-inverse` | `palette.grey.1000` | `palette.grey.0` | `palette.grey.1000` |
| `color-background-contextual-white` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-background-contextual-black` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-background-contextual-overlay` | `palette.grey.800 · 60%` | `palette.overlay-black · 40%` | `palette.grey.800 · 60%` |
| `color-background-contextual-overlay-evaluated` | `palette.grey.0 · 60%` | `palette.overlay-contextual-evaluated · 60%` | `palette.grey.0 · 60%` |
| `color-background-contextual-overlay-btn` | `palette.grey.550 · 5%` | `palette.grey.0 · 10%` | `palette.grey.550 · 5%` |
| `color-background-contextual-progress-active` | `palette.dark-matter.600` | `palette.dark-matter.400` | `palette.gsm-cyan.500` |
| `color-background-contextual-overlay-strong` | `palette.grey.1000 · 80%` | `palette.overlay-black · 80%` | `palette.grey.1000 · 80%` |
| `color-background-contextual-glass` | `palette.grey.0 · 16%` | `palette.grey.0 · 10%` | `palette.grey.0 · 16%` |
| `color-background-contextual-brand-subtle-alt` | `palette.grey.50` | `palette.grey.900` | `palette.gsm-cyan.25` |

**Border**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-border-bold-primary` | `palette.grey.400` | `palette.grey.700` | `palette.gsm-grey.150` |
| `color-border-primary` | `palette.grey.200` | `palette.grey.800` | `palette.gsm-grey.75` |
| `color-border-secondary` | `palette.grey.100` | `palette.grey.900` | `palette.gsm-grey.25` |
| `color-border-tertiary` | `palette.grey.50` | `palette.grey.950` | `palette.gsm-grey.25` |
| `color-border-on-surface` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-border-inverse-strong` | `palette.grey.950` | `palette.grey.0` | `palette.gsm-cyan.500` |
| `color-border-brand-secondary` | `palette.green.600` | `palette.green.400` | `palette.gsm-cyan.500` |
| `color-border-info` | `palette.cyan.500` | `palette.cyan.400` | `palette.cyan.500` |
| `color-border-warning` | `palette.yellow.500` | `palette.yellow.400` | `palette.gsm-orange.500` |
| `color-border-danger` | `palette.red.650` | `palette.red.250` | `palette.gsm-red.500` |
| `color-border-success` | `palette.green.650` | `palette.green.350` | `palette.gsm-green.550` |
| `color-border-glass` | `palette.grey.0 · 35%` | `palette.grey.0 · 24%` | `palette.grey.0 · 35%` |
| `color-border-selection-strong` | `palette.blue.925` | `palette.blue.800` | `palette.blue.925` |
| `color-border-focus-ring` | `palette.grey.1000` | `palette.grey.250` | `palette.gsm-grey.750` |
| `color-border-danger-subtle` | `palette.red.200` | `palette.red.800` | `palette.gsm-red.200` |
| `color-border-absolute-white` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |

**Decor / Foreground**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-decor-foreground-lime` | `palette.lime.500` | `palette.lime.500` | `palette.lime.500` |
| `color-decor-foreground-indigo` | `palette.indigo.500` | `palette.indigo.500` | `palette.indigo.500` |
| `color-decor-foreground-rose` | `palette.rose.500` | `palette.rose.500` | `palette.rose.500` |
| `color-decor-foreground-cyan` | `palette.cyan.500` | `palette.cyan.500` | `palette.cyan.500` |
| `color-decor-foreground-green` | `palette.green.500` | `palette.green.500` | `palette.green.500` |
| `color-decor-foreground-purple` | `palette.purple.500` | `palette.purple.500` | `palette.purple.500` |
| `color-decor-foreground-orange` | `palette.orange.500` | `palette.orange.500` | `palette.orange.500` |
| `color-decor-foreground-teal` | `palette.teal.500` | `palette.teal.500` | `palette.teal.500` |
| `color-decor-foreground-yellow` | `palette.yellow.500` | `palette.yellow.500` | `palette.yellow.500` |
| `color-decor-foreground-fuchsia` | `palette.fuchsia.500` | `palette.fuchsia.500` | `palette.fuchsia.500` |
| `color-decor-foreground-blue` | `palette.blue.500` | `palette.blue.500` | `palette.blue.500` |

**Decor / Background**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-decor-background-lime-subtle` | `palette.lime.50` | `palette.lime.950` | `palette.lime.50` |
| `color-decor-background-indigo-subtle` | `palette.indigo.50` | `palette.indigo.950` | `palette.indigo.50` |
| `color-decor-background-rose-subtle` | `palette.rose.50` | `palette.rose.950` | `palette.rose.50` |
| `color-decor-background-cyan-subtle` | `palette.cyan.50` | `palette.cyan.950` | `palette.cyan.50` |
| `color-decor-background-green-subtle` | `palette.green.50` | `palette.green.950` | `palette.green.50` |
| `color-decor-background-purple-subtle` | `palette.indigo.50` | `palette.purple.950` | `palette.indigo.50` |
| `color-decor-background-orange-subtle` | `palette.orange.50` | `palette.orange.950` | `palette.orange.50` |
| `color-decor-background-teal-subtle` | `palette.teal.50` | `palette.teal.950` | `palette.teal.50` |
| `color-decor-background-yellow-subtle` | `palette.yellow.50` | `palette.yellow.950` | `palette.yellow.50` |
| `color-decor-background-fuchsia-subtle` | `palette.fuchsia.50` | `palette.fuchsia.950` | `palette.fuchsia.50` |
| `color-decor-background-blue-subtle` | `palette.blue.50` | `palette.blue.950` | `palette.blue.50` |
| `color-decor-background-blue-subtle-2` | `palette.cyan.50` | `palette.blue.950` | `palette.cyan.50` |

**Disabled**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-disabled-foreground` | `palette.grey.400` | `palette.grey.500` | `palette.gsm-grey.350` |
| `color-disabled-background` | `palette.grey.200` | `palette.grey.600` | `palette.grey.200` |
| `color-disabled-border` | `palette.grey.100` | `palette.grey.750` | `palette.gsm-grey.25` |

**Component / Background**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-component-background-toast` | `palette.grey.800` | `palette.grey.750` | `palette.grey.800` |
| `color-component-background-island` | `palette.grey.0` | `palette.grey.900` | `palette.grey.0` |
| `color-component-background-search` | `palette.grey.150` | `palette.grey.900` | `palette.gsm-grey.75` |
| `color-component-background-secondary-btn` | `palette.grey.550 · 5%` | `palette.grey.0 · 10%` | `palette.grey.550 · 5%` |

**Component / Background / Masker**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-component-background-masker-top` | `palette.grey.0 · 0%` | `palette.overlay-black · 0%` | `palette.grey.0 · 0%` |
| `color-component-background-masker-bot` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |

**Background**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-background-brand` | `palette.gold.400` | `palette.gold.400` | `palette.gsm-cyan.500` |
| `color-background-absolute-black` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |

**Header / Payment**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-component-header-payment-background` | `palette.gold.950` | `palette.gold.950` | `palette.gold.950` |
| `color-component-header-payment-foreground` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-component-header-payment-shader-a` | `palette.gold.950` | `palette.gold.950` | `palette.gold.950` |
| `color-component-header-payment-shader-b` | `palette.gold.850` | `palette.gold.850` | `palette.gold.850` |
| `color-component-header-payment-shader-c` | `palette.gold.975` | `palette.gold.975` | `palette.gold.975` |
| `color-component-header-payment-shader-d` | `palette.gold.750` | `palette.gold.750` | `palette.gold.750` |
| `color-component-header-payment-foil` | `palette.gold.500` | `palette.gold.500` | `palette.gold.500` |

**Card / Receive**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-component-card-receive-shader-a` | `palette.gold.925` | `palette.gold.925` | `palette.blue.975` |
| `color-component-card-receive-shader-b` | `palette.gold.800` | `palette.gold.800` | `palette.blue.850` |
| `color-component-card-receive-shader-c` | `palette.gold.1000` | `palette.gold.1000` | `palette.blue.1000` |
| `color-component-card-receive-shader-d` | `palette.gold.550` | `palette.gold.550` | `palette.gsm-cyan.500` |

**Bank / Card / Accent**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-component-bank-card-accent-techcombank` | `palette.bank.techcombank` | `palette.bank.techcombank` | `palette.bank.techcombank` |
| `color-component-bank-card-accent-vietcombank` | `palette.bank.vietcombank` | `palette.bank.vietcombank` | `palette.bank.vietcombank` |
| `color-component-bank-card-accent-bidv` | `palette.bank.bidv` | `palette.bank.bidv` | `palette.bank.bidv` |
| `color-component-bank-card-accent-vietinbank` | `palette.bank.vietinbank` | `palette.bank.vietinbank` | `palette.bank.vietinbank` |
| `color-component-bank-card-accent-mb` | `palette.bank.mb` | `palette.bank.mb` | `palette.bank.mb` |
| `color-component-bank-card-accent-lpbank` | `palette.bank.lpbank` | `palette.bank.lpbank` | `palette.bank.lpbank` |

**Component**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-component-control-background` | `palette.grey.0` | `palette.grey.950` | `palette.grey.0` |
| `color-component-control-foreground` | `palette.grey.1000` | `palette.grey.25` | `palette.grey.1000` |
| `color-component-control-muted-foreground` | `palette.grey.500` | `palette.grey.500` | `palette.gsm-grey.450` |
| `color-component-control-ring` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-cyan.500` |
| `color-component-control-foreground-secondary` | `palette.grey.800` | `palette.grey.200` | `palette.grey.800` |
| `color-component-control-foreground-danger` | `palette.red.500` | `palette.red.400` | `palette.gsm-red.500` |
| `color-component-input-shadow-soft` | `palette.shadow-input-soft` | `palette.shadow-input-soft` | `palette.shadow-input-soft` |
| `color-component-input-shadow-faint` | `palette.shadow-input-faint` | `palette.shadow-input-faint` | `palette.shadow-input-faint` |
| `color-component-input-on-brand` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-component-glass-surface` | `palette.dark-matter.0` | `palette.dark-matter.0` | `palette.dark-matter.0` |
| `color-component-glass-ink` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-component-glass-muted` | `palette.grey.500` | `palette.grey.500` | `palette.grey.500` |
| `color-component-glass-action` | `palette.grey.850` | `palette.grey.850` | `palette.grey.850` |
| `color-component-glass-shadow-faint` | `palette.glass-shadow-faint` | `palette.glass-shadow-faint` | `palette.glass-shadow-faint` |
| `color-component-glass-shadow-strong` | `palette.glass-shadow-strong` | `palette.glass-shadow-strong` | `palette.glass-shadow-strong` |
| `color-component-vinclub-membership-gold-accent` | `palette.vinclub-membership-gold` | `palette.vinclub-membership-gold` | `palette.vinclub-membership-gold` |
| `color-component-vinclub-home-ink` | `palette.vinclub-ink` | `palette.vinclub-ink` | `palette.vinclub-ink` |
| `color-component-vinclub-home-shadow` | `palette.vinclub-ink` | `palette.vinclub-ink` | `palette.vinclub-ink` |
| `color-component-vinclub-membership-leather-start` | `palette.vinclub-leather-light` | `palette.vinclub-leather-light` | `palette.vinclub-leather-light` |
| `color-component-vinclub-membership-leather-end` | `palette.vinclub-leather-dark` | `palette.vinclub-leather-dark` | `palette.vinclub-leather-dark` |
| `color-component-vinclub-membership-champagne-metal` | `palette.vinclub-champagne-metal` | `palette.vinclub-champagne-metal` | `palette.vinclub-champagne-metal` |
| `color-component-vinclub-home-ink-surface` | `palette.vinclub-ink` | `palette.vinclub-ink` | `palette.vinclub-ink` |
| `color-component-vinclub-home-muted-ink` | `palette.vinclub-subtle-ink` | `palette.vinclub-subtle-ink` | `palette.vinclub-subtle-ink` |
| `color-component-vinclub-home-canvas` | `palette.vinclub-canvas` | `palette.vinclub-canvas` | `palette.vinclub-canvas` |
| `color-component-vinclub-home-edge` | `palette.vinclub-ink` | `palette.vinclub-ink` | `palette.vinclub-ink` |
| `color-component-vinclub-home-warm-paper` | `palette.vinclub-warm-paper` | `palette.vinclub-warm-paper` | `palette.vinclub-warm-paper` |
| `color-component-vinclub-brand-gold` | `palette.vinclub-gold` | `palette.vinclub-gold` | `palette.vinclub-gold` |
| `color-component-vinclub-membership-champagne-highlight` | `palette.vinclub-champagne-highlight` | `palette.vinclub-champagne-highlight` | `palette.vinclub-champagne-highlight` |
| `color-component-vinclub-membership-champagne-shade` | `palette.vinclub-champagne-shade` | `palette.vinclub-champagne-shade` | `palette.vinclub-champagne-shade` |
| `color-component-nfc-system-scrim` | `palette.overlay-black · 40%` | `palette.overlay-black · 40%` | `palette.overlay-black · 40%` |
| `color-component-nfc-system-surface` | `palette.nfc-system-surface` | `palette.nfc-system-surface` | `palette.nfc-system-surface` |
| `color-component-nfc-system-ink` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |
| `color-component-nfc-system-shadow` | `palette.overlay-black · 7%` | `palette.overlay-black · 7%` | `palette.overlay-black · 7%` |
| `color-component-nfc-system-symbol` | `palette.nfc-system-symbol` | `palette.nfc-system-symbol` | `palette.nfc-system-symbol` |
| `color-component-nfc-system-cancel-surface` | `palette.nfc-system-cancel-surface` | `palette.nfc-system-cancel-surface` | `palette.nfc-system-cancel-surface` |
| `color-component-nfc-system-cancel-ink` | `palette.neutral-ink` | `palette.neutral-ink` | `palette.neutral-ink` |
| `color-component-nfc-system-cancel-pressed-surface` | `palette.nfc-system-cancel-pressed-surface` | `palette.nfc-system-cancel-pressed-surface` | `palette.nfc-system-cancel-pressed-surface` |
| `color-component-nfc-system-home-indicator` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |
| `color-component-transfer-destination-wallet-fill` | `palette.transfer-wallet-surface` | `palette.transfer-wallet-surface` | `palette.transfer-wallet-surface` |
| `color-component-transfer-destination-wallet-ink` | `palette.transfer-wallet-ink` | `palette.transfer-wallet-ink` | `palette.transfer-wallet-ink` |
| `color-component-transfer-destination-bank-fill` | `palette.indigo.50` | `palette.indigo.50` | `palette.indigo.50` |
| `color-component-transfer-destination-bank-ink` | `palette.indigo.600` | `palette.indigo.600` | `palette.indigo.600` |
| `color-component-reference-cashapp-status-outline` | `palette.reference-cashapp-status-outline` | `palette.reference-cashapp-status-outline` | `palette.reference-cashapp-status-outline` |
| `color-component-reference-revolut-status-outline` | `palette.reference-revolut-status-outline` | `palette.reference-revolut-status-outline` | `palette.reference-revolut-status-outline` |
| `color-component-reference-transfer-surface` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |
| `color-component-sonner-success-surface` | `palette.green.50` | `palette.green.50` | `palette.green.50` |
| `color-component-sonner-success-border` | `palette.green.600` | `palette.green.600` | `palette.green.600` |
| `color-component-sonner-error-surface` | `palette.rose.50` | `palette.rose.50` | `palette.rose.50` |
| `color-component-sonner-error-border` | `palette.rose.500` | `palette.rose.500` | `palette.rose.500` |
| `color-component-sonner-warning-surface` | `palette.sonner-warm-paper` | `palette.sonner-warm-paper` | `palette.sonner-warm-paper` |
| `color-component-sonner-warning-border` | `palette.orange.500` | `palette.orange.500` | `palette.orange.500` |
| `color-component-sonner-info-surface` | `palette.blue.50` | `palette.blue.50` | `palette.blue.50` |
| `color-component-sonner-info-border` | `palette.sonner-blue-line` | `palette.sonner-blue-line` | `palette.sonner-blue-line` |
| `color-component-vinclub-preview-bill-canvas` | `palette.vinclub-preview-bill-canvas` | `palette.vinclub-preview-bill-canvas` | `palette.vinclub-preview-bill-canvas` |
| `color-component-vinclub-flow-preview-ink` | `palette.vinclub-flow-preview-ink` | `palette.vinclub-flow-preview-ink` | `palette.vinclub-flow-preview-ink` |
| `color-component-vinclub-flow-preview-supporting-ink` | `palette.vinclub-flow-preview-supporting-ink` | `palette.vinclub-flow-preview-supporting-ink` | `palette.vinclub-flow-preview-supporting-ink` |
| `color-component-vinclub-flow-preview-status-ink` | `palette.grey.950` | `palette.grey.950` | `palette.grey.950` |
| `color-component-vinclub-flow-preview-status-outline` | `palette.grey.600` | `palette.grey.600` | `palette.grey.600` |
| `color-component-mask-opaque` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |
| `color-component-wallet-hero-green-shade` | `palette.wallet-hero-green-shade` | `palette.wallet-hero-green-shade` | `palette.wallet-hero-green-shade` |
| `color-component-wallet-hero-green-base` | `palette.wallet-hero-green-base` | `palette.wallet-hero-green-base` | `palette.wallet-hero-green-base` |
| `color-component-wallet-hero-green-highlight` | `palette.wallet-hero-green-highlight` | `palette.wallet-hero-green-highlight` | `palette.wallet-hero-green-highlight` |
| `color-component-vas-mist-highlight` | `palette.vas-mist-highlight` | `palette.vas-mist-highlight` | `palette.vas-mist-highlight` |
| `color-component-vas-mist-body` | `palette.vas-mist-body` | `palette.vas-mist-body` | `palette.vas-mist-body` |
| `color-component-vas-mist-shade` | `palette.vas-mist-shade` | `palette.vas-mist-shade` | `palette.vas-mist-shade` |
| `color-component-wallet-receive-noir-shader-mid` | `palette.wallet-receive-noir-shader-mid` | `palette.wallet-receive-noir-shader-mid` | `palette.wallet-receive-noir-shader-mid` |
| `color-component-wallet-receive-noir-shader-shade` | `palette.wallet-receive-noir-shader-shade` | `palette.wallet-receive-noir-shader-shade` | `palette.wallet-receive-noir-shader-shade` |
| `color-component-wallet-receive-noir-shader-glint` | `palette.wallet-receive-noir-shader-glint` | `palette.wallet-receive-noir-shader-glint` | `palette.wallet-receive-noir-shader-glint` |
| `color-component-nfc-guide-canvas` | `palette.nfc-guide-canvas` | `palette.nfc-guide-canvas` | `palette.nfc-guide-canvas` |
| `color-component-qr-preview-disabled-tab-ink` | `palette.grey.400` | `palette.grey.400` | `palette.grey.400` |
| `color-component-qr-preview-stage` | `palette.grey.250` | `palette.grey.250` | `palette.grey.250` |
| `color-component-qr-preview-phone-inset` | `palette.neutral-ink` | `palette.neutral-ink` | `palette.neutral-ink` |
| `color-component-qr-preview-phone-inner-edge` | `palette.qr-preview-phone-inner-edge` | `palette.qr-preview-phone-inner-edge` | `palette.qr-preview-phone-inner-edge` |
| `color-component-qr-preview-phone-rim` | `palette.qr-preview-phone-rim` | `palette.qr-preview-phone-rim` | `palette.qr-preview-phone-rim` |
| `color-component-bill-payment-entry-canvas` | `palette.bill-payment-entry-canvas` | `palette.bill-payment-entry-canvas` | `palette.bill-payment-entry-canvas` |
| `color-component-bill-payment-source-surface` | `palette.grey.100` | `palette.grey.100` | `palette.grey.100` |
| `color-component-bill-payment-result-shade` | `palette.bill-payment-result-shade` | `palette.bill-payment-result-shade` | `palette.bill-payment-result-shade` |
| `color-component-bill-payment-direction-surface` | `palette.grey.75` | `palette.grey.75` | `palette.grey.75` |
| `color-component-vinclub-home-control-caption` | `palette.vinclub-home-control-caption` | `palette.vinclub-home-control-caption` | `palette.vinclub-home-control-caption` |
| `color-component-vinclub-home-control-canvas` | `palette.vinclub-home-control-canvas` | `palette.vinclub-home-control-canvas` | `palette.vinclub-home-control-canvas` |
| `color-component-vinclub-home-control-surface` | `palette.vinclub-home-control-surface` | `palette.vinclub-home-control-surface` | `palette.vinclub-home-control-surface` |
| `color-component-vinclub-home-card-champagne-glint` | `palette.vinclub-home-card-champagne-glint` | `palette.vinclub-home-card-champagne-glint` | `palette.vinclub-home-card-champagne-glint` |
| `color-component-vinclub-home-card-champagne-shade` | `palette.vinclub-home-card-champagne-shade` | `palette.vinclub-home-card-champagne-shade` | `palette.vinclub-home-card-champagne-shade` |
| `color-component-vinclub-home-card-hook-accent` | `palette.vinclub-home-card-hook-accent` | `palette.vinclub-home-card-hook-accent` | `palette.vinclub-home-card-hook-accent` |
| `color-component-vinclub-home-bar-button-surface` | `palette.vinclub-home-bar-button-surface` | `palette.vinclub-home-bar-button-surface` | `palette.vinclub-home-bar-button-surface` |
| `color-component-vinclub-home-preview-canvas` | `palette.vinclub-home-preview-canvas` | `palette.vinclub-home-preview-canvas` | `palette.vinclub-home-preview-canvas` |
| `color-component-vinclub-rank-segment-surface` | `palette.vinclub-rank-segment-surface` | `palette.vinclub-rank-segment-surface` | `palette.vinclub-rank-segment-surface` |
| `color-component-vinclub-rank-device-inset` | `palette.vinclub-rank-device-inset` | `palette.vinclub-rank-device-inset` | `palette.vinclub-rank-device-inset` |
| `color-component-vinclub-rank-close-surface` | `palette.vinclub-rank-close-surface` | `palette.vinclub-rank-close-surface` | `palette.vinclub-rank-close-surface` |
| `color-component-vinclub-rank-award-particles` | `palette.vinclub-rank-award-particles` | `palette.vinclub-rank-award-particles` | `palette.vinclub-rank-award-particles` |
| `color-component-vinclub-rank-award-secondary-action` | `palette.vinclub-rank-award-secondary-action` | `palette.vinclub-rank-award-secondary-action` | `palette.vinclub-rank-award-secondary-action` |
| `color-component-wallet-wallet-header-color` | `palette.wallet-wallet-header-color` | `palette.wallet-wallet-header-color` | `palette.wallet-wallet-header-color` |
| `color-component-wallet-wallet-selection` | `palette.wallet-wallet-selection` | `palette.wallet-wallet-selection` | `palette.wallet-wallet-selection` |
| `color-component-wallet-funding-brand-ink` | `palette.vinclub-art-direction-charcoal-surface` | `palette.vinclub-art-direction-charcoal-surface` | `palette.vinclub-art-direction-charcoal-surface` |
| `color-component-wallet-wallet-shader-a` | `palette.vinclub-gold` | `palette.vinclub-gold` | `palette.vinclub-gold` |
| `color-component-wallet-wallet-shader-b` | `palette.wallet-wallet-shader-b` | `palette.wallet-wallet-shader-b` | `palette.wallet-wallet-shader-b` |
| `color-component-wallet-wallet-shader-c` | `palette.wallet-wallet-shader-c` | `palette.wallet-wallet-shader-c` | `palette.wallet-wallet-shader-c` |
| `color-component-wallet-wallet-shader-d` | `palette.wallet-wallet-shader-d` | `palette.wallet-wallet-shader-d` | `palette.wallet-wallet-shader-d` |
| `color-component-wallet-orb-1` | `palette.wallet-orb-1` | `palette.wallet-orb-1` | `palette.wallet-orb-1` |
| `color-component-wallet-orb-2` | `palette.wallet-orb-2` | `palette.wallet-orb-2` | `palette.wallet-orb-2` |
| `color-component-wallet-orb-3` | `palette.wallet-orb-3` | `palette.wallet-orb-3` | `palette.wallet-orb-3` |
| `color-component-wallet-orb-4` | `palette.wallet-orb-4` | `palette.wallet-orb-4` | `palette.wallet-orb-4` |
| `color-component-earn-dashboard-rate-card` | `palette.earn-dashboard-rate-card` | `palette.earn-dashboard-rate-card` | `palette.earn-dashboard-rate-card` |
| `color-component-earn-dashboard-rate-fg` | `palette.earn-dashboard-rate-fg` | `palette.earn-dashboard-rate-fg` | `palette.earn-dashboard-rate-fg` |
| `color-component-earn-dashboard-card-glass` | `palette.earn-dashboard-card-glass` | `palette.earn-dashboard-card-glass` | `palette.earn-dashboard-card-glass` |
| `color-component-earn-dashboard-btn-bg` | `palette.earn-dashboard-btn-bg` | `palette.earn-dashboard-btn-bg` | `palette.earn-dashboard-btn-bg` |
| `color-component-earn-dashboard-btn-border` | `palette.shadow-input-faint` | `palette.shadow-input-faint` | `palette.shadow-input-faint` |
| `color-component-earn-dashboard-nav-fade` | `palette.gsm-grey.0` | `palette.gsm-grey.0` | `palette.gsm-grey.0` |
| `color-component-earn-dashboard-nav-bg` | `palette.earn-dashboard-nav-bg` | `palette.earn-dashboard-nav-bg` | `palette.earn-dashboard-nav-bg` |
| `color-component-earn-dashboard-nav-border` | `palette.earn-dashboard-nav-border` | `palette.earn-dashboard-nav-border` | `palette.earn-dashboard-nav-border` |
| `color-component-wallet-vp-night-overlay-evaluated` | `palette.wallet-vp-night-overlay-evaluated` | `palette.wallet-vp-night-overlay-evaluated` | `palette.wallet-vp-night-overlay-evaluated` |
| `color-component-wallet-vp-night-overlay` | `palette.wallet-vp-night-overlay` | `palette.wallet-vp-night-overlay` | `palette.wallet-vp-night-overlay` |
| `color-component-wallet-vp-night-overlay-strong` | `palette.wallet-vp-night-overlay-strong` | `palette.wallet-vp-night-overlay-strong` | `palette.wallet-vp-night-overlay-strong` |
| `color-component-identity-new-brand-1-wallet-vsmart-blue` | `palette.identity-new-brand-1-wallet-vsmart-blue` | `palette.identity-new-brand-1-wallet-vsmart-blue` | `palette.identity-new-brand-1-wallet-vsmart-blue` |
| `color-component-identity-new-brand-1-wallet-vsmart-yellow` | `palette.identity-new-brand-1-wallet-vsmart-yellow` | `palette.identity-new-brand-1-wallet-vsmart-yellow` | `palette.identity-new-brand-1-wallet-vsmart-yellow` |
| `color-component-identity-new-brand-1-wallet-vsmart-yellow-hover` | `palette.identity-new-brand-1-wallet-vsmart-yellow-hover` | `palette.identity-new-brand-1-wallet-vsmart-yellow-hover` | `palette.identity-new-brand-1-wallet-vsmart-yellow-hover` |
| `color-component-identity-new-brand-1-foreground` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |
| `color-component-identity-new-brand-1-foreground-secondary` | `palette.identity-new-brand-1-foreground-secondary` | `palette.identity-new-brand-1-foreground-secondary` | `palette.identity-new-brand-1-foreground-secondary` |
| `color-component-identity-new-brand-1-foreground-tertiary` | `palette.identity-new-brand-1-foreground-tertiary` | `palette.identity-new-brand-1-foreground-tertiary` | `palette.identity-new-brand-1-foreground-tertiary` |
| `color-component-identity-new-brand-1-foreground-new-brand-1-dark` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-component-identity-new-brand-1-foreground-secondary-new-brand-1-dark` | `palette.flow-explorer-secondary-label` | `palette.flow-explorer-secondary-label` | `palette.flow-explorer-secondary-label` |
| `color-component-identity-new-brand-1-secondary` | `palette.overlay-contextual-evaluated` | `palette.overlay-contextual-evaluated` | `palette.overlay-contextual-evaluated` |
| `color-component-identity-vingroup-brand` | `palette.identity-vingroup-brand` | `palette.identity-vingroup-brand` | `palette.identity-vingroup-brand` |
| `color-component-identity-vinfast-brand` | `palette.identity-vinfast-brand` | `palette.identity-vinfast-brand` | `palette.identity-vinfast-brand` |
| `color-component-identity-vinhomes-brand` | `palette.identity-vinhomes-brand` | `palette.identity-vinhomes-brand` | `palette.identity-vinhomes-brand` |
| `color-component-identity-vinpearl-brand` | `palette.identity-vinpearl-brand` | `palette.identity-vinpearl-brand` | `palette.identity-vinpearl-brand` |
| `color-component-identity-vinwonders-brand` | `palette.identity-vinwonders-brand` | `palette.identity-vinwonders-brand` | `palette.identity-vinwonders-brand` |
| `color-component-identity-vincom-brand` | `palette.identity-vincom-brand` | `palette.identity-vincom-brand` | `palette.identity-vincom-brand` |
| `color-component-identity-vinmec-brand` | `palette.identity-vinmec-brand` | `palette.identity-vinmec-brand` | `palette.identity-vinmec-brand` |
| `color-component-identity-vinschool-brand` | `palette.identity-vinschool-brand` | `palette.identity-vinschool-brand` | `palette.identity-vinschool-brand` |
| `color-component-identity-vinuni-brand` | `palette.identity-vinuni-brand` | `palette.identity-vinuni-brand` | `palette.identity-vinuni-brand` |
| `color-component-identity-vinbus-brand` | `palette.identity-vinbus-brand` | `palette.identity-vinbus-brand` | `palette.identity-vinbus-brand` |
| `color-component-wallet-vp-night-wallet-sheet-graphite` | `palette.wallet-vp-night-wallet-sheet-graphite` | `palette.wallet-vp-night-wallet-sheet-graphite` | `palette.wallet-vp-night-wallet-sheet-graphite` |
| `color-component-wallet-vp-night-wallet-sheet-graphite-card` | `palette.wallet-vp-night-wallet-sheet-graphite-card` | `palette.wallet-vp-night-wallet-sheet-graphite-card` | `palette.wallet-vp-night-wallet-sheet-graphite-card` |
| `color-component-wallet-vp-night-wallet-sheet-fog` | `palette.wallet-vp-night-wallet-sheet-fog` | `palette.wallet-vp-night-wallet-sheet-fog` | `palette.wallet-vp-night-wallet-sheet-fog` |
| `color-component-wallet-vp-night-wallet-sheet-fog-card` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-component-wallet-vp-night-wallet-sheet-ivory` | `palette.wallet-vp-night-wallet-sheet-ivory` | `palette.wallet-vp-night-wallet-sheet-ivory` | `palette.wallet-vp-night-wallet-sheet-ivory` |
| `color-component-wallet-vp-night-wallet-sheet-ivory-card` | `palette.vinclub-sculpted-preview-selected-ink` | `palette.vinclub-sculpted-preview-selected-ink` | `palette.vinclub-sculpted-preview-selected-ink` |
| `color-component-wallet-vp-night-wallet-sheet-sage` | `palette.wallet-vp-night-wallet-sheet-sage` | `palette.wallet-vp-night-wallet-sheet-sage` | `palette.wallet-vp-night-wallet-sheet-sage` |
| `color-component-wallet-vp-night-wallet-sheet-sage-card` | `palette.wallet-vp-night-wallet-sheet-sage-card` | `palette.wallet-vp-night-wallet-sheet-sage-card` | `palette.wallet-vp-night-wallet-sheet-sage-card` |
| `color-component-wallet-vp-night-wallet-sheet-ice` | `palette.wallet-vp-night-wallet-sheet-ice` | `palette.wallet-vp-night-wallet-sheet-ice` | `palette.wallet-vp-night-wallet-sheet-ice` |
| `color-component-wallet-vp-night-wallet-sheet-ice-card` | `palette.wallet-vp-night-wallet-sheet-ice-card` | `palette.wallet-vp-night-wallet-sheet-ice-card` | `palette.wallet-vp-night-wallet-sheet-ice-card` |
| `color-component-wallet-vp-night-wallet-sheet-graphite-dark` | `palette.wallet-vp-night-wallet-sheet-graphite-dark` | `palette.wallet-vp-night-wallet-sheet-graphite-dark` | `palette.wallet-vp-night-wallet-sheet-graphite-dark` |
| `color-component-wallet-vp-night-wallet-sheet-graphite-card-dark` | `palette.wallet-vp-night-wallet-sheet-graphite-card-dark` | `palette.wallet-vp-night-wallet-sheet-graphite-card-dark` | `palette.wallet-vp-night-wallet-sheet-graphite-card-dark` |
| `color-component-wallet-vp-night-wallet-sheet-fog-dark` | `palette.wallet-vp-night-wallet-sheet-fog-dark` | `palette.wallet-vp-night-wallet-sheet-fog-dark` | `palette.wallet-vp-night-wallet-sheet-fog-dark` |
| `color-component-wallet-vp-night-wallet-sheet-fog-card-dark` | `palette.wallet-vp-night-wallet-sheet-fog-card-dark` | `palette.wallet-vp-night-wallet-sheet-fog-card-dark` | `palette.wallet-vp-night-wallet-sheet-fog-card-dark` |
| `color-component-wallet-vp-night-wallet-sheet-ivory-dark` | `palette.wallet-vp-night-wallet-sheet-ivory-dark` | `palette.wallet-vp-night-wallet-sheet-ivory-dark` | `palette.wallet-vp-night-wallet-sheet-ivory-dark` |
| `color-component-wallet-vp-night-wallet-sheet-ivory-card-dark` | `palette.wallet-vp-night-wallet-sheet-ivory-card-dark` | `palette.wallet-vp-night-wallet-sheet-ivory-card-dark` | `palette.wallet-vp-night-wallet-sheet-ivory-card-dark` |
| `color-component-wallet-vp-night-wallet-sheet-sage-dark` | `palette.wallet-vp-night-wallet-sheet-sage-dark` | `palette.wallet-vp-night-wallet-sheet-sage-dark` | `palette.wallet-vp-night-wallet-sheet-sage-dark` |
| `color-component-wallet-vp-night-wallet-sheet-sage-card-dark` | `palette.wallet-vp-night-wallet-sheet-sage-card-dark` | `palette.wallet-vp-night-wallet-sheet-sage-card-dark` | `palette.wallet-vp-night-wallet-sheet-sage-card-dark` |
| `color-component-wallet-vp-night-wallet-sheet-ice-dark` | `palette.wallet-vp-night-wallet-sheet-ice-dark` | `palette.wallet-vp-night-wallet-sheet-ice-dark` | `palette.wallet-vp-night-wallet-sheet-ice-dark` |
| `color-component-wallet-vp-night-wallet-sheet-ice-card-dark` | `palette.wallet-vp-night-wallet-sheet-ice-card-dark` | `palette.wallet-vp-night-wallet-sheet-ice-card-dark` | `palette.wallet-vp-night-wallet-sheet-ice-card-dark` |
| `color-component-driver-activation-graphic-accent` | `palette.driver-activation-graphic-accent` | `palette.driver-activation-graphic-accent` | `palette.driver-activation-graphic-accent` |
| `color-component-vinclub-host-supporting-ink-on-light` | `palette.vinclub-host-supporting-ink-on-light` | `palette.vinclub-host-supporting-ink-on-light` | `palette.vinclub-host-supporting-ink-on-light` |
| `color-component-vinclub-host-champagne` | `palette.vinclub-host-champagne` | `palette.vinclub-host-champagne` | `palette.vinclub-host-champagne` |
| `color-component-vinclub-host-on-champagne` | `palette.vinclub-host-on-champagne` | `palette.vinclub-host-on-champagne` | `palette.vinclub-host-on-champagne` |
| `color-component-header-payment-foil-hostskin` | `palette.gold.500` | `palette.gold.500` | `palette.gold.500` |
| `color-component-wallet-success-ring-green` | `palette.wallet-success-ring-green` | `palette.wallet-success-ring-green` | `palette.wallet-success-ring-green` |
| `color-component-wallet-success-ring-blue` | `palette.wallet-success-ring-blue` | `palette.wallet-success-ring-blue` | `palette.wallet-success-ring-blue` |
| `color-component-wallet-success-ring-mint` | `palette.wallet-success-ring-mint` | `palette.wallet-success-ring-mint` | `palette.wallet-success-ring-mint` |
| `color-component-wallet-success-ring-shade` | `palette.wallet-success-ring-shade` | `palette.wallet-success-ring-shade` | `palette.wallet-success-ring-shade` |
| `color-component-camera-segment-track` | `palette.camera-segment-track` | `palette.camera-segment-track` | `palette.camera-segment-track` |
| `color-component-vinclub-rank-tier-card-shadow-gold` | `palette.vinclub-rank-gold` | `palette.vinclub-rank-gold` | `palette.vinclub-rank-gold` |
| `color-component-vinclub-home-hero-shadow-rose` | `palette.vinclub-approaches-more-vz-top-shadow-rose` | `palette.vinclub-approaches-more-vz-top-shadow-rose` | `palette.vinclub-approaches-more-vz-top-shadow-rose` |
| `color-component-vinclub-home-hero-shadow-gold` | `palette.vinclub-approaches-more-vz-t2-shadow-gold` | `palette.vinclub-approaches-more-vz-t2-shadow-gold` | `palette.vinclub-approaches-more-vz-t2-shadow-gold` |
| `color-component-vpoint-device-shadow-stone` | `palette.reference-revolut-confirmation-surface` | `palette.reference-revolut-confirmation-surface` | `palette.reference-revolut-confirmation-surface` |
| `color-component-ios-privacy-dialog-scrim` | `palette.ios-privacy-dialog-scrim` | `palette.ios-privacy-dialog-scrim` | `palette.ios-privacy-dialog-scrim` |
| `color-component-driver-home-night-background` | `palette.driver-home-night-background` | `palette.driver-home-night-background` | `palette.driver-home-night-background` |
| `color-component-driver-home-night-sub-primary` | `palette.driver-home-night-sub-primary` | `palette.driver-home-night-sub-primary` | `palette.driver-home-night-sub-primary` |
| `color-component-driver-home-night-card` | `palette.driver-home-night-sub-primary` | `palette.driver-home-night-sub-primary` | `palette.driver-home-night-sub-primary` |
| `color-component-driver-home-night-secondary` | `palette.driver-home-night-secondary` | `palette.driver-home-night-secondary` | `palette.driver-home-night-secondary` |
| `color-component-driver-home-night-foreground` | `palette.driver-home-night-foreground` | `palette.driver-home-night-foreground` | `palette.driver-home-night-foreground` |
| `color-component-driver-home-night-foreground-secondary` | `palette.driver-home-night-foreground-secondary` | `palette.driver-home-night-foreground-secondary` | `palette.driver-home-night-foreground-secondary` |
| `color-component-driver-home-night-foreground-tertiary` | `palette.driver-home-night-foreground-tertiary` | `palette.driver-home-night-foreground-tertiary` | `palette.driver-home-night-foreground-tertiary` |
| `color-component-driver-home-night-brand-subtle` | `palette.driver-home-night-brand-subtle` | `palette.driver-home-night-brand-subtle` | `palette.driver-home-night-brand-subtle` |
| `color-component-driver-home-night-border` | `palette.driver-home-night-border` | `palette.driver-home-night-border` | `palette.driver-home-night-border` |
| `color-component-driver-home-night-overlay-evaluated` | `palette.driver-home-night-overlay-evaluated` | `palette.driver-home-night-overlay-evaluated` | `palette.driver-home-night-overlay-evaluated` |
| `color-component-earn-tier-silver-accent` | `palette.earn-tier-silver-accent` | `palette.earn-tier-silver-accent` | `palette.earn-tier-silver-accent` |
| `color-component-earn-tier-gold-accent` | `palette.yellow.450` | `palette.yellow.450` | `palette.yellow.450` |
| `color-component-earn-tier-platinum-accent` | `palette.indigo.400` | `palette.indigo.400` | `palette.indigo.400` |
| `color-component-transfer-bank-mark-techcombank` | `palette.transfer-wallet-ink` | `palette.transfer-wallet-ink` | `palette.transfer-wallet-ink` |
| `color-component-transfer-bank-mark-vietcombank` | `palette.transfer-bank-mark-vietcombank` | `palette.transfer-bank-mark-vietcombank` | `palette.transfer-bank-mark-vietcombank` |
| `color-component-transfer-bank-mark-bidv` | `palette.transfer-bank-mark-bidv` | `palette.transfer-bank-mark-bidv` | `palette.transfer-bank-mark-bidv` |
| `color-component-transfer-bank-mark-vietinbank` | `palette.transfer-bank-mark-vietinbank` | `palette.transfer-bank-mark-vietinbank` | `palette.transfer-bank-mark-vietinbank` |
| `color-component-transfer-bank-mark-mbbank` | `palette.transfer-bank-mark-mbbank` | `palette.transfer-bank-mark-mbbank` | `palette.transfer-bank-mark-mbbank` |
| `color-component-transfer-bank-mark-acb` | `palette.transfer-bank-mark-acb` | `palette.transfer-bank-mark-acb` | `palette.transfer-bank-mark-acb` |
| `color-component-transfer-bank-mark-sacombank` | `palette.transfer-bank-mark-sacombank` | `palette.transfer-bank-mark-sacombank` | `palette.transfer-bank-mark-sacombank` |
| `color-component-transfer-bank-mark-tpbank` | `palette.transfer-bank-mark-tpbank` | `palette.transfer-bank-mark-tpbank` | `palette.transfer-bank-mark-tpbank` |
| `color-component-vinclub-award-silver-tint` | `palette.vinclub-award-silver-tint` | `palette.vinclub-award-silver-tint` | `palette.vinclub-award-silver-tint` |
| `color-component-vinclub-award-gold-tint` | `palette.vinclub-award-gold-tint` | `palette.vinclub-award-gold-tint` | `palette.vinclub-award-gold-tint` |
| `color-component-vinclub-award-platinum-tint` | `palette.vinclub-award-platinum-tint` | `palette.vinclub-award-platinum-tint` | `palette.vinclub-award-platinum-tint` |
| `color-component-vinclub-award-wallet-tint` | `palette.vinclub-award-wallet-tint` | `palette.vinclub-award-wallet-tint` | `palette.vinclub-award-wallet-tint` |
| `color-component-vpoint-tier-member-canvas` | `palette.vpoint-tier-member-canvas` | `palette.vpoint-tier-member-canvas` | `palette.vpoint-tier-member-canvas` |
| `color-component-vpoint-tier-gold-canvas` | `palette.vpoint-tier-gold-canvas` | `palette.vpoint-tier-gold-canvas` | `palette.vpoint-tier-gold-canvas` |
| `color-component-vpoint-tier-platinum-canvas` | `palette.vpoint-tier-platinum-canvas` | `palette.vpoint-tier-platinum-canvas` | `palette.vpoint-tier-platinum-canvas` |
| `color-component-vpoint-tier-diamond-canvas` | `palette.vpoint-tier-diamond-canvas` | `palette.vpoint-tier-diamond-canvas` | `palette.vpoint-tier-diamond-canvas` |
| `color-component-driver-back-swipe-shadow` | `palette.ui-foundation-outline-strong` | `palette.ui-foundation-outline-strong` | `palette.ui-foundation-outline-strong` |
| `color-component-vinclub-system-bar-obsidian` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-component-vinclub-system-bar-reward` | `palette.vinclub-system-bar-reward` | `palette.vinclub-system-bar-reward` | `palette.vinclub-system-bar-reward` |
| `color-component-vinclub-system-bar-midnight` | `palette.vinclub-membership-vinhomes-card` | `palette.vinclub-membership-vinhomes-card` | `palette.vinclub-membership-vinhomes-card` |
| `color-component-vinclub-system-bar-blue` | `palette.vinclub-system-bar-blue` | `palette.vinclub-system-bar-blue` | `palette.vinclub-system-bar-blue` |
| `color-component-vinclub-system-bar-brown` | `palette.vinclub-layout-preview-ticket-perforation` | `palette.vinclub-layout-preview-ticket-perforation` | `palette.vinclub-layout-preview-ticket-perforation` |
| `color-component-authen-hero-glow-gold` | `palette.authen-hero-glow-gold` | `palette.authen-hero-glow-gold` | `palette.authen-hero-glow-gold` |
| `color-component-authen-hero-glow-cream` | `palette.authen-hero-glow-cream` | `palette.authen-hero-glow-cream` | `palette.authen-hero-glow-cream` |
| `color-component-authen-hero-top` | `palette.authen-hero-top` | `palette.authen-hero-top` | `palette.authen-hero-top` |
| `color-component-authen-template-card-shadow` | `palette.shadow-authen-template-card` | `palette.shadow-authen-template-card` | `palette.shadow-authen-template-card` |
| `color-component-authen-pig-shadow` | `palette.shadow-authen-pig` | `palette.shadow-authen-pig` | `palette.shadow-authen-pig` |
| `color-component-authen-scan-band` | `palette.nfc-system-symbol` | `palette.nfc-system-symbol` | `palette.nfc-system-symbol` |

**Button / Primary / Drop shadow**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-button-primary-drop-shadow-color` | `palette.overlay-black · 0%` | `palette.grey.0 · 0%` | `palette.overlay-black · 3%` |

**Button / Primary / Inner shadow**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-button-primary-inner-shadow-color` | `palette.overlay-black · 0%` | `palette.grey.0 · 0%` | `palette.grey.0 · 12%` |

**Button / Primary / Border**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-button-primary-border-color` | `palette.overlay-black · 0%` | `palette.grey.0 · 0%` | `palette.overlay-black · 13%` |

**Button / Secondary / Border**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-button-secondary-border-color` | `palette.overlay-black · 0%` | `palette.grey.0 · 0%` | `palette.overlay-black · 13%` |

**Button / Secondary**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-button-secondary-background` | `palette.grey.550 · 5%` | `palette.grey.0 · 10%` | `palette.grey.550 · 5%` |
| `color-button-secondary-foreground` | `palette.grey.1000` | `palette.grey.250` | `palette.grey.1000` |
| `color-button-secondary-outline` | `palette.grey.200` | `palette.grey.800` | `palette.gsm-cyan.500` |

**Button**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-button-primary-background` | `color.background.brand` | `color.background.brand` | `color.background.brand` |
| `color-button-primary-foreground` | `color.foreground.on-brand` | `color.foreground.on-brand` | `color.foreground.on-brand` |
| `color-button-outlined-disabled-background` | `palette.gsm-grey.0` | `palette.gsm-grey.0` | `palette.gsm-grey.0` |

**Extra / Foreground**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-extra-foreground-wallet-earn-tier-accent` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` |
| `color-extra-foreground-wallet-earn-gain-highlight` | `palette.green.300` | `palette.green.300` | `palette.green.300` |
| `color-extra-foreground-search-dialog-caret` | `palette.green.700` | `palette.green.700` | `palette.green.700` |
| `color-extra-foreground-legacy-info-accent` | `palette.blue.450` | `palette.blue.450` | `palette.blue.450` |
| `color-extra-foreground-vinclub-wallet-blue-ink` | `palette.blue.900` | `palette.blue.900` | `palette.blue.900` |
| `color-extra-foreground-vinclub-cta-label` | `palette.orange.200` | `palette.orange.200` | `palette.orange.200` |
| `color-extra-foreground-biometric` | `palette.ui-foundation-decor-biometric` | `palette.ui-foundation-decor-biometric` | `palette.ui-foundation-decor-biometric` |
| `color-extra-foreground-vinclub-luxe-primary-ink` | `palette.vinclub-wallet-skins.150` | `palette.vinclub-wallet-skins.150` | `palette.vinclub-wallet-skins.150` |
| `color-extra-foreground-vinclub-luxe-secondary-ink` | `palette.vinclub-wallet-skins.400` | `palette.vinclub-wallet-skins.400` | `palette.vinclub-wallet-skins.400` |
| `color-extra-foreground-vinclub-gold-tier-card-ink` | `palette.vinclub-wallet-skins.750` | `palette.vinclub-wallet-skins.750` | `palette.vinclub-wallet-skins.750` |
| `color-extra-foreground-vinclub-member-platinum-tier-card-ink` | `palette.neutral-ink` | `palette.neutral-ink` | `palette.neutral-ink` |
| `color-extra-foreground-vinclub-diamond-tier-card-ink` | `palette.vinclub-wallet-skins.75` | `palette.vinclub-wallet-skins.75` | `palette.vinclub-wallet-skins.75` |
| `color-extra-foreground-vinclub-vpoint-yellow-label` | `palette.yellow.900` | `palette.yellow.900` | `palette.yellow.900` |
| `color-extra-foreground-driver-glass-badge-ink` | `palette.cyan.900` | `palette.cyan.900` | `palette.cyan.900` |
| `color-extra-foreground-driver-rank-good` | `palette.teal.600` | `palette.teal.600` | `palette.teal.600` |
| `color-extra-foreground-driver-glass-badge-orange-ink` | `palette.orange.900` | `palette.orange.900` | `palette.orange.900` |
| `color-extra-foreground-vinclub-card-march-occasion-ink` | `palette.purple.850` | `palette.purple.850` | `palette.purple.850` |
| `color-extra-foreground-vinclub-card-christmas-occasion-ink` | `palette.yellow.0` | `palette.yellow.0` | `palette.yellow.0` |
| `color-extra-foreground-vinclub-gold-palette-ink` | `palette.orange.75` | `palette.orange.75` | `palette.orange.75` |
| `color-extra-foreground-vinclub-gold-palette-secondary-ink` | `palette.orange.350` | `palette.orange.350` | `palette.orange.350` |
| `color-extra-foreground-primary` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-extra-foreground-danger` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-foreground-success` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-extra-foreground-info` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-foreground-sidebar-primary` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-extra-foreground-brand` | `palette.grey.0` | `palette.grey.1000` | `palette.grey.0` |
| `color-extra-foreground-accent` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-grey.100` |
| `color-extra-foreground-warning` | `palette.grey.1000` | `palette.grey.1000` | `palette.gsm-grey.100` |
| `color-extra-foreground-sidebar` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-grey.100` |
| `color-extra-foreground-sidebar-accent` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-grey.100` |
| `color-extra-foreground-tet-alipay-brand` | `palette.ui-foundation-foreground-brand-8` | `palette.ui-foundation-foreground-brand-8` | `palette.ui-foundation-foreground-brand-8` |
| `color-extra-foreground-tet-alipay-ink` | `palette.ui-foundation-ink` | `palette.ui-foundation-ink` | `palette.ui-foundation-ink` |
| `color-extra-foreground-festival-kakao` | `palette.ui-foundation-brand-foreground-2` | `palette.ui-foundation-brand-foreground-2` | `palette.ui-foundation-brand-foreground-2` |
| `color-extra-foreground-festival-island` | `palette.ui-foundation-brand-foreground-4` | `palette.ui-foundation-brand-foreground-4` | `palette.ui-foundation-brand-foreground-4` |
| `color-extra-foreground-tet-courtyard` | `palette.ui-foundation-foreground-5` | `palette.ui-foundation-foreground-5` | `palette.ui-foundation-foreground-5` |
| `color-extra-foreground-festival-night` | `palette.ui-foundation-foreground` | `palette.ui-foundation-foreground` | `palette.ui-foundation-foreground` |
| `color-extra-foreground-festival-night-secondary` | `palette.ui-foundation-foreground-secondary` | `palette.ui-foundation-foreground-secondary` | `palette.ui-foundation-foreground-secondary` |
| `color-extra-foreground-festival-night-tertiary` | `palette.ui-foundation-foreground-tertiary` | `palette.ui-foundation-foreground-tertiary` | `palette.ui-foundation-foreground-tertiary` |
| `color-extra-foreground-festival-night-brand` | `palette.ui-foundation-foreground-brand` | `palette.ui-foundation-foreground-brand` | `palette.ui-foundation-foreground-brand` |
| `color-extra-foreground-festival-night-on-brand` | `palette.ui-foundation-brand-foreground` | `palette.ui-foundation-brand-foreground` | `palette.ui-foundation-brand-foreground` |
| `color-extra-foreground-festival-night-disabled` | `palette.ui-foundation-disabled-fg` | `palette.ui-foundation-disabled-fg` | `palette.ui-foundation-disabled-fg` |
| `color-extra-foreground-festival-night-success` | `palette.ui-foundation-foreground-success` | `palette.ui-foundation-foreground-success` | `palette.ui-foundation-foreground-success` |
| `color-extra-foreground-card-accent` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-grey.100` |
| `color-extra-foreground-festival-friendly` | `palette.ui-foundation-foreground-2` | `palette.ui-foundation-foreground-2` | `palette.ui-foundation-foreground-2` |
| `color-extra-foreground-tet-path-brand` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-foreground-festival-night-warning` | `palette.ui-foundation-brand-secondary` | `palette.ui-foundation-brand-secondary` | `palette.ui-foundation-brand-secondary` |
| `color-extra-foreground-festival-night-ink` | `palette.ui-foundation-nl-ink` | `palette.ui-foundation-nl-ink` | `palette.ui-foundation-nl-ink` |
| `color-extra-foreground-festival-friendly-secondary` | `palette.ui-foundation-foreground-secondary-2` | `palette.ui-foundation-foreground-secondary-2` | `palette.ui-foundation-foreground-secondary-2` |
| `color-extra-foreground-festival-friendly-tertiary` | `palette.ui-foundation-foreground-tertiary-2` | `palette.ui-foundation-foreground-tertiary-2` | `palette.ui-foundation-foreground-tertiary-2` |
| `color-extra-foreground-festival-friendly-brand` | `palette.ui-foundation-foreground-brand-2` | `palette.ui-foundation-foreground-brand-2` | `palette.ui-foundation-foreground-brand-2` |
| `color-extra-foreground-festival-friendly-disabled` | `palette.ui-foundation-disabled-fg-2` | `palette.ui-foundation-disabled-fg-2` | `palette.ui-foundation-disabled-fg-2` |
| `color-extra-foreground-festival-friendly-success` | `palette.ui-foundation-foreground-success-2` | `palette.ui-foundation-foreground-success-2` | `palette.ui-foundation-foreground-success-2` |
| `color-extra-foreground-festival-friendly-warning` | `palette.ui-foundation-foreground-warning` | `palette.ui-foundation-foreground-warning` | `palette.ui-foundation-foreground-warning` |
| `color-extra-foreground-festival-kakao-secondary` | `palette.ui-foundation-foreground-secondary-3` | `palette.ui-foundation-foreground-secondary-3` | `palette.ui-foundation-foreground-secondary-3` |
| `color-extra-foreground-festival-kakao-brand` | `palette.ui-foundation-foreground-brand-3` | `palette.ui-foundation-foreground-brand-3` | `palette.ui-foundation-foreground-brand-3` |
| `color-extra-foreground-festival-path-on-brand` | `palette.ui-foundation-brand-foreground-3` | `palette.ui-foundation-brand-foreground-3` | `palette.ui-foundation-brand-foreground-3` |
| `color-extra-foreground-festival-path` | `palette.ui-foundation-foreground-3` | `palette.ui-foundation-foreground-3` | `palette.ui-foundation-foreground-3` |
| `color-extra-foreground-festival-path-secondary` | `palette.ui-foundation-foreground-secondary-4` | `palette.ui-foundation-foreground-secondary-4` | `palette.ui-foundation-foreground-secondary-4` |
| `color-extra-foreground-festival-path-brand` | `palette.ui-foundation-foreground-brand-4` | `palette.ui-foundation-foreground-brand-4` | `palette.ui-foundation-foreground-brand-4` |
| `color-extra-foreground-festival-island-secondary` | `palette.ui-foundation-foreground-secondary-5` | `palette.ui-foundation-foreground-secondary-5` | `palette.ui-foundation-foreground-secondary-5` |
| `color-extra-foreground-festival-island-brand` | `palette.ui-foundation-foreground-brand-5` | `palette.ui-foundation-foreground-brand-5` | `palette.ui-foundation-foreground-brand-5` |
| `color-extra-foreground-tet-kakao-reference` | `palette.grey.900` | `palette.grey.900` | `palette.grey.900` |
| `color-extra-foreground-tet-kakao-reference-secondary` | `palette.ui-foundation-foreground-secondary-6` | `palette.ui-foundation-foreground-secondary-6` | `palette.ui-foundation-foreground-secondary-6` |
| `color-extra-foreground-tet-path-reference` | `palette.ui-foundation-foreground-4` | `palette.ui-foundation-foreground-4` | `palette.ui-foundation-foreground-4` |
| `color-extra-foreground-tet-path-reference-secondary` | `palette.ui-foundation-foreground-secondary-7` | `palette.ui-foundation-foreground-secondary-7` | `palette.ui-foundation-foreground-secondary-7` |
| `color-extra-foreground-tet-path-reference-brand` | `palette.ui-foundation-foreground-brand-6` | `palette.ui-foundation-foreground-brand-6` | `palette.ui-foundation-foreground-brand-6` |
| `color-extra-foreground-tet-path-lock-icon` | `palette.ui-foundation-dk-lock-icon` | `palette.ui-foundation-dk-lock-icon` | `palette.ui-foundation-dk-lock-icon` |
| `color-extra-foreground-tet-courtyard-secondary` | `palette.ui-foundation-foreground-secondary-8` | `palette.ui-foundation-foreground-secondary-8` | `palette.ui-foundation-foreground-secondary-8` |
| `color-extra-foreground-tet-courtyard-brand` | `palette.ui-foundation-foreground-brand-7` | `palette.ui-foundation-foreground-brand-7` | `palette.ui-foundation-foreground-brand-7` |
| `color-extra-foreground-tet-courtyard-disabled` | `palette.ui-foundation-disabled-fg-3` | `palette.ui-foundation-disabled-fg-3` | `palette.ui-foundation-disabled-fg-3` |
| `color-extra-foreground-tet-courtyard-home-hero-ink` | `palette.ui-foundation-home-hero-ink` | `palette.ui-foundation-home-hero-ink` | `palette.ui-foundation-home-hero-ink` |
| `color-extra-foreground-tet-alipay` | `palette.ui-foundation-foreground-6` | `palette.ui-foundation-foreground-6` | `palette.ui-foundation-foreground-6` |
| `color-extra-foreground-tet-alipay-secondary` | `palette.ui-foundation-foreground-secondary-9` | `palette.ui-foundation-foreground-secondary-9` | `palette.ui-foundation-foreground-secondary-9` |
| `color-extra-foreground-tet-alipay-on-brand` | `palette.ui-foundation-brand-foreground-5` | `palette.ui-foundation-brand-foreground-5` | `palette.ui-foundation-brand-foreground-5` |
| `color-extra-foreground-dls-secondary` | `palette.grey.800` | `palette.grey.800` | `palette.grey.800` |
| `color-extra-foreground-dls-default` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-extra-foreground-dls-muted` | `palette.grey.500` | `palette.grey.500` | `palette.grey.500` |
| `color-extra-foreground-platinum-tier-ink-start` | `palette.tier-neutral.975` | `palette.tier-neutral.975` | `palette.tier-neutral.975` |
| `color-extra-foreground-platinum-tier-ink-middle` | `palette.tier-neutral.950` | `palette.tier-neutral.950` | `palette.tier-neutral.950` |
| `color-extra-foreground-platinum-tier-ink-end` | `palette.tier-neutral.925` | `palette.tier-neutral.925` | `palette.tier-neutral.925` |
| `color-extra-foreground-profile-icon-light` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-foreground-profile-icon-mid` | `palette.blue.75` | `palette.blue.75` | `palette.blue.75` |
| `color-extra-foreground-profile-icon-shadow` | `palette.blue.250` | `palette.blue.250` | `palette.blue.250` |
| `color-extra-foreground-profile-icon-highlight` | `palette.blue.25` | `palette.blue.25` | `palette.blue.25` |
| `color-extra-foreground-profile-icon-highlight-mid` | `palette.blue.150` | `palette.blue.150` | `palette.blue.150` |
| `color-extra-foreground-vinclub-lacquer-brand` | `palette.red.850` | `palette.red.850` | `palette.red.850` |
| `color-extra-foreground-vinclub-lacquer-on-brand-dark` | `palette.warm-neutral.950` | `palette.warm-neutral.950` | `palette.warm-neutral.950` |
| `color-extra-foreground-vinclub-lacquer-brand-dark` | `palette.gold.150` | `palette.gold.150` | `palette.gold.150` |
| `color-extra-foreground-platinum-balance-text` | `palette.wallet-platinum-material.900` | `palette.wallet-platinum-material.900` | `palette.wallet-platinum-material.900` |
| `color-extra-foreground-pearl-balance-text` | `palette.wallet-pearl-material.900` | `palette.wallet-pearl-material.900` | `palette.wallet-pearl-material.900` |
| `color-extra-foreground-graphite-balance-text` | `palette.wallet-graphite-material.25` | `palette.wallet-graphite-material.25` | `palette.wallet-graphite-material.25` |
| `color-extra-foreground-wallet-card-engraving` | `palette.wallet-wallet-card-engraving` | `palette.wallet-wallet-card-engraving` | `palette.wallet-wallet-card-engraving` |
| `color-extra-foreground-gold-card-engraving` | `palette.wallet-gold-card-engraving` | `palette.wallet-gold-card-engraving` | `palette.wallet-gold-card-engraving` |
| `color-extra-foreground-gold-card-engraving-highlight` | `palette.wallet-gold-card-engraving-highlight` | `palette.wallet-gold-card-engraving-highlight` | `palette.wallet-gold-card-engraving-highlight` |
| `color-extra-foreground-wallet-yield-caption` | `palette.yellow.550` | `palette.yellow.550` | `palette.yellow.550` |
| `color-extra-foreground-wallet-card-champagne` | `palette.vinclub-wallet-card-champagne-ink` | `palette.vinclub-wallet-card-champagne-ink` | `palette.vinclub-wallet-card-champagne-ink` |
| `color-extra-foreground-wallet-card-rose` | `palette.vinclub-wallet-card-rose-ink` | `palette.vinclub-wallet-card-rose-ink` | `palette.vinclub-wallet-card-rose-ink` |
| `color-extra-foreground-wallet-card-ice` | `palette.vinclub-wallet-card-ice-ink` | `palette.vinclub-wallet-card-ice-ink` | `palette.vinclub-wallet-card-ice-ink` |
| `color-extra-foreground-wallet-card-midnight` | `palette.vinclub-wallet-card-midnight-ink` | `palette.vinclub-wallet-card-midnight-ink` | `palette.vinclub-wallet-card-midnight-ink` |
| `color-extra-foreground-wallet-card-emerald` | `palette.vinclub-wallet-card-emerald-ink` | `palette.vinclub-wallet-card-emerald-ink` | `palette.vinclub-wallet-card-emerald-ink` |
| `color-extra-foreground-wallet-card-matte-black` | `palette.vinclub-wallet-card-matte-black-ink` | `palette.vinclub-wallet-card-matte-black-ink` | `palette.vinclub-wallet-card-matte-black-ink` |
| `color-extra-foreground-tet-courtyard-illustration-envelope` | `palette.ui-foundation-art-red` | `palette.ui-foundation-art-red` | `palette.ui-foundation-art-red` |
| `color-extra-foreground-tet-courtyard-illustration-envelope-depth` | `palette.ui-foundation-art-red-dark` | `palette.ui-foundation-art-red-dark` | `palette.ui-foundation-art-red-dark` |
| `color-extra-foreground-tet-courtyard-illustration-blossom` | `palette.ui-foundation-art-pink` | `palette.ui-foundation-art-pink` | `palette.ui-foundation-art-pink` |
| `color-extra-foreground-tet-courtyard-illustration-blossom-depth` | `palette.ui-foundation-art-pink-dark` | `palette.ui-foundation-art-pink-dark` | `palette.ui-foundation-art-pink-dark` |
| `color-extra-foreground-tet-courtyard-illustration-reward` | `palette.ui-foundation-art-gold` | `palette.ui-foundation-art-gold` | `palette.ui-foundation-art-gold` |
| `color-extra-foreground-tet-courtyard-illustration-paper` | `palette.ui-foundation-art-paper` | `palette.ui-foundation-art-paper` | `palette.ui-foundation-art-paper` |
| `color-extra-foreground-tet-alipay-success` | `palette.ui-foundation-green-2` | `palette.ui-foundation-green-2` | `palette.ui-foundation-green-2` |
| `color-extra-foreground-tet-alipay-world-highlight` | `palette.ui-foundation-white` | `palette.ui-foundation-white` | `palette.ui-foundation-white` |
| `color-extra-foreground-tet-alipay-world-gift` | `palette.ui-foundation-red-dark` | `palette.ui-foundation-red-dark` | `palette.ui-foundation-red-dark` |
| `color-extra-foreground-tet-alipay-world-map` | `palette.ui-foundation-leaf-dark` | `palette.ui-foundation-leaf-dark` | `palette.ui-foundation-leaf-dark` |
| `color-extra-foreground-gsm-rank-mint` | `palette.gsm-green.850` | `palette.gsm-green.850` | `palette.gsm-green.850` |
| `color-extra-foreground-wallet-layout-light-text` | `palette.vinclub-home-material-light.75` | `palette.vinclub-home-material-light.75` | `palette.vinclub-home-material-light.75` |
| `color-extra-foreground-wallet-layout-secondary-text` | `palette.vinclub-home-material-light.900` | `palette.vinclub-home-material-light.900` | `palette.vinclub-home-material-light.900` |
| `color-extra-foreground-wallet-layout-muted-text` | `palette.reference-cashapp-status-outline` | `palette.reference-cashapp-status-outline` | `palette.reference-cashapp-status-outline` |

**Extra / Background**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-extra-background-wallet-earn-card-artwork-overlay` | `palette.overlay-black` | `palette.overlay-black` | `palette.overlay-black` |
| `color-extra-background-wallet-earn-tier-progress` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` |
| `color-extra-background-wallet-earn-progress-highlight` | `palette.green.300` | `palette.green.300` | `palette.green.300` |
| `color-extra-background-wallet-balance-foil-deep` | `palette.tier-neutral.925` | `palette.tier-neutral.925` | `palette.tier-neutral.925` |
| `color-extra-background-wallet-vpoint-foil-light` | `palette.gsm-orange.200` | `palette.gsm-orange.200` | `palette.gsm-orange.200` |
| `color-extra-background-wallet-vpoint-foil-mid` | `palette.gold.25` | `palette.gold.25` | `palette.gold.25` |
| `color-extra-background-wallet-vpoint-foil-highlight` | `palette.ui-foundation-stone` | `palette.ui-foundation-stone` | `palette.ui-foundation-stone` |
| `color-extra-background-wallet-earn-foil-light` | `palette.vinclub-champagne-shade` | `palette.vinclub-champagne-shade` | `palette.vinclub-champagne-shade` |
| `color-extra-background-wallet-earn-foil-mid` | `palette.vinclub-wallet-skins.400` | `palette.vinclub-wallet-skins.400` | `palette.vinclub-wallet-skins.400` |
| `color-extra-background-wallet-earn-foil-highlight` | `palette.vinclub-champagne-metal` | `palette.vinclub-champagne-metal` | `palette.vinclub-champagne-metal` |
| `color-extra-background-wallet-earn-dark-foil-start` | `palette.vinclub-wallet-skins.800` | `palette.vinclub-wallet-skins.800` | `palette.vinclub-wallet-skins.800` |
| `color-extra-background-wallet-earn-dark-foil-mid` | `palette.grey.600` | `palette.grey.600` | `palette.grey.600` |
| `color-extra-background-wallet-earn-dark-foil-highlight` | `palette.ui-foundation-decor-sand` | `palette.ui-foundation-decor-sand` | `palette.ui-foundation-decor-sand` |
| `color-extra-background-wallet-earn-dark-foil-shade` | `palette.wallet-yield-surface-start` | `palette.wallet-yield-surface-start` | `palette.wallet-yield-surface-start` |
| `color-extra-background-wallet-earn-dark-foil-end` | `palette.tier-neutral.975` | `palette.tier-neutral.975` | `palette.tier-neutral.975` |
| `color-extra-background-wallet-vpoint-dark-foil-start` | `palette.ui-foundation-foreground-brand-5` | `palette.ui-foundation-foreground-brand-5` | `palette.ui-foundation-foreground-brand-5` |
| `color-extra-background-wallet-vpoint-dark-foil-mid` | `palette.gold.25` | `palette.gold.25` | `palette.gold.25` |
| `color-extra-background-wallet-vpoint-dark-foil-highlight` | `palette.gold.200` | `palette.gold.200` | `palette.gold.200` |
| `color-extra-background-wallet-vpoint-dark-foil-shade` | `palette.warm-neutral.600` | `palette.warm-neutral.600` | `palette.warm-neutral.600` |
| `color-extra-background-wallet-vpoint-dark-foil-end` | `palette.ui-foundation-wood` | `palette.ui-foundation-wood` | `palette.ui-foundation-wood` |
| `color-extra-background-vinclub-transfer-panel-shadow-transparent` | `palette.vinclub-transfer-shadow-transparent` | `palette.vinclub-transfer-shadow-transparent` | `palette.vinclub-transfer-shadow-transparent` |
| `color-extra-background-vinclub-transfer-panel-shadow` | `palette.shadow-input-soft` | `palette.shadow-input-soft` | `palette.shadow-input-soft` |
| `color-extra-background-vinclub-gold-home-decoration-glow` | `palette.vinclub-gold-home-glow` | `palette.vinclub-gold-home-glow` | `palette.vinclub-gold-home-glow` |
| `color-extra-background-vinclub-gold-home-decoration-fade` | `palette.vinclub-gold-home-fade` | `palette.vinclub-gold-home-fade` | `palette.vinclub-gold-home-fade` |
| `color-extra-background-pin-inner-glow` | `palette.vinclub-v2-ob-card-2` | `palette.vinclub-v2-ob-card-2` | `palette.vinclub-v2-ob-card-2` |
| `color-extra-background-earn-chart-shadow` | `palette.grey.1000 · 3%` | `palette.grey.250 · 3%` | `palette.grey.1000 · 3%` |
| `color-extra-background-earn-benefits-shadow-soft` | `palette.grey.1000 · 5%` | `palette.grey.250 · 5%` | `palette.grey.1000 · 5%` |
| `color-extra-background-earn-benefits-shadow-strong` | `palette.grey.1000 · 8%` | `palette.grey.250 · 8%` | `palette.grey.1000 · 8%` |
| `color-extra-background-scroll-edge-mask-transparent` | `palette.ui-foundation-masker-top` | `palette.ui-foundation-masker-top` | `palette.ui-foundation-masker-top` |
| `color-extra-background-vinclub-cta-base` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-extra-background-vinclub-cta-tint` | `palette.yellow.950` | `palette.yellow.950` | `palette.yellow.950` |
| `color-extra-background-vinclub-gold-accent` | `palette.vinclub-gold` | `palette.vinclub-gold` | `palette.vinclub-gold` |
| `color-extra-background-vinclub-wine-accent` | `palette.vinclub-wine` | `palette.vinclub-wine` | `palette.vinclub-wine` |
| `color-extra-background-wallet-study-canvas-light` | `palette.orange.50` | `palette.orange.50` | `palette.orange.50` |
| `color-extra-background-tet-game-progress-track` | `palette.orange.100` | `palette.orange.100` | `palette.orange.100` |
| `color-extra-background-vinclub-duo-aura-warm-highlight` | `palette.orange.300` | `palette.orange.300` | `palette.orange.300` |
| `color-extra-background-vinclub-duo-bottom-glow` | `palette.orange.400` | `palette.orange.400` | `palette.orange.400` |
| `color-extra-background-vinclub-wallet-light-accent` | `palette.orange.800` | `palette.orange.800` | `palette.orange.800` |
| `color-extra-background-vinclub-wallet-and-metal` | `palette.orange.950` | `palette.orange.950` | `palette.orange.950` |
| `color-extra-background-xanh-sm-benefit-card` | `palette.teal.50` | `palette.teal.50` | `palette.teal.50` |
| `color-extra-background-driver-rank-glow` | `palette.teal.500` | `palette.teal.500` | `palette.teal.500` |
| `color-extra-background-vinclub-wallet-cool-accent` | `palette.teal.950` | `palette.teal.950` | `palette.teal.950` |
| `color-extra-background-driver-glass-badge-light` | `palette.cyan.100` | `palette.cyan.100` | `palette.cyan.100` |
| `color-extra-background-wallet-preview-page` | `palette.grey.50` | `palette.grey.50` | `palette.grey.50` |
| `color-extra-background-driver-hero-night-start` | `palette.wallet-vp-night-navy-1000` | `palette.wallet-vp-night-navy-1000` | `palette.wallet-vp-night-navy-1000` |
| `color-extra-background-driver-hero-night-center` | `palette.wallet-vp-night-navy-950` | `palette.wallet-vp-night-navy-950` | `palette.wallet-vp-night-navy-950` |
| `color-extra-background-driver-hero-night-end` | `palette.wallet-vp-night-navy-800` | `palette.wallet-vp-night-navy-800` | `palette.wallet-vp-night-navy-800` |
| `color-extra-background-festival-night-label-highlight` | `palette.ui-foundation-foreground` | `palette.ui-foundation-foreground` | `palette.ui-foundation-foreground` |
| `color-extra-background-gsm-rank-mint-start` | `palette.gsm-green.25` | `palette.gsm-green.25` | `palette.gsm-green.25` |
| `color-extra-background-gsm-rank-mint-end` | `palette.gsm-green.200` | `palette.gsm-green.200` | `palette.gsm-green.200` |
| `color-extra-background-gsm-rank-green-start` | `palette.gsm-green.50` | `palette.gsm-green.50` | `palette.gsm-green.50` |
| `color-extra-background-gsm-rank-green-end` | `palette.gsm-green.650` | `palette.gsm-green.650` | `palette.gsm-green.650` |
| `color-extra-background-gsm-rank-jade-start` | `palette.gsm-cyan.400` | `palette.gsm-cyan.400` | `palette.gsm-cyan.400` |
| `color-extra-background-gsm-rank-jade-end` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` |
| `color-extra-background-gsm-rank-diamond-end` | `palette.core-hero-base-stop-1` | `palette.core-hero-base-stop-1` | `palette.core-hero-base-stop-1` |
| `color-extra-background-gsm-button-inner-glow` | `palette.vinclub-v2-ob-card-2` | `palette.vinclub-v2-ob-card-2` | `palette.vinclub-v2-ob-card-2` |
| `color-extra-background-reserve-hero-gsm-start` | `palette.ui-foundation-reserve-hero-start` | `palette.ui-foundation-reserve-hero-start` | `palette.ui-foundation-reserve-hero-start` |
| `color-extra-background-reserve-hero-gsm-end` | `palette.ui-foundation-reserve-hero-end` | `palette.ui-foundation-reserve-hero-end` | `palette.ui-foundation-reserve-hero-end` |
| `color-extra-background-earn-hero-gsm-start` | `palette.ui-foundation-earn-hero-start` | `palette.ui-foundation-earn-hero-start` | `palette.ui-foundation-earn-hero-start` |
| `color-extra-background-earn-hero-gsm-middle` | `palette.ui-foundation-earn-hero-middle` | `palette.ui-foundation-earn-hero-middle` | `palette.ui-foundation-earn-hero-middle` |
| `color-extra-background-festival-night-secondary-surface` | `palette.ui-foundation-secondary` | `palette.ui-foundation-secondary` | `palette.ui-foundation-secondary` |
| `color-extra-background-festival-night-primary` | `palette.ui-foundation-brand` | `palette.ui-foundation-brand` | `palette.ui-foundation-brand` |
| `color-extra-background-festival-night-success-subtle` | `palette.ui-foundation-success-subtle` | `palette.ui-foundation-success-subtle` | `palette.ui-foundation-success-subtle` |
| `color-extra-background-festival-night-warning-subtle` | `palette.ui-foundation-warning-subtle` | `palette.ui-foundation-warning-subtle` | `palette.ui-foundation-warning-subtle` |
| `color-extra-background-festival-night-gate` | `palette.ui-foundation-nl-coral` | `palette.ui-foundation-nl-coral` | `palette.ui-foundation-nl-coral` |
| `color-extra-background-festival-night-gate-shadow` | `palette.ui-foundation-nl-coral-shade` | `palette.ui-foundation-nl-coral-shade` | `palette.ui-foundation-nl-coral-shade` |
| `color-extra-background-festival-night-gold-shadow` | `palette.ui-foundation-nl-gold-shade` | `palette.ui-foundation-nl-gold-shade` | `palette.ui-foundation-nl-gold-shade` |
| `color-extra-background-festival-night-jade-accent` | `palette.ui-foundation-nl-jade` | `palette.ui-foundation-nl-jade` | `palette.ui-foundation-nl-jade` |
| `color-extra-background-festival-night-board` | `palette.ui-foundation-nl-night` | `palette.ui-foundation-nl-night` | `palette.ui-foundation-nl-night` |
| `color-extra-background-festival-night-tile-a` | `palette.ui-foundation-nl-tile-a` | `palette.ui-foundation-nl-tile-a` | `palette.ui-foundation-nl-tile-a` |
| `color-extra-background-sidebar` | `palette.grey.50` | `palette.grey.900` | `palette.gsm-grey.25` |
| `color-extra-background-sidebar-primary` | `palette.grey.850` | `palette.grey.0` | `palette.gsm-cyan.500` |
| `color-extra-background-sidebar-accent` | `palette.grey.150` | `palette.grey.800` | `palette.gsm-grey.75` |
| `color-extra-background-driver-hero-dark-center` | `palette.grey.950` | `palette.grey.950` | `palette.grey.950` |
| `color-extra-background-driver-hero-dark-end` | `palette.grey.800` | `palette.grey.800` | `palette.grey.800` |
| `color-extra-background-vinclub-luxe-tab-and-inset-highlight` | `palette.overlay-vinclub-luxe-tab-and-inset-highlight` | `palette.overlay-vinclub-luxe-tab-and-inset-highlight` | `palette.overlay-vinclub-luxe-tab-and-inset-highlight` |
| `color-extra-background-vinclub-luxe-reminder-fill` | `palette.overlay-vinclub-luxe-reminder-fill` | `palette.overlay-vinclub-luxe-reminder-fill` | `palette.overlay-vinclub-luxe-reminder-fill` |
| `color-extra-background-vinclub-luxe-balance-gradient-center` | `palette.vinclub-wallet-skins.900` | `palette.vinclub-wallet-skins.900` | `palette.vinclub-wallet-skins.900` |
| `color-extra-background-vinclub-luxe-action-gradient-and-reminder-inset` | `palette.overlay-vinclub-luxe-action-gradient-and-reminder-inset` | `palette.overlay-vinclub-luxe-action-gradient-and-reminder-inset` | `palette.overlay-vinclub-luxe-action-gradient-and-reminder-inset` |
| `color-extra-background-vinclub-luxe-action-gradient-end` | `palette.overlay-vinclub-luxe-action-gradient-end` | `palette.overlay-vinclub-luxe-action-gradient-end` | `palette.overlay-vinclub-luxe-action-gradient-end` |
| `color-extra-background-vinclub-luxe-balance-action-fill` | `palette.overlay-vinclub-luxe-balance-action-fill` | `palette.overlay-vinclub-luxe-balance-action-fill` | `palette.overlay-vinclub-luxe-balance-action-fill` |
| `color-extra-background-vinclub-luxe-card-stack-layer` | `palette.overlay-vinclub-luxe-card-stack-layer` | `palette.overlay-vinclub-luxe-card-stack-layer` | `palette.overlay-vinclub-luxe-card-stack-layer` |
| `color-extra-background-vinclub-luxe-reminder-gradient-end` | `palette.vinclub-wallet-skins.850` | `palette.vinclub-wallet-skins.850` | `palette.vinclub-wallet-skins.850` |
| `color-extra-background-vinclub-luxe-reminder-icon` | `palette.vinclub-wallet-skins.800` | `palette.vinclub-wallet-skins.800` | `palette.vinclub-wallet-skins.800` |
| `color-extra-background-vinclub-gold-tier-card` | `palette.vinclub-wallet-skins.450` | `palette.vinclub-wallet-skins.450` | `palette.vinclub-wallet-skins.450` |
| `color-extra-background-vinclub-member-tier-card` | `palette.vinclub-wallet-skins.200` | `palette.vinclub-wallet-skins.200` | `palette.vinclub-wallet-skins.200` |
| `color-extra-background-vinclub-platinum-tier-card` | `palette.vinclub-wallet-skins.250` | `palette.vinclub-wallet-skins.250` | `palette.vinclub-wallet-skins.250` |
| `color-extra-background-vinclub-diamond-tier-card` | `palette.vinclub-wallet-skins.700` | `palette.vinclub-wallet-skins.700` | `palette.vinclub-wallet-skins.700` |
| `color-extra-background-vinclub-earn-card-gradient-start` | `palette.vinclub-wallet-skins.100` | `palette.vinclub-wallet-skins.100` | `palette.vinclub-wallet-skins.100` |
| `color-extra-background-vinclub-earn-card-gradient-upper` | `palette.vinclub-wallet-skins.25` | `palette.vinclub-wallet-skins.25` | `palette.vinclub-wallet-skins.25` |
| `color-extra-background-vinclub-earn-card-gradient-lower` | `palette.vinclub-wallet-skins.50` | `palette.vinclub-wallet-skins.50` | `palette.vinclub-wallet-skins.50` |
| `color-extra-background-vinclub-earn-card-gradient-end` | `palette.vinclub-wallet-skins.0` | `palette.vinclub-wallet-skins.0` | `palette.vinclub-wallet-skins.0` |
| `color-extra-background-vinclub-balance-card-gradient-start` | `palette.vinclub-wallet-skins.300` | `palette.vinclub-wallet-skins.300` | `palette.vinclub-wallet-skins.300` |
| `color-extra-background-vinclub-balance-card-gradient-upper` | `palette.vinclub-wallet-skins.350` | `palette.vinclub-wallet-skins.350` | `palette.vinclub-wallet-skins.350` |
| `color-extra-background-vinclub-balance-card-gradient-highlight` | `palette.vinclub-wallet-skins.500` | `palette.vinclub-wallet-skins.500` | `palette.vinclub-wallet-skins.500` |
| `color-extra-background-vinclub-balance-card-gradient-middle` | `palette.vinclub-wallet-skins.550` | `palette.vinclub-wallet-skins.550` | `palette.vinclub-wallet-skins.550` |
| `color-extra-background-duo-upstream-button-accent` | `palette.indigo.500` | `palette.indigo.500` | `palette.indigo.500` |
| `color-extra-background-revolut-theme-gradient-accent` | `palette.purple.500` | `palette.purple.500` | `palette.purple.500` |
| `color-extra-background-revolut-theme-dark-surface` | `palette.purple.950` | `palette.purple.950` | `palette.purple.950` |
| `color-extra-background-revolut-theme-metal-end` | `palette.purple.900` | `palette.purple.900` | `palette.purple.900` |
| `color-extra-background-revolut-theme-metal-deep` | `palette.purple.800` | `palette.purple.800` | `palette.purple.800` |
| `color-extra-background-driver-glass-badge-accent` | `palette.cyan.400` | `palette.cyan.400` | `palette.cyan.400` |
| `color-extra-background-search-idle-glow-light` | `palette.purple.200` | `palette.purple.200` | `palette.purple.200` |
| `color-extra-background-member-wallet-action-halo` | `palette.indigo.300` | `palette.indigo.300` | `palette.indigo.300` |
| `color-extra-background-vinclub-card-ice-metal` | `palette.blue.0` | `palette.blue.0` | `palette.blue.0` |
| `color-extra-background-vinclub-card-graphite-metal` | `palette.grey-vinclub.750` | `palette.grey-vinclub.750` | `palette.grey-vinclub.750` |
| `color-extra-background-vinclub-card-midnight-metal` | `palette.blue.650` | `palette.blue.650` | `palette.blue.650` |
| `color-extra-background-vinclub-card-emerald-metal` | `palette.green.850` | `palette.green.850` | `palette.green.850` |
| `color-extra-background-vinclub-card-metal-gradient-shade` | `palette.overlay-vinclub-card-metal-gradient-shade` | `palette.overlay-vinclub-card-metal-gradient-shade` | `palette.overlay-vinclub-card-metal-gradient-shade` |
| `color-extra-background-vinclub-card-matte-white-gradient-start` | `palette.yellow.25` | `palette.yellow.25` | `palette.yellow.25` |
| `color-extra-background-vinclub-card-matte-white-gradient-end` | `palette.yellow.150` | `palette.yellow.150` | `palette.yellow.150` |
| `color-extra-background-vinclub-card-matte-black-gradient-start` | `palette.grey-vinclub.850` | `palette.grey-vinclub.850` | `palette.grey-vinclub.850` |
| `color-extra-background-vinclub-card-matte-black-gradient-end` | `palette.grey-vinclub.900` | `palette.grey-vinclub.900` | `palette.grey-vinclub.900` |
| `color-extra-background-vinclub-card-pearl-gradient-start` | `palette.overlay-vinclub-card-pearl-gradient-start` | `palette.overlay-vinclub-card-pearl-gradient-start` | `palette.overlay-vinclub-card-pearl-gradient-start` |
| `color-extra-background-vinclub-card-pearl-gradient-middle` | `palette.overlay-vinclub-card-pearl-gradient-middle` | `palette.overlay-vinclub-card-pearl-gradient-middle` | `palette.overlay-vinclub-card-pearl-gradient-middle` |
| `color-extra-background-vinclub-card-pearl-gradient-end` | `palette.overlay-vinclub-card-pearl-gradient-end` | `palette.overlay-vinclub-card-pearl-gradient-end` | `palette.overlay-vinclub-card-pearl-gradient-end` |
| `color-extra-background-vinclub-card-balance-shadow` | `palette.overlay-vinclub-card-balance-shadow` | `palette.overlay-vinclub-card-balance-shadow` | `palette.overlay-vinclub-card-balance-shadow` |
| `color-extra-background-vinclub-card-dark-balance-inset-highlight` | `palette.overlay-vinclub-card-dark-balance-inset-highlight` | `palette.overlay-vinclub-card-dark-balance-inset-highlight` | `palette.overlay-vinclub-card-dark-balance-inset-highlight` |
| `color-extra-background-vinclub-card-skeleton-highlight` | `palette.overlay-vinclub-card-skeleton-highlight` | `palette.overlay-vinclub-card-skeleton-highlight` | `palette.overlay-vinclub-card-skeleton-highlight` |
| `color-extra-background-vinclub-card-metal-back` | `palette.grey-vinclub.350` | `palette.grey-vinclub.350` | `palette.grey-vinclub.350` |
| `color-extra-background-vinclub-card-skeleton-base` | `palette.overlay-vinclub-card-skeleton-base` | `palette.overlay-vinclub-card-skeleton-base` | `palette.overlay-vinclub-card-skeleton-base` |
| `color-extra-background-vinclub-card-skeleton-active` | `palette.overlay-vinclub-card-skeleton-active` | `palette.overlay-vinclub-card-skeleton-active` | `palette.overlay-vinclub-card-skeleton-active` |
| `color-extra-background-vinclub-card-overlay-base` | `palette.overlay-vinclub-card-overlay-base` | `palette.overlay-vinclub-card-overlay-base` | `palette.overlay-vinclub-card-overlay-base` |
| `color-extra-background-vinclub-card-satin-skin-wash` | `palette.yellow.550` | `palette.yellow.550` | `palette.yellow.550` |
| `color-extra-background-vinclub-card-liquid-skin-wash` | `palette.yellow.650` | `palette.yellow.650` | `palette.yellow.650` |
| `color-extra-background-vinclub-card-amber-skin-wash` | `palette.yellow.750` | `palette.yellow.750` | `palette.yellow.750` |
| `color-extra-background-vinclub-card-neutral-skin-wash` | `palette.grey-vinclub.100` | `palette.grey-vinclub.100` | `palette.grey-vinclub.100` |
| `color-extra-background-vinclub-header-gold-base` | `palette.yellow.500` | `palette.yellow.500` | `palette.yellow.500` |
| `color-extra-background-vinclub-goldleaf-gradient-start` | `palette.yellow.100` | `palette.yellow.100` | `palette.yellow.100` |
| `color-extra-background-vinclub-goldleaf-gradient-end` | `palette.yellow.600` | `palette.yellow.600` | `palette.yellow.600` |
| `color-extra-background-vinclub-gold-palette-sheet` | `palette.orange.925` | `palette.orange.925` | `palette.orange.925` |
| `color-extra-background-vinclub-gold-palette-inset-highlight` | `palette.overlay-vinclub-gold-palette-inset-highlight` | `palette.overlay-vinclub-gold-palette-inset-highlight` | `palette.overlay-vinclub-gold-palette-inset-highlight` |
| `color-extra-background-vinclub-gold-palette-reminder` | `palette.overlay-vinclub-gold-palette-reminder` | `palette.overlay-vinclub-gold-palette-reminder` | `palette.overlay-vinclub-gold-palette-reminder` |
| `color-extra-background-tet-alipay-panel` | `palette.ui-foundation-panel` | `palette.ui-foundation-panel` | `palette.ui-foundation-panel` |
| `color-extra-background-tet-alipay-panel-soft` | `palette.ui-foundation-panel-soft` | `palette.ui-foundation-panel-soft` | `palette.ui-foundation-panel-soft` |
| `color-extra-background-tet-alipay-ty-panel` | `palette.ui-foundation-ty-panel` | `palette.ui-foundation-ty-panel` | `palette.ui-foundation-ty-panel` |
| `color-extra-background-tet-alipay-muted` | `palette.ui-foundation-background-muted-3` | `palette.ui-foundation-background-muted-3` | `palette.ui-foundation-background-muted-3` |
| `color-extra-background-festival-night` | `palette.ui-foundation-background` | `palette.ui-foundation-background` | `palette.ui-foundation-background` |
| `color-extra-background-festival-night-muted` | `palette.ui-foundation-background-muted` | `palette.ui-foundation-background-muted` | `palette.ui-foundation-background-muted` |
| `color-extra-background-festival-night-secondary-button` | `palette.ui-foundation-secondary` | `palette.ui-foundation-secondary` | `palette.ui-foundation-secondary` |
| `color-extra-background-festival-night-disabled` | `palette.ui-foundation-disabled-bg` | `palette.ui-foundation-disabled-bg` | `palette.ui-foundation-disabled-bg` |
| `color-extra-background-card-accent` | `palette.rose.50` | `palette.ui-foundation-card-accent` | `palette.gsm-cyan.25` |
| `color-extra-background-reserve-disabled` | `palette.gsm-grey.0` | `palette.gsm-grey.0` | `palette.gsm-grey.0` |
| `color-extra-background-earn-chart` | `palette.ui-foundation-earn-chart-bg` | `palette.ui-foundation-earn-chart-bg` | `palette.ui-foundation-earn-chart-bg` |
| `color-extra-background-festival-friendly-muted` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-background-tet-visual-surface` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-background-tet-reference` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-background-tet-courtyard` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-background-festival-friendly` | `palette.wallet-receipt-paper` | `palette.wallet-receipt-paper` | `palette.wallet-receipt-paper` |
| `color-extra-background-festival-friendly-secondary-button` | `palette.ui-foundation-secondary-2` | `palette.ui-foundation-secondary-2` | `palette.ui-foundation-secondary-2` |
| `color-extra-background-festival-friendly-disabled` | `palette.ui-foundation-disabled-bg-2` | `palette.ui-foundation-disabled-bg-2` | `palette.ui-foundation-disabled-bg-2` |
| `color-extra-background-festival-kakao` | `palette.ui-foundation-background-2` | `palette.ui-foundation-background-2` | `palette.ui-foundation-background-2` |
| `color-extra-background-festival-path` | `palette.ui-foundation-background-3` | `palette.ui-foundation-background-3` | `palette.ui-foundation-background-3` |
| `color-extra-background-festival-island` | `palette.ui-foundation-background-4` | `palette.ui-foundation-background-4` | `palette.ui-foundation-background-4` |
| `color-extra-background-festival-island-muted` | `palette.ui-foundation-background-muted-2` | `palette.ui-foundation-background-muted-2` | `palette.ui-foundation-background-muted-2` |
| `color-extra-background-tet-kakao-panel` | `palette.grey.50` | `palette.grey.50` | `palette.grey.50` |
| `color-extra-background-tet-courtyard-secondary-button` | `palette.ui-foundation-secondary-5` | `palette.ui-foundation-secondary-5` | `palette.ui-foundation-secondary-5` |
| `color-extra-background-tet-courtyard-overlay` | `palette.ui-foundation-overlay-2` | `palette.ui-foundation-overlay-2` | `palette.ui-foundation-overlay-2` |
| `color-extra-background-tet-courtyard-disabled` | `palette.ui-foundation-disabled-bg-3` | `palette.ui-foundation-disabled-bg-3` | `palette.ui-foundation-disabled-bg-3` |
| `color-extra-background-tet-alipay` | `palette.ui-foundation-background-5` | `palette.ui-foundation-background-5` | `palette.ui-foundation-background-5` |
| `color-extra-background-secondary-button` | `palette.ui-foundation-btn-secondary-bg` | `palette.ui-foundation-btn-secondary-bg-2` | `palette.ui-foundation-btn-secondary-bg` |
| `color-extra-background-button-overlay` | `palette.ui-foundation-btn-secondary-bg` | `palette.ui-foundation-btn-secondary-bg-2` | `palette.ui-foundation-btn-secondary-bg` |
| `color-extra-background-overlay` | `palette.overlay-grey-60` | `palette.ui-foundation-overlay` | `palette.overlay-grey-60` |
| `color-extra-background-overlay-evaluated` | `palette.ui-foundation-overlay-evaluated` | `palette.ui-foundation-overlay-evaluated-2` | `palette.ui-foundation-overlay-evaluated` |
| `color-extra-background-overlay-strong` | `palette.ui-foundation-overlay-strong` | `palette.ui-foundation-overlay-strong-2` | `palette.ui-foundation-overlay-strong` |
| `color-extra-background-pin-empty` | `palette.earn-dashboard-btn-bg` | `palette.earn-dashboard-btn-bg` | `palette.earn-dashboard-btn-bg` |
| `color-extra-background-masker-bottom` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-background-dls-sub-primary` | `palette.grey.50` | `palette.grey.50` | `palette.grey.50` |
| `color-extra-background-dls-secondary` | `palette.grey.150` | `palette.grey.150` | `palette.grey.150` |
| `color-extra-background-dls-default` | `palette.grey.0` | `palette.grey.0` | `palette.grey.0` |
| `color-extra-background-dls-secondary-button` | `palette.overlay-button-light` | `palette.overlay-button-light` | `palette.overlay-button-light` |
| `color-extra-background-decor-subtle-alt` | `palette.cyan.50` | `palette.cyan.50` | `palette.cyan.50` |
| `color-extra-background-masker-top` | `palette.white-transparent` | `palette.white-transparent` | `palette.white-transparent` |
| `color-extra-background-wallet-pocket-material-depth` | `palette.wallet-wallet-material.975` | `palette.wallet-wallet-material.975` | `palette.wallet-wallet-material.975` |
| `color-extra-background-platinum-balance-gradient-start` | `palette.wallet-platinum-material.200` | `palette.wallet-platinum-material.200` | `palette.wallet-platinum-material.200` |
| `color-extra-background-platinum-balance-gradient-upper` | `palette.wallet-platinum-material.100` | `palette.wallet-platinum-material.100` | `palette.wallet-platinum-material.100` |
| `color-extra-background-platinum-balance-gradient-highlight` | `palette.wallet-platinum-material.25` | `palette.wallet-platinum-material.25` | `palette.wallet-platinum-material.25` |
| `color-extra-background-platinum-balance-gradient-lower` | `palette.wallet-platinum-material.150` | `palette.wallet-platinum-material.150` | `palette.wallet-platinum-material.150` |
| `color-extra-background-platinum-balance-gradient-end` | `palette.wallet-platinum-material.250` | `palette.wallet-platinum-material.250` | `palette.wallet-platinum-material.250` |
| `color-extra-background-pearl-balance-radial-highlight` | `palette.wallet-pearl-balance-radial-highlight` | `palette.wallet-pearl-balance-radial-highlight` | `palette.wallet-pearl-balance-radial-highlight` |
| `color-extra-background-pearl-balance-gradient-start` | `palette.wallet-pearl-material.75` | `palette.wallet-pearl-material.75` | `palette.wallet-pearl-material.75` |
| `color-extra-background-pearl-balance-gradient-highlight` | `palette.wallet-pearl-material.50` | `palette.wallet-pearl-material.50` | `palette.wallet-pearl-material.50` |
| `color-extra-background-pearl-balance-gradient-lower` | `palette.wallet-pearl-material.100` | `palette.wallet-pearl-material.100` | `palette.wallet-pearl-material.100` |
| `color-extra-background-pearl-balance-gradient-end` | `palette.wallet-pearl-material.25` | `palette.wallet-pearl-material.25` | `palette.wallet-pearl-material.25` |
| `color-extra-background-graphite-balance-gradient-start` | `palette.wallet-graphite-material.850` | `palette.wallet-graphite-material.850` | `palette.wallet-graphite-material.850` |
| `color-extra-background-graphite-balance-gradient-upper` | `palette.wallet-graphite-material.750` | `palette.wallet-graphite-material.750` | `palette.wallet-graphite-material.750` |
| `color-extra-background-graphite-balance-gradient-highlight` | `palette.wallet-graphite-material.650` | `palette.wallet-graphite-material.650` | `palette.wallet-graphite-material.650` |
| `color-extra-background-graphite-balance-gradient-lower` | `palette.wallet-graphite-material.800` | `palette.wallet-graphite-material.800` | `palette.wallet-graphite-material.800` |
| `color-extra-background-graphite-balance-gradient-end` | `palette.wallet-graphite-material.900` | `palette.wallet-graphite-material.900` | `palette.wallet-graphite-material.900` |
| `color-extra-background-light-metal-earn-gradient-start` | `palette.wallet-light-material.300` | `palette.wallet-light-material.300` | `palette.wallet-light-material.300` |
| `color-extra-background-light-metal-earn-gradient-highlight` | `palette.wallet-light-material.200` | `palette.wallet-light-material.200` | `palette.wallet-light-material.200` |
| `color-extra-background-light-metal-earn-gradient-end` | `palette.wallet-light-material.250` | `palette.wallet-light-material.250` | `palette.wallet-light-material.250` |
| `color-extra-background-driver-guide-glass-pearl` | `palette.purple.75` | `palette.purple.75` | `palette.purple.75` |
| `color-extra-background-glass-study-wordmark-gold` | `palette.ui-foundation-splash-brand-gold` | `palette.ui-foundation-splash-brand-gold` | `palette.ui-foundation-splash-brand-gold` |
| `color-extra-background-glass-study-gold-smoke` | `palette.yellow.150` | `palette.yellow.150` | `palette.yellow.150` |
| `color-extra-background-glass-study-gold-light` | `palette.yellow.25` | `palette.yellow.25` | `palette.yellow.25` |
| `color-extra-background-glass-study-gold-deep` | `palette.orange.650` | `palette.orange.650` | `palette.orange.650` |
| `color-extra-background-glass-study-backdrop` | `palette.blue.650` | `palette.blue.650` | `palette.blue.650` |
| `color-extra-background-glass-study-ink` | `palette.blue.550` | `palette.blue.550` | `palette.blue.550` |
| `color-extra-background-glass-study-night` | `palette.blue.0` | `palette.blue.0` | `palette.blue.0` |
| `color-extra-background-glass-study-paper` | `palette.neutral-glass.50` | `palette.neutral-glass.50` | `palette.neutral-glass.50` |
| `color-extra-background-glass-study-ice` | `palette.neutral-glass.25` | `palette.neutral-glass.25` | `palette.neutral-glass.25` |
| `color-extra-background-glass-study-cyan` | `palette.cyan.350` | `palette.cyan.350` | `palette.cyan.350` |
| `color-extra-background-glass-study-violet-light` | `palette.purple.250` | `palette.purple.250` | `palette.purple.250` |
| `color-extra-background-glass-study-coral` | `palette.red.350` | `palette.red.350` | `palette.red.350` |
| `color-extra-background-glass-study-smoke` | `palette.neutral-glass.400` | `palette.neutral-glass.400` | `palette.neutral-glass.400` |
| `color-extra-background-glass-study-silver` | `palette.neutral-glass.100` | `palette.neutral-glass.100` | `palette.neutral-glass.100` |
| `color-extra-background-glass-soft-shadow` | `palette.glass-soft-shadow` | `palette.glass-soft-shadow` | `palette.glass-soft-shadow` |
| `color-extra-background-global-glass-tint` | `palette.ui-foundation-glass` | `palette.ui-foundation-glass` | `palette.ui-foundation-glass` |
| `color-extra-background-wallet-earn-header` | `palette.green.900` | `palette.green.900` | `palette.green.900` |
| `color-extra-background-wallet-earn-shader-a` | `palette.green.950` | `palette.green.950` | `palette.green.950` |
| `color-extra-background-wallet-earn-shader-b` | `palette.green.900` | `palette.green.900` | `palette.green.900` |
| `color-extra-background-wallet-earn-shader-c` | `palette.green.950` | `palette.green.950` | `palette.green.950` |
| `color-extra-background-wallet-earn-shader-d` | `palette.green.800` | `palette.green.800` | `palette.green.800` |
| `color-extra-background-driver-hero-light-start` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-extra-background-driver-hero-light-upper` | `palette.grey.850` | `palette.grey.850` | `palette.grey.850` |
| `color-extra-background-driver-hero-light-middle` | `palette.grey.700` | `palette.grey.700` | `palette.grey.700` |
| `color-extra-background-driver-hero-light-end` | `palette.grey.400` | `palette.grey.400` | `palette.grey.400` |
| `color-extra-background-driver-tier-1-background-start` | `palette.grey.50` | `palette.grey.50` | `palette.grey.50` |
| `color-extra-background-driver-tier-1-background-end` | `palette.grey.200` | `palette.grey.200` | `palette.grey.200` |
| `color-extra-background-driver-tier-2-background-start` | `palette.grey.200` | `palette.grey.200` | `palette.grey.200` |
| `color-extra-background-driver-tier-2-background-end` | `palette.grey.400` | `palette.grey.400` | `palette.grey.400` |
| `color-extra-background-driver-tier-3-background-start` | `palette.grey.600` | `palette.grey.600` | `palette.grey.600` |
| `color-extra-background-driver-tier-3-background-end` | `palette.grey.800` | `palette.grey.800` | `palette.grey.800` |
| `color-extra-background-driver-tier-4-background-start` | `palette.grey.800` | `palette.grey.800` | `palette.grey.800` |
| `color-extra-background-driver-tier-4-background-end` | `palette.grey.1000` | `palette.grey.1000` | `palette.grey.1000` |
| `color-extra-background-driver-hero-gsm-start` | `palette.core-hero-base-stop-1` | `palette.core-hero-base-stop-1` | `palette.core-hero-base-stop-1` |
| `color-extra-background-driver-hero-gsm-upper` | `palette.gsm-cyan.850` | `palette.gsm-cyan.850` | `palette.gsm-cyan.850` |
| `color-extra-background-driver-hero-gsm-middle` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` |
| `color-extra-background-driver-hero-gsm-end` | `palette.gsm-cyan.50` | `palette.gsm-cyan.50` | `palette.gsm-cyan.50` |
| `color-extra-background-wallet-reminder-badge-glass` | `palette.overlay-vinclub-reminder-badge-glass` | `palette.overlay-vinclub-reminder-badge-glass` | `palette.overlay-vinclub-reminder-badge-glass` |
| `color-extra-background-wallet-reminder-badge` | `palette.overlay-vinclub-reminder-badge` | `palette.overlay-vinclub-reminder-badge` | `palette.overlay-vinclub-reminder-badge` |
| `color-extra-background-wallet-tab-selected` | `palette.overlay-vinclub-tab-selected` | `palette.overlay-vinclub-tab-selected` | `palette.overlay-vinclub-tab-selected` |
| `color-extra-background-wallet-pocket-shade` | `palette.overlay-vinclub-pocket-shade` | `palette.overlay-vinclub-pocket-shade` | `palette.overlay-vinclub-pocket-shade` |
| `color-extra-background-gold-qr-beam` | `palette.vinclub-gold-qr-beam` | `palette.vinclub-gold-qr-beam` | `palette.vinclub-gold-qr-beam` |
| `color-extra-background-wallet-earn-logo-foil` | `palette.vinclub-earn-logo-foil` | `palette.vinclub-earn-logo-foil` | `palette.vinclub-earn-logo-foil` |
| `color-extra-background-wallet-earn-logo-foil-soft` | `palette.vinclub-earn-logo-foil-soft` | `palette.vinclub-earn-logo-foil-soft` | `palette.vinclub-earn-logo-foil-soft` |
| `color-extra-background-tet-alipay-world-ground` | `palette.ui-foundation-ground` | `palette.ui-foundation-ground` | `palette.ui-foundation-ground` |
| `color-extra-background-tet-alipay-world-blue` | `palette.ui-foundation-blue` | `palette.ui-foundation-blue` | `palette.ui-foundation-blue` |
| `color-extra-background-tet-alipay-world-roof` | `palette.ui-foundation-roof` | `palette.ui-foundation-roof` | `palette.ui-foundation-roof` |
| `color-extra-background-tet-alipay-world-stone` | `palette.ui-foundation-stone` | `palette.ui-foundation-stone` | `palette.ui-foundation-stone` |
| `color-extra-background-tet-alipay-world-lilac` | `palette.ui-foundation-lilac` | `palette.ui-foundation-lilac` | `palette.ui-foundation-lilac` |
| `color-extra-background-tet-alipay-world-shadow` | `palette.ui-foundation-shadow-2` | `palette.ui-foundation-shadow-2` | `palette.ui-foundation-shadow-2` |
| `color-extra-background-tet-alipay-courtyard-grass` | `palette.ui-foundation-grass-2` | `palette.ui-foundation-grass-2` | `palette.ui-foundation-grass-2` |
| `color-extra-background-tet-alipay-courtyard-ground` | `palette.ui-foundation-ground-2` | `palette.ui-foundation-ground-2` | `palette.ui-foundation-ground-2` |
| `color-extra-background-tet-alipay-courtyard-sky` | `palette.ui-foundation-sky` | `palette.ui-foundation-sky` | `palette.ui-foundation-sky` |
| `color-extra-background-tet-alipay-courtyard-leaf` | `palette.ui-foundation-leaf-2` | `palette.ui-foundation-leaf-2` | `palette.ui-foundation-leaf-2` |
| `color-extra-background-tet-alipay-courtyard-roof` | `palette.ui-foundation-roof-2` | `palette.ui-foundation-roof-2` | `palette.ui-foundation-roof-2` |
| `color-extra-background-tet-alipay-piggy-sky` | `palette.ui-foundation-ty-sky` | `palette.ui-foundation-ty-sky` | `palette.ui-foundation-ty-sky` |
| `color-extra-background-tet-alipay-piggy-air` | `palette.ui-foundation-ty-air` | `palette.ui-foundation-ty-air` | `palette.ui-foundation-ty-air` |
| `color-extra-background-tet-alipay-guided-tile-dim` | `palette.ui-foundation-ty-dim` | `palette.ui-foundation-ty-dim` | `palette.ui-foundation-ty-dim` |
| `color-extra-background-vinclub-wallet-ocean-accent` | `palette.wallet-sapphire-backdrop-highlight` | `palette.wallet-sapphire-backdrop-highlight` | `palette.wallet-sapphire-backdrop-highlight` |
| `color-extra-background-vinclub-charcoal-surface` | `palette.vinclub-art-direction-charcoal-surface` | `palette.vinclub-art-direction-charcoal-surface` | `palette.vinclub-art-direction-charcoal-surface` |
| `color-extra-background-tet-courtyard-chapter-card` | `palette.ui-foundation-home-hero` | `palette.ui-foundation-home-hero` | `palette.ui-foundation-home-hero` |
| `color-extra-background-tet-courtyard-chapter-card-depth` | `palette.ui-foundation-home-hero-side` | `palette.ui-foundation-home-hero-side` | `palette.ui-foundation-home-hero-side` |
| `color-extra-background-tet-courtyard-chapter-card-detail` | `palette.ui-foundation-home-hero-soft` | `palette.ui-foundation-home-hero-soft` | `palette.ui-foundation-home-hero-soft` |
| `color-extra-background-tet-courtyard-chapter-second` | `palette.ui-foundation-home-lilac` | `palette.ui-foundation-home-lilac` | `palette.ui-foundation-home-lilac` |
| `color-extra-background-tet-courtyard-chapter-third` | `palette.ui-foundation-home-mint` | `palette.ui-foundation-home-mint` | `palette.ui-foundation-home-mint` |
| `color-extra-background-tet-courtyard-chapter-fourth` | `palette.ui-foundation-home-peach` | `palette.ui-foundation-home-peach` | `palette.ui-foundation-home-peach` |
| `color-extra-background-tet-courtyard-chapter-fifth` | `palette.ui-foundation-home-blue` | `palette.ui-foundation-home-blue` | `palette.ui-foundation-home-blue` |
| `color-extra-background-tet-alipay-secondary` | `palette.ui-foundation-secondary-6` | `palette.ui-foundation-secondary-6` | `palette.ui-foundation-secondary-6` |
| `color-extra-background-tet-alipay-tertiary` | `palette.ui-foundation-tertiary-2` | `palette.ui-foundation-tertiary-2` | `palette.ui-foundation-tertiary-2` |
| `color-extra-background-tet-alipay-brand` | `palette.ui-foundation-brand-9` | `palette.ui-foundation-brand-9` | `palette.ui-foundation-brand-9` |
| `color-extra-background-tet-alipay-game-board` | `palette.ui-foundation-board` | `palette.ui-foundation-board` | `palette.ui-foundation-board` |
| `color-extra-background-tet-alipay-game-board-depth` | `palette.ui-foundation-board-side-2` | `palette.ui-foundation-board-side-2` | `palette.ui-foundation-board-side-2` |
| `color-extra-background-tet-alipay-game-tile-depth` | `palette.ui-foundation-tile-shadow-2` | `palette.ui-foundation-tile-shadow-2` | `palette.ui-foundation-tile-shadow-2` |
| `color-extra-background-tet-alipay-action-depth` | `palette.ui-foundation-depth-2` | `palette.ui-foundation-depth-2` | `palette.ui-foundation-depth-2` |
| `color-extra-background-tet-alipay-success-subtle` | `palette.ui-foundation-green-soft-2` | `palette.ui-foundation-green-soft-2` | `palette.ui-foundation-green-soft-2` |
| `color-extra-background-tet-alipay-reward` | `palette.ui-foundation-yellow` | `palette.ui-foundation-yellow` | `palette.ui-foundation-yellow` |
| `color-extra-background-tet-alipay-game-tile-first` | `palette.ui-foundation-tile-a-2` | `palette.ui-foundation-tile-a-2` | `palette.ui-foundation-tile-a-2` |
| `color-extra-background-tet-alipay-game-tile-second` | `palette.ui-foundation-tile-b-2` | `palette.ui-foundation-tile-b-2` | `palette.ui-foundation-tile-b-2` |
| `color-extra-background-tet-alipay-game-tile-third` | `palette.ui-foundation-tile-c-2` | `palette.ui-foundation-tile-c-2` | `palette.ui-foundation-tile-c-2` |
| `color-extra-background-tet-alipay-game-tile-fourth` | `palette.ui-foundation-tile-d-2` | `palette.ui-foundation-tile-d-2` | `palette.ui-foundation-tile-d-2` |
| `color-extra-background-tet-alipay-game-tile-fifth` | `palette.ui-foundation-tile-e-2` | `palette.ui-foundation-tile-e-2` | `palette.ui-foundation-tile-e-2` |
| `color-extra-background-tet-alipay-game-panel` | `palette.ui-foundation-cream` | `palette.ui-foundation-cream` | `palette.ui-foundation-cream` |
| `color-extra-background-tet-alipay-world-notification` | `palette.ui-foundation-red` | `palette.ui-foundation-red` | `palette.ui-foundation-red` |
| `color-extra-background-tet-alipay-world-selected` | `palette.ui-foundation-gold` | `palette.ui-foundation-gold` | `palette.ui-foundation-gold` |
| `color-extra-background-tet-alipay-world-action-gradient-end` | `palette.ui-foundation-gold-deep` | `palette.ui-foundation-gold-deep` | `palette.ui-foundation-gold-deep` |
| `color-extra-background-tet-alipay-world-completed` | `palette.ui-foundation-leaf` | `palette.ui-foundation-leaf` | `palette.ui-foundation-leaf` |
| `color-extra-background-vinclub-wallet-card-soft-shadow` | `palette.vinclub-ink · 2%` | `palette.vinclub-ink · 2%` | `palette.vinclub-ink · 2%` |
| `color-extra-background-vinclub-wallet-card-champagne-base` | `palette.vinclub-home-material-light.250` | `palette.vinclub-home-material-light.250` | `palette.vinclub-home-material-light.250` |
| `color-extra-background-vinclub-wallet-card-rose-base` | `palette.vinclub-home-material-light.400` | `palette.vinclub-home-material-light.400` | `palette.vinclub-home-material-light.400` |
| `color-extra-background-vinclub-wallet-card-ice-base` | `palette.vinclub-home-material-light.150` | `palette.vinclub-home-material-light.150` | `palette.vinclub-home-material-light.150` |
| `color-extra-background-vinclub-wallet-card-midnight-base` | `palette.vinclub-home-material-dark.800` | `palette.vinclub-home-material-dark.800` | `palette.vinclub-home-material-dark.800` |
| `color-extra-background-vinclub-wallet-card-emerald-base` | `palette.vinclub-home-material-dark.850` | `palette.vinclub-home-material-dark.850` | `palette.vinclub-home-material-dark.850` |
| `color-extra-background-vinclub-wallet-card-light-gradient-end` | `palette.vinclub-home-material-light.50` | `palette.vinclub-home-material-light.50` | `palette.vinclub-home-material-light.50` |
| `color-extra-background-vinclub-wallet-card-dark-gradient-start` | `palette.vinclub-home-material-dark.900` | `palette.vinclub-home-material-dark.900` | `palette.vinclub-home-material-dark.900` |
| `color-extra-background-vinclub-wallet-card-dark-gradient-end` | `palette.vinclub-home-material-dark.1000` | `palette.vinclub-home-material-dark.1000` | `palette.vinclub-home-material-dark.1000` |
| `color-extra-background-wallet-layout-dark-surface` | `palette.vinclub-home-material-dark.950` | `palette.vinclub-home-material-dark.950` | `palette.vinclub-home-material-dark.950` |
| `color-extra-background-wallet-layout-deep-surface` | `palette.vinclub-v2-surface` | `palette.vinclub-v2-surface` | `palette.vinclub-v2-surface` |
| `color-extra-background-siri-search-overlay` | `palette.vinclub-home-material-light.200 · 92%` | `palette.vinclub-home-material-light.200 · 92%` | `palette.vinclub-home-material-light.200 · 92%` |
| `color-extra-background-glass-radiance-gold-stop` | `palette.vinclub-home-material-light.850` | `palette.vinclub-home-material-light.850` | `palette.vinclub-home-material-light.850` |
| `color-extra-background-glass-radiance-core-stop` | `palette.vinclub-home-material-light.100` | `palette.vinclub-home-material-light.100` | `palette.vinclub-home-material-light.100` |
| `color-extra-background-glass-pearl-pink-stop` | `palette.vinclub-home-material-light.0` | `palette.vinclub-home-material-light.0` | `palette.vinclub-home-material-light.0` |
| `color-extra-background-glass-pearl-violet-stop` | `palette.vinclub-home-material-light.450` | `palette.vinclub-home-material-light.450` | `palette.vinclub-home-material-light.450` |
| `color-extra-background-glass-pearl-mint-stop` | `palette.vinclub-home-material-light.800` | `palette.vinclub-home-material-light.800` | `palette.vinclub-home-material-light.800` |
| `color-extra-background-glass-pearl-amber-stop` | `palette.vinclub-home-material-light.350` | `palette.vinclub-home-material-light.350` | `palette.vinclub-home-material-light.350` |
| `color-extra-background-glass-spectrum-red-stop` | `palette.vinclub-home-material-light.600` | `palette.vinclub-home-material-light.600` | `palette.vinclub-home-material-light.600` |
| `color-extra-background-glass-spectrum-orange-stop` | `palette.vinclub-home-material-light.650` | `palette.vinclub-home-material-light.650` | `palette.vinclub-home-material-light.650` |
| `color-extra-background-glass-spectrum-yellow-stop` | `palette.vinclub-home-material-light.500` | `palette.vinclub-home-material-light.500` | `palette.vinclub-home-material-light.500` |
| `color-extra-background-glass-spectrum-green-stop` | `palette.vinclub-home-material-light.750` | `palette.vinclub-home-material-light.750` | `palette.vinclub-home-material-light.750` |
| `color-extra-background-glass-spectrum-blue-stop` | `palette.vinclub-home-material-light.700` | `palette.vinclub-home-material-light.700` | `palette.vinclub-home-material-light.700` |
| `color-extra-background-glass-spectrum-indigo-stop` | `palette.vinclub-home-material-light.25` | `palette.vinclub-home-material-light.25` | `palette.vinclub-home-material-light.25` |
| `color-extra-background-glass-spectrum-violet-stop` | `palette.vinclub-home-material-light.550` | `palette.vinclub-home-material-light.550` | `palette.vinclub-home-material-light.550` |
| `color-extra-background-wallet-logo-foil-shadow-stop` | `palette.vinclub-home-material-dark.975` | `palette.vinclub-home-material-dark.975` | `palette.vinclub-home-material-dark.975` |
| `color-extra-background-wallet-logo-foil-mid-shadow-stop` | `palette.vinclub-home-material-dark.750` | `palette.vinclub-home-material-dark.750` | `palette.vinclub-home-material-dark.750` |
| `color-extra-background-wallet-logo-foil-highlight-stop` | `palette.vinclub-home-material-light.300` | `palette.vinclub-home-material-light.300` | `palette.vinclub-home-material-light.300` |
| `color-extra-background-wallet-logo-foil-mid-tone-stop` | `palette.vinclub-home-material-dark.700` | `palette.vinclub-home-material-dark.700` | `palette.vinclub-home-material-dark.700` |
| `color-extra-background-insurance-banner` | `palette.vinclub-wine` | `palette.vinclub-wine` | `palette.gsm-cyan.850` |
| `color-extra-background-wallet-earn-streak-gradient-mid` | `palette.green.25` | `palette.green.25` | `palette.green.25` |
| `color-extra-background-wallet-earn-streak-gradient-end` | `palette.green.100` | `palette.green.100` | `palette.green.100` |
| `color-extra-background-wallet-earn-tier-gradient-mid` | `palette.blue.25` | `palette.blue.25` | `palette.blue.25` |
| `color-extra-background-wallet-earn-tier-gradient-end` | `palette.blue.100` | `palette.blue.100` | `palette.blue.100` |
| `color-extra-background-gsm-aurora-cyan` | `palette.gsm-cyan.500` | `palette.gsm-cyan.500` | `palette.gsm-cyan.500` |
| `color-extra-background-gsm-aurora-green` | `palette.gsm-green.400` | `palette.gsm-green.400` | `palette.gsm-green.400` |
| `color-extra-background-gsm-aurora-glow` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` |
| `color-extra-background-gsm-aurora-top` | `palette.gsm-cyan.850` | `palette.gsm-cyan.850` | `palette.gsm-cyan.850` |
| `color-extra-background-gsm-aurora-bottom` | `palette.gsm-grey.100` | `palette.gsm-grey.100` | `palette.gsm-grey.100` |
| `color-extra-background-gsm-aurora-streak` | `palette.gsm-cyan.400` | `palette.gsm-cyan.400` | `palette.gsm-cyan.400` |
| `color-extra-background-gsm-orb-light` | `palette.gsm-cyan.100` | `palette.gsm-cyan.100` | `palette.gsm-cyan.100` |
| `color-extra-background-gsm-orb-mid` | `palette.gsm-cyan.250` | `palette.gsm-cyan.250` | `palette.gsm-cyan.250` |
| `color-extra-background-wallet-gsm-gold-rim` | `palette.gold.300` | `palette.gold.300` | `palette.gold.300` |
| `color-extra-background-wallet-gsm-gold-glow` | `palette.gold.400` | `palette.gold.400` | `palette.gold.400` |
| `color-extra-background-wallet-earn-invite-shimmer` | `palette.green.200` | `palette.green.200` | `palette.green.200` |
| `color-extra-background-wallet-earn-invite-chart` | `palette.green.300` | `palette.green.300` | `palette.green.300` |
| `color-extra-background-wallet-earn-invite-spark-glow` | `palette.green.500` | `palette.green.500` | `palette.green.500` |
| `color-extra-background-wallet-cta-glow-gold-light` | `palette.gold.100` | `palette.gold.100` | `palette.gold.100` |
| `color-extra-background-wallet-cta-secondary-graphite` | `palette.grey.800` | `palette.grey.800` | `palette.grey.800` |
| `color-extra-background-wallet-home-card-shadow` | `palette.shadow-card` | `palette.shadow-card` | `palette.shadow-card` |
| `color-extra-background-gsm-earn-deep-ocean` | `palette.wallet-sapphire-backdrop-highlight` | `palette.wallet-sapphire-backdrop-highlight` | `palette.wallet-sapphire-backdrop-highlight` |
| `color-extra-background-gsm-earn-rate-light` | `palette.blue.200` | `palette.blue.200` | `palette.blue.200` |

**Extra / Border**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `color-extra-border-wallet-earn-tier-selected` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` | `palette.gsm-cyan.650` |
| `color-extra-border-pin-focus-shadow` | `palette.core-field-focus-shadow-layer-1` | `palette.core-field-focus-shadow-layer-1` | `palette.core-field-focus-shadow-layer-1` |
| `color-extra-border-pin-error-shadow` | `palette.red.500` | `palette.red.500` | `palette.red.500` |
| `color-extra-border-earn-benefits-outline` | `palette.grey.1000 · 15%` | `palette.grey.250 · 15%` | `palette.grey.1000 · 15%` |
| `color-extra-border-driver-rank-tier-four-accent` | `palette.teal.300` | `palette.teal.300` | `palette.teal.300` |
| `color-extra-border-tet-alipay-piggy-panel-edge` | `palette.ui-foundation-ty-edge` | `palette.ui-foundation-ty-edge` | `palette.ui-foundation-ty-edge` |
| `color-extra-border-tet-alipay-piggy-button-edge` | `palette.ui-foundation-ty-button-edge` | `palette.ui-foundation-ty-button-edge` | `palette.ui-foundation-ty-button-edge` |
| `color-extra-border-driver-rank-accent-soft` | `palette.ui-foundation-pin-border` | `palette.ui-foundation-pin-border` | `palette.ui-foundation-pin-border` |
| `color-extra-border-tet-duo-button-border` | `palette.rose.600` | `palette.rose.600` | `palette.rose.600` |
| `color-extra-border-control-inset-shadow` | `palette.overlay-vinclub-luxe-reminder-outline` | `palette.overlay-vinclub-luxe-reminder-outline` | `palette.overlay-vinclub-luxe-reminder-outline` |
| `color-extra-border-vinclub-wallet-back-inset-highlight` | `palette.overlay-vinclub-wallet-back-inset-highlight` | `palette.overlay-vinclub-wallet-back-inset-highlight` | `palette.overlay-vinclub-wallet-back-inset-highlight` |
| `color-extra-border-duo-upstream-button-outline` | `palette.indigo.600` | `palette.indigo.600` | `palette.indigo.600` |
| `color-extra-border-vinclub-pocket-skin-outline` | `palette.overlay-vinclub-pocket-skin-outline` | `palette.overlay-vinclub-pocket-skin-outline` | `palette.overlay-vinclub-pocket-skin-outline` |
| `color-extra-border-vinclub-pocket-skin-highlight-outline` | `palette.overlay-vinclub-pocket-skin-highlight-outline` | `palette.overlay-vinclub-pocket-skin-highlight-outline` | `palette.overlay-vinclub-pocket-skin-highlight-outline` |
| `color-extra-border-vinclub-gold-palette-reminder` | `palette.overlay-vinclub-gold-palette-reminder-border` | `palette.overlay-vinclub-gold-palette-reminder-border` | `palette.overlay-vinclub-gold-palette-reminder-border` |
| `color-extra-border-festival-friendly` | `palette.ui-foundation-border-2` | `palette.ui-foundation-border-2` | `palette.ui-foundation-border-2` |
| `color-extra-border-festival-night-ring` | `palette.ui-foundation-foreground-brand` | `palette.ui-foundation-foreground-brand` | `palette.ui-foundation-foreground-brand` |
| `color-extra-border-gsm-button` | `palette.ui-foundation-btn-border-color` | `palette.ui-foundation-btn-border-color` | `palette.ui-foundation-btn-border-color` |
| `color-extra-border-festival-night` | `palette.ui-foundation-border` | `palette.ui-foundation-border` | `palette.ui-foundation-border` |
| `color-extra-border-festival-friendly-ring` | `palette.ui-foundation-ring` | `palette.ui-foundation-ring` | `palette.ui-foundation-ring` |
| `color-extra-border-tet-path-ring` | `palette.ui-foundation-dk-ring` | `palette.ui-foundation-dk-ring` | `palette.ui-foundation-dk-ring` |
| `color-extra-border-tet-courtyard-ring` | `palette.ui-foundation-ring-2` | `palette.ui-foundation-ring-2` | `palette.ui-foundation-ring-2` |
| `color-extra-border-glass` | `palette.ui-foundation-border-glass` | `palette.ui-foundation-border-glass` | `palette.ui-foundation-border-glass` |
| `color-extra-border-ring` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-cyan.500` |
| `color-extra-border-sidebar-ring` | `palette.grey.1000` | `palette.grey.0` | `palette.gsm-cyan.500` |
| `color-extra-border-brand` | `palette.grey.950` | `palette.grey.950` | `palette.gsm-cyan.500` |
| `color-extra-border-sidebar` | `palette.grey.200` | `palette.grey.800` | `palette.gsm-grey.75` |
| `color-extra-border-pin` | `palette.ui-foundation-pin-border` | `palette.ui-foundation-pin-border` | `palette.ui-foundation-pin-border` |
| `color-extra-border-glass-exact` | `palette.overlay-glass-border-exact` | `palette.overlay-glass-border-exact` | `palette.overlay-glass-border-exact` |
| `color-extra-border-outline-subtle` | `palette.ui-foundation-pin-border` | `palette.ui-foundation-outline-subtle` | `palette.ui-foundation-pin-border` |
| `color-extra-border-outline-base` | `palette.ui-foundation-outline-base` | `palette.ui-foundation-btn-secondary-bg-2` | `palette.ui-foundation-outline-base` |
| `color-extra-border-outline-strong` | `palette.ui-foundation-outline-strong` | `palette.ui-foundation-glass` | `palette.ui-foundation-outline-strong` |
| `color-extra-border-vinclub-lacquer-brand` | `palette.gold.700` | `palette.gold.700` | `palette.gold.700` |
| `color-extra-border-vinclub-lacquer-ring` | `palette.red.850` | `palette.red.850` | `palette.red.850` |
| `color-extra-border-vinclub-lacquer-ring-dark` | `palette.gold.150` | `palette.gold.150` | `palette.gold.150` |
| `color-extra-border-wallet-pocket-stitched-mark` | `palette.wallet-wallet-pocket-stitched-mark` | `palette.wallet-wallet-pocket-stitched-mark` | `palette.wallet-wallet-pocket-stitched-mark` |
| `color-extra-border-wallet-card-rim-gradient-upper-shadow` | `palette.wallet-wallet-material.450` | `palette.wallet-wallet-material.450` | `palette.wallet-wallet-material.450` |
| `color-extra-border-wallet-card-rim-gradient-upper-highlight` | `palette.wallet-wallet-material.50` | `palette.wallet-wallet-material.50` | `palette.wallet-wallet-material.50` |
| `color-extra-border-wallet-card-rim-gradient-shadow` | `palette.wallet-wallet-material.550` | `palette.wallet-wallet-material.550` | `palette.wallet-wallet-material.550` |
| `color-extra-border-wallet-card-rim-gradient-lower-highlight` | `palette.wallet-wallet-material.100` | `palette.wallet-wallet-material.100` | `palette.wallet-wallet-material.100` |
| `color-extra-border-wallet-card-rim-gradient-end` | `palette.wallet-wallet-material.400` | `palette.wallet-wallet-material.400` | `palette.wallet-wallet-material.400` |
| `color-extra-border-glass-soft-edge` | `palette.ui-foundation-glass` | `palette.ui-foundation-glass` | `palette.ui-foundation-glass` |
| `color-extra-border-wallet-stack-edge-dark` | `palette.overlay-vinclub-stack-edge-dark` | `palette.overlay-vinclub-stack-edge-dark` | `palette.overlay-vinclub-stack-edge-dark` |
| `color-extra-border-vinclub-wallet-card-inset-highlight` | `palette.grey.0 · 60%` | `palette.grey.0 · 60%` | `palette.grey.0 · 60%` |
| `color-extra-border-vinclub-wallet-actions-inset-highlight` | `palette.grey.0 · 36%` | `palette.grey.0 · 36%` | `palette.grey.0 · 36%` |
| `color-extra-border-wallet-layout-divider` | `palette.vinclub-home-material-dark.925` | `palette.vinclub-home-material-dark.925` | `palette.vinclub-home-material-dark.925` |

**Primitive scales**

| Scale | Steps |
|---|---|
| `palette` | vinclub-transfer-shadow-transparent · vinclub-gold-home-glow · vinclub-gold-home-fade · overlay-vinclub-luxe-tab-and-inset-highlight · overlay-vinclub-luxe-reminder-fill · overlay-vinclub-luxe-reminder-outline · overlay-vinclub-luxe-action-gradient-and-reminder-inset · overlay-vinclub-luxe-action-gradient-end · overlay-vinclub-luxe-balance-action-fill · overlay-vinclub-luxe-card-stack-layer · overlay-vinclub-wallet-back-inset-highlight · overlay-vinclub-gold-palette-reminder-border · overlay-vinclub-gold-palette-reminder · overlay-vinclub-gold-palette-inset-highlight · overlay-vinclub-pocket-skin-highlight-outline · overlay-vinclub-pocket-skin-outline · overlay-vinclub-card-overlay-base · overlay-vinclub-card-skeleton-active · overlay-vinclub-card-skeleton-base · overlay-vinclub-card-skeleton-highlight · overlay-vinclub-card-dark-balance-inset-highlight · overlay-vinclub-card-balance-shadow · overlay-vinclub-card-pearl-gradient-end · overlay-vinclub-card-pearl-gradient-middle · overlay-vinclub-card-pearl-gradient-start · overlay-vinclub-card-metal-gradient-shade · overlay-contextual-evaluated · overlay-black · dark-matter-transparent · overlay-dark-matter-60 · white-transparent · overlay-button-dark · overlay-button-light · overlay-grey-60 · shadow-border · shadow-subtle · shadow-card · shadow-sheet · shadow-button-drop · shadow-button-inner · shadow-input-soft · shadow-input-faint · glass-shadow-faint · glass-shadow-strong · shadow-rest · vinclub-wine · vinclub-membership-gold · vinclub-ink · vinclub-leather-light · vinclub-leather-dark · vinclub-champagne-metal · vinclub-subtle-ink · vinclub-canvas · vinclub-warm-paper · vinclub-gold · vinclub-champagne-highlight · vinclub-champagne-shade · nfc-system-surface · nfc-system-symbol · nfc-system-cancel-surface · neutral-ink · nfc-system-cancel-pressed-surface · transfer-wallet-surface · transfer-wallet-ink · flow-explorer-panel · flow-explorer-secondary-label · reference-cashapp-status-outline · reference-revolut-status-outline · reference-revolut-confirmation-surface · vinclub-art-direction-charcoal-surface · vinclub-art-direction-shader-shade · sonner-warm-paper · sonner-ink-blue · sonner-blue-line · vinclub-preview-bill-canvas · wallet-sapphire-backdrop-highlight · vinclub-flow-preview-ink · vinclub-flow-preview-supporting-ink · wallet-hero-green-shade · wallet-hero-green-base · wallet-hero-green-highlight · vas-mist-highlight · vas-mist-body · vas-mist-shade · wallet-receive-noir-surface-bottom · wallet-receive-noir-shader-mid · wallet-receive-noir-shader-shade · wallet-receive-noir-shader-glint · wallet-receive-noir-surface-top · nfc-guide-canvas · qr-preview-phone-inner-edge · qr-preview-phone-rim · bill-payment-entry-canvas · bill-payment-result-shade · promo-reference-raffle-ticket-copy · vinclub-sculpted-preview-selected-ink · vinclub-home-control-caption · vinclub-home-control-canvas · vinclub-home-control-surface · vinclub-home-card-champagne-glint · vinclub-home-card-champagne-shade · vinclub-home-card-hook-accent · vinclub-home-bar-button-surface · vinclub-home-preview-canvas · vinclub-membership-vinhomes-card · vinclub-layout-preview-ticket-perforation · vinclub-rank-segment-surface · vinclub-rank-device-inset · vinclub-rank-close-surface · vinclub-rank-award-particles · vinclub-rank-award-secondary-action · wallet-receipt-paper · promo-reference-wallet-foil-glint · shadow-control-raised · shadow-control-inset · wallet-wallet-header-color · wallet-wallet-selection · wallet-wallet-shader-b · wallet-wallet-shader-c · wallet-wallet-shader-d · wallet-orb-1 · wallet-orb-2 · wallet-orb-3 · wallet-orb-4 · earn-dashboard-rate-card · earn-dashboard-rate-fg · earn-dashboard-card-glass · earn-dashboard-btn-bg · earn-dashboard-nav-bg · earn-dashboard-nav-border · wallet-vp-night-navy-1000 · wallet-vp-night-navy-950 · wallet-vp-night-navy-900 · wallet-vp-night-navy-800 · wallet-vp-night-navy-750 · wallet-vp-night-navy-700 · wallet-vp-night-navy-600 · wallet-vp-night-navy-500 · wallet-vp-night-overlay-evaluated · wallet-vp-night-overlay · wallet-vp-night-overlay-strong · identity-new-brand-1-wallet-vsmart-blue · identity-new-brand-1-wallet-vsmart-yellow · identity-new-brand-1-wallet-vsmart-yellow-hover · identity-new-brand-1-foreground-secondary · identity-new-brand-1-foreground-tertiary · identity-vingroup-brand · identity-vinfast-brand · identity-vinhomes-brand · identity-vinpearl-brand · identity-vinwonders-brand · identity-vincom-brand · identity-vinmec-brand · identity-vinschool-brand · identity-vinuni-brand · identity-vinbus-brand · wallet-vp-night-wallet-sheet-graphite · wallet-vp-night-wallet-sheet-graphite-card · wallet-vp-night-wallet-sheet-fog · wallet-vp-night-wallet-sheet-ivory · wallet-vp-night-wallet-sheet-sage · wallet-vp-night-wallet-sheet-sage-card · wallet-vp-night-wallet-sheet-ice · wallet-vp-night-wallet-sheet-ice-card · wallet-vp-night-wallet-sheet-graphite-dark · wallet-vp-night-wallet-sheet-graphite-card-dark · wallet-vp-night-wallet-sheet-fog-dark · wallet-vp-night-wallet-sheet-fog-card-dark · wallet-vp-night-wallet-sheet-ivory-dark · wallet-vp-night-wallet-sheet-ivory-card-dark · wallet-vp-night-wallet-sheet-sage-dark · wallet-vp-night-wallet-sheet-sage-card-dark · wallet-vp-night-wallet-sheet-ice-dark · wallet-vp-night-wallet-sheet-ice-card-dark · driver-activation-graphic-accent · ui-foundation-btn-secondary-bg · ui-foundation-overlay-evaluated · ui-foundation-decor-biometric · ui-foundation-overlay-strong · ui-foundation-glass · ui-foundation-border-glass · ui-foundation-vinpay-gold-light · ui-foundation-vinpay-gold-deep · ui-foundation-card-accent · ui-foundation-overlay · ui-foundation-btn-secondary-bg-2 · ui-foundation-overlay-evaluated-2 · ui-foundation-masker-top · ui-foundation-overlay-strong-2 · ui-foundation-btn-border-color · ui-foundation-pin-border · ui-foundation-reserve-hero-start · ui-foundation-reserve-hero-end · ui-foundation-earn-hero-start · ui-foundation-earn-hero-middle · ui-foundation-earn-chart-bg · ui-foundation-vinpay-champagne · ui-foundation-decor-sand · ui-foundation-decor-sand-subtle · ui-foundation-decor-clay · ui-foundation-decor-clay-subtle · ui-foundation-decor-butter · ui-foundation-decor-butter-subtle · ui-foundation-decor-sage · ui-foundation-decor-sage-subtle · ui-foundation-decor-lagoon · ui-foundation-decor-lagoon-subtle · ui-foundation-decor-denim · ui-foundation-decor-denim-subtle · ui-foundation-decor-lilac · ui-foundation-decor-lilac-subtle · ui-foundation-decor-rose · ui-foundation-decor-rose-subtle · ui-foundation-outline-base · ui-foundation-outline-strong · ui-foundation-outline-subtle · ui-foundation-veda-night · ui-foundation-splash-brand-gold · ui-foundation-background · ui-foundation-background-muted · ui-foundation-secondary · ui-foundation-foreground · ui-foundation-foreground-secondary · ui-foundation-foreground-tertiary · ui-foundation-brand · ui-foundation-foreground-brand · ui-foundation-brand-foreground · ui-foundation-brand-secondary · ui-foundation-border · ui-foundation-disabled-bg · ui-foundation-disabled-fg · ui-foundation-success-subtle · ui-foundation-foreground-success · ui-foundation-warning-subtle · ui-foundation-nl-coral · ui-foundation-nl-coral-shade · ui-foundation-nl-gold-shade · ui-foundation-nl-ink · ui-foundation-nl-jade · ui-foundation-nl-night · ui-foundation-nl-tile-a · ui-foundation-nl-tile-b · ui-foundation-nl-tile-c · ui-foundation-nl-tile-d · ui-foundation-nl-tile-e · ui-foundation-festival-paper-translucent · ui-foundation-festival-frost · ui-foundation-festival-veil · ui-foundation-festival-shade · ui-foundation-festival-stage-scrim · ui-foundation-festival-shell · ui-foundation-festival-surround · ui-foundation-foreground-2 · ui-foundation-foreground-secondary-2 · ui-foundation-foreground-tertiary-2 · ui-foundation-secondary-2 · ui-foundation-brand-2 · ui-foundation-foreground-brand-2 · ui-foundation-brand-secondary-2 · ui-foundation-border-2 · ui-foundation-ring · ui-foundation-disabled-bg-2 · ui-foundation-disabled-fg-2 · ui-foundation-foreground-success-2 · ui-foundation-success-subtle-2 · ui-foundation-warning-subtle-2 · ui-foundation-foreground-warning · ui-foundation-cf-meadow · ui-foundation-cf-hero · ui-foundation-cf-sun · ui-foundation-cf-coral · ui-foundation-cf-tile-a · ui-foundation-cf-tile-b · ui-foundation-cf-tile-c · ui-foundation-cf-tile-d · ui-foundation-cf-tile-e · ui-foundation-cf-shadow · ui-foundation-festival-paper-translucent-2 · ui-foundation-festival-frost-2 · ui-foundation-festival-veil-2 · ui-foundation-festival-shade-2 · ui-foundation-festival-stage-scrim-2 · ui-foundation-festival-shell-2 · ui-foundation-festival-surround-2 · ui-foundation-op-depth · ui-foundation-op-halo · ui-foundation-op-path · ui-foundation-op-island-top · ui-foundation-op-island-side · ui-foundation-op-sky · ui-foundation-op-stage-depth · ui-foundation-op-shadow · ui-foundation-background-2 · ui-foundation-secondary-3 · ui-foundation-brand-3 · ui-foundation-brand-foreground-2 · ui-foundation-foreground-secondary-3 · ui-foundation-foreground-brand-3 · ui-foundation-festival-surround-3 · ui-foundation-festival-shell-3 · ui-foundation-background-3 · ui-foundation-secondary-4 · ui-foundation-brand-4 · ui-foundation-brand-foreground-3 · ui-foundation-foreground-3 · ui-foundation-foreground-secondary-4 · ui-foundation-foreground-brand-4 · ui-foundation-op-depth-2 · ui-foundation-op-halo-2 · ui-foundation-cf-meadow-2 · ui-foundation-cf-tile-a-2 · ui-foundation-cf-tile-b-2 · ui-foundation-cf-tile-c-2 · ui-foundation-cf-tile-d-2 · ui-foundation-cf-tile-e-2 · ui-foundation-festival-surround-4 · ui-foundation-festival-shell-4 · ui-foundation-background-4 · ui-foundation-background-muted-2 · ui-foundation-brand-5 · ui-foundation-brand-foreground-4 · ui-foundation-foreground-secondary-5 · ui-foundation-foreground-brand-5 · ui-foundation-op-depth-3 · ui-foundation-op-halo-3 · ui-foundation-op-path-2 · ui-foundation-op-shadow-2 · ui-foundation-cf-shadow-2 · ui-foundation-cf-meadow-3 · ui-foundation-festival-surround-5 · ui-foundation-festival-shell-5 · ui-foundation-kr-hero · ui-foundation-kr-slot · ui-foundation-kr-slot-bottom · ui-foundation-kr-blue · ui-foundation-foreground-secondary-6 · ui-foundation-brand-6 · ui-foundation-foreground-4 · ui-foundation-foreground-secondary-7 · ui-foundation-brand-7 · ui-foundation-foreground-brand-6 · ui-foundation-dk-lock-side · ui-foundation-dk-lock-icon · ui-foundation-dk-blue · ui-foundation-dk-orange · ui-foundation-dk-cyan · ui-foundation-dk-pink · ui-foundation-dk-purple · ui-foundation-dk-ring · ui-foundation-dk-gold · ui-foundation-dk-red · ui-foundation-dk-selected · ui-foundation-dk-crest · ui-foundation-dk-crest-side · ui-foundation-foreground-5 · ui-foundation-foreground-secondary-8 · ui-foundation-secondary-5 · ui-foundation-tertiary · ui-foundation-brand-8 · ui-foundation-foreground-brand-7 · ui-foundation-ring-2 · ui-foundation-overlay-2 · ui-foundation-disabled-bg-3 · ui-foundation-disabled-fg-3 · ui-foundation-surround · ui-foundation-board-side · ui-foundation-tile-shadow · ui-foundation-shadow · ui-foundation-depth · ui-foundation-green · ui-foundation-green-soft · ui-foundation-tile-a · ui-foundation-tile-b · ui-foundation-tile-c · ui-foundation-tile-d · ui-foundation-tile-e · ui-foundation-art-leaf · ui-foundation-art-leaf-dark · ui-foundation-art-red · ui-foundation-art-red-dark · ui-foundation-art-pink · ui-foundation-art-pink-dark · ui-foundation-art-gold · ui-foundation-art-paper · ui-foundation-home-hero · ui-foundation-home-hero-side · ui-foundation-home-hero-ink · ui-foundation-home-hero-soft · ui-foundation-home-lilac · ui-foundation-home-mint · ui-foundation-home-peach · ui-foundation-home-blue · ui-foundation-background-5 · ui-foundation-background-muted-3 · ui-foundation-foreground-6 · ui-foundation-foreground-secondary-9 · ui-foundation-secondary-6 · ui-foundation-tertiary-2 · ui-foundation-brand-9 · ui-foundation-brand-foreground-5 · ui-foundation-foreground-brand-8 · ui-foundation-board · ui-foundation-board-side-2 · ui-foundation-tile-shadow-2 · ui-foundation-depth-2 · ui-foundation-green-2 · ui-foundation-green-soft-2 · ui-foundation-yellow · ui-foundation-tile-a-2 · ui-foundation-tile-b-2 · ui-foundation-tile-c-2 · ui-foundation-tile-d-2 · ui-foundation-tile-e-2 · ui-foundation-cream · ui-foundation-white · ui-foundation-red · ui-foundation-red-dark · ui-foundation-gold · ui-foundation-gold-deep · ui-foundation-leaf · ui-foundation-leaf-dark · ui-foundation-pink · ui-foundation-ink · ui-foundation-wood · ui-foundation-grass · ui-foundation-ground · ui-foundation-blue · ui-foundation-roof · ui-foundation-stone · ui-foundation-lilac · ui-foundation-panel · ui-foundation-panel-soft · ui-foundation-shadow-2 · ui-foundation-grass-2 · ui-foundation-ground-2 · ui-foundation-sky · ui-foundation-leaf-2 · ui-foundation-roof-2 · ui-foundation-ty-sky · ui-foundation-ty-air · ui-foundation-ty-panel · ui-foundation-ty-edge · ui-foundation-ty-button-edge · ui-foundation-ty-dim · vinclub-rank-ink · vinclub-rank-sub · vinclub-rank-gold · vinclub-rank-fill · vinclub-rank-card · vinclub-rank-tint · vinclub-v2-ob-card-2 · vinclub-v2-wash · vinclub-v2-surface · vinclub-v2-wash-2 · reference-family-color-overlay-dark · vinclub-tet-green-soft-3 · vinclub-host-supporting-ink-on-light · vinclub-host-champagne · vinclub-host-on-champagne · wallet-success-ring-green · wallet-success-ring-blue · wallet-success-ring-mint · wallet-success-ring-shade · wallet-funding-gradient-stop-1 · earn-dashboard-hero-stop-1 · earn-dashboard-hero-stop-2 · earn-dashboard-hero-stop-3 · earn-dashboard-hero-stop-4 · earn-dashboard-rate-shadow-layer-2 · earn-dashboard-btn-shadow-layer-2 · earn-dashboard-nav-shadow-layer-1 · earn-dashboard-nav-active-stop-2 · earn-dashboard-nav-active-stop-3 · earn-dashboard-nav-active-stop-4 · earn-dashboard-nav-active-shadow-layer-1 · earn-dashboard-nav-active-shadow-layer-2 · earn-dashboard-nav-active-shadow-layer-3 · earn-dashboard-nav-active-shadow-layer-4 · core-shadow-sheet-layer-1 · core-shadow-hairline-layer-1 · core-shadow-soft-layer-1 · core-shadow-float-layer-3 · core-hero-base-stop-1 · core-field-focus-shadow-layer-1 · core-field-error-shadow-layer-1 · camera-segment-track · wallet-backdrop-surface-teal · vinclub-approaches-more-vz-top-shadow-rose · vinclub-approaches-more-vz-t2-shadow-gold · vinclub-bill-pay-status-card-surface-teal · ios-privacy-dialog-scrim · driver-home-night-background · driver-home-night-sub-primary · driver-home-night-secondary · driver-home-night-foreground · driver-home-night-foreground-secondary · driver-home-night-foreground-tertiary · driver-home-night-brand-subtle · driver-home-night-border · driver-home-night-overlay-evaluated · earn-tier-silver-accent · transfer-bank-mark-vietcombank · transfer-bank-mark-bidv · transfer-bank-mark-vietinbank · transfer-bank-mark-mbbank · transfer-bank-mark-acb · transfer-bank-mark-sacombank · transfer-bank-mark-tpbank · vinclub-award-silver-tint · vinclub-award-gold-tint · vinclub-award-platinum-tint · vinclub-award-wallet-tint · vpoint-tier-member-canvas · vpoint-tier-gold-canvas · vpoint-tier-platinum-canvas · vpoint-tier-diamond-canvas · vinclub-system-bar-reward · vinclub-system-bar-blue · overlay-glass-border-exact · wallet-wallet-pocket-stitched-mark · wallet-pearl-balance-radial-highlight · wallet-wallet-card-engraving · wallet-gold-card-engraving · wallet-gold-card-engraving-highlight · wallet-primary-surface-end · wallet-yield-surface-start · wallet-pocket-surface-start · wallet-pocket-surface-end · glass-soft-shadow · vinclub-wallet-card-champagne-ink · vinclub-wallet-card-rose-ink · vinclub-wallet-card-ice-ink · vinclub-wallet-card-midnight-ink · vinclub-wallet-card-emerald-ink · vinclub-wallet-card-matte-black-ink · overlay-vinclub-reminder-badge-glass · overlay-vinclub-reminder-badge · overlay-vinclub-tab-selected · overlay-vinclub-pocket-shade · vinclub-gold-qr-beam · vinclub-earn-logo-foil · vinclub-earn-logo-foil-soft · overlay-vinclub-stack-edge-dark · authen-hero-glow-gold · authen-hero-glow-cream · authen-hero-top · shadow-authen-template-card · shadow-authen-usp-ambient · shadow-authen-usp-contact · shadow-authen-pig |
| `palette.vinclub-wallet-skins` | 0 · 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 700 · 750 · 800 · 850 · 900 |
| `palette.grey-vinclub` | 100 · 200 · 300 · 350 · 750 · 850 · 900 · 925 |
| `palette.grey` | 0 · 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 925 · 950 · 975 · 1000 |
| `palette.green` | 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 500 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 950 |
| `palette.bank` | vietcombank · vietinbank · techcombank · mb · lpbank · bidv |
| `palette.blue` | 0 · 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 925 · 950 · 975 · 1000 |
| `palette.red` | 25 · 50 · 100 · 200 · 250 · 300 · 350 · 400 · 500 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 925 · 950 |
| `palette.yellow` | 0 · 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 925 · 950 |
| `palette.rose` | 50 · 100 · 200 · 300 · 400 · 500 · 600 · 700 · 800 · 900 · 950 |
| `palette.orange` | 50 · 75 · 100 · 200 · 300 · 350 · 400 · 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 925 · 950 |
| `palette.lime` | 50 · 100 · 200 · 300 · 400 · 500 · 600 · 700 · 800 · 900 · 950 |
| `palette.teal` | 50 · 100 · 200 · 300 · 400 · 500 · 600 · 700 · 800 · 900 · 950 |
| `palette.cyan` | 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 600 · 650 · 700 · 800 · 900 · 950 |
| `palette.indigo` | 50 · 100 · 200 · 300 · 400 · 500 · 600 · 700 · 800 · 900 · 950 |
| `palette.purple` | 50 · 75 · 100 · 150 · 200 · 250 · 300 · 400 · 500 · 600 · 700 · 800 · 850 · 900 · 950 |
| `palette.fuchsia` | 50 · 100 · 200 · 300 · 400 · 500 · 600 · 700 · 800 · 900 · 950 |
| `palette.dark-matter` | 0 · 25 · 50 · 100 · 200 · 300 · 400 · 500 · 600 · 700 · 750 · 800 · 850 · 900 · 950 · 1000 |
| `palette.gsm-cyan` | 25 · 50 · 100 · 200 · 250 · 400 · 500 · 650 · 850 |
| `palette.gsm-grey` | 0 · 25 · 50 · 75 · 100 · 150 · 350 · 450 · 600 · 750 |
| `palette.gsm-green` | 25 · 50 · 100 · 200 · 250 · 400 · 550 · 650 · 850 |
| `palette.gsm-red` | 25 · 50 · 100 · 200 · 250 · 400 · 500 · 650 · 850 |
| `palette.gsm-orange` | 25 · 50 · 100 · 200 · 250 · 400 · 500 · 650 · 850 |
| `palette.section` | 600 · 800 |
| `palette.gold` | 0 · 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 · 925 · 950 · 975 · 1000 |
| `palette.tier-neutral` | 925 · 950 · 975 |
| `palette.warm-neutral` | 25 · 50 · 600 · 750 · 950 · 975 |
| `palette.wallet-wallet-material` | 50 · 100 · 400 · 450 · 550 · 975 |
| `palette.wallet-platinum-material` | 25 · 100 · 150 · 200 · 250 · 900 |
| `palette.wallet-pearl-material` | 25 · 50 · 75 · 100 · 900 |
| `palette.wallet-graphite-material` | 25 · 650 · 750 · 800 · 850 · 900 |
| `palette.wallet-light-material` | 200 · 250 · 300 |
| `palette.neutral-glass` | 25 · 50 · 100 · 400 · 850 |
| `palette.vinclub-home-material-light` | 0 · 25 · 50 · 75 · 100 · 150 · 200 · 250 · 300 · 350 · 400 · 450 · 500 · 550 · 600 · 650 · 700 · 750 · 800 · 850 · 900 |
| `palette.vinclub-home-material-dark` | 700 · 750 · 800 · 850 · 900 · 925 · 950 · 975 · 1000 |

#### Spacing · 65 semantic · 16 primitive

| Role group | Token | Value | Role |
|---|---|---|---|
| screen | `space-screen-inset` | `space.22` | Screen edge to content; the only scale exception. |
| screen | `space-screen-top` | `space.8` | Header to the first content cluster. |
| section | `space-section-gap` | `space.24` | Between sections. |
| section | `space-section-title` | `space.12` | Section title to its content. |
| section | `space-section-group-gap` | `space.32` | Separation between groups of sections in a page. |
| section | `space-section-heading-inset` | `space.28` | Space around a section heading or a new group of related content. |
| section | `space-section-break` | `space.40` | Large gap between sections of a page, including around empty states and illustrations. |
| section | `space-section-break-spacious` | `space.48` | Wide interval between independent content sections in spacious page layouts. |
| section | `space-section-display-gap` | `space.64` | Large separation of independent editorial sections and showcase panels. |
| card | `space-card-padding` | `space.16` | Default card frame to content. |
| card | `space-card-padding-compact` | `space.12` | Compact card or list-row frame to content. |
| card | `space-card-padding-spacious` | `space.20` | Inset from the frame of a spacious panel to its content. |
| stack | `space-stack-xs` | `space.4` | Vertical label to supporting value. |
| stack | `space-stack-sm` | `space.8` | Vertical title to description. |
| stack | `space-stack-md` | `space.12` | Vertical items within a group. |
| stack | `space-stack-lg` | `space.16` | Vertical groups within a card. |
| stack | `space-stack-xl` | `space.20` | Vertical separation between large content groups, including payment sheet sections. |
| inline | `space-inline-xs` | `space.4` | Tight horizontal icon to label. |
| inline | `space-inline-sm` | `space.6` | Horizontal icon to chip label. |
| inline | `space-inline-md` | `space.8` | Horizontal elements within one row. |
| inline | `space-inline-lg` | `space.12` | Avatar or logo to row content. |
| action | `space-action-gap` | `space.12` | Primary to secondary action in the bottom area. |
| button | `space-button-padding-lg-inline` | `space.24` | Preserve shipped button padding lg inline. |
| button | `space-button-padding-lg-block` | `space.12` | Preserve shipped button padding lg block. |
| button | `space-button-padding-md-inline` | `space.16` | Preserve shipped button padding md inline. |
| button | `space-button-padding-md-block` | `space.8` | Preserve shipped button padding md block. |
| button | `space-button-padding-sm-inline` | `space.12` | Preserve shipped button padding sm inline. |
| button | `space-button-padding-sm-block` | `space.6` | Preserve shipped button padding sm block. |
| button | `space-button-press-inline` | `space.4` | Preserve shipped button press inline. |
| button | `space-button-press-block` | `space.2` | Preserve shipped button press block. |
| button | `space-button-press-sm-inline` | `space.2` | Preserve shipped button press sm inline. |
| header | `space-header-back-inset` | `space.6` | Preserve shipped header back inset. |
| header | `space-header-trailing-offset` | `space.10` | Preserve shipped header trailing offset. |
| header | `space-header-close-offset` | `space.2` | Preserve shipped header close offset. |
| header | `space-header-status-inset` | `space.16` | Preserve shipped header status inset. |
| header | `space-header-search-inset` | `space.10` | Preserve shipped header search inset. |
| header | `space-header-search-leading` | `space.14` | Preserve shipped header search leading. |
| text | `space-text-button-hit` | `space.8` | Preserved text button hit spacing. |
| icon | `space-icon-button-block` | `space.10` | Preserved icon button block spacing. |
| icon | `space-icon-button-leading` | `space.8` | Preserved icon button leading spacing. |
| icon | `space-icon-button-trailing` | `space.12` | Preserved icon button trailing spacing. |
| icon | `space-icon-button-circle` | `space.4` | Preserved icon button circle spacing. |
| toggle | `space-toggle-inset` | `space.2` | Preserved toggle inset spacing. |
| chip | `space-chip-inset` | `space.12` | Preserved chip inset spacing. |
| badge | `space-badge-inset` | `space.8` | Preserved badge inset spacing. |
| badge | `space-badge-detected-inset` | `space.10` | Inline padding of the resolved transfer destination badge. |
| divider | `space-divider-inset` | `space.16` | Preserved divider inset spacing. |
| divider | `space-divider-label` | `space.8` | Preserved divider label spacing. |
| avatar | `space-avatar-overlap` | `space.8` | Preserved avatar overlap spacing. |
| tooltip | `space-tooltip-inline` | `space.12` | Preserved tooltip inline spacing. |
| tooltip | `space-tooltip-block` | `space.6` | Preserved tooltip block spacing. |
| clear | `space-clear-hit` | `space.14` | Preserved clear hit spacing. |
| input | `space-input-menu-indent` | `space.32` | Preserved input input menu indent. |
| input | `space-input-amount-inset` | `space.20` | Preserved unboxed amount inset and currency sign offset. |
| input | `space-input-block-inset` | `space.10` | Preserved input block inset and typing caret offset. |
| input | `space-input-inline-inset` | `space.14` | Input frame to content. |
| input | `space-input-label-gap` | `space.2` | Input label to value. |
| input | `space-input-option-indent` | `space.28` | Preserves shipped product spacing. |
| dialog | `space-dialog-margin` | `space.16` | Horizontal margin between a centred dialog card and the screen edge (Figma [VSP] dialog container 16). |
| detail | `space-detail-gap` | `space.2` | Separation of adjacent details in a dense label, breadcrumb or list item. |
| detail | `space-detail-stack` | `space.6` | Compact vertical separation between a value and its supporting copy, or its surrounding inset. |
| item | `space-item-gap-compact` | `space.10` | Compact separation between peer items or between media and its text in a list. |
| item | `space-item-gap` | `space.16` | Separation between peer items in a row, list or grid. |
| item | `space-item-content-gap` | `space.14` | Space between the content groups of a list item. |
| list | `space-list-end` | `space.64` | Breathing room following scrollable list content. |

**Primitive scales**

| Scale | Steps |
|---|---|
| `space` | 2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 22 · 24 · 28 · 32 · 40 · 48 · 64 |

#### Typography · 52 semantic · 61 primitive

| Role group | Token | Value | Role |
|---|---|---|---|
| heading | `type-heading-xl` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"48px","lineHeight":"56px","fontWeight":600,"letterSpacing":"-1.5px"}` | Heading xl: host application typography; retain current browser metrics. |
| heading | `type-heading-l` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"40px","lineHeight":"48px","fontWeight":600,"letterSpacing":"-1.5px"}` | Heading l: host application typography; retain current browser metrics. |
| heading | `type-heading-m` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"32px","lineHeight":"40px","fontWeight":600,"letterSpacing":"-1px"}` | Heading m: host application typography; retain current browser metrics. |
| title | `type-title-xl` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"28px","lineHeight":"40px","fontWeight":600,"letterSpacing":"-0.75px"}` | Title xl: host application typography; retain current browser metrics. |
| title | `type-title-l` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"24px","lineHeight":"32px","fontWeight":600,"letterSpacing":"-0.25px"}` | Title l: host application typography; retain current browser metrics. |
| title | `type-title-m` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"18px","lineHeight":"24px","fontWeight":600,"letterSpacing":"-0.1px"}` | Title m: host application typography; retain current browser metrics. |
| title | `type-title-m-subtle` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"20px","lineHeight":"24px","fontWeight":500,"letterSpacing":"-0.1px"}` | Title m-subtle: host application typography; retain current browser metrics. |
| title | `type-title-s` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"16px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | Title s: host application typography; retain current browser metrics. |
| title | `type-title-s-subtle` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"16px","lineHeight":"24px","fontWeight":500,"letterSpacing":"0px"}` | Title s-subtle: host application typography; retain current browser metrics. |
| title | `type-title-xs` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"20px","fontWeight":600,"letterSpacing":"0px"}` | Title xs: host application typography; retain current browser metrics. |
| title | `type-title-xs-subtle` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"20px","fontWeight":500,"letterSpacing":"0px"}` | Title xs-subtle: host application typography; retain current browser metrics. |
| body | `type-body-l` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"20px","lineHeight":"24px","fontWeight":400,"letterSpacing":"-0.1px"}` | Body l: host application typography; retain current browser metrics. |
| body | `type-body-m` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"16px","lineHeight":"24px","fontWeight":400,"letterSpacing":"0px"}` | Body m: host application typography; retain current browser metrics. |
| body | `type-body-s` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"20px","fontWeight":400,"letterSpacing":"0px"}` | Body s: host application typography; retain current browser metrics. |
| body | `type-body-xs` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"20px","fontWeight":400,"letterSpacing":"0px"}` | Body xs: host application typography; retain current browser metrics. |
| caption | `type-caption-m` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"20px","fontWeight":600,"letterSpacing":"0px"}` | Caption m: host application typography; retain current browser metrics. |
| caption | `type-caption-m-subtle` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"20px","fontWeight":500,"letterSpacing":"0px"}` | Caption m-subtle: host application typography; retain current browser metrics. |
| caption | `type-caption-2xs` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"11px","lineHeight":"16px","fontWeight":600,"letterSpacing":"0px"}` | Caption 2xs: host application typography; retain current browser metrics. |
| caption | `type-caption-s` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"10px","lineHeight":"16px","fontWeight":600,"letterSpacing":"0px"}` | Caption s: host application typography; retain current browser metrics. |
| caption | `type-caption-l-caps` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"16px","fontWeight":500,"letterSpacing":"0px"}` | Caption l-caps: host application typography; retain current browser metrics. |
| caption | `type-caption-m-caps` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"20px","fontWeight":500,"letterSpacing":"0px"}` | Caption m-caps: host application typography; retain current browser metrics. |
| caption | `type-caption-s-caps` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"10px","lineHeight":"16px","fontWeight":500,"letterSpacing":"0px"}` | Caption s-caps: host application typography; retain current browser metrics. |
| caption | `type-caption-s-caps-dot` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"10px","lineHeight":"16px","fontWeight":500,"letterSpacing":"0px"}` | Caption/S-Caps-Dot: Figma medium 10/16 uppercase. |
| button | `type-button-s` | `{"fontFamily":"Inter_600SemiBold","fontSize":"16px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | Shipped web button s typography; preserve registered font-face and metrics. |
| button | `type-button-xs` | `{"fontFamily":"Inter_600SemiBold","fontSize":"14px","lineHeight":"20px","fontWeight":600,"letterSpacing":"0px"}` | Shipped web button xs typography; preserve registered font-face and metrics. |
| header | `type-header-title-m` | `{"fontFamily":"Inter_600SemiBold","fontSize":"18px","lineHeight":"24px","fontWeight":600,"letterSpacing":"-0.018px"}` | Shipped web header title-m typography; preserve registered font-face and metrics. |
| header | `type-header-title-xs-subtle` | `{"fontFamily":"Inter_500Medium","fontSize":"14px","lineHeight":"20px","fontWeight":500,"letterSpacing":"0px"}` | Shipped web header title-xs-subtle typography; preserve registered font-face and metrics. |
| header | `type-header-title-l` | `{"fontFamily":"Inter_600SemiBold","fontSize":"24px","lineHeight":"32px","fontWeight":600,"letterSpacing":"-0.25px"}` | Shipped web header title-l typography; preserve registered font-face and metrics. |
| header | `type-header-title-xl` | `{"fontFamily":"Inter_600SemiBold","fontSize":"28px","lineHeight":"40px","fontWeight":600,"letterSpacing":"-0.75px"}` | Shipped web header title-xl typography; preserve registered font-face and metrics. |
| header | `type-header-body-m` | `{"fontFamily":"Inter_400Regular","fontSize":"16px","lineHeight":"24px","fontWeight":400,"letterSpacing":"0px"}` | Shipped web header body-m typography; preserve registered font-face and metrics. |
| header | `type-header-status-time` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"17px","lineHeight":"17px","fontWeight":600,"letterSpacing":"0px"}` | Header system clock: preserves the shipped clock size, line height and weight as one text role. |
| control | `type-control-label` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"20px","fontWeight":500,"letterSpacing":"0px"}` | Preserved host control label metrics; components inherit family unless explicitly set. |
| control | `type-control-caption` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"16px","fontWeight":500,"letterSpacing":"0px"}` | Preserved host control caption metrics; components inherit family unless explicitly set. |
| control | `type-control-seat-label` | `{"fontFamily":{"0":"Google Sans Flex","1":"system-ui","2":"sans-serif"},"fontSize":"8px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | Number on a compact seat-map cell in the Shopping booking flow. |
| divider | `type-divider-label` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"16px","fontWeight":400,"letterSpacing":"0px"}` | Preserved host divider label metrics; components inherit family unless explicitly set. |
| input | `type-input-text` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"20px","fontWeight":400,"letterSpacing":"0px"}` | Preserved input text typography. |
| input | `type-input-base` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"16px","lineHeight":"24px","fontWeight":400,"letterSpacing":"0px"}` | Preserved input base typography. |
| input | `type-input-caption` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"16px","fontWeight":400,"letterSpacing":"0px"}` | Preserved input caption typography. |
| input | `type-input-helper` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"20px","fontWeight":400,"letterSpacing":"0px"}` | Preserved input helper typography. |
| input | `type-input-key-digit` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"22px","lineHeight":"24px","fontWeight":400,"letterSpacing":"0px"}` | Preserved input key digit typography. |
| input | `type-input-key-letter` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"8px","lineHeight":"10px","fontWeight":400,"letterSpacing":"2px"}` | Preserved input key letter typography. |
| input | `type-input-pin-cell` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"24px","lineHeight":"40px","fontWeight":600,"letterSpacing":"0px"}` | PIN cell digits preserve the shipped 24/40 semibold metrics. |
| input | `type-input-form-digit` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"25px","lineHeight":"30px","fontWeight":400,"letterSpacing":"0px"}` | Digits on the Driver Care income and account number keypad. |
| dialog | `type-dialog-title` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"20px","lineHeight":"24px","fontWeight":600,"letterSpacing":"-0.1px"}` | Complete shipped dialog heading metrics. |
| sheet | `type-sheet-title` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"16px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | Default edge-sheet heading style; explicit caller text styles remain inherited compatibility overrides. |
| transfer | `type-transfer-destination-compact` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"11px","lineHeight":"16.5px","fontWeight":700,"letterSpacing":"0px"}` | Transfer destination compact label in transfer/search; preserves the original 1.5 line-height and inherited brand family. |
| transfer | `type-transfer-destination-hint` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"13px","lineHeight":"19.5px","fontWeight":600,"letterSpacing":"0px"}` | Transfer destination search hint in transfer/search; preserves the original 1.5 line-height and inherited brand family. |
| home | `type-home-membership-action` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"15px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | Preserves the VinClub membership CTA label. |
| home | `type-home-wallet-label` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"10px","lineHeight":"12px","fontWeight":400,"letterSpacing":"0px"}` | Preserves the compact caption above the membership wallet balance. |
| home | `type-home-wallet-balance` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"12px","lineHeight":"16px","fontWeight":600,"letterSpacing":"0px"}` | Membership wallet header balance, paired with its compact caption. |
| home | `type-home-reward-action` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"14px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | VinClub Home reward action label in a membership benefits layout. |
| home | `type-home-inline-action` | `{"fontFamily":{"0":"Inter","1":"system-ui","2":"sans-serif"},"fontSize":"13px","lineHeight":"24px","fontWeight":600,"letterSpacing":"0px"}` | VinClub Home inline action label in a membership benefits layout. |

**Primitive scales**

| Scale | Steps |
|---|---|
| `font.family` | inter · google-sans-flex · inter-regular · inter-medium · inter-semibold · inter-bold · google-sans-flex-regular · google-sans-flex-medium · google-sans-flex-semibold · google-sans-flex-bold · mono |
| `font.size` | 8 · 10 · 11 · 12 · 13 · 14 · 15 · 16 · 17 · 18 · 20 · 22 · 24 · 25 · 28 · 32 · 40 · 48 |
| `font.line-height` | 10 · 12 · 16 · 17 · 18 · 20 · 24 · 28 · 30 · 32 · 36 · 40 · 48 · 56 · 19-5 · 16-5 |
| `font.weight` | regular · medium · semibold · bold · extrabold |
| `font.letter-spacing` | normal · tightest · tighter · tight · compact · slight · native-title · key-letter · surface-caption · surface-dialog · earn-heading |

#### Radius · 54 semantic · 50 primitive

**card**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-card` | `radius.28` | `radius.28` | `radius.28` |
| `radius-card-compact` | `radius.16` | `radius.16` | `radius.16` |
| `radius-card-medium` | `radius.20` | `radius.20` | `radius.20` |
| `radius-card-tile` | `radius.18` | `radius.18` | `radius.18` |
| `radius-card-panel` | `radius.22` | `radius.22` | `radius.22` |
| `radius-card-feature` | `radius.24` | `radius.24` | `radius.24` |
| `radius-card-hero` | `radius.26` | `radius.26` | `radius.26` |
| `radius-card-expanded` | `radius.36` | `radius.36` | `radius.36` |
| `radius-card-thumbnail` | `radius.15` | `radius.15` | `radius.15` |
| `radius-card-highlight` | `radius.23` | `radius.23` | `radius.23` |

**sheet**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-sheet-wallet` | `radius.32` | `radius.32` | `radius.32` |
| `radius-sheet` | `radius.24` | `radius.24` | `radius.24` |
| `radius-sheet-detail` | `radius.30` | `radius.30` | `radius.30` |
| `radius-sheet-result` | `radius.34` | `radius.34` | `radius.34` |
| `radius-sheet-expanded` | `radius.36` | `radius.36` | `radius.36` |
| `radius-sheet-native` | `radius.40` | `radius.40` | `radius.40` |

**list**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-list-group` | `radius.14` | `radius.14` | `radius.14` |

**button**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-button-primary` | `radius.full` | `radius.full` | `radius.12` |
| `radius-button-secondary` | `radius.100` | `radius.100` | `radius.12` |

**chip**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-chip` | `radius.full` | `radius.full` | `radius.full` |
| `radius-chip-large` | `radius.40` | `radius.40` | `radius.40` |
| `radius-chip-wide` | `radius.30` | `radius.30` | `radius.30` |

**input**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-input` | `radius.12` | `radius.12` | `radius.12` |
| `radius-input-key` | `radius.8` | `radius.8` | `radius.8` |
| `radius-input-option` | `radius.16` | `radius.16` | `radius.16` |
| `radius-input-corner` | `radius.6` | `radius.6` | `radius.6` |
| `radius-input-corner-small` | `radius.4` | `radius.4` | `radius.4` |

**field**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-field` | `radius.14` | `radius.14` | `radius.14` |

**checkbox**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-checkbox` | `radius.8` | `radius.8` | `radius.8` |

**label**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-label` | `radius.6` | `radius.6` | `radius.6` |

**skeleton**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-skeleton-text` | `radius.12` | `radius.12` | `radius.12` |
| `radius-skeleton-rect` | `radius.12` | `radius.12` | `radius.12` |
| `radius-skeleton-card` | `radius.16` | `radius.16` | `radius.16` |

**tooltip**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-tooltip` | `radius.6` | `radius.6` | `radius.6` |
| `radius-tooltip-arrow-base` | `radius.4` | `radius.4` | `radius.4` |

**otp**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-otp-cell` | `radius.8` | `radius.8` | `radius.8` |

**progress**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-progress-mark` | `radius.2` | `radius.2` | `radius.2` |
| `radius-progress-track` | `radius.3` | `radius.3` | `radius.3` |

**keyboard**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-keyboard-key-compact` | `radius.5` | `radius.5` | `radius.5` |
| `radius-keyboard-key-raised` | `radius.7` | `radius.7` | `radius.7` |

**control**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-control-dense` | `radius.9` | `radius.9` | `radius.9` |
| `radius-control-option` | `radius.10` | `radius.10` | `radius.10` |
| `radius-control-search` | `radius.30` | `radius.30` | `radius.30` |
| `radius-control-round` | `radius.full` | `radius.full` | `radius.full` |

**action**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-action-tile` | `radius.18` | `radius.18` | `radius.18` |
| `radius-action-panel` | `radius.22` | `radius.22` | `radius.22` |
| `radius-action-feature` | `radius.24` | `radius.24` | `radius.24` |
| `radius-action-group` | `radius.32` | `radius.32` | `radius.32` |
| `radius-action-pill` | `radius.full` | `radius.full` | `radius.full` |

**indicator**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-indicator-round` | `radius.full` | `radius.full` | `radius.full` |

**badge**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-badge-compact` | `radius.3` | `radius.3` | `radius.3` |

**chart**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-chart-bar` | `radius.7` | `radius.7` | `radius.7` |

**media**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-media-round` | `radius.full` | `radius.full` | `radius.full` |

**round**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `radius-round` | `radius.full` | `radius.full` | `radius.full` |

**Primitive scales**

| Scale | Steps |
|---|---|
| `radius` | 0 · 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10 · 12 · 13 · 14 · 15 · 16 · 18 · 20 · 22 · 23 · 24 · 25 · 26 · 27 · 28 · 30 · 32 · 34 · 36 · 38 · 39 · 40 · 42 · 44 · 45 · 46 · 47 · 48 · 52 · 55 · 60 · 64 · 67 · 100 · 160 · 2-5 · 14-5 · 22-5 · full · 1-5 |

#### Size · 64 semantic · 98 primitive

| Role group | Token | Value | Role |
|---|---|---|---|
| touch | `size-touch-target` | `size.44` | Dimension for touch target. |
| icon | `size-icon-sm` | `size.16` | Dimension for icon sm. |
| icon | `size-icon-md` | `size.20` | Dimension for icon md. |
| icon | `size-icon-lg` | `size.24` | Dimension for icon lg. |
| icon | `size-icon-stroke-base` | `size.3` | Preserved icon stroke base dimension in Batch A controls. |
| icon | `size-icon-button-circle` | `size.36` | Preserved icon button circle dimension. |
| icon | `size-icon-xs` | `size.12` | Preserved icon xs dimension. |
| icon | `size-icon-button-focus-offset` | `size.2` | Preserved icon button focus offset dimension. |
| control | `size-control-sm` | `size.32` | Dimension for control sm. |
| control | `size-control-md` | `size.40` | Dimension for control md. |
| control | `size-control-lg` | `size.48` | Dimension for control lg. |
| avatar | `size-avatar` | `size.44` | Dimension for avatar. |
| avatar | `size-avatar-sm` | `size.24` | Preserved avatar sm dimension in Batch A controls. |
| avatar | `size-avatar-md` | `size.32` | Preserved avatar md dimension in Batch A controls. |
| avatar | `size-avatar-lg` | `size.40` | Preserved avatar lg dimension in Batch A controls. |
| avatar | `size-avatar-badge-sm` | `size.8` | Preserved avatar badge sm dimension in Batch A controls. |
| avatar | `size-avatar-badge-md` | `size.10` | Preserved avatar badge md dimension in Batch A controls. |
| avatar | `size-avatar-badge-lg` | `size.12` | Preserved avatar badge lg dimension in Batch A controls. |
| button | `size-button-icon-lg` | `size.22` | Shipped button icon lg dimension. |
| button | `size-button-stroke` | `size.2` | Shipped button stroke dimension. |
| button | `size-button-border-primary` | `size.0` · GSM `size.1` | Shipped button border primary dimension. |
| button | `size-button-border-secondary` | `size.0` | Shipped button border secondary dimension. |
| button | `size-button-backdrop-blur` | `size.0` · GSM `size.12` | Shipped button backdrop blur dimension. |
| focus | `size-focus-ring` | `size.2` | Shipped focus ring dimension. |
| focus | `size-focus-offset` | `size.3` | Shipped focus offset dimension. |
| status | `size-status-signal-width` | `size.17` | Shipped status signal width dimension. |
| status | `size-status-glyph-height` | `size.12` | Shipped status glyph height dimension. |
| status | `size-status-wifi-width` | `size.16` | Shipped status wifi width dimension. |
| status | `size-status-battery-width` | `size.22` | Shipped status battery width dimension. |
| status | `size-status-battery-height` | `size.11` | Shipped status battery height dimension. |
| status | `size-status-battery-cap-width` | `size.1` | Shipped status battery cap width dimension. |
| status | `size-status-battery-cap-height` | `size.4` | Shipped status battery cap height dimension. |
| status | `size-status-battery-stroke` | `size.1` | Shipped status battery stroke dimension. |
| status | `size-status-time-font` | `size.17` | Status time font size and compact line height. |
| status | `size-status-battery-radius` | `size.3` | Status battery outline corner radius; decorative geometry outside the control radius scale. |
| home | `size-home-indicator-width` | `size.139` | Shipped home indicator width dimension. |
| home | `size-home-indicator-height` | `size.5` | Shipped home indicator height dimension. |
| home | `size-home-indicator-frame` | `size.21` | Shipped home indicator frame dimension. |
| selection | `size-selection` | `size.24` | Preserved selection dimension in Batch A controls. |
| selection | `size-selection-stroke` | `size.1` | Preserved selection stroke dimension in Batch A controls. |
| selection | `size-selection-glyph` | `size.16` | Preserved selection glyph dimension in Batch A controls. |
| toggle | `size-toggle-track` | `size.39` | Preserved toggle track dimension in Batch A controls. |
| toggle | `size-toggle-thumb` | `size.20` | Preserved toggle thumb dimension in Batch A controls. |
| text | `size-text-button-lg` | `size.24` | Preserved text button lg dimension in Batch A controls. |
| text | `size-text-button-sm` | `size.20` | Preserved text button sm dimension in Batch A controls. |
| chip | `size-chip-sm` | `size.28` | Preserved chip sm dimension in Batch A controls. |
| chip | `size-chip-md` | `size.36` | Preserved chip md dimension in Batch A controls. |
| chip | `size-chip-close` | `size.14` | Preserved chip close dimension in Batch A controls. |
| badge | `size-badge` | `size.22` | Preserved badge dimension in Batch A controls. |
| badge | `size-badge-dot` | `size.6` | Preserved badge dot dimension in Batch A controls. |
| badge | `size-badge-indicator` | `size.16` | Preserved badge indicator dimension in Batch A controls. |
| badge | `size-badge-indicator-dot` | `size.8` | Preserved badge indicator dot dimension in Batch A controls. |
| divider | `size-divider-stroke` | `size.1` | Preserved divider stroke dimension in Batch A controls. |
| divider | `size-divider-block` | `size.4` | Preserved divider block dimension in Batch A controls. |
| caret | `size-caret-stroke-base` | `size.3` | Preserved caret stroke base dimension in Batch A controls. |
| skeleton | `size-skeleton-text` | `size.12` | Preserved skeleton text dimension in Batch A controls. |
| tooltip | `size-tooltip-arrow` | `size.10` | Preserved tooltip arrow dimension in Batch A controls. |
| tooltip | `size-tooltip-preview-max` | `size.349` | Preserved tooltip preview max dimension in Batch A controls. |
| tooltip | `size-tooltip-preview-top` | `size.120` | Preserved tooltip preview top dimension in Batch A controls. |
| tooltip | `size-tooltip-preview-right` | `size.220` | Preserved tooltip preview right dimension in Batch A controls. |
| tooltip | `size-tooltip-preview-offset` | `size.100` | Preserved tooltip preview offset dimension in Batch A controls. |
| clear | `size-clear-focus-offset` | `size.4` | Preserved clear focus offset dimension. |
| wheel | `size-wheel-row` | `size.24` | Date wheel picker row height (Figma _Use system 5153:31812). |
| wheel | `size-wheel-height` | `size.120` | Date wheel picker viewport: five rows (Figma _Use system). |

**Primitive scales**

| Scale | Steps |
|---|---|
| `size` | 0 · 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 10 · 11 · 12 · 14 · 15 · 16 · 17 · 18 · 19 · 20 · 21 · 22 · 24 · 25 · 26 · 28 · 30 · 32 · 33 · 34 · 36 · 37 · 38 · 39 · 40 · 42 · 44 · 45 · 46 · 48 · 50 · 52 · 54 · 55 · 56 · 58 · 60 · 64 · 66 · 72 · 80 · 84 · 86 · 92 · 96 · 100 · 104 · 112 · 116 · 120 · 122 · 125 · 128 · 134 · 139 · 140 · 144 · 148 · 150 · 160 · 162 · 180 · 188 · 190 · 200 · 210 · 218 · 220 · 232 · 240 · 256 · 276 · 280 · 288 · 290 · 300 · 315 · 320 · 349 · 360 · 384 · 390 · 450 · 480 · 790 · 800 · 844 · 1200 · 1440 |

#### Shadow · Elevation · 49 semantic · 0 primitive

**border**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-border` | `{"color":"#0000004d","offsetX":"0px","offsetY":"1px","blur":"0px","spread":"0px"}` | `{"color":"#0000004d","offsetX":"0px","offsetY":"1px","blur":"0px","spread":"0px"}` | `{"color":"#0000004d","offsetX":"0px","offsetY":"1px","blur":"0px","spread":"0px"}` |
| `elevation-border` | `shadow.border` | `shadow.border` | `shadow.border` |

**subtle**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-subtle` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"4px","spread":"0px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"4px","spread":"0px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"4px","spread":"0px"}` |
| `elevation-subtle` | `shadow.subtle` | `shadow.subtle` | `shadow.subtle` |

**card**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-card` | `{"color":"#00000033","offsetX":"0px","offsetY":"2px","blur":"10px","spread":"0px"}` | `{"color":"#00000033","offsetX":"0px","offsetY":"2px","blur":"10px","spread":"0px"}` | `{"color":"#00000033","offsetX":"0px","offsetY":"2px","blur":"10px","spread":"0px"}` |
| `elevation-card` | `shadow.card` | `shadow.card` | `shadow.card` |

**sheet**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-sheet` | `{"color":"#00000026","offsetX":"0px","offsetY":"0px","blur":"40px","spread":"0px"}` | `{"color":"#00000026","offsetX":"0px","offsetY":"0px","blur":"40px","spread":"0px"}` | `{"color":"#00000026","offsetX":"0px","offsetY":"0px","blur":"40px","spread":"0px"}` |
| `elevation-sheet` | `shadow.sheet` | `shadow.sheet` | `shadow.sheet` |

**button**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-button-drop-flat` | `{"color":"#00000008","offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px"}` | `{"color":"#00000008","offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px"}` | `{"color":"#00000008","offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px"}` |
| `shadow-button-drop-gsm` | `{"color":"#00000008","offsetX":"0px","offsetY":"1px","blur":"1px","spread":"-0.5px"}` | `{"color":"#00000008","offsetX":"0px","offsetY":"1px","blur":"1px","spread":"-0.5px"}` | `{"color":"#00000008","offsetX":"0px","offsetY":"1px","blur":"1px","spread":"-0.5px"}` |
| `shadow-button-inner-flat` | `{"color":"#ffffff1f","offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px"}` | `{"color":"#ffffff1f","offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px"}` | `{"color":"#ffffff1f","offsetX":"0px","offsetY":"0px","blur":"0px","spread":"0px"}` |
| `shadow-button-inner-gsm` | `{"color":"#ffffff1f","offsetX":"0px","offsetY":"3px","blur":"3px","spread":"0px"}` | `{"color":"#ffffff1f","offsetX":"0px","offsetY":"3px","blur":"3px","spread":"0px"}` | `{"color":"#ffffff1f","offsetX":"0px","offsetY":"3px","blur":"3px","spread":"0px"}` |
| `elevation-button-drop` | `shadow.button-drop-flat` | `shadow.button-drop-flat` | `shadow.button-drop-gsm` |
| `elevation-button-inner` | `shadow.button-inner-flat` | `shadow.button-inner-flat` | `shadow.button-inner-gsm` |

**dialog**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-dialog-ambient` | `{"color":"#0000001a","offsetX":"0px","offsetY":"20px","blur":"25px","spread":"-5px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"20px","blur":"25px","spread":"-5px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"20px","blur":"25px","spread":"-5px"}` |
| `shadow-dialog-contact` | `{"color":"#0000001a","offsetX":"0px","offsetY":"8px","blur":"10px","spread":"-6px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"8px","blur":"10px","spread":"-6px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"8px","blur":"10px","spread":"-6px"}` |
| `shadow-dialog` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"20px","blur":"25px","spread":"-5px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"8px","blur":"10px","spread":"-6px"}}` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"20px","blur":"25px","spread":"-5px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"8px","blur":"10px","spread":"-6px"}}` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"20px","blur":"25px","spread":"-5px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"8px","blur":"10px","spread":"-6px"}}` |
| `elevation-dialog` | `shadow.dialog` | `shadow.dialog` | `shadow.dialog` |

**edge**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-edge-sheet-ambient` | `{"color":"#0000001a","offsetX":"0px","offsetY":"10px","blur":"15px","spread":"-3px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"10px","blur":"15px","spread":"-3px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"10px","blur":"15px","spread":"-3px"}` |
| `shadow-edge-sheet-contact` | `{"color":"#0000001a","offsetX":"0px","offsetY":"4px","blur":"6px","spread":"-4px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"4px","blur":"6px","spread":"-4px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"4px","blur":"6px","spread":"-4px"}` |
| `shadow-edge-sheet` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"10px","blur":"15px","spread":"-3px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"4px","blur":"6px","spread":"-4px"}}` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"10px","blur":"15px","spread":"-3px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"4px","blur":"6px","spread":"-4px"}}` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"10px","blur":"15px","spread":"-3px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"4px","blur":"6px","spread":"-4px"}}` |
| `elevation-edge-sheet` | `shadow.edge-sheet` | `shadow.edge-sheet` | `shadow.edge-sheet` |

**small**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-small-ambient` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px"}` |
| `shadow-small-contact` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"-1px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"-1px"}` | `{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"-1px"}` |
| `shadow-small` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"-1px"}}` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"-1px"}}` | `{"0":{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"3px","spread":"0px"},"1":{"color":"#0000001a","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"-1px"}}` |
| `elevation-small` | `shadow.small` | `shadow.small` | `shadow.small` |

**raised**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-raised-thumb` | `{"color":"#00000026","offsetX":"0px","offsetY":"2px","blur":"4px","spread":"0px"}` | `{"color":"#00000026","offsetX":"0px","offsetY":"2px","blur":"4px","spread":"0px"}` | `{"color":"#00000026","offsetX":"0px","offsetY":"2px","blur":"4px","spread":"0px"}` |

**fixed**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-fixed-bottom-club` | `{"color":"rgba(0,0,0,0.05)","offsetX":"0px","offsetY":"-4px","blur":"12px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.05)","offsetX":"0px","offsetY":"-4px","blur":"12px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.05)","offsetX":"0px","offsetY":"-4px","blur":"12px","spread":"0px"}` |

**loan**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-loan-stack-base` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"5px","blur":"13px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"5px","blur":"13px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"5px","blur":"13px","spread":"0px"}` |
| `shadow-loan-stack-top` | `{"color":"rgba(0,0,0,0.05)","offsetX":"0px","offsetY":"2px","blur":"6px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.05)","offsetX":"0px","offsetY":"2px","blur":"6px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.05)","offsetX":"0px","offsetY":"2px","blur":"6px","spread":"0px"}` |
| `elevation-loan-stack-base` | `shadow.loan-stack-base` | `shadow.loan-stack-base` | `shadow.loan-stack-base` |
| `elevation-loan-stack-top` | `shadow.loan-stack-top` | `shadow.loan-stack-top` | `shadow.loan-stack-top` |

**earn**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-earn-account` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"5px","blur":"30px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"5px","blur":"30px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"5px","blur":"30px","spread":"0px"}` |
| `elevation-earn-account` | `shadow.earn-account` | `shadow.earn-account` | `shadow.earn-account` |

**biometric**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-biometric-prompt` | `{"color":"#0000004d","offsetX":"0px","offsetY":"20px","blur":"50px","spread":"0px"}` | `{"color":"#0000004d","offsetX":"0px","offsetY":"20px","blur":"50px","spread":"0px"}` | `{"color":"#0000004d","offsetX":"0px","offsetY":"20px","blur":"50px","spread":"0px"}` |
| `elevation-biometric-prompt` | `shadow.biometric-prompt` | `shadow.biometric-prompt` | `shadow.biometric-prompt` |

**offer**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-offer-step-shade` | `{"color":"rgba(0,0,0,0.25)","offsetX":"0px","offsetY":"-2px","blur":"2px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.25)","offsetX":"0px","offsetY":"-2px","blur":"2px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.25)","offsetX":"0px","offsetY":"-2px","blur":"2px","spread":"0px"}` |
| `shadow-offer-step-glint` | `{"color":"#ffffff","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"0px"}` | `{"color":"#ffffff","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"0px"}` | `{"color":"#ffffff","offsetX":"0px","offsetY":"1px","blur":"2px","spread":"0px"}` |
| `shadow-offer-step-cast` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"2px","blur":"24px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"2px","blur":"24px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.08)","offsetX":"0px","offsetY":"2px","blur":"24px","spread":"0px"}` |
| `elevation-offer-step-shade` | `shadow.offer-step-shade` | `shadow.offer-step-shade` | `shadow.offer-step-shade` |
| `elevation-offer-step-glint` | `shadow.offer-step-glint` | `shadow.offer-step-glint` | `shadow.offer-step-glint` |
| `elevation-offer-step-cast` | `shadow.offer-step-cast` | `shadow.offer-step-cast` | `shadow.offer-step-cast` |

**preview**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-preview-device` | `{"color":"rgba(0,0,0,0.25)","offsetX":"0px","offsetY":"30px","blur":"60px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.25)","offsetX":"0px","offsetY":"30px","blur":"60px","spread":"0px"}` | `{"color":"rgba(0,0,0,0.25)","offsetX":"0px","offsetY":"30px","blur":"60px","spread":"0px"}` |
| `elevation-preview-device` | `shadow.preview-device` | `shadow.preview-device` | `shadow.preview-device` |

**authen**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `shadow-authen-usp-ambient` | `{"color":"#a8a8a81f","offsetX":"0px","offsetY":"8px","blur":"40px","spread":"0px"}` | `{"color":"#a8a8a81f","offsetX":"0px","offsetY":"8px","blur":"40px","spread":"0px"}` | `{"color":"#a8a8a81f","offsetX":"0px","offsetY":"8px","blur":"40px","spread":"0px"}` |
| `shadow-authen-usp-contact` | `{"color":"#0000000a","offsetX":"0px","offsetY":"2px","blur":"40px","spread":"0px"}` | `{"color":"#0000000a","offsetX":"0px","offsetY":"2px","blur":"40px","spread":"0px"}` | `{"color":"#0000000a","offsetX":"0px","offsetY":"2px","blur":"40px","spread":"0px"}` |
| `shadow-authen-usp` | `{"0":{"color":"#a8a8a81f","offsetX":"0px","offsetY":"8px","blur":"40px","spread":"0px"},"1":{"color":"#0000000a","offsetX":"0px","offsetY":"2px","blur":"40px","spread":"0px"}}` | `{"0":{"color":"#a8a8a81f","offsetX":"0px","offsetY":"8px","blur":"40px","spread":"0px"},"1":{"color":"#0000000a","offsetX":"0px","offsetY":"2px","blur":"40px","spread":"0px"}}` | `{"0":{"color":"#a8a8a81f","offsetX":"0px","offsetY":"8px","blur":"40px","spread":"0px"},"1":{"color":"#0000000a","offsetX":"0px","offsetY":"2px","blur":"40px","spread":"0px"}}` |
| `elevation-authen-usp` | `shadow.authen-usp` | `shadow.authen-usp` | `shadow.authen-usp` |

**glass**

| Token | VSP Light | VSP Dark | GreenSM |
|---|---|---|---|
| `elevation-glass` | `shadow.sheet` | `shadow.sheet` | `shadow.sheet` |

#### Layout · 36 semantic · 0 primitive

| Role group | Token | Value | Role |
|---|---|---|---|
| screen | `layout-screen-width` | `size.390` | Reference screen width. |
| inset | `layout-inset` | `space.22` | Reference inset. |
| status | `layout-status-bar` | `size.54` | Reference status bar. |
| nav | `layout-nav-bar` | `size.56` | Reference nav bar. |
| tab | `layout-tab-bar` | `size.64` | Reference tab bar. |
| home | `layout-home-indicator` | `size.34` | Reference home indicator. |
| clearance | `layout-clearance-tabbar` | `calc(64px + 34px + 24px)` | Reserved clearance for the tab bar, home indicator and content breathing room. |
| clearance | `layout-clearance-glass-navigation` | `calc(66px + 16px + 16px + 34px)` | Glass Bar including both menu insets and the home indicator. Used by the driver-home sheet. |
| clearance | `layout-clearance-glass-navigation-content` | `calc(calc(66px + 16px + 16px + 34px) + 8px)` | Space for a Glass Bar and its home indicator, with a gap after the last scroll item. |
| clearance | `layout-clearance-action` | `calc(48px + 12px + 34px + 6px)` | One fixed action with its top inset, home indicator and compact gap after list content. |
| clearance | `layout-clearance-action-spacious` | `calc(48px + 12px + 34px + 24px)` | One fixed action with a section gap after scroll content, as in cash-loan external Screen. |
| clearance | `layout-clearance-stacked-actions` | `calc(calc(48px + 12px + 34px + 6px) + 48px + 12px)` | Two full-size actions with the action gap, the footer insets and room after the final list item. |
| clearance | `layout-clearance-home-gold` | `size.232` | Scroll clearance of the gold membership wallet below its card stack. |
| clearance | `layout-clearance-home-discovery` | `size.360` | Home discovery sheet reserve in the expanded shader wallet. |
| clearance | `layout-clearance-home-discovery-compact` | `calc(232px + 16px)` | Compact gold-stage discovery reserve with the sheet content inset. |
| clearance | `layout-clearance-home-news` | `calc(360px + 20px)` | Discovery sheet reserve below the final Home news item. |
| clearance | `layout-clearance-contract-signing` | `size.280` | Bottom area of the reserve-loan contract, occupied by the scroll shortcut, consent copy, signing action and home indicator. |
| clearance | `layout-clearance-loan-onboarding` | `size.220` | Room for the fixed loan introduction and consent actions at the bottom of the onboarding screen. |
| clearance | `layout-clearance-loan-form-header` | `calc(54px + 56px + 72px + 12px)` | Sticky status, navigation and loan progress header with the section anchor gap. |
| clearance | `layout-clearance-loan-form-error` | `calc(calc(54px + 56px + 72px + 12px) + 48px)` | Additional room above the first invalid loan field. |
| clearance | `layout-clearance-loan-number-pad` | `calc(40px + 24px + 50px + 50px + 50px + 50px + 6px + 6px + 6px + calc(34px + 40px))` | Driver Care income keypad including the Done bar, four keypad rows and bottom inset. |
| clearance | `layout-clearance-loan-contract` | `size.240` | Reserve for the contract consent block and fixed signature action. |
| clearance | `layout-clearance-loan-payment` | `size.190` | Fixed loan action with the instalment summary displayed above it. |
| clearance | `layout-clearance-form-keypad-home` | `calc(34px + 40px)` | Space under the last number-key row, including the home indicator. |
| glass | `layout-glass-bar` | `size.66` | Height of the navigation pill in the shipped Glass Bar. |
| carousel | `layout-carousel-portrait-width` | `size.218` | Width of a portrait membership card in the horizontal Home carousel. |
| review | `layout-review-canvas-width` | `size.1200` | Maximum content width in the desktop review panel. |
| review | `layout-review-canvas-wide` | `size.1440` | Maximum content width in the multi-preview desktop gallery. |
| qr | `layout-qr-camera-square` | `size.300` | Square camera viewfinder and overlaid permission panel on the wallet QR scanner. |
| feed | `layout-feed-thumbnail-width` | `size.96` | Width reserved for the side-by-side experience card photo in the Home feed. |
| wallet | `layout-wallet-card-strip` | `size.38` | Collapsed card strip height used to vertically align wallet card controls. |
| empty | `layout-empty-inset` | `size.0` | Zero-length fallback when a system inset or measured footer has no extent. |
| rank | `layout-rank-gem-width` | `size.104` | Width of the rank gem and score at the right edge of the Driver Care header. |
| loan | `layout-loan-stepper` | `size.72` | Height of the three-step loan application progress header. |
| text | `layout-text-keyboard` | `size.315` | Height reserved by the sourced alphabetic iOS keyboard in transaction search, transfer notes and VAS forms. |
| phone | `layout-phone-preview-height` | `size.844` | Logical display height of the 390 × 844 VinPay scanner preview frame. |

#### Motion · 17 semantic · 31 primitive

| Role group | Token | Value | Role |
|---|---|---|---|
| button | `motion-button-press-duration` | `duration.150` | Existing button pressed-surface transition duration. |
| button | `motion-button-spin-duration` | `duration.1000` | Existing loading spinner rotation duration. |
| button | `motion-button-press-easing` | `easing.ease-out` | Existing button pressed-surface ease-out curve. |
| button | `motion-button-spin-easing` | `easing.linear` | Existing linear loading spinner rotation. |
| toggle | `motion-toggle-duration` | `duration.200` | Preserved toggle duration. |
| toggle | `motion-toggle-easing` | `easing.ease-in-out` | Preserved toggle easing. |
| skeleton | `motion-skeleton-duration` | `duration.2000` | Preserved skeleton duration. |
| skeleton | `motion-skeleton-easing` | `easing.pulse` | Preserved skeleton easing. |
| control | `motion-control-duration` | `duration.150` | Preserved control duration. |
| control | `motion-control-easing` | `easing.standard` | Preserved control easing. |
| tooltip | `motion-tooltip-easing` | `easing.ease` | Existing tooltip animation ease curve. |
| input | `motion-input-control-duration` | `duration.150` | Preserved input animation duration. |
| input | `motion-input-quick-duration` | `duration.100` | Preserved input animation duration. |
| input | `motion-input-tab-duration` | `duration.200` | Preserved input animation duration. |
| input | `motion-input-segment-duration` | `duration.320` | Preserved segment thumb motion. |
| input | `motion-input-segment-easing` | `easing.segment` | Preserved segment thumb motion. |
| input | `motion-input-segment-label-duration` | `duration.180` | Funding header segment label color transition. |

**Primitive scales**

| Scale | Steps |
|---|---|
| `duration` | 100 · 150 · 180 · 200 · 210 · 220 · 260 · 300 · 320 · 500 · 700 · 1000 · 1100 · 2000 · 2200 · 3000 · 3300 · 5200 |
| `easing` | ease-out · linear · ease-in-out · pulse · standard · ease · segment · sheet-snap · glass-thumb · product-bill-print · product-digit-enter · product-resize · rest-pig |

<!-- GENERATED:tokens:end -->

---

## 4. Components

### 4.1 Component list

Every component, by Figma group: tier, purpose, what it is built from, who uses it, and its architecture status.

<!-- GENERATED:components:start -->

Generated from every `spec.json` and the code by `npm run ds:ontology`; do not edit between the markers. Column **Architecture** = checks passed out of 13 (§9); a component is to standard only at 13/13.

99 components · 26 base · 73 composite · 49 pass every architecture check.

Base = smallest element with behaviour, built only from tokens. Composite = fixed composition of base components (column "Built from").

#### Actions

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `button` | base | Trigger one user action with consistent intent, size and busy feedback. | — | 8 | 29 | 13/13 |
| `text-button` | base | Trigger a lightweight inline action. | — | 10 | 21 | 13/13 |
| `icon-button` | base | Trigger an action represented by one icon. | `button`, `icons-solid` | 1 | 9 | 13/13 |
| `button-group` | composite | Arrange primary and secondary actions and stack them when labels do not fit. | `button` | 0 | 0 | 13/13 |
| `fixed-bottom` | composite | Anchor caller-provided action content to the bottom of a screen. | `button`, `text-button` | 0 | 4 | 13/13 |
| `glass-bar` | composite | Navigate between tabs using the existing glass navigation material. | — | 0 | 0 | 13/13 |

#### Forms

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `text-field` | composite | Enter a labeled value with clear, helper and error feedback. | `clear-icon`, `input-caret` | 0 | 19 | 13/13 |
| `special-text-field` | composite | Enter formatted currency, phone or card digits in the existing amount view. | — | 0 | 0 | 13/13 |
| `text-area` | composite | Enter multiline text with optional helper and character count. | `input-caret` | 0 | 0 | 13/13 |
| `search-bar` | composite | Enter and clear a search query. | `clear-icon`, `icon`, `icon-button`, `input-caret` | 0 | 6 | 13/13 |
| `dropdown` | composite | Choose an option from a labeled dropdown field. | `icon` | 0 | 1 | 13/13 |
| `date-field` | composite | Enter a date through the native date picker. | `icon` | 0 | 0 | 13/13 |
| `date-wheel` | composite | Pick a date/time by scrolling columns. Figma _Use system 5153:31812 (hour/day/month/year). | — | 0 | 0 | 13/13 |
| `pin-input` | composite | Enter numeric PIN or OTP digits with the existing cell navigation. | — | 0 | 5 | 13/13 |
| `otp-phone` | base | Emphasize the destination phone within OTP instructions. | — | 0 | 1 | 13/13 |
| `keypad-ios` | composite | Enter numeric digits through the shared iOS keypad. | `icon`, `text-button` | 0 | 5 | 13/13 |
| `keyboard` | composite | Enter digits on the payment keypad or use the system text keyboard for search and payment notes. | `icon` | 0 | 7 | 13/13 |
| `input` | base | Render a native single-line form control. | — | 1 | 3 | 13/13 |

#### Selections

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `checkbox` | base | Select an independent option or a mixed group. | — | 1 | 1 | 12/13 |
| `radio` | base | Select an option from a mutually exclusive group. | — | 0 | 6 | 13/13 |
| `toggle` | base | Switch one setting on or off. | — | 0 | 4 | 13/13 |
| `chip` | base | Select or dismiss a compact filter. | — | 0 | 3 | 13/13 |
| `select-box` | composite | Toggle a card-shaped option with caller-owned content. | — | 0 | 0 | 13/13 |
| `amount-option` | composite | Pick one fixed denomination or package from a grid; selected = strong blue outline and corner check, distinct from the black-outlined payment source card. | — | 0 | 1 | 13/13 |

#### Navigation

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `tab` | composite | Switch controlled standard/compact underline tabs or secondary pills using the core payment presentation. | — | 0 | 7 | 12/13 |
| `segment-tab` | base | Switch between existing controlled segmented options. | — | 0 | 0 | 13/13 |
| `header` | composite | Present status, navigation, expanded title, optional search and tabs at the top of a screen. | `text-button` | 0 | 14 | 12/13 |
| `stepper` | composite | Show read-only progress through a sequence of steps. | — | 0 | 0 | 13/13 |

#### Feedback

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `feedback-state` | composite | Present block or screen feedback with artwork, copy and an optional action. | `button`, `text`, `text-button` | 0 | 13 | 13/13 |
| `toast-bar` | composite | Present a compact status message with optional action and dismiss control. | `icons-solid`, `text-button` | 0 | 6 | 13/13 |
| `inform-message` | composite | Present contextual information and an optional inline action. | `text-button` | 0 | 0 | 13/13 |
| `empty-visual` | composite | Display decorative artwork selected by semantic empty-state kind. | — | 0 | 1 | 13/13 |

#### Modals

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `dialog` | composite | Present a modal decision with optional icon or image and an action group. | `slot-popup` | 0 | 6 | 13/13 |
| `slot-popup` | base | Semantic glyph for the Dialog icon slot. Figma [VSP] Slot Popup 4451:494. | — | 1 | 0 | 13/13 |
| `tooltip` | base | Explain a focused or hovered trigger without changing the flow. | `preview-context` | 1 | 2 | 13/13 |
| `bottom-sheet` | composite | Present bottom-anchored modal content with optional header, footer and home indicator. | — | 0 | 0 | 13/13 |
| `sheet` | composite | Compose the existing Radix edge sheet primitives. | `icon` | 0 | 0 | 13/13 |

#### Indicator

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `badge` | base | Communicate passive status with Badge or compact label, number and dot BadgeIndicator. | — | 1 | 7 | 13/13 |
| `label` | base | Display a compact status with a smooth background. | — | 0 | 0 | 13/13 |
| `avatar` | base | Identify a person with an image or fallback. | — | 0 | 7 | 13/13 |

#### Interface elements

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `terms` | composite | Render the existing terms text and optional controlled checkbox. | `checkbox` | 0 | 2 | 13/13 |
| `item-list` | composite | Present labeled rows with optional prefixes, metadata and trailing actions. | `icon` | 0 | 24 | 13/13 |
| `section` | composite | Group a titled section with an optional trailing action and directional content. | `text`, `text-button` | 0 | 4 | 13/13 |
| `card` | composite | Group related content and optional media, heading and actions on a surface. | `text` | 0 | 4 | 13/13 |

#### Support

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `skeleton` | base | Represent content that is still loading. | — | 2 | 7 | 13/13 |
| `image-frame` | composite | Display an image with existing aspect, loading, fallback and error states. | `icon` | 0 | 14 | 10/13 |
| `qr-graphic` | composite | Render a supplied QR payload or the shipped camera finder and its labelled controls. | — | 0 | 1 | 13/13 |
| `divider` | base | Separate adjacent content groups with an optional label. | — | 1 | 5 | 13/13 |
| `clear-icon` | base | Draw the approved solid field-clear glyph. | — | 2 | 0 | 13/13 |

#### Core payment product components

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `bank-link-content` | composite | Render the existing automatic-link benefits, bank OTP steps, mismatch recovery and linked-account summary. | `icon` | 0 | 1 | 8/13 |
| `bank-logo` | composite | Render the existing issuer SVG or bank glyph with the original VietinBank rotation. | `icon`, `icons-solid` | 0 | 8 | 13/13 |
| `funding-summary` | composite | Render the wallet balance and optional yield row with an on/off action button. | `button`, `text-button` | 0 | 1 | 12/13 |
| `icon` | base | Render an existing Hugeicons glyph or approved path artwork. | `icons-navigation`, `icons-solid` | 20 | 16 | 10/13 |
| `linked-account-card` | composite | Render the existing issuer shader account card and bank-link scope. | `icon` | 0 | 2 | 9/13 |
| `linked-bank-picker` | composite | Render the existing search, popular bank grid, other-bank rows and feedback. | — | 0 | 1 | 8/13 |
| `pay-bill` | composite | Display the payment breakdown, optional total and optional details action. | `divider`, `skeleton`, `text-button` | 0 | 2 | 13/13 |
| `payment-amount` | composite | Render the shipped payment amount field with inline label, fitted digits, unit, caret and existing input behavior. | — | 0 | 4 | 13/13 |
| `payment-note` | composite | Open the payment note editor and display its saved text or placeholder. | — | 0 | 2 | 12/13 |
| `payment-sources` | composite | Display selectable funding sources, an optional full-list action and an add-link action. | `icons-solid`, `text-button` | 0 | 2 | 13/13 |
| `preview-context` | composite | Expose the existing read-only preview context and hook without rendering DOM. | — | 1 | 2 | 8/13 |
| `screen` | composite | Arrange the screen header, scrollable content, footer and navigation clearance. | — | 0 | 1 | 10/13 |
| `service-artwork` | composite | Render the existing paired VSP/GSM service images selected by the existing name aliases. | — | 0 | 1 | 9/13 |
| `service-grid` | composite | Render the existing host-styled service grid and payment count. | `badge` | 0 | 1 | 11/13 |
| `service-icon` | composite | Render the existing host-styled decorative service glyph. | — | 0 | 3 | 9/13 |
| `visual-artwork` | composite | Render the existing approved illustration or empty-state asset and its available GSM counterpart. | — | 0 | 1 | 9/13 |

#### Parked (not used by core payment, not in Figma DLS)

| Component | Tier | Purpose | Built from | Used by (components) | Core payment files | Architecture |
|---|---|---|---|---|---|---|
| `breadcrumb` | composite | Compose the current breadcrumb navigation primitives. | `icon` | 0 | 0 | 9/13 |
| `calendar` | composite | Choose dates with the existing DayPicker modes and slots. | `button`, `icon` | 0 | 0 | 9/13 |
| `chart` | composite | Render the existing Recharts container, configured colors, tooltip and legend. | — | 0 | 0 | 7/13 |
| `command` | composite | Render the existing cmdk command primitives and Radix dialog composition. | `icon` | 0 | 0 | 8/13 |
| `dropdown-menu` | composite | Compose the existing Radix action menu primitives. | `icon` | 0 | 0 | 9/13 |
| `earn-benefits` | composite | Render the existing rank artwork, benefit summary and controlled benefit sheet. | `button`, `icon`, `sheet-header` | 0 | 0 | 9/13 |
| `earn-pig` | composite | Render the shipped pig and three staggered falling coin images. | — | 0 | 0 | 9/13 |
| `figma-embed` | composite | Render the existing Figma embed URL in its iframe. | — | 0 | 0 | 7/13 |
| `glass-surface` | composite | Apply the existing Home lens material to a content surface. | — | 0 | 0 | 9/13 |
| `history-transaction-row` | composite | Render the existing wallet transaction row with status badge, amount and supplied artwork. | — | 0 | 0 | 9/13 |
| `icons-home` | base | Expose the existing home SVG glyph set. | — | 0 | 0 | 10/13 |
| `icons-navigation` | base | Expose the existing cached navigation stroke and solid artwork. | — | 1 | 0 | 9/13 |
| `icons-solid` | base | Expose the existing cached solid and outline icon geometry. | — | 5 | 0 | 9/13 |
| `input-caret` | base | Show an inert preview caret aligned with input text. | — | 3 | 0 | 10/13 |
| `liquid-glass-gl` | base | Liquid glass material drawn in WebGL2 behind a host element: bends and frosts what lies behind it. Vendored from liquid-glass (MIT). | — | 0 | 0 | 6/13 |
| `onboarding` | composite | Compose the existing Header and screen-sized FeedbackState. | — | 0 | 0 | 7/13 |
| `payment-parts` | composite | Preserve the earlier import path for PaymentNoteAction, MethodCards and PayBill. Each export delegates to the corresponding DLS component. | — | 0 | 0 | 8/13 |
| `popover` | composite | Show contextual content anchored to a trigger. | — | 0 | 0 | 10/13 |
| `receipt-header` | composite | Render the cached receipt texture, foil, Header and existing VinPay marks. | — | 0 | 0 | 9/13 |
| `receipt-status` | composite | Render the existing status glyph, supplied receipt title and amount. | `icon`, `text` | 0 | 0 | 9/13 |
| `scroll-area` | composite | Provide the existing Radix scroll viewport and scrollbar. | — | 0 | 0 | 9/13 |
| `select` | composite | Choose a value through the existing Radix select primitives. | `icon` | 0 | 0 | 9/13 |
| `separator` | base | Provide a decorative or semantic content boundary. | — | 1 | 0 | 10/13 |
| `sheet-header` | composite | Group an edge-sheet heading or show a sheet grabber and navigation. | `text` | 1 | 0 | 12/13 |
| `sidebar` | composite | Render the existing responsive controlled or uncontrolled sidebar and its menu primitives. | `button`, `icon`, `input`, `separator`, `skeleton`, `tooltip` | 0 | 0 | 7/13 |
| `sonner` | composite | Configure the existing Sonner toast host and status artwork. | `icon` | 0 | 0 | 9/13 |
| `table` | composite | Compose the existing data table primitives. | — | 0 | 0 | 10/13 |
| `tabs` | composite | Compose the existing Radix tabs and list variants. | — | 0 | 0 | 10/13 |
| `template-form` | composite | Compose the existing form Screen, Header, content and bottom actions. | — | 0 | 0 | 8/13 |
| `template-result` | composite | Compose the existing receipt Screen, status, detail rows and bottom actions. | `text` | 0 | 0 | 8/13 |
| `text` | base | Render the existing polymorphic text element with its named typography and color. | — | 6 | 0 | 10/13 |
| `tip` | composite | Render the existing click-toggle text tip and outside-click dismissal. | — | 0 | 0 | 8/13 |
| `wallet-actions` | composite | Render wallet shortcuts, the compact VinClub balance action, and the full-width membership CTA. | — | 0 | 0 | 12/13 |
| `wallet-asset-card` | composite | Render the existing host-styled polymorphic wallet asset container. | — | 0 | 0 | 8/13 |

<!-- GENERATED:components:end -->

**Scope:** the components in the Figma DLS groups above, Base before Composite; then the core payment product components. Parked components are not counted.
**Source of truth for look:** the shipped core payment screens. **For token names and structure:** Figma Variables. A conflict between the two is recorded in `decisions.json`.

### 4.2 A component is a contract, then a build per platform

```
components/composite/text-field/
├─ spec.json          THE CONTRACT — platform-independent. Flutter, web and AI all build from this.
├─ usage.md           when to use which variant — platform-independent
├─ text-field.tsx     web build: structure and behaviour
└─ text-field.css     web build: styles
```

The contract never mentions a platform: no CSS property, no class name, no widget name. It says **what parts exist, which token paints which part in which state, and how the parts are spaced**. Each platform turns that into its own code using §4.5. A component is authored **token first**: contract → build.

### 4.3 `spec.json`: the contract

```json
{
  "id": "text-field",
  "name": "TextField",
  "tier": "composite",
  "figma": { "file": "KzwbNKTQUkX6xnRSJhx411", "node": "3667:2676" },
  "purpose": "Enter a labeled value with clear, helper and error feedback.",
  "anatomy": [
    { "slot": "container", "required": true },
    { "slot": "label", "required": false },
    { "slot": "input", "required": true },
    { "slot": "clear", "component": "clear-icon", "required": false },
    { "slot": "help-text", "required": false }
  ],
  "props": {
    "label": { "type": "string" },
    "error": { "type": "string", "description": "Shows the error state and replaces the help text" },
    "clearable": { "type": "boolean", "default": false }
  },
  "states": ["resting", "focus", "filled", "error", "disabled"],
  "tokens": {
    "container.radius": "radius-field",
    "container.min-height": "size-field",
    "container.stroke": "color-border-primary",
    "container.stroke@focus": "color-border-focus-ring",
    "container.stroke@error": "color-background-contextual-danger",
    "container.fill@disabled": "color-background-surface-secondary",
    "container.padding-inline": "space-input-inline-inset",
    "label.text": "type-input-caption",
    "label.text-color": "color-foreground-secondary",
    "input.text": "type-input-text",
    "input.text-color": "color-foreground-primary"
  },
  "spacing": [
    { "relation": "container edge ↔ content", "level": 3, "token": "space-input-inline-inset" },
    { "relation": "label ↔ value", "level": 1, "token": "space-input-label-gap" }
  ],
  "rules": ["R-no-hardcode", "R-tier-dependency", "R-touch-target"],
  "decisions": ["DS-20261123-01"],
  "a11y": { "minTouchTarget": "size-touch-target" }
}
```

| Field | Meaning |
|---|---|
| `id`, `name`, `tier` | Identity and tier (`base` / `composite`) |
| `purpose` | One sentence: what the component is for |
| `anatomy` | The parts (slots), in visual order, with **meaningful names** (`container`, `label`, `leading-icon`; never generated names like `div-2`). For a composite: which component fills the slot and how many |
| `props` | What a caller can set, with allowed values. No prop accepts a size in px or a colour |
| `states` | Every visible state. A state name is what `@{state}` refers to in `tokens` |
| `tokens` | One entry per painted property: `{slot}.{property}` or `{slot}.{property}@{state}` → token. An entry without `@state` is the default; a state entry overrides only that property |
| `spacing` | Every internal gap: which two things, hierarchy level (§3.4), token |
| `hierarchy` | "Inner ≤ outer" constraints, when present |
| `rules`, `decisions` | Shared rule codes (§5) and decision ids (§6) that apply |
| `componentRules` | Rules that belong to this component only (§5.2): `code`, `rule`, `type`, `related`, `strength`, `source`, `evidence`. Optional; a rule without a source is not written |
| `a11y` | Touch target, labels, contrast |

### 4.4 Property vocabulary

The `{property}` part of a `tokens` key comes from this closed list, so it means the same thing on every platform.

| Property | Means | Token group |
|---|---|---|
| `fill` | background of the part | color |
| `stroke`, `stroke-width` | outline colour and thickness | color, size |
| `radius` | corner radius | radius |
| `text` | whole text style: family, size, line height, weight, letter spacing | typography (one `type-…` token) |
| `text-color`, `icon-color` | colour of text / icon | color |
| `min-font-size` | minimum fitted text size | size |
| `icon-size`, `size`, `width`, `height`, `min-height`, `min-width` | dimensions (`size` = width and height) | size |
| `padding-inline`, `padding-block` | inner space at start/end, at top/bottom | spacing |
| `gap` | space between the part's children | spacing |
| `shadow` | elevation | shadow |
| `opacity` | transparency of the whole part | — (exception token) |
| `motion` | duration and easing of the part's state change | motion |

### 4.5 Converting the contract to a platform

| Contract | Web (reference build) | Flutter |
|---|---|---|
| Token name `color-foreground-primary` | CSS variable `var(--vp-color-foreground-primary)` | lowerCamel member of the group: `VpColors.foregroundPrimary` (theme extension; modes `vp-light` / `vp-dark` / `gsm` = three theme instances) |
| Token `space-…`, `size-…`, `radius-…` | `var(--vp-space-…)` | `VpSpace.cardPadding`, `VpSize.touchTarget`, `VpRadius.field` (logical px = dp) |
| Token `type-…` | five variables `--vp-type-…-{family,size,line-height,weight,letter-spacing}` | one `TextStyle`: `VpType.inputCaption` (`height` = line height ÷ size) |
| Exception `x-{id}-{name}` | `var(--vp-x-{id}-{name})` | private constant inside that widget's file |
| `anatomy` slot | element with `data-slot="{id}-{slot}"` | a child widget or named constructor parameter (`label:`, `leading:`) |
| `props` | React props | constructor parameters with the same names |
| `states` | `data-*` attributes / `:focus`, `:disabled`, `:active` | `WidgetState` (`focused`, `disabled`, `pressed`, `error`) or explicit parameters; resolve with `WidgetStateProperty` |
| `fill` | `background` | `BoxDecoration.color` |
| `stroke`, `stroke-width` | `border` | `Border.all(color:, width:)` |
| `radius` | `border-radius` (smooth corners 60%) | `BorderRadius.circular` (use `ContinuousRectangleBorder`/squircle where the design needs smooth corners) |
| `text`, `text-color` | `font-*`, `color` | `TextStyle` + `.copyWith(color:)` |
| `padding-inline`, `padding-block` | `padding-inline`, `padding-block` | `EdgeInsetsDirectional.symmetric(horizontal:, vertical:)` |
| `gap` | flex `gap` | `spacing:` of `Row`/`Column`, or `SizedBox` |
| `size`, `min-height` | `width`/`height`/`min-height` | `SizedBox` / `ConstrainedBox` |
| `shadow` | `box-shadow` | `BoxDecoration.boxShadow` |
| `motion` | `transition` | `AnimatedContainer(duration:, curve:)` |

**How to port a component:** read `anatomy` to lay out the parts → apply every default `tokens` entry → add one override per `@state` entry → apply `spacing` → wire `props` → follow `usage.md` and the listed rules. If something needed is not in the contract, the contract is incomplete: fix `spec.json`, do not copy a number from the web build.

Token outputs for Dart (`tokens.dart` with the classes above) are not generated yet (roadmap step 9); until then the names and values are in §3.6.

### 4.6 `usage.md`: when to use what

```markdown
# FixedBottom
Use when: the screen has a primary action that ends the step (Continue, Confirm, Agree).
Don't use when: the screen has no bottom action (e.g. a list where each row is tappable) → don't render it.
Rules: one primary button. Secondary action is a TextButton below it. Disable the button until requirements are met; never hide it.
Do: [image] · Don't: [image] two primary buttons side by side.
```

### 4.7 Web build conventions

1. **`{id}.css` mirrors the contract.** One block per slot in anatomy order, then one block per state. Every value is `var(--vp-…)` of a token listed in `spec.tokens` — no literals, no legacy variables, no `--tw-*`. The set of tokens in the CSS equals the set in the spec. All of a component's styles live in this file; batch CSS files (`inputs.css`, `surfaces.css`, …) and Tailwind-mirror utility classes are removed as components migrate.
2. **`{id}.tsx` holds structure and behaviour only.** No style values. The root carries `data-slot="{id}"`, each slot `data-slot="{id}-{slot}"`. Props match `spec.json`; each has a one-line doc comment saying what it changes. Changing a prop changes the spec in the same commit.
3. Existing class names, `data-slot`s and DOM structure that other components or screens query are kept; new rules use `vp-{id}…` names.
4. File header comments point to `spec.json`; they never repeat numbers.

### 4.8 App adapters and screens (out of scope for now)

Screens currently reach DLS components through adapters in `apps/core/components/ui/*`, some of which add their own variants and styles. Making the DLS the single implementation (moving those variants into the DLS, deleting adapters, moving screens onto Semantic tokens) is the **screens phase**, after the design system itself is to standard. Until then adapters and screens are not edited and not gated. When a variant only exists in an adapter, it is added to the DLS component in that later phase; the look to copy is still the shipped core payment screen.

---

## 5. Rules

There are two kinds of rule. Both become rule nodes in the ontology (§7).

### 5.1 Shared rules

**Where:** `packages/design-system/rules/{code}.json` — one file per rule (`code`, `description`, `check`). A component lists the rule codes that apply to it in `spec.json` `rules`.

| Code | Rule | How it is checked today |
|---|---|---|
| R-no-hardcode | All spacing, colour, type, radius and shadow are tokens | Automated: status checks `hex`, `px`, `legacy` (§9) |
| R-tier-dependency | Depend only downwards; no Primitive inside components | Automated: status checks `tier2`, `xscope` |
| R-spacing-scale | Only values on the scale (even, exception 22) | Automated for tokens: `spacing.test.mjs` |
| R-spacing-proximity | Within a group ≤ between groups; block padding ≥ child gap | Manual page `/component-spacing` |
| R-one-primary | At most one primary button per screen | Not automated yet |
| R-sheet-header | Opening sheets use ×; only nested sheets use ‹ | Not automated yet |
| R-no-back-and-close | In-flow screens never show × next to ← | Not automated yet |
| R-title-left | Large titles are left-aligned | Not automated yet |
| R-touch-target | Touch target ≥ `size-touch-target` (44) | Not automated yet |
| R-frame | Reference frame 390 × 844 | Manual check pages |
| R-icon-set | Icons come from **Hugeicons** only (the Figma DLS set: Stroke/Standard, Solid for the active or main item). No lucide or other icon library in components, examples or the playbook. Own SVG only for a component's intrinsic glyph (check, radio dot, spinner), logos, and Figma artwork | Automated: status check `icons`; playbook imports checked by `playbook-data.mjs` |

Content rules (money `500.000đ`, line breaks by meaning group, tone) live in `packages/design-system/content/content-rules.json` with tests `content-rules.test.mjs`; the prose is `docs/dls/content/content-guidelines.md`.
Roadmap step 8 gives every rule a machine check (`pattern` / `forbid` / test) so the rules double as a lint.

### 5.2 Component rules

**Where:** `spec.json` field `componentRules` of the component the rule belongs to (decided DS-20261124-03). A rule that holds for one component only is written here, not in `rules/`.

```json
"componentRules": [
  {
    "code": "header.title-centred",
    "rule": "The header title is centred, for every brand.",
    "source": { "type": "owner", "ref": "CLAUDE.md", "date": "2026-11-23", "quote": "header có title căn giữa (mọi brand)" }
  }
]
```

| Field | Meaning |
|---|---|
| `code` | `{component-id}.{slug}`, unique |
| `rule` | One sentence that can be checked on a screen |
| `source` | Where the rule comes from: `type` + `ref` (+ `date`, `quote`) |
| `check` | How it is checked, once it has a machine check (optional) |
| `type` | What kind of rule it is; becomes the ontology relation (table below) |
| `related` | Other component ids the rule names (e.g. use `dialog` instead). Each must exist |
| `strength` | `manh` (approved core payment screens prove it, or ≥3 sources agree), `vua` (2 sources, or core payment partly), `yeu` |
| `evidence` | Where the rule was found: `[{ "from": "Core payment" \| "Apple HIG" \| "Material 3" \| "Carbon" \| "Polaris" \| "GOV.UK" \| "UX Stack Exchange", "ref": URL or "holds N/M · flows" }]` |

| `type` | Means | Edge to a `related` component (§7) |
|---|---|---|
| `khi-dung` | When to use this component | `related-to` |
| `thay-bang` | Don't use it for X; use another component | `use-instead` |
| `phan-biet` | Easily confused with another component; how to tell them apart | `confused-with` |
| `ghep` | What it contains / sits with / how many (also "has no …") | `composition` |
| `trang-thai` | States and behaviour (disabled, loading, error, selected) | `related-to` |
| `truy-cap` | Accessibility | `related-to` |
| `noi-dung` | Copy on the component (labels, money format, error text) | `related-to` |

Rules are written in Vietnamese, one short sentence each, with no token, CSS, prop name or file path in the sentence.

**Every component rule names its source.** A rule nobody can trace is not a rule: it is not written, and the owner is asked for the source instead. Allowed sources:

| `type` | `ref` | Checked by `ds:check` |
|---|---|---|
| `owner` | File where the owner's statement is recorded; `date` required, `quote` keeps the original words | file exists, date present |
| `decision` | Decision id in `decisions.json` or `component-decisions.json` | id exists |
| `figma` | `{fileKey}:{node}` | format |
| `screen` | Path of the core payment screen that shows it | file exists |
| `doc` | Path of a document in the repo | file exists |

"Use when / Don't use when" guidance stays in `usage.md` (§4.6); a sentence moves into `componentRules` only when it has a source.

**How the rule set was chosen (DS-20261124-04).** 502 candidates were merged from the approved core payment screens, Apple HIG, Material 3, Carbon, Polaris and GOV.UK (UU DS was read and excluded). The owner delegated the choice. Kept: rules the core payment screens prove, and external rules at least two sources agree on. Dropped: rules that contradict an owner decision or the core payment screens. Deferred (not written): rules that would need a UI change or a feature VSP does not have. Core payment wins every conflict. **Open questions** (sources disagree, or no rule yet) are settled by searching [UX Stack Exchange](https://ux.stackexchange.com/) and citing the highest-voted answers as evidence (DS-20261124-05).

**Component rules today:** 251 rules on 47 components — ghep 70, trang-thai 49, noi-dung 47, khi-dung 37, thay-bang 22, — 9, phan-biet 9, truy-cap 8 — with 164 links to other components. The 9 earliest rules (2026-11-20/23 owner statements) have no `type` yet.

---

## 6. Decisions (`decisions.json`)

```json
{
  "id": "DS-20261123-01",
  "date": "2026-11-23",
  "scope": "token:spacing",
  "decision": "Spacing uses even numbers only, with 22 as the screen-inset exception; tier-1 names use px",
  "reason": "96.7% of spacing measured on 117 Utilities screens already fits the scale",
  "owner": "Design",
  "supersedes": []
}
```

A new decision overrides an old one through `supersedes`. Old decisions are never deleted.

---

## 7. Ontology

**What:** one generated map of the whole DLS — every token, component, rule and decision, and the relations between them — so a person or an AI can ask "which components use this token?", "which rules apply here?", "why is this value so?".

**Where:** one file per component, `packages/design-system/generated/ontology/{id}.json` — the component's purpose, its rules grouped by type (§5.2), its shared rules, its relations to other components in both directions (each with the rule behind it), its tokens and decisions — plus the whole map in `packages/design-system/generated/ontology.json`. Both are built by `packages/design-system/scripts/ontology.mjs` (`npm run ds:ontology`) from `components/**/spec.json` + `rules/` + `decisions.json` + `component-decisions.json` + token sources. Never edited by hand; `npm run ds:check` fails if it drifts.

**Today it contains:** nodes for tokens, components, rules and decisions, and edges component → token (`uses`), component → rule (`obeys`), component → decision and component rule → decision (`decided-by`), and component → component from component rules that name another component (`use-instead`, `confused-with`, `composition`, `related-to`; each edge carries `via`, the rule, which says whether it is "with" or "without"). A rule node has `scope`: `shared` (§5.1) or `component:{id}` (§5.2, with its `source`). Two human-readable views are generated alongside it: the component list in §4.1 and the token set in §3.6 of this document and the playbook (`/component-gallery`: token pages + per-component architecture status).

**Five layers still to add** (decided DS-20261124-01, roadmap step 8), all generated from sources:

| # | Layer | Answers | Source |
|---|---|---|---|
| 1 | Intent | "User wants to X" → which component | `spec.json` field `intents` |
| 2 | Composition | What may contain what, how many, what is forbidden together (← with ×, two primaries) | `spec.json` `anatomy` + `rules/` with `appliesTo` |
| 3 | Screen pattern | Screen → sections → components (amount entry, confirm, result…) | `patterns/*.json` from templates and flows |
| 4 | Token relations | Foreground/background pairs with measured contrast; spacing hierarchy (inner < outer) | `color.tokens.json` pairs + spec `hierarchy` |
| 5 | Content | Money `500.000đ`, account/phone grouping, line breaks by meaning group, tone, error copy | `content/content-rules.json` |

Nodes will keep id, name, kind only; details are read from the source file (the current file embeds whole specs and is 1.6 MB).

---

## 8. Publishing (`generated/`)

Like "Publish library" in Figma: edit the source → run the command → outputs are generated.

| Source | Command | Outputs |
|---|---|---|
| `packages/tokens/source/*.tokens.json` (incl. `exceptions.tokens.json`) | `npm run tokens:publish` | `packages/tokens/generated/*.css`, `*.ts`, `legacy-aliases*.css`, `variables.html` |
| `components/**/spec.json` + `rules/` + `decisions.json` | `npm run ds:ontology` | `design-system/generated/ontology.json`, `generated/ontology/{id}.json`, `component-status.json`, `playbook-tokens.json`, and the generated blocks of `docs/dls/ARCHITECTURE.md` (§3.6, §4.1) |

- Never edit generated files by hand.
- Adding a platform (Dart for Flutter) means adding an output, not changing the source.

---

## 9. Gates: definition of done

These gates check the contract and the web reference build of **the design system**. A component is done only when all three pass; a component that fails is reverted, not patched around.

| # | Gate | Command | Pass condition |
|---|---|---|---|
| 1 | Sources ↔ generated, token tests | `npm run ds:check` | no drift, all tests pass |
| 2 | Architecture status | `generated/component-status.json` (shown per component in the playbook and in §4.1) | every check passes |
| 3 | Playbook pixels | `ONLY={id},{dependents} node scripts/playbook-shots.mjs <out> <baseline>` while working; the full run before commit | `IDENTICAL` |

`FAILED` from the pixel gate means the capture was invalid (server recompiling); it is not a pass. Screen-level pixel checks (`scripts/core-payment-shots.mjs`) belong to the screens phase.

**Architecture status checks (gate 2):**

| Check | Passes when |
|---|---|
| `spec`, `usage` | `spec.json` (purpose, tokens) and `usage.md` exist |
| `slot` | code carries `data-slot` |
| `css` | styles are in the component's own `{id}.css`; no batch CSS import |
| `tier2` | no Primitive token is used |
| `xscope` | no other component's Exception token is used |
| `hex`, `px`, `legacy` | no hex colour, no hand-written px, no variable outside `--vp-*` |
| `contract` | `spec.tokens` keys are `{slot}.{property}[@{state}]` with a real slot and a property from §4.4, and the tokens in the web CSS equal the tokens in the spec |
| `slots` | slot names are meaningful and match `data-slot` |
| `notw` | the CSS has no `--tw-*` |
| `icons` | no icon library other than Hugeicons is imported (R-icon-set) |

Manual review pages remain for things not yet automated: Inspector `?inspect=1`, `/spacing-system`, `/component-spacing`, `/component-standards`.

---

## 10. File structure

```
packages/
├─ tokens/
│  ├─ source/                      SOURCE  (W3C .tokens.json)
│  │  ├─ color · spacing · typography · radius · size · shadow · layout · motion
│  │  └─ exceptions.tokens.json    component-scoped one-off values (§3.3)
│  ├─ generated/                   GENERATED  css · ts · legacy aliases · variables.html
│  └─ scripts/                     publish-*.mjs · *.test.mjs · lib/
│
└─ design-system/
   ├─ schema/component.schema.json validation schema for every spec.json
   ├─ components/
   │  ├─ base/{id}/                spec.json · {id}.css · {id}.tsx · usage.md
   │  ├─ composite/{id}/           spec.json · {id}.css · {id}.tsx · usage.md
   │  └─ ui/                       legacy location: re-exports + batch CSS being dissolved
   ├─ rules/{code}.json            shared rules (§5)
   ├─ content/content-rules.json   content rules + tests
   ├─ decisions.json               design decisions (§6)
   ├─ scripts/                     ontology.mjs · playbook-data.mjs
   └─ generated/                   GENERATED  ontology.json · ontology/{id}.json · component-status.json · playbook-tokens.json

scripts/                           playbook-shots.mjs · core-payment-shots.mjs (pixel gates)

docs/dls/
├─ ARCHITECTURE.md                 this document (the only architecture document)
├─ content/content-guidelines.md   content guidelines
├─ figma/                          Figma variable order and variant axes used as references
└─ tasks/                          work briefs and reports

app/(core)/component-gallery/      playbook: token pages (Semantic / Primitive) + every component with its status
apps/core/components/ui/           app adapters: untouched until the screens phase (§4.8)
```

---

## 11. Change workflow

| To | Do | Then |
|---|---|---|
| Change a token value | Edit `*.tokens.json` | `tokens:publish` → gates 1, 3 |
| Add a semantic token | Add it with `$description`, record the decision | `tokens:publish` → gate 1 |
| Add an exception | Add it under the component id in `exceptions.tokens.json` with the reason | `tokens:publish` → gates 1, 2 |
| Change a component | Edit `spec.json`, `.css`, `.tsx` together | `ds:ontology` → gates 1–3 |
| Add a component | Create the four-file folder, contract first | `ds:ontology` → gates 1–3 |
| Record a design decision | Add it to `decisions.json` | Update affected specs |

Every change goes on a branch with a commit. Never edit the main branch directly.

---

## 12. Code quality (scripts, sources, components)

Readable first: a designer or a new developer must understand a file without asking.
1. One job per file. Shared logic (reading W3C sources, resolving references, writing generated files, legacy aliases) lives in one module `packages/tokens/scripts/lib/`, not copied into each publisher.
2. Small named functions; no line over ~120 characters; no packed one-liners or nested ternaries.
3. Names say what things are: `resolveReference`, `writeGenerated`, not `r`, `fn2`.
4. A short header comment per file: what it reads, what it writes, which ARCHITECTURE section it implements. Comments explain why, not what.
5. Consistent naming everywhere: prefix `vp` (`--vp-*`, `$extensions.vp`), kebab-case token names; no leftover `vsp` except legacy aliases.
6. Deterministic output, stable ordering, and `--check` mode for every generator.
7. No dead code, no commented-out code, no TODO without an owner.

---

## 13. Roadmap

The UI does not change at any step: only internals change.

| # | Work | Status |
|---|---|---|
| 1 | Folder skeleton, schema, publish scripts | Done |
| 2 | Tokens: spacing, colour, typography, radius, size, shadow, layout, motion as Primitive + Semantic, with legacy aliases | Done |
| 3 | Exception layer (`exceptions.tokens.json`) and the gates (§9) | Done |
| 4 | DLS components to the standard of §4, one at a time through the gates | In progress — live count in §4.1 |
| 5 | Dissolve batch namespaces and batch CSS (§3.3, §4.4) | Happens with step 4 |
| 6 | Screens phase: adapters' variants into the DLS, delete adapters, screens onto Semantic tokens (§4.8) | Not started — after the DS is to standard |
| 7 | Delete legacy aliases and `dls-bridge.css` | Not started |
| 8 | Ontology layers 1–5 and machine checks for every rule (§5, §7) | Not started |
| 9 | Outputs for other platforms (`tokens.dart`), AI entry file (`llms.txt`, `product-dna.md`), `ds:lint` | Not started |

---

## 14. Glossary

| Term | Meaning |
|---|---|
| Token | A named design value (colour, spacing…) |
| Core / semantic token | Raw value / value bound to a purpose |
| Alias | A legacy token pointing to a new one, for gradual migration |
| Spec | Machine-readable description of a component |
| Ontology | Map of the whole DLS (tokens, components, rules, decisions and their relations), generated from specs |
| Publish / generated | A script builds outputs from the source; like Publish library in Figma |
| Gate | A check that must pass before something counts as standard |
| Hierarchy level | How related two elements are; determines the spacing between them |

---
| Primitive / Semantic / Exception | Raw value / role / one component's one-off value (§3.3) |
| Contract | A component's `spec.json`: what another platform needs to rebuild it |
| Adapter | A file in `apps/core/components/ui` standing between screens and the DLS component |
| Playbook | The `/component-gallery` page: tokens and components with live architecture status |

---

## 15. Open decisions

1. OTP cell radius: Figma draws 10 for the resting cell; the radius scale has no 10, the code uses 8.
2. Figma variable "Foreground/Brand" is mapped to `color-foreground-inverse-strong`; confirm the intended token.
3. Selected state: Figma draws brand green (Select Box); the product rule of 19/11 is Inverse (black). Code follows the rule. Decided exception (DS-20261201-02, owner 2026-12-01, supersedes DS-20261201-01): grids of fixed denominations / packages use **AmountOption**, whose selected cell keeps the SelectBox compact look (white fill, normal text) and only colours the outline and the corner check with `color-border-selection-strong` (blue-925 in vp-light and gsm, blue-800 in vp-dark), plus a light `elevation-subtle` shadow — no filled background, no white text. The selected payment source card keeps the black outline + check. SelectBox itself is unchanged.
