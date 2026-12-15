# DLS step 3c · colour roles report

2026-11-23. Architecture read in full before changes. No components or product screens edited; only the explicitly requested /tokens review page changed. No commit or push.

## Result

- Single colour source: packages/tokens/source/color.tokens.json. Publisher reads colour values only from this source; inventory() is a read-only test helper, not a publishing input.
- 268 core colours: all 221 original Figma primitives plus 47 additions. Same-value swatches remain separate.
- 122 semantic colours, grouped into foreground/background/border/decor/disabled/component/button. Includes all 89 exported Figma variables, the two additional tokens.json entries, and DLS-only override roles; background-brand is added and original neutral brand roles are renamed.
- Every semantic has a description, vp-light/vp-dark/gsm references, and optional per-mode alpha under $extensions.vp.alpha. No raw semantic hex values.
- Brand/button: VP #edbb62 / #2b2118; GSM #2dccd3 / #ffffff. Former neutral brand aliases target inverse-strong.
- New spacing, colour and typography variables use --vp-. Old names are compatibility aliases.
- Typography: 23 web styles including Caption/S-Caps-Dot; 23 native semantic styles removed. Native face registrations/metrics survive in compatibility tuples that reference core tokens, preserving existing rendering. Title/M stays -0.1px; Figma -0.1% is approximately -0.018px at 18px.

## Conflicts and resolutions

1. Architecture §10 requests a commit on a branch; the user and task explicitly forbid committing/pushing. Continued on existing dls-refactor; no commit or push.
2. Architecture §3.1 says semantic values always reference core; its more specific §3.2 rule 6 explicitly says primary button tokens reference background-brand/on-brand. Applied the specific brand rule, with validation allowing only those two semantic-to-semantic edges. All other semantic references point directly to palette.
3. The task requests green.800=#296b4d, red.800=#9b231b, blue.900=#1e3a8a while also requiring all original primitives under their Figma-derived paths. Those paths already hold #005841, #5e0011, #1c398e. Preserved the original families/steps per architecture and DS-20261123-03; added green.810, red.810, blue.910. Gold.400 and gold.950 are free and use the requested values. #a1a1a1 already exists as grey.400; no duplicate addition needed.
4. The task asks every legacy spacing value to alias, but architecture §3.2/§3.3 forbids off-scale core steps. Kept 72 off-scale/differing legacy declarations authoritative; they are listed in generated/legacy-aliases.css. Inventing space-1, negative steps, 18, 34, 80 etc. would violate the architecture, and mapping to the nearest step would change pixels. This prevents claiming complete alias migration.
5. Architecture says check pages are read-only; the task explicitly asks to update app/(core)/tokens/*. Updated that review page to consume the new exports; no changes to /component-standards, /spacing-system or /component-spacing.
6. Existing parent AGENTS.md names app/globals.css as token source; old component-authoring.md uses --vsp- and camelCase; DS-20261123-05's older text lists fewer roles. Followed ARCHITECTURE.md: W3C source, --vp- kebab-case, all seven roles. Added precedence notes to the entry/authoring docs; historical decisions remain intact.
7. tokens.json dark Brand subtle variants contain #ffffff0d; shipped web.generated.css and dls-bridge.css use #fdfdfd0d. Preserved shipped colours under DS-20261123-06. No dark palette redesign.

Non-numeric Figma primitives need numeric palette steps under §3.2: Grey/00-opacity → grey.0, opacity → grey.801, Overlay button dark/light → grey.1/grey.2. Main section/Sub section → section.600/section.800. Exact values preserved; see complete mapping below.

## Verification

- PASS: npm run tokens:publish twice; every generated file has identical SHA-256 after each run.
- PASS: npm run ds:check: 13 passing tests, one browser test skipped. Includes semantic roles/descriptions/modes, all references resolving, override/brand/button values, legacy colour aliases against every inventoried declaration, original primitives, typed typography, spacing aliases, deterministic publication and typography drift rejection.
- PASS: source/generated token code and /tokens have no TypeScript diagnostics. Full npx tsc --noEmit exits 2 with errors in untouched files (e.g. vas/bill ServiceId and brand-splash/glass-scene geometry types); full project check is not green.
- G1/G4 and UI screenshot acceptance NOT VERIFIED: Chrome launch exits with “Target page, context or browser has been closed”. Existing port 3355 was occupied; no existing server was stopped. Cannot certify onboarding A-*, all component-standards “Khớp”, Tiện ích home or pixel identity in this environment. No screenshot parity claim.
- ds:ontology currently reports its existing skeleton only; component/spec aggregation is not implemented. Passing ds:check does not certify all component gates.

## Palette mapping · original 221

| Figma primitive | Core token | Value |
|---|---|---|
| Brand/Grey/25 | palette.grey.25 | #fdfdfd |
| Brand/Grey/50 | palette.grey.50 | #fafafa |
| Brand/Grey/75 | palette.grey.75 | #f7f7f7 |
| Brand/Grey/100 | palette.grey.100 | #f5f5f5 |
| Brand/Grey/150 | palette.grey.150 | #f3f3f3 |
| Brand/Grey/200 | palette.grey.200 | #e5e5e5 |
| Brand/Grey/300 | palette.grey.300 | #d4d4d4 |
| Brand/Grey/400 | palette.grey.400 | #a1a1a1 |
| Brand/Grey/500 | palette.grey.500 | #737373 |
| Brand/Grey/600 | palette.grey.600 | #525252 |
| Brand/Grey/700 | palette.grey.700 | #404040 |
| Brand/Grey/750 | palette.grey.750 | #343434 |
| Brand/Grey/800 | palette.grey.800 | #262626 |
| Brand/Grey/850 | palette.grey.850 | #1f1f1f |
| Brand/Grey/900 | palette.grey.900 | #171717 |
| Brand/Grey/950 | palette.grey.950 | #121212 |
| Brand/Grey/1000 | palette.grey.1000 | #080808 |
| Brand/Grey/00-opacity | palette.grey.0 | #ffffff00 |
| Brand/Grey/00 | palette.grey.00 | #ffffff |
| Brand/Grey/opacity | palette.grey.801 | #26262699 |
| Brand/Grey/Overlay button dark | palette.grey.1 | #ffffff1a |
| Brand/Grey/Overlay button light | palette.grey.2 | #0a0a0a0d |
| Contextual/Green/50 | palette.green.50 | #e5fcf6 |
| Contextual/Green/100 | palette.green.100 | #ccf8ed |
| Contextual/Green/200 | palette.green.200 | #99f1da |
| Contextual/Green/300 | palette.green.300 | #66ebc8 |
| Contextual/Green/400 | palette.green.400 | #33e4b5 |
| Contextual/Green/500 | palette.green.500 | #00dda3 |
| Contextual/Green/600 | palette.green.600 | #00b182 |
| Contextual/Green/700 | palette.green.700 | #008562 |
| Contextual/Green/800 | palette.green.800 | #005841 |
| Contextual/Green/900 | palette.green.900 | #002c21 |
| Contextual/Green/950 | palette.green.950 | #001610 |
| Contextual/Blue/50 | palette.blue.50 | #eff6ff |
| Contextual/Blue/100 | palette.blue.100 | #eff6ff |
| Contextual/Blue/200 | palette.blue.200 | #bfdbfe |
| Contextual/Blue/300 | palette.blue.300 | #93c5fd |
| Contextual/Blue/400 | palette.blue.400 | #60a5fa |
| Contextual/Blue/450 | palette.blue.450 | #4c94f8 |
| Contextual/Blue/500 | palette.blue.500 | #2b7fff |
| Contextual/Blue/600 | palette.blue.600 | #155dfc |
| Contextual/Blue/700 | palette.blue.700 | #155dfc |
| Contextual/Blue/800 | palette.blue.800 | #193cb8 |
| Contextual/Blue/900 | palette.blue.900 | #1c398e |
| Contextual/Blue/950 | palette.blue.950 | #162456 |
| Contextual/Red/50 | palette.red.50 | #fde5ea |
| Contextual/Red/100 | palette.red.100 | #fbccd5 |
| Contextual/Red/200 | palette.red.200 | #f9b2bf |
| Contextual/Red/300 | palette.red.300 | #f36680 |
| Contextual/Red/400 | palette.red.400 | #ef3355 |
| Contextual/Red/500 | palette.red.500 | #eb002b |
| Contextual/Red/600 | palette.red.600 | #bc0022 |
| Contextual/Red/700 | palette.red.700 | #8d001a |
| Contextual/Red/800 | palette.red.800 | #5e0011 |
| Contextual/Red/900 | palette.red.900 | #2f0009 |
| Contextual/Red/950 | palette.red.950 | #180004 |
| Contextual/Yellow/50 | palette.yellow.50 | #fefce8 |
| Contextual/Yellow/100 | palette.yellow.100 | #fef9c3 |
| Contextual/Yellow/200 | palette.yellow.200 | #fef08a |
| Contextual/Yellow/300 | palette.yellow.300 | #fde047 |
| Contextual/Yellow/400 | palette.yellow.400 | #facc15 |
| Contextual/Yellow/500 | palette.yellow.500 | #eab308 |
| Contextual/Yellow/600 | palette.yellow.600 | #ca8a04 |
| Contextual/Yellow/700 | palette.yellow.700 | #a16207 |
| Contextual/Yellow/800 | palette.yellow.800 | #854d0e |
| Contextual/Yellow/900 | palette.yellow.900 | #713f12 |
| Contextual/Yellow/950 | palette.yellow.950 | #422006 |
| Swatches/Rose/50 | palette.rose.50 | #fff1f2 |
| Swatches/Rose/100 | palette.rose.100 | #ffe4e6 |
| Swatches/Rose/200 | palette.rose.200 | #fecdd3 |
| Swatches/Rose/300 | palette.rose.300 | #fda4af |
| Swatches/Rose/400 | palette.rose.400 | #fb7185 |
| Swatches/Rose/500 | palette.rose.500 | #f43f5e |
| Swatches/Rose/600 | palette.rose.600 | #e11d48 |
| Swatches/Rose/700 | palette.rose.700 | #be123c |
| Swatches/Rose/800 | palette.rose.800 | #9f1239 |
| Swatches/Rose/900 | palette.rose.900 | #881337 |
| Swatches/Rose/950 | palette.rose.950 | #4c0519 |
| Swatches/Orange/50 | palette.orange.50 | #fff7ed |
| Swatches/Orange/100 | palette.orange.100 | #ffedd5 |
| Swatches/Orange/200 | palette.orange.200 | #fed7aa |
| Swatches/Orange/300 | palette.orange.300 | #fdba74 |
| Swatches/Orange/400 | palette.orange.400 | #fb923c |
| Swatches/Orange/500 | palette.orange.500 | #f97316 |
| Swatches/Orange/600 | palette.orange.600 | #ea580c |
| Swatches/Orange/700 | palette.orange.700 | #c2410c |
| Swatches/Orange/800 | palette.orange.800 | #9a3412 |
| Swatches/Orange/900 | palette.orange.900 | #7c2d12 |
| Swatches/Orange/950 | palette.orange.950 | #431407 |
| Swatches/Lime/50 | palette.lime.50 | #f7fee7 |
| Swatches/Lime/100 | palette.lime.100 | #ecfccb |
| Swatches/Lime/200 | palette.lime.200 | #d9f99d |
| Swatches/Lime/300 | palette.lime.300 | #bef264 |
| Swatches/Lime/400 | palette.lime.400 | #a3e635 |
| Swatches/Lime/500 | palette.lime.500 | #84cc16 |
| Swatches/Lime/600 | palette.lime.600 | #65a30d |
| Swatches/Lime/700 | palette.lime.700 | #4d7c0f |
| Swatches/Lime/800 | palette.lime.800 | #3f6212 |
| Swatches/Lime/900 | palette.lime.900 | #365314 |
| Swatches/Lime/950 | palette.lime.950 | #1a2e05 |
| Swatches/Teal/50 | palette.teal.50 | #f0fdfa |
| Swatches/Teal/100 | palette.teal.100 | #ccfbf1 |
| Swatches/Teal/200 | palette.teal.200 | #99f6e4 |
| Swatches/Teal/300 | palette.teal.300 | #5eead4 |
| Swatches/Teal/400 | palette.teal.400 | #2dd4bf |
| Swatches/Teal/500 | palette.teal.500 | #14b8a6 |
| Swatches/Teal/600 | palette.teal.600 | #0d9488 |
| Swatches/Teal/700 | palette.teal.700 | #0f766e |
| Swatches/Teal/800 | palette.teal.800 | #115e59 |
| Swatches/Teal/900 | palette.teal.900 | #134e4a |
| Swatches/Teal/950 | palette.teal.950 | #042f2e |
| Swatches/Cyan/50 | palette.cyan.50 | #ecfeff |
| Swatches/Cyan/100 | palette.cyan.100 | #cffafe |
| Swatches/Cyan/200 | palette.cyan.200 | #a5f3fc |
| Swatches/Cyan/300 | palette.cyan.300 | #67e8f9 |
| Swatches/Cyan/400 | palette.cyan.400 | #22d3ee |
| Swatches/Cyan/500 | palette.cyan.500 | #06b6d4 |
| Swatches/Cyan/600 | palette.cyan.600 | #0891b2 |
| Swatches/Cyan/700 | palette.cyan.700 | #0e7490 |
| Swatches/Cyan/800 | palette.cyan.800 | #155e75 |
| Swatches/Cyan/900 | palette.cyan.900 | #164e63 |
| Swatches/Cyan/950 | palette.cyan.950 | #053345 |
| Swatches/Indigo/50 | palette.indigo.50 | #eef2ff |
| Swatches/Indigo/100 | palette.indigo.100 | #e0e7ff |
| Swatches/Indigo/200 | palette.indigo.200 | #c7d2fe |
| Swatches/Indigo/300 | palette.indigo.300 | #a5b4fc |
| Swatches/Indigo/400 | palette.indigo.400 | #818cf8 |
| Swatches/Indigo/500 | palette.indigo.500 | #6366f1 |
| Swatches/Indigo/600 | palette.indigo.600 | #4f46e5 |
| Swatches/Indigo/700 | palette.indigo.700 | #4338ca |
| Swatches/Indigo/800 | palette.indigo.800 | #3730a3 |
| Swatches/Indigo/900 | palette.indigo.900 | #312e81 |
| Swatches/Indigo/950 | palette.indigo.950 | #1e1b4b |
| Swatches/Purple/50 | palette.purple.50 | #eef2ff |
| Swatches/Purple/100 | palette.purple.100 | #f3e8ff |
| Swatches/Purple/200 | palette.purple.200 | #e9d5ff |
| Swatches/Purple/300 | palette.purple.300 | #d8b4fe |
| Swatches/Purple/400 | palette.purple.400 | #c084fc |
| Swatches/Purple/500 | palette.purple.500 | #a855f7 |
| Swatches/Purple/600 | palette.purple.600 | #9333ea |
| Swatches/Purple/700 | palette.purple.700 | #7e22ce |
| Swatches/Purple/800 | palette.purple.800 | #6b21a8 |
| Swatches/Purple/900 | palette.purple.900 | #581c87 |
| Swatches/Purple/950 | palette.purple.950 | #3b0764 |
| Swatches/Fuchsia/50 | palette.fuchsia.50 | #fdf4ff |
| Swatches/Fuchsia/100 | palette.fuchsia.100 | #fae8ff |
| Swatches/Fuchsia/200 | palette.fuchsia.200 | #f5d0fe |
| Swatches/Fuchsia/300 | palette.fuchsia.300 | #f0abfc |
| Swatches/Fuchsia/400 | palette.fuchsia.400 | #e879f9 |
| Swatches/Fuchsia/500 | palette.fuchsia.500 | #d946ef |
| Swatches/Fuchsia/600 | palette.fuchsia.600 | #c026d3 |
| Swatches/Fuchsia/700 | palette.fuchsia.700 | #a21caf |
| Swatches/Fuchsia/800 | palette.fuchsia.800 | #86198f |
| Swatches/Fuchsia/900 | palette.fuchsia.900 | #701a75 |
| Swatches/Fuchsia/950 | palette.fuchsia.950 | #4a044e |
| Neutral/Dark Matter/25 | palette.dark-matter.25 | #dee9e6 |
| Neutral/Dark Matter/50 | palette.dark-matter.50 | #cdddd8 |
| Neutral/Dark Matter/100 | palette.dark-matter.100 | #bcd0ca |
| Neutral/Dark Matter/200 | palette.dark-matter.200 | #abc4bc |
| Neutral/Dark Matter/300 | palette.dark-matter.300 | #89aa9f |
| Neutral/Dark Matter/400 | palette.dark-matter.400 | #679183 |
| Neutral/Dark Matter/500 | palette.dark-matter.500 | #457867 |
| Neutral/Dark Matter/600 | palette.dark-matter.600 | #376052 |
| Neutral/Dark Matter/700 | palette.dark-matter.700 | #29483e |
| Neutral/Dark Matter/750 | palette.dark-matter.750 | #1f3730 |
| Neutral/Dark Matter/800 | palette.dark-matter.800 | #1c3029 |
| Neutral/Dark Matter/850 | palette.dark-matter.850 | #15241f |
| Neutral/Dark Matter/900 | palette.dark-matter.900 | #13201c |
| Neutral/Dark Matter/950 | palette.dark-matter.950 | #0e1815 |
| Neutral/Dark Matter/1000 | palette.dark-matter.1000 | #070c0a |
| Neutral/Dark Matter/00-opacity | palette.dark-matter.0 | #ffffff00 |
| Neutral/Dark Matter/00 | palette.dark-matter.00 | #ffffff |
| Neutral/Dark Matter/opacity | palette.dark-matter.801 | #1c302999 |
| XanhSM/Cyan/10 | palette.gsm-cyan.10 | #edfafb |
| XanhSM/Cyan/20 | palette.gsm-cyan.20 | #ccf2f4 |
| XanhSM/Cyan/30 | palette.gsm-cyan.30 | #afebee |
| XanhSM/Cyan/40 | palette.gsm-cyan.40 | #8de2e7 |
| XanhSM/Cyan/50 | palette.gsm-cyan.50 | #6cdae0 |
| XanhSM/Cyan/60 | palette.gsm-cyan.60 | #4ed2d9 |
| XanhSM/Cyan/70 | palette.gsm-cyan.70 | #2dccd3 |
| XanhSM/Cyan/80 | palette.gsm-cyan.80 | #1d858b |
| XanhSM/Cyan/90 | palette.gsm-cyan.90 | #0e4043 |
| XanhSM/Grey/10 | palette.gsm-grey.10 | #f5f6f7 |
| XanhSM/Grey/20 | palette.gsm-grey.20 | #eef1f2 |
| XanhSM/Grey/30 | palette.gsm-grey.30 | #f2f2f4 |
| XanhSM/Grey/40 | palette.gsm-grey.40 | #d0d9d9 |
| XanhSM/Grey/50 | palette.gsm-grey.50 | #c3c6cc |
| XanhSM/Grey/60 | palette.gsm-grey.60 | #a1aaab |
| XanhSM/Grey/70 | palette.gsm-grey.70 | #828b8c |
| XanhSM/Grey/80 | palette.gsm-grey.80 | #606869 |
| XanhSM/Grey/90 | palette.gsm-grey.90 | #3a3f40 |
| XanhSM/Grey/100 | palette.gsm-grey.100 | #0a0c11 |
| XanhSM/Green/10 | palette.gsm-green.10 | #eefbf2 |
| XanhSM/Green/20 | palette.gsm-green.20 | #ccf4d6 |
| XanhSM/Green/30 | palette.gsm-green.30 | #afeebd |
| XanhSM/Green/40 | palette.gsm-green.40 | #8de6a2 |
| XanhSM/Green/50 | palette.gsm-green.50 | #6bdf87 |
| XanhSM/Green/60 | palette.gsm-green.60 | #4ed971 |
| XanhSM/Green/70 | palette.gsm-green.70 | #29bd4e |
| XanhSM/Green/80 | palette.gsm-green.80 | #1d8b31 |
| XanhSM/Green/90 | palette.gsm-green.90 | #0e4317 |
| XanhSM/Red/10 | palette.gsm-red.10 | #fbf2ee |
| XanhSM/Red/20 | palette.gsm-red.20 | #f4d3cc |
| XanhSM/Red/30 | palette.gsm-red.30 | #eeb9af |
| XanhSM/Red/40 | palette.gsm-red.40 | #e69c8d |
| XanhSM/Red/50 | palette.gsm-red.50 | #df7f6b |
| XanhSM/Red/60 | palette.gsm-red.60 | #d9654e |
| XanhSM/Red/70 | palette.gsm-red.70 | #d3492d |
| XanhSM/Red/80 | palette.gsm-red.80 | #8b301d |
| XanhSM/Red/90 | palette.gsm-red.90 | #43170e |
| XanhSM/Orange/10 | palette.gsm-orange.10 | #fbf8ed |
| XanhSM/Orange/20 | palette.gsm-orange.20 | #f4eacc |
| XanhSM/Orange/30 | palette.gsm-orange.30 | #eedeaf |
| XanhSM/Orange/40 | palette.gsm-orange.40 | #e7d18d |
| XanhSM/Orange/50 | palette.gsm-orange.50 | #e0c36c |
| XanhSM/Orange/60 | palette.gsm-orange.60 | #dab74e |
| XanhSM/Orange/70 | palette.gsm-orange.70 | #d2a92d |
| XanhSM/Orange/80 | palette.gsm-orange.80 | #8b6f1d |
| XanhSM/Orange/90 | palette.gsm-orange.90 | #43360e |
| Main section | palette.section.600 | #5c6e76 |
| Sub section | palette.section.800 | #314a56 |

## Added palette steps · 47

Numbered additions preserve the existing ramps. Other free step numbers describe light-to-dark position; no cross-family deduplication of original primitives. Source lines point to the input literal used during migration.

| Core token | Value | Input source line | Used by / discovered through |
|---|---|---|---|
| palette.grey.76 | #ececec | packages/tokens/tokens/overrides.json:1035 | Foreground/Primary |
| palette.grey.231 | #c4c4c4 | packages/tokens/tokens/overrides.json:1051 | Foreground/Secondary |
| palette.blue.910 | #1e3a8a | packages/tokens/tokens/overrides.json:951 | Foreground/Info |
| palette.yellow.533 | #77520e | packages/tokens/tokens/overrides.json:857 | Foreground/Warning |
| palette.yellow.106 | #e4cf9a | packages/tokens/tokens/overrides.json:858 | Foreground/Warning |
| palette.red.810 | #9b231b | packages/tokens/tokens/overrides.json:41 | Foreground/Danger |
| palette.red.43 | #f4b4a4 | packages/tokens/tokens/overrides.json:42 | Foreground/Danger |
| palette.green.810 | #296b4d | packages/tokens/tokens/overrides.json:13 | Foreground/Success |
| palette.green.153 | #b3d8a9 | packages/tokens/tokens/overrides.json:14 | Foreground/Success |
| palette.grey.941 | #0f0f0f | packages/tokens/tokens/overrides.json:987 | Background/Surface/Primary |
| palette.grey.890 | #1c1c1c | packages/tokens/tokens/overrides.json:1003 | Background/Surface/Sub-primary |
| palette.grey.820 | #2e2e2e | packages/tokens/tokens/overrides.json:1019 | Background/Surface/Tertiary |
| palette.yellow.39 | #f59e0b | packages/tokens/tokens/overrides.json:875 | Background/Contextual/Warning |
| palette.yellow.16 | #fbbf24 | packages/tokens/tokens/overrides.json:876 | Background/Contextual/Warning |
| palette.yellow.0 | #fff4dd | packages/tokens/tokens/overrides.json:825 | Background/Contextual/Warning-subtle |
| palette.yellow.749 | #40311d | packages/tokens/tokens/overrides.json:894 | Background/Contextual/Warning-subtle |
| palette.red.0 | #fff2ec | packages/tokens/tokens/overrides.json:821 | Background/Contextual/Danger-subtle |
| palette.red.714 | #49251f | packages/tokens/tokens/overrides.json:822 | Background/Contextual/Danger-subtle |
| palette.green.27 | #f1f8ea | packages/tokens/tokens/overrides.json:785 | Background/Contextual/Success-subtle |
| palette.green.792 | #253525 | packages/tokens/tokens/overrides.json:786 | Background/Contextual/Success-subtle |
| palette.grey.1001 | #000000 | packages/tokens/tokens/overrides.json:450 | Background/Contextual/Overlay |
| palette.grey.882 | #1e1e1e | packages/tokens/tokens/tokens.json:414 | Background/Contextual/Overlay-evaluated |
| palette.grey.961 | #0a0a0a | packages/tokens/tokens/tokens.json:25 | Background/Contextual/Overlay-btn |
| palette.gold.400 | #edbb62 | packages/tokens/tokens/overrides.json:912 | Foreground/Caret |
| palette.gold.950 | #2b2118 | packages/tokens/tokens/overrides.json:920 | Button/Primary/Foreground |
| palette.blue.59 | #93b4f0 | packages/tokens/tokens/overrides.json:969 | Foreground/Amount-total |
| palette.gold.937 | #100f0c | packages/tokens/tokens/overrides.json:1068 | Header/Payment/Background |
| palette.green.114 | #9fe2d8 | packages/tokens/tokens/overrides.json:1070 | Header/Payment/Background |
| palette.green.39 | #d3f5f0 | packages/tokens/tokens/overrides.json:1102 | Header/Payment/Shader-A |
| palette.gold.827 | #2c2418 | packages/tokens/tokens/overrides.json:1116 | Header/Payment/Shader-B |
| palette.green.98 | #a6e6de | packages/tokens/tokens/overrides.json:1118 | Header/Payment/Shader-B |
| palette.gold.969 | #080807 | packages/tokens/tokens/overrides.json:1132 | Header/Payment/Shader-C |
| palette.gold.671 | #54452a | packages/tokens/tokens/overrides.json:1148 | Header/Payment/Shader-D |
| palette.gold.212 | #c9a45c | packages/tokens/tokens/overrides.json:1164 | Header/Payment/Foil |
| palette.gold.922 | #14100a | packages/tokens/tokens/overrides.json:1180 | Card/Receive/Shader-A |
| palette.blue.890 | #041a1c | packages/tokens/tokens/overrides.json:1182 | Card/Receive/Shader-A |
| palette.gold.639 | #5c4419 | packages/tokens/tokens/overrides.json:1196 | Card/Receive/Shader-B |
| palette.blue.694 | #0f4a4e | packages/tokens/tokens/overrides.json:1198 | Card/Receive/Shader-B |
| palette.gold.957 | #0b0906 | packages/tokens/tokens/overrides.json:1212 | Card/Receive/Shader-C |
| palette.blue.929 | #021012 | packages/tokens/tokens/overrides.json:1214 | Card/Receive/Shader-C |
| palette.gold.213 | #c99636 | packages/tokens/tokens/overrides.json:1228 | Card/Receive/Shader-D |
| palette.red.71 | #ed1c24 | packages/tokens/tokens/overrides.json:1244 | Bank/Card/Accent/Techcombank |
| palette.green.478 | #00854a | packages/tokens/tokens/overrides.json:1260 | Bank/Card/Accent/Vietcombank |
| palette.gold.169 | #d4a42b | packages/tokens/tokens/overrides.json:1276 | Bank/Card/Accent/Bidv |
| palette.blue.322 | #006bad | packages/tokens/tokens/overrides.json:1292 | Bank/Card/Accent/Vietinbank |
| palette.red.114 | #e21f3d | packages/tokens/tokens/overrides.json:1308 | Bank/Card/Accent/Mb |
| palette.gold.31 | #f7941d | packages/tokens/tokens/overrides.json:1324 | Bank/Card/Accent/Lpbank |

## Semantic list by role

Alpha is separate from the referenced RGB primitive and retains exact shipped 8-bit alpha values.

### foreground

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.foreground.primary | {palette.grey.1000} | {palette.grey.76} | {palette.grey.1000} | — |
| color.foreground.secondary | {palette.grey.800} | {palette.grey.231} | {palette.grey.800} | — |
| color.foreground.tertiary | {palette.grey.500} | {palette.grey.400} | {palette.gsm-grey.70} | — |
| color.foreground.inverse | {palette.grey.00} | {palette.grey.1000} | {palette.grey.00} | — |
| color.foreground.inverse-strong | {palette.grey.1000} | {palette.grey.25} | {palette.gsm-cyan.70} | — |
| color.foreground.brand-secondary | {palette.green.600} | {palette.green.500} | {palette.gsm-cyan.80} | — |
| color.foreground.info | {palette.blue.910} | {palette.blue.400} | {palette.blue.600} | — |
| color.foreground.warning | {palette.yellow.533} | {palette.yellow.106} | {palette.gsm-orange.80} | — |
| color.foreground.danger | {palette.red.810} | {palette.red.43} | {palette.gsm-red.70} | — |
| color.foreground.success | {palette.green.810} | {palette.green.153} | {palette.gsm-green.70} | — |
| color.foreground.white | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| color.foreground.black | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| color.foreground.native | {palette.grey.1000} | {palette.grey.76} | {palette.gsm-grey.100} | — |
| color.foreground.on-brand | {palette.gold.950} | {palette.gold.950} | {palette.grey.00} | — |
| color.foreground.success-on-inverse | {palette.green.600} | {palette.green.500} | {palette.gsm-green.70} | — |
| color.foreground.caret | {palette.gold.400} | {palette.gold.400} | {palette.gsm-cyan.80} | — |
| color.foreground.placeholder | {palette.grey.500} | {palette.grey.400} | {palette.gsm-grey.70} | — |
| color.foreground.hint | {palette.grey.500} | {palette.grey.400} | {palette.gsm-grey.70} | — |
| color.foreground.amount-total | {palette.blue.910} | {palette.blue.59} | {palette.gsm-cyan.80} | — |

### background

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.background.surface-primary | {palette.grey.00} | {palette.grey.941} | {palette.grey.00} | — |
| color.background.surface-primary-muted | {palette.grey.25} | {palette.grey.950} | {palette.grey.25} | — |
| color.background.surface-primary-elevated | {palette.grey.00} | {palette.grey.900} | {palette.grey.00} | — |
| color.background.surface-sub-primary | {palette.grey.50} | {palette.grey.890} | {palette.gsm-grey.10} | — |
| color.background.surface-secondary | {palette.grey.150} | {palette.grey.800} | {palette.gsm-grey.20} | — |
| color.background.surface-tertiary | {palette.grey.200} | {palette.grey.820} | {palette.grey.200} | — |
| color.background.inverse-strong | {palette.grey.850} | {palette.grey.00} | {palette.gsm-cyan.70} | — |
| color.background.contextual-brand-subtle | {palette.grey.850} | {palette.grey.25} | {palette.gsm-cyan.70} | {"vp-light":0.050980392156862744,"vp-dark":0.050980392156862744,"gsm":0.050980392156862744} |
| color.background.contextual-brand-secondary | {palette.green.600} | {palette.green.400} | {palette.gsm-cyan.70} | — |
| color.background.contextual-brand-secondary-subtle | {palette.green.600} | {palette.green.400} | {palette.gsm-cyan.70} | {"vp-light":0.050980392156862744,"vp-dark":0.050980392156862744,"gsm":0.050980392156862744} |
| color.background.inverse-strong-pressed | {palette.grey.950} | {palette.grey.25} | {palette.gsm-cyan.80} | — |
| color.background.contextual-info | {palette.blue.500} | {palette.blue.450} | {palette.blue.500} | — |
| color.background.contextual-info-pressed | {palette.blue.600} | {palette.blue.500} | {palette.blue.600} | — |
| color.background.contextual-warning | {palette.yellow.39} | {palette.yellow.16} | {palette.gsm-orange.70} | — |
| color.background.contextual-danger | {palette.red.810} | {palette.red.43} | {palette.gsm-red.70} | — |
| color.background.contextual-success | {palette.green.810} | {palette.green.153} | {palette.gsm-green.70} | — |
| color.background.contextual-brand-subtle-alt | {palette.grey.50} | {palette.grey.900} | {palette.gsm-cyan.10} | — |
| color.background.contextual-info-subtle | {palette.blue.50} | {palette.blue.950} | {palette.blue.50} | — |
| color.background.contextual-warning-subtle | {palette.yellow.0} | {palette.yellow.749} | {palette.gsm-orange.10} | — |
| color.background.contextual-danger-subtle | {palette.red.0} | {palette.red.714} | {palette.gsm-red.10} | — |
| color.background.contextual-success-subtle | {palette.green.27} | {palette.green.792} | {palette.gsm-green.10} | — |
| color.background.contextual-inverse | {palette.grey.1000} | {palette.grey.00} | {palette.grey.1000} | — |
| color.background.contextual-white | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| color.background.contextual-black | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| color.background.contextual-overlay | {palette.grey.800} | {palette.grey.1001} | {palette.grey.800} | {"vp-light":0.6,"vp-dark":0.4,"gsm":0.6} |
| color.background.contextual-overlay-evaluated | {palette.grey.00} | {palette.grey.882} | {palette.grey.00} | {"vp-light":0.6,"vp-dark":0.6,"gsm":0.6} |
| color.background.contextual-overlay-btn | {palette.grey.961} | {palette.grey.00} | {palette.grey.961} | {"vp-light":0.050980392156862744,"vp-dark":0.10196078431372549,"gsm":0.050980392156862744} |
| color.background.contextual-progress-active | {palette.dark-matter.600} | {palette.dark-matter.400} | {palette.gsm-cyan.70} | — |
| color.background.contextual-overlay-strong | {palette.grey.1000} | {palette.grey.1001} | {palette.grey.1000} | {"vp-light":0.8,"vp-dark":0.8,"gsm":0.8} |
| color.background.contextual-glass | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | {"vp-light":0.1607843137254902,"vp-dark":0.10196078431372549,"gsm":0.1607843137254902} |
| color.background.brand | {palette.gold.400} | {palette.gold.400} | {palette.gsm-cyan.70} | — |

### border

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.border.bold-primary | {palette.grey.400} | {palette.grey.700} | {palette.gsm-grey.40} | — |
| color.border.primary | {palette.grey.200} | {palette.grey.800} | {palette.gsm-grey.20} | — |
| color.border.secondary | {palette.grey.100} | {palette.grey.900} | {palette.gsm-grey.10} | — |
| color.border.tertiary | {palette.grey.50} | {palette.grey.950} | {palette.gsm-grey.10} | — |
| color.border.on-surface | {palette.grey.00} | {palette.grey.1000} | {palette.grey.00} | — |
| color.border.inverse-strong | {palette.grey.950} | {palette.grey.00} | {palette.gsm-cyan.70} | — |
| color.border.brand-secondary | {palette.green.600} | {palette.green.400} | {palette.gsm-cyan.70} | — |
| color.border.info | {palette.cyan.500} | {palette.cyan.400} | {palette.cyan.500} | — |
| color.border.warning | {palette.yellow.500} | {palette.yellow.400} | {palette.gsm-orange.70} | — |
| color.border.danger | {palette.red.810} | {palette.red.43} | {palette.gsm-red.70} | — |
| color.border.success | {palette.green.810} | {palette.green.153} | {palette.gsm-green.70} | — |
| color.border.glass | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | {"vp-light":0.34901960784313724,"vp-dark":0.23921568627450981,"gsm":0.34901960784313724} |
| color.border.focus-ring | {palette.grey.1000} | {palette.grey.76} | {palette.gsm-grey.90} | — |
| color.border.danger-subtle | {palette.red.200} | {palette.red.800} | {palette.gsm-red.30} | — |

### decor

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.decor.foreground-lime | {palette.lime.500} | {palette.lime.500} | {palette.lime.500} | — |
| color.decor.foreground-indigo | {palette.indigo.500} | {palette.indigo.500} | {palette.indigo.500} | — |
| color.decor.foreground-rose | {palette.rose.500} | {palette.rose.500} | {palette.rose.500} | — |
| color.decor.foreground-cyan | {palette.cyan.500} | {palette.cyan.500} | {palette.cyan.500} | — |
| color.decor.foreground-green | {palette.green.500} | {palette.green.500} | {palette.green.500} | — |
| color.decor.foreground-purple | {palette.purple.500} | {palette.purple.500} | {palette.purple.500} | — |
| color.decor.foreground-orange | {palette.orange.500} | {palette.orange.500} | {palette.orange.500} | — |
| color.decor.foreground-teal | {palette.teal.500} | {palette.teal.500} | {palette.teal.500} | — |
| color.decor.foreground-yellow | {palette.yellow.500} | {palette.yellow.500} | {palette.yellow.500} | — |
| color.decor.foreground-fuchsia | {palette.fuchsia.500} | {palette.fuchsia.500} | {palette.fuchsia.500} | — |
| color.decor.foreground-blue | {palette.blue.500} | {palette.blue.500} | {palette.blue.500} | — |
| color.decor.background-lime-subtle | {palette.lime.50} | {palette.lime.950} | {palette.lime.50} | — |
| color.decor.background-indigo-subtle | {palette.indigo.50} | {palette.indigo.950} | {palette.indigo.50} | — |
| color.decor.background-rose-subtle | {palette.rose.50} | {palette.rose.950} | {palette.rose.50} | — |
| color.decor.background-cyan-subtle | {palette.cyan.50} | {palette.cyan.950} | {palette.cyan.50} | — |
| color.decor.background-green-subtle | {palette.green.50} | {palette.green.950} | {palette.green.50} | — |
| color.decor.background-purple-subtle | {palette.indigo.50} | {palette.purple.950} | {palette.indigo.50} | — |
| color.decor.background-orange-subtle | {palette.orange.50} | {palette.orange.950} | {palette.orange.50} | — |
| color.decor.background-teal-subtle | {palette.teal.50} | {palette.teal.950} | {palette.teal.50} | — |
| color.decor.background-yellow-subtle | {palette.yellow.50} | {palette.yellow.950} | {palette.yellow.50} | — |
| color.decor.background-fuchsia-subtle | {palette.fuchsia.50} | {palette.fuchsia.950} | {palette.fuchsia.50} | — |
| color.decor.background-blue-subtle | {palette.blue.50} | {palette.blue.950} | {palette.blue.50} | — |
| color.decor.background-blue-subtle-2 | {palette.cyan.50} | {palette.blue.950} | {palette.cyan.50} | — |

### disabled

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.disabled.foreground | {palette.grey.400} | {palette.grey.500} | {palette.gsm-grey.60} | — |
| color.disabled.background | {palette.grey.200} | {palette.grey.600} | {palette.grey.200} | — |
| color.disabled.border | {palette.grey.100} | {palette.grey.750} | {palette.gsm-grey.10} | — |

### component

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.component.background-toast | {palette.grey.800} | {palette.grey.750} | {palette.grey.800} | — |
| color.component.background-island | {palette.grey.00} | {palette.grey.900} | {palette.grey.00} | — |
| color.component.background-search | {palette.grey.150} | {palette.grey.900} | {palette.gsm-grey.20} | — |
| color.component.background-secondary-btn | {palette.grey.961} | {palette.grey.00} | {palette.grey.961} | {"vp-light":0.050980392156862744,"vp-dark":0.10196078431372549,"gsm":0.050980392156862744} |
| color.component.background-masker-top | {palette.grey.00} | {palette.grey.1001} | {palette.grey.00} | {"vp-light":0,"vp-dark":0,"gsm":0} |
| color.component.background-masker-bot | {palette.grey.00} | {palette.grey.1000} | {palette.grey.00} | — |
| color.component.header-payment-background | {palette.gold.937} | {palette.gold.937} | {palette.green.114} | — |
| color.component.header-payment-foreground | {palette.grey.00} | {palette.grey.00} | {palette.grey.1000} | — |
| color.component.header-payment-shader-a | {palette.gold.937} | {palette.gold.937} | {palette.green.39} | — |
| color.component.header-payment-shader-b | {palette.gold.827} | {palette.gold.827} | {palette.green.98} | — |
| color.component.header-payment-shader-c | {palette.gold.969} | {palette.gold.969} | {palette.green.98} | — |
| color.component.header-payment-shader-d | {palette.gold.671} | {palette.gold.671} | {palette.green.98} | — |
| color.component.header-payment-foil | {palette.gold.212} | {palette.gold.212} | {palette.green.98} | — |
| color.component.card-receive-shader-a | {palette.gold.922} | {palette.gold.922} | {palette.blue.890} | — |
| color.component.card-receive-shader-b | {palette.gold.639} | {palette.gold.639} | {palette.blue.694} | — |
| color.component.card-receive-shader-c | {palette.gold.957} | {palette.gold.957} | {palette.blue.929} | — |
| color.component.card-receive-shader-d | {palette.gold.213} | {palette.gold.213} | {palette.gsm-cyan.70} | — |
| color.component.bank-card-accent-techcombank | {palette.red.71} | {palette.red.71} | {palette.red.71} | — |
| color.component.bank-card-accent-vietcombank | {palette.green.478} | {palette.green.478} | {palette.green.478} | — |
| color.component.bank-card-accent-bidv | {palette.gold.169} | {palette.gold.169} | {palette.gold.169} | — |
| color.component.bank-card-accent-vietinbank | {palette.blue.322} | {palette.blue.322} | {palette.blue.322} | — |
| color.component.bank-card-accent-mb | {palette.red.114} | {palette.red.114} | {palette.red.114} | — |
| color.component.bank-card-accent-lpbank | {palette.gold.31} | {palette.gold.31} | {palette.gold.31} | — |

### button

| Token | vp-light | vp-dark | gsm | Alpha by mode |
|---|---|---|---|---|
| color.button.primary-drop-shadow-color | {palette.grey.1001} | {palette.grey.00} | {palette.grey.1001} | {"vp-light":0,"vp-dark":0,"gsm":0.03137254901960784} |
| color.button.primary-inner-shadow-color | {palette.grey.1001} | {palette.grey.00} | {palette.grey.00} | {"vp-light":0,"vp-dark":0,"gsm":0.12156862745098039} |
| color.button.primary-border-color | {palette.grey.1001} | {palette.grey.00} | {palette.grey.1001} | {"vp-light":0,"vp-dark":0,"gsm":0.12941176470588237} |
| color.button.secondary-border-color | {palette.grey.1001} | {palette.grey.00} | {palette.grey.1001} | {"vp-light":0,"vp-dark":0,"gsm":0.12941176470588237} |
| color.button.secondary-background | {palette.grey.961} | {palette.grey.00} | {palette.grey.961} | {"vp-light":0.050980392156862744,"vp-dark":0.10196078431372549,"gsm":0.050980392156862744} |
| color.button.secondary-foreground | {palette.grey.1000} | {palette.grey.76} | {palette.grey.1000} | — |
| color.button.secondary-outline | {palette.grey.200} | {palette.grey.800} | {palette.gsm-cyan.70} | — |
| color.button.primary-background | {color.background.brand} | {color.background.brand} | {color.background.brand} | — |
| color.button.primary-foreground | {color.foreground.on-brand} | {color.foreground.on-brand} | {color.foreground.on-brand} | — |

## Typo fixes

- Background/Surface/Primrary-evaluated → color.background.surface-primary-elevated.
- Background/Contextual/Brand-ssecondary-subtle → color.background.contextual-brand-secondary-subtle.
- Original Figma names remain in metadata for traceability.

## Colour aliases · 222

All 222 names inventoried in the --vsp-colors-* / --vsp-dls-color-* namespaces resolve identically in every declared mode. Where old dls-color names had root-only values, mode aliases preserve that fixed value rather than adopting a changing semantic. Scope evidence is stored alongside each alias in source metadata. Alpha overrides preserve literal values for fixed legacy names.

| Legacy | vp-light | vp-dark | gsm | Alpha |
|---|---|---|---|---|
| --vsp-colors-foregroundPrimary | {color.foreground.primary} | {color.foreground.primary} | {color.foreground.primary} | — |
| --vsp-colors-foregroundSecondary | {color.foreground.secondary} | {color.foreground.secondary} | {color.foreground.secondary} | — |
| --vsp-colors-foregroundTertiary | {color.foreground.tertiary} | {color.foreground.tertiary} | {color.foreground.tertiary} | — |
| --vsp-colors-foregroundInverse | {color.foreground.inverse} | {color.foreground.inverse} | {color.foreground.inverse} | — |
| --vsp-colors-foregroundBrand | {color.foreground.inverse-strong} | {color.foreground.inverse-strong} | {color.foreground.inverse-strong} | — |
| --vsp-colors-foregroundBrandSecondary | {color.foreground.brand-secondary} | {color.foreground.brand-secondary} | {color.foreground.brand-secondary} | — |
| --vsp-colors-foregroundInfo | {color.foreground.info} | {color.foreground.info} | {color.foreground.info} | — |
| --vsp-colors-foregroundWarning | {color.foreground.warning} | {color.foreground.warning} | {color.foreground.warning} | — |
| --vsp-colors-foregroundDanger | {color.foreground.danger} | {color.foreground.danger} | {color.foreground.danger} | — |
| --vsp-colors-foregroundSuccess | {color.foreground.success} | {color.foreground.success} | {color.foreground.success} | — |
| --vsp-colors-foregroundWhite | {color.foreground.white} | {color.foreground.white} | {color.foreground.white} | — |
| --vsp-colors-foregroundBlack | {color.foreground.black} | {color.foreground.black} | {color.foreground.black} | — |
| --vsp-colors-backgroundSurfacePrimary | {color.background.surface-primary} | {color.background.surface-primary} | {color.background.surface-primary} | — |
| --vsp-colors-backgroundSurfacePrimaryMuted | {color.background.surface-primary-muted} | {color.background.surface-primary-muted} | {color.background.surface-primary-muted} | — |
| --vsp-colors-backgroundSurfacePrimraryEvaluated | {color.background.surface-primary-elevated} | {color.background.surface-primary-elevated} | {color.background.surface-primary-elevated} | — |
| --vsp-colors-backgroundSurfaceSubPrimary | {color.background.surface-sub-primary} | {color.background.surface-sub-primary} | {color.background.surface-sub-primary} | — |
| --vsp-colors-backgroundSurfaceSecondary | {color.background.surface-secondary} | {color.background.surface-secondary} | {color.background.surface-secondary} | — |
| --vsp-colors-backgroundSurfaceTertiary | {color.background.surface-tertiary} | {color.background.surface-tertiary} | {color.background.surface-tertiary} | — |
| --vsp-colors-backgroundContextualBrand | {color.background.inverse-strong} | {color.background.inverse-strong} | {color.background.inverse-strong} | — |
| --vsp-colors-backgroundContextualBrandSubtle | {color.background.contextual-brand-subtle} | {color.background.contextual-brand-subtle} | {color.background.contextual-brand-subtle} | — |
| --vsp-colors-backgroundContextualBrandSecondary | {color.background.contextual-brand-secondary} | {color.background.contextual-brand-secondary} | {color.background.contextual-brand-secondary} | — |
| --vsp-colors-backgroundContextualBrandSsecondarySubtle | {color.background.contextual-brand-secondary-subtle} | {color.background.contextual-brand-secondary-subtle} | {color.background.contextual-brand-secondary-subtle} | — |
| --vsp-colors-backgroundContextualBrandPressed | {color.background.inverse-strong-pressed} | {color.background.inverse-strong-pressed} | {color.background.inverse-strong-pressed} | — |
| --vsp-colors-backgroundContextualInfo | {color.background.contextual-info} | {color.background.contextual-info} | {color.background.contextual-info} | — |
| --vsp-colors-backgroundContextualInfoPressed | {color.background.contextual-info-pressed} | {color.background.contextual-info-pressed} | {color.background.contextual-info-pressed} | — |
| --vsp-colors-backgroundContextualWarning | {color.background.contextual-warning} | {color.background.contextual-warning} | {color.background.contextual-warning} | — |
| --vsp-colors-backgroundContextualDanger | {color.background.contextual-danger} | {color.background.contextual-danger} | {color.background.contextual-danger} | — |
| --vsp-colors-backgroundContextualSuccess | {color.background.contextual-success} | {color.background.contextual-success} | {color.background.contextual-success} | — |
| --vsp-colors-backgroundContextualBrandSubtleAlt | {color.background.contextual-brand-subtle-alt} | {color.background.contextual-brand-subtle-alt} | {color.background.contextual-brand-subtle-alt} | — |
| --vsp-colors-backgroundContextualInfoSubtle | {color.background.contextual-info-subtle} | {color.background.contextual-info-subtle} | {color.background.contextual-info-subtle} | — |
| --vsp-colors-backgroundContextualWarningSubtle | {color.background.contextual-warning-subtle} | {color.background.contextual-warning-subtle} | {color.background.contextual-warning-subtle} | — |
| --vsp-colors-backgroundContextualDangerSubtle | {color.background.contextual-danger-subtle} | {color.background.contextual-danger-subtle} | {color.background.contextual-danger-subtle} | — |
| --vsp-colors-backgroundContextualSuccessSubtle | {color.background.contextual-success-subtle} | {color.background.contextual-success-subtle} | {color.background.contextual-success-subtle} | — |
| --vsp-colors-backgroundContextualInverse | {color.background.contextual-inverse} | {color.background.contextual-inverse} | {color.background.contextual-inverse} | — |
| --vsp-colors-backgroundContextualWhite | {color.background.contextual-white} | {color.background.contextual-white} | {color.background.contextual-white} | — |
| --vsp-colors-backgroundContextualBlack | {color.background.contextual-black} | {color.background.contextual-black} | {color.background.contextual-black} | — |
| --vsp-colors-backgroundContextualOverlay | {color.background.contextual-overlay} | {color.background.contextual-overlay} | {color.background.contextual-overlay} | — |
| --vsp-colors-backgroundContextualOverlayEvaluated | {color.background.contextual-overlay-evaluated} | {color.background.contextual-overlay-evaluated} | {color.background.contextual-overlay-evaluated} | — |
| --vsp-colors-backgroundContextualOverlayBtn | {color.background.contextual-overlay-btn} | {color.background.contextual-overlay-btn} | {color.background.contextual-overlay-btn} | — |
| --vsp-colors-borderBoldPrimary | {color.border.bold-primary} | {color.border.bold-primary} | {color.border.bold-primary} | — |
| --vsp-colors-borderPrimary | {color.border.primary} | {color.border.primary} | {color.border.primary} | — |
| --vsp-colors-borderSecondary | {color.border.secondary} | {color.border.secondary} | {color.border.secondary} | — |
| --vsp-colors-borderTertiary | {color.border.tertiary} | {color.border.tertiary} | {color.border.tertiary} | — |
| --vsp-colors-borderOnsurface | {color.border.on-surface} | {color.border.on-surface} | {color.border.on-surface} | — |
| --vsp-colors-borderBrand | {color.border.inverse-strong} | {color.border.inverse-strong} | {color.border.inverse-strong} | — |
| --vsp-colors-borderBrandSecondary | {color.border.brand-secondary} | {color.border.brand-secondary} | {color.border.brand-secondary} | — |
| --vsp-colors-borderInfo | {color.border.info} | {color.border.info} | {color.border.info} | — |
| --vsp-colors-borderWarning | {color.border.warning} | {color.border.warning} | {color.border.warning} | — |
| --vsp-colors-borderDanger | {color.border.danger} | {color.border.danger} | {color.border.danger} | — |
| --vsp-colors-borderSuccess | {color.border.success} | {color.border.success} | {color.border.success} | — |
| --vsp-colors-decorForegroundLime | {color.decor.foreground-lime} | {color.decor.foreground-lime} | {color.decor.foreground-lime} | — |
| --vsp-colors-decorForegroundIndigo | {color.decor.foreground-indigo} | {color.decor.foreground-indigo} | {color.decor.foreground-indigo} | — |
| --vsp-colors-decorForegroundRose | {color.decor.foreground-rose} | {color.decor.foreground-rose} | {color.decor.foreground-rose} | — |
| --vsp-colors-decorForegroundCyan | {color.decor.foreground-cyan} | {color.decor.foreground-cyan} | {color.decor.foreground-cyan} | — |
| --vsp-colors-decorForegroundGreen | {color.decor.foreground-green} | {color.decor.foreground-green} | {color.decor.foreground-green} | — |
| --vsp-colors-decorForegroundPurple | {color.decor.foreground-purple} | {color.decor.foreground-purple} | {color.decor.foreground-purple} | — |
| --vsp-colors-decorForegroundOrange | {color.decor.foreground-orange} | {color.decor.foreground-orange} | {color.decor.foreground-orange} | — |
| --vsp-colors-decorForegroundTeal | {color.decor.foreground-teal} | {color.decor.foreground-teal} | {color.decor.foreground-teal} | — |
| --vsp-colors-decorForegroundYellow | {color.decor.foreground-yellow} | {color.decor.foreground-yellow} | {color.decor.foreground-yellow} | — |
| --vsp-colors-decorForegroundFuchsia | {color.decor.foreground-fuchsia} | {color.decor.foreground-fuchsia} | {color.decor.foreground-fuchsia} | — |
| --vsp-colors-decorForegroundBlue | {color.decor.foreground-blue} | {color.decor.foreground-blue} | {color.decor.foreground-blue} | — |
| --vsp-colors-decorBackgroundLimeSubtle | {color.decor.background-lime-subtle} | {color.decor.background-lime-subtle} | {color.decor.background-lime-subtle} | — |
| --vsp-colors-decorBackgroundIndigoSubtle | {color.decor.background-indigo-subtle} | {color.decor.background-indigo-subtle} | {color.decor.background-indigo-subtle} | — |
| --vsp-colors-decorBackgroundRoseSubtle | {color.decor.background-rose-subtle} | {color.decor.background-rose-subtle} | {color.decor.background-rose-subtle} | — |
| --vsp-colors-decorBackgroundCyanSubtle | {color.decor.background-cyan-subtle} | {color.decor.background-cyan-subtle} | {color.decor.background-cyan-subtle} | — |
| --vsp-colors-decorBackgroundGreenSubtle | {color.decor.background-green-subtle} | {color.decor.background-green-subtle} | {color.decor.background-green-subtle} | — |
| --vsp-colors-decorBackgroundPurpleSubtle | {color.decor.background-purple-subtle} | {color.decor.background-purple-subtle} | {color.decor.background-purple-subtle} | — |
| --vsp-colors-decorBackgroundOrangeSubtle | {color.decor.background-orange-subtle} | {color.decor.background-orange-subtle} | {color.decor.background-orange-subtle} | — |
| --vsp-colors-decorBackgroundTealSubtle | {color.decor.background-teal-subtle} | {color.decor.background-teal-subtle} | {color.decor.background-teal-subtle} | — |
| --vsp-colors-decorBackgroundYellowSubtle | {color.decor.background-yellow-subtle} | {color.decor.background-yellow-subtle} | {color.decor.background-yellow-subtle} | — |
| --vsp-colors-decorBackgroundFuchsiaSubtle | {color.decor.background-fuchsia-subtle} | {color.decor.background-fuchsia-subtle} | {color.decor.background-fuchsia-subtle} | — |
| --vsp-colors-decorBackgroundBlueSubtle | {color.decor.background-blue-subtle} | {color.decor.background-blue-subtle} | {color.decor.background-blue-subtle} | — |
| --vsp-colors-decorBackgroundBlueSubtle2 | {color.decor.background-blue-subtle-2} | {color.decor.background-blue-subtle-2} | {color.decor.background-blue-subtle-2} | — |
| --vsp-colors-disabledForeground | {color.disabled.foreground} | {color.disabled.foreground} | {color.disabled.foreground} | — |
| --vsp-colors-disabledBackground | {color.disabled.background} | {color.disabled.background} | {color.disabled.background} | — |
| --vsp-colors-disabledBorder | {color.disabled.border} | {color.disabled.border} | {color.disabled.border} | — |
| --vsp-colors-componentBackgroundToast | {color.component.background-toast} | {color.component.background-toast} | {color.component.background-toast} | — |
| --vsp-colors-componentBackgroundIsland | {color.component.background-island} | {color.component.background-island} | {color.component.background-island} | — |
| --vsp-colors-componentBackgroundSearch | {color.component.background-search} | {color.component.background-search} | {color.component.background-search} | — |
| --vsp-colors-componentBackgroundSecondaryBtn | {color.component.background-secondary-btn} | {color.component.background-secondary-btn} | {color.component.background-secondary-btn} | — |
| --vsp-colors-componentBackgroundMaskerTop | {color.component.background-masker-top} | {color.component.background-masker-top} | {color.component.background-masker-top} | — |
| --vsp-colors-componentBackgroundMaskerBot | {color.component.background-masker-bot} | {color.component.background-masker-bot} | {color.component.background-masker-bot} | — |
| --vsp-colors-buttonPrimaryDropShadowColor | {color.button.primary-drop-shadow-color} | {color.button.primary-drop-shadow-color} | {color.button.primary-drop-shadow-color} | — |
| --vsp-colors-buttonPrimaryInnerShadowColor | {color.button.primary-inner-shadow-color} | {color.button.primary-inner-shadow-color} | {color.button.primary-inner-shadow-color} | — |
| --vsp-colors-buttonPrimaryBorderColor | {color.button.primary-border-color} | {color.button.primary-border-color} | {color.button.primary-border-color} | — |
| --vsp-colors-buttonSecondaryBorderColor | {color.button.secondary-border-color} | {color.button.secondary-border-color} | {color.button.secondary-border-color} | — |
| --vsp-colors-backgroundContextualProgressActive | {color.background.contextual-progress-active} | {color.background.contextual-progress-active} | {color.background.contextual-progress-active} | — |
| --vsp-colors-backgroundContextualOverlayStrong | {color.background.contextual-overlay-strong} | {color.background.contextual-overlay-strong} | {color.background.contextual-overlay-strong} | — |
| --vsp-colors-backgroundContextualGlass | {color.background.contextual-glass} | {color.background.contextual-glass} | {color.background.contextual-glass} | — |
| --vsp-colors-borderGlass | {color.border.glass} | {color.border.glass} | {color.border.glass} | — |
| --vsp-colors-foregroundNative | {color.foreground.native} | {color.foreground.native} | {color.foreground.native} | — |
| --vsp-colors-foregroundOnBrand | {palette.grey.00} | {palette.grey.1000} | {color.foreground.on-brand} | — |
| --vsp-colors-foregroundSuccessOnInverse | {color.foreground.success-on-inverse} | {color.foreground.success-on-inverse} | {color.foreground.success-on-inverse} | — |
| --vsp-colors-foregroundCaret | {color.foreground.caret} | {color.foreground.caret} | {color.foreground.caret} | — |
| --vsp-colors-borderFocusRing | {color.border.focus-ring} | {color.border.focus-ring} | {color.border.focus-ring} | — |
| --vsp-colors-borderDangerSubtle | {color.border.danger-subtle} | {color.border.danger-subtle} | {color.border.danger-subtle} | — |
| --vsp-colors-foregroundPlaceholder | {color.foreground.placeholder} | {color.foreground.placeholder} | {color.foreground.placeholder} | — |
| --vsp-colors-foregroundHint | {color.foreground.hint} | {color.foreground.hint} | {color.foreground.hint} | — |
| --vsp-colors-buttonSecondaryBackground | {color.button.secondary-background} | {color.button.secondary-background} | {color.button.secondary-background} | — |
| --vsp-colors-buttonSecondaryForeground | {color.button.secondary-foreground} | {color.button.secondary-foreground} | {color.button.secondary-foreground} | — |
| --vsp-colors-buttonSecondaryOutline | {color.button.secondary-outline} | {color.button.secondary-outline} | {color.button.secondary-outline} | — |
| --vsp-colors-buttonPrimaryBackground | {palette.gold.400} | {palette.gold.400} | {palette.gsm-cyan.70} | — |
| --vsp-colors-buttonPrimaryForeground | {palette.gold.950} | {palette.gold.950} | {palette.grey.00} | — |
| --vsp-colors-foregroundAmountTotal | {color.foreground.amount-total} | {color.foreground.amount-total} | {color.foreground.amount-total} | — |
| --vsp-colors-headerPaymentBackground | {color.component.header-payment-background} | {color.component.header-payment-background} | {color.component.header-payment-background} | — |
| --vsp-colors-headerPaymentForeground | {color.component.header-payment-foreground} | {color.component.header-payment-foreground} | {color.component.header-payment-foreground} | — |
| --vsp-colors-headerPaymentShaderA | {color.component.header-payment-shader-a} | {color.component.header-payment-shader-a} | {color.component.header-payment-shader-a} | — |
| --vsp-colors-headerPaymentShaderB | {color.component.header-payment-shader-b} | {color.component.header-payment-shader-b} | {color.component.header-payment-shader-b} | — |
| --vsp-colors-headerPaymentShaderC | {color.component.header-payment-shader-c} | {color.component.header-payment-shader-c} | {color.component.header-payment-shader-c} | — |
| --vsp-colors-headerPaymentShaderD | {color.component.header-payment-shader-d} | {color.component.header-payment-shader-d} | {color.component.header-payment-shader-d} | — |
| --vsp-colors-headerPaymentFoil | {color.component.header-payment-foil} | {color.component.header-payment-foil} | {color.component.header-payment-foil} | — |
| --vsp-colors-cardReceiveShaderA | {color.component.card-receive-shader-a} | {color.component.card-receive-shader-a} | {color.component.card-receive-shader-a} | — |
| --vsp-colors-cardReceiveShaderB | {color.component.card-receive-shader-b} | {color.component.card-receive-shader-b} | {color.component.card-receive-shader-b} | — |
| --vsp-colors-cardReceiveShaderC | {color.component.card-receive-shader-c} | {color.component.card-receive-shader-c} | {color.component.card-receive-shader-c} | — |
| --vsp-colors-cardReceiveShaderD | {color.component.card-receive-shader-d} | {color.component.card-receive-shader-d} | {color.component.card-receive-shader-d} | — |
| --vsp-colors-bankCardAccentTechcombank | {color.component.bank-card-accent-techcombank} | {color.component.bank-card-accent-techcombank} | {color.component.bank-card-accent-techcombank} | — |
| --vsp-colors-bankCardAccentVietcombank | {color.component.bank-card-accent-vietcombank} | {color.component.bank-card-accent-vietcombank} | {color.component.bank-card-accent-vietcombank} | — |
| --vsp-colors-bankCardAccentBidv | {color.component.bank-card-accent-bidv} | {color.component.bank-card-accent-bidv} | {color.component.bank-card-accent-bidv} | — |
| --vsp-colors-bankCardAccentVietinbank | {color.component.bank-card-accent-vietinbank} | {color.component.bank-card-accent-vietinbank} | {color.component.bank-card-accent-vietinbank} | — |
| --vsp-colors-bankCardAccentMb | {color.component.bank-card-accent-mb} | {color.component.bank-card-accent-mb} | {color.component.bank-card-accent-mb} | — |
| --vsp-colors-bankCardAccentLpbank | {color.component.bank-card-accent-lpbank} | {color.component.bank-card-accent-lpbank} | {color.component.bank-card-accent-lpbank} | — |
| --vsp-dls-color-foreground-primary | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-foreground-secondary | {palette.grey.800} | {palette.grey.800} | {palette.grey.800} | — |
| --vsp-dls-color-foreground-tertiary | {palette.grey.500} | {palette.grey.500} | {palette.grey.500} | — |
| --vsp-dls-color-foreground-inverse | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-foreground-brand | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-foreground-brand-secondary | {palette.green.600} | {palette.green.600} | {palette.green.600} | — |
| --vsp-dls-color-foreground-info | {palette.blue.600} | {palette.blue.600} | {palette.blue.600} | — |
| --vsp-dls-color-foreground-warning | {palette.yellow.700} | {palette.yellow.700} | {palette.yellow.700} | — |
| --vsp-dls-color-foreground-danger | {palette.red.600} | {palette.red.600} | {palette.red.600} | — |
| --vsp-dls-color-foreground-success | {palette.green.800} | {palette.green.800} | {palette.green.800} | — |
| --vsp-dls-color-foreground-white | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-foreground-black | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-background-surface-primary | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-background-surface-primary-muted | {palette.grey.25} | {palette.grey.25} | {palette.grey.25} | — |
| --vsp-dls-color-background-surface-primrary-evaluated | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-background-surface-sub-primary | {palette.grey.50} | {palette.grey.50} | {palette.grey.50} | — |
| --vsp-dls-color-background-surface-secondary | {palette.grey.150} | {palette.grey.150} | {palette.grey.150} | — |
| --vsp-dls-color-background-surface-tertiary | {palette.grey.200} | {palette.grey.200} | {palette.grey.200} | — |
| --vsp-dls-color-background-contextual-brand | {palette.grey.850} | {palette.grey.850} | {palette.grey.850} | — |
| --vsp-dls-color-background-contextual-brand-subtle | {color.background.contextual-brand-subtle} | {palette.grey.850} | {palette.grey.850} | {"vp-dark":0.050980392156862744,"gsm":0.050980392156862744} |
| --vsp-dls-color-background-contextual-brand-secondary | {palette.green.600} | {palette.green.600} | {palette.green.600} | — |
| --vsp-dls-color-background-contextual-brand-ssecondary-subtle | {color.background.contextual-brand-secondary-subtle} | {palette.green.600} | {palette.green.600} | {"vp-dark":0.050980392156862744,"gsm":0.050980392156862744} |
| --vsp-dls-color-background-contextual-brand-pressed | {palette.grey.950} | {palette.grey.950} | {palette.grey.950} | — |
| --vsp-dls-color-background-contextual-info | {palette.blue.500} | {palette.blue.500} | {palette.blue.500} | — |
| --vsp-dls-color-background-contextual-info-pressed | {palette.blue.600} | {palette.blue.600} | {palette.blue.600} | — |
| --vsp-dls-color-background-contextual-warning | {palette.yellow.500} | {palette.yellow.500} | {palette.yellow.500} | — |
| --vsp-dls-color-background-contextual-danger | {palette.red.500} | {palette.red.500} | {palette.red.500} | — |
| --vsp-dls-color-background-contextual-success | {palette.green.600} | {palette.green.600} | {palette.green.600} | — |
| --vsp-dls-color-background-contextual-brand-subtle-alt | {palette.grey.50} | {palette.grey.50} | {palette.grey.50} | — |
| --vsp-dls-color-background-contextual-info-subtle | {palette.blue.50} | {palette.blue.50} | {palette.blue.50} | — |
| --vsp-dls-color-background-contextual-warning-subtle | {palette.yellow.50} | {palette.yellow.50} | {palette.yellow.50} | — |
| --vsp-dls-color-background-contextual-danger-subtle | {palette.red.50} | {palette.red.50} | {palette.red.50} | — |
| --vsp-dls-color-background-contextual-success-subtle | {palette.green.50} | {palette.green.50} | {palette.green.50} | — |
| --vsp-dls-color-background-contextual-inverse | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-background-contextual-white | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-background-contextual-black | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-background-contextual-overlay | {palette.grey.801} | {palette.grey.801} | {palette.grey.801} | — |
| --vsp-dls-color-background-contextual-overlay-evaluated | {color.background.contextual-overlay-evaluated} | {palette.grey.00} | {color.background.contextual-overlay-evaluated} | {"vp-dark":0.6} |
| --vsp-dls-color-background-contextual-overlay-btn | {palette.grey.2} | {palette.grey.2} | {palette.grey.2} | — |
| --vsp-dls-color-border-bold-primary | {palette.grey.400} | {palette.grey.400} | {palette.grey.400} | — |
| --vsp-dls-color-border-primary | {palette.grey.200} | {palette.grey.200} | {palette.grey.200} | — |
| --vsp-dls-color-border-secondary | {palette.grey.100} | {palette.grey.100} | {palette.grey.100} | — |
| --vsp-dls-color-border-tertiary | {palette.grey.50} | {palette.grey.50} | {palette.grey.50} | — |
| --vsp-dls-color-border-onsurface | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-border-brand | {palette.grey.950} | {palette.grey.950} | {palette.grey.950} | — |
| --vsp-dls-color-border-brand-secondary | {palette.green.600} | {palette.green.600} | {palette.green.600} | — |
| --vsp-dls-color-border-info | {palette.cyan.500} | {palette.cyan.500} | {palette.cyan.500} | — |
| --vsp-dls-color-border-warning | {palette.yellow.500} | {palette.yellow.500} | {palette.yellow.500} | — |
| --vsp-dls-color-border-danger | {palette.red.500} | {palette.red.500} | {palette.red.500} | — |
| --vsp-dls-color-border-success | {palette.green.600} | {palette.green.600} | {palette.green.600} | — |
| --vsp-dls-color-decor-foreground-lime | {palette.lime.500} | {palette.lime.500} | {palette.lime.500} | — |
| --vsp-dls-color-decor-foreground-indigo | {palette.indigo.500} | {palette.indigo.500} | {palette.indigo.500} | — |
| --vsp-dls-color-decor-foreground-rose | {palette.rose.500} | {palette.rose.500} | {palette.rose.500} | — |
| --vsp-dls-color-decor-foreground-cyan | {palette.cyan.500} | {palette.cyan.500} | {palette.cyan.500} | — |
| --vsp-dls-color-decor-foreground-green | {palette.green.500} | {palette.green.500} | {palette.green.500} | — |
| --vsp-dls-color-decor-foreground-purple | {palette.purple.500} | {palette.purple.500} | {palette.purple.500} | — |
| --vsp-dls-color-decor-foreground-orange | {palette.orange.500} | {palette.orange.500} | {palette.orange.500} | — |
| --vsp-dls-color-decor-foreground-teal | {palette.teal.500} | {palette.teal.500} | {palette.teal.500} | — |
| --vsp-dls-color-decor-foreground-yellow | {palette.yellow.500} | {palette.yellow.500} | {palette.yellow.500} | — |
| --vsp-dls-color-decor-foreground-fuchsia | {palette.fuchsia.500} | {palette.fuchsia.500} | {palette.fuchsia.500} | — |
| --vsp-dls-color-decor-foreground-blue | {palette.blue.500} | {palette.blue.500} | {palette.blue.500} | — |
| --vsp-dls-color-decor-background-lime-subtle | {palette.lime.50} | {palette.lime.50} | {palette.lime.50} | — |
| --vsp-dls-color-decor-background-indigo-subtle | {palette.indigo.50} | {palette.indigo.50} | {palette.indigo.50} | — |
| --vsp-dls-color-decor-background-rose-subtle | {palette.rose.50} | {palette.rose.50} | {palette.rose.50} | — |
| --vsp-dls-color-decor-background-cyan-subtle | {palette.cyan.50} | {palette.cyan.50} | {palette.cyan.50} | — |
| --vsp-dls-color-decor-background-green-subtle | {palette.green.50} | {palette.green.50} | {palette.green.50} | — |
| --vsp-dls-color-decor-background-purple-subtle | {palette.indigo.50} | {palette.indigo.50} | {palette.indigo.50} | — |
| --vsp-dls-color-decor-background-orange-subtle | {palette.orange.50} | {palette.orange.50} | {palette.orange.50} | — |
| --vsp-dls-color-decor-background-teal-subtle | {palette.teal.50} | {palette.teal.50} | {palette.teal.50} | — |
| --vsp-dls-color-decor-background-yellow-subtle | {palette.yellow.50} | {palette.yellow.50} | {palette.yellow.50} | — |
| --vsp-dls-color-decor-background-fuchsia-subtle | {palette.fuchsia.50} | {palette.fuchsia.50} | {palette.fuchsia.50} | — |
| --vsp-dls-color-decor-background-blue-subtle | {palette.blue.50} | {palette.blue.50} | {palette.blue.50} | — |
| --vsp-dls-color-decor-background-blue-subtle2 | {palette.cyan.50} | {palette.cyan.50} | {palette.cyan.50} | — |
| --vsp-dls-color-disabled-foreground | {palette.grey.400} | {palette.grey.400} | {palette.grey.400} | — |
| --vsp-dls-color-disabled-background | {palette.grey.200} | {palette.grey.200} | {palette.grey.200} | — |
| --vsp-dls-color-disabled-border | {palette.grey.100} | {palette.grey.100} | {palette.grey.100} | — |
| --vsp-dls-color-component-background-toast | {palette.grey.800} | {palette.grey.800} | {palette.grey.800} | — |
| --vsp-dls-color-component-background-island | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-component-background-search | {palette.grey.150} | {palette.grey.150} | {palette.grey.150} | — |
| --vsp-dls-color-component-background-secondary-btn | {palette.grey.2} | {palette.grey.2} | {palette.grey.2} | — |
| --vsp-dls-color-component-background-masker-top | {palette.grey.0} | {palette.grey.0} | {palette.grey.0} | — |
| --vsp-dls-color-component-background-masker-bot | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-button-primary-drop-shadow-color | {color.button.primary-drop-shadow-color} | {color.component.background-masker-top} | {palette.grey.1001} | {"gsm":0} |
| --vsp-dls-color-button-primary-inner-shadow-color | {color.button.primary-drop-shadow-color} | {color.component.background-masker-top} | {palette.grey.1001} | {"gsm":0} |
| --vsp-dls-color-button-primary-border-color | {color.button.primary-drop-shadow-color} | {color.component.background-masker-top} | {palette.grey.1001} | {"gsm":0} |
| --vsp-dls-color-button-secondary-border-color | {color.button.primary-drop-shadow-color} | {color.component.background-masker-top} | {palette.grey.1001} | {"gsm":0} |
| --vsp-dls-color-background-contextual-progress-active | {palette.dark-matter.600} | {palette.dark-matter.600} | {palette.dark-matter.600} | — |
| --vsp-dls-color-background-contextual-overlay-strong | {color.background.contextual-overlay-strong} | {palette.grey.1000} | {color.background.contextual-overlay-strong} | {"vp-dark":0.8} |
| --vsp-dls-color-background-contextual-glass | {color.background.contextual-glass} | {palette.grey.00} | {color.background.contextual-glass} | {"vp-dark":0.1607843137254902} |
| --vsp-dls-color-border-glass | {color.border.glass} | {palette.grey.00} | {color.border.glass} | {"vp-dark":0.34901960784313724} |
| --vsp-dls-color-foreground-native | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-foreground-on-brand | {palette.grey.00} | {palette.grey.00} | {palette.grey.00} | — |
| --vsp-dls-color-foreground-success-on-inverse | {palette.green.600} | {palette.green.600} | {palette.green.600} | — |
| --vsp-dls-color-foreground-caret | {palette.green.700} | {palette.green.700} | {palette.green.700} | — |
| --vsp-dls-color-border-focus-ring | {palette.green.700} | {palette.green.700} | {palette.green.700} | — |
| --vsp-dls-color-border-danger-subtle | {palette.red.200} | {palette.red.200} | {palette.red.200} | — |
| --vsp-dls-color-foreground-placeholder | {palette.grey.500} | {palette.grey.500} | {palette.grey.500} | — |
| --vsp-dls-color-foreground-hint | {palette.grey.500} | {palette.grey.500} | {palette.grey.500} | — |
| --vsp-dls-color-button-secondary-background | {palette.grey.2} | {palette.grey.2} | {palette.grey.2} | — |
| --vsp-dls-color-button-secondary-foreground | {palette.grey.1000} | {palette.grey.1000} | {palette.grey.1000} | — |
| --vsp-dls-color-button-secondary-outline | {palette.grey.200} | {palette.grey.200} | {palette.grey.200} | — |

## Other aliases and open items

- Spacing: 96 aliases (65 matching inventoried names plus 31 previous generated names); all target --vp-space-*. The 72 unmatched declarations remain documented in generated/legacy-aliases.css because of conflict 4.
- Typography: previous --vsp-font-* and --vsp-type-* variables alias new --vp-* variables. Existing .vsp-type-* utilities alias the web styles. The 115 --vsp-text-* tuple properties bind directly to typed core references in base/dark/GSM scopes; native semantic styles are not republished.
- General CSS names (--background, --foreground, contextual --component-* expressions and other app theme overrides) retain their existing bindings. They are not all globally aliasable without changing selector/cascade behaviour or editing components/screens. Full removal/migration remains roadmap steps 4–6; do not count this as complete §3.4 migration.
- Step 3a's synthetic colour palette and ad-hoc colour role names are removed. No app or design-system code references --vsp-color-* (repository scan); therefore those unconsumed draft swatches are not republished as a second palette.
- Browser acceptance remains outstanding. Changes preserve inventoried declarations at the token level, which is evidence for compatibility, not a substitute for screenshot tests.
