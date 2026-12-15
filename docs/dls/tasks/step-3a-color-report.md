# DLS step 3a · Color report

Implemented 2026-11-23. No components, screens, layouts, package manifests, spacing or typography files changed. No commit or push.

## Scope and decisions

- 4072 color-bearing custom-property declarations, 1815 distinct legacy names, 7 input files; 20 palette hue groups, 1081 deduplicated swatches, 131 semantic tokens.
- Inventory includes the requested generated web colors, portable React DOM colors, core and VinPay globals, the live bridge, core brand themes (including VSP navy dark overrides and other brand previews), and VinClub GSM tokens. Every custom property containing a color literal, every color namespace declaration, and transitive variable references to those declarations is included. Composite shadows/gradients remain expressions in inventory; their literal colors enter the palette. They are never aliased as a single color.
- Existing hue/step names take priority; duplicate values (including equivalent short hex and rgba values) share one palette entry. Unnamed historical swatches use hue steps 1001 upwards, allocated in deterministic normalized-channel order. These are identifiers, not an interpolated scale. Alpha distinctions such as #ffffff0d versus rgba(255,255,255,.05) are deliberately preserved.
- Semantic values follow **app/dls-bridge.css**, which is imported after globals and contains live tuned values that differ from the older generated web set. No near-duplicate values were merged. The inventory retains both sources and their selectors rather than claiming they agree.
- All semantic tokens have descriptions and explicit light, dark and brand-gsm palette references. Primary action states use color.action.primary.default and color.action.primary.pressed so a DTCG node never mixes a token with child tokens. Descriptive legacy spelling errors are corrected in new names.
- CSS uses :root / [data-theme="light"], .dark / [data-theme="dark"], and [data-brand="gsm"] / [data-theme="gsm"], matching existing bridge order (GSM follows dark). Combined GSM + dark follows that existing precedence; there is no newly invented fourth mode.
- Aliasing deliberately fails closed: only literal, mode-invariant names in the two global legacy semantic namespaces qualify, and only if every inventoried declaration agrees. Mode-varying names, expressions, component-local values, primitive palette names and divergent sources remain unmatched. This avoids assuming that an inherited alias is reevaluated on a nested theme boundary. 52 aliases qualify; 1763 names remain unchanged.
- Aliases are embedded after tokens in color.css; the standalone legacy-aliases-color.css contains the same block for inspection or separate consumers. color.css imports nothing. Existing layouts already import color.css; no integration edits were needed.

## Validation and limits

- PASS: node --test packages/tokens/scripts/color.test.mjs (5 tests).
- PASS: node packages/tokens/scripts/publish-color.mjs --check.
- PASS: publish twice yields byte-identical CSS, TypeScript and aliases; isolated tests prove each output fails --check on drift, and missing output also fails.
- PASS: palette coverage/deduplication, descriptions, mode references, bridge examples, exhaustive alias value equality and unmatched comments; malformed source fails closed.
- NOT RUN: actual onboarding A-* / component-standards / Tiện ích home screenshot comparisons. Starting the preview server on port 3355 failed with listen EPERM under the active sandbox. Playwright also lacks its Chromium executable (chromium_headless_shell-1248). No screenshot parity claim is made. Reviewer must compare with versus without generated/color.css in a browser-enabled environment. No server, dependency installation or screen modification was left behind.
- Generated outputs are written only by publish-color.mjs. They are the three generated artifacts explicitly named by the task, in addition to the four owned source/script/report files.

## Open questions

1. Which legacy set should eventually win where live bridge status colors, portable defaults and old generated web values differ? Current output preserves all palettes and leaves conflicting aliases unresolved.
2. Should VSP navy dark surfaces in core brand-themes.css supersede bridge grey dark surfaces in the eventual component migration? New semantics preserve bridge values; screen tokens are unchanged.
3. Should near-duplicate greys (#f5f5f5, #f3f3f3, #f5f6f7, #f7f7f7, #fdfdfd), alpha rounding, and unnamed material swatches be consolidated? This task makes no visual decision.
4. Should GSM dark become a distinct mode? Existing selectors apply GSM after dark; this implementation follows that behavior.
5. Which material, bank, shader and decorative roles belong in the stable public semantic API? All current bridge roles are retained for review; no migration is attempted.
6. Usage counts below are **textual references**, not measured runtime rendering. Custom-property references exclude declarations; utility mentions cover common Tailwind color prefixes. Dynamic class construction, JS token object keys, external consumers and actual cascade frequency require a separate migration audit.

## Inventory

Counts in each column use **app / apps / packages/design-system/components**. Utility counts apply to a matching legacy --color-* utility suffix or an unprefixed semantic property (e.g. --foreground → text-foreground); they are additional evidence, not added to direct references. Each row is an actual declaration; repeated names preserve file and selector differences. Light/dark describe the selector, not an inferred runtime cascade. Brand other/preview is retained where the source defines other brands.

| File:line | Legacy name | Value / expression | Mode | Brand | Selector | Direct refs | Utility mentions |
|---|---|---|---|---|---|---|---|
| packages/tokens/src/tokens/web.generated.css:37 | --vsp-component-button-outlinedDisabledFill | #f2f2f4 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:289 | --vsp-component-pinInput-gsmGlassStroke | rgba(0,0,0,0.03) | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:736 | --vsp-component-decor-backgroundBlueMuted | #ecfeff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:737 | --vsp-colors-foregroundPrimary | #080808 | light | vsp | :root | 8 / 2 / 26 | — |
| packages/tokens/src/tokens/web.generated.css:738 | --vsp-colors-foregroundSecondary | #262626 | light | vsp | :root | 2 / 2 / 11 | — |
| packages/tokens/src/tokens/web.generated.css:739 | --vsp-colors-foregroundTertiary | #737373 | light | vsp | :root | 5 / 1 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:740 | --vsp-colors-foregroundInverse | #ffffff | light | vsp | :root | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:741 | --vsp-colors-foregroundBrand | #080808 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:742 | --vsp-colors-foregroundBrandSecondary | #00b182 | light | vsp | :root | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:743 | --vsp-colors-foregroundInfo | #1e3a8a | light | vsp | :root | 1 / 0 / 9 | — |
| packages/tokens/src/tokens/web.generated.css:744 | --vsp-colors-foregroundWarning | #77520e | light | vsp | :root | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:745 | --vsp-colors-foregroundDanger | #9b231b | light | vsp | :root | 1 / 2 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:746 | --vsp-colors-foregroundSuccess | #296b4d | light | vsp | :root | 3 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:747 | --vsp-colors-foregroundWhite | #ffffff | light | vsp | :root | 95 / 0 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:748 | --vsp-colors-foregroundBlack | #080808 | light | vsp | :root | 114 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:749 | --vsp-colors-backgroundSurfacePrimary | #ffffff | light | vsp | :root | 5 / 0 / 19 | — |
| packages/tokens/src/tokens/web.generated.css:750 | --vsp-colors-backgroundSurfacePrimaryMuted | #fdfdfd | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:751 | --vsp-colors-backgroundSurfacePrimraryEvaluated | #ffffff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:752 | --vsp-colors-backgroundSurfaceSubPrimary | #fafafa | light | vsp | :root | 5 / 1 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:753 | --vsp-colors-backgroundSurfaceSecondary | #f3f3f3 | light | vsp | :root | 18 / 0 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:754 | --vsp-colors-backgroundSurfaceTertiary | #e5e5e5 | light | vsp | :root | 5 / 0 / 4 | — |
| packages/tokens/src/tokens/web.generated.css:755 | --vsp-colors-backgroundContextualBrand | #1f1f1f | light | vsp | :root | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:756 | --vsp-colors-backgroundContextualBrandSubtle | #1f1f1f0d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:757 | --vsp-colors-backgroundContextualBrandSecondary | #00b182 | light | vsp | :root | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:758 | --vsp-colors-backgroundContextualBrandSsecondarySubtle | #00b1820d | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:759 | --vsp-colors-backgroundContextualBrandPressed | #121212 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:760 | --vsp-colors-backgroundContextualInfo | #2b7fff | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:761 | --vsp-colors-backgroundContextualInfoPressed | #155dfc | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:762 | --vsp-colors-backgroundContextualWarning | #f59e0b | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:763 | --vsp-colors-backgroundContextualDanger | #9b231b | light | vsp | :root | 2 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:764 | --vsp-colors-backgroundContextualSuccess | #296b4d | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:765 | --vsp-colors-backgroundContextualBrandSubtleAlt | #fafafa | light | vsp | :root | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:766 | --vsp-colors-backgroundContextualInfoSubtle | #eff6ff | light | vsp | :root | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:767 | --vsp-colors-backgroundContextualWarningSubtle | #fff4dd | light | vsp | :root | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:768 | --vsp-colors-backgroundContextualDangerSubtle | #fff2ec | light | vsp | :root | 1 / 0 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:769 | --vsp-colors-backgroundContextualSuccessSubtle | #f1f8ea | light | vsp | :root | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:770 | --vsp-colors-backgroundContextualInverse | #080808 | light | vsp | :root | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:771 | --vsp-colors-backgroundContextualWhite | #ffffff | light | vsp | :root | 199 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:772 | --vsp-colors-backgroundContextualBlack | #080808 | light | vsp | :root | 188 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:773 | --vsp-colors-backgroundContextualOverlay | #26262699 | light | vsp | :root | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:774 | --vsp-colors-backgroundContextualOverlayEvaluated | #ffffff99 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:775 | --vsp-colors-backgroundContextualOverlayBtn | #0a0a0a0d | light | vsp | :root | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:776 | --vsp-colors-borderBoldPrimary | #a1a1a1 | light | vsp | :root | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:777 | --vsp-colors-borderPrimary | #e5e5e5 | light | vsp | :root | 5 / 0 / 10 | — |
| packages/tokens/src/tokens/web.generated.css:778 | --vsp-colors-borderSecondary | #f5f5f5 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:779 | --vsp-colors-borderTertiary | #fafafa | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:780 | --vsp-colors-borderOnsurface | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:781 | --vsp-colors-borderBrand | #121212 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:782 | --vsp-colors-borderBrandSecondary | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:783 | --vsp-colors-borderInfo | #06b6d4 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:784 | --vsp-colors-borderWarning | #eab308 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:785 | --vsp-colors-borderDanger | #9b231b | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:786 | --vsp-colors-borderSuccess | #296b4d | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:787 | --vsp-colors-decorForegroundLime | #84cc16 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:788 | --vsp-colors-decorForegroundIndigo | #6366f1 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:789 | --vsp-colors-decorForegroundRose | #f43f5e | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:790 | --vsp-colors-decorForegroundCyan | #06b6d4 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:791 | --vsp-colors-decorForegroundGreen | #00dda3 | light | vsp | :root | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:792 | --vsp-colors-decorForegroundPurple | #a855f7 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:793 | --vsp-colors-decorForegroundOrange | #f97316 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:794 | --vsp-colors-decorForegroundTeal | #14b8a6 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:795 | --vsp-colors-decorForegroundYellow | #eab308 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:796 | --vsp-colors-decorForegroundFuchsia | #d946ef | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:797 | --vsp-colors-decorForegroundBlue | #2b7fff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:798 | --vsp-colors-decorBackgroundLimeSubtle | #f7fee7 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:799 | --vsp-colors-decorBackgroundIndigoSubtle | #eef2ff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:800 | --vsp-colors-decorBackgroundRoseSubtle | #fff1f2 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:801 | --vsp-colors-decorBackgroundCyanSubtle | #ecfeff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:802 | --vsp-colors-decorBackgroundGreenSubtle | #e5fcf6 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:803 | --vsp-colors-decorBackgroundPurpleSubtle | #eef2ff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:804 | --vsp-colors-decorBackgroundOrangeSubtle | #fff7ed | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:805 | --vsp-colors-decorBackgroundTealSubtle | #f0fdfa | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:806 | --vsp-colors-decorBackgroundYellowSubtle | #fefce8 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:807 | --vsp-colors-decorBackgroundFuchsiaSubtle | #fdf4ff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:808 | --vsp-colors-decorBackgroundBlueSubtle | #eff6ff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:809 | --vsp-colors-decorBackgroundBlueSubtle2 | #ecfeff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:810 | --vsp-colors-disabledForeground | #a1a1a1 | light | vsp | :root | 1 / 1 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:811 | --vsp-colors-disabledBackground | #e5e5e5 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:812 | --vsp-colors-disabledBorder | #f5f5f5 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:813 | --vsp-colors-componentBackgroundToast | #262626 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:814 | --vsp-colors-componentBackgroundIsland | #ffffff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:815 | --vsp-colors-componentBackgroundSearch | #f3f3f3 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:816 | --vsp-colors-componentBackgroundSecondaryBtn | #0a0a0a0d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:817 | --vsp-colors-componentBackgroundMaskerTop | #ffffff00 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:818 | --vsp-colors-componentBackgroundMaskerBot | #ffffff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:819 | --vsp-colors-buttonPrimaryDropShadowColor | #00000000 | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:820 | --vsp-colors-buttonPrimaryInnerShadowColor | #00000000 | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:821 | --vsp-colors-buttonPrimaryBorderColor | #00000000 | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:822 | --vsp-colors-buttonSecondaryBorderColor | #00000000 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:823 | --vsp-colors-backgroundContextualProgressActive | #376052 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:824 | --vsp-colors-backgroundContextualOverlayStrong | #080808cc | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:825 | --vsp-colors-backgroundContextualGlass | #ffffff29 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:826 | --vsp-colors-borderGlass | #ffffff59 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:827 | --vsp-colors-foregroundNative | #080808 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:828 | --vsp-colors-foregroundOnBrand | #ffffff | light | vsp | :root | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:829 | --vsp-colors-foregroundSuccessOnInverse | #00b182 | light | vsp | :root | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:830 | --vsp-colors-foregroundCaret | #edbb62 | light | vsp | :root | 7 / 4 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:831 | --vsp-colors-borderFocusRing | #080808 | light | vsp | :root | 1 / 0 / 14 | — |
| packages/tokens/src/tokens/web.generated.css:832 | --vsp-colors-borderDangerSubtle | #f9b2bf | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:833 | --vsp-colors-foregroundPlaceholder | #737373 | light | vsp | :root | 0 / 0 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:834 | --vsp-colors-foregroundHint | #737373 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:835 | --vsp-colors-buttonSecondaryBackground | #0a0a0a0d | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:836 | --vsp-colors-buttonSecondaryForeground | #080808 | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:837 | --vsp-colors-buttonSecondaryOutline | #e5e5e5 | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:838 | --vsp-colors-buttonPrimaryBackground | #edbb62 | light | vsp | :root | 1 / 0 / 7 | — |
| packages/tokens/src/tokens/web.generated.css:839 | --vsp-colors-buttonPrimaryForeground | #2b2118 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:840 | --vsp-colors-foregroundAmountTotal | #1e3a8a | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:841 | --vsp-colors-headerPaymentBackground | #100f0c | light | vsp | :root | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:842 | --vsp-colors-headerPaymentForeground | #ffffff | light | vsp | :root | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:843 | --vsp-colors-headerPaymentShaderA | #100f0c | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:844 | --vsp-colors-headerPaymentShaderB | #2c2418 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:845 | --vsp-colors-headerPaymentShaderC | #080807 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:846 | --vsp-colors-headerPaymentShaderD | #54452a | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:847 | --vsp-colors-headerPaymentFoil | #c9a45c | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:848 | --vsp-colors-cardReceiveShaderA | #14100a | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:849 | --vsp-colors-cardReceiveShaderB | #5c4419 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:850 | --vsp-colors-cardReceiveShaderC | #0b0906 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:851 | --vsp-colors-cardReceiveShaderD | #c99636 | light | vsp | :root | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:852 | --vsp-colors-bankCardAccentTechcombank | #ed1c24 | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:853 | --vsp-colors-bankCardAccentVietcombank | #00854a | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:854 | --vsp-colors-bankCardAccentBidv | #d4a42b | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:855 | --vsp-colors-bankCardAccentVietinbank | #006bad | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:856 | --vsp-colors-bankCardAccentMb | #e21f3d | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:857 | --vsp-colors-bankCardAccentLpbank | #f7941d | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:939 | --vsp-elevation-vspGlass-boxShadow | 0px 0px 40px 0px #00000026 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:941 | --vsp-elevation-border-boxShadow | 0px 1px 0px 0px #0000004d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:942 | --vsp-elevation-sheet-boxShadow | 0px 0px 40px 0px #00000026 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:943 | --vsp-elevation-card-boxShadow | 0px 2px 10px 0px #00000033 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:944 | --vsp-elevation-subtle-boxShadow | 0px 1px 4px 0px #0000001a | light | vsp | :root | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:945 | --vsp-elevation-raised-boxShadow | 0px 8px 40px 0px #0000001a | light | vsp | :root | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1097 | --vsp-component-button-outlinedDisabledFill | #f2f2f4 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1349 | --vsp-component-pinInput-gsmGlassStroke | rgba(0,0,0,0.03) | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1796 | --vsp-component-decor-backgroundBlueMuted | #162456 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1797 | --vsp-colors-foregroundPrimary | #ececec | dark | vsp | [data-theme="dark"] | 8 / 2 / 26 | — |
| packages/tokens/src/tokens/web.generated.css:1798 | --vsp-colors-foregroundSecondary | #c4c4c4 | dark | vsp | [data-theme="dark"] | 2 / 2 / 11 | — |
| packages/tokens/src/tokens/web.generated.css:1799 | --vsp-colors-foregroundTertiary | #a1a1a1 | dark | vsp | [data-theme="dark"] | 5 / 1 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:1800 | --vsp-colors-foregroundInverse | #080808 | dark | vsp | [data-theme="dark"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1801 | --vsp-colors-foregroundBrand | #fdfdfd | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1802 | --vsp-colors-foregroundBrandSecondary | #00dda3 | dark | vsp | [data-theme="dark"] | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1803 | --vsp-colors-foregroundInfo | #60a5fa | dark | vsp | [data-theme="dark"] | 1 / 0 / 9 | — |
| packages/tokens/src/tokens/web.generated.css:1804 | --vsp-colors-foregroundWarning | #e4cf9a | dark | vsp | [data-theme="dark"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1805 | --vsp-colors-foregroundDanger | #f4b4a4 | dark | vsp | [data-theme="dark"] | 1 / 2 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1806 | --vsp-colors-foregroundSuccess | #b3d8a9 | dark | vsp | [data-theme="dark"] | 3 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:1807 | --vsp-colors-foregroundWhite | #ffffff | dark | vsp | [data-theme="dark"] | 95 / 0 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:1808 | --vsp-colors-foregroundBlack | #080808 | dark | vsp | [data-theme="dark"] | 114 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1809 | --vsp-colors-backgroundSurfacePrimary | #0f0f0f | dark | vsp | [data-theme="dark"] | 5 / 0 / 19 | — |
| packages/tokens/src/tokens/web.generated.css:1810 | --vsp-colors-backgroundSurfacePrimaryMuted | #121212 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1811 | --vsp-colors-backgroundSurfacePrimraryEvaluated | #171717 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1812 | --vsp-colors-backgroundSurfaceSubPrimary | #1c1c1c | dark | vsp | [data-theme="dark"] | 5 / 1 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:1813 | --vsp-colors-backgroundSurfaceSecondary | #262626 | dark | vsp | [data-theme="dark"] | 18 / 0 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:1814 | --vsp-colors-backgroundSurfaceTertiary | #2e2e2e | dark | vsp | [data-theme="dark"] | 5 / 0 / 4 | — |
| packages/tokens/src/tokens/web.generated.css:1815 | --vsp-colors-backgroundContextualBrand | #ffffff | dark | vsp | [data-theme="dark"] | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1816 | --vsp-colors-backgroundContextualBrandSubtle | #fdfdfd0d | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1817 | --vsp-colors-backgroundContextualBrandSecondary | #33e4b5 | dark | vsp | [data-theme="dark"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1818 | --vsp-colors-backgroundContextualBrandSsecondarySubtle | #33e4b50d | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1819 | --vsp-colors-backgroundContextualBrandPressed | #fdfdfd | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1820 | --vsp-colors-backgroundContextualInfo | #4c94f8 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1821 | --vsp-colors-backgroundContextualInfoPressed | #2b7fff | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1822 | --vsp-colors-backgroundContextualWarning | #fbbf24 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1823 | --vsp-colors-backgroundContextualDanger | #f4b4a4 | dark | vsp | [data-theme="dark"] | 2 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1824 | --vsp-colors-backgroundContextualSuccess | #b3d8a9 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1825 | --vsp-colors-backgroundContextualBrandSubtleAlt | #171717 | dark | vsp | [data-theme="dark"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1826 | --vsp-colors-backgroundContextualInfoSubtle | #162456 | dark | vsp | [data-theme="dark"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:1827 | --vsp-colors-backgroundContextualWarningSubtle | #40311d | dark | vsp | [data-theme="dark"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1828 | --vsp-colors-backgroundContextualDangerSubtle | #49251f | dark | vsp | [data-theme="dark"] | 1 / 0 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:1829 | --vsp-colors-backgroundContextualSuccessSubtle | #253525 | dark | vsp | [data-theme="dark"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:1830 | --vsp-colors-backgroundContextualInverse | #ffffff | dark | vsp | [data-theme="dark"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1831 | --vsp-colors-backgroundContextualWhite | #ffffff | dark | vsp | [data-theme="dark"] | 199 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1832 | --vsp-colors-backgroundContextualBlack | #080808 | dark | vsp | [data-theme="dark"] | 188 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1833 | --vsp-colors-backgroundContextualOverlay | #00000066 | dark | vsp | [data-theme="dark"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1834 | --vsp-colors-backgroundContextualOverlayEvaluated | #1e1e1e99 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1835 | --vsp-colors-backgroundContextualOverlayBtn | #ffffff1a | dark | vsp | [data-theme="dark"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:1836 | --vsp-colors-borderBoldPrimary | #404040 | dark | vsp | [data-theme="dark"] | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1837 | --vsp-colors-borderPrimary | #262626 | dark | vsp | [data-theme="dark"] | 5 / 0 / 10 | — |
| packages/tokens/src/tokens/web.generated.css:1838 | --vsp-colors-borderSecondary | #171717 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1839 | --vsp-colors-borderTertiary | #121212 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1840 | --vsp-colors-borderOnsurface | #080808 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1841 | --vsp-colors-borderBrand | #ffffff | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1842 | --vsp-colors-borderBrandSecondary | #33e4b5 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1843 | --vsp-colors-borderInfo | #22d3ee | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1844 | --vsp-colors-borderWarning | #facc15 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1845 | --vsp-colors-borderDanger | #f4b4a4 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1846 | --vsp-colors-borderSuccess | #b3d8a9 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1847 | --vsp-colors-decorForegroundLime | #84cc16 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1848 | --vsp-colors-decorForegroundIndigo | #6366f1 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1849 | --vsp-colors-decorForegroundRose | #f43f5e | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1850 | --vsp-colors-decorForegroundCyan | #06b6d4 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1851 | --vsp-colors-decorForegroundGreen | #00dda3 | dark | vsp | [data-theme="dark"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1852 | --vsp-colors-decorForegroundPurple | #a855f7 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1853 | --vsp-colors-decorForegroundOrange | #f97316 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1854 | --vsp-colors-decorForegroundTeal | #14b8a6 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1855 | --vsp-colors-decorForegroundYellow | #eab308 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1856 | --vsp-colors-decorForegroundFuchsia | #d946ef | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1857 | --vsp-colors-decorForegroundBlue | #2b7fff | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1858 | --vsp-colors-decorBackgroundLimeSubtle | #1a2e05 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1859 | --vsp-colors-decorBackgroundIndigoSubtle | #1e1b4b | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1860 | --vsp-colors-decorBackgroundRoseSubtle | #4c0519 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1861 | --vsp-colors-decorBackgroundCyanSubtle | #053345 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1862 | --vsp-colors-decorBackgroundGreenSubtle | #001610 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1863 | --vsp-colors-decorBackgroundPurpleSubtle | #3b0764 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1864 | --vsp-colors-decorBackgroundOrangeSubtle | #431407 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1865 | --vsp-colors-decorBackgroundTealSubtle | #042f2e | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1866 | --vsp-colors-decorBackgroundYellowSubtle | #422006 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1867 | --vsp-colors-decorBackgroundFuchsiaSubtle | #4a044e | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1868 | --vsp-colors-decorBackgroundBlueSubtle | #162456 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1869 | --vsp-colors-decorBackgroundBlueSubtle2 | #162456 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1870 | --vsp-colors-disabledForeground | #737373 | dark | vsp | [data-theme="dark"] | 1 / 1 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:1871 | --vsp-colors-disabledBackground | #525252 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1872 | --vsp-colors-disabledBorder | #343434 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1873 | --vsp-colors-componentBackgroundToast | #343434 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1874 | --vsp-colors-componentBackgroundIsland | #171717 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1875 | --vsp-colors-componentBackgroundSearch | #171717 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1876 | --vsp-colors-componentBackgroundSecondaryBtn | #ffffff1a | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1877 | --vsp-colors-componentBackgroundMaskerTop | #00000000 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1878 | --vsp-colors-componentBackgroundMaskerBot | #080808 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1879 | --vsp-colors-buttonPrimaryDropShadowColor | #ffffff00 | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1880 | --vsp-colors-buttonPrimaryInnerShadowColor | #ffffff00 | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1881 | --vsp-colors-buttonPrimaryBorderColor | #ffffff00 | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1882 | --vsp-colors-buttonSecondaryBorderColor | #ffffff00 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1883 | --vsp-colors-backgroundContextualProgressActive | #679183 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1884 | --vsp-colors-backgroundContextualOverlayStrong | #000000cc | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1885 | --vsp-colors-backgroundContextualGlass | #ffffff1a | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1886 | --vsp-colors-borderGlass | #ffffff3d | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1887 | --vsp-colors-foregroundNative | #ececec | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1888 | --vsp-colors-foregroundOnBrand | #080808 | dark | vsp | [data-theme="dark"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1889 | --vsp-colors-foregroundSuccessOnInverse | #00dda3 | dark | vsp | [data-theme="dark"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1890 | --vsp-colors-foregroundCaret | #edbb62 | dark | vsp | [data-theme="dark"] | 7 / 4 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:1891 | --vsp-colors-borderFocusRing | #ececec | dark | vsp | [data-theme="dark"] | 1 / 0 / 14 | — |
| packages/tokens/src/tokens/web.generated.css:1892 | --vsp-colors-borderDangerSubtle | #5e0011 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1893 | --vsp-colors-foregroundPlaceholder | #a1a1a1 | dark | vsp | [data-theme="dark"] | 0 / 0 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:1894 | --vsp-colors-foregroundHint | #a1a1a1 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1895 | --vsp-colors-buttonSecondaryBackground | #ffffff1a | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1896 | --vsp-colors-buttonSecondaryForeground | #ececec | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1897 | --vsp-colors-buttonSecondaryOutline | #262626 | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1898 | --vsp-colors-buttonPrimaryBackground | #edbb62 | dark | vsp | [data-theme="dark"] | 1 / 0 / 7 | — |
| packages/tokens/src/tokens/web.generated.css:1899 | --vsp-colors-buttonPrimaryForeground | #2b2118 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1900 | --vsp-colors-foregroundAmountTotal | #93b4f0 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1901 | --vsp-colors-headerPaymentBackground | #100f0c | dark | vsp | [data-theme="dark"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:1902 | --vsp-colors-headerPaymentForeground | #ffffff | dark | vsp | [data-theme="dark"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:1903 | --vsp-colors-headerPaymentShaderA | #100f0c | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1904 | --vsp-colors-headerPaymentShaderB | #2c2418 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1905 | --vsp-colors-headerPaymentShaderC | #080807 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1906 | --vsp-colors-headerPaymentShaderD | #54452a | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1907 | --vsp-colors-headerPaymentFoil | #c9a45c | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1908 | --vsp-colors-cardReceiveShaderA | #14100a | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1909 | --vsp-colors-cardReceiveShaderB | #5c4419 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1910 | --vsp-colors-cardReceiveShaderC | #0b0906 | dark | vsp | [data-theme="dark"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:1911 | --vsp-colors-cardReceiveShaderD | #c99636 | dark | vsp | [data-theme="dark"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1912 | --vsp-colors-bankCardAccentTechcombank | #ed1c24 | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1913 | --vsp-colors-bankCardAccentVietcombank | #00854a | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1914 | --vsp-colors-bankCardAccentBidv | #d4a42b | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1915 | --vsp-colors-bankCardAccentVietinbank | #006bad | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1916 | --vsp-colors-bankCardAccentMb | #e21f3d | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1917 | --vsp-colors-bankCardAccentLpbank | #f7941d | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:1999 | --vsp-elevation-vspGlass-boxShadow | 0px 0px 40px 0px #00000026 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2001 | --vsp-elevation-border-boxShadow | 0px 1px 0px 0px #0000004d | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2002 | --vsp-elevation-sheet-boxShadow | 0px 0px 40px 0px #00000026 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2003 | --vsp-elevation-card-boxShadow | 0px 2px 10px 0px #00000033 | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2004 | --vsp-elevation-subtle-boxShadow | 0px 1px 4px 0px #0000001a | dark | vsp | [data-theme="dark"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2005 | --vsp-elevation-raised-boxShadow | 0px 8px 40px 0px #0000001a | dark | vsp | [data-theme="dark"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2157 | --vsp-component-button-outlinedDisabledFill | #f2f2f4 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2409 | --vsp-component-pinInput-gsmGlassStroke | rgba(0,0,0,0.03) | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2856 | --vsp-component-decor-backgroundBlueMuted | #ecfeff | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2857 | --vsp-colors-foregroundPrimary | #080808 | brand-gsm | gsm | [data-theme="gsm"] | 8 / 2 / 26 | — |
| packages/tokens/src/tokens/web.generated.css:2858 | --vsp-colors-foregroundSecondary | #262626 | brand-gsm | gsm | [data-theme="gsm"] | 2 / 2 / 11 | — |
| packages/tokens/src/tokens/web.generated.css:2859 | --vsp-colors-foregroundTertiary | #828b8c | brand-gsm | gsm | [data-theme="gsm"] | 5 / 1 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:2860 | --vsp-colors-foregroundInverse | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2861 | --vsp-colors-foregroundBrand | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2862 | --vsp-colors-foregroundBrandSecondary | #1d858b | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2863 | --vsp-colors-foregroundInfo | #155dfc | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 9 | — |
| packages/tokens/src/tokens/web.generated.css:2864 | --vsp-colors-foregroundWarning | #8b6f1d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2865 | --vsp-colors-foregroundDanger | #d3492d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 2 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2866 | --vsp-colors-foregroundSuccess | #29bd4e | brand-gsm | gsm | [data-theme="gsm"] | 3 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:2867 | --vsp-colors-foregroundWhite | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 95 / 0 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:2868 | --vsp-colors-foregroundBlack | #080808 | brand-gsm | gsm | [data-theme="gsm"] | 114 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2869 | --vsp-colors-backgroundSurfacePrimary | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 5 / 0 / 19 | — |
| packages/tokens/src/tokens/web.generated.css:2870 | --vsp-colors-backgroundSurfacePrimaryMuted | #fdfdfd | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2871 | --vsp-colors-backgroundSurfacePrimraryEvaluated | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2872 | --vsp-colors-backgroundSurfaceSubPrimary | #f5f6f7 | brand-gsm | gsm | [data-theme="gsm"] | 5 / 1 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:2873 | --vsp-colors-backgroundSurfaceSecondary | #eef1f2 | brand-gsm | gsm | [data-theme="gsm"] | 18 / 0 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:2874 | --vsp-colors-backgroundSurfaceTertiary | #e5e5e5 | brand-gsm | gsm | [data-theme="gsm"] | 5 / 0 / 4 | — |
| packages/tokens/src/tokens/web.generated.css:2875 | --vsp-colors-backgroundContextualBrand | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2876 | --vsp-colors-backgroundContextualBrandSubtle | #2dccd30d | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2877 | --vsp-colors-backgroundContextualBrandSecondary | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2878 | --vsp-colors-backgroundContextualBrandSsecondarySubtle | #2dccd30d | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2879 | --vsp-colors-backgroundContextualBrandPressed | #1d858b | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2880 | --vsp-colors-backgroundContextualInfo | #2b7fff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2881 | --vsp-colors-backgroundContextualInfoPressed | #155dfc | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2882 | --vsp-colors-backgroundContextualWarning | #d2a92d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2883 | --vsp-colors-backgroundContextualDanger | #d3492d | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2884 | --vsp-colors-backgroundContextualSuccess | #29bd4e | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2885 | --vsp-colors-backgroundContextualBrandSubtleAlt | #edfafb | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2886 | --vsp-colors-backgroundContextualInfoSubtle | #eff6ff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:2887 | --vsp-colors-backgroundContextualWarningSubtle | #fbf8ed | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2888 | --vsp-colors-backgroundContextualDangerSubtle | #fbf2ee | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:2889 | --vsp-colors-backgroundContextualSuccessSubtle | #eefbf2 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:2890 | --vsp-colors-backgroundContextualInverse | #080808 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2891 | --vsp-colors-backgroundContextualWhite | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 199 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2892 | --vsp-colors-backgroundContextualBlack | #080808 | brand-gsm | gsm | [data-theme="gsm"] | 188 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2893 | --vsp-colors-backgroundContextualOverlay | #26262699 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2894 | --vsp-colors-backgroundContextualOverlayEvaluated | #ffffff99 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2895 | --vsp-colors-backgroundContextualOverlayBtn | #0a0a0a0d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:2896 | --vsp-colors-borderBoldPrimary | #d0d9d9 | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2897 | --vsp-colors-borderPrimary | #eef1f2 | brand-gsm | gsm | [data-theme="gsm"] | 5 / 0 / 10 | — |
| packages/tokens/src/tokens/web.generated.css:2898 | --vsp-colors-borderSecondary | #f5f6f7 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2899 | --vsp-colors-borderTertiary | #f5f6f7 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2900 | --vsp-colors-borderOnsurface | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2901 | --vsp-colors-borderBrand | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2902 | --vsp-colors-borderBrandSecondary | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2903 | --vsp-colors-borderInfo | #06b6d4 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2904 | --vsp-colors-borderWarning | #d2a92d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2905 | --vsp-colors-borderDanger | #d3492d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2906 | --vsp-colors-borderSuccess | #29bd4e | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2907 | --vsp-colors-decorForegroundLime | #84cc16 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2908 | --vsp-colors-decorForegroundIndigo | #6366f1 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2909 | --vsp-colors-decorForegroundRose | #f43f5e | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2910 | --vsp-colors-decorForegroundCyan | #06b6d4 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2911 | --vsp-colors-decorForegroundGreen | #00dda3 | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2912 | --vsp-colors-decorForegroundPurple | #a855f7 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2913 | --vsp-colors-decorForegroundOrange | #f97316 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2914 | --vsp-colors-decorForegroundTeal | #14b8a6 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2915 | --vsp-colors-decorForegroundYellow | #eab308 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2916 | --vsp-colors-decorForegroundFuchsia | #d946ef | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2917 | --vsp-colors-decorForegroundBlue | #2b7fff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2918 | --vsp-colors-decorBackgroundLimeSubtle | #f7fee7 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2919 | --vsp-colors-decorBackgroundIndigoSubtle | #eef2ff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2920 | --vsp-colors-decorBackgroundRoseSubtle | #fff1f2 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2921 | --vsp-colors-decorBackgroundCyanSubtle | #ecfeff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2922 | --vsp-colors-decorBackgroundGreenSubtle | #e5fcf6 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2923 | --vsp-colors-decorBackgroundPurpleSubtle | #eef2ff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2924 | --vsp-colors-decorBackgroundOrangeSubtle | #fff7ed | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2925 | --vsp-colors-decorBackgroundTealSubtle | #f0fdfa | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2926 | --vsp-colors-decorBackgroundYellowSubtle | #fefce8 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2927 | --vsp-colors-decorBackgroundFuchsiaSubtle | #fdf4ff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2928 | --vsp-colors-decorBackgroundBlueSubtle | #eff6ff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2929 | --vsp-colors-decorBackgroundBlueSubtle2 | #ecfeff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2930 | --vsp-colors-disabledForeground | #a1aaab | brand-gsm | gsm | [data-theme="gsm"] | 1 / 1 / 5 | — |
| packages/tokens/src/tokens/web.generated.css:2931 | --vsp-colors-disabledBackground | #e5e5e5 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2932 | --vsp-colors-disabledBorder | #f5f6f7 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2933 | --vsp-colors-componentBackgroundToast | #262626 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2934 | --vsp-colors-componentBackgroundIsland | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2935 | --vsp-colors-componentBackgroundSearch | #eef1f2 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2936 | --vsp-colors-componentBackgroundSecondaryBtn | #0a0a0a0d | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2937 | --vsp-colors-componentBackgroundMaskerTop | #ffffff00 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2938 | --vsp-colors-componentBackgroundMaskerBot | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2939 | --vsp-colors-buttonPrimaryDropShadowColor | #00000008 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2940 | --vsp-colors-buttonPrimaryInnerShadowColor | #ffffff1f | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2941 | --vsp-colors-buttonPrimaryBorderColor | #00000021 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2942 | --vsp-colors-buttonSecondaryBorderColor | #00000021 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2943 | --vsp-colors-backgroundContextualProgressActive | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2944 | --vsp-colors-backgroundContextualOverlayStrong | #080808cc | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2945 | --vsp-colors-backgroundContextualGlass | #ffffff29 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2946 | --vsp-colors-borderGlass | #ffffff59 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2947 | --vsp-colors-foregroundNative | #0a0c11 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2948 | --vsp-colors-foregroundOnBrand | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2949 | --vsp-colors-foregroundSuccessOnInverse | #29bd4e | brand-gsm | gsm | [data-theme="gsm"] | 2 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2950 | --vsp-colors-foregroundCaret | #1d858b | brand-gsm | gsm | [data-theme="gsm"] | 7 / 4 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:2951 | --vsp-colors-borderFocusRing | #3a3f40 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 14 | — |
| packages/tokens/src/tokens/web.generated.css:2952 | --vsp-colors-borderDangerSubtle | #eeb9af | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2953 | --vsp-colors-foregroundPlaceholder | #828b8c | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 6 | — |
| packages/tokens/src/tokens/web.generated.css:2954 | --vsp-colors-foregroundHint | #828b8c | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2955 | --vsp-colors-buttonSecondaryBackground | #0a0a0a0d | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2956 | --vsp-colors-buttonSecondaryForeground | #080808 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2957 | --vsp-colors-buttonSecondaryOutline | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2958 | --vsp-colors-buttonPrimaryBackground | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 7 | — |
| packages/tokens/src/tokens/web.generated.css:2959 | --vsp-colors-buttonPrimaryForeground | #ffffff | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2960 | --vsp-colors-foregroundAmountTotal | #1d858b | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2961 | --vsp-colors-headerPaymentBackground | #9fe2d8 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 2 | — |
| packages/tokens/src/tokens/web.generated.css:2962 | --vsp-colors-headerPaymentForeground | #080808 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 3 | — |
| packages/tokens/src/tokens/web.generated.css:2963 | --vsp-colors-headerPaymentShaderA | #d3f5f0 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2964 | --vsp-colors-headerPaymentShaderB | #a6e6de | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2965 | --vsp-colors-headerPaymentShaderC | #a6e6de | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2966 | --vsp-colors-headerPaymentShaderD | #a6e6de | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2967 | --vsp-colors-headerPaymentFoil | #a6e6de | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2968 | --vsp-colors-cardReceiveShaderA | #041a1c | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2969 | --vsp-colors-cardReceiveShaderB | #0f4a4e | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2970 | --vsp-colors-cardReceiveShaderC | #021012 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:2971 | --vsp-colors-cardReceiveShaderD | #2dccd3 | brand-gsm | gsm | [data-theme="gsm"] | 1 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2972 | --vsp-colors-bankCardAccentTechcombank | #ed1c24 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2973 | --vsp-colors-bankCardAccentVietcombank | #00854a | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2974 | --vsp-colors-bankCardAccentBidv | #d4a42b | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2975 | --vsp-colors-bankCardAccentVietinbank | #006bad | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2976 | --vsp-colors-bankCardAccentMb | #e21f3d | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:2977 | --vsp-colors-bankCardAccentLpbank | #f7941d | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:3059 | --vsp-elevation-vspGlass-boxShadow | 0px 0px 40px 0px #00000026 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:3061 | --vsp-elevation-border-boxShadow | 0px 1px 0px 0px #0000004d | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:3062 | --vsp-elevation-sheet-boxShadow | 0px 0px 40px 0px #00000026 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:3063 | --vsp-elevation-card-boxShadow | 0px 2px 10px 0px #00000033 | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/tokens/src/tokens/web.generated.css:3064 | --vsp-elevation-subtle-boxShadow | 0px 1px 4px 0px #0000001a | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 1 | — |
| packages/tokens/src/tokens/web.generated.css:3065 | --vsp-elevation-raised-boxShadow | 0px 8px 40px 0px #0000001a | brand-gsm | gsm | [data-theme="gsm"] | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:4 | --color-blue-100 | #eff6ff | light | vsp | :where(:root) | 43 / 5 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:5 | --color-blue-200 | #bfdbfe | light | vsp | :where(:root) | 38 / 8 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:6 | --color-blue-300 | #93c5fd | light | vsp | :where(:root) | 14 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:7 | --color-blue-400 | #60a5fa | light | vsp | :where(:root) | 20 / 11 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:8 | --color-blue-50 | #eff6ff | light | vsp | :where(:root) | 17 / 7 / 0 | 0 / 6 / 2 |
| packages/design-system/src/react-dom/tokens.css:9 | --color-blue-500 | #2b7fff | light | vsp | :where(:root) | 6 / 4 / 0 | 1 / 1 / 0 |
| packages/design-system/src/react-dom/tokens.css:10 | --color-blue-600 | #155dfc | light | vsp | :where(:root) | 11 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:11 | --color-blue-900 | #1c398e | light | vsp | :where(:root) | 2 / 6 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:12 | --color-blue-950 | #162456 | light | vsp | :where(:root) | 8 / 2 / 0 | 0 / 2 / 0 |
| packages/design-system/src/react-dom/tokens.css:13 | --color-green-100 | #ccf8ed | light | vsp | :where(:root) | 19 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:14 | --color-green-200 | #99f1da | light | vsp | :where(:root) | 15 / 3 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:15 | --color-green-300 | #66ebc8 | light | vsp | :where(:root) | 8 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:16 | --color-green-400 | #33e4b5 | light | vsp | :where(:root) | 5 / 3 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:17 | --color-green-50 | #e5fcf6 | light | vsp | :where(:root) | 17 / 2 / 0 | 0 / 6 / 2 |
| packages/design-system/src/react-dom/tokens.css:18 | --color-green-500 | #00dda3 | light | vsp | :where(:root) | 3 / 3 / 0 | 3 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:19 | --color-green-700 | #008562 | light | vsp | :where(:root) | 1 / 1 / 0 | 1 / 5 / 1 |
| packages/design-system/src/react-dom/tokens.css:20 | --color-green-800 | #005841 | light | vsp | :where(:root) | 7 / 4 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:21 | --color-green-900 | #002c21 | light | vsp | :where(:root) | 8 / 3 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:22 | --color-green-950 | #001610 | light | vsp | :where(:root) | 6 / 5 / 0 | 0 / 2 / 0 |
| packages/design-system/src/react-dom/tokens.css:23 | --color-grey-00 | #fff | light | vsp | :where(:root) | 1148 / 829 / 0 | 3 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:24 | --color-grey-100 | #f5f5f5 | light | vsp | :where(:root) | 78 / 59 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:25 | --color-grey-1000 | #080808 | light | vsp | :where(:root) | 451 / 297 / 0 | 10 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:26 | --color-grey-150 | #f3f3f3 | light | vsp | :where(:root) | 14 / 7 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:27 | --color-grey-200 | #e5e5e5 | light | vsp | :where(:root) | 71 / 27 / 0 | 4 / 4 / 3 |
| packages/design-system/src/react-dom/tokens.css:28 | --color-grey-300 | #d4d4d4 | light | vsp | :where(:root) | 92 / 34 / 0 | 6 / 2 / 1 |
| packages/design-system/src/react-dom/tokens.css:29 | --color-grey-400 | #a1a1a1 | light | vsp | :where(:root) | 62 / 21 / 0 | 0 / 1 / 0 |
| packages/design-system/src/react-dom/tokens.css:30 | --color-grey-50 | #fafafa | light | vsp | :where(:root) | 81 / 36 / 0 | 3 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:31 | --color-grey-500 | #737373 | light | vsp | :where(:root) | 71 / 12 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:32 | --color-grey-600 | #525252 | light | vsp | :where(:root) | 93 / 74 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:33 | --color-grey-700 | #404040 | light | vsp | :where(:root) | 49 / 12 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:34 | --color-grey-750 | #343434 | light | vsp | :where(:root) | 6 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:35 | --color-grey-800 | #262626 | light | vsp | :where(:root) | 68 / 22 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:36 | --color-grey-850 | #1f1f1f | light | vsp | :where(:root) | 33 / 6 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:37 | --color-grey-900 | #171717 | light | vsp | :where(:root) | 51 / 22 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:38 | --color-grey-950 | #121212 | light | vsp | :where(:root) | 467 / 346 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:39 | --color-lime-200 | #d9f99d | light | vsp | :where(:root) | 2 / 3 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:40 | --color-lime-300 | #bef264 | light | vsp | :where(:root) | 1 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:41 | --color-lime-50 | #f7fee7 | light | vsp | :where(:root) | 2 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:42 | --color-orange-100 | #ffedd5 | light | vsp | :where(:root) | 94 / 8 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:43 | --color-orange-200 | #fed7aa | light | vsp | :where(:root) | 111 / 8 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:44 | --color-orange-300 | #fdba74 | light | vsp | :where(:root) | 19 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:45 | --color-orange-400 | #fb923c | light | vsp | :where(:root) | 5 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:46 | --color-orange-50 | #fff7ed | light | vsp | :where(:root) | 55 / 6 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:47 | --color-orange-500 | #f97316 | light | vsp | :where(:root) | 8 / 6 / 0 | 1 / 1 / 0 |
| packages/design-system/src/react-dom/tokens.css:48 | --color-purple-200 | #e9d5ff | light | vsp | :where(:root) | 2 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:49 | --color-purple-300 | #d8b4fe | light | vsp | :where(:root) | 5 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:50 | --color-purple-600 | #9333ea | light | vsp | :where(:root) | 5 / 3 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:51 | --color-red-100 | #fbccd5 | light | vsp | :where(:root) | 35 / 3 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:52 | --color-red-400 | #ef3355 | light | vsp | :where(:root) | 9 / 11 / 0 | 0 / 1 / 0 |
| packages/design-system/src/react-dom/tokens.css:53 | --color-red-50 | #fde5ea | light | vsp | :where(:root) | 9 / 6 / 0 | 0 / 4 / 1 |
| packages/design-system/src/react-dom/tokens.css:54 | --color-red-500 | #eb002b | light | vsp | :where(:root) | 12 / 4 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:55 | --color-red-600 | #bc0022 | light | vsp | :where(:root) | 7 / 6 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:56 | --color-red-700 | #8d001a | light | vsp | :where(:root) | 24 / 11 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:57 | --color-red-900 | #2f0009 | light | vsp | :where(:root) | 15 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:58 | --color-red-950 | #180004 | light | vsp | :where(:root) | 10 / 1 / 0 | 0 / 1 / 0 |
| packages/design-system/src/react-dom/tokens.css:59 | --color-teal-200 | #99f6e4 | light | vsp | :where(:root) | 1 / 1 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:60 | --color-yellow-100 | #fef9c3 | light | vsp | :where(:root) | 65 / 20 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:61 | --color-yellow-200 | #fef08a | light | vsp | :where(:root) | 62 / 8 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:62 | --color-yellow-300 | #fde047 | light | vsp | :where(:root) | 21 / 5 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:63 | --color-yellow-400 | #facc15 | light | vsp | :where(:root) | 27 / 11 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:64 | --color-yellow-50 | #fefce8 | light | vsp | :where(:root) | 34 / 39 / 0 | 0 / 3 / 1 |
| packages/design-system/src/react-dom/tokens.css:65 | --color-yellow-500 | #eab308 | light | vsp | :where(:root) | 34 / 6 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:66 | --color-yellow-600 | #ca8a04 | light | vsp | :where(:root) | 29 / 4 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:67 | --color-yellow-800 | #854d0e | light | vsp | :where(:root) | 10 / 3 / 0 | 1 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:68 | --color-yellow-900 | #713f12 | light | vsp | :where(:root) | 10 / 8 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:69 | --color-yellow-950 | #422006 | light | vsp | :where(:root) | 23 / 10 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:76 | --ring | #080808 | light | vsp | :where(:root) | 27 / 2 / 0 | 38 / 42 / 18 |
| packages/design-system/src/react-dom/tokens.css:81 | --vinclub-deep-ocean | #0a1d36 | light | vsp | :where(:root) | 1 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:82 | --vinclub-key-black | #292728 | light | vsp | :where(:root) | 6 / 0 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:83 | --vinclub-primary-gold | #d9b06f | light | vsp | :where(:root) | 20 / 103 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:84 | --vinclub-wine-red | #9e0025 | light | vsp | :where(:root) | 6 / 2 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:85 | --vinpay-champagne | #c9a86a | light | vsp | :where(:root) | 32 / 19 / 0 | 0 / 0 / 0 |
| packages/design-system/src/react-dom/tokens.css:96 | --foreground | #080808 | light | vsp | :where(:root) | 1093 / 180 / 28 | 885 / 265 / 80 |
| packages/design-system/src/react-dom/tokens.css:97 | --foreground-secondary | #262626 | light | vsp | :where(:root) | 880 / 80 / 18 | 1287 / 160 / 36 |
| packages/design-system/src/react-dom/tokens.css:98 | --background | #fff | light | vsp | :where(:root) | 818 / 122 / 10 | 505 / 119 / 32 |
| packages/design-system/src/react-dom/tokens.css:99 | --secondary | #f3f3f3 | light | vsp | :where(:root) | 505 / 46 / 13 | 383 / 120 / 23 |
| packages/design-system/src/react-dom/tokens.css:100 | --primary | #1f1f1f | light | vsp | :where(:root) | 14 / 2 / 0 | 0 / 9 / 5 |
| packages/design-system/src/react-dom/tokens.css:101 | --border | #e5e5e5 | light | vsp | :where(:root) | 84 / 13 / 10 | 111 / 64 / 24 |
| packages/design-system/src/react-dom/tokens.css:102 | --input | #e5e5e5 | light | vsp | :where(:root) | 8 / 0 / 0 | 0 / 10 / 8 |
| packages/design-system/src/react-dom/tokens.css:103 | --btn-secondary-bg | #0a0a0a0d | light | vsp | :where(:root) | 15 / 0 / 0 | 0 / 4 / 0 |
| packages/design-system/src/react-dom/tokens.css:104 | --danger | #eb002b | light | vsp | :where(:root) | 31 / 5 / 9 | 40 / 45 / 13 |
| packages/design-system/src/react-dom/tokens.css:105 | --muted | #f3f3f3 | light | vsp | :where(:root) | 9 / 0 / 0 | 0 / 14 / 10 |
| packages/design-system/src/react-dom/tokens.css:106 | --muted-foreground | #737373 | light | vsp | :where(:root) | 11 / 0 / 0 | 0 / 22 / 30 |
| packages/design-system/src/react-dom/tokens.css:109 | --vsp-dls-color-foreground-primary | #080808 | light | vsp | :root | 17 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:110 | --vsp-dls-color-foreground-secondary | #262626 | light | vsp | :root | 2 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:111 | --vsp-dls-color-foreground-tertiary | #737373 | light | vsp | :root | 3 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:112 | --vsp-dls-color-foreground-inverse | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:113 | --vsp-dls-color-foreground-brand | #080808 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:114 | --vsp-dls-color-foreground-brand-secondary | #00b182 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:115 | --vsp-dls-color-foreground-info | #155dfc | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:116 | --vsp-dls-color-foreground-warning | #a16207 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:117 | --vsp-dls-color-foreground-danger | #bc0022 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:118 | --vsp-dls-color-foreground-success | #005841 | light | vsp | :root | 3 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:119 | --vsp-dls-color-foreground-white | #ffffff | light | vsp | :root | 10 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:120 | --vsp-dls-color-foreground-black | #080808 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:121 | --vsp-dls-color-background-surface-primary | #ffffff | light | vsp | :root | 5 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:122 | --vsp-dls-color-background-surface-primary-muted | #fdfdfd | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:123 | --vsp-dls-color-background-surface-primrary-evaluated | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:124 | --vsp-dls-color-background-surface-sub-primary | #fafafa | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:125 | --vsp-dls-color-background-surface-secondary | #f3f3f3 | light | vsp | :root | 6 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:126 | --vsp-dls-color-background-surface-tertiary | #e5e5e5 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:127 | --vsp-dls-color-background-contextual-brand | #1f1f1f | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:128 | --vsp-dls-color-background-contextual-brand-subtle | #1f1f1f0d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:129 | --vsp-dls-color-background-contextual-brand-secondary | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:130 | --vsp-dls-color-background-contextual-brand-ssecondary-subtle | #00b1820d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:131 | --vsp-dls-color-background-contextual-brand-pressed | #121212 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:132 | --vsp-dls-color-background-contextual-info | #2b7fff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:133 | --vsp-dls-color-background-contextual-info-pressed | #155dfc | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:134 | --vsp-dls-color-background-contextual-warning | #eab308 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:135 | --vsp-dls-color-background-contextual-danger | #eb002b | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:136 | --vsp-dls-color-background-contextual-success | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:137 | --vsp-dls-color-background-contextual-brand-subtle-alt | #fafafa | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:138 | --vsp-dls-color-background-contextual-info-subtle | #eff6ff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:139 | --vsp-dls-color-background-contextual-warning-subtle | #fefce8 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:140 | --vsp-dls-color-background-contextual-danger-subtle | #fde5ea | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:141 | --vsp-dls-color-background-contextual-success-subtle | #e5fcf6 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:142 | --vsp-dls-color-background-contextual-inverse | #080808 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:143 | --vsp-dls-color-background-contextual-white | #ffffff | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:144 | --vsp-dls-color-background-contextual-black | #080808 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:145 | --vsp-dls-color-background-contextual-overlay | #26262699 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:146 | --vsp-dls-color-background-contextual-overlay-evaluated | #ffffff99 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:147 | --vsp-dls-color-background-contextual-overlay-btn | #0a0a0a0d | light | vsp | :root | 1 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:148 | --vsp-dls-color-border-bold-primary | #a1a1a1 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:149 | --vsp-dls-color-border-primary | #e5e5e5 | light | vsp | :root | 3 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:150 | --vsp-dls-color-border-secondary | #f5f5f5 | light | vsp | :root | 4 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:151 | --vsp-dls-color-border-tertiary | #fafafa | light | vsp | :root | 2 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:152 | --vsp-dls-color-border-onsurface | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:153 | --vsp-dls-color-border-brand | #121212 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:154 | --vsp-dls-color-border-brand-secondary | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:155 | --vsp-dls-color-border-info | #06b6d4 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:156 | --vsp-dls-color-border-warning | #eab308 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:157 | --vsp-dls-color-border-danger | #eb002b | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:158 | --vsp-dls-color-border-success | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:159 | --vsp-dls-color-decor-foreground-lime | #84cc16 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:160 | --vsp-dls-color-decor-foreground-indigo | #6366f1 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:161 | --vsp-dls-color-decor-foreground-rose | #f43f5e | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:162 | --vsp-dls-color-decor-foreground-cyan | #06b6d4 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:163 | --vsp-dls-color-decor-foreground-green | #00dda3 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:164 | --vsp-dls-color-decor-foreground-purple | #a855f7 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:165 | --vsp-dls-color-decor-foreground-orange | #f97316 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:166 | --vsp-dls-color-decor-foreground-teal | #14b8a6 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:167 | --vsp-dls-color-decor-foreground-yellow | #eab308 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:168 | --vsp-dls-color-decor-foreground-fuchsia | #d946ef | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:169 | --vsp-dls-color-decor-foreground-blue | #2b7fff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:170 | --vsp-dls-color-decor-background-lime-subtle | #f7fee7 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:171 | --vsp-dls-color-decor-background-indigo-subtle | #eef2ff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:172 | --vsp-dls-color-decor-background-rose-subtle | #fff1f2 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:173 | --vsp-dls-color-decor-background-cyan-subtle | #ecfeff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:174 | --vsp-dls-color-decor-background-green-subtle | #e5fcf6 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:175 | --vsp-dls-color-decor-background-purple-subtle | #eef2ff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:176 | --vsp-dls-color-decor-background-orange-subtle | #fff7ed | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:177 | --vsp-dls-color-decor-background-teal-subtle | #f0fdfa | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:178 | --vsp-dls-color-decor-background-yellow-subtle | #fefce8 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:179 | --vsp-dls-color-decor-background-fuchsia-subtle | #fdf4ff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:180 | --vsp-dls-color-decor-background-blue-subtle | #eff6ff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:181 | --vsp-dls-color-decor-background-blue-subtle2 | #ecfeff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:182 | --vsp-dls-color-disabled-foreground | #a1a1a1 | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:183 | --vsp-dls-color-disabled-background | #e5e5e5 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:184 | --vsp-dls-color-disabled-border | #f5f5f5 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:185 | --vsp-dls-color-component-background-toast | #262626 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:186 | --vsp-dls-color-component-background-island | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:187 | --vsp-dls-color-component-background-search | #f3f3f3 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:188 | --vsp-dls-color-component-background-secondary-btn | #0a0a0a0d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:189 | --vsp-dls-color-component-background-masker-top | #ffffff00 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:190 | --vsp-dls-color-component-background-masker-bot | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:191 | --vsp-dls-color-button-primary-drop-shadow-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:192 | --vsp-dls-color-button-primary-inner-shadow-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:193 | --vsp-dls-color-button-primary-border-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:194 | --vsp-dls-color-button-secondary-border-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:195 | --vsp-dls-color-background-contextual-progress-active | #376052 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:196 | --vsp-dls-color-background-contextual-overlay-strong | #080808cc | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:197 | --vsp-dls-color-background-contextual-glass | #ffffff29 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:198 | --vsp-dls-color-border-glass | #ffffff59 | light | vsp | :root | 2 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:199 | --vsp-dls-color-foreground-native | #080808 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:200 | --vsp-dls-color-foreground-on-brand | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:201 | --vsp-dls-color-foreground-success-on-inverse | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:202 | --vsp-dls-color-foreground-caret | #008562 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:203 | --vsp-dls-color-border-focus-ring | #008562 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:204 | --vsp-dls-color-border-danger-subtle | #f9b2bf | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:205 | --vsp-dls-color-foreground-placeholder | #737373 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:206 | --vsp-dls-color-foreground-hint | #737373 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:207 | --vsp-dls-color-button-secondary-background | #0a0a0a0d | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:208 | --vsp-dls-color-button-secondary-foreground | #080808 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:209 | --vsp-dls-color-button-secondary-outline | #e5e5e5 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:214 | --vsp-v15-material-cfe9ff | #cfe9ff | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:226 | --vsp-v15-material-ffafdb | #ffafdb | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:227 | --vsp-v15-material-ffeaa3 | #ffeaa3 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:228 | --vsp-v15-material-a9f8e5 | #a9f8e5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:229 | --vsp-v15-material-a8d2ff | #a8d2ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:230 | --vsp-v15-material-d9b4ff | #d9b4ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:238 | --vsp-v15-material-000 | #000 | light | vsp | :root | 0 / 63 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:239 | --vsp-v15-material-f5f6f4 | #f5f6f4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:240 | --vsp-v15-material-879397 | #879397 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:241 | --vsp-v15-material-111211 | #111211 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:242 | --vsp-v15-material-b4a060 | #b4a060 | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:243 | --vsp-v15-material-dfcf82 | #dfcf82 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:244 | --vsp-v15-material-29271d | #29271d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:245 | --vsp-v15-material-1b1d1c | #1b1d1c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:246 | --vsp-v15-material-454d4e | #454d4e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:327 | --vsp-v15-material-ecda80 | #ecda80 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:328 | --vsp-v15-material-a29760 | #a29760 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:329 | --vsp-v15-material-2b291e | #2b291e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:368 | --vsp-v15-material-rgba-15-17-23-point-78 | rgba(15,17,23,.78) | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:369 | --vsp-v15-material-bfcafe02 | rgba(255,255,255,.065) | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:370 | --vsp-v15-material-f5f5f7 | #f5f5f7 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:371 | --vsp-v15-material-b4b4bf | #b4b4bf | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:372 | --vsp-v15-material-90909c | #90909c | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:373 | --vsp-v15-material-b34d3e79 | rgba(255,255,255,.12) | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:374 | --vsp-v15-material-rgba-21-23-31-point-82 | rgba(21,23,31,.82) | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:375 | --vsp-v15-material-rgba-8-10-15-point-72 | rgba(8,10,15,.72) | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:378 | --vsp-v15-material-e2be79 | #e2be79 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:379 | --vsp-v15-material-fff | #fff | light | vsp | :root | 0 / 64 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:386 | --vsp-v15-material-57c94231 | rgba(255,255,255,.16) | light | vsp | :root | 1 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:391 | --vsp-v15-material-8a754e | #8a754e | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:392 | --vsp-v15-material-1c1c1e | #1c1c1e | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:393 | --vsp-v15-material-161922 | #161922 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:394 | --vsp-v15-material-b3823c | #b3823c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:395 | --vsp-v15-material-c201d2da | rgba(255,255,255,.08) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:532 | --vsp-v15-material-ffb3c6 | #ffb3c6 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:533 | --vsp-v15-material-ffe39a | #ffe39a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:534 | --vsp-v15-material-b9ffb0 | #b9ffb0 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:535 | --vsp-v15-material-9ad9ff | #9ad9ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:536 | --vsp-v15-material-d2b3ff | #d2b3ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:537 | --vsp-v15-material-fff1c2 | #fff1c2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:538 | --vsp-v15-material-9af5ff | #9af5ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:539 | --vsp-v15-material-ffc2ec | #ffc2ec | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:546 | --vsp-v15-material-9e0025 | #9e0025 | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:547 | --vsp-v15-material-292728 | #292728 | light | vsp | :root | 0 / 21 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:550 | --vsp-v15-material-080808 | #080808 | light | vsp | :root | 0 / 19 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:551 | --vsp-v15-material-d7b16d | #d7b16d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:552 | --vsp-v15-material-b7853e | #b7853e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:553 | --vsp-v15-material-38b7c7 | #38b7c7 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:554 | --vsp-v15-material-247c9b | #247c9b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:555 | --vsp-v15-material-d5cdd3 | #d5cdd3 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:556 | --vsp-v15-material-9baec5 | #9baec5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:557 | --vsp-v15-material-a2a1ad | #a2a1ad | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:558 | --vsp-v15-material-b69c68 | #b69c68 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:563 | --vsp-v15-material-e5fbff | #e5fbff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:564 | --vsp-v15-material-82cfdb | #82cfdb | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:565 | --vsp-v15-material-34829b | #34829b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:566 | --vsp-v15-material-fff0ca | #fff0ca | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:567 | --vsp-v15-material-ffffff | #ffffff | light | vsp | :root | 0 / 17 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:568 | --vsp-v15-material-d1d9e0 | #d1d9e0 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:569 | --vsp-v15-material-8898ab | #8898ab | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:570 | --vsp-v15-material-f5f8ff | #f5f8ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:571 | --vsp-v15-material-cbd9e7 | #cbd9e7 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:572 | --vsp-v15-material-8494b1 | #8494b1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:573 | --vsp-v15-material-bdeee7 | #bdeee7 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:574 | --vsp-v15-material-d8c7ed | #d8c7ed | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:576 | --vsp-v15-material-000000 | #000000 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:607 | --vsp-v15-material-f6dfae | #f6dfae | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:608 | --vsp-v15-material-6f1217 | #6f1217 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:609 | --vsp-v15-material-rgba-255-255-255-0 | rgba(255, 255, 255, 0) | light | vsp | :root | 0 / 10 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:610 | --vsp-v15-material-e35ac623 | rgba(255, 255, 255, .13) | light | vsp | :root | 0 / 9 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:611 | --vsp-v15-material-rgba-0-0-0-point-1 | rgba(0, 0, 0, .1) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:619 | --vsp-v15-material-fff4dc | #fff4dc | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:620 | --vsp-v15-material-df274988 | rgba(255, 255, 255, .42) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:622 | --vsp-v15-material-1b1c1d | #1b1c1d | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:623 | --vsp-v15-material-98b8377c | rgba(255, 220, 190, .4) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:624 | --vsp-v15-material-a6b0259f | rgba(255, 210, 150, .25) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:625 | --vsp-v15-material-rgba-20-8-4-point-16 | rgba(20, 8, 4, .16) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:626 | --vsp-v15-material-rgba-20-8-4-point-2 | rgba(20, 8, 4, .2) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:640 | --vsp-v15-material-3b2a22 | #3b2a22 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:641 | --vsp-v15-material-f6d67e | #f6d67e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:642 | --vsp-v15-material-0a3558a5 | rgba(255, 255, 255, .16) | light | vsp | :root | 0 / 11 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:644 | --vsp-v15-material-6c387e0f | rgba(255, 255, 255, .14) | light | vsp | :root | 0 / 13 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:645 | --vsp-v15-material-rgba-31-26-24-point-12 | rgba(31, 26, 24, .12) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:646 | --vsp-v15-material-141210 | #141210 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:647 | --vsp-v15-material-rgba-0-0-0-point-12 | rgba(0, 0, 0, .12) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:648 | --vsp-v15-material-rgba-0-0-0-point-3 | rgba(0, 0, 0, .3) | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:650 | --vsp-v15-material-71f2dba5 | rgba(255, 255, 255, .72) | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:651 | --vsp-v15-material-181c1f | #181c1f | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:652 | --vsp-v15-material-rgba-24-28-31-point-6 | rgba(24, 28, 31, .6) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:653 | --vsp-v15-material-bbc806fc | rgba(255, 255, 255, .2) | light | vsp | :root | 0 / 10 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:654 | --vsp-v15-material-cc9ded16 | rgba(255, 255, 255, .55) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:655 | --vsp-v15-material-689a5200 | rgba(255, 255, 255, .8) | light | vsp | :root | 0 / 7 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:656 | --vsp-v15-material-233cda85 | rgba(255, 255, 255, .3) | light | vsp | :root | 0 / 10 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:657 | --vsp-v15-material-77d20424 | rgba(255, 255, 255, .08) | light | vsp | :root | 0 / 12 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:658 | --vsp-v15-material-ba015e77 | rgba(255, 255, 255, .45) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:659 | --vsp-v15-material-c499e98d | rgba(255, 255, 255, .28) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:660 | --vsp-v15-material-rgba-0-0-0-point-24 | rgba(0, 0, 0, .24) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:661 | --vsp-v15-material-7c1523a7 | rgba(255, 255, 255, .78) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:662 | --vsp-v15-material-ce01494e | rgba(255, 255, 255, .4) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:663 | --vsp-v15-material-rgba-60-40-20-point-06 | rgba(60, 40, 20, .06) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:664 | --vsp-v15-material-rgba-60-40-20-point-12 | rgba(60, 40, 20, .12) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:665 | --vsp-v15-material-2a1f1a | #2a1f1a | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:666 | --vsp-v15-material-rgba-0-0-0-point-38 | rgba(0, 0, 0, .38) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:668 | --vsp-v15-material-81efe20e | rgba(255, 255, 255, .22) | light | vsp | :root | 0 / 12 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:669 | --vsp-v15-material-rgba-0-0-0-point-2 | rgba(0, 0, 0, .2) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:672 | --vsp-v15-material-51d52d73 | rgba(255, 255, 255, .9) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:673 | --vsp-v15-material-rgba-31-26-24-point-04 | rgba(31, 26, 24, .04) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:674 | --vsp-v15-material-rgba-31-26-24-point-09 | rgba(31, 26, 24, .09) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:677 | --vsp-v15-material-151515 | #151515 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:678 | --vsp-v15-material-e3442195 | rgba(255, 255, 255, .5) | light | vsp | :root | 0 / 14 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:679 | --vsp-v15-material-6b1eb4b0 | rgba(255, 255, 255, .7) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:680 | --vsp-v15-material-483adf70 | rgba(255, 255, 255, .35) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:681 | --vsp-v15-material-f23509b8 | rgba(255, 255, 255, .1) | light | vsp | :root | 0 / 9 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:682 | --vsp-v15-material-8153c5cd | rgba(255, 255, 255, .12) | light | vsp | :root | 0 / 11 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:683 | --vsp-v15-material-020974ae | rgba(255, 255, 255, .06) | light | vsp | :root | 0 / 7 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:685 | --vsp-v15-material-a102f9c2 | rgba(255, 255, 255, .25) | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:687 | --vsp-v15-material-1f1712 | #1f1712 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:688 | --vsp-v15-material-e8c88a | #e8c88a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:689 | --vsp-v15-material-21bcb34b | rgba(217, 176, 111, .22) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:690 | --vsp-v15-material-b0619dee | rgba(217, 176, 111, .28) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:691 | --vsp-v15-material-rgba-0-0-0-point-45 | rgba(0, 0, 0, .45) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:692 | --vsp-v15-material-7e630a6d | rgba(217, 176, 111, .3) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:693 | --vsp-v15-material-f3d79f | #f3d79f | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:694 | --vsp-v15-material-aaa58fd3 | rgba(255, 248, 230, .7) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:695 | --vsp-v15-material-rgba-120-85-30-point-18 | rgba(120, 85, 30, .18) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:699 | --vsp-v15-material-0a0a0a | #0a0a0a | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:700 | --vsp-v15-material-facc15 | #facc15 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:701 | --vsp-v15-material-c7c7c7 | #c7c7c7 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:702 | --vsp-v15-material-rgb-255-255-255-10 | rgb(255 255 255 / 10%) | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:703 | --vsp-v15-material-rgb-115-115-115-16 | rgb(115 115 115 / 16%) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:704 | --vsp-v15-material-rgb-255-255-255-55 | rgb(255 255 255 / 55%) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:709 | --vsp-v15-material-rgb-8-8-8-12 | rgb(8 8 8 / 12%) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:710 | --vsp-v15-material-rgb-0-0-0-55 | rgb(0 0 0 / 55%) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:712 | --vsp-v15-material-f5f5f5 | #f5f5f5 | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:713 | --vsp-v15-material-e9dfc5 | #e9dfc5 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:714 | --vsp-v15-material-1f1f1f | #1f1f1f | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:715 | --vsp-v15-material-rgb-53-51-48-78 | rgb(53 51 48 / 78%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:716 | --vsp-v15-material-rgb-17-18-18-88 | rgb(17 18 18 / 88%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:717 | --vsp-v15-material-rgb-255-255-255-24 | rgb(255 255 255 / 24%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:718 | --vsp-v15-material-rgb-255-255-255-12 | rgb(255 255 255 / 12%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:719 | --vsp-v15-material-rgb-0-0-0-24 | rgb(0 0 0 / 24%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:720 | --vsp-v15-material-rgb-255-255-255-28 | rgb(255 255 255 / 28%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:721 | --vsp-v15-material-rgb-255-255-255-16 | rgb(255 255 255 / 16%) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:722 | --vsp-v15-material-rgb-0-0-0-8 | rgb(0 0 0 / 8%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:723 | --vsp-v15-material-rgb-0-0-0-66 | rgb(0 0 0 / 66%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:728 | --vsp-v15-material-8a5a3c | #8a5a3c | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:729 | --vsp-v15-material-f4f3f1 | #f4f3f1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:730 | --vsp-v15-material-fbfaf8 | #fbfaf8 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:731 | --vsp-v15-material-c79a54 | #c79a54 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:732 | --vsp-v15-material-e3c07c | #e3c07c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:733 | --vsp-v15-material-fbedb9 | #fbedb9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:734 | --vsp-v15-material-eccb86 | #eccb86 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:735 | --vsp-v15-material-cfa45e | #cfa45e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:736 | --vsp-v15-material-b98c49 | #b98c49 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:738 | --vsp-v15-material-2a1c08 | #2a1c08 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:739 | --vsp-v15-material-050505 | #050505 | light | vsp | :root | 0 / 13 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:740 | --vsp-v15-material-rgba-8-4-3-point-42 | rgba(8, 4, 3, .42) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:741 | --vsp-v15-material-rgba-10-5-4-point-42 | rgba(10, 5, 4, .42) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:745 | --vsp-v15-material-4a342d | #4a342d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:746 | --vsp-v15-material-de3d1909 | rgba(255, 255, 255, .34) | light | vsp | :root | 0 / 8 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:747 | --vsp-v15-material-rgba-0-0-0-point-44 | rgba(0, 0, 0, .44) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:748 | --vsp-v15-material-060606 | #060606 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:750 | --vsp-v15-material-739ac169 | rgba(255, 240, 225, .34) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:751 | --vsp-v15-material-rgba-0-0-0-point-55 | rgba(0, 0, 0, .55) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:752 | --vsp-v15-material-c9cbce | #c9cbce | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:753 | --vsp-v15-material-e3e4e6 | #e3e4e6 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:754 | --vsp-v15-material-f7f7f8 | #f7f7f8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:755 | --vsp-v15-material-dfe0e3 | #dfe0e3 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:756 | --vsp-v15-material-c2c4c8 | #c2c4c8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:757 | --vsp-v15-material-16181a | #16181a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:758 | --vsp-v15-material-77fc61d1 | rgba(255, 255, 255, .95) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:759 | --vsp-v15-material-f1ece6 | #f1ece6 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:760 | --vsp-v15-material-f8f5f1 | #f8f5f1 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:761 | --vsp-v15-material-efe9ec | #efe9ec | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:762 | --vsp-v15-material-e6e9ee | #e6e9ee | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:763 | --vsp-v15-material-1b1a19 | #1b1a19 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:764 | --vsp-v15-material-24262a | #24262a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:765 | --vsp-v15-material-3a3d42 | #3a3d42 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:766 | --vsp-v15-material-54575c | #54575c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:767 | --vsp-v15-material-33363a | #33363a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:768 | --vsp-v15-material-1f2124 | #1f2124 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:769 | --vsp-v15-material-f6f6f5 | #f6f6f5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:770 | --vsp-v15-material-rgba-0-0-0-point-26 | rgba(0, 0, 0, .26) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:771 | --vsp-v15-material-a9acb0 | #a9acb0 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:772 | --vsp-v15-material-cfd1d4 | #cfd1d4 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:773 | --vsp-v15-material-b4b7bb | #b4b7bb | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:774 | --vsp-v15-material-8f9296 | #8f9296 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:775 | --vsp-v15-material-f4f5f6 | #f4f5f6 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:776 | --vsp-v15-material-74777b | #74777b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:777 | --vsp-v15-material-e6e7e9 | #e6e7e9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:778 | --vsp-v15-material-9a9da1 | #9a9da1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:780 | --vsp-v15-material-rgba-40-42-46-point-5 | rgba(40, 42, 46, .5) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:781 | --vsp-v15-material-cb22b0b0 | rgba(255, 255, 255, .75) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:782 | --vsp-v15-material-rgba-0-0-0-point-25 | rgba(0, 0, 0, .25) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:785 | --vsp-v15-material-rgba-0-0-0-point-6 | rgba(0, 0, 0, .6) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:786 | --vsp-v15-material-rgba-70-44-8-point-55 | rgba(70, 44, 8, .55) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:787 | --vsp-v15-material-4a636183 | rgba(255, 240, 200, .7) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:788 | --vsp-v15-material-2a950541 | rgba(255, 255, 255, .05) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:789 | --vsp-v15-material-rgba-0-0-0-point-5 | rgba(0, 0, 0, .5) | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:790 | --vsp-v15-material-rgba-31-26-24-point-1 | rgba(31, 26, 24, .1) | light | vsp | :root | 0 / 9 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:791 | --vsp-v15-material-rgba-31-26-24-point-14 | rgba(31, 26, 24, .14) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:792 | --vsp-v15-material-rgba-0-0-0-point-14 | rgba(0, 0, 0, .14) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:798 | --vsp-v15-material-rgba-31-26-24-point-06 | rgba(31, 26, 24, .06) | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:799 | --vsp-v15-material-rgba-31-26-24-point-07 | rgba(31, 26, 24, .07) | light | vsp | :root | 0 / 7 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:800 | --vsp-v15-material-rgba-31-26-24-point-08 | rgba(31, 26, 24, .08) | light | vsp | :root | 0 / 8 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:801 | --vsp-v15-material-rgba-31-26-24-point-05 | rgba(31, 26, 24, .05) | light | vsp | :root | 0 / 8 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:802 | --vsp-v15-material-ee922eda | rgba(255, 255, 255, .03) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:803 | --vsp-v15-material-rgba-31-26-24-point-16 | rgba(31, 26, 24, .16) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:804 | --vsp-v15-material-030303 | #030303 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:805 | --vsp-v15-material-d0dd5c4a | rgba(255, 255, 255, .07) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:807 | --vsp-v15-material-7a6bd6d6 | rgba(255, 255, 255, .62) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:808 | --vsp-v15-material-17181a | #17181a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:809 | --vsp-v15-material-rgba-0-0-0-point-22 | rgba(0, 0, 0, .22) | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:810 | --vsp-v15-material-2b2d30 | #2b2d30 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:811 | --vsp-v15-material-0c0c0d | #0c0c0d | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:812 | --vsp-v15-material-5c5e62 | #5c5e62 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:813 | --vsp-v15-material-rgba-0-0-0-point-34 | rgba(0, 0, 0, .34) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:814 | --vsp-v15-material-131416 | #131416 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:815 | --vsp-v15-material-9da0a5 | #9da0a5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:816 | --vsp-v15-material-101113 | #101113 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:817 | --vsp-v15-material-8a8d91 | #8a8d91 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:819 | --vsp-v15-material-b8f16102 | rgba(255, 255, 255, .24) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:820 | --vsp-v15-material-f92139fc | rgba(255, 255, 255, .6) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:821 | --vsp-v15-material-rgba-31-26-24-point-02 | rgba(31, 26, 24, .02) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:822 | --vsp-v15-material-a559b70e | rgba(255, 255, 255, .36) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:823 | --vsp-v15-material-e6d2b4 | #e6d2b4 | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:824 | --vsp-v15-material-2a2015 | #2a2015 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:825 | --vsp-v15-material-e4b5a3 | #e4b5a3 | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:826 | --vsp-v15-material-2d1a14 | #2d1a14 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:827 | --vsp-v15-material-c8d9e4 | #c8d9e4 | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:828 | --vsp-v15-material-142028 | #142028 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:829 | --vsp-v15-material-1f2f4d | #1f2f4d | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:830 | --vsp-v15-material-f3f5f9 | #f3f5f9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:831 | --vsp-v15-material-1c4a3c | #1c4a3c | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:832 | --vsp-v15-material-f2f7f4 | #f2f7f4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:833 | --vsp-v15-material-efedea | #efedea | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:834 | --vsp-v15-material-2a2a2b | #2a2a2b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:835 | --vsp-v15-material-18181a | #18181a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:836 | --vsp-v15-material-f5f5f4 | #f5f5f4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:837 | --vsp-v15-material-f5f4f2 | #f5f4f2 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:838 | --vsp-v15-material-1f1a18 | #1f1a18 | light | vsp | :root | 0 / 7 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:839 | --vsp-v15-material-6d6663 | #6d6663 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:840 | --vsp-v15-material-f4f4f3 | #f4f4f3 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:841 | --vsp-v15-material-a3a3a1 | #a3a3a1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:842 | --vsp-v15-material-0b0b0b | #0b0b0b | light | vsp | :root | 0 / 5 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:843 | --vsp-v15-material-5f1c8522 | rgba(255, 255, 255, .18) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:844 | --vsp-v15-material-cc19cd30 | rgba(255, 255, 255, .04) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:845 | --vsp-v15-material-1b1b1b | #1b1b1b | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:846 | --vsp-v15-material-rgba-38-38-38-point-84 | rgba(38, 38, 38, .84) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:847 | --vsp-v15-material-rgba-31-26-24-point-15 | rgba(31, 26, 24, .15) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:848 | --vsp-v15-material-rgba-20-8-4-point-24 | rgba(20, 8, 4, .24) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:849 | --vsp-v15-material-rgba-20-8-4-point-18 | rgba(20, 8, 4, .18) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:850 | --vsp-v15-material-rgba-31-26-24-point-13 | rgba(31, 26, 24, .13) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:851 | --vsp-v15-material-rgba-31-26-24-point-03 | rgba(31, 26, 24, .03) | light | vsp | :root | 0 / 7 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:852 | --vsp-v15-material-111 | #111 | light | vsp | :root | 0 / 8 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:853 | --vsp-v15-material-d962f095 | rgba(255, 255, 255, .02) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:858 | --vsp-v15-material-rgba-0-0-0-point-46 | rgba(0, 0, 0, .46) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:859 | --vsp-v15-material-rgba-0-0-0-point-42 | rgba(0, 0, 0, .42) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:860 | --vsp-v15-material-rgba-0-0-0-point-4 | rgba(0, 0, 0, .4) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:861 | --vsp-v15-material-rgba-0-0-0-point-32 | rgba(0, 0, 0, .32) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:862 | --vsp-v15-material-rgba-14-14-14-point-78 | rgba(14, 14, 14, .78) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:864 | --vsp-v15-material-477bb893 | rgba(255, 255, 255, .58) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:865 | --vsp-v15-material-rgba-0-0-0-point-16 | rgba(0, 0, 0, .16) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:866 | --vsp-v15-material-rgba-14-14-14-point-56 | rgba(14, 14, 14, .56) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:867 | --vsp-v15-material-4eb7a5ea | rgba(120, 120, 120, .14) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:875 | --vsp-v15-material-rgba-0-0-0-point-58 | rgba(0, 0, 0, .58) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:876 | --vsp-v15-material-rgba-38-38-38-point-82 | rgba(38, 38, 38, .82) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:877 | --vsp-v15-material-rgba-22-22-22-point-86 | rgba(22, 22, 22, .86) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:878 | --vsp-v15-material-f7f7f6 | #f7f7f6 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:879 | --vsp-v15-material-c4c4c2 | #c4c4c2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:880 | --vsp-v15-material-rgba-30-30-30-point-8 | rgba(30, 30, 30, .8) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:881 | --vsp-v15-material-74cfa13f | rgba(255, 255, 255, .09) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:882 | --vsp-v15-material-rgba-36-36-36-point-84 | rgba(36, 36, 36, .84) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:883 | --vsp-v15-material-202020 | #202020 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:892 | --vsp-v15-material-fcfcfb | #fcfcfb | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:898 | --vsp-v15-material-c3c5c8 | #c3c5c8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:899 | --vsp-v15-material-d9dbde | #d9dbde | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:900 | --vsp-v15-material-e4cfac | #e4cfac | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:901 | --vsp-v15-material-e6bba8 | #e6bba8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:902 | --vsp-v15-material-dcb56a | #dcb56a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:903 | --vsp-v15-material-cdbf9f | #cdbf9f | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:904 | --vsp-v15-material-c6d8e5 | #c6d8e5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:905 | --vsp-v15-material-3b3e43 | #3b3e43 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:906 | --vsp-v15-material-22355a | #22355a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:907 | --vsp-v15-material-1d4d3f | #1d4d3f | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:908 | --vsp-v15-material-rgba-0-0-0-point-07 | rgba(0, 0, 0, .07) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:909 | --vsp-v15-material-fcfbf9 | #fcfbf9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:910 | --vsp-v15-material-eeece8 | #eeece8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:911 | --vsp-v15-material-2b2b2c | #2b2b2c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:912 | --vsp-v15-material-17171a | #17171a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:913 | --vsp-v15-material-db367f7e | rgba(255, 228, 236, .35) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:914 | --vsp-v15-material-1170cf13 | rgba(214, 236, 255, .3) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:915 | --vsp-v15-material-26b08dc4 | rgba(255, 246, 214, .3) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:916 | --vsp-v15-material-rgba-20-8-4-point-12 | rgba(20, 8, 4, .12) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:917 | --vsp-v15-material-93ae4dab | rgba(255, 255, 255, .26) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:918 | --vsp-v15-material-rgba-31-26-24-point-2 | rgba(31, 26, 24, .2) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:921 | --vsp-v15-material-a2a5a9 | #a2a5a9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:922 | --vsp-v15-material-3a1626 | #3a1626 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:923 | --vsp-v15-material-f6efdc | #f6efdc | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:924 | --vsp-v15-material-f2fe4259 | rgba(128, 128, 128, .22) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:925 | --vsp-v15-material-55913fb1 | rgba(128, 128, 128, .36) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:926 | --vsp-v15-material-rgba-8-8-9-point-52 | rgba(8, 8, 9, .52) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:927 | --vsp-v15-material-1c1715 | #1c1715 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:928 | --vsp-v15-material-rgba-31-26-24-point-18 | rgba(31,26,24,.18) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:929 | --vsp-v15-material-fff0b8 | #fff0b8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:930 | --vsp-v15-material-fbe7ad | #fbe7ad | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:931 | --vsp-v15-material-ffe0a8 | #ffe0a8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:932 | --vsp-v15-material-e7e5e1 | #e7e5e1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:933 | --vsp-v15-material-06ff57dd | rgba(255,255,255,.14) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:935 | --vsp-v15-material-eab308 | #eab308 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:936 | --vsp-v15-material-white | white | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:937 | --vsp-v15-material-fef9c3 | #fef9c3 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:938 | --vsp-v15-material-ca8a04 | #ca8a04 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:985 | --vsp-v15-material-2f6bff | #2f6bff | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:986 | --vsp-v15-material-f6ead7 | #f6ead7 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:987 | --vsp-v15-material-c2ab8b | #c2ab8b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:988 | --vsp-v15-material-1a1009 | #1a1009 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:989 | --vsp-v15-material-24170d | #24170d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:990 | --vsp-v15-material-6d7dc70a | rgba(233,211,168,.1) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:991 | --vsp-v15-material-302014 | #302014 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:992 | --vsp-v15-material-31089896 | rgba(233,211,168,.08) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:993 | --vsp-v15-material-76087acb | rgba(233,211,168,.14) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:994 | --vsp-v15-material-efe2cb | #efe2cb | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:995 | --vsp-v15-material-ad977a | #ad977a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:996 | --vsp-v15-material-040302 | #040302 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:997 | --vsp-v15-material-0a0806 | #0a0806 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:998 | --vsp-v15-material-80c76894 | rgba(217,191,140,.08) | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:999 | --vsp-v15-material-12100c | #12100c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1000 | --vsp-v15-material-a5706df2 | rgba(217,191,140,.06) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1001 | --vsp-v15-material-8828a900 | rgba(217,191,140,.12) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1003 | --vsp-v15-material-241d16 | #241d16 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1004 | --vsp-v15-material-65c9a53a | rgba(217,191,140,.1) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1005 | --vsp-v15-material-rgba-217-191-140-0 | rgba(217,191,140,0) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1006 | --vsp-v15-material-af9470d8 | rgba(217,191,140,.14) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1007 | --vsp-v15-material-rgba-26-22-17-point-84 | rgba(26,22,17,.84) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1008 | --vsp-v15-material-16120e | #16120e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1009 | --vsp-v15-material-0e0b08 | #0e0b08 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1010 | --vsp-v15-material-1a1611 | #1a1611 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1012 | --vsp-v15-material-D9B04A | #D9B04A | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1013 | --vsp-v15-material-140e04 | #140e04 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1014 | --vsp-v15-material-C9CACD | #C9CACD | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1015 | --vsp-v15-material-111111 | #111111 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1016 | --vsp-v15-material-C3CCD9 | #C3CCD9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1017 | --vsp-v15-material-141416 | #141416 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1018 | --vsp-v15-material-ECEDF0 | #ECEDF0 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1028 | --vsp-v15-material-713f12 | #713f12 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1031 | --vsp-v15-material-854d0e | #854d0e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1032 | --vsp-v15-material-bc0022 | #bc0022 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1033 | --vsp-v15-material-15803d | #15803d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1034 | --vsp-v15-material-4ade80 | #4ade80 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1035 | --vsp-v15-material-e9e7e4 | #e9e7e4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1037 | --vsp-v15-material-1f1512 | #1f1512 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1038 | --vsp-v15-material-2a1d19 | #2a1d19 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1039 | --vsp-v15-material-e00cc4f9 | rgba(255, 225, 205, .14) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1040 | --vsp-v15-material-e4e5e7 | #e4e5e7 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1041 | --vsp-v15-material-f8f8f9 | #f8f8f9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1042 | --vsp-v15-material-e9eaec | #e9eaec | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1043 | --vsp-v15-material-d8d9dc | #d8d9dc | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1045 | --vsp-v15-material-e2c9b2 | #e2c9b2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1046 | --vsp-v15-material-f1dcca | #f1dcca | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1047 | --vsp-v15-material-fff4ea | #fff4ea | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1048 | --vsp-v15-material-f6dacd | #f6dacd | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1049 | --vsp-v15-material-e6c8b4 | #e6c8b4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1050 | --vsp-v15-material-d6b9a2 | #d6b9a2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1051 | --vsp-v15-material-86e99583 | rgba(255, 250, 244, .85) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1052 | --vsp-v15-material-rgba-20-8-4-point-22 | rgba(20, 8, 4, .22) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1054 | --vsp-v15-material-6b4a3e | #6b4a3e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1055 | --vsp-v15-material-3a2822 | #3a2822 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1056 | --vsp-v15-material-987aa585 | rgba(255, 222, 200, .1) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1057 | --vsp-v15-material-3b2a25 | #3b2a25 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1058 | --vsp-v15-material-0cb6c56d | rgba(255, 228, 208, .16) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1061 | --vsp-v15-material-79c24e5c | rgba(255, 255, 255, .65) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1063 | --vsp-v15-material-4a98d7d3 | rgba(255, 255, 255, .46) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1064 | --vsp-v15-material-rgba-31-26-24-point-22 | rgba(31, 26, 24, .22) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1070 | --vsp-v15-material-e3f36fbd | rgba(255, 255, 255, .82) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1072 | --vsp-v15-material-2b211e | #2b211e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1075 | --vsp-v15-material-rgba-20-8-4-point-1 | rgba(20, 8, 4, .1) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1079 | --vsp-v15-material-9f225aab | rgba(255, 255, 255, .86) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1080 | --vsp-v15-material-0d3f9c | #0d3f9c | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1086 | --vsp-v15-material-f4f3f0 | #f4f3f0 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1087 | --vsp-v15-material-171717 | #171717 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1089 | --vsp-v15-material-525252 | #525252 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1090 | --vsp-v15-material-737373 | #737373 | light | vsp | :root | 0 / 8 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1093 | --vsp-v15-material-ddd | #ddd | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1096 | --vsp-v15-material-8b8066 | #8b8066 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1098 | --vsp-v15-material-00000008 | #00000008 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1100 | --vsp-v15-material-a1a1a1 | #a1a1a1 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1101 | --vsp-v15-material-dcc69c | #dcc69c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1102 | --vsp-v15-material-242424 | #242424 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1103 | --vsp-v15-material-121212 | #121212 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1104 | --vsp-v15-material-c5c5c5 | #c5c5c5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1105 | --vsp-v15-material-999 | #999 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1107 | --vsp-v15-material-d6bb80 | #d6bb80 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1108 | --vsp-v15-material-16120b | #16120b | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1109 | --vsp-v15-material-4b3a1d | #4b3a1d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1113 | --vsp-v15-material-222 | #222 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1114 | --vsp-v15-material-efefef | #efefef | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1115 | --vsp-v15-material-282828 | #282828 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1116 | --vsp-v15-material-888 | #888 | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1117 | --vsp-v15-material-e2c489 | #e2c489 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1118 | --vsp-v15-material-191919 | #191919 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1119 | --vsp-v15-material-666 | #666 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1120 | --vsp-v15-material-131313 | #131313 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1121 | --vsp-v15-material-cdbb8c | #cdbb8c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1123 | --vsp-v15-material-363636 | #363636 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1125 | --vsp-v15-material-2c2c2c | #2c2c2c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1126 | --vsp-v15-material-252525 | #252525 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1127 | --vsp-v15-material-000b | #000b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1128 | --vsp-v15-material-0004 | #0004 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1129 | --vsp-v15-material-aaa | #aaa | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1130 | --vsp-v15-material-e5e5e5 | #e5e5e5 | light | vsp | :root | 0 / 3 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1131 | --vsp-v15-material-0002 | #0002 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1133 | --vsp-v15-material-0808081a | #0808081a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1134 | --vsp-v15-material-08080833 | #08080833 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1135 | --vsp-v15-tier-ink-F4F7F7 | #F4F7F7 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1136 | --vsp-v15-tier-ink-FAFBFB | #FAFBFB | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1137 | --vsp-v15-tier-ink-FFFFFF | #FFFFFF | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1138 | --vsp-v15-tier-ink-DCEAEA | #DCEAEA | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1139 | --vsp-v15-tier-ink-100C06 | #100C06 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1140 | --vsp-v15-tier-ink-130E08 | #130E08 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1141 | --vsp-v15-tier-ink-16110A | #16110A | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1142 | --vsp-v15-tier-ink-E9E0D1 | #E9E0D1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1143 | --vsp-v15-tier-ink-101010 | #101010 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1144 | --vsp-v15-tier-ink-141313 | #141313 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1145 | --vsp-v15-tier-ink-181717 | #181717 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1146 | --vsp-v15-tier-ink-F4F2F2 | #F4F2F2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1147 | --vsp-v15-tier-ink-F5E8CA | #F5E8CA | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1148 | --vsp-v15-tier-ink-F8EDD5 | #F8EDD5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1149 | --vsp-v15-tier-ink-FBF3E2 | #FBF3E2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1150 | --vsp-v15-tier-ink-D9D9DB | #D9D9DB | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1151 | --vsp-v15-search-rim-start | #F5E6C3 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1152 | --vsp-v15-search-rim-end | #F2A96A | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1185 | --vsp-v15-material-rgba-38-38-38-point-72 | rgba(38, 38, 38, .72) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1189 | --vsp-v15-material-ff2d78 | #ff2d78 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1192 | --vsp-v15-material-ff5a2e | #ff5a2e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1194 | --vsp-v15-material-2fe0b0 | #2fe0b0 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1201 | --vsp-v15-material-fffaf0 | #fffaf0 | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1202 | --vsp-v15-material-ffb04a | #ffb04a | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1203 | --vsp-v15-material-ff4f7a | #ff4f7a | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1204 | --vsp-v15-material-3d7bff | #3d7bff | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1205 | --vsp-v15-material-8b5cf6 | #8b5cf6 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1208 | --vsp-v15-material-9ab8ff | #9ab8ff | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1209 | --vsp-v15-material-ffd2a8 | #ffd2a8 | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1210 | --vsp-v15-material-ffb3cf | #ffb3cf | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1212 | --vsp-v15-material-c4cc19b9 | rgba(209, 212, 219, .92) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1213 | --vsp-v15-material-abb0ba | #abb0ba | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1215 | --vsp-v15-material-rgba-43-43-46-point-94 | rgba(43, 43, 46, .94) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1216 | --vsp-v15-material-6b6b6b | #6b6b6b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1217 | --vsp-v15-material-464646 | #464646 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1219 | --vsp-v15-material-0a84ff | #0a84ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1222 | --vsp-v15-material-d9b06f | #d9b06f | light | vsp | :root | 0 / 6 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1242 | --vsp-v15-material-rgba-0-0-0-point-28 | rgba(0,0,0,.28) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1243 | --vsp-v15-material-rgba-0-0-0-point-18 | rgba(0,0,0,.18) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1244 | --vsp-v15-material-911c2a | #911c2a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1245 | --vsp-v15-material-111d35 | #111d35 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1246 | --vsp-v15-material-caa973 | #caa973 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1247 | --vsp-v15-material-f3f8ff | #f3f8ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1248 | --vsp-v15-material-fefbe1 | #fefbe1 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1249 | --vsp-v15-material-f4f8ff | #f4f8ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1250 | --vsp-v15-material-fef9d6 | #fef9d6 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1251 | --vsp-v15-material-141a2b | #141a2b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1252 | --vsp-v15-material-1c1710 | #1c1710 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1254 | --vsp-v15-material-2a1418 | #2a1418 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1255 | --vsp-v15-material-ff8a9a | #ff8a9a | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1256 | --vsp-v15-material-174ee90f | rgba(255,138,154,.28) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1257 | --vsp-v15-material-26262a | #26262a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1258 | --vsp-v15-material-2a2216 | #2a2216 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1259 | --vsp-v15-material-49cf4f03 | rgba(255,255,255,.64) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1260 | --vsp-v15-material-E6D7B8 | #E6D7B8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1261 | --vsp-v15-material-rgba-20-14-4-point-18 | rgba(20,14,4,.18) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1262 | --vsp-v15-material-b5d649de | rgba(236,237,240,.2) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1264 | --vsp-v15-material-rgba-0-0-0-point-10 | rgba(0,0,0,.10) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1265 | --vsp-v15-material-ffd33f | #ffd33f | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1266 | --vsp-v15-material-fff0a6 | #fff0a6 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1267 | --vsp-v15-material-ee91cc | #ee91cc | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1268 | --vsp-v15-material-a293ee | #a293ee | light | vsp | :root | 1 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1269 | --vsp-v15-material-73ddcd | #73ddcd | light | vsp | :root | 1 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1270 | --vsp-v15-material-efd79d | #efd79d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1271 | --vsp-v15-material-f17d8c | #f17d8c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1272 | --vsp-v15-material-f3ad71 | #f3ad71 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1273 | --vsp-v15-material-f2de8c | #f2de8c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1274 | --vsp-v15-material-86d8b8 | #86d8b8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1275 | --vsp-v15-material-7abfe9 | #7abfe9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1276 | --vsp-v15-material-9c9ee4 | #9c9ee4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1277 | --vsp-v15-material-d59bdf | #d59bdf | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1278 | --vsp-v15-material-e9e5f0 | #e9e5f0 | light | vsp | :root | 1 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1279 | --vsp-v15-material-d9c18a | #d9c18a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1280 | --vsp-v15-material-dfc794 | #dfc794 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1281 | --vsp-v15-material-fff0cc | #fff0cc | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1282 | --vsp-v15-material-9a692b | #9a692b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1283 | --vsp-v15-material-323a43 | #323a43 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1284 | --vsp-v15-material-080910 | #080910 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1285 | --vsp-v15-material-10121c | #10121c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1286 | --vsp-v15-material-eff0f5 | #eff0f5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1287 | --vsp-v15-material-ecf8ff | #ecf8ff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1288 | --vsp-v15-material-60e5f2 | #60e5f2 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1289 | --vsp-v15-material-a38bff | #a38bff | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1290 | --vsp-v15-material-ff977f | #ff977f | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1291 | --vsp-v15-material-7f8aab | #7f8aab | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1292 | --vsp-v15-material-dce1f4 | #dce1f4 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1307 | --vsp-v15-profile-icon-ffffff | #FFFFFF | light | vsp | :root | 0 / 14 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1308 | --vsp-v15-profile-icon-e8f0f5 | #E8F0F5 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1309 | --vsp-v15-profile-icon-cfdee8 | #CFDEE8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1310 | --vsp-v15-profile-icon-f0f7ff | #F0F7FF | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1311 | --vsp-v15-profile-icon-e3eff8 | #E3EFF8 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1321 | --vsp-v15-glass-edge-soft | inset 0 0 0 0.5px rgb(255 255 255 / 16%) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1322 | --vsp-v15-glass-shadow-soft | 0 6px 18px -8px rgb(8 8 8 / 18%) | light | vsp | :root | 0 / 4 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1323 | --vsp-v15-wallet-primary-surface | linear-gradient(115deg, #242424, #0c0c0c 72%) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1324 | --vsp-v15-wallet-yield-surface | linear-gradient(115deg, #3b3832, #24211c 72%) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1325 | --vsp-v15-wallet-yield-accent | #e2c489 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1326 | --vsp-v15-wallet-pocket-surface | linear-gradient(135deg, rgb(50 49 46 / 78%), rgb(20 20 19 / 92%)) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1330 | --vsp-v15-material-0d0d0d | #0d0d0d | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1331 | --vsp-v15-material-2dccd3 | #2dccd3 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1338 | --vsp-v15-material-eee | #eee | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1339 | --vsp-v15-material-828b8c | #828b8c | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1340 | --vsp-v15-material-ef4444 | #ef4444 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1341 | --vsp-v15-material-404040 | #404040 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1344 | --vsp-v15-material-24242499 | #24242499 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1346 | --vsp-v15-material-f1f1f1 | #f1f1f1 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1355 | --vsp-v15-material-fff5c4 | #fff5c4 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1356 | --vsp-v15-material-b59548 | #b59548 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1357 | --vsp-v15-material-eee0b1 | #eee0b1 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1358 | --vsp-v15-material-827041 | #827041 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1359 | --vsp-v15-material-fff5d2 | #fff5d2 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1360 | --vsp-v15-material-456924 | #456924 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1361 | --vsp-v15-material-98c743 | #98c743 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1362 | --vsp-v15-material-e7ffb8 | #e7ffb8 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1363 | --vsp-v15-material-afdf5a | #afdf5a | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1364 | --vsp-v15-material-78b677 | #78b677 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1365 | --vsp-v15-material-dbffb0 | #dbffb0 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1366 | --vsp-v15-material-8fbd35 | #8fbd35 | light | vsp | :root | 0 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1367 | --vsp-v15-material-b4d96b | #b4d96b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1368 | --vsp-v15-material-20201e | #20201e | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1369 | --vsp-v15-material-4c4b47 | #4c4b47 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1370 | --vsp-v15-material-d2cec0 | #d2cec0 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1371 | --vsp-v15-material-55534d | #55534d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1372 | --vsp-v15-material-181818 | #181818 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1373 | --vsp-v15-material-b4d18b | #b4d18b | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1374 | --vsp-v15-material-eee0a9 | #eee0a9 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1375 | --vsp-v15-material-b49c5c | #b49c5c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1376 | --vsp-v15-material-f0e2af | #f0e2af | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1377 | --vsp-v15-material-d4c79c | #d4c79c | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1378 | --vsp-v15-material-a79a75 | #a79a75 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1379 | --vsp-v15-material-e2d6ae | #e2d6ae | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1380 | --vsp-v15-material-171513 | #171513 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1381 | --vsp-v15-material-5b5142 | #5b5142 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1382 | --vsp-v15-material-c1b59d | #c1b59d | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1383 | --vsp-v15-material-3a332a | #3a332a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1384 | --vsp-v15-material-11100f | #11100f | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1386 | --vsp-v15-material-77613a | #77613a | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1387 | --vsp-v15-material-b69c60 | #b69c60 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1388 | --vsp-v15-material-f0dda6 | #f0dda6 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1389 | --vsp-v15-material-8c7346 | #8c7346 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1390 | --vsp-v15-material-9b8456 | #9b8456 | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1391 | --vsp-v15-material-rgb-0-0-0-0 | rgb(0 0 0/0) | light | vsp | :root | 0 / 2 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1392 | --vsp-v15-material-rgb-0-0-0-point-1 | rgb(0 0 0/.1) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1401 | --vsp-v15-material-fff4cc | #fff4cc | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1402 | --vsp-v15-material-rgb-255-233-165-point-5 | rgb(255 233 165 / .5) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1403 | --vsp-v15-material-17e465ae | rgb(255 232 163 / .13) | light | vsp | :root | 0 / 1 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1412 | --vsp-v15-home-brand-gold | var(--vsp-v15-material-d9b06f) | light | vsp | :root | 2 / 0 / 0 | — |
| packages/design-system/src/react-dom/tokens.css:1413 | --vsp-v15-home-brand-wine | var(--vsp-v15-material-9e0025) | light | vsp | :root | 0 / 0 / 0 | — |
| app/(core)/globals.css:30 | --color-grey-00 | #ffffff | light | vsp | @theme  | 1148 / 829 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:31 | --color-grey-25 | #fdfdfd | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:32 | --color-grey-50 | #fafafa | light | vsp | @theme  | 81 / 36 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:33 | --color-grey-75 | #f7f7f7 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:34 | --color-grey-100 | #f5f5f5 | light | vsp | @theme  | 78 / 59 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:35 | --color-grey-150 | #f3f3f3 | light | vsp | @theme  | 14 / 7 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:36 | --color-grey-200 | #e5e5e5 | light | vsp | @theme  | 71 / 27 / 0 | 4 / 4 / 3 |
| app/(core)/globals.css:37 | --color-grey-300 | #d4d4d4 | light | vsp | @theme  | 92 / 34 / 0 | 6 / 2 / 1 |
| app/(core)/globals.css:38 | --color-grey-400 | #a1a1a1 | light | vsp | @theme  | 62 / 21 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:39 | --color-grey-500 | #737373 | light | vsp | @theme  | 71 / 12 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:40 | --color-grey-600 | #525252 | light | vsp | @theme  | 93 / 74 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:41 | --color-grey-700 | #404040 | light | vsp | @theme  | 49 / 12 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:42 | --color-grey-750 | #343434 | light | vsp | @theme  | 6 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:43 | --color-grey-800 | #262626 | light | vsp | @theme  | 68 / 22 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:44 | --color-grey-850 | #1f1f1f | light | vsp | @theme  | 33 / 6 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:45 | --color-grey-900 | #171717 | light | vsp | @theme  | 51 / 22 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:46 | --color-grey-950 | #121212 | light | vsp | @theme  | 467 / 346 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:47 | --color-grey-1000 | #080808 | light | vsp | @theme  | 451 / 297 / 0 | 10 / 0 / 0 |
| app/(core)/globals.css:50 | --color-green-50 | #e5fcf6 | light | vsp | @theme  | 17 / 2 / 0 | 0 / 6 / 2 |
| app/(core)/globals.css:51 | --color-green-100 | #ccf8ed | light | vsp | @theme  | 19 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:52 | --color-green-200 | #99f1da | light | vsp | @theme  | 15 / 3 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:53 | --color-green-300 | #66ebc8 | light | vsp | @theme  | 8 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:54 | --color-green-400 | #33e4b5 | light | vsp | @theme  | 5 / 3 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:55 | --color-green-500 | #00dda3 | light | vsp | @theme  | 3 / 3 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:56 | --color-green-600 | #00b182 | light | vsp | @theme  | 5 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:57 | --color-green-700 | #008562 | light | vsp | @theme  | 1 / 1 / 0 | 1 / 5 / 1 |
| app/(core)/globals.css:58 | --color-green-800 | #005841 | light | vsp | @theme  | 7 / 4 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:59 | --color-green-900 | #002c21 | light | vsp | @theme  | 8 / 3 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:60 | --color-green-950 | #001610 | light | vsp | @theme  | 6 / 5 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:63 | --color-red-50 | #fde5ea | light | vsp | @theme  | 9 / 6 / 0 | 0 / 4 / 1 |
| app/(core)/globals.css:64 | --color-red-100 | #fbccd5 | light | vsp | @theme  | 35 / 3 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:65 | --color-red-200 | #f9b2bf | light | vsp | @theme  | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:66 | --color-red-300 | #f36680 | light | vsp | @theme  | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:67 | --color-red-400 | #ef3355 | light | vsp | @theme  | 9 / 11 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:68 | --color-red-500 | #eb002b | light | vsp | @theme  | 12 / 4 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:69 | --color-red-600 | #bc0022 | light | vsp | @theme  | 7 / 6 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:70 | --color-red-700 | #8d001a | light | vsp | @theme  | 24 / 11 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:71 | --color-red-800 | #5e0011 | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:72 | --color-red-900 | #2f0009 | light | vsp | @theme  | 15 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:73 | --color-red-950 | #180004 | light | vsp | @theme  | 10 / 1 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:76 | --color-blue-50 | #eff6ff | light | vsp | @theme  | 17 / 7 / 0 | 0 / 6 / 2 |
| app/(core)/globals.css:77 | --color-blue-100 | #eff6ff | light | vsp | @theme  | 43 / 5 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:78 | --color-blue-200 | #bfdbfe | light | vsp | @theme  | 38 / 8 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:79 | --color-blue-300 | #93c5fd | light | vsp | @theme  | 14 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:80 | --color-blue-400 | #60a5fa | light | vsp | @theme  | 20 / 11 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:81 | --color-blue-450 | #4c94f8 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:82 | --color-blue-500 | #2b7fff | light | vsp | @theme  | 6 / 4 / 0 | 1 / 1 / 0 |
| app/(core)/globals.css:83 | --color-blue-600 | #155dfc | light | vsp | @theme  | 11 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:84 | --color-blue-700 | #155dfc | light | vsp | @theme  | 3 / 0 / 0 | 0 / 5 / 1 |
| app/(core)/globals.css:85 | --color-blue-800 | #193cb8 | light | vsp | @theme  | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:86 | --color-blue-900 | #1c398e | light | vsp | @theme  | 2 / 6 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:87 | --color-blue-950 | #162456 | light | vsp | @theme  | 8 / 2 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:90 | --color-yellow-50 | #fefce8 | light | vsp | @theme  | 34 / 39 / 0 | 0 / 3 / 1 |
| app/(core)/globals.css:91 | --color-yellow-100 | #fef9c3 | light | vsp | @theme  | 65 / 20 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:92 | --color-yellow-200 | #fef08a | light | vsp | @theme  | 62 / 8 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:93 | --color-yellow-300 | #fde047 | light | vsp | @theme  | 21 / 5 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:94 | --color-yellow-400 | #facc15 | light | vsp | @theme  | 27 / 11 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:95 | --color-yellow-500 | #eab308 | light | vsp | @theme  | 34 / 6 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:96 | --color-yellow-600 | #ca8a04 | light | vsp | @theme  | 29 / 4 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:97 | --color-yellow-700 | #a16207 | light | vsp | @theme  | 48 / 2 / 0 | 0 / 5 / 1 |
| app/(core)/globals.css:98 | --color-yellow-800 | #854d0e | light | vsp | @theme  | 10 / 3 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:99 | --color-yellow-900 | #713f12 | light | vsp | @theme  | 10 / 8 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:100 | --color-yellow-950 | #422006 | light | vsp | @theme  | 23 / 10 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:103 | --color-rose-50 | #fff1f2 | light | vsp | @theme  | 1 / 2 / 0 | 1 / 3 / 1 |
| app/(core)/globals.css:104 | --color-rose-100 | #ffe4e6 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:105 | --color-rose-200 | #fecdd3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:106 | --color-rose-300 | #fda4af | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:107 | --color-rose-400 | #fb7185 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:108 | --color-rose-500 | #f43f5e | light | vsp | @theme  | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:109 | --color-rose-600 | #e11d48 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:110 | --color-rose-700 | #be123c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:111 | --color-rose-800 | #9f1239 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:112 | --color-rose-900 | #881337 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:113 | --color-rose-950 | #4c0519 | light | vsp | @theme  | 1 / 1 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:115 | --color-orange-50 | #fff7ed | light | vsp | @theme  | 55 / 6 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:116 | --color-orange-100 | #ffedd5 | light | vsp | @theme  | 94 / 8 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:117 | --color-orange-200 | #fed7aa | light | vsp | @theme  | 111 / 8 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:118 | --color-orange-300 | #fdba74 | light | vsp | @theme  | 19 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:119 | --color-orange-400 | #fb923c | light | vsp | @theme  | 5 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:120 | --color-orange-500 | #f97316 | light | vsp | @theme  | 8 / 6 / 0 | 1 / 1 / 0 |
| app/(core)/globals.css:121 | --color-orange-600 | #ea580c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:122 | --color-orange-700 | #c2410c | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:123 | --color-orange-800 | #9a3412 | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:124 | --color-orange-900 | #7c2d12 | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:125 | --color-orange-950 | #431407 | light | vsp | @theme  | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:127 | --color-lime-50 | #f7fee7 | light | vsp | @theme  | 2 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:128 | --color-lime-100 | #ecfccb | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:129 | --color-lime-200 | #d9f99d | light | vsp | @theme  | 2 / 3 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:130 | --color-lime-300 | #bef264 | light | vsp | @theme  | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:131 | --color-lime-400 | #a3e635 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:132 | --color-lime-500 | #84cc16 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:133 | --color-lime-600 | #65a30d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:134 | --color-lime-700 | #4d7c0f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:135 | --color-lime-800 | #3f6212 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:136 | --color-lime-900 | #365314 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:137 | --color-lime-950 | #1a2e05 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:139 | --color-teal-50 | #f0fdfa | light | vsp | @theme  | 1 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:140 | --color-teal-100 | #ccfbf1 | light | vsp | @theme  | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:141 | --color-teal-200 | #99f6e4 | light | vsp | @theme  | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:142 | --color-teal-300 | #5eead4 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:143 | --color-teal-400 | #2dd4bf | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:144 | --color-teal-500 | #14b8a6 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:145 | --color-teal-600 | #0d9488 | light | vsp | @theme  | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:146 | --color-teal-700 | #0f766e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:147 | --color-teal-800 | #115e59 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:148 | --color-teal-900 | #134e4a | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:149 | --color-teal-950 | #042f2e | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:151 | --color-cyan-50 | #ecfeff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:152 | --color-cyan-100 | #cffafe | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:153 | --color-cyan-200 | #a5f3fc | light | vsp | @theme  | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:154 | --color-cyan-300 | #67e8f9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:155 | --color-cyan-400 | #22d3ee | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:156 | --color-cyan-500 | #06b6d4 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:157 | --color-cyan-600 | #0891b2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:158 | --color-cyan-700 | #0e7490 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:159 | --color-cyan-800 | #155e75 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:160 | --color-cyan-900 | #164e63 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:161 | --color-cyan-950 | #053345 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:163 | --color-indigo-50 | #eef2ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:164 | --color-indigo-100 | #e0e7ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:165 | --color-indigo-200 | #c7d2fe | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:166 | --color-indigo-300 | #a5b4fc | light | vsp | @theme  | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:167 | --color-indigo-400 | #818cf8 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:168 | --color-indigo-500 | #6366f1 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:169 | --color-indigo-600 | #4f46e5 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:170 | --color-indigo-700 | #4338ca | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:171 | --color-indigo-800 | #3730a3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:172 | --color-indigo-900 | #312e81 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:173 | --color-indigo-950 | #1e1b4b | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:175 | --color-purple-50 | #f3e8ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:176 | --color-purple-100 | #f3e8ff | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:177 | --color-purple-200 | #e9d5ff | light | vsp | @theme  | 2 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:178 | --color-purple-300 | #d8b4fe | light | vsp | @theme  | 5 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:179 | --color-purple-400 | #c084fc | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:180 | --color-purple-500 | #a855f7 | light | vsp | @theme  | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:181 | --color-purple-600 | #9333ea | light | vsp | @theme  | 5 / 3 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:182 | --color-purple-700 | #7e22ce | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:183 | --color-purple-800 | #6b21a8 | light | vsp | @theme  | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:184 | --color-purple-900 | #581c87 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:185 | --color-purple-950 | #3b0764 | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:187 | --color-fuchsia-50 | #fdf4ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:188 | --color-fuchsia-100 | #fae8ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:189 | --color-fuchsia-200 | #f5d0fe | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:190 | --color-fuchsia-300 | #f0abfc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:191 | --color-fuchsia-400 | #e879f9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:192 | --color-fuchsia-500 | #d946ef | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:193 | --color-fuchsia-600 | #c026d3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:194 | --color-fuchsia-700 | #a21caf | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:195 | --color-fuchsia-800 | #86198f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:196 | --color-fuchsia-900 | #701a75 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:197 | --color-fuchsia-950 | #4a044e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:200 | --color-dark-matter-25 | #dee9e6 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:201 | --color-dark-matter-50 | #cdddd8 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:202 | --color-dark-matter-100 | #bcd0ca | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:203 | --color-dark-matter-200 | #abc4bc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:204 | --color-dark-matter-300 | #89aa9f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:205 | --color-dark-matter-400 | #679183 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:206 | --color-dark-matter-500 | #457867 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:207 | --color-dark-matter-600 | #376052 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:208 | --color-dark-matter-700 | #29483e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:209 | --color-dark-matter-750 | #1f3730 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:210 | --color-dark-matter-800 | #1c3029 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:211 | --color-dark-matter-850 | #15241f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:212 | --color-dark-matter-900 | #13201c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:213 | --color-dark-matter-950 | #0e1815 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:214 | --color-dark-matter-1000 | #070c0a | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:217 | --color-xsm-cyan-10 | #edfafb | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:218 | --color-xsm-cyan-20 | #ccf2f4 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:219 | --color-xsm-cyan-30 | #afebee | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:220 | --color-xsm-cyan-40 | #8de2e7 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:221 | --color-xsm-cyan-50 | #6cdae0 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:222 | --color-xsm-cyan-60 | #4ed2d9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:223 | --color-xsm-cyan-70 | #2dccd3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:224 | --color-xsm-cyan-80 | #1d858b | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:225 | --color-xsm-cyan-90 | #0e4043 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:227 | --color-xsm-grey-10 | #f5f6f7 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:228 | --color-xsm-grey-20 | #eef1f2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:229 | --color-xsm-grey-30 | #f2f2f4 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:230 | --color-xsm-grey-40 | #d0d9d9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:231 | --color-xsm-grey-50 | #c3c6cc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:232 | --color-xsm-grey-60 | #a1aaab | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:233 | --color-xsm-grey-70 | #828b8c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:234 | --color-xsm-grey-80 | #606869 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:235 | --color-xsm-grey-90 | #3a3f40 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:236 | --color-xsm-grey-100 | #0a0c11 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:238 | --color-xsm-green-10 | #eefbf2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:239 | --color-xsm-green-20 | #ccf4d6 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:240 | --color-xsm-green-30 | #afeebd | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:241 | --color-xsm-green-40 | #8de6a2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:242 | --color-xsm-green-50 | #6bdf87 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:243 | --color-xsm-green-60 | #4ed971 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:244 | --color-xsm-green-70 | #29bd4e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:245 | --color-xsm-green-80 | #1d8b31 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:246 | --color-xsm-green-90 | #0e4317 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:248 | --color-xsm-red-10 | #fbf2ee | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:249 | --color-xsm-red-20 | #f4d3cc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:250 | --color-xsm-red-30 | #eeb9af | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:251 | --color-xsm-red-40 | #e69c8d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:252 | --color-xsm-red-50 | #df7f6b | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:253 | --color-xsm-red-60 | #d9654e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:254 | --color-xsm-red-70 | #d3492d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:255 | --color-xsm-red-80 | #8b301d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:256 | --color-xsm-red-90 | #43170e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:258 | --color-xsm-orange-10 | #fbf8ed | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:259 | --color-xsm-orange-20 | #f4eacc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:260 | --color-xsm-orange-30 | #eedeaf | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:261 | --color-xsm-orange-40 | #e7d18d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:262 | --color-xsm-orange-50 | #e0c36c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:263 | --color-xsm-orange-60 | #dab74e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:264 | --color-xsm-orange-70 | #d2a92d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:265 | --color-xsm-orange-80 | #8b6f1d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:266 | --color-xsm-orange-90 | #43360e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:269 | --shadow-subtle | 0 1px 4px 0 rgba(0, 0, 0, 0.10) | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:270 | --shadow-card | 0 2px 10px 0 rgba(0, 0, 0, 0.20) | light | vsp | @theme  | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:271 | --shadow-tooltip | 0 2px 5px 0 rgba(0, 0, 0, 0.20) | light | vsp | @theme  | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:272 | --shadow-sheet | 0 0 40px 0 rgba(0, 0, 0, 0.15) | light | vsp | @theme  | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:273 | --shadow-hairline | 0 1px 0 0 rgba(0, 0, 0, 0.30) | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:274 | --shadow-soft | 0 1px 2px 0 rgba(0, 0, 0, 0.04), 0 4px 12px -2px rgba(0, 0, 0, 0.06), 0 12px 32px -8px rgba(0, 0, 0, 0.10) | light | vsp | @theme  | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:275 | --shadow-float | 0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 8px 20px -4px rgba(0, 0, 0, 0.12), 0 20px 40px -12px rgba(0, 0, 0, 0.16) | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:324 | --color-background | var(--background) | light | vsp | @theme inline | 1 / 0 / 0 | 505 / 119 / 32 |
| app/(core)/globals.css:325 | --color-foreground | var(--foreground) | light | vsp | @theme inline | 3 / 0 / 0 | 885 / 265 / 80 |
| app/(core)/globals.css:326 | --color-card | var(--card) | light | vsp | @theme inline | 1 / 0 / 0 | 20 / 6 / 0 |
| app/(core)/globals.css:327 | --color-card-foreground | var(--card-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:328 | --color-popover | var(--popover) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 5 / 6 |
| app/(core)/globals.css:329 | --color-popover-foreground | var(--popover-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 5 / 5 |
| app/(core)/globals.css:330 | --color-primary | var(--primary) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:331 | --color-primary-foreground | var(--primary-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:332 | --color-secondary | var(--secondary) | light | vsp | @theme inline | 1 / 0 / 0 | 383 / 120 / 23 |
| app/(core)/globals.css:333 | --color-secondary-foreground | var(--secondary-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:334 | --color-muted | var(--muted) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 14 / 10 |
| app/(core)/globals.css:335 | --color-muted-foreground | var(--muted-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 22 / 30 |
| app/(core)/globals.css:336 | --color-accent | var(--accent) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 6 / 11 |
| app/(core)/globals.css:337 | --color-accent-foreground | var(--accent-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 6 / 10 |
| app/(core)/globals.css:338 | --color-destructive | var(--destructive) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 16 / 12 |
| app/(core)/globals.css:339 | --color-border | var(--border) | light | vsp | @theme inline | 1 / 0 / 2 | 111 / 64 / 24 |
| app/(core)/globals.css:340 | --color-border-bold | var(--border-bold) | light | vsp | @theme inline | 1 / 0 / 0 | 18 / 26 / 0 |
| app/(core)/globals.css:341 | --color-input | var(--input) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 10 / 8 |
| app/(core)/globals.css:342 | --color-ring | var(--ring) | light | vsp | @theme inline | 1 / 0 / 0 | 38 / 42 / 18 |
| app/(core)/globals.css:345 | --color-success | var(--success) | light | vsp | @theme inline | 1 / 0 / 0 | 53 / 6 / 3 |
| app/(core)/globals.css:346 | --color-success-foreground | var(--success-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:347 | --color-warning | var(--warning) | light | vsp | @theme inline | 1 / 0 / 0 | 15 / 2 / 0 |
| app/(core)/globals.css:348 | --color-warning-foreground | var(--warning-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:349 | --color-info | var(--info) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 0 / 0 |
| app/(core)/globals.css:350 | --color-info-foreground | var(--info-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:351 | --color-danger | var(--danger) | light | vsp | @theme inline | 1 / 0 / 0 | 40 / 45 / 13 |
| app/(core)/globals.css:352 | --color-danger-foreground | var(--danger-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 4 / 2 / 0 |
| app/(core)/globals.css:353 | --color-brand-secondary | var(--brand-secondary) | light | vsp | @theme inline | 2 / 0 / 0 | 5 / 5 / 1 |
| app/(core)/globals.css:355 | --color-foreground-secondary | var(--foreground-secondary) | light | vsp | @theme inline | 1 / 0 / 0 | 1287 / 160 / 36 |
| app/(core)/globals.css:358 | --color-disabled-fg | var(--disabled-fg) | light | vsp | @theme inline | 1 / 0 / 0 | 4 / 68 / 14 |
| app/(core)/globals.css:359 | --color-disabled-bg | var(--disabled-bg) | light | vsp | @theme inline | 1 / 0 / 0 | 2 / 4 / 1 |
| app/(core)/globals.css:360 | --color-disabled-border | var(--disabled-border) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 3 / 6 |
| app/(core)/globals.css:363 | --color-sub-primary | var(--sub-primary) | light | vsp | @theme inline | 1 / 0 / 0 | 56 / 2 / 1 |
| app/(core)/globals.css:366 | --color-card-accent | var(--card-accent) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:367 | --color-card-accent-foreground | var(--card-accent-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:370 | --color-overlay | var(--overlay) | light | vsp | @theme inline | 1 / 0 / 0 | 21 / 9 / 3 |
| app/(core)/globals.css:371 | --color-toast | var(--toast) | light | vsp | @theme inline | 1 / 1 / 0 | 3 / 6 / 1 |
| app/(core)/globals.css:372 | --color-island | var(--island) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:373 | --color-search | var(--search) | light | vsp | @theme inline | 1 / 0 / 0 | 1 / 3 / 1 |
| app/(core)/globals.css:374 | --color-btn-secondary-bg | var(--btn-secondary-bg) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 4 / 0 |
| app/(core)/globals.css:375 | --color-btn-primary-bg | var(--btn-primary-bg, var(--brand)) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:376 | --color-btn-primary-fg | var(--btn-primary-fg, var(--brand-foreground)) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:377 | --color-btn-outlined-disabled | var(--color-xsm-grey-30) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:380 | --color-foreground-tertiary | var(--foreground-tertiary) | light | vsp | @theme inline | 1 / 0 / 0 | 111 / 29 / 6 |
| app/(core)/globals.css:381 | --color-foreground-brand | var(--foreground-brand) | light | vsp | @theme inline | 1 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/globals.css:382 | --color-foreground-info | var(--foreground-info) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 21 / 0 |
| app/(core)/globals.css:383 | --color-foreground-amount-total | var(--foreground-amount-total) | light | vsp | @theme inline | 0 / 0 / 0 | 3 / 0 / 1 |
| app/(core)/globals.css:384 | --color-foreground-warning | var(--foreground-warning) | light | vsp | @theme inline | 1 / 0 / 0 | 14 / 9 / 1 |
| app/(core)/globals.css:385 | --color-foreground-danger | var(--foreground-danger) | light | vsp | @theme inline | 1 / 0 / 0 | 40 / 61 / 1 |
| app/(core)/globals.css:386 | --color-foreground-success | var(--foreground-success) | light | vsp | @theme inline | 1 / 0 / 0 | 60 / 20 / 0 |
| app/(core)/globals.css:387 | --color-tertiary | var(--tertiary) | light | vsp | @theme inline | 1 / 0 / 0 | 33 / 22 / 0 |
| app/(core)/globals.css:388 | --color-brand | var(--brand) | light | vsp | @theme inline | 1 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/globals.css:389 | --color-brand-foreground | var(--brand-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/globals.css:390 | --color-brand-pressed | var(--brand-pressed) | light | vsp | @theme inline | 1 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/globals.css:391 | --color-brand-subtle | var(--brand-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/globals.css:392 | --color-info-subtle | var(--info-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 10 / 0 |
| app/(core)/globals.css:393 | --color-warning-subtle | var(--warning-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 12 / 0 |
| app/(core)/globals.css:394 | --color-danger-subtle | var(--danger-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 5 / 19 / 2 |
| app/(core)/globals.css:395 | --color-success-subtle | var(--success-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 7 / 16 / 0 |
| app/(core)/globals.css:396 | --color-border-secondary | var(--border-secondary) | light | vsp | @theme inline | 1 / 0 / 0 | 11 / 29 / 1 |
| app/(core)/globals.css:397 | --color-border-brand | var(--border-brand) | light | vsp | @theme inline | 1 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/globals.css:398 | --color-btn-border | var(--btn-border-color) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 4 / 0 |
| app/(core)/globals.css:399 | --color-inverse | var(--inverse) | light | vsp | @theme inline | 1 / 0 / 0 | 10 / 8 / 2 |
| app/(core)/globals.css:400 | --color-inverse-foreground | var(--inverse-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 25 / 13 / 0 |
| app/(core)/globals.css:401 | --color-on-surface | var(--on-surface) | light | vsp | @theme inline | 1 / 0 / 0 | 1 / 6 / 0 |
| app/(core)/globals.css:402 | --color-code-background | var(--code-background) | light | vsp | @theme inline | 1 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:403 | --color-background-muted | var(--background-muted) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 4 / 1 |
| app/(core)/globals.css:404 | --color-overlay-evaluated | var(--overlay-evaluated) | light | vsp | @theme inline | 1 / 0 / 0 | 6 / 6 / 0 |
| app/(core)/globals.css:407 | --color-background-brand-secondary | var(--background-brand-secondary) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/globals.css:408 | --color-background-evaluated | var(--background-evaluated) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:409 | --color-border-danger | var(--border-danger) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:410 | --color-border-glass | var(--border-glass) | light | vsp | @theme inline | 0 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:411 | --color-border-info | var(--border-info) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:412 | --color-border-success | var(--border-success) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:413 | --color-border-tertiary | var(--border-tertiary) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:414 | --color-border-warning | var(--border-warning) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:415 | --color-decor-blue | var(--decor-blue) | light | vsp | @theme inline | 0 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:416 | --color-decor-blue-subtle | var(--decor-blue-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:417 | --color-decor-blue-subtle-2 | var(--decor-blue-subtle-2) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:418 | --color-decor-cyan | var(--decor-cyan) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:419 | --color-decor-cyan-subtle | var(--decor-cyan-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:420 | --color-decor-fuchsia | var(--decor-fuchsia) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:421 | --color-decor-fuchsia-subtle | var(--decor-fuchsia-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:422 | --color-decor-green | var(--decor-green) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:423 | --color-decor-biometric | var(--decor-biometric) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:424 | --color-decor-green-subtle | var(--decor-green-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 4 / 0 / 0 |
| app/(core)/globals.css:425 | --color-decor-indigo | var(--decor-indigo) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:426 | --color-decor-indigo-subtle | var(--decor-indigo-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:427 | --color-decor-lime | var(--decor-lime) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:428 | --color-decor-lime-subtle | var(--decor-lime-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:429 | --color-decor-orange | var(--decor-orange) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:430 | --color-decor-orange-subtle | var(--decor-orange-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:431 | --color-decor-purple | var(--decor-purple) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:432 | --color-decor-purple-subtle | var(--decor-purple-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:433 | --color-decor-rose | var(--decor-rose) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:434 | --color-decor-rose-subtle | var(--decor-rose-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:435 | --color-decor-teal | var(--decor-teal) | light | vsp | @theme inline | 0 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:436 | --color-decor-teal-subtle | var(--decor-teal-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:437 | --color-decor-yellow | var(--decor-yellow) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:438 | --color-decor-yellow-subtle | var(--decor-yellow-subtle) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:439 | --color-foreground-black | var(--foreground-black) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:440 | --color-foreground-brand-secondary | var(--foreground-brand-secondary) | light | vsp | @theme inline | 0 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/globals.css:441 | --color-foreground-native | var(--foreground-native) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:442 | --color-foreground-white | var(--foreground-white) | light | vsp | @theme inline | 0 / 0 / 0 | 18 / 2 / 2 |
| app/(core)/globals.css:443 | --color-glass | var(--glass) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:444 | --color-info-pressed | var(--info-pressed) | light | vsp | @theme inline | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:445 | --color-masker-bottom | var(--masker-bottom) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:446 | --color-masker-top | var(--masker-top) | light | vsp | @theme inline | 0 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:447 | --color-overlay-btn | var(--overlay-btn) | light | vsp | @theme inline | 0 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:448 | --color-overlay-strong | var(--overlay-strong) | light | vsp | @theme inline | 0 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:449 | --color-progress-active | var(--progress-active) | light | vsp | @theme inline | 0 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:450 | --color-surface-black | var(--surface-black) | light | vsp | @theme inline | 0 / 0 / 0 | 5 / 0 / 0 |
| app/(core)/globals.css:451 | --color-surface-white | var(--surface-white) | light | vsp | @theme inline | 0 / 0 / 0 | 8 / 0 / 0 |
| app/(core)/globals.css:461 | --color-sidebar | var(--sidebar) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:462 | --color-sidebar-foreground | var(--sidebar-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 8 |
| app/(core)/globals.css:463 | --color-sidebar-primary | var(--sidebar-primary) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:464 | --color-sidebar-primary-foreground | var(--sidebar-primary-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:465 | --color-sidebar-accent | var(--sidebar-accent) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 11 |
| app/(core)/globals.css:466 | --color-sidebar-accent-foreground | var(--sidebar-accent-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 16 |
| app/(core)/globals.css:467 | --color-sidebar-border | var(--sidebar-border) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 4 |
| app/(core)/globals.css:468 | --color-sidebar-ring | var(--sidebar-ring) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:497 | --code-background | var(--color-grey-00) | light | vsp | :root | 7 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:521 | --background | #ffffff | light | vsp | :root | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(core)/globals.css:522 | --foreground | #080808 | light | vsp | :root | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(core)/globals.css:524 | --card | #ffffff | light | vsp | :root | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(core)/globals.css:525 | --card-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:527 | --popover | #ffffff | light | vsp | :root | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(core)/globals.css:528 | --popover-foreground | #080808 | light | vsp | :root | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(core)/globals.css:531 | --primary | #1f1f1f | light | vsp | :root | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:532 | --primary-foreground | #ffffff | light | vsp | :root | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:535 | --secondary | #f3f3f3 | light | vsp | :root | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/globals.css:536 | --secondary-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:539 | --sub-primary | #fafafa | light | vsp | :root | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(core)/globals.css:542 | --muted | #f3f3f3 | light | vsp | :root | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(core)/globals.css:543 | --muted-foreground | #737373 | light | vsp | :root | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(core)/globals.css:546 | --accent | #fafafa | light | vsp | :root | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(core)/globals.css:547 | --accent-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 6 / 10 |
| app/(core)/globals.css:550 | --destructive | #eb002b | light | vsp | :root | 22 / 0 / 0 | 0 / 16 / 12 |
| app/(core)/globals.css:551 | --danger | #eb002b | light | vsp | :root | 31 / 5 / 9 | 40 / 45 / 13 |
| app/(core)/globals.css:552 | --danger-foreground | #ffffff | light | vsp | :root | 9 / 0 / 0 | 4 / 2 / 0 |
| app/(core)/globals.css:554 | --success | #00b182 | light | vsp | :root | 29 / 8 / 2 | 53 / 6 / 3 |
| app/(core)/globals.css:555 | --success-foreground | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:557 | --warning | #eab308 | light | vsp | :root | 20 / 1 / 0 | 15 / 2 / 0 |
| app/(core)/globals.css:558 | --warning-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:560 | --info | #2b7fff | light | vsp | :root | 11 / 1 / 1 | 9 / 0 / 0 |
| app/(core)/globals.css:561 | --info-foreground | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:563 | --brand-secondary | #00b182 | light | vsp | :root | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/globals.css:564 | --foreground-secondary | #262626 | light | vsp | :root | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(core)/globals.css:567 | --border | #e5e5e5 | light | vsp | :root | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(core)/globals.css:568 | --border-bold | #d4d4d4 | light | vsp | :root | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(core)/globals.css:569 | --input | #e5e5e5 | light | vsp | :root | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(core)/globals.css:570 | --ring | #080808 | light | vsp | :root | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/globals.css:573 | --disabled-fg | #a1a1a1 | light | vsp | :root | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(core)/globals.css:574 | --disabled-bg | #e5e5e5 | light | vsp | :root | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(core)/globals.css:575 | --disabled-border | #f5f5f5 | light | vsp | :root | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(core)/globals.css:578 | --card-accent | #fff1f2 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:579 | --card-accent-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:582 | --overlay | rgba(38, 38, 38, 0.6) | light | vsp | :root | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(core)/globals.css:583 | --toast | #262626 | light | vsp | :root | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(core)/globals.css:584 | --island | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:585 | --search | #f3f3f3 | light | vsp | :root | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(core)/globals.css:586 | --btn-secondary-bg | rgba(10, 10, 10, 0.05) | light | vsp | :root | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(core)/globals.css:589 | --sidebar | #fafafa | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:590 | --sidebar-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 8 |
| app/(core)/globals.css:591 | --sidebar-primary | #1f1f1f | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:592 | --sidebar-primary-foreground | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:593 | --sidebar-accent | #f3f3f3 | light | vsp | :root | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(core)/globals.css:594 | --sidebar-accent-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 16 |
| app/(core)/globals.css:595 | --sidebar-border | #e5e5e5 | light | vsp | :root | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(core)/globals.css:596 | --sidebar-ring | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:599 | --foreground-tertiary | #737373 | light | vsp | :root | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(core)/globals.css:600 | --foreground-brand | #080808 | light | vsp | :root | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/globals.css:601 | --foreground-info | #155dfc | light | vsp | :root | 10 / 0 / 4 | 9 / 21 / 0 |
| app/(core)/globals.css:602 | --foreground-warning | #a16207 | light | vsp | :root | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(core)/globals.css:603 | --foreground-danger | #eb002b | light | vsp | :root | 15 / 0 / 1 | 40 / 61 / 1 |
| app/(core)/globals.css:604 | --foreground-success | #00b182 | light | vsp | :root | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(core)/globals.css:605 | --tertiary | #e5e5e5 | light | vsp | :root | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(core)/globals.css:606 | --brand | #1f1f1f | light | vsp | :root | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/globals.css:607 | --brand-foreground | #ffffff | light | vsp | :root | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/globals.css:608 | --brand-pressed | #121212 | light | vsp | :root | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/globals.css:609 | --brand-subtle | #fafafa | light | vsp | :root | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/globals.css:610 | --info-subtle | #eff6ff | light | vsp | :root | 9 / 0 / 0 | 9 / 10 / 0 |
| app/(core)/globals.css:611 | --warning-subtle | #fefce8 | light | vsp | :root | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(core)/globals.css:612 | --danger-subtle | #fde5ea | light | vsp | :root | 9 / 2 / 0 | 5 / 19 / 2 |
| app/(core)/globals.css:613 | --success-subtle | #e5fcf6 | light | vsp | :root | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(core)/globals.css:614 | --border-secondary | #f5f5f5 | light | vsp | :root | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(core)/globals.css:615 | --border-brand | #121212 | light | vsp | :root | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/globals.css:616 | --inverse | #080808 | light | vsp | :root | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(core)/globals.css:617 | --inverse-foreground | #ffffff | light | vsp | :root | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(core)/globals.css:618 | --on-surface | #ffffff | light | vsp | :root | 7 / 0 / 0 | 1 / 6 / 0 |
| app/(core)/globals.css:619 | --background-muted | #fdfdfd | light | vsp | :root | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(core)/globals.css:620 | --overlay-evaluated | rgba(255, 255, 255, 0.6) | light | vsp | :root | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(core)/globals.css:622 | --hero-base | linear-gradient(162deg, #080808 0%, #1f1f1f 34%, #404040 58%, #a1a1a1 74%) | light | vsp | :root | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:624 | --tier-1-bg | linear-gradient(135deg, #fafafa 0%, #e5e5e5 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:624 | --tier-1-fg | #080808 | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:625 | --tier-2-bg | linear-gradient(135deg, #e5e5e5 0%, #a1a1a1 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:625 | --tier-2-fg | #080808 | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:626 | --tier-3-bg | linear-gradient(135deg, #525252 0%, #262626 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:626 | --tier-3-fg | #ffffff | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:627 | --tier-4-bg | linear-gradient(135deg, #262626 0%, #080808 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:627 | --tier-4-fg | #ffffff | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:633 | --btn-border-color | transparent | light | vsp | :root | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:634 | --btn-shadow | none | light | vsp | :root | 1 / 4 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:644 | --foreground-brand-secondary | #00b182 | light | vsp | :root | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/globals.css:645 | --foreground-white | #ffffff | light | vsp | :root | 80 / 1 / 2 | 18 / 2 / 2 |
| app/(core)/globals.css:646 | --foreground-black | #080808 | light | vsp | :root | 17 / 0 / 3 | 2 / 0 / 0 |
| app/(core)/globals.css:647 | --background-evaluated | #ffffff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:648 | --background-brand-secondary | #00b182 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/globals.css:649 | --info-pressed | #155dfc | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:650 | --surface-white | #ffffff | light | vsp | :root | 73 / 5 / 4 | 8 / 0 / 0 |
| app/(core)/globals.css:651 | --surface-black | #080808 | light | vsp | :root | 81 / 0 / 0 | 5 / 0 / 0 |
| app/(core)/globals.css:652 | --overlay-btn | rgba(10, 10, 10, 0.05) | light | vsp | :root | 4 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:653 | --border-tertiary | #fafafa | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:654 | --border-info | #06b6d4 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:655 | --border-warning | #eab308 | light | vsp | :root | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:656 | --border-danger | #eb002b | light | vsp | :root | 2 / 1 / 1 | 0 / 0 / 0 |
| app/(core)/globals.css:657 | --border-success | #00b182 | light | vsp | :root | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:658 | --decor-lime | #84cc16 | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:659 | --decor-indigo | #6366f1 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:660 | --decor-rose | #f43f5e | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:661 | --decor-cyan | #06b6d4 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:662 | --decor-green | #00dda3 | light | vsp | :root | 5 / 1 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:663 | --decor-biometric | #a1f293 | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:664 | --decor-purple | #a855f7 | light | vsp | :root | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:665 | --decor-orange | #f97316 | light | vsp | :root | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:666 | --decor-teal | #14b8a6 | light | vsp | :root | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:667 | --decor-yellow | #eab308 | light | vsp | :root | 4 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:668 | --decor-fuchsia | #d946ef | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:669 | --decor-blue | #2b7fff | light | vsp | :root | 5 / 2 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:670 | --decor-lime-subtle | #f7fee7 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:671 | --decor-indigo-subtle | #eef2ff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:672 | --decor-rose-subtle | #fff1f2 | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:673 | --decor-cyan-subtle | #ecfeff | light | vsp | :root | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:674 | --decor-green-subtle | #e5fcf6 | light | vsp | :root | 2 / 0 / 0 | 4 / 0 / 0 |
| app/(core)/globals.css:675 | --decor-purple-subtle | #eef2ff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:676 | --decor-orange-subtle | #fff7ed | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:677 | --decor-teal-subtle | #f0fdfa | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:678 | --decor-yellow-subtle | #fefce8 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:679 | --decor-fuchsia-subtle | #fdf4ff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:680 | --decor-blue-subtle | #eff6ff | light | vsp | :root | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:681 | --decor-blue-subtle-2 | #ecfeff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:682 | --masker-top | rgba(255, 255, 255, 0) | light | vsp | :root | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:683 | --masker-bottom | #ffffff | light | vsp | :root | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:684 | --progress-active | #376052 | light | vsp | :root | 1 / 0 / 5 | 1 / 0 / 0 |
| app/(core)/globals.css:685 | --overlay-strong | rgba(8, 8, 8, 0.8) | light | vsp | :root | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:686 | --glass | rgba(255, 255, 255, 0.16) | light | vsp | :root | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:687 | --border-glass | rgba(255, 255, 255, 0.35) | light | vsp | :root | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:688 | --foreground-native | #080808 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:698 | --brand-yellow | #edbb62 | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:699 | --brand-yellow-ink | #2b2118 | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:700 | --btn-primary-bg | var(--brand-yellow) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 7 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:701 | --btn-primary-fg | var(--brand-yellow-ink) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 6 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/globals.css:703 | --vinpay-gold-light | #f2d08a | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:704 | --vinpay-gold | #c99636 | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:705 | --vinpay-gold-deep | #8a5f1e | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:707 | --wallet-earn-header | var(--color-green-900) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:708 | --wallet-earn-shader-a | var(--color-green-950) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:709 | --wallet-earn-shader-b | var(--color-green-900) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:710 | --wallet-earn-shader-c | var(--color-green-950) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:711 | --wallet-earn-shader-d | var(--color-green-800) | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:713 | --wallet-noir-base | #100f0c | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:714 | --wallet-noir-shader-a | #100f0c | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:715 | --wallet-noir-shader-b | #2c2418 | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:716 | --wallet-noir-shader-c | #080807 | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:717 | --wallet-noir-shader-d | #54452a | light | vsp | :root:where(:not([data-brand]), [data-brand="vsp"], [data-brand="vinclub"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:722 | --background | #121212 | dark | vsp | .dark | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(core)/globals.css:723 | --foreground | #fdfdfd | dark | vsp | .dark | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(core)/globals.css:725 | --card | #171717 | dark | vsp | .dark | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(core)/globals.css:726 | --card-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:728 | --popover | #171717 | dark | vsp | .dark | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(core)/globals.css:729 | --popover-foreground | #ffffff | dark | vsp | .dark | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(core)/globals.css:732 | --primary | #ffffff | dark | vsp | .dark | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:733 | --primary-foreground | #080808 | dark | vsp | .dark | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:736 | --secondary | #262626 | dark | vsp | .dark | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/globals.css:737 | --secondary-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:738 | --sub-primary | #171717 | dark | vsp | .dark | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(core)/globals.css:741 | --muted | #262626 | dark | vsp | .dark | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(core)/globals.css:742 | --muted-foreground | #737373 | dark | vsp | .dark | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(core)/globals.css:745 | --accent | #262626 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(core)/globals.css:746 | --accent-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 6 / 10 |
| app/(core)/globals.css:749 | --destructive | #ef3355 | dark | vsp | .dark | 22 / 0 / 0 | 0 / 16 / 12 |
| app/(core)/globals.css:750 | --danger | #ef3355 | dark | vsp | .dark | 31 / 5 / 9 | 40 / 45 / 13 |
| app/(core)/globals.css:751 | --danger-foreground | #ffffff | dark | vsp | .dark | 9 / 0 / 0 | 4 / 2 / 0 |
| app/(core)/globals.css:753 | --success | #00dda3 | dark | vsp | .dark | 29 / 8 / 2 | 53 / 6 / 3 |
| app/(core)/globals.css:754 | --success-foreground | #080808 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:756 | --warning | #facc15 | dark | vsp | .dark | 20 / 1 / 0 | 15 / 2 / 0 |
| app/(core)/globals.css:757 | --warning-foreground | #080808 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:759 | --info | #4c94f8 | dark | vsp | .dark | 11 / 1 / 1 | 9 / 0 / 0 |
| app/(core)/globals.css:760 | --info-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:762 | --brand-secondary | #33e4b5 | dark | vsp | .dark | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/globals.css:763 | --foreground-secondary | #e5e5e5 | dark | vsp | .dark | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(core)/globals.css:766 | --border | #262626 | dark | vsp | .dark | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(core)/globals.css:767 | --border-bold | #404040 | dark | vsp | .dark | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(core)/globals.css:768 | --input | #262626 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(core)/globals.css:769 | --ring | #ffffff | dark | vsp | .dark | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/globals.css:772 | --disabled-fg | #737373 | dark | vsp | .dark | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(core)/globals.css:773 | --disabled-bg | #525252 | dark | vsp | .dark | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(core)/globals.css:774 | --disabled-border | #343434 | dark | vsp | .dark | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(core)/globals.css:777 | --card-accent | #2a1419 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:778 | --card-accent-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:781 | --overlay | rgba(0, 0, 0, 0.4) | dark | vsp | .dark | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(core)/globals.css:782 | --toast | #262626 | dark | vsp | .dark | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(core)/globals.css:783 | --island | #171717 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:784 | --search | #171717 | dark | vsp | .dark | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(core)/globals.css:785 | --btn-secondary-bg | rgba(255, 255, 255, 0.1) | dark | vsp | .dark | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(core)/globals.css:788 | --sidebar | #171717 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:789 | --sidebar-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 8 |
| app/(core)/globals.css:790 | --sidebar-primary | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:791 | --sidebar-primary-foreground | #080808 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:792 | --sidebar-accent | #262626 | dark | vsp | .dark | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(core)/globals.css:793 | --sidebar-accent-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 16 |
| app/(core)/globals.css:794 | --sidebar-border | #262626 | dark | vsp | .dark | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(core)/globals.css:795 | --sidebar-ring | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:798 | --foreground-tertiary | #737373 | dark | vsp | .dark | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(core)/globals.css:799 | --foreground-brand | #ffffff | dark | vsp | .dark | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/globals.css:800 | --foreground-info | #60a5fa | dark | vsp | .dark | 10 / 0 / 4 | 9 / 21 / 0 |
| app/(core)/globals.css:801 | --foreground-warning | #facc15 | dark | vsp | .dark | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(core)/globals.css:802 | --foreground-danger | #ef3355 | dark | vsp | .dark | 15 / 0 / 1 | 40 / 61 / 1 |
| app/(core)/globals.css:803 | --foreground-success | #00dda3 | dark | vsp | .dark | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(core)/globals.css:804 | --tertiary | #343434 | dark | vsp | .dark | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(core)/globals.css:805 | --brand | #ffffff | dark | vsp | .dark | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/globals.css:806 | --brand-foreground | #080808 | dark | vsp | .dark | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/globals.css:807 | --brand-pressed | #fdfdfd | dark | vsp | .dark | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/globals.css:808 | --brand-subtle | #fafafa | dark | vsp | .dark | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/globals.css:809 | --info-subtle | #162456 | dark | vsp | .dark | 9 / 0 / 0 | 9 / 10 / 0 |
| app/(core)/globals.css:810 | --warning-subtle | #422006 | dark | vsp | .dark | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(core)/globals.css:811 | --danger-subtle | #2f0009 | dark | vsp | .dark | 9 / 2 / 0 | 5 / 19 / 2 |
| app/(core)/globals.css:812 | --success-subtle | #002c21 | dark | vsp | .dark | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(core)/globals.css:813 | --border-secondary | #171717 | dark | vsp | .dark | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(core)/globals.css:814 | --border-brand | #121212 | dark | vsp | .dark | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/globals.css:815 | --inverse | #ffffff | dark | vsp | .dark | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(core)/globals.css:816 | --inverse-foreground | #080808 | dark | vsp | .dark | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(core)/globals.css:817 | --on-surface | #080808 | dark | vsp | .dark | 7 / 0 / 0 | 1 / 6 / 0 |
| app/(core)/globals.css:818 | --background-muted | #121212 | dark | vsp | .dark | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(core)/globals.css:819 | --overlay-evaluated | rgba(30, 30, 30, 0.6) | dark | vsp | .dark | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(core)/globals.css:820 | --hero-base | linear-gradient(162deg, #000000 0%, #121212 40%, #262626 70%) | dark | vsp | .dark | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:823 | --foreground-brand-secondary | #00dda3 | dark | vsp | .dark | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/globals.css:824 | --foreground-white | #ffffff | dark | vsp | .dark | 80 / 1 / 2 | 18 / 2 / 2 |
| app/(core)/globals.css:825 | --foreground-black | #080808 | dark | vsp | .dark | 17 / 0 / 3 | 2 / 0 / 0 |
| app/(core)/globals.css:826 | --background-evaluated | #171717 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:827 | --background-brand-secondary | #33e4b5 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/globals.css:828 | --info-pressed | #2b7fff | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:829 | --surface-white | #ffffff | dark | vsp | .dark | 73 / 5 / 4 | 8 / 0 / 0 |
| app/(core)/globals.css:830 | --surface-black | #080808 | dark | vsp | .dark | 81 / 0 / 0 | 5 / 0 / 0 |
| app/(core)/globals.css:831 | --overlay-btn | rgba(255, 255, 255, 0.1) | dark | vsp | .dark | 4 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:832 | --border-tertiary | #121212 | dark | vsp | .dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:833 | --border-info | #22d3ee | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:834 | --border-warning | #eab308 | dark | vsp | .dark | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:835 | --border-danger | #ef3355 | dark | vsp | .dark | 2 / 1 / 1 | 0 / 0 / 0 |
| app/(core)/globals.css:836 | --border-success | #33e4b5 | dark | vsp | .dark | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:837 | --decor-lime | #84cc16 | dark | vsp | .dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:838 | --decor-indigo | #6366f1 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:839 | --decor-rose | #f43f5e | dark | vsp | .dark | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:840 | --decor-cyan | #06b6d4 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:841 | --decor-green | #00dda3 | dark | vsp | .dark | 5 / 1 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:842 | --decor-biometric | #a1f293 | dark | vsp | .dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:843 | --decor-purple | #a855f7 | dark | vsp | .dark | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:844 | --decor-orange | #f97316 | dark | vsp | .dark | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:845 | --decor-teal | #14b8a6 | dark | vsp | .dark | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:846 | --decor-yellow | #eab308 | dark | vsp | .dark | 4 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:847 | --decor-fuchsia | #d946ef | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:848 | --decor-blue | #2b7fff | dark | vsp | .dark | 5 / 2 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:849 | --decor-lime-subtle | #1a2e05 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:850 | --decor-indigo-subtle | #1e1b4b | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:851 | --decor-rose-subtle | #4c0519 | dark | vsp | .dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:852 | --decor-cyan-subtle | #053345 | dark | vsp | .dark | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:853 | --decor-green-subtle | #001610 | dark | vsp | .dark | 2 / 0 / 0 | 4 / 0 / 0 |
| app/(core)/globals.css:854 | --decor-purple-subtle | #3b0764 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:855 | --decor-orange-subtle | #431407 | dark | vsp | .dark | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:856 | --decor-teal-subtle | #042f2e | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:857 | --decor-yellow-subtle | #422006 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:858 | --decor-fuchsia-subtle | #4a044e | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:859 | --decor-blue-subtle | #162456 | dark | vsp | .dark | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:860 | --decor-blue-subtle-2 | #162456 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:861 | --masker-top | rgba(0, 0, 0, 0) | dark | vsp | .dark | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:862 | --masker-bottom | #080808 | dark | vsp | .dark | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:863 | --progress-active | #679183 | dark | vsp | .dark | 1 / 0 / 5 | 1 / 0 / 0 |
| app/(core)/globals.css:864 | --overlay-strong | rgba(0, 0, 0, 0.8) | dark | vsp | .dark | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:865 | --glass | rgba(255, 255, 255, 0.16) | dark | vsp | .dark | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:866 | --border-glass | rgba(255, 255, 255, 0.35) | dark | vsp | .dark | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:867 | --foreground-native | #fdfdfd | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:882 | --background | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(core)/globals.css:883 | --foreground | #080808 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(core)/globals.css:884 | --card | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(core)/globals.css:885 | --card-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(core)/globals.css:886 | --popover | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(core)/globals.css:887 | --popover-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(core)/globals.css:889 | --primary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:890 | --primary-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/globals.css:891 | --secondary | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/globals.css:892 | --secondary-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:893 | --sub-primary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(core)/globals.css:894 | --muted | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(core)/globals.css:895 | --muted-foreground | #828b8c | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(core)/globals.css:896 | --accent | #edfafb | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(core)/globals.css:897 | --accent-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 6 / 10 |
| app/(core)/globals.css:899 | --destructive | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 22 / 0 / 0 | 0 / 16 / 12 |
| app/(core)/globals.css:900 | --danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 31 / 5 / 9 | 40 / 45 / 13 |
| app/(core)/globals.css:901 | --danger-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 0 / 0 | 4 / 2 / 0 |
| app/(core)/globals.css:902 | --success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 29 / 8 / 2 | 53 / 6 / 3 |
| app/(core)/globals.css:903 | --success-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:904 | --warning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 20 / 1 / 0 | 15 / 2 / 0 |
| app/(core)/globals.css:905 | --warning-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:906 | --info | #2b7fff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 1 / 1 | 9 / 0 / 0 |
| app/(core)/globals.css:907 | --info-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:908 | --brand-secondary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/globals.css:909 | --foreground-secondary | #262626 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(core)/globals.css:911 | --border | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(core)/globals.css:912 | --border-bold | #d0d9d9 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(core)/globals.css:913 | --input | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(core)/globals.css:914 | --ring | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/globals.css:916 | --disabled-fg | #a1aaab | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(core)/globals.css:917 | --disabled-bg | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(core)/globals.css:918 | --disabled-border | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(core)/globals.css:920 | --card-accent | #edfafb | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:921 | --card-accent-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:923 | --overlay | rgba(38, 38, 38, 0.6) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(core)/globals.css:924 | --toast | #262626 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(core)/globals.css:925 | --island | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:926 | --search | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(core)/globals.css:927 | --btn-secondary-bg | rgba(10, 10, 10, 0.05) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(core)/globals.css:929 | --sidebar | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:930 | --sidebar-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 8 |
| app/(core)/globals.css:931 | --sidebar-primary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:932 | --sidebar-primary-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:933 | --sidebar-accent | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(core)/globals.css:934 | --sidebar-accent-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 16 |
| app/(core)/globals.css:935 | --sidebar-border | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(core)/globals.css:936 | --sidebar-ring | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/globals.css:938 | --foreground-tertiary | #828b8c | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(core)/globals.css:939 | --foreground-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/globals.css:940 | --foreground-info | #155dfc | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 10 / 0 / 4 | 9 / 21 / 0 |
| app/(core)/globals.css:941 | --foreground-warning | #8b6f1d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(core)/globals.css:942 | --foreground-danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 15 / 0 / 1 | 40 / 61 / 1 |
| app/(core)/globals.css:943 | --foreground-success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(core)/globals.css:944 | --tertiary | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(core)/globals.css:945 | --brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/globals.css:946 | --brand-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/globals.css:947 | --brand-pressed | #1d858b | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/globals.css:948 | --brand-subtle | #edfafb | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/globals.css:949 | --info-subtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 0 / 0 | 9 / 10 / 0 |
| app/(core)/globals.css:950 | --warning-subtle | #fbf8ed | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(core)/globals.css:951 | --danger-subtle | #fbf2ee | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 2 / 0 | 5 / 19 / 2 |
| app/(core)/globals.css:952 | --success-subtle | #eefbf2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(core)/globals.css:953 | --border-secondary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(core)/globals.css:954 | --border-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/globals.css:955 | --inverse | #080808 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(core)/globals.css:956 | --inverse-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(core)/globals.css:957 | --on-surface | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 7 / 0 / 0 | 1 / 6 / 0 |
| app/(core)/globals.css:958 | --background-muted | #fdfdfd | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(core)/globals.css:959 | --overlay-evaluated | rgba(255, 255, 255, 0.6) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(core)/globals.css:960 | --hero-base | linear-gradient(162deg, #04191b 0%, #0e4043 30%, #1d858b 56%, #6cdae0 72%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:962 | --tier-1-bg | linear-gradient(135deg, #eefbf2 0%, #afeebd 100%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:962 | --tier-1-fg | #0e4317 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:963 | --tier-2-bg | linear-gradient(135deg, #6bdf87 0%, #1d8b31 100%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:963 | --tier-2-fg | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:964 | --tier-3-bg | linear-gradient(135deg, #4ed2d9 0%, #1d858b 100%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:964 | --tier-3-fg | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:965 | --tier-4-bg | linear-gradient(135deg, #1d858b 0%, #04191b 70%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:965 | --tier-4-fg | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:971 | --btn-border-color | rgba(0, 0, 0, 0.13) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:972 | --btn-shadow | 0 1px 1px -0.5px rgba(0, 0, 0, 0.03), inset 0 3px 3px 0 rgba(255, 255, 255, 0.12) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 4 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:981 | --foreground-brand-secondary | #1d858b | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/globals.css:982 | --foreground-white | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 80 / 1 / 2 | 18 / 2 / 2 |
| app/(core)/globals.css:983 | --foreground-black | #080808 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 17 / 0 / 3 | 2 / 0 / 0 |
| app/(core)/globals.css:984 | --background-evaluated | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:985 | --background-brand-secondary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/globals.css:986 | --info-pressed | #155dfc | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:987 | --surface-white | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 73 / 5 / 4 | 8 / 0 / 0 |
| app/(core)/globals.css:988 | --surface-black | #080808 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 81 / 0 / 0 | 5 / 0 / 0 |
| app/(core)/globals.css:989 | --overlay-btn | rgba(10, 10, 10, 0.05) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 4 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:990 | --border-tertiary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:991 | --border-info | #06b6d4 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:992 | --border-warning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:993 | --border-danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 1 / 1 | 0 / 0 / 0 |
| app/(core)/globals.css:994 | --border-success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:995 | --decor-lime | #84cc16 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:996 | --decor-indigo | #6366f1 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:997 | --decor-rose | #f43f5e | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:998 | --decor-cyan | #06b6d4 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:999 | --decor-green | #00dda3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 5 / 1 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:1000 | --decor-biometric | #a1f293 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1001 | --decor-purple | #a855f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1002 | --decor-orange | #f97316 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1003 | --decor-teal | #14b8a6 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:1004 | --decor-yellow | #eab308 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 4 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:1005 | --decor-fuchsia | #d946ef | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1006 | --decor-blue | #2b7fff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 5 / 2 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:1007 | --decor-lime-subtle | #f7fee7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1008 | --decor-indigo-subtle | #eef2ff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1009 | --decor-rose-subtle | #fff1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1010 | --decor-cyan-subtle | #ecfeff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:1011 | --decor-green-subtle | #e5fcf6 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 4 / 0 / 0 |
| app/(core)/globals.css:1012 | --decor-purple-subtle | #eef2ff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1013 | --decor-orange-subtle | #fff7ed | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1014 | --decor-teal-subtle | #f0fdfa | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1015 | --decor-yellow-subtle | #fefce8 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1016 | --decor-fuchsia-subtle | #fdf4ff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1017 | --decor-blue-subtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:1018 | --decor-blue-subtle-2 | #ecfeff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1019 | --masker-top | rgba(255, 255, 255, 0) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:1020 | --masker-bottom | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:1021 | --progress-active | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 5 | 1 / 0 / 0 |
| app/(core)/globals.css:1022 | --overlay-strong | rgba(8, 8, 8, 0.8) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/globals.css:1023 | --glass | rgba(255, 255, 255, 0.16) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/globals.css:1024 | --border-glass | rgba(255, 255, 255, 0.35) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(core)/globals.css:1025 | --foreground-native | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1039 | --field-input-color | var(--foreground) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1040 | --field-focus-border | var(--foreground) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1042 | --field-focus-shadow | none | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1043 | --field-error-shadow | none | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1044 | --field-caret | var(--foreground) | light | vsp | :root | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1047 | --pin-empty-bg | var(--background) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1048 | --pin-border | var(--border-bold) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1050 | --pin-focus-border | var(--foreground) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1051 | --pin-error-border | var(--danger) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1052 | --pin-focus-shadow | 0 0 transparent | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1053 | --pin-error-shadow | 0 0 transparent | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1054 | --pin-shadow | 0 0 transparent | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1055 | --pin-caret | var(--foreground) | light | vsp | :root | 1 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1067 | --field-input-color | var(--foreground-secondary) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1068 | --field-focus-border | var(--border) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1070 | --field-focus-shadow | 0 0 0 1.5px #3a4040 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1071 | --field-error-shadow | 0 0 0 3px #eebaaf | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1072 | --field-caret | var(--brand) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1075 | --pin-empty-bg | #f5f7f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1076 | --pin-border | rgba(0, 0, 0, 0.03) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1078 | --pin-focus-border | var(--pin-border) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1079 | --pin-error-border | var(--pin-border) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1080 | --pin-focus-shadow | 0 0 0 1.5px #3a4040 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1081 | --pin-error-shadow | 0 0 0 1.5px #eb002b | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1082 | --pin-shadow | 0 1px 1px -0.5px rgba(0, 0, 0, 0.03), inset 0 3px 3px 0 rgba(255, 255, 255, 0.12) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1083 | --pin-caret | var(--brand) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 2 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1214 | --reserve-hero-start | var(--brand-subtle) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1215 | --reserve-hero-end | var(--background) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1216 | --reserve-disabled-bg | var(--disabled-bg) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1221 | --reserve-hero-start | #e2fdfd | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1222 | --reserve-hero-end | #fffdf9 | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1223 | --reserve-disabled-bg | #f2f2f4 | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1228 | --earn-hero-start | var(--tertiary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1229 | --earn-hero-middle | var(--secondary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1230 | --earn-chart-bg | var(--secondary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1233 | --earn-benefits-outline | color-mix(in srgb, var(--foreground) 15%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1234 | --earn-chart-shadow | 0 2px 1.5px -.5px color-mix(in srgb, var(--foreground) 3%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1235 | --earn-benefits-shadow | 0 10px 40px color-mix(in srgb, var(--foreground) 5%, transparent), 0 5px 12.71px color-mix(in srgb, var(--foreground) 8%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1238 | --earn-hero-start | #7fd7b6 | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1239 | --earn-hero-middle | #dbf7eb | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1240 | --earn-chart-bg | rgba(237, 250, 251, .7) | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1319 | --pay-header-surface | linear-gradient(180deg, var(--wallet-noir-shader-a) 0px, var(--wallet-noir-base) 220px) | light | vsp | :root | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/globals.css:1323 | --pay-header-avatar-bg | var(--muted) | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:39 | --color-grey-00 | #ffffff | light | vsp | @theme  | 1148 / 829 / 0 | 3 / 0 / 0 |
| app/(vinpay)/globals.css:40 | --color-grey-25 | #fdfdfd | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:41 | --color-grey-50 | #fafafa | light | vsp | @theme  | 81 / 36 / 0 | 3 / 0 / 0 |
| app/(vinpay)/globals.css:42 | --color-grey-75 | #f7f7f7 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:43 | --color-grey-100 | #f5f5f5 | light | vsp | @theme  | 78 / 59 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:44 | --color-grey-150 | #f3f3f3 | light | vsp | @theme  | 14 / 7 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:45 | --color-grey-200 | #e5e5e5 | light | vsp | @theme  | 71 / 27 / 0 | 4 / 4 / 3 |
| app/(vinpay)/globals.css:46 | --color-grey-300 | #d4d4d4 | light | vsp | @theme  | 92 / 34 / 0 | 6 / 2 / 1 |
| app/(vinpay)/globals.css:47 | --color-grey-400 | #a1a1a1 | light | vsp | @theme  | 62 / 21 / 0 | 0 / 1 / 0 |
| app/(vinpay)/globals.css:48 | --color-grey-500 | #737373 | light | vsp | @theme  | 71 / 12 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:49 | --color-grey-600 | #525252 | light | vsp | @theme  | 93 / 74 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:50 | --color-grey-700 | #404040 | light | vsp | @theme  | 49 / 12 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:51 | --color-grey-750 | #343434 | light | vsp | @theme  | 6 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:52 | --color-grey-800 | #262626 | light | vsp | @theme  | 68 / 22 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:53 | --color-grey-850 | #1f1f1f | light | vsp | @theme  | 33 / 6 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:54 | --color-grey-900 | #171717 | light | vsp | @theme  | 51 / 22 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:55 | --color-grey-950 | #121212 | light | vsp | @theme  | 467 / 346 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:56 | --color-grey-1000 | #080808 | light | vsp | @theme  | 451 / 297 / 0 | 10 / 0 / 0 |
| app/(vinpay)/globals.css:59 | --color-green-50 | #e5fcf6 | light | vsp | @theme  | 17 / 2 / 0 | 0 / 6 / 2 |
| app/(vinpay)/globals.css:60 | --color-green-100 | #ccf8ed | light | vsp | @theme  | 19 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:61 | --color-green-200 | #99f1da | light | vsp | @theme  | 15 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:62 | --color-green-300 | #66ebc8 | light | vsp | @theme  | 8 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:63 | --color-green-400 | #33e4b5 | light | vsp | @theme  | 5 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:64 | --color-green-500 | #00dda3 | light | vsp | @theme  | 3 / 3 / 0 | 3 / 0 / 0 |
| app/(vinpay)/globals.css:65 | --color-green-600 | #00b182 | light | vsp | @theme  | 5 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:66 | --color-green-700 | #008562 | light | vsp | @theme  | 1 / 1 / 0 | 1 / 5 / 1 |
| app/(vinpay)/globals.css:67 | --color-green-800 | #005841 | light | vsp | @theme  | 7 / 4 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:68 | --color-green-900 | #002c21 | light | vsp | @theme  | 8 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:69 | --color-green-950 | #001610 | light | vsp | @theme  | 6 / 5 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:72 | --color-red-50 | #fde5ea | light | vsp | @theme  | 9 / 6 / 0 | 0 / 4 / 1 |
| app/(vinpay)/globals.css:73 | --color-red-100 | #fbccd5 | light | vsp | @theme  | 35 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:74 | --color-red-200 | #f9b2bf | light | vsp | @theme  | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:75 | --color-red-300 | #f36680 | light | vsp | @theme  | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:76 | --color-red-400 | #ef3355 | light | vsp | @theme  | 9 / 11 / 0 | 0 / 1 / 0 |
| app/(vinpay)/globals.css:77 | --color-red-500 | #eb002b | light | vsp | @theme  | 12 / 4 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:78 | --color-red-600 | #bc0022 | light | vsp | @theme  | 7 / 6 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:79 | --color-red-700 | #8d001a | light | vsp | @theme  | 24 / 11 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:80 | --color-red-800 | #5e0011 | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:81 | --color-red-900 | #2f0009 | light | vsp | @theme  | 15 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:82 | --color-red-950 | #180004 | light | vsp | @theme  | 10 / 1 / 0 | 0 / 1 / 0 |
| app/(vinpay)/globals.css:85 | --color-blue-50 | #eff6ff | light | vsp | @theme  | 17 / 7 / 0 | 0 / 6 / 2 |
| app/(vinpay)/globals.css:86 | --color-blue-100 | #eff6ff | light | vsp | @theme  | 43 / 5 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:87 | --color-blue-200 | #bfdbfe | light | vsp | @theme  | 38 / 8 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:88 | --color-blue-300 | #93c5fd | light | vsp | @theme  | 14 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:89 | --color-blue-400 | #60a5fa | light | vsp | @theme  | 20 / 11 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:90 | --color-blue-450 | #4c94f8 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:91 | --color-blue-500 | #2b7fff | light | vsp | @theme  | 6 / 4 / 0 | 1 / 1 / 0 |
| app/(vinpay)/globals.css:92 | --color-blue-600 | #155dfc | light | vsp | @theme  | 11 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:93 | --color-blue-700 | #155dfc | light | vsp | @theme  | 3 / 0 / 0 | 0 / 5 / 1 |
| app/(vinpay)/globals.css:94 | --color-blue-800 | #193cb8 | light | vsp | @theme  | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:95 | --color-blue-900 | #1c398e | light | vsp | @theme  | 2 / 6 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:96 | --color-blue-950 | #162456 | light | vsp | @theme  | 8 / 2 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:99 | --color-yellow-50 | #fefce8 | light | vsp | @theme  | 34 / 39 / 0 | 0 / 3 / 1 |
| app/(vinpay)/globals.css:100 | --color-yellow-100 | #fef9c3 | light | vsp | @theme  | 65 / 20 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:101 | --color-yellow-200 | #fef08a | light | vsp | @theme  | 62 / 8 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:102 | --color-yellow-300 | #fde047 | light | vsp | @theme  | 21 / 5 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:103 | --color-yellow-400 | #facc15 | light | vsp | @theme  | 27 / 11 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:104 | --color-yellow-500 | #eab308 | light | vsp | @theme  | 34 / 6 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:105 | --color-yellow-600 | #ca8a04 | light | vsp | @theme  | 29 / 4 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:106 | --color-yellow-700 | #a16207 | light | vsp | @theme  | 48 / 2 / 0 | 0 / 5 / 1 |
| app/(vinpay)/globals.css:107 | --color-yellow-800 | #854d0e | light | vsp | @theme  | 10 / 3 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:108 | --color-yellow-900 | #713f12 | light | vsp | @theme  | 10 / 8 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:109 | --color-yellow-950 | #422006 | light | vsp | @theme  | 23 / 10 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:112 | --color-rose-50 | #fff1f2 | light | vsp | @theme  | 1 / 2 / 0 | 1 / 3 / 1 |
| app/(vinpay)/globals.css:113 | --color-rose-100 | #ffe4e6 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:114 | --color-rose-200 | #fecdd3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:115 | --color-rose-300 | #fda4af | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:116 | --color-rose-400 | #fb7185 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:117 | --color-rose-500 | #f43f5e | light | vsp | @theme  | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:118 | --color-rose-600 | #e11d48 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:119 | --color-rose-700 | #be123c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:120 | --color-rose-800 | #9f1239 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:121 | --color-rose-900 | #881337 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:122 | --color-rose-950 | #4c0519 | light | vsp | @theme  | 1 / 1 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:124 | --color-orange-50 | #fff7ed | light | vsp | @theme  | 55 / 6 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:125 | --color-orange-100 | #ffedd5 | light | vsp | @theme  | 94 / 8 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:126 | --color-orange-200 | #fed7aa | light | vsp | @theme  | 111 / 8 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:127 | --color-orange-300 | #fdba74 | light | vsp | @theme  | 19 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:128 | --color-orange-400 | #fb923c | light | vsp | @theme  | 5 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:129 | --color-orange-500 | #f97316 | light | vsp | @theme  | 8 / 6 / 0 | 1 / 1 / 0 |
| app/(vinpay)/globals.css:130 | --color-orange-600 | #ea580c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:131 | --color-orange-700 | #c2410c | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:132 | --color-orange-800 | #9a3412 | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:133 | --color-orange-900 | #7c2d12 | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:134 | --color-orange-950 | #431407 | light | vsp | @theme  | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:136 | --color-lime-50 | #f7fee7 | light | vsp | @theme  | 2 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:137 | --color-lime-100 | #ecfccb | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:138 | --color-lime-200 | #d9f99d | light | vsp | @theme  | 2 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:139 | --color-lime-300 | #bef264 | light | vsp | @theme  | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:140 | --color-lime-400 | #a3e635 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:141 | --color-lime-500 | #84cc16 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:142 | --color-lime-600 | #65a30d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:143 | --color-lime-700 | #4d7c0f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:144 | --color-lime-800 | #3f6212 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:145 | --color-lime-900 | #365314 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:146 | --color-lime-950 | #1a2e05 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:148 | --color-teal-50 | #f0fdfa | light | vsp | @theme  | 1 / 0 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:149 | --color-teal-100 | #ccfbf1 | light | vsp | @theme  | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:150 | --color-teal-200 | #99f6e4 | light | vsp | @theme  | 1 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:151 | --color-teal-300 | #5eead4 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:152 | --color-teal-400 | #2dd4bf | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:153 | --color-teal-500 | #14b8a6 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:154 | --color-teal-600 | #0d9488 | light | vsp | @theme  | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:155 | --color-teal-700 | #0f766e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:156 | --color-teal-800 | #115e59 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:157 | --color-teal-900 | #134e4a | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:158 | --color-teal-950 | #042f2e | light | vsp | @theme  | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:160 | --color-cyan-50 | #ecfeff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:161 | --color-cyan-100 | #cffafe | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:162 | --color-cyan-200 | #a5f3fc | light | vsp | @theme  | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:163 | --color-cyan-300 | #67e8f9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:164 | --color-cyan-400 | #22d3ee | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:165 | --color-cyan-500 | #06b6d4 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:166 | --color-cyan-600 | #0891b2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:167 | --color-cyan-700 | #0e7490 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:168 | --color-cyan-800 | #155e75 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:169 | --color-cyan-900 | #164e63 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:170 | --color-cyan-950 | #053345 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:172 | --color-indigo-50 | #eef2ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:173 | --color-indigo-100 | #e0e7ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:174 | --color-indigo-200 | #c7d2fe | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:175 | --color-indigo-300 | #a5b4fc | light | vsp | @theme  | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:176 | --color-indigo-400 | #818cf8 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:177 | --color-indigo-500 | #6366f1 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:178 | --color-indigo-600 | #4f46e5 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:179 | --color-indigo-700 | #4338ca | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:180 | --color-indigo-800 | #3730a3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:181 | --color-indigo-900 | #312e81 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:182 | --color-indigo-950 | #1e1b4b | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:184 | --color-purple-50 | #f3e8ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:185 | --color-purple-100 | #f3e8ff | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:186 | --color-purple-200 | #e9d5ff | light | vsp | @theme  | 2 / 1 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:187 | --color-purple-300 | #d8b4fe | light | vsp | @theme  | 5 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:188 | --color-purple-400 | #c084fc | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:189 | --color-purple-500 | #a855f7 | light | vsp | @theme  | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:190 | --color-purple-600 | #9333ea | light | vsp | @theme  | 5 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:191 | --color-purple-700 | #7e22ce | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:192 | --color-purple-800 | #6b21a8 | light | vsp | @theme  | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:193 | --color-purple-900 | #581c87 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:194 | --color-purple-950 | #3b0764 | light | vsp | @theme  | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:196 | --color-fuchsia-50 | #fdf4ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:197 | --color-fuchsia-100 | #fae8ff | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:198 | --color-fuchsia-200 | #f5d0fe | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:199 | --color-fuchsia-300 | #f0abfc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:200 | --color-fuchsia-400 | #e879f9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:201 | --color-fuchsia-500 | #d946ef | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:202 | --color-fuchsia-600 | #c026d3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:203 | --color-fuchsia-700 | #a21caf | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:204 | --color-fuchsia-800 | #86198f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:205 | --color-fuchsia-900 | #701a75 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:206 | --color-fuchsia-950 | #4a044e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:209 | --color-dark-matter-25 | #dee9e6 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:210 | --color-dark-matter-50 | #cdddd8 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:211 | --color-dark-matter-100 | #bcd0ca | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:212 | --color-dark-matter-200 | #abc4bc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:213 | --color-dark-matter-300 | #89aa9f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:214 | --color-dark-matter-400 | #679183 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:215 | --color-dark-matter-500 | #457867 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:216 | --color-dark-matter-600 | #376052 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:217 | --color-dark-matter-700 | #29483e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:218 | --color-dark-matter-750 | #1f3730 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:219 | --color-dark-matter-800 | #1c3029 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:220 | --color-dark-matter-850 | #15241f | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:221 | --color-dark-matter-900 | #13201c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:222 | --color-dark-matter-950 | #0e1815 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:223 | --color-dark-matter-1000 | #070c0a | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:226 | --color-xsm-cyan-10 | #edfafb | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:227 | --color-xsm-cyan-20 | #ccf2f4 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:228 | --color-xsm-cyan-30 | #afebee | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:229 | --color-xsm-cyan-40 | #8de2e7 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:230 | --color-xsm-cyan-50 | #6cdae0 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:231 | --color-xsm-cyan-60 | #4ed2d9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:232 | --color-xsm-cyan-70 | #2dccd3 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:233 | --color-xsm-cyan-80 | #1d858b | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:234 | --color-xsm-cyan-90 | #0e4043 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:236 | --color-xsm-grey-10 | #f5f6f7 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:237 | --color-xsm-grey-20 | #eef1f2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:238 | --color-xsm-grey-30 | #f2f2f4 | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:239 | --color-xsm-grey-40 | #d0d9d9 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:240 | --color-xsm-grey-50 | #c3c6cc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:241 | --color-xsm-grey-60 | #a1aaab | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:242 | --color-xsm-grey-70 | #828b8c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:243 | --color-xsm-grey-80 | #606869 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:244 | --color-xsm-grey-90 | #3a3f40 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:245 | --color-xsm-grey-100 | #0a0c11 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:247 | --color-xsm-green-10 | #eefbf2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:248 | --color-xsm-green-20 | #ccf4d6 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:249 | --color-xsm-green-30 | #afeebd | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:250 | --color-xsm-green-40 | #8de6a2 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:251 | --color-xsm-green-50 | #6bdf87 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:252 | --color-xsm-green-60 | #4ed971 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:253 | --color-xsm-green-70 | #29bd4e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:254 | --color-xsm-green-80 | #1d8b31 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:255 | --color-xsm-green-90 | #0e4317 | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:257 | --color-xsm-red-10 | #fbf2ee | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:258 | --color-xsm-red-20 | #f4d3cc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:259 | --color-xsm-red-30 | #eeb9af | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:260 | --color-xsm-red-40 | #e69c8d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:261 | --color-xsm-red-50 | #df7f6b | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:262 | --color-xsm-red-60 | #d9654e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:263 | --color-xsm-red-70 | #d3492d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:264 | --color-xsm-red-80 | #8b301d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:265 | --color-xsm-red-90 | #43170e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:267 | --color-xsm-orange-10 | #fbf8ed | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:268 | --color-xsm-orange-20 | #f4eacc | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:269 | --color-xsm-orange-30 | #eedeaf | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:270 | --color-xsm-orange-40 | #e7d18d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:271 | --color-xsm-orange-50 | #e0c36c | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:272 | --color-xsm-orange-60 | #dab74e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:273 | --color-xsm-orange-70 | #d2a92d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:274 | --color-xsm-orange-80 | #8b6f1d | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:275 | --color-xsm-orange-90 | #43360e | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:278 | --shadow-subtle | 0 1px 4px 0 rgba(0, 0, 0, 0.10) | light | vsp | @theme  | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:279 | --shadow-card | 0 2px 10px 0 rgba(0, 0, 0, 0.20) | light | vsp | @theme  | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:280 | --shadow-sheet | 0 0 40px 0 rgba(0, 0, 0, 0.15) | light | vsp | @theme  | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:281 | --shadow-hairline | 0 1px 0 0 rgba(0, 0, 0, 0.30) | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:282 | --shadow-soft | 0 1px 2px 0 rgba(0, 0, 0, 0.04), 0 4px 12px -2px rgba(0, 0, 0, 0.06), 0 12px 32px -8px rgba(0, 0, 0, 0.10) | light | vsp | @theme  | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:283 | --shadow-float | 0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 8px 20px -4px rgba(0, 0, 0, 0.12), 0 20px 40px -12px rgba(0, 0, 0, 0.16) | light | vsp | @theme  | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:332 | --color-background | var(--background) | light | vsp | @theme inline | 1 / 0 / 0 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:333 | --color-foreground | var(--foreground) | light | vsp | @theme inline | 3 / 0 / 0 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:334 | --color-card | var(--card) | light | vsp | @theme inline | 1 / 0 / 0 | 20 / 6 / 0 |
| app/(vinpay)/globals.css:335 | --color-card-foreground | var(--card-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:336 | --color-popover | var(--popover) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 5 / 6 |
| app/(vinpay)/globals.css:337 | --color-popover-foreground | var(--popover-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 5 / 5 |
| app/(vinpay)/globals.css:338 | --color-primary | var(--primary) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:339 | --color-primary-foreground | var(--primary-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:340 | --color-secondary | var(--secondary) | light | vsp | @theme inline | 1 / 0 / 0 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:341 | --color-secondary-foreground | var(--secondary-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:342 | --color-muted | var(--muted) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 14 / 10 |
| app/(vinpay)/globals.css:343 | --color-muted-foreground | var(--muted-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 22 / 30 |
| app/(vinpay)/globals.css:344 | --color-accent | var(--accent) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 6 / 11 |
| app/(vinpay)/globals.css:345 | --color-accent-foreground | var(--accent-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 6 / 10 |
| app/(vinpay)/globals.css:346 | --color-destructive | var(--destructive) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 16 / 12 |
| app/(vinpay)/globals.css:347 | --color-border | var(--border) | light | vsp | @theme inline | 1 / 0 / 2 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:348 | --color-border-bold | var(--border-bold) | light | vsp | @theme inline | 1 / 0 / 0 | 18 / 26 / 0 |
| app/(vinpay)/globals.css:349 | --color-input | var(--input) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 10 / 8 |
| app/(vinpay)/globals.css:350 | --color-ring | var(--ring) | light | vsp | @theme inline | 1 / 0 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:353 | --color-success | var(--success) | light | vsp | @theme inline | 1 / 0 / 0 | 53 / 6 / 3 |
| app/(vinpay)/globals.css:354 | --color-success-foreground | var(--success-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:355 | --color-warning | var(--warning) | light | vsp | @theme inline | 1 / 0 / 0 | 15 / 2 / 0 |
| app/(vinpay)/globals.css:356 | --color-warning-foreground | var(--warning-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:357 | --color-info | var(--info) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 0 / 0 |
| app/(vinpay)/globals.css:358 | --color-info-foreground | var(--info-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:359 | --color-danger | var(--danger) | light | vsp | @theme inline | 1 / 0 / 0 | 40 / 45 / 13 |
| app/(vinpay)/globals.css:360 | --color-danger-foreground | var(--danger-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 4 / 2 / 0 |
| app/(vinpay)/globals.css:361 | --color-brand-secondary | var(--brand-secondary) | light | vsp | @theme inline | 2 / 0 / 0 | 5 / 5 / 1 |
| app/(vinpay)/globals.css:363 | --color-foreground-secondary | var(--foreground-secondary) | light | vsp | @theme inline | 1 / 0 / 0 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:366 | --color-disabled-fg | var(--disabled-fg) | light | vsp | @theme inline | 1 / 0 / 0 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:367 | --color-disabled-bg | var(--disabled-bg) | light | vsp | @theme inline | 1 / 0 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:368 | --color-disabled-border | var(--disabled-border) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 3 / 6 |
| app/(vinpay)/globals.css:371 | --color-sub-primary | var(--sub-primary) | light | vsp | @theme inline | 1 / 0 / 0 | 56 / 2 / 1 |
| app/(vinpay)/globals.css:374 | --color-card-accent | var(--card-accent) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:375 | --color-card-accent-foreground | var(--card-accent-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:378 | --color-overlay | var(--overlay) | light | vsp | @theme inline | 1 / 0 / 0 | 21 / 9 / 3 |
| app/(vinpay)/globals.css:379 | --color-toast | var(--toast) | light | vsp | @theme inline | 1 / 1 / 0 | 3 / 6 / 1 |
| app/(vinpay)/globals.css:380 | --color-island | var(--island) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:381 | --color-search | var(--search) | light | vsp | @theme inline | 1 / 0 / 0 | 1 / 3 / 1 |
| app/(vinpay)/globals.css:382 | --color-btn-secondary-bg | var(--btn-secondary-bg) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:385 | --color-foreground-tertiary | var(--foreground-tertiary) | light | vsp | @theme inline | 1 / 0 / 0 | 111 / 29 / 6 |
| app/(vinpay)/globals.css:386 | --color-foreground-brand | var(--foreground-brand) | light | vsp | @theme inline | 1 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:387 | --color-foreground-info | var(--foreground-info) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 21 / 0 |
| app/(vinpay)/globals.css:388 | --color-foreground-warning | var(--foreground-warning) | light | vsp | @theme inline | 1 / 0 / 0 | 14 / 9 / 1 |
| app/(vinpay)/globals.css:389 | --color-foreground-danger | var(--foreground-danger) | light | vsp | @theme inline | 1 / 0 / 0 | 40 / 61 / 1 |
| app/(vinpay)/globals.css:390 | --color-foreground-success | var(--foreground-success) | light | vsp | @theme inline | 1 / 0 / 0 | 60 / 20 / 0 |
| app/(vinpay)/globals.css:391 | --color-tertiary | var(--tertiary) | light | vsp | @theme inline | 1 / 0 / 0 | 33 / 22 / 0 |
| app/(vinpay)/globals.css:392 | --color-brand | var(--brand) | light | vsp | @theme inline | 1 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:393 | --color-brand-foreground | var(--brand-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:394 | --color-brand-pressed | var(--brand-pressed) | light | vsp | @theme inline | 1 / 0 / 0 | 8 / 2 / 0 |
| app/(vinpay)/globals.css:395 | --color-brand-subtle | var(--brand-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 79 / 0 / 0 |
| app/(vinpay)/globals.css:396 | --color-info-subtle | var(--info-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 10 / 0 |
| app/(vinpay)/globals.css:397 | --color-warning-subtle | var(--warning-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 12 / 0 |
| app/(vinpay)/globals.css:398 | --color-danger-subtle | var(--danger-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 5 / 19 / 2 |
| app/(vinpay)/globals.css:399 | --color-success-subtle | var(--success-subtle) | light | vsp | @theme inline | 1 / 0 / 0 | 7 / 16 / 0 |
| app/(vinpay)/globals.css:400 | --color-border-secondary | var(--border-secondary) | light | vsp | @theme inline | 1 / 0 / 0 | 11 / 29 / 1 |
| app/(vinpay)/globals.css:401 | --color-border-brand | var(--border-brand) | light | vsp | @theme inline | 1 / 0 / 0 | 6 / 15 / 0 |
| app/(vinpay)/globals.css:402 | --color-btn-border | var(--btn-border-color) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:403 | --color-inverse | var(--inverse) | light | vsp | @theme inline | 1 / 0 / 0 | 10 / 8 / 2 |
| app/(vinpay)/globals.css:404 | --color-inverse-foreground | var(--inverse-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 25 / 13 / 0 |
| app/(vinpay)/globals.css:405 | --color-on-surface | var(--on-surface) | light | vsp | @theme inline | 1 / 0 / 0 | 1 / 6 / 0 |
| app/(vinpay)/globals.css:406 | --color-code-background | var(--code-background) | light | vsp | @theme inline | 1 / 0 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:407 | --color-background-muted | var(--background-muted) | light | vsp | @theme inline | 1 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:408 | --color-overlay-evaluated | var(--overlay-evaluated) | light | vsp | @theme inline | 1 / 0 / 0 | 6 / 6 / 0 |
| app/(vinpay)/globals.css:418 | --color-sidebar | var(--sidebar) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:419 | --color-sidebar-foreground | var(--sidebar-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 8 |
| app/(vinpay)/globals.css:420 | --color-sidebar-primary | var(--sidebar-primary) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:421 | --color-sidebar-primary-foreground | var(--sidebar-primary-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:422 | --color-sidebar-accent | var(--sidebar-accent) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 11 |
| app/(vinpay)/globals.css:423 | --color-sidebar-accent-foreground | var(--sidebar-accent-foreground) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 16 |
| app/(vinpay)/globals.css:424 | --color-sidebar-border | var(--sidebar-border) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 4 |
| app/(vinpay)/globals.css:425 | --color-sidebar-ring | var(--sidebar-ring) | light | vsp | @theme inline | 1 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:454 | --code-background | var(--color-grey-00) | light | vsp | :root | 7 / 0 / 0 | 1 / 0 / 0 |
| app/(vinpay)/globals.css:489 | --background | #ffffff | light | vsp | :root | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:490 | --foreground | #080808 | light | vsp | :root | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:492 | --card | #ffffff | light | vsp | :root | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(vinpay)/globals.css:493 | --card-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:495 | --popover | #ffffff | light | vsp | :root | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(vinpay)/globals.css:496 | --popover-foreground | #080808 | light | vsp | :root | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(vinpay)/globals.css:499 | --primary | #1f1f1f | light | vsp | :root | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:500 | --primary-foreground | #ffffff | light | vsp | :root | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:503 | --secondary | #f3f3f3 | light | vsp | :root | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:504 | --secondary-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:507 | --sub-primary | var(--color-grey-50) | light | vsp | :root | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(vinpay)/globals.css:510 | --muted | #f3f3f3 | light | vsp | :root | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(vinpay)/globals.css:511 | --muted-foreground | #737373 | light | vsp | :root | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(vinpay)/globals.css:514 | --accent | #fafafa | light | vsp | :root | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(vinpay)/globals.css:515 | --accent-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 6 / 10 |
| app/(vinpay)/globals.css:518 | --destructive | #eb002b | light | vsp | :root | 22 / 0 / 0 | 0 / 16 / 12 |
| app/(vinpay)/globals.css:519 | --danger | #eb002b | light | vsp | :root | 31 / 5 / 9 | 40 / 45 / 13 |
| app/(vinpay)/globals.css:520 | --danger-foreground | #ffffff | light | vsp | :root | 9 / 0 / 0 | 4 / 2 / 0 |
| app/(vinpay)/globals.css:522 | --success | #00b182 | light | vsp | :root | 29 / 8 / 2 | 53 / 6 / 3 |
| app/(vinpay)/globals.css:523 | --success-foreground | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:525 | --warning | #eab308 | light | vsp | :root | 20 / 1 / 0 | 15 / 2 / 0 |
| app/(vinpay)/globals.css:526 | --warning-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:528 | --info | #2b7fff | light | vsp | :root | 11 / 1 / 1 | 9 / 0 / 0 |
| app/(vinpay)/globals.css:529 | --info-foreground | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:531 | --brand-secondary | #00dda3 | light | vsp | :root | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(vinpay)/globals.css:532 | --foreground-secondary | #262626 | light | vsp | :root | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:535 | --border | #e5e5e5 | light | vsp | :root | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:536 | --border-bold | #d4d4d4 | light | vsp | :root | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(vinpay)/globals.css:537 | --input | #e5e5e5 | light | vsp | :root | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(vinpay)/globals.css:538 | --ring | #080808 | light | vsp | :root | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:541 | --disabled-fg | #a1a1a1 | light | vsp | :root | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:542 | --disabled-bg | #e5e5e5 | light | vsp | :root | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:543 | --disabled-border | #f5f5f5 | light | vsp | :root | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(vinpay)/globals.css:546 | --card-accent | #fff1f2 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:547 | --card-accent-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:550 | --overlay | rgba(38, 38, 38, 0.6) | light | vsp | :root | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(vinpay)/globals.css:551 | --toast | #262626 | light | vsp | :root | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(vinpay)/globals.css:552 | --island | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:553 | --search | #f3f3f3 | light | vsp | :root | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(vinpay)/globals.css:554 | --btn-secondary-bg | rgba(10, 10, 10, 0.05) | light | vsp | :root | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:557 | --sidebar | #fafafa | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:558 | --sidebar-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 8 |
| app/(vinpay)/globals.css:559 | --sidebar-primary | #1f1f1f | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:560 | --sidebar-primary-foreground | #ffffff | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:561 | --sidebar-accent | #f3f3f3 | light | vsp | :root | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(vinpay)/globals.css:562 | --sidebar-accent-foreground | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 16 |
| app/(vinpay)/globals.css:563 | --sidebar-border | #e5e5e5 | light | vsp | :root | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(vinpay)/globals.css:564 | --sidebar-ring | #080808 | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:567 | --foreground-tertiary | #737373 | light | vsp | :root | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(vinpay)/globals.css:568 | --foreground-brand | #080808 | light | vsp | :root | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:569 | --foreground-info | #155dfc | light | vsp | :root | 10 / 0 / 4 | 9 / 21 / 0 |
| app/(vinpay)/globals.css:570 | --foreground-warning | #a16207 | light | vsp | :root | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(vinpay)/globals.css:571 | --foreground-danger | #eb002b | light | vsp | :root | 15 / 0 / 1 | 40 / 61 / 1 |
| app/(vinpay)/globals.css:572 | --foreground-success | #00b182 | light | vsp | :root | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(vinpay)/globals.css:573 | --tertiary | #e5e5e5 | light | vsp | :root | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(vinpay)/globals.css:574 | --brand | #080808 | light | vsp | :root | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:575 | --brand-foreground | #ffffff | light | vsp | :root | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:576 | --brand-pressed | #121212 | light | vsp | :root | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(vinpay)/globals.css:577 | --brand-subtle | #fafafa | light | vsp | :root | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(vinpay)/globals.css:578 | --info-subtle | #eff6ff | light | vsp | :root | 9 / 0 / 0 | 9 / 10 / 0 |
| app/(vinpay)/globals.css:579 | --warning-subtle | #fefce8 | light | vsp | :root | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(vinpay)/globals.css:580 | --danger-subtle | #fde5ea | light | vsp | :root | 9 / 2 / 0 | 5 / 19 / 2 |
| app/(vinpay)/globals.css:581 | --success-subtle | #e5fcf6 | light | vsp | :root | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(vinpay)/globals.css:582 | --border-secondary | #f5f5f5 | light | vsp | :root | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(vinpay)/globals.css:583 | --border-brand | #121212 | light | vsp | :root | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(vinpay)/globals.css:584 | --inverse | #080808 | light | vsp | :root | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(vinpay)/globals.css:585 | --inverse-foreground | #ffffff | light | vsp | :root | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(vinpay)/globals.css:586 | --on-surface | #ffffff | light | vsp | :root | 7 / 0 / 0 | 1 / 6 / 0 |
| app/(vinpay)/globals.css:587 | --background-muted | #fdfdfd | light | vsp | :root | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:588 | --overlay-evaluated | rgba(255, 255, 255, 0.6) | light | vsp | :root | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(vinpay)/globals.css:590 | --hero-base | linear-gradient(162deg, #080808 0%, #1f1f1f 34%, #404040 58%, #a1a1a1 74%) | light | vsp | :root | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:592 | --tier-1-bg | linear-gradient(135deg, #fafafa 0%, #e5e5e5 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:592 | --tier-1-fg | #080808 | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:593 | --tier-2-bg | linear-gradient(135deg, #e5e5e5 0%, #a1a1a1 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:593 | --tier-2-fg | #080808 | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:594 | --tier-3-bg | linear-gradient(135deg, #525252 0%, #262626 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:594 | --tier-3-fg | #ffffff | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:595 | --tier-4-bg | linear-gradient(135deg, #262626 0%, #080808 100%) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:595 | --tier-4-fg | #ffffff | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:601 | --btn-border-color | transparent | light | vsp | :root | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:602 | --btn-shadow | none | light | vsp | :root | 1 / 4 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:618 | --background | #121212 | dark | vsp | .dark | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:619 | --foreground | #fdfdfd | dark | vsp | .dark | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:621 | --card | #171717 | dark | vsp | .dark | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(vinpay)/globals.css:622 | --card-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:624 | --popover | #171717 | dark | vsp | .dark | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(vinpay)/globals.css:625 | --popover-foreground | #ffffff | dark | vsp | .dark | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(vinpay)/globals.css:628 | --primary | #ffffff | dark | vsp | .dark | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:629 | --primary-foreground | #080808 | dark | vsp | .dark | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:632 | --secondary | #262626 | dark | vsp | .dark | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:633 | --secondary-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:634 | --sub-primary | var(--color-grey-900) | dark | vsp | .dark | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(vinpay)/globals.css:637 | --muted | #262626 | dark | vsp | .dark | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(vinpay)/globals.css:638 | --muted-foreground | #737373 | dark | vsp | .dark | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(vinpay)/globals.css:641 | --accent | #262626 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(vinpay)/globals.css:642 | --accent-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 6 / 10 |
| app/(vinpay)/globals.css:645 | --destructive | #ef3355 | dark | vsp | .dark | 22 / 0 / 0 | 0 / 16 / 12 |
| app/(vinpay)/globals.css:646 | --danger | #ef3355 | dark | vsp | .dark | 31 / 5 / 9 | 40 / 45 / 13 |
| app/(vinpay)/globals.css:647 | --danger-foreground | #ffffff | dark | vsp | .dark | 9 / 0 / 0 | 4 / 2 / 0 |
| app/(vinpay)/globals.css:649 | --success | #00dda3 | dark | vsp | .dark | 29 / 8 / 2 | 53 / 6 / 3 |
| app/(vinpay)/globals.css:650 | --success-foreground | #080808 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:652 | --warning | #facc15 | dark | vsp | .dark | 20 / 1 / 0 | 15 / 2 / 0 |
| app/(vinpay)/globals.css:653 | --warning-foreground | #080808 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:655 | --info | #4c94f8 | dark | vsp | .dark | 11 / 1 / 1 | 9 / 0 / 0 |
| app/(vinpay)/globals.css:656 | --info-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:658 | --brand-secondary | #33e4b5 | dark | vsp | .dark | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(vinpay)/globals.css:659 | --foreground-secondary | #e5e5e5 | dark | vsp | .dark | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:662 | --border | #262626 | dark | vsp | .dark | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:663 | --border-bold | #404040 | dark | vsp | .dark | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(vinpay)/globals.css:664 | --input | #262626 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(vinpay)/globals.css:665 | --ring | #ffffff | dark | vsp | .dark | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:668 | --disabled-fg | #737373 | dark | vsp | .dark | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:669 | --disabled-bg | #525252 | dark | vsp | .dark | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:670 | --disabled-border | #343434 | dark | vsp | .dark | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(vinpay)/globals.css:673 | --card-accent | #2a1419 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:674 | --card-accent-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:677 | --overlay | rgba(0, 0, 0, 0.4) | dark | vsp | .dark | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(vinpay)/globals.css:678 | --toast | #262626 | dark | vsp | .dark | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(vinpay)/globals.css:679 | --island | #171717 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:680 | --search | #171717 | dark | vsp | .dark | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(vinpay)/globals.css:681 | --btn-secondary-bg | rgba(255, 255, 255, 0.10) | dark | vsp | .dark | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:684 | --sidebar | #171717 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:685 | --sidebar-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 8 |
| app/(vinpay)/globals.css:686 | --sidebar-primary | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:687 | --sidebar-primary-foreground | #080808 | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:688 | --sidebar-accent | #262626 | dark | vsp | .dark | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(vinpay)/globals.css:689 | --sidebar-accent-foreground | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 16 |
| app/(vinpay)/globals.css:690 | --sidebar-border | #262626 | dark | vsp | .dark | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(vinpay)/globals.css:691 | --sidebar-ring | #ffffff | dark | vsp | .dark | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:694 | --foreground-tertiary | #737373 | dark | vsp | .dark | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(vinpay)/globals.css:695 | --foreground-brand | #ffffff | dark | vsp | .dark | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:696 | --foreground-info | #60a5fa | dark | vsp | .dark | 10 / 0 / 4 | 9 / 21 / 0 |
| app/(vinpay)/globals.css:697 | --foreground-warning | #facc15 | dark | vsp | .dark | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(vinpay)/globals.css:698 | --foreground-danger | #ef3355 | dark | vsp | .dark | 15 / 0 / 1 | 40 / 61 / 1 |
| app/(vinpay)/globals.css:699 | --foreground-success | #00dda3 | dark | vsp | .dark | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(vinpay)/globals.css:700 | --tertiary | #343434 | dark | vsp | .dark | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(vinpay)/globals.css:701 | --brand | #ffffff | dark | vsp | .dark | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:702 | --brand-foreground | #080808 | dark | vsp | .dark | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:703 | --brand-pressed | #fdfdfd | dark | vsp | .dark | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(vinpay)/globals.css:704 | --brand-subtle | #fafafa | dark | vsp | .dark | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(vinpay)/globals.css:705 | --info-subtle | #162456 | dark | vsp | .dark | 9 / 0 / 0 | 9 / 10 / 0 |
| app/(vinpay)/globals.css:706 | --warning-subtle | #422006 | dark | vsp | .dark | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(vinpay)/globals.css:707 | --danger-subtle | #2f0009 | dark | vsp | .dark | 9 / 2 / 0 | 5 / 19 / 2 |
| app/(vinpay)/globals.css:708 | --success-subtle | #002c21 | dark | vsp | .dark | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(vinpay)/globals.css:709 | --border-secondary | #171717 | dark | vsp | .dark | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(vinpay)/globals.css:710 | --border-brand | #121212 | dark | vsp | .dark | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(vinpay)/globals.css:711 | --inverse | #ffffff | dark | vsp | .dark | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(vinpay)/globals.css:712 | --inverse-foreground | #080808 | dark | vsp | .dark | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(vinpay)/globals.css:713 | --on-surface | #080808 | dark | vsp | .dark | 7 / 0 / 0 | 1 / 6 / 0 |
| app/(vinpay)/globals.css:714 | --background-muted | #121212 | dark | vsp | .dark | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:715 | --overlay-evaluated | rgba(30, 30, 30, 0.6) | dark | vsp | .dark | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(vinpay)/globals.css:716 | --hero-base | linear-gradient(162deg, #000000 0%, #121212 40%, #262626 70%) | dark | vsp | .dark | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:731 | --background | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:732 | --foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:733 | --card | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(vinpay)/globals.css:734 | --card-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(vinpay)/globals.css:735 | --popover | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(vinpay)/globals.css:736 | --popover-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(vinpay)/globals.css:738 | --primary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:739 | --primary-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(vinpay)/globals.css:740 | --secondary | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:741 | --secondary-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:742 | --sub-primary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(vinpay)/globals.css:743 | --muted | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(vinpay)/globals.css:744 | --muted-foreground | #828b8c | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(vinpay)/globals.css:745 | --accent | #edfafb | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(vinpay)/globals.css:746 | --accent-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 6 / 10 |
| app/(vinpay)/globals.css:748 | --destructive | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 22 / 0 / 0 | 0 / 16 / 12 |
| app/(vinpay)/globals.css:749 | --danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 31 / 5 / 9 | 40 / 45 / 13 |
| app/(vinpay)/globals.css:750 | --danger-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 0 / 0 | 4 / 2 / 0 |
| app/(vinpay)/globals.css:751 | --success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 29 / 8 / 2 | 53 / 6 / 3 |
| app/(vinpay)/globals.css:752 | --success-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:753 | --warning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 20 / 1 / 0 | 15 / 2 / 0 |
| app/(vinpay)/globals.css:754 | --warning-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:755 | --info | #2b7fff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 1 / 1 | 9 / 0 / 0 |
| app/(vinpay)/globals.css:756 | --info-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:757 | --brand-secondary | #00dda3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(vinpay)/globals.css:758 | --foreground-secondary | #262626 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:760 | --border | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:761 | --border-bold | #d0d9d9 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(vinpay)/globals.css:762 | --input | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(vinpay)/globals.css:763 | --ring | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:765 | --disabled-fg | #a1aaab | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:766 | --disabled-bg | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:767 | --disabled-border | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(vinpay)/globals.css:769 | --card-accent | #edfafb | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:770 | --card-accent-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:772 | --overlay | rgba(38, 38, 38, 0.6) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(vinpay)/globals.css:773 | --toast | #262626 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(vinpay)/globals.css:774 | --island | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:775 | --search | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(vinpay)/globals.css:776 | --btn-secondary-bg | rgba(10, 10, 10, 0.05) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:778 | --sidebar | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:779 | --sidebar-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 8 |
| app/(vinpay)/globals.css:780 | --sidebar-primary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:781 | --sidebar-primary-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:782 | --sidebar-accent | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(vinpay)/globals.css:783 | --sidebar-accent-foreground | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 16 |
| app/(vinpay)/globals.css:784 | --sidebar-border | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(vinpay)/globals.css:785 | --sidebar-ring | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(vinpay)/globals.css:787 | --foreground-tertiary | #828b8c | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(vinpay)/globals.css:788 | --foreground-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:789 | --foreground-info | #155dfc | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 10 / 0 / 4 | 9 / 21 / 0 |
| app/(vinpay)/globals.css:790 | --foreground-warning | #8b6f1d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(vinpay)/globals.css:791 | --foreground-danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 15 / 0 / 1 | 40 / 61 / 1 |
| app/(vinpay)/globals.css:792 | --foreground-success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(vinpay)/globals.css:793 | --tertiary | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(vinpay)/globals.css:794 | --brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:795 | --brand-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:796 | --brand-pressed | #1d858b | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(vinpay)/globals.css:797 | --brand-subtle | #edfafb | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(vinpay)/globals.css:798 | --info-subtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 0 / 0 | 9 / 10 / 0 |
| app/(vinpay)/globals.css:799 | --warning-subtle | #fbf8ed | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(vinpay)/globals.css:800 | --danger-subtle | #fbf2ee | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 9 / 2 / 0 | 5 / 19 / 2 |
| app/(vinpay)/globals.css:801 | --success-subtle | #eefbf2 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(vinpay)/globals.css:802 | --border-secondary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(vinpay)/globals.css:803 | --border-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(vinpay)/globals.css:804 | --inverse | #080808 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(vinpay)/globals.css:805 | --inverse-foreground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(vinpay)/globals.css:806 | --on-surface | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 7 / 0 / 0 | 1 / 6 / 0 |
| app/(vinpay)/globals.css:807 | --background-muted | #fdfdfd | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:808 | --overlay-evaluated | rgba(255, 255, 255, 0.6) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(vinpay)/globals.css:809 | --hero-base | linear-gradient(162deg, #04191b 0%, #0e4043 30%, #1d858b 56%, #6cdae0 72%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:811 | --tier-1-bg | linear-gradient(135deg, #eefbf2 0%, #afeebd 100%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:811 | --tier-1-fg | #0e4317 | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:812 | --tier-2-bg | linear-gradient(135deg, #6bdf87 0%, #1d8b31 100%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:812 | --tier-2-fg | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:813 | --tier-3-bg | linear-gradient(135deg, #4ed2d9 0%, #1d858b 100%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:813 | --tier-3-fg | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:814 | --tier-4-bg | linear-gradient(135deg, #1d858b 0%, #04191b 70%) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:814 | --tier-4-fg | #ffffff | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:820 | --btn-border-color | rgba(0, 0, 0, 0.13) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:821 | --btn-shadow | 0 1px 1px -0.5px rgba(0, 0, 0, 0.03), inset 0 3px 3px 0 rgba(255, 255, 255, 0.12) | brand-gsm | gsm | [data-brand="gsm"], .dark [data-brand="gsm"], .dark[data-brand="gsm"] | 1 / 4 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:939 | --reserve-hero-start | var(--brand-subtle) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:940 | --reserve-hero-end | var(--background) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:941 | --reserve-disabled-bg | var(--disabled-bg) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:946 | --reserve-hero-start | #e2fdfd | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:947 | --reserve-hero-end | #fffdf9 | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:948 | --reserve-disabled-bg | #f2f2f4 | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:953 | --earn-hero-start | var(--tertiary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:954 | --earn-hero-middle | var(--secondary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:955 | --earn-chart-bg | var(--secondary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:958 | --earn-benefits-outline | color-mix(in srgb, var(--foreground) 15%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:959 | --earn-chart-shadow | 0 2px 1.5px -.5px color-mix(in srgb, var(--foreground) 3%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:960 | --earn-benefits-shadow | 0 10px 40px color-mix(in srgb, var(--foreground) 5%, transparent), 0 5px 12.71px color-mix(in srgb, var(--foreground) 8%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:963 | --earn-hero-start | #7fd7b6 | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:964 | --earn-hero-middle | #dbf7eb | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:965 | --earn-chart-bg | rgba(237, 250, 251, .7) | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1019 | --background | #103f43 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1020 | --background-muted | #1a5153 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1021 | --secondary | #20585a | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1022 | --foreground | #fff2d5 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1023 | --foreground-secondary | #b8d5cd | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1024 | --foreground-tertiary | #8eb8b0 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(vinpay)/globals.css:1025 | --brand | #ffbd64 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1026 | --foreground-brand | #ffd181 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1027 | --brand-foreground | #362d22 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1028 | --btn-secondary-bg | #20585a | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:1029 | --brand-secondary | #ffcf82 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(vinpay)/globals.css:1030 | --border | #407674 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:1031 | --border-border | #407674 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1032 | --ring | #ffd181 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:1033 | --disabled-bg | #285457 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:1034 | --disabled-fg | #a3c6c0 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:1035 | --success-subtle | #d1edc9 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(vinpay)/globals.css:1036 | --foreground-success | #c7f0ae | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(vinpay)/globals.css:1037 | --warning-subtle | #fce5b1 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(vinpay)/globals.css:1038 | --foreground-warning | #ffcf82 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(vinpay)/globals.css:1039 | --nl-coral | #ff876e | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1040 | --nl-coral-shade | #b64d43 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1041 | --nl-gold-shade | #9c612e | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1042 | --nl-cream | #fff2d5 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1043 | --nl-ink | #153d3e | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1044 | --nl-jade | #70c6a9 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1045 | --nl-night | #092c32 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1046 | --nl-tile-a | #ccebd3 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1047 | --nl-tile-b | #ffe2a8 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1048 | --nl-tile-c | #d5e8ed | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1049 | --nl-tile-d | #f9c9bb | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1050 | --nl-tile-e | #e7d9f1 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1051 | --festival-paper | var(--background) | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 14 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1052 | --festival-paper-translucent | #103f43f0 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 17 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1053 | --festival-frost | #20585aef | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1054 | --festival-veil | #103f4300 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1055 | --festival-ink-inverse | var(--foreground) | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1056 | --festival-shade | #07292e | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1057 | --festival-gold | var(--foreground-brand) | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 33 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1058 | --festival-jade | var(--nl-jade) | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 36 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1059 | --festival-coral-light | var(--nl-coral) | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1060 | --festival-stage-scrim | #031d2766 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 15 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1061 | --festival-shell | #062c31 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1062 | --festival-surround | #072b31 | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1063 | --festival-shadow | 0 8px 32px var(--festival-stage-scrim) | dark | vsp | .dark [data-festival="2027"][data-tet-visual="night"], [data-festival="2027"][data-tet-visual="night"] | 11 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1070 | --background | #fffdf8 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1071 | --background-muted | #ffffff | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1072 | --foreground | #30372f | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1073 | --foreground-secondary | #687062 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1074 | --foreground-tertiary | #858b7e | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(vinpay)/globals.css:1075 | --secondary | #f1f1e9 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1076 | --brand | #ffd25a | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1077 | --brand-foreground | #30372f | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1078 | --foreground-brand | #6a5017 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1079 | --brand-secondary | #f8e7ad | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(vinpay)/globals.css:1080 | --btn-secondary-bg | #f1f1e9 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:1081 | --border | #e4e6da | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:1082 | --border-border | #e4e6da | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1083 | --ring | #557d49 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:1084 | --disabled-bg | #eaece3 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:1085 | --disabled-fg | #747c6d | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:1086 | --foreground-success | #416c3c | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 30 / 1 / 1 | 60 / 20 / 0 |
| app/(vinpay)/globals.css:1087 | --success-subtle | #e4efd9 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 16 / 2 / 0 | 7 / 16 / 0 |
| app/(vinpay)/globals.css:1088 | --warning-subtle | #fff1c8 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 24 / 0 / 0 | 9 / 12 / 0 |
| app/(vinpay)/globals.css:1089 | --foreground-warning | #705315 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 51 / 0 / 0 | 14 / 9 / 1 |
| app/(vinpay)/globals.css:1090 | --cf-meadow | #e7efdd | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1091 | --cf-hero | #fff0c1 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1092 | --cf-sun | #f9d367 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1093 | --cf-coral | #df765c | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1094 | --cf-tile-a | #e8f1d9 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1095 | --cf-tile-b | #fff1cb | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1096 | --cf-tile-c | #e3f0ed | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1097 | --cf-tile-d | #f9e6dd | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1098 | --cf-tile-e | #efe8f4 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1099 | --cf-shadow | #36422c12 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1100 | --festival-paper | var(--background) | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 14 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1101 | --festival-paper-translucent | #fffdf8f5 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 17 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1102 | --festival-frost | #fffffff0 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1103 | --festival-veil | #fffdf800 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1104 | --festival-ink-inverse | var(--foreground) | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1105 | --festival-shade | #4f5b41 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1106 | --festival-gold | var(--brand) | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 33 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1107 | --festival-jade | #557d49 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 36 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1108 | --festival-coral-light | var(--cf-coral) | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1109 | --festival-stage-scrim | #36422c20 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 15 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1110 | --festival-shell | #e1e5d7 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1111 | --festival-surround | #eef1e8 | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1112 | --festival-shadow | 0 6px 24px var(--cf-shadow) | dark | vsp | .dark [data-festival="2027"][data-tet-family="friendly"], [data-festival="2027"][data-tet-family="friendly"] | 11 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1118 | --op-depth | #b69535 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1119 | --op-surface | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1120 | --op-halo | #fff1b6 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1121 | --op-path | #e1ead9 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1122 | --op-island-top | #c9eab7 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1123 | --op-island-side | #82b885 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1124 | --op-sky | #f0edff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1125 | --op-stage-depth | #c1c7bc | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1126 | --op-shadow | #47513b1f | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual], [data-tet-family="friendly"][data-tet-visual] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1130 | --background | #fffefa | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1131 | --background-muted | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1132 | --secondary | #f3f4ee | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1133 | --brand | #ffdc5c | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1134 | --brand-foreground | #292f28 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1135 | --foreground | #292f28 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1136 | --foreground-secondary | #65705f | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1137 | --foreground-brand | #756020 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1138 | --cf-hero | #fffefa | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1139 | --festival-surround | #eeeee7 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1140 | --festival-shell | #dedfd5 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1144 | --background | #fcfefa | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1145 | --background-muted | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1146 | --secondary | #edf3e8 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1147 | --brand | #88d946 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1148 | --brand-foreground | #234b1b | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1149 | --foreground | #2e3e29 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1150 | --foreground-secondary | #63775b | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1151 | --foreground-brand | #477c2b | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1152 | --op-depth | #55992f | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1153 | --op-halo | #e7f5da | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1154 | --cf-hero | #fcfefa | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1155 | --cf-meadow | #e9f4e0 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1156 | --cf-tile-a | #d9f0bd | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1157 | --cf-tile-b | #fff0b3 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1158 | --cf-tile-c | #d4eeea | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1159 | --cf-tile-d | #fbd9cd | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1160 | --cf-tile-e | #e9dcf4 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1161 | --festival-surround | #edf3e9 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1162 | --festival-shell | #d3e2c7 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1166 | --background | #f5f2ff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1167 | --background-muted | #fffeff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1168 | --secondary | #e9e4f5 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1169 | --brand | #ffd37b | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1170 | --brand-foreground | #463747 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1171 | --foreground | #463747 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1172 | --foreground-secondary | #756b81 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1173 | --foreground-brand | #795a30 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1174 | --cf-hero | #f5f2ff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1175 | --op-depth | #bf9350 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1176 | --op-halo | #e7ddf6 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1177 | --op-path | #d6e3ca | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1178 | --op-shadow | #62527724 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1179 | --cf-shadow | #62527717 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1180 | --cf-meadow | #e2eed7 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1181 | --festival-surround | #e9e5f3 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1182 | --festival-shell | #d9d0e8 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="island"], [data-tet-family="friendly"][data-tet-visual="island"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1188 | --kr-hero | #c6c2af | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1189 | --kr-slot | #aeab99 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1190 | --kr-slot-bottom | #d0cbb9 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1191 | --kr-panel | #fafafa | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1192 | --kr-blue | #0089bb | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1193 | --background | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1194 | --cf-hero | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1195 | --foreground | #171717 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1196 | --foreground-secondary | #8a8a8a | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1197 | --secondary | #f4f4f4 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1198 | --brand | #ffdf00 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="kakao"], [data-tet-family="friendly"][data-tet-visual="kakao"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1202 | --background | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1203 | --cf-hero | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1204 | --foreground | #4b4b4b | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1205 | --foreground-secondary | #afafaf | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1206 | --brand | #58cc02 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1207 | --brand-foreground | #ffffff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1208 | --foreground-brand | #58a700 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1209 | --op-depth | #58a700 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1210 | --secondary | #f7f7f7 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1211 | --border | #e5e5e5 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(vinpay)/globals.css:1212 | --dk-lock | #e5e5e5 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1213 | --dk-lock-side | #bcbcbc | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1214 | --dk-lock-icon | #b0b0b0 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1215 | --dk-blue | #1cb0f6 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1216 | --dk-orange | #ff9600 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1217 | --dk-cyan | #00b9de | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1218 | --dk-pink | #ef83cf | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1219 | --dk-purple | #c77aff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1220 | --dk-ring | #e5c2ff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1221 | --dk-gold | #ffc800 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1222 | --dk-red | #ff4b4b | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1223 | --dk-selected | #e0f7ff | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1224 | --dk-crest | #ffb832 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1225 | --dk-crest-side | #bc7929 | dark | vsp | .dark [data-tet-family="friendly"][data-tet-visual="path"], [data-tet-family="friendly"][data-tet-visual="path"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1230 | --background | #ffffff | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1231 | --background-muted | #ffffff | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1232 | --foreground | #242927 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1233 | --foreground-secondary | #818681 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1234 | --secondary | #f3f4f0 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1235 | --tertiary | #e2e5de | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(vinpay)/globals.css:1236 | --brand | #ffdb42 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1237 | --brand-foreground | #242927 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1238 | --foreground-brand | #cc4735 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1239 | --btn-secondary-bg | #f3f4f0 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:1241 | --btn-shadow | none | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1 / 4 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1244 | --ring | #325c4c | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(vinpay)/globals.css:1245 | --overlay | #24292766 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(vinpay)/globals.css:1246 | --disabled-bg | #e9ebe5 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(vinpay)/globals.css:1247 | --disabled-fg | #949a93 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(vinpay)/globals.css:1248 | --ct-surround | #e8ebe5 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1249 | --ct-white | #ffffff | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1250 | --ct-board | #f3f4f0 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 26 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1251 | --ct-board-side | #e1e4db | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 19 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1252 | --ct-tile-shadow | #c7d0bc | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1253 | --ct-shadow | #24292712 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1254 | --ct-depth | #d6b12d | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1255 | --ct-green | #396850 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 34 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1256 | --ct-green-soft | #e5eddb | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 25 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1257 | --ct-yellow | #ffdb42 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 20 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1258 | --ct-tile-a | #e2ebd5 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1259 | --ct-tile-b | #fff1ba | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1260 | --ct-tile-c | #dceae6 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1261 | --ct-tile-d | #fbe0d8 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1262 | --ct-tile-e | #eee3ec | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1263 | --ct-art-leaf | #5c9064 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1264 | --ct-art-leaf-dark | #35604a | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1265 | --ct-art-red | #e45a43 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1266 | --ct-art-red-dark | #bb3f30 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1267 | --ct-art-pink | #efb6a8 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1268 | --ct-art-pink-dark | #cb8d82 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1269 | --ct-art-gold | #dcb635 | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1270 | --ct-art-paper | #fff3ce | dark | vsp | .dark [data-tet-prototype="courtyard"], [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1274 | --ct-home-hero | #ffeb99 | light | vsp | [data-tet-prototype="courtyard"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1275 | --ct-home-hero-side | #e0c76c | light | vsp | [data-tet-prototype="courtyard"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1276 | --ct-home-hero-ink | #3c412f | light | vsp | [data-tet-prototype="courtyard"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1277 | --ct-home-hero-soft | #fff3c2 | light | vsp | [data-tet-prototype="courtyard"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1278 | --ct-home-lilac | #e9e3f5 | light | vsp | [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1279 | --ct-home-mint | #dcebdc | light | vsp | [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1280 | --ct-home-peach | #f8e0d4 | light | vsp | [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1281 | --ct-home-blue | #dce9f2 | light | vsp | [data-tet-prototype="courtyard"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1287 | --background | #eff3d9 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(vinpay)/globals.css:1288 | --background-muted | #fffdf0 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(vinpay)/globals.css:1289 | --foreground | #35492e | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(vinpay)/globals.css:1290 | --foreground-secondary | #7e8c65 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(vinpay)/globals.css:1291 | --secondary | #e4eacb | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(vinpay)/globals.css:1292 | --tertiary | #ccd6ae | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(vinpay)/globals.css:1293 | --brand | #ffd35a | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(vinpay)/globals.css:1294 | --brand-foreground | #624324 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(vinpay)/globals.css:1295 | --foreground-brand | #c95e3b | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(vinpay)/globals.css:1296 | --btn-secondary-bg | #fffdf0 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(vinpay)/globals.css:1298 | --ct-white | #fffdf0 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1299 | --ct-board | #c1d1a1 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 26 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1300 | --ct-board-side | #91a777 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 19 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1301 | --ct-tile-shadow | #96aa7b | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1302 | --ct-depth | #be9137 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1303 | --ct-green | #547b3b | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 34 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1304 | --ct-green-soft | #dcebc6 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 25 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1305 | --ct-yellow | #ffcf59 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 20 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1306 | --ct-tile-a | #d7e6b9 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1307 | --ct-tile-b | #ffe9a7 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1308 | --ct-tile-c | #cbe1d7 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1309 | --ct-tile-d | #f8d3bc | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1310 | --ct-tile-e | #e4d6e9 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1311 | --aw-cream | #fff3d5 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 18 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1312 | --aw-white | #fffdf3 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1313 | --aw-red | #e86e4a | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1314 | --aw-red-dark | #b64e36 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1315 | --aw-gold | #ffce59 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1316 | --aw-gold-deep | #e7ac40 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1317 | --aw-leaf | #6e9b61 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1318 | --aw-leaf-dark | #3a6951 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1319 | --aw-pink | #f3bdac | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1320 | --aw-ink | #344432 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1321 | --aw-wood | #aa7954 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1322 | --aw-grass | #c8d99a | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1323 | --aw-ground | #e5edc8 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1324 | --aw-sky | #e5edc8 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1325 | --aw-blue | #a3c8c0 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1326 | --aw-roof | #d56845 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1327 | --aw-stone | #f1dcb2 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1328 | --aw-lilac | #c8b7d7 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1329 | --aw-panel | #fffdf0f5 | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1330 | --aw-panel-soft | #fffdf0cc | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1331 | --aw-shadow | #5b71352b | dark | vsp | .dark [data-tet-prototype="courtyard"][data-world="alipay"], [data-tet-prototype="courtyard"][data-world="alipay"] | 22 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1334 | --aw-grass | #b6d78c | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1335 | --aw-ground | #e0edbe | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1336 | --aw-sky | #d9eef1 | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1337 | --aw-leaf | #60994e | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1338 | --aw-roof | #d95e3e | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1341 | --ty-sky | #e4f1ef | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1342 | --ty-air | #fff8e4 | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1343 | --ty-panel | #fffdf2 | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 50 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1344 | --ty-edge | #d7dfbf | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 63 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1345 | --ty-button-edge | #c79939 | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 18 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1346 | --ty-dim | #edf3dcbb | light | vsp | [data-tet-prototype="courtyard"][data-world="alipay"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1349 | --vinclub-cta-bg | color-mix(in srgb,var(--color-grey-1000) 82%,var(--color-yellow-950)) | light | vsp | :root | 15 / 3 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1349 | --vinclub-cta-fg | var(--color-orange-200) | light | vsp | :root | 17 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1351 | --vinclub-wine-red | #9e0025 | light | vsp | :root | 6 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1351 | --vinclub-primary-gold | #d9b06f | light | vsp | :root | 20 / 103 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1351 | --vinclub-deep-ocean | #0a1d36 | light | vsp | :root | 1 / 2 / 0 | 0 / 0 / 0 |
| app/(vinpay)/globals.css:1351 | --vinclub-key-black | #292728 | light | vsp | :root | 6 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:13 | --vsp-colors-foregroundPrimary | #080808 | light | vsp | :root, [data-theme="light"] | 8 / 2 / 26 | — |
| app/dls-bridge.css:14 | --vsp-colors-foregroundSecondary | #262626 | light | vsp | :root, [data-theme="light"] | 2 / 2 / 11 | — |
| app/dls-bridge.css:15 | --vsp-colors-foregroundTertiary | #737373 | light | vsp | :root, [data-theme="light"] | 5 / 1 / 5 | — |
| app/dls-bridge.css:16 | --vsp-colors-foregroundInverse | #ffffff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:17 | --vsp-colors-foregroundBrand | #080808 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:18 | --vsp-colors-foregroundBrandSecondary | #00b182 | light | vsp | :root, [data-theme="light"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:19 | --vsp-colors-foregroundInfo | #1e3a8a | light | vsp | :root, [data-theme="light"] | 1 / 0 / 9 | — |
| app/dls-bridge.css:20 | --vsp-colors-foregroundWarning | #77520e | light | vsp | :root, [data-theme="light"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:21 | --vsp-colors-foregroundDanger | #9b231b | light | vsp | :root, [data-theme="light"] | 1 / 2 / 2 | — |
| app/dls-bridge.css:22 | --vsp-colors-foregroundSuccess | #296b4d | light | vsp | :root, [data-theme="light"] | 3 / 0 / 3 | — |
| app/dls-bridge.css:23 | --vsp-colors-foregroundWhite | #ffffff | light | vsp | :root, [data-theme="light"] | 95 / 0 / 6 | — |
| app/dls-bridge.css:24 | --vsp-colors-foregroundBlack | #080808 | light | vsp | :root, [data-theme="light"] | 114 / 0 / 0 | — |
| app/dls-bridge.css:25 | --vsp-colors-backgroundSurfacePrimary | #ffffff | light | vsp | :root, [data-theme="light"] | 5 / 0 / 19 | — |
| app/dls-bridge.css:26 | --vsp-colors-backgroundSurfacePrimaryMuted | #fdfdfd | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:27 | --vsp-colors-backgroundSurfacePrimraryEvaluated | #ffffff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:28 | --vsp-colors-backgroundSurfaceSubPrimary | #fafafa | light | vsp | :root, [data-theme="light"] | 5 / 1 / 6 | — |
| app/dls-bridge.css:29 | --vsp-colors-backgroundSurfaceSecondary | #f3f3f3 | light | vsp | :root, [data-theme="light"] | 18 / 0 / 5 | — |
| app/dls-bridge.css:30 | --vsp-colors-backgroundSurfaceTertiary | #e5e5e5 | light | vsp | :root, [data-theme="light"] | 5 / 0 / 4 | — |
| app/dls-bridge.css:31 | --vsp-colors-backgroundContextualBrand | #1f1f1f | light | vsp | :root, [data-theme="light"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:32 | --vsp-colors-backgroundContextualBrandSubtle | #1f1f1f0d | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:33 | --vsp-colors-backgroundContextualBrandSecondary | #00b182 | light | vsp | :root, [data-theme="light"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:34 | --vsp-colors-backgroundContextualBrandSsecondarySubtle | #00b1820d | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:35 | --vsp-colors-backgroundContextualBrandPressed | #121212 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:36 | --vsp-colors-backgroundContextualInfo | #2b7fff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:37 | --vsp-colors-backgroundContextualInfoPressed | #155dfc | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:38 | --vsp-colors-backgroundContextualWarning | #f59e0b | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:39 | --vsp-colors-backgroundContextualDanger | #9b231b | light | vsp | :root, [data-theme="light"] | 2 / 0 / 2 | — |
| app/dls-bridge.css:40 | --vsp-colors-backgroundContextualSuccess | #296b4d | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:41 | --vsp-colors-backgroundContextualBrandSubtleAlt | #fafafa | light | vsp | :root, [data-theme="light"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:42 | --vsp-colors-backgroundContextualInfoSubtle | #eff6ff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:43 | --vsp-colors-backgroundContextualWarningSubtle | #fff4dd | light | vsp | :root, [data-theme="light"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:44 | --vsp-colors-backgroundContextualDangerSubtle | #fff2ec | light | vsp | :root, [data-theme="light"] | 1 / 0 / 5 | — |
| app/dls-bridge.css:45 | --vsp-colors-backgroundContextualSuccessSubtle | #f1f8ea | light | vsp | :root, [data-theme="light"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:46 | --vsp-colors-backgroundContextualInverse | #080808 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:47 | --vsp-colors-backgroundContextualWhite | #ffffff | light | vsp | :root, [data-theme="light"] | 199 / 0 / 1 | — |
| app/dls-bridge.css:48 | --vsp-colors-backgroundContextualBlack | #080808 | light | vsp | :root, [data-theme="light"] | 188 / 0 / 0 | — |
| app/dls-bridge.css:49 | --vsp-colors-backgroundContextualOverlay | #26262699 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:50 | --vsp-colors-backgroundContextualOverlayEvaluated | #ffffff99 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:51 | --vsp-colors-backgroundContextualOverlayBtn | #0a0a0a0d | light | vsp | :root, [data-theme="light"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:52 | --vsp-colors-borderBoldPrimary | #a1a1a1 | light | vsp | :root, [data-theme="light"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:53 | --vsp-colors-borderPrimary | #e5e5e5 | light | vsp | :root, [data-theme="light"] | 5 / 0 / 10 | — |
| app/dls-bridge.css:54 | --vsp-colors-borderSecondary | #f5f5f5 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:55 | --vsp-colors-borderTertiary | #fafafa | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:56 | --vsp-colors-borderOnsurface | #ffffff | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:57 | --vsp-colors-borderBrand | #121212 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:58 | --vsp-colors-borderBrandSecondary | #00b182 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:59 | --vsp-colors-borderInfo | #06b6d4 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:60 | --vsp-colors-borderWarning | #eab308 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:61 | --vsp-colors-borderDanger | #9b231b | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:62 | --vsp-colors-borderSuccess | #296b4d | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:63 | --vsp-colors-decorForegroundLime | #84cc16 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:64 | --vsp-colors-decorForegroundIndigo | #6366f1 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:65 | --vsp-colors-decorForegroundRose | #f43f5e | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:66 | --vsp-colors-decorForegroundCyan | #06b6d4 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:67 | --vsp-colors-decorForegroundGreen | #00dda3 | light | vsp | :root, [data-theme="light"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:68 | --vsp-colors-decorForegroundPurple | #a855f7 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:69 | --vsp-colors-decorForegroundOrange | #f97316 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:70 | --vsp-colors-decorForegroundTeal | #14b8a6 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:71 | --vsp-colors-decorForegroundYellow | #eab308 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:72 | --vsp-colors-decorForegroundFuchsia | #d946ef | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:73 | --vsp-colors-decorForegroundBlue | #2b7fff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:74 | --vsp-colors-decorBackgroundLimeSubtle | #f7fee7 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:75 | --vsp-colors-decorBackgroundIndigoSubtle | #eef2ff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:76 | --vsp-colors-decorBackgroundRoseSubtle | #fff1f2 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:77 | --vsp-colors-decorBackgroundCyanSubtle | #ecfeff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:78 | --vsp-colors-decorBackgroundGreenSubtle | #e5fcf6 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:79 | --vsp-colors-decorBackgroundPurpleSubtle | #eef2ff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:80 | --vsp-colors-decorBackgroundOrangeSubtle | #fff7ed | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:81 | --vsp-colors-decorBackgroundTealSubtle | #f0fdfa | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:82 | --vsp-colors-decorBackgroundYellowSubtle | #fefce8 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:83 | --vsp-colors-decorBackgroundFuchsiaSubtle | #fdf4ff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:84 | --vsp-colors-decorBackgroundBlueSubtle | #eff6ff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:85 | --vsp-colors-decorBackgroundBlueSubtle2 | #ecfeff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:86 | --vsp-colors-disabledForeground | #a1a1a1 | light | vsp | :root, [data-theme="light"] | 1 / 1 / 5 | — |
| app/dls-bridge.css:87 | --vsp-colors-disabledBackground | #e5e5e5 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:88 | --vsp-colors-disabledBorder | #f5f5f5 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:89 | --vsp-colors-componentBackgroundToast | #262626 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:90 | --vsp-colors-componentBackgroundIsland | #ffffff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:91 | --vsp-colors-componentBackgroundSearch | #f3f3f3 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:92 | --vsp-colors-componentBackgroundSecondaryBtn | #0a0a0a0d | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:93 | --vsp-colors-componentBackgroundMaskerTop | #ffffff00 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:94 | --vsp-colors-componentBackgroundMaskerBot | #ffffff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:95 | --vsp-colors-buttonPrimaryDropShadowColor | #00000000 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:96 | --vsp-colors-buttonPrimaryInnerShadowColor | #00000000 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:97 | --vsp-colors-buttonPrimaryBorderColor | #00000000 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:98 | --vsp-colors-buttonSecondaryBorderColor | #00000000 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:99 | --vsp-colors-backgroundContextualProgressActive | #376052 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:100 | --vsp-colors-backgroundContextualOverlayStrong | #080808cc | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:101 | --vsp-colors-backgroundContextualGlass | #ffffff29 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:102 | --vsp-colors-borderGlass | #ffffff59 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:103 | --vsp-colors-foregroundNative | #080808 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:104 | --vsp-colors-foregroundOnBrand | #ffffff | light | vsp | :root, [data-theme="light"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:105 | --vsp-colors-foregroundSuccessOnInverse | #00b182 | light | vsp | :root, [data-theme="light"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:106 | --vsp-colors-foregroundCaret | #edbb62 | light | vsp | :root, [data-theme="light"] | 7 / 4 / 3 | — |
| app/dls-bridge.css:107 | --vsp-colors-borderFocusRing | #080808 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 14 | — |
| app/dls-bridge.css:108 | --vsp-colors-borderDangerSubtle | #f9b2bf | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:109 | --vsp-colors-foregroundPlaceholder | #737373 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 6 | — |
| app/dls-bridge.css:110 | --vsp-colors-foregroundHint | #737373 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:111 | --vsp-colors-buttonSecondaryBackground | #0a0a0a0d | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:112 | --vsp-colors-buttonSecondaryForeground | #080808 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:113 | --vsp-colors-buttonSecondaryOutline | #e5e5e5 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:114 | --vsp-colors-buttonPrimaryBackground | #edbb62 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 7 | — |
| app/dls-bridge.css:115 | --vsp-colors-buttonPrimaryForeground | #2b2118 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:116 | --vsp-colors-foregroundAmountTotal | #1e3a8a | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:117 | --vsp-colors-headerPaymentBackground | #100f0c | light | vsp | :root, [data-theme="light"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:118 | --vsp-colors-headerPaymentForeground | #ffffff | light | vsp | :root, [data-theme="light"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:119 | --vsp-colors-headerPaymentShaderA | #100f0c | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:120 | --vsp-colors-headerPaymentShaderB | #2c2418 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:121 | --vsp-colors-headerPaymentShaderC | #080807 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:122 | --vsp-colors-headerPaymentShaderD | #54452a | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:123 | --vsp-colors-headerPaymentFoil | #c9a45c | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:124 | --vsp-colors-cardReceiveShaderA | #14100a | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:125 | --vsp-colors-cardReceiveShaderB | #5c4419 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:126 | --vsp-colors-cardReceiveShaderC | #0b0906 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:127 | --vsp-colors-cardReceiveShaderD | #c99636 | light | vsp | :root, [data-theme="light"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:128 | --vsp-colors-bankCardAccentTechcombank | #ed1c24 | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:129 | --vsp-colors-bankCardAccentVietcombank | #00854a | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:130 | --vsp-colors-bankCardAccentBidv | #d4a42b | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:131 | --vsp-colors-bankCardAccentVietinbank | #006bad | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:132 | --vsp-colors-bankCardAccentMb | #e21f3d | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:133 | --vsp-colors-bankCardAccentLpbank | #f7941d | light | vsp | :root, [data-theme="light"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:466 | --vsp-colors-foregroundPrimary | #ececec | dark | vsp | .dark, [data-theme="dark"] | 8 / 2 / 26 | — |
| app/dls-bridge.css:467 | --vsp-colors-foregroundSecondary | #c4c4c4 | dark | vsp | .dark, [data-theme="dark"] | 2 / 2 / 11 | — |
| app/dls-bridge.css:468 | --vsp-colors-foregroundTertiary | #a1a1a1 | dark | vsp | .dark, [data-theme="dark"] | 5 / 1 / 5 | — |
| app/dls-bridge.css:469 | --vsp-colors-foregroundInverse | #080808 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:470 | --vsp-colors-foregroundBrand | #fdfdfd | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:471 | --vsp-colors-foregroundBrandSecondary | #00dda3 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:472 | --vsp-colors-foregroundInfo | #60a5fa | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 9 | — |
| app/dls-bridge.css:473 | --vsp-colors-foregroundWarning | #e4cf9a | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:474 | --vsp-colors-foregroundDanger | #f4b4a4 | dark | vsp | .dark, [data-theme="dark"] | 1 / 2 / 2 | — |
| app/dls-bridge.css:475 | --vsp-colors-foregroundSuccess | #b3d8a9 | dark | vsp | .dark, [data-theme="dark"] | 3 / 0 / 3 | — |
| app/dls-bridge.css:476 | --vsp-colors-foregroundWhite | #ffffff | dark | vsp | .dark, [data-theme="dark"] | 95 / 0 / 6 | — |
| app/dls-bridge.css:477 | --vsp-colors-foregroundBlack | #080808 | dark | vsp | .dark, [data-theme="dark"] | 114 / 0 / 0 | — |
| app/dls-bridge.css:478 | --vsp-colors-backgroundSurfacePrimary | #0f0f0f | dark | vsp | .dark, [data-theme="dark"] | 5 / 0 / 19 | — |
| app/dls-bridge.css:479 | --vsp-colors-backgroundSurfacePrimaryMuted | #121212 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:480 | --vsp-colors-backgroundSurfacePrimraryEvaluated | #171717 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:481 | --vsp-colors-backgroundSurfaceSubPrimary | #1c1c1c | dark | vsp | .dark, [data-theme="dark"] | 5 / 1 / 6 | — |
| app/dls-bridge.css:482 | --vsp-colors-backgroundSurfaceSecondary | #262626 | dark | vsp | .dark, [data-theme="dark"] | 18 / 0 / 5 | — |
| app/dls-bridge.css:483 | --vsp-colors-backgroundSurfaceTertiary | #2e2e2e | dark | vsp | .dark, [data-theme="dark"] | 5 / 0 / 4 | — |
| app/dls-bridge.css:484 | --vsp-colors-backgroundContextualBrand | #ffffff | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:485 | --vsp-colors-backgroundContextualBrandSubtle | #fdfdfd0d | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:486 | --vsp-colors-backgroundContextualBrandSecondary | #33e4b5 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:487 | --vsp-colors-backgroundContextualBrandSsecondarySubtle | #33e4b50d | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:488 | --vsp-colors-backgroundContextualBrandPressed | #fdfdfd | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:489 | --vsp-colors-backgroundContextualInfo | #4c94f8 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:490 | --vsp-colors-backgroundContextualInfoPressed | #2b7fff | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:491 | --vsp-colors-backgroundContextualWarning | #fbbf24 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:492 | --vsp-colors-backgroundContextualDanger | #f4b4a4 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 2 | — |
| app/dls-bridge.css:493 | --vsp-colors-backgroundContextualSuccess | #b3d8a9 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:494 | --vsp-colors-backgroundContextualBrandSubtleAlt | #171717 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:495 | --vsp-colors-backgroundContextualInfoSubtle | #162456 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:496 | --vsp-colors-backgroundContextualWarningSubtle | #40311d | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:497 | --vsp-colors-backgroundContextualDangerSubtle | #49251f | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 5 | — |
| app/dls-bridge.css:498 | --vsp-colors-backgroundContextualSuccessSubtle | #253525 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:499 | --vsp-colors-backgroundContextualInverse | #ffffff | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:500 | --vsp-colors-backgroundContextualWhite | #ffffff | dark | vsp | .dark, [data-theme="dark"] | 199 / 0 / 1 | — |
| app/dls-bridge.css:501 | --vsp-colors-backgroundContextualBlack | #080808 | dark | vsp | .dark, [data-theme="dark"] | 188 / 0 / 0 | — |
| app/dls-bridge.css:502 | --vsp-colors-backgroundContextualOverlay | #00000066 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:503 | --vsp-colors-backgroundContextualOverlayEvaluated | #1e1e1e99 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:504 | --vsp-colors-backgroundContextualOverlayBtn | #ffffff1a | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:505 | --vsp-colors-borderBoldPrimary | #404040 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:506 | --vsp-colors-borderPrimary | #262626 | dark | vsp | .dark, [data-theme="dark"] | 5 / 0 / 10 | — |
| app/dls-bridge.css:507 | --vsp-colors-borderSecondary | #171717 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:508 | --vsp-colors-borderTertiary | #121212 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:509 | --vsp-colors-borderOnsurface | #080808 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:510 | --vsp-colors-borderBrand | #ffffff | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:511 | --vsp-colors-borderBrandSecondary | #33e4b5 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:512 | --vsp-colors-borderInfo | #22d3ee | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:513 | --vsp-colors-borderWarning | #facc15 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:514 | --vsp-colors-borderDanger | #f4b4a4 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:515 | --vsp-colors-borderSuccess | #b3d8a9 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:516 | --vsp-colors-decorForegroundLime | #84cc16 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:517 | --vsp-colors-decorForegroundIndigo | #6366f1 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:518 | --vsp-colors-decorForegroundRose | #f43f5e | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:519 | --vsp-colors-decorForegroundCyan | #06b6d4 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:520 | --vsp-colors-decorForegroundGreen | #00dda3 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:521 | --vsp-colors-decorForegroundPurple | #a855f7 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:522 | --vsp-colors-decorForegroundOrange | #f97316 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:523 | --vsp-colors-decorForegroundTeal | #14b8a6 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:524 | --vsp-colors-decorForegroundYellow | #eab308 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:525 | --vsp-colors-decorForegroundFuchsia | #d946ef | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:526 | --vsp-colors-decorForegroundBlue | #2b7fff | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:527 | --vsp-colors-decorBackgroundLimeSubtle | #1a2e05 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:528 | --vsp-colors-decorBackgroundIndigoSubtle | #1e1b4b | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:529 | --vsp-colors-decorBackgroundRoseSubtle | #4c0519 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:530 | --vsp-colors-decorBackgroundCyanSubtle | #053345 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:531 | --vsp-colors-decorBackgroundGreenSubtle | #001610 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:532 | --vsp-colors-decorBackgroundPurpleSubtle | #3b0764 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:533 | --vsp-colors-decorBackgroundOrangeSubtle | #431407 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:534 | --vsp-colors-decorBackgroundTealSubtle | #042f2e | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:535 | --vsp-colors-decorBackgroundYellowSubtle | #422006 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:536 | --vsp-colors-decorBackgroundFuchsiaSubtle | #4a044e | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:537 | --vsp-colors-decorBackgroundBlueSubtle | #162456 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:538 | --vsp-colors-decorBackgroundBlueSubtle2 | #162456 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:539 | --vsp-colors-disabledForeground | #737373 | dark | vsp | .dark, [data-theme="dark"] | 1 / 1 / 5 | — |
| app/dls-bridge.css:540 | --vsp-colors-disabledBackground | #525252 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:541 | --vsp-colors-disabledBorder | #343434 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:542 | --vsp-colors-componentBackgroundToast | #343434 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:543 | --vsp-colors-componentBackgroundIsland | #171717 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:544 | --vsp-colors-componentBackgroundSearch | #171717 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:545 | --vsp-colors-componentBackgroundSecondaryBtn | #ffffff1a | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:546 | --vsp-colors-componentBackgroundMaskerTop | #00000000 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:547 | --vsp-colors-componentBackgroundMaskerBot | #080808 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:548 | --vsp-colors-buttonPrimaryDropShadowColor | #ffffff00 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:549 | --vsp-colors-buttonPrimaryInnerShadowColor | #ffffff00 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:550 | --vsp-colors-buttonPrimaryBorderColor | #ffffff00 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:551 | --vsp-colors-buttonSecondaryBorderColor | #ffffff00 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:552 | --vsp-colors-backgroundContextualProgressActive | #679183 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:553 | --vsp-colors-backgroundContextualOverlayStrong | #000000cc | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:554 | --vsp-colors-backgroundContextualGlass | #ffffff1a | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:555 | --vsp-colors-borderGlass | #ffffff3d | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:556 | --vsp-colors-foregroundNative | #ececec | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:557 | --vsp-colors-foregroundOnBrand | #080808 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:558 | --vsp-colors-foregroundSuccessOnInverse | #00dda3 | dark | vsp | .dark, [data-theme="dark"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:559 | --vsp-colors-foregroundCaret | #edbb62 | dark | vsp | .dark, [data-theme="dark"] | 7 / 4 / 3 | — |
| app/dls-bridge.css:560 | --vsp-colors-borderFocusRing | #ececec | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 14 | — |
| app/dls-bridge.css:561 | --vsp-colors-borderDangerSubtle | #5e0011 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:562 | --vsp-colors-foregroundPlaceholder | #a1a1a1 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 6 | — |
| app/dls-bridge.css:563 | --vsp-colors-foregroundHint | #a1a1a1 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:564 | --vsp-colors-buttonSecondaryBackground | #ffffff1a | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:565 | --vsp-colors-buttonSecondaryForeground | #ececec | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:566 | --vsp-colors-buttonSecondaryOutline | #262626 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:567 | --vsp-colors-buttonPrimaryBackground | #edbb62 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 7 | — |
| app/dls-bridge.css:568 | --vsp-colors-buttonPrimaryForeground | #2b2118 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:569 | --vsp-colors-foregroundAmountTotal | #93b4f0 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:570 | --vsp-colors-headerPaymentBackground | #100f0c | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:571 | --vsp-colors-headerPaymentForeground | #ffffff | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:572 | --vsp-colors-headerPaymentShaderA | #100f0c | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:573 | --vsp-colors-headerPaymentShaderB | #2c2418 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:574 | --vsp-colors-headerPaymentShaderC | #080807 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:575 | --vsp-colors-headerPaymentShaderD | #54452a | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:576 | --vsp-colors-headerPaymentFoil | #c9a45c | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:577 | --vsp-colors-cardReceiveShaderA | #14100a | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:578 | --vsp-colors-cardReceiveShaderB | #5c4419 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:579 | --vsp-colors-cardReceiveShaderC | #0b0906 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:580 | --vsp-colors-cardReceiveShaderD | #c99636 | dark | vsp | .dark, [data-theme="dark"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:581 | --vsp-colors-bankCardAccentTechcombank | #ed1c24 | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:582 | --vsp-colors-bankCardAccentVietcombank | #00854a | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:583 | --vsp-colors-bankCardAccentBidv | #d4a42b | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:584 | --vsp-colors-bankCardAccentVietinbank | #006bad | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:585 | --vsp-colors-bankCardAccentMb | #e21f3d | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:586 | --vsp-colors-bankCardAccentLpbank | #f7941d | dark | vsp | .dark, [data-theme="dark"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:785 | --vsp-colors-foregroundPrimary | #080808 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 8 / 2 / 26 | — |
| app/dls-bridge.css:786 | --vsp-colors-foregroundSecondary | #262626 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 2 / 11 | — |
| app/dls-bridge.css:787 | --vsp-colors-foregroundTertiary | #828b8c | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 5 / 1 / 5 | — |
| app/dls-bridge.css:788 | --vsp-colors-foregroundInverse | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:789 | --vsp-colors-foregroundBrand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:790 | --vsp-colors-foregroundBrandSecondary | #1d858b | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:791 | --vsp-colors-foregroundInfo | #155dfc | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 9 | — |
| app/dls-bridge.css:792 | --vsp-colors-foregroundWarning | #8b6f1d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:793 | --vsp-colors-foregroundDanger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 2 / 2 | — |
| app/dls-bridge.css:794 | --vsp-colors-foregroundSuccess | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 3 / 0 / 3 | — |
| app/dls-bridge.css:795 | --vsp-colors-foregroundWhite | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 95 / 0 / 6 | — |
| app/dls-bridge.css:796 | --vsp-colors-foregroundBlack | #080808 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 114 / 0 / 0 | — |
| app/dls-bridge.css:797 | --vsp-colors-backgroundSurfacePrimary | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 5 / 0 / 19 | — |
| app/dls-bridge.css:798 | --vsp-colors-backgroundSurfacePrimaryMuted | #fdfdfd | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:799 | --vsp-colors-backgroundSurfacePrimraryEvaluated | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:800 | --vsp-colors-backgroundSurfaceSubPrimary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 5 / 1 / 6 | — |
| app/dls-bridge.css:801 | --vsp-colors-backgroundSurfaceSecondary | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 18 / 0 / 5 | — |
| app/dls-bridge.css:802 | --vsp-colors-backgroundSurfaceTertiary | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 5 / 0 / 4 | — |
| app/dls-bridge.css:803 | --vsp-colors-backgroundContextualBrand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:804 | --vsp-colors-backgroundContextualBrandSubtle | #2dccd30d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:805 | --vsp-colors-backgroundContextualBrandSecondary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:806 | --vsp-colors-backgroundContextualBrandSsecondarySubtle | #2dccd30d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:807 | --vsp-colors-backgroundContextualBrandPressed | #1d858b | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:808 | --vsp-colors-backgroundContextualInfo | #2b7fff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:809 | --vsp-colors-backgroundContextualInfoPressed | #155dfc | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:810 | --vsp-colors-backgroundContextualWarning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:811 | --vsp-colors-backgroundContextualDanger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 2 | — |
| app/dls-bridge.css:812 | --vsp-colors-backgroundContextualSuccess | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:813 | --vsp-colors-backgroundContextualBrandSubtleAlt | #edfafb | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:814 | --vsp-colors-backgroundContextualInfoSubtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:815 | --vsp-colors-backgroundContextualWarningSubtle | #fbf8ed | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:816 | --vsp-colors-backgroundContextualDangerSubtle | #fbf2ee | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 5 | — |
| app/dls-bridge.css:817 | --vsp-colors-backgroundContextualSuccessSubtle | #eefbf2 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:818 | --vsp-colors-backgroundContextualInverse | #080808 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:819 | --vsp-colors-backgroundContextualWhite | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 199 / 0 / 1 | — |
| app/dls-bridge.css:820 | --vsp-colors-backgroundContextualBlack | #080808 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 188 / 0 / 0 | — |
| app/dls-bridge.css:821 | --vsp-colors-backgroundContextualOverlay | #26262699 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:822 | --vsp-colors-backgroundContextualOverlayEvaluated | #ffffff99 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:823 | --vsp-colors-backgroundContextualOverlayBtn | #0a0a0a0d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:824 | --vsp-colors-borderBoldPrimary | #d0d9d9 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 1 | — |
| app/dls-bridge.css:825 | --vsp-colors-borderPrimary | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 5 / 0 / 10 | — |
| app/dls-bridge.css:826 | --vsp-colors-borderSecondary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:827 | --vsp-colors-borderTertiary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:828 | --vsp-colors-borderOnsurface | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:829 | --vsp-colors-borderBrand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:830 | --vsp-colors-borderBrandSecondary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:831 | --vsp-colors-borderInfo | #06b6d4 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:832 | --vsp-colors-borderWarning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:833 | --vsp-colors-borderDanger | #d3492d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:834 | --vsp-colors-borderSuccess | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:835 | --vsp-colors-decorForegroundLime | #84cc16 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:836 | --vsp-colors-decorForegroundIndigo | #6366f1 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:837 | --vsp-colors-decorForegroundRose | #f43f5e | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:838 | --vsp-colors-decorForegroundCyan | #06b6d4 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:839 | --vsp-colors-decorForegroundGreen | #00dda3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:840 | --vsp-colors-decorForegroundPurple | #a855f7 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:841 | --vsp-colors-decorForegroundOrange | #f97316 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:842 | --vsp-colors-decorForegroundTeal | #14b8a6 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:843 | --vsp-colors-decorForegroundYellow | #eab308 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:844 | --vsp-colors-decorForegroundFuchsia | #d946ef | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:845 | --vsp-colors-decorForegroundBlue | #2b7fff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:846 | --vsp-colors-decorBackgroundLimeSubtle | #f7fee7 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:847 | --vsp-colors-decorBackgroundIndigoSubtle | #eef2ff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:848 | --vsp-colors-decorBackgroundRoseSubtle | #fff1f2 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:849 | --vsp-colors-decorBackgroundCyanSubtle | #ecfeff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:850 | --vsp-colors-decorBackgroundGreenSubtle | #e5fcf6 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:851 | --vsp-colors-decorBackgroundPurpleSubtle | #eef2ff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:852 | --vsp-colors-decorBackgroundOrangeSubtle | #fff7ed | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:853 | --vsp-colors-decorBackgroundTealSubtle | #f0fdfa | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:854 | --vsp-colors-decorBackgroundYellowSubtle | #fefce8 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:855 | --vsp-colors-decorBackgroundFuchsiaSubtle | #fdf4ff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:856 | --vsp-colors-decorBackgroundBlueSubtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:857 | --vsp-colors-decorBackgroundBlueSubtle2 | #ecfeff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:858 | --vsp-colors-disabledForeground | #a1aaab | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 1 / 5 | — |
| app/dls-bridge.css:859 | --vsp-colors-disabledBackground | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:860 | --vsp-colors-disabledBorder | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:861 | --vsp-colors-componentBackgroundToast | #262626 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:862 | --vsp-colors-componentBackgroundIsland | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:863 | --vsp-colors-componentBackgroundSearch | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:864 | --vsp-colors-componentBackgroundSecondaryBtn | #0a0a0a0d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:865 | --vsp-colors-componentBackgroundMaskerTop | #ffffff00 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:866 | --vsp-colors-componentBackgroundMaskerBot | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:867 | --vsp-colors-buttonPrimaryDropShadowColor | #00000008 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:868 | --vsp-colors-buttonPrimaryInnerShadowColor | #ffffff1f | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:869 | --vsp-colors-buttonPrimaryBorderColor | #00000021 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:870 | --vsp-colors-buttonSecondaryBorderColor | #00000021 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:871 | --vsp-colors-backgroundContextualProgressActive | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:872 | --vsp-colors-backgroundContextualOverlayStrong | #080808cc | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:873 | --vsp-colors-backgroundContextualGlass | #ffffff29 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:874 | --vsp-colors-borderGlass | #ffffff59 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:875 | --vsp-colors-foregroundNative | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:876 | --vsp-colors-foregroundOnBrand | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:877 | --vsp-colors-foregroundSuccessOnInverse | #29bd4e | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 2 / 0 / 0 | — |
| app/dls-bridge.css:878 | --vsp-colors-foregroundCaret | #1d858b | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 7 / 4 / 3 | — |
| app/dls-bridge.css:879 | --vsp-colors-borderFocusRing | #3a3f40 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 14 | — |
| app/dls-bridge.css:880 | --vsp-colors-borderDangerSubtle | #eeb9af | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:881 | --vsp-colors-foregroundPlaceholder | #828b8c | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 6 | — |
| app/dls-bridge.css:882 | --vsp-colors-foregroundHint | #828b8c | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 0 | — |
| app/dls-bridge.css:883 | --vsp-colors-buttonSecondaryBackground | #0a0a0a0d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:884 | --vsp-colors-buttonSecondaryForeground | #080808 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:885 | --vsp-colors-buttonSecondaryOutline | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:886 | --vsp-colors-buttonPrimaryBackground | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 7 | — |
| app/dls-bridge.css:887 | --vsp-colors-buttonPrimaryForeground | #ffffff | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:888 | --vsp-colors-foregroundAmountTotal | #1d858b | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:889 | --vsp-colors-headerPaymentBackground | #9fe2d8 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 2 | — |
| app/dls-bridge.css:890 | --vsp-colors-headerPaymentForeground | #080808 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 3 | — |
| app/dls-bridge.css:891 | --vsp-colors-headerPaymentShaderA | #d3f5f0 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:892 | --vsp-colors-headerPaymentShaderB | #a6e6de | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:893 | --vsp-colors-headerPaymentShaderC | #a6e6de | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:894 | --vsp-colors-headerPaymentShaderD | #a6e6de | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:895 | --vsp-colors-headerPaymentFoil | #a6e6de | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:896 | --vsp-colors-cardReceiveShaderA | #041a1c | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:897 | --vsp-colors-cardReceiveShaderB | #0f4a4e | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:898 | --vsp-colors-cardReceiveShaderC | #021012 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 0 | — |
| app/dls-bridge.css:899 | --vsp-colors-cardReceiveShaderD | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 1 / 0 / 1 | — |
| app/dls-bridge.css:900 | --vsp-colors-bankCardAccentTechcombank | #ed1c24 | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:901 | --vsp-colors-bankCardAccentVietcombank | #00854a | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:902 | --vsp-colors-bankCardAccentBidv | #d4a42b | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:903 | --vsp-colors-bankCardAccentVietinbank | #006bad | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:904 | --vsp-colors-bankCardAccentMb | #e21f3d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:905 | --vsp-colors-bankCardAccentLpbank | #f7941d | brand-gsm | gsm | [data-brand="gsm"], [data-theme="gsm"] | 0 / 0 / 1 | — |
| app/dls-bridge.css:1116 | --background | var(--vsp-colors-backgroundSurfacePrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/dls-bridge.css:1117 | --foreground | var(--vsp-colors-foregroundPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/dls-bridge.css:1118 | --card | var(--vsp-colors-backgroundSurfacePrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 113 / 0 / 4 | 20 / 6 / 0 |
| app/dls-bridge.css:1119 | --card-foreground | var(--vsp-colors-foregroundPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 2 / 0 |
| app/dls-bridge.css:1120 | --popover | var(--vsp-colors-backgroundSurfacePrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 1 / 1 | 0 / 5 / 6 |
| app/dls-bridge.css:1121 | --popover-foreground | var(--vsp-colors-foregroundPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 1 / 1 | 0 / 5 / 5 |
| app/dls-bridge.css:1122 | --primary | var(--vsp-colors-backgroundContextualBrand) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/dls-bridge.css:1123 | --primary-foreground | var(--vsp-colors-foregroundOnBrand) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/dls-bridge.css:1124 | --secondary | var(--vsp-colors-backgroundSurfaceSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/dls-bridge.css:1125 | --secondary-foreground | var(--vsp-colors-foregroundPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1126 | --sub-primary | var(--vsp-colors-backgroundSurfaceSubPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 36 / 2 / 0 | 56 / 2 / 1 |
| app/dls-bridge.css:1127 | --tertiary | var(--vsp-colors-backgroundSurfaceTertiary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 21 / 0 / 0 | 33 / 22 / 0 |
| app/dls-bridge.css:1128 | --muted | var(--vsp-colors-backgroundSurfaceSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 9 / 0 / 0 | 0 / 14 / 10 |
| app/dls-bridge.css:1129 | --muted-foreground | var(--vsp-colors-foregroundTertiary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 11 / 0 / 0 | 0 / 22 / 30 |
| app/dls-bridge.css:1130 | --accent | var(--vsp-colors-backgroundContextualBrandSubtleAlt) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 6 / 11 |
| app/dls-bridge.css:1131 | --accent-foreground | var(--vsp-colors-foregroundPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 6 / 10 |
| app/dls-bridge.css:1132 | --destructive | var(--vsp-colors-backgroundContextualDanger) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 22 / 0 / 0 | 0 / 16 / 12 |
| app/dls-bridge.css:1133 | --danger | var(--vsp-colors-backgroundContextualDanger) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 31 / 5 / 9 | 40 / 45 / 13 |
| app/dls-bridge.css:1134 | --danger-foreground | var(--vsp-colors-foregroundWhite) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 9 / 0 / 0 | 4 / 2 / 0 |
| app/dls-bridge.css:1135 | --success | var(--vsp-colors-backgroundContextualSuccess) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 29 / 8 / 2 | 53 / 6 / 3 |
| app/dls-bridge.css:1136 | --success-foreground | var(--vsp-colors-foregroundWhite) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1137 | --warning | var(--vsp-colors-backgroundContextualWarning) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 20 / 1 / 0 | 15 / 2 / 0 |
| app/dls-bridge.css:1138 | --info | var(--vsp-colors-backgroundContextualInfo) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 11 / 1 / 1 | 9 / 0 / 0 |
| app/dls-bridge.css:1139 | --info-foreground | var(--vsp-colors-foregroundWhite) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1140 | --info-pressed | var(--vsp-colors-backgroundContextualInfoPressed) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1141 | --brand | var(--vsp-colors-backgroundContextualBrand) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/dls-bridge.css:1142 | --brand-foreground | var(--vsp-colors-foregroundOnBrand) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/dls-bridge.css:1143 | --brand-pressed | var(--vsp-colors-backgroundContextualBrandPressed) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/dls-bridge.css:1144 | --brand-subtle | var(--vsp-colors-backgroundContextualBrandSubtleAlt) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/dls-bridge.css:1145 | --brand-secondary | var(--vsp-colors-foregroundBrandSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/dls-bridge.css:1146 | --background-brand-secondary | var(--vsp-colors-backgroundContextualBrandSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/dls-bridge.css:1147 | --btn-primary-bg | var(--vsp-colors-buttonPrimaryBackground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 7 / 0 / 0 | 0 / 1 / 0 |
| app/dls-bridge.css:1148 | --btn-primary-fg | var(--vsp-colors-buttonPrimaryForeground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 6 / 0 / 0 | 0 / 1 / 0 |
| app/dls-bridge.css:1149 | --btn-secondary-bg | var(--vsp-colors-buttonSecondaryBackground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/dls-bridge.css:1150 | --overlay-btn | var(--vsp-colors-backgroundContextualOverlayBtn) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 4 / 0 / 0 | 1 / 0 / 0 |
| app/dls-bridge.css:1151 | --info-subtle | var(--vsp-colors-backgroundContextualInfoSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 9 / 0 / 0 | 9 / 10 / 0 |
| app/dls-bridge.css:1152 | --warning-subtle | var(--vsp-colors-backgroundContextualWarningSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 24 / 0 / 0 | 9 / 12 / 0 |
| app/dls-bridge.css:1153 | --danger-subtle | var(--vsp-colors-backgroundContextualDangerSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 9 / 2 / 0 | 5 / 19 / 2 |
| app/dls-bridge.css:1154 | --success-subtle | var(--vsp-colors-backgroundContextualSuccessSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 16 / 2 / 0 | 7 / 16 / 0 |
| app/dls-bridge.css:1155 | --foreground-secondary | var(--vsp-colors-foregroundSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/dls-bridge.css:1156 | --foreground-tertiary | var(--vsp-colors-foregroundTertiary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/dls-bridge.css:1157 | --foreground-brand | var(--vsp-colors-foregroundBrand) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/dls-bridge.css:1158 | --foreground-brand-secondary | var(--vsp-colors-foregroundBrandSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/dls-bridge.css:1159 | --foreground-caret | var(--vsp-colors-foregroundCaret) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1160 | --wallet-caret | var(--vsp-colors-foregroundCaret) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 1 | 0 / 0 / 0 |
| app/dls-bridge.css:1161 | --field-caret | var(--vsp-colors-foregroundCaret) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 1 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1162 | --pin-caret | var(--vsp-colors-foregroundCaret) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 2 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1163 | --foreground-info | var(--vsp-colors-foregroundInfo) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 10 / 0 / 4 | 9 / 21 / 0 |
| app/dls-bridge.css:1164 | --foreground-amount-total | var(--vsp-colors-foregroundAmountTotal) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 3 / 0 / 1 |
| app/dls-bridge.css:1165 | --wallet-noir-base | var(--vsp-colors-headerPaymentBackground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1166 | --pay-header-ink | var(--vsp-colors-headerPaymentForeground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 12 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1167 | --wallet-noir-shader-a | var(--vsp-colors-headerPaymentShaderA) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1168 | --wallet-noir-shader-b | var(--vsp-colors-headerPaymentShaderB) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1169 | --wallet-noir-shader-c | var(--vsp-colors-headerPaymentShaderC) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1170 | --wallet-noir-shader-d | var(--vsp-colors-headerPaymentShaderD) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1171 | --pay-header-foil | var(--vsp-colors-headerPaymentFoil) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1172 | --receive-shader-a | var(--vsp-colors-cardReceiveShaderA) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1173 | --receive-shader-b | var(--vsp-colors-cardReceiveShaderB) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1174 | --receive-shader-c | var(--vsp-colors-cardReceiveShaderC) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1175 | --receive-shader-d | var(--vsp-colors-cardReceiveShaderD) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1176 | --foreground-warning | var(--vsp-colors-foregroundWarning) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 51 / 0 / 0 | 14 / 9 / 1 |
| app/dls-bridge.css:1177 | --foreground-danger | var(--vsp-colors-foregroundDanger) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 15 / 0 / 1 | 40 / 61 / 1 |
| app/dls-bridge.css:1178 | --foreground-success | var(--vsp-colors-foregroundSuccess) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 30 / 1 / 1 | 60 / 20 / 0 |
| app/dls-bridge.css:1179 | --foreground-white | var(--vsp-colors-foregroundWhite) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 80 / 1 / 2 | 18 / 2 / 2 |
| app/dls-bridge.css:1180 | --foreground-black | var(--vsp-colors-foregroundBlack) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 17 / 0 / 3 | 2 / 0 / 0 |
| app/dls-bridge.css:1181 | --foreground-native | var(--vsp-colors-foregroundNative) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1182 | --inverse | var(--vsp-colors-backgroundContextualInverse) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 21 / 0 / 0 | 10 / 8 / 2 |
| app/dls-bridge.css:1183 | --inverse-foreground | var(--vsp-colors-foregroundInverse) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 16 / 0 / 0 | 25 / 13 / 0 |
| app/dls-bridge.css:1184 | --background-muted | var(--vsp-colors-backgroundSurfacePrimaryMuted) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/dls-bridge.css:1185 | --background-evaluated | var(--vsp-colors-backgroundSurfacePrimraryEvaluated) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1186 | --surface-white | var(--vsp-colors-backgroundContextualWhite) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 73 / 5 / 4 | 8 / 0 / 0 |
| app/dls-bridge.css:1187 | --surface-black | var(--vsp-colors-backgroundContextualBlack) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 81 / 0 / 0 | 5 / 0 / 0 |
| app/dls-bridge.css:1188 | --border | var(--vsp-colors-borderPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/dls-bridge.css:1189 | --input | var(--vsp-colors-borderPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 10 / 8 |
| app/dls-bridge.css:1190 | --border-bold | var(--vsp-colors-borderBoldPrimary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 16 / 4 / 0 | 18 / 26 / 0 |
| app/dls-bridge.css:1191 | --border-secondary | var(--vsp-colors-borderSecondary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 29 / 0 / 1 | 11 / 29 / 1 |
| app/dls-bridge.css:1192 | --border-tertiary | var(--vsp-colors-borderTertiary) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1193 | --border-brand | var(--vsp-colors-borderBrand) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/dls-bridge.css:1194 | --border-info | var(--vsp-colors-borderInfo) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1195 | --border-warning | var(--vsp-colors-borderWarning) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 10 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1196 | --border-danger | var(--vsp-colors-borderDanger) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 1 / 1 | 0 / 0 / 0 |
| app/dls-bridge.css:1197 | --border-success | var(--vsp-colors-borderSuccess) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1198 | --border-glass | var(--vsp-colors-borderGlass) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 3 / 0 / 0 |
| app/dls-bridge.css:1199 | --ring | var(--vsp-colors-borderFocusRing) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/dls-bridge.css:1200 | --disabled-fg | var(--vsp-colors-disabledForeground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/dls-bridge.css:1201 | --disabled-bg | var(--vsp-colors-disabledBackground) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/dls-bridge.css:1202 | --disabled-border | var(--vsp-colors-disabledBorder) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 9 / 3 / 4 | 0 / 3 / 6 |
| app/dls-bridge.css:1203 | --overlay | var(--vsp-colors-backgroundContextualOverlay) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 29 / 2 / 2 | 21 / 9 / 3 |
| app/dls-bridge.css:1204 | --overlay-evaluated | var(--vsp-colors-backgroundContextualOverlayEvaluated) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 11 / 0 / 0 | 6 / 6 / 0 |
| app/dls-bridge.css:1205 | --overlay-strong | var(--vsp-colors-backgroundContextualOverlayStrong) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 1 / 0 / 0 |
| app/dls-bridge.css:1206 | --glass | var(--vsp-colors-backgroundContextualGlass) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1207 | --progress-active | var(--vsp-colors-backgroundContextualProgressActive) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 5 | 1 / 0 / 0 |
| app/dls-bridge.css:1208 | --toast | var(--vsp-colors-componentBackgroundToast) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 1 / 1 | 3 / 6 / 1 |
| app/dls-bridge.css:1209 | --island | var(--vsp-colors-componentBackgroundIsland) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1210 | --search | var(--vsp-colors-componentBackgroundSearch) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 8 / 0 / 5 | 1 / 3 / 1 |
| app/dls-bridge.css:1211 | --masker-top | var(--vsp-colors-componentBackgroundMaskerTop) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1212 | --masker-bottom | var(--vsp-colors-componentBackgroundMaskerBot) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1213 | --decor-lime | var(--vsp-colors-decorForegroundLime) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1214 | --decor-lime-subtle | var(--vsp-colors-decorBackgroundLimeSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1215 | --decor-indigo | var(--vsp-colors-decorForegroundIndigo) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1216 | --decor-indigo-subtle | var(--vsp-colors-decorBackgroundIndigoSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1217 | --decor-rose | var(--vsp-colors-decorForegroundRose) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1218 | --decor-rose-subtle | var(--vsp-colors-decorBackgroundRoseSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1219 | --decor-cyan | var(--vsp-colors-decorForegroundCyan) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1220 | --decor-cyan-subtle | var(--vsp-colors-decorBackgroundCyanSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1221 | --decor-green | var(--vsp-colors-decorForegroundGreen) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 5 / 1 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1222 | --decor-green-subtle | var(--vsp-colors-decorBackgroundGreenSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 4 / 0 / 0 |
| app/dls-bridge.css:1223 | --decor-purple | var(--vsp-colors-decorForegroundPurple) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1224 | --decor-purple-subtle | var(--vsp-colors-decorBackgroundPurpleSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1225 | --decor-orange | var(--vsp-colors-decorForegroundOrange) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 12 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1226 | --decor-orange-subtle | var(--vsp-colors-decorBackgroundOrangeSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1227 | --decor-teal | var(--vsp-colors-decorForegroundTeal) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 3 / 0 / 0 |
| app/dls-bridge.css:1228 | --decor-teal-subtle | var(--vsp-colors-decorBackgroundTealSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1229 | --decor-yellow | var(--vsp-colors-decorForegroundYellow) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 4 / 0 / 0 | 2 / 0 / 0 |
| app/dls-bridge.css:1230 | --decor-yellow-subtle | var(--vsp-colors-decorBackgroundYellowSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1231 | --decor-fuchsia | var(--vsp-colors-decorForegroundFuchsia) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1232 | --decor-fuchsia-subtle | var(--vsp-colors-decorBackgroundFuchsiaSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/dls-bridge.css:1233 | --decor-blue | var(--vsp-colors-decorForegroundBlue) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 5 / 2 / 0 | 1 / 0 / 0 |
| app/dls-bridge.css:1234 | --decor-blue-subtle | var(--vsp-colors-decorBackgroundBlueSubtle) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 2 / 0 / 0 | 1 / 0 / 0 |
| app/dls-bridge.css:1235 | --decor-blue-subtle-2 | var(--vsp-colors-decorBackgroundBlueSubtle2) | dark | other/preview | :root, .dark, [data-brand], [data-theme] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:7 | --wallet-home-content-surface | var(--color-grey-100) | light | vsp | :root:is(:not([data-brand]), [data-brand="vsp"]) | 2 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:8 | --wallet-home-page-background | var(--color-grey-100) | light | vsp | :root:is(:not([data-brand]), [data-brand="vsp"]) | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:11 | --wallet-home-content-surface | var(--background-muted) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 2 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:12 | --wallet-home-page-background | var(--background-muted) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:17 | --navy-1000 | #050a18 | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:17 | --navy-950 | #0b1222 | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:17 | --navy-900 | #111a2e | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:17 | --navy-800 | #1a2540 | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:18 | --navy-750 | #24304d | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:18 | --navy-700 | #2e3b5c | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:18 | --navy-600 | #3d4a6b | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:18 | --navy-500 | #6b7899 | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:19 | --background | var(--navy-950) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(core)/brand-themes.css:19 | --background-muted | var(--navy-950) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(core)/brand-themes.css:20 | --card | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(core)/brand-themes.css:20 | --popover | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(core)/brand-themes.css:20 | --sub-primary | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(core)/brand-themes.css:21 | --island | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:21 | --search | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 5 | 1 / 3 / 1 |
| app/(core)/brand-themes.css:21 | --sidebar | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 0 | 0 / 0 / 5 |
| app/(core)/brand-themes.css:21 | --background-evaluated | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:22 | --secondary | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/brand-themes.css:22 | --muted | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 9 / 0 / 0 | 0 / 14 / 10 |
| app/(core)/brand-themes.css:22 | --accent | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 0 | 0 / 6 / 11 |
| app/(core)/brand-themes.css:22 | --toast | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 1 / 1 | 3 / 6 / 1 |
| app/(core)/brand-themes.css:23 | --sidebar-accent | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 1 | 0 / 0 / 11 |
| app/(core)/brand-themes.css:23 | --sidebar-border | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 1 | 0 / 0 / 4 |
| app/(core)/brand-themes.css:24 | --border | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(core)/brand-themes.css:24 | --input | var(--navy-800) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(core)/brand-themes.css:24 | --border-bold | var(--navy-700) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(core)/brand-themes.css:25 | --border-secondary | var(--navy-900) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(core)/brand-themes.css:25 | --border-tertiary | var(--navy-950) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:25 | --border-brand | var(--navy-950) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:26 | --tertiary | var(--navy-750) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 21 / 0 / 0 | 33 / 22 / 0 |
| app/(core)/brand-themes.css:26 | --disabled-border | var(--navy-750) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(core)/brand-themes.css:26 | --disabled-bg | var(--navy-600) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(core)/brand-themes.css:27 | --disabled-fg | var(--navy-500) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(core)/brand-themes.css:27 | --muted-foreground | var(--navy-500) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 11 / 0 / 0 | 0 / 22 / 30 |
| app/(core)/brand-themes.css:28 | --surface-black | var(--navy-1000) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 81 / 0 / 0 | 5 / 0 / 0 |
| app/(core)/brand-themes.css:28 | --masker-bottom | var(--navy-1000) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(core)/brand-themes.css:29 | --overlay-evaluated | rgba(17, 26, 46, 0.6) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(core)/brand-themes.css:30 | --overlay | rgba(5, 10, 24, 0.5) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 29 / 2 / 2 | 21 / 9 / 3 |
| app/(core)/brand-themes.css:30 | --overlay-strong | rgba(5, 10, 24, 0.82) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 2 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/brand-themes.css:31 | --hero-base | linear-gradient(162deg, var(--navy-1000) 0%, var(--navy-950) 40%, var(--navy-800) 70%) | dark | vsp | :root.dark:is(:not([data-brand]), [data-brand="vsp"]) | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:36 | --wallet-home-content-surface | var(--card) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 2 / 1 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:37 | --wallet-vsmart-blue | #101b9f | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:38 | --wallet-background-accent | var(--wallet-vsmart-blue) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:39 | --wallet-vsmart-yellow | #ffcc00 | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 5 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:40 | --wallet-vsmart-yellow-hover | #e6b800 | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:41 | --wallet-home-page-background | var(--color-grey-50) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:43 | --foreground | #000000 | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(core)/brand-themes.css:44 | --foreground-secondary | #5c5c5c | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(core)/brand-themes.css:45 | --foreground-tertiary | #8c8c8c | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(core)/brand-themes.css:46 | --secondary | var(--color-grey-100) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/brand-themes.css:47 | --brand | var(--wallet-vsmart-yellow) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:48 | --brand-foreground | var(--foreground-black) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:49 | --primary | var(--brand) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:50 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:51 | --brand-pressed | var(--wallet-vsmart-yellow-hover) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:52 | --brand-secondary | var(--wallet-vsmart-yellow) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:53 | --foreground-brand-secondary | var(--foreground) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:54 | --background-brand-secondary | var(--wallet-vsmart-yellow) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:55 | --btn-primary-bg | var(--wallet-vsmart-yellow) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 7 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/brand-themes.css:56 | --btn-primary-fg | var(--foreground-black) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 6 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/brand-themes.css:57 | --wallet-header-color | var(--wallet-background-accent) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:58 | --wallet-selection | var(--foreground) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:59 | --ring | var(--foreground) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:60 | --wallet-deposit-neon | var(--wallet-vsmart-yellow) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:61 | --wallet-deposit-glass-ink | var(--foreground) | light | other/preview | :root[data-wallet-preview="true"][data-brand="new-brand-1"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:64 | --wallet-home-page-background | var(--background) | dark | other/preview | :root.dark[data-wallet-preview="true"][data-brand="new-brand-1"] | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:65 | --foreground | #ffffff | dark | other/preview | :root.dark[data-wallet-preview="true"][data-brand="new-brand-1"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(core)/brand-themes.css:66 | --foreground-secondary | #a3a3a3 | dark | other/preview | :root.dark[data-wallet-preview="true"][data-brand="new-brand-1"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(core)/brand-themes.css:67 | --secondary | #1e1e1e | dark | other/preview | :root.dark[data-wallet-preview="true"][data-brand="new-brand-1"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/brand-themes.css:72 | --brand | #c8102e | light | other/preview | :root[data-brand="vingroup"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:73 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vingroup"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:74 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vingroup"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:75 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vingroup"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:76 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:77 | --primary | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:78 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vingroup"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:79 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:80 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vingroup"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:81 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:82 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:83 | --ring | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:84 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vingroup"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:85 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:87 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vingroup"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:88 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vingroup"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:93 | --brand | #1464f4 | light | other/preview | :root[data-brand="vinfast"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:94 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinfast"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:95 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinfast"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:96 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinfast"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:97 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:98 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:99 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinfast"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:100 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:101 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinfast"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:102 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:103 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:104 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:105 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinfast"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:106 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:108 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinfast"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:109 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinfast"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:114 | --brand | #173a68 | light | other/preview | :root[data-brand="vinhomes"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:115 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinhomes"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:116 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinhomes"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:117 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinhomes"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:118 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:119 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:120 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinhomes"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:121 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:122 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinhomes"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:123 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:124 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:125 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:126 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinhomes"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:127 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:129 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinhomes"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:130 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinhomes"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:135 | --brand | #a66c24 | light | other/preview | :root[data-brand="vinpearl"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:136 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinpearl"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:137 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinpearl"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:138 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinpearl"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:139 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:140 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:141 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinpearl"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:142 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:143 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinpearl"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:144 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:145 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:146 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:147 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinpearl"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:148 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:150 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinpearl"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:151 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinpearl"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:156 | --brand | #763ba0 | light | other/preview | :root[data-brand="vinwonders"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:157 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinwonders"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:158 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinwonders"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:159 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinwonders"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:160 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:161 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:162 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinwonders"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:163 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:164 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinwonders"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:165 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:166 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:167 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:168 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinwonders"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:169 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:171 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinwonders"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:172 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinwonders"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:177 | --brand | #c82032 | light | other/preview | :root[data-brand="vincom"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:178 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vincom"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:179 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vincom"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:180 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vincom"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:181 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:182 | --primary | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:183 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vincom"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:184 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:185 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vincom"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:186 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:187 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:188 | --ring | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:189 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vincom"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:190 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:192 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vincom"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:193 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vincom"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:198 | --brand | #0079a8 | light | other/preview | :root[data-brand="vinmec"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:199 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinmec"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:200 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinmec"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:201 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinmec"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:202 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:203 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:204 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinmec"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:205 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:206 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinmec"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:207 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:208 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:209 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:210 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinmec"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:211 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:213 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinmec"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:214 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinmec"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:219 | --brand | #b51e34 | light | other/preview | :root[data-brand="vinschool"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:220 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinschool"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:221 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinschool"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:222 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinschool"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:223 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:224 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:225 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinschool"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:226 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:227 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinschool"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:228 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:229 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:230 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:231 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinschool"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:232 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:234 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinschool"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:235 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinschool"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:240 | --brand | #ad1738 | light | other/preview | :root[data-brand="vinuni"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:241 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinuni"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:242 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinuni"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:243 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinuni"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:244 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:245 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:246 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinuni"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:247 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:248 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinuni"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:249 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:250 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:251 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:252 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinuni"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:253 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:255 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinuni"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:256 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinuni"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:261 | --brand | #208c4b | light | other/preview | :root[data-brand="vinbus"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:262 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinbus"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:263 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinbus"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:264 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinbus"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:265 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:266 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:267 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinbus"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:268 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:269 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinbus"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:270 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:271 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:272 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:273 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinbus"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:274 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:276 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinbus"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:277 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinbus"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:282 | --brand | var(--vc-wine, #9e0025) | light | other/preview | :root[data-brand="vinclub"] | 252 / 0 / 0 | 61 / 13 / 0 |
| app/(core)/brand-themes.css:283 | --brand-foreground | var(--foreground-white) | light | other/preview | :root[data-brand="vinclub"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:284 | --brand-pressed | color-mix(in srgb, var(--brand) 84%, var(--surface-black)) | light | other/preview | :root[data-brand="vinclub"] | 18 / 0 / 0 | 8 / 2 / 0 |
| app/(core)/brand-themes.css:285 | --brand-subtle | color-mix(in srgb, var(--brand) 9%, var(--background)) | light | other/preview | :root[data-brand="vinclub"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:286 | --brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 38 / 4 / 5 | 5 / 5 / 1 |
| app/(core)/brand-themes.css:287 | --primary | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 14 / 2 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:288 | --primary-foreground | var(--brand-foreground) | light | other/preview | :root[data-brand="vinclub"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:289 | --foreground-brand | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:290 | --foreground-brand-secondary | var(--brand-pressed) | light | other/preview | :root[data-brand="vinclub"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:291 | --background-brand-secondary | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 1 / 0 / 0 | 0 / 0 / 1 |
| app/(core)/brand-themes.css:292 | --border-brand | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(core)/brand-themes.css:293 | --ring | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 27 / 2 / 0 | 38 / 42 / 18 |
| app/(core)/brand-themes.css:294 | --btn-border-color | transparent | light | other/preview | :root[data-brand="vinclub"] | 7 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:295 | --wallet-header-color | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:297 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | light | other/preview | :root[data-brand="vinclub"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:298 | --wallet-selection | var(--brand) | light | other/preview | :root[data-brand="vinclub"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:303 | --wallet-header-color | var(--brand) | brand-gsm | gsm | :root[data-brand="gsm"] | 21 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:305 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), transparent) | brand-gsm | gsm | :root[data-brand="gsm"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:306 | --wallet-selection | var(--foreground-brand-secondary) | brand-gsm | gsm | :root[data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:314 | --wallet-header-start | color-mix(in srgb, var(--wallet-header-color) var(--wallet-header-opacity), var(--background)) | dark | vsp | :root.dark[data-wallet-preview="true"] | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:315 | --brand-subtle | color-mix(in srgb, var(--brand) 12%, var(--background)) | dark | vsp | :root.dark[data-wallet-preview="true"] | 16 / 0 / 0 | 79 / 0 / 0 |
| app/(core)/brand-themes.css:318 | --background | var(--color-grey-950) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 818 / 122 / 10 | 505 / 119 / 32 |
| app/(core)/brand-themes.css:319 | --sub-primary | var(--color-grey-900) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 36 / 2 / 0 | 56 / 2 / 1 |
| app/(core)/brand-themes.css:320 | --card | var(--sub-primary) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 113 / 0 / 4 | 20 / 6 / 0 |
| app/(core)/brand-themes.css:321 | --card-foreground | var(--foreground) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 8 / 0 / 0 | 0 / 2 / 0 |
| app/(core)/brand-themes.css:322 | --popover | var(--sub-primary) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 8 / 1 / 1 | 0 / 5 / 6 |
| app/(core)/brand-themes.css:323 | --popover-foreground | var(--foreground) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 8 / 1 / 1 | 0 / 5 / 5 |
| app/(core)/brand-themes.css:324 | --secondary | var(--color-grey-800) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 505 / 46 / 13 | 383 / 120 / 23 |
| app/(core)/brand-themes.css:325 | --secondary-foreground | var(--foreground) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:326 | --foreground | var(--color-grey-25) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 1093 / 180 / 28 | 885 / 265 / 80 |
| app/(core)/brand-themes.css:327 | --foreground-secondary | var(--color-grey-200) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 880 / 80 / 18 | 1287 / 160 / 36 |
| app/(core)/brand-themes.css:328 | --foreground-tertiary | var(--color-grey-400) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 28 / 0 / 0 | 111 / 29 / 6 |
| app/(core)/brand-themes.css:329 | --border | var(--color-grey-800) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 84 / 13 / 10 | 111 / 64 / 24 |
| app/(core)/brand-themes.css:330 | --border-bold | var(--color-grey-700) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 16 / 4 / 0 | 18 / 26 / 0 |
| app/(core)/brand-themes.css:331 | --border-secondary | var(--sub-primary) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(core)/brand-themes.css:332 | --input | var(--secondary) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 8 / 0 / 0 | 0 / 10 / 8 |
| app/(core)/brand-themes.css:333 | --disabled-bg | var(--color-grey-600) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 18 / 2 / 0 | 2 / 4 / 1 |
| app/(core)/brand-themes.css:334 | --disabled-fg | var(--color-grey-400) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 16 / 5 / 3 | 4 / 68 / 14 |
| app/(core)/brand-themes.css:335 | --background-evaluated | var(--sub-primary) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:336 | --background-muted | var(--background) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 34 / 0 / 0 | 9 / 4 / 1 |
| app/(core)/brand-themes.css:337 | --inverse | var(--color-grey-00) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 21 / 0 / 0 | 10 / 8 / 2 |
| app/(core)/brand-themes.css:338 | --inverse-foreground | var(--color-grey-1000) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 16 / 0 / 0 | 25 / 13 / 0 |
| app/(core)/brand-themes.css:339 | --foreground-brand-secondary | var(--brand) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 14 / 0 / 0 | 20 / 0 / 0 |
| app/(core)/brand-themes.css:340 | --overlay-evaluated | color-mix(in srgb, var(--secondary) 72%, transparent) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 11 / 0 / 0 | 6 / 6 / 0 |
| app/(core)/brand-themes.css:341 | --btn-secondary-bg | color-mix(in srgb, var(--foreground) 10%, transparent) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 15 / 0 / 0 | 0 / 4 / 0 |
| app/(core)/brand-themes.css:342 | --overlay-btn | var(--btn-secondary-bg) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 4 / 0 / 0 | 1 / 0 / 0 |
| app/(core)/brand-themes.css:343 | --brand-foreground | var(--color-grey-1000) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 81 / 0 / 0 | 31 / 11 / 0 |
| app/(core)/brand-themes.css:344 | --primary-foreground | var(--brand-foreground) | brand-gsm | gsm | :root.dark[data-wallet-preview="true"][data-brand="gsm"] | 11 / 1 / 0 | 0 / 9 / 5 |
| app/(core)/brand-themes.css:348 | --foreground-brand | color-mix(in srgb, var(--brand) 60%, var(--foreground)) | dark | other/preview | :root.dark[data-wallet-preview="true"][data-brand] | 164 / 0 / 0 | 131 / 10 / 0 |
| app/(core)/brand-themes.css:349 | --wallet-selection | var(--foreground-brand) | dark | other/preview | :root.dark[data-wallet-preview="true"][data-brand] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:354 | --btn-primary-bg | var(--foreground-black) | light | other/preview | :root:is([data-brand="vingroup"], [data-brand="vincom"], [data-brand="vinschool"], [data-brand="vinuni"], [data-brand="vinclub"]) | 7 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/brand-themes.css:355 | --btn-primary-fg | var(--foreground-white) | light | other/preview | :root:is([data-brand="vingroup"], [data-brand="vincom"], [data-brand="vinschool"], [data-brand="vinuni"], [data-brand="vinclub"]) | 6 / 0 / 0 | 0 / 1 / 0 |
| app/(core)/brand-themes.css:360 | --wallet-accent-foreground | var(--brand-foreground) | light | vsp | :root | 13 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:363 | --wallet-accent-foreground | var(--foreground-black) | light | vsp | :root:is(:not([data-brand]), [data-brand="vsp"]) | 13 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:367 | --wallet-background-accent | var(--brand-secondary) | light | vsp | :root | 16 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:368 | --wallet-home-light-base | var(--background) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:369 | --wallet-home-accent | var(--wallet-background-accent, var(--brand-secondary)) | light | vsp | :root | 13 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:370 | --wallet-home-crest | color-mix(in srgb, var(--wallet-home-accent) 72%, var(--surface-black)) | light | vsp | :root | 17 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:372 | --wallet-home-light-gradient | linear-gradient(180deg,       color-mix(in srgb, var(--surface-black) var(--wallet-canvas-shade, 40%), transparent) 0%,       transparent 28%),     linear-gradient(180deg in oklab,       var(--wallet-home-crest) 0%,       var(--wallet-home-crest) 22%,       color-mix(in oklab, var(--wallet-home-crest) 85%, transparent) 30%,       color-mix(in oklab, var(--wallet-home-crest) 50%, transparent) 38%,       color-mix(in oklab, var(--wallet-home-crest) 15%, transparent) 46%,       transparent 55%, transparent 100%) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:383 | --wallet-home-base | var(--background) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:384 | --wallet-home-surface | var(--card) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:385 | --wallet-home-text | var(--color-grey-25) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:386 | --wallet-home-text-secondary | var(--color-grey-300) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:387 | --wallet-home-gradient | linear-gradient(180deg,     color-mix(in srgb, var(--wallet-home-accent) 72%, var(--surface-black)) 0%,     color-mix(in srgb, var(--wallet-home-accent) 66%, var(--surface-black)) 6.34%,     color-mix(in srgb, var(--wallet-home-accent) 58%, var(--surface-black)) 17.61%,     color-mix(in srgb, var(--wallet-home-accent) 42%, var(--surface-black)) 29.34%,     color-mix(in srgb, var(--wallet-home-accent) 30%, var(--surface-black)) 35.21%,     color-mix(in srgb, var(--wallet-home-accent) 20%, var(--surface-black)) 46.95%,     color-mix(in srgb, var(--wallet-home-accent) 12%, var(--surface-black)) 58.69%,     var(--wallet-home-base) 70%, var(--wallet-home-base) 100%) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:401 | --wallet-canvas-gradient | var(--wallet-home-light-gradient) | light | vsp | :root | 6 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:404 | --wallet-glass-background | linear-gradient(135deg,     color-mix(in srgb, var(--surface-white) 88%, transparent),     color-mix(in srgb, var(--surface-white) 78%, transparent)) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:407 | --wallet-glass-button-background | color-mix(in srgb, var(--foreground) 6%, transparent) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:408 | --wallet-reminder-glass | linear-gradient(135deg,     color-mix(in srgb, var(--surface-white) 55%, transparent),     color-mix(in srgb, var(--surface-white) 30%, transparent)) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:411 | --wallet-shader-a | color-mix(in srgb, var(--wallet-background-accent, var(--brand-secondary)) 12%, var(--surface-black)) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:412 | --wallet-shader-b | color-mix(in srgb, var(--wallet-background-accent, var(--brand-secondary)) 24%, var(--surface-black)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:413 | --wallet-shader-c | color-mix(in srgb, var(--wallet-background-accent, var(--brand-secondary)) 64%, var(--surface-black)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:414 | --wallet-shader-d | color-mix(in srgb, var(--wallet-background-accent, var(--brand-secondary)) 80%, var(--surface-white)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:417 | --wallet-reminder-glass | linear-gradient(135deg,     color-mix(in srgb, var(--surface-white) 10%, transparent),     color-mix(in srgb, var(--surface-white) 4%, transparent)) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:420 | --wallet-glass-background | linear-gradient(135deg,     color-mix(in srgb, var(--surface-white) 10%, transparent),     color-mix(in srgb, var(--surface-white) 4%, transparent)) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:423 | --wallet-glass-button-background | color-mix(in srgb, var(--foreground) 16%, transparent) | dark | vsp | :root.dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:428 | --wallet-deposit-glass-fill | linear-gradient(135deg, color-mix(in srgb, var(--surface-white) 40%, transparent), color-mix(in srgb, var(--surface-white) 20%, transparent)) | light | vsp | :root | 3 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:429 | --wallet-deposit-neon | var(--brand-secondary) | light | vsp | :root | 12 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:433 | --wallet-balance-card-ink | var(--foreground) | light | vsp | :root | 8 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:434 | --wallet-balance-card-secondary | var(--foreground-secondary) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:438 | --wallet-identity-card | linear-gradient(120deg,     color-mix(in srgb, var(--wallet-home-accent) 88%, var(--surface-black)),     color-mix(in srgb, var(--wallet-home-accent) 58%, var(--surface-black))) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:441 | --wallet-identity-pattern | color-mix(in srgb, var(--surface-white) 55%, transparent) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:445 | --wallet-kbank-canvas | color-mix(in srgb, var(--wallet-home-accent) 6%, var(--background)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:446 | --wallet-kbank-earning | var(--btn-primary-bg, var(--brand)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:447 | --wallet-kbank-earning-ink | var(--btn-primary-fg, var(--brand-foreground)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:451 | --wallet-kbank-page | var(--wallet-home-page-background, var(--background)) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:452 | --wallet-black-card-surface | linear-gradient(120deg, color-mix(in srgb, var(--surface-white) 7%, var(--surface-black)), var(--surface-black)) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:453 | --wallet-guilloche-ink | color-mix(in srgb, var(--foreground) 28%, transparent) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:455 | --wallet-kbank-page | var(--surface-black) | dark | vsp | :root.dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:459 | --wallet-sheet-graphite | #171b1a | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:460 | --wallet-sheet-graphite-card | #252b28 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:461 | --wallet-sheet-fog | #ecefed | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:462 | --wallet-sheet-fog-card | #ffffff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:463 | --wallet-sheet-ivory | #f0ede5 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:464 | --wallet-sheet-ivory-card | #fcfaf4 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:465 | --wallet-sheet-sage | #e2ebe4 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:466 | --wallet-sheet-sage-card | #f3f8f3 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:467 | --wallet-sheet-ice | #e6ebf2 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:468 | --wallet-sheet-ice-card | #f8faff | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:469 | --wallet-sheet-ink | var(--foreground) | light | vsp | :root | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:470 | --wallet-sheet-secondary | var(--foreground-secondary) | light | vsp | :root | 4 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:473 | --wallet-sheet-graphite | #111715 | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:474 | --wallet-sheet-graphite-card | #202924 | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:475 | --wallet-sheet-fog | #181c1b | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:476 | --wallet-sheet-fog-card | #272d2a | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:477 | --wallet-sheet-ivory | #201e19 | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:478 | --wallet-sheet-ivory-card | #302d25 | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:479 | --wallet-sheet-sage | #14231b | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:480 | --wallet-sheet-sage-card | #23372a | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:481 | --wallet-sheet-ice | #171e2a | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:482 | --wallet-sheet-ice-card | #263346 | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:486 | --wallet-ugly-canvas | var(--color-grey-100) | light | vsp | :root | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:487 | --wallet-ugly-accent | var(--brand-secondary) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:489 | --wallet-ugly-canvas | var(--background-muted) | dark | vsp | :root.dark | 9 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:492 | --wallet-quiet-reminder-glass | linear-gradient(135deg, color-mix(in srgb, var(--surface-white) 28%, transparent), color-mix(in srgb, var(--surface-white) 16%, transparent)) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:495 | --wallet-quiet-reminder-glass | linear-gradient(135deg, color-mix(in srgb, var(--surface-white) 8%, transparent), color-mix(in srgb, var(--surface-white) 3%, transparent)) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:500 | --wallet-mono-crest | var(--color-grey-200) | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:501 | --wallet-mono-shader-a | var(--color-grey-200) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:502 | --wallet-mono-shader-b | var(--color-grey-100) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:503 | --wallet-mono-shader-c | var(--color-grey-300) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:504 | --wallet-mono-shader-d | var(--surface-white) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:507 | --wallet-mono-crest | var(--color-grey-900) | dark | vsp | :root.dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:508 | --wallet-mono-shader-a | var(--color-grey-950) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:509 | --wallet-mono-shader-b | var(--color-grey-900) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:510 | --wallet-mono-shader-c | var(--color-grey-800) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:511 | --wallet-mono-shader-d | var(--color-grey-700) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:515 | --wallet-earning-surface | var(--color-grey-200) | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:515 | --wallet-earning-ink | var(--foreground) | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:516 | --wallet-earning-surface | var(--color-grey-800) | dark | vsp | :root.dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(core)/brand-themes.css:516 | --wallet-earning-ink | var(--foreground) | dark | vsp | :root.dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:4 | --vc-wine | #9e0025 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:4 | --vc-gold | #d9b06f | light | vsp | :root | 9 / 2 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:4 | --vc-black | #292728 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:4 | --vc-ocean | #0a1d36 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:8 | --vsp-brand-grey-25 | #fdfdfd | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:9 | --vsp-brand-grey-50 | #fafafa | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:10 | --vsp-brand-grey-75 | #f7f7f7 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:11 | --vsp-brand-grey-100 | #f5f5f5 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:12 | --vsp-brand-grey-150 | #f3f3f3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:13 | --vsp-brand-grey-200 | #e5e5e5 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:14 | --vsp-brand-grey-300 | #d4d4d4 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:15 | --vsp-brand-grey-400 | #a1a1a1 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:16 | --vsp-brand-grey-500 | #737373 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:17 | --vsp-brand-grey-600 | #525252 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:18 | --vsp-brand-grey-700 | #404040 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:19 | --vsp-brand-grey-750 | #343434 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:20 | --vsp-brand-grey-800 | #262626 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:21 | --vsp-brand-grey-850 | #1f1f1f | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:22 | --vsp-brand-grey-900 | #171717 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:23 | --vsp-brand-grey-950 | #121212 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:24 | --vsp-brand-grey-1000 | #080808 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:25 | --vsp-brand-grey-00-opacity | #ffffff00 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:26 | --vsp-brand-grey-00 | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:27 | --vsp-brand-grey-opacity | #26262699 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:28 | --vsp-brand-grey-overlay-button-dark | #ffffff1a | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:29 | --vsp-brand-grey-overlay-button-light | #0a0a0a0d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:30 | --vsp-contextual-green-50 | #e5fcf6 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:31 | --vsp-contextual-green-100 | #ccf8ed | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:32 | --vsp-contextual-green-200 | #99f1da | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:33 | --vsp-contextual-green-300 | #66ebc8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:34 | --vsp-contextual-green-400 | #33e4b5 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:35 | --vsp-contextual-green-500 | #00dda3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:36 | --vsp-contextual-green-600 | #00b182 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:37 | --vsp-contextual-green-700 | #008562 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:38 | --vsp-contextual-green-800 | #005841 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:39 | --vsp-contextual-green-900 | #002c21 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:40 | --vsp-contextual-green-950 | #001610 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:41 | --vsp-contextual-blue-50 | #eff6ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:42 | --vsp-contextual-blue-100 | #eff6ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:43 | --vsp-contextual-blue-200 | #bfdbfe | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:44 | --vsp-contextual-blue-300 | #93c5fd | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:45 | --vsp-contextual-blue-400 | #60a5fa | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:46 | --vsp-contextual-blue-450 | #4c94f8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:47 | --vsp-contextual-blue-500 | #2b7fff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:48 | --vsp-contextual-blue-600 | #155dfc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:49 | --vsp-contextual-blue-700 | #155dfc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:50 | --vsp-contextual-blue-800 | #193cb8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:51 | --vsp-contextual-blue-900 | #1c398e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:52 | --vsp-contextual-blue-950 | #162456 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:53 | --vsp-contextual-red-50 | #fde5ea | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:54 | --vsp-contextual-red-100 | #fbccd5 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:55 | --vsp-contextual-red-200 | #f9b2bf | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:56 | --vsp-contextual-red-300 | #f36680 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:57 | --vsp-contextual-red-400 | #ef3355 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:58 | --vsp-contextual-red-500 | #eb002b | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:59 | --vsp-contextual-red-600 | #bc0022 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:60 | --vsp-contextual-red-700 | #8d001a | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:61 | --vsp-contextual-red-800 | #5e0011 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:62 | --vsp-contextual-red-900 | #2f0009 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:63 | --vsp-contextual-red-950 | #180004 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:64 | --vsp-contextual-yellow-50 | #fefce8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:65 | --vsp-contextual-yellow-100 | #fef9c3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:66 | --vsp-contextual-yellow-200 | #fef08a | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:67 | --vsp-contextual-yellow-300 | #fde047 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:68 | --vsp-contextual-yellow-400 | #facc15 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:69 | --vsp-contextual-yellow-500 | #eab308 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:70 | --vsp-contextual-yellow-600 | #ca8a04 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:71 | --vsp-contextual-yellow-700 | #a16207 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:72 | --vsp-contextual-yellow-800 | #854d0e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:73 | --vsp-contextual-yellow-900 | #713f12 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:74 | --vsp-contextual-yellow-950 | #422006 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:75 | --vsp-swatches-rose-50 | #fff1f2 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:76 | --vsp-swatches-rose-100 | #ffe4e6 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:77 | --vsp-swatches-rose-200 | #fecdd3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:78 | --vsp-swatches-rose-300 | #fda4af | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:79 | --vsp-swatches-rose-400 | #fb7185 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:80 | --vsp-swatches-rose-500 | #f43f5e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:81 | --vsp-swatches-rose-600 | #e11d48 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:82 | --vsp-swatches-rose-700 | #be123c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:83 | --vsp-swatches-rose-800 | #9f1239 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:84 | --vsp-swatches-rose-900 | #881337 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:85 | --vsp-swatches-rose-950 | #4c0519 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:86 | --vsp-swatches-orange-50 | #fff7ed | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:87 | --vsp-swatches-orange-100 | #ffedd5 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:88 | --vsp-swatches-orange-200 | #fed7aa | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:89 | --vsp-swatches-orange-300 | #fdba74 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:90 | --vsp-swatches-orange-400 | #fb923c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:91 | --vsp-swatches-orange-500 | #f97316 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:92 | --vsp-swatches-orange-600 | #ea580c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:93 | --vsp-swatches-orange-700 | #c2410c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:94 | --vsp-swatches-orange-800 | #9a3412 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:95 | --vsp-swatches-orange-900 | #7c2d12 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:96 | --vsp-swatches-orange-950 | #431407 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:97 | --vsp-swatches-lime-50 | #f7fee7 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:98 | --vsp-swatches-lime-100 | #ecfccb | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:99 | --vsp-swatches-lime-200 | #d9f99d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:100 | --vsp-swatches-lime-300 | #bef264 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:101 | --vsp-swatches-lime-400 | #a3e635 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:102 | --vsp-swatches-lime-500 | #84cc16 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:103 | --vsp-swatches-lime-600 | #65a30d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:104 | --vsp-swatches-lime-700 | #4d7c0f | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:105 | --vsp-swatches-lime-800 | #3f6212 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:106 | --vsp-swatches-lime-900 | #365314 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:107 | --vsp-swatches-lime-950 | #1a2e05 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:108 | --vsp-swatches-teal-50 | #f0fdfa | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:109 | --vsp-swatches-teal-100 | #ccfbf1 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:110 | --vsp-swatches-teal-200 | #99f6e4 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:111 | --vsp-swatches-teal-300 | #5eead4 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:112 | --vsp-swatches-teal-400 | #2dd4bf | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:113 | --vsp-swatches-teal-500 | #14b8a6 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:114 | --vsp-swatches-teal-600 | #0d9488 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:115 | --vsp-swatches-teal-700 | #0f766e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:116 | --vsp-swatches-teal-800 | #115e59 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:117 | --vsp-swatches-teal-900 | #134e4a | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:118 | --vsp-swatches-teal-950 | #042f2e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:119 | --vsp-swatches-cyan-50 | #ecfeff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:120 | --vsp-swatches-cyan-100 | #cffafe | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:121 | --vsp-swatches-cyan-200 | #a5f3fc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:122 | --vsp-swatches-cyan-300 | #67e8f9 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:123 | --vsp-swatches-cyan-400 | #22d3ee | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:124 | --vsp-swatches-cyan-500 | #06b6d4 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:125 | --vsp-swatches-cyan-600 | #0891b2 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:126 | --vsp-swatches-cyan-700 | #0e7490 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:127 | --vsp-swatches-cyan-800 | #155e75 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:128 | --vsp-swatches-cyan-900 | #164e63 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:129 | --vsp-swatches-cyan-950 | #053345 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:130 | --vsp-swatches-indigo-50 | #eef2ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:131 | --vsp-swatches-indigo-100 | #e0e7ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:132 | --vsp-swatches-indigo-200 | #c7d2fe | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:133 | --vsp-swatches-indigo-300 | #a5b4fc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:134 | --vsp-swatches-indigo-400 | #818cf8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:135 | --vsp-swatches-indigo-500 | #6366f1 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:136 | --vsp-swatches-indigo-600 | #4f46e5 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:137 | --vsp-swatches-indigo-700 | #4338ca | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:138 | --vsp-swatches-indigo-800 | #3730a3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:139 | --vsp-swatches-indigo-900 | #312e81 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:140 | --vsp-swatches-indigo-950 | #1e1b4b | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:141 | --vsp-swatches-purple-50 | #eef2ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:142 | --vsp-swatches-purple-100 | #f3e8ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:143 | --vsp-swatches-purple-200 | #e9d5ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:144 | --vsp-swatches-purple-300 | #d8b4fe | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:145 | --vsp-swatches-purple-400 | #c084fc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:146 | --vsp-swatches-purple-500 | #a855f7 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:147 | --vsp-swatches-purple-600 | #9333ea | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:148 | --vsp-swatches-purple-700 | #7e22ce | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:149 | --vsp-swatches-purple-800 | #6b21a8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:150 | --vsp-swatches-purple-900 | #581c87 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:151 | --vsp-swatches-purple-950 | #3b0764 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:152 | --vsp-swatches-fuchsia-50 | #fdf4ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:153 | --vsp-swatches-fuchsia-100 | #fae8ff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:154 | --vsp-swatches-fuchsia-200 | #f5d0fe | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:155 | --vsp-swatches-fuchsia-300 | #f0abfc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:156 | --vsp-swatches-fuchsia-400 | #e879f9 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:157 | --vsp-swatches-fuchsia-500 | #d946ef | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:158 | --vsp-swatches-fuchsia-600 | #c026d3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:159 | --vsp-swatches-fuchsia-700 | #a21caf | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:160 | --vsp-swatches-fuchsia-800 | #86198f | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:161 | --vsp-swatches-fuchsia-900 | #701a75 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:162 | --vsp-swatches-fuchsia-950 | #4a044e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:163 | --vsp-neutral-dark-matter-25 | #dee9e6 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:164 | --vsp-neutral-dark-matter-50 | #cdddd8 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:165 | --vsp-neutral-dark-matter-100 | #bcd0ca | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:166 | --vsp-neutral-dark-matter-200 | #abc4bc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:167 | --vsp-neutral-dark-matter-300 | #89aa9f | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:168 | --vsp-neutral-dark-matter-400 | #679183 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:169 | --vsp-neutral-dark-matter-500 | #457867 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:170 | --vsp-neutral-dark-matter-600 | #376052 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:171 | --vsp-neutral-dark-matter-700 | #29483e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:172 | --vsp-neutral-dark-matter-750 | #1f3730 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:173 | --vsp-neutral-dark-matter-800 | #1c3029 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:174 | --vsp-neutral-dark-matter-850 | #15241f | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:175 | --vsp-neutral-dark-matter-900 | #13201c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:176 | --vsp-neutral-dark-matter-950 | #0e1815 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:177 | --vsp-neutral-dark-matter-1000 | #070c0a | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:178 | --vsp-neutral-dark-matter-00-opacity | #ffffff00 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:179 | --vsp-neutral-dark-matter-00 | #ffffff | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:180 | --vsp-neutral-dark-matter-opacity | #1c302999 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:181 | --vsp-xanhsm-cyan-10 | #edfafb | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:182 | --vsp-xanhsm-cyan-20 | #ccf2f4 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:183 | --vsp-xanhsm-cyan-30 | #afebee | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:184 | --vsp-xanhsm-cyan-40 | #8de2e7 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:185 | --vsp-xanhsm-cyan-50 | #6cdae0 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:186 | --vsp-xanhsm-cyan-60 | #4ed2d9 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:187 | --vsp-xanhsm-cyan-70 | #2dccd3 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:188 | --vsp-xanhsm-cyan-80 | #1d858b | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:189 | --vsp-xanhsm-cyan-90 | #0e4043 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:190 | --vsp-xanhsm-grey-10 | #f5f6f7 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:191 | --vsp-xanhsm-grey-20 | #eef1f2 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:192 | --vsp-xanhsm-grey-30 | #f2f2f4 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:193 | --vsp-xanhsm-grey-40 | #d0d9d9 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:194 | --vsp-xanhsm-grey-50 | #c3c6cc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:195 | --vsp-xanhsm-grey-60 | #a1aaab | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:196 | --vsp-xanhsm-grey-70 | #828b8c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:197 | --vsp-xanhsm-grey-80 | #606869 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:198 | --vsp-xanhsm-grey-90 | #3a3f40 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:199 | --vsp-xanhsm-grey-100 | #0a0c11 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:200 | --vsp-xanhsm-green-10 | #eefbf2 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:201 | --vsp-xanhsm-green-20 | #ccf4d6 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:202 | --vsp-xanhsm-green-30 | #afeebd | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:203 | --vsp-xanhsm-green-40 | #8de6a2 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:204 | --vsp-xanhsm-green-50 | #6bdf87 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:205 | --vsp-xanhsm-green-60 | #4ed971 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:206 | --vsp-xanhsm-green-70 | #29bd4e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:207 | --vsp-xanhsm-green-80 | #1d8b31 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:208 | --vsp-xanhsm-green-90 | #0e4317 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:209 | --vsp-xanhsm-red-10 | #fbf2ee | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:210 | --vsp-xanhsm-red-20 | #f4d3cc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:211 | --vsp-xanhsm-red-30 | #eeb9af | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:212 | --vsp-xanhsm-red-40 | #e69c8d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:213 | --vsp-xanhsm-red-50 | #df7f6b | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:214 | --vsp-xanhsm-red-60 | #d9654e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:215 | --vsp-xanhsm-red-70 | #d3492d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:216 | --vsp-xanhsm-red-80 | #8b301d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:217 | --vsp-xanhsm-red-90 | #43170e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:218 | --vsp-xanhsm-orange-10 | #fbf8ed | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:219 | --vsp-xanhsm-orange-20 | #f4eacc | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:220 | --vsp-xanhsm-orange-30 | #eedeaf | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:221 | --vsp-xanhsm-orange-40 | #e7d18d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:222 | --vsp-xanhsm-orange-50 | #e0c36c | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:223 | --vsp-xanhsm-orange-60 | #dab74e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:224 | --vsp-xanhsm-orange-70 | #d2a92d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:225 | --vsp-xanhsm-orange-80 | #8b6f1d | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:226 | --vsp-xanhsm-orange-90 | #43360e | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:227 | --vsp-main-section | #5c6e76 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:228 | --vsp-sub-section | #314a56 | light | vsp | :root | 0 / 0 / 0 | — |
| app/(vinclub)/vsp-tokens.css:327 | --fg-primary | #080808 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:328 | --fg-secondary | #262626 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:329 | --fg-tertiary | #737373 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:330 | --fg-inverse | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:331 | --fg-brand | #080808 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:332 | --fg-brand-secondary | #00b182 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:333 | --fg-info | #155dfc | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:334 | --fg-warning | #a16207 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:335 | --fg-danger | #eb002b | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:336 | --fg-success | #00b182 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:337 | --fg-white | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:338 | --fg-black | #080808 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:339 | --bg-surface-primary | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:340 | --bg-surface-primary-muted | #fdfdfd | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:341 | --bg-surface-primrary-evaluated | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:342 | --bg-surface-sub-primary | #fafafa | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:343 | --bg-surface-secondary | #f3f3f3 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:344 | --bg-surface-tertiary | #e5e5e5 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:345 | --bg-contextual-brand | #1f1f1f | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:346 | --bg-contextual-brand-subtle | #1f1f1f0d | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:347 | --bg-contextual-brand-secondary | #00b182 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:348 | --bg-contextual-brand-ssecondary-subtle | #1f1f1f0d | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:349 | --bg-contextual-brand-pressed | #121212 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:350 | --bg-contextual-info | #2b7fff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:351 | --bg-contextual-info-pressed | #155dfc | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:352 | --bg-contextual-warning | #eab308 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:353 | --bg-contextual-danger | #eb002b | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:354 | --bg-contextual-success | #00b182 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:355 | --bg-contextual-brand-subtle-alt | #fafafa | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:356 | --bg-contextual-info-subtle | #eff6ff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:357 | --bg-contextual-warning-subtle | #fefce8 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:358 | --bg-contextual-danger-subtle | #fde5ea | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:359 | --bg-contextual-success-subtle | #e5fcf6 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:360 | --bg-contextual-inverse | #080808 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:361 | --bg-contextual-white | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:362 | --bg-contextual-black | #080808 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:363 | --bg-contextual-overlay | #26262699 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:364 | --bg-contextual-overlay-evaluated | #ffffff99 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:365 | --bg-contextual-overlay-btn | #0a0a0a0d | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:366 | --border-bold-primary | #d4d4d4 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:367 | --border-primary | #e5e5e5 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:368 | --border-secondary | #f5f5f5 | light | vsp | :root | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(vinclub)/vsp-tokens.css:369 | --border-tertiary | #fafafa | light | vsp | :root | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:370 | --border-onsurface | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:371 | --border-brand | #121212 | light | vsp | :root | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(vinclub)/vsp-tokens.css:372 | --border-brand-secondary | #00b182 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:373 | --border-info | #06b6d4 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:374 | --border-warning | #eab308 | light | vsp | :root | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:375 | --border-danger | #eb002b | light | vsp | :root | 2 / 1 / 1 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:376 | --border-success | #00b182 | light | vsp | :root | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:377 | --decor-fg-lime | #84cc16 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:378 | --decor-fg-indigo | #6366f1 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:379 | --decor-fg-rose | #f43f5e | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:380 | --decor-fg-cyan | #06b6d4 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:381 | --decor-fg-green | #00dda3 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:382 | --decor-fg-purple | #a855f7 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:383 | --decor-fg-orange | #f97316 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:384 | --decor-fg-teal | #14b8a6 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:385 | --decor-fg-yellow | #eab308 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:386 | --decor-fg-fuchsia | #d946ef | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:387 | --decor-fg-blue | #2b7fff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:388 | --decor-bg-lime-subtle | #f7fee7 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:389 | --decor-bg-indigo-subtle | #eef2ff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:390 | --decor-bg-rose-subtle | #fff1f2 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:391 | --decor-bg-cyan-subtle | #ecfeff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:392 | --decor-bg-green-subtle | #e5fcf6 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:393 | --decor-bg-purple-subtle | #eef2ff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:394 | --decor-bg-orange-subtle | #fff7ed | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:395 | --decor-bg-teal-subtle | #f0fdfa | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:396 | --decor-bg-yellow-subtle | #fefce8 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:397 | --decor-bg-fuchsia-subtle | #fdf4ff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:398 | --decor-bg-blue-subtle | #eff6ff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:399 | --decor-bg-blue-subtle-2 | #ecfeff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:400 | --disabled-foreground | #a1a1a1 | light | vsp | :root | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:401 | --disabled-background | #e5e5e5 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:402 | --disabled-border | #f5f5f5 | light | vsp | :root | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(vinclub)/vsp-tokens.css:403 | --component-bg-toast | #262626 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:404 | --component-bg-island | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:405 | --component-bg-search | #f3f3f3 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:406 | --component-bg-secondary-btn | #0a0a0a0d | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:407 | --component-bg-masker-top | #ffffff00 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:408 | --component-bg-masker-bot | #ffffff | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:409 | --button-primary-drop-shadow-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:410 | --button-primary-inner-shadow-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:411 | --button-primary-border-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:412 | --button-secondary-border-color | #00000000 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:413 | --bg-contextual-progress-active | #376052 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:414 | --bg-contextual-overlay-strong | #080808cc | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:415 | --bg-contextual-glass | #ffffff29 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:416 | --border-glass | #ffffff59 | light | vsp | :root | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:417 | --fg-native | #080808 | light | vsp | :root | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:420 | --fg-primary | #fdfdfd | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:421 | --fg-secondary | #e5e5e5 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:422 | --fg-tertiary | #737373 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:423 | --fg-inverse | #080808 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:424 | --fg-brand | #080808 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:425 | --fg-brand-secondary | #00dda3 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:426 | --fg-info | #60a5fa | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:427 | --fg-warning | #facc15 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:428 | --fg-danger | #ef3355 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:429 | --fg-success | #00dda3 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:430 | --fg-white | #ffffff | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:431 | --fg-black | #080808 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:432 | --bg-surface-primary | #121212 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:433 | --bg-surface-primary-muted | #121212 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:434 | --bg-surface-primrary-evaluated | #171717 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:435 | --bg-surface-sub-primary | #171717 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:436 | --bg-surface-secondary | #262626 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:437 | --bg-surface-tertiary | #343434 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:438 | --bg-contextual-brand | #ffffff | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:439 | --bg-contextual-brand-subtle | #ffffff0d | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:440 | --bg-contextual-brand-secondary | #33e4b5 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:441 | --bg-contextual-brand-ssecondary-subtle | #ffffff0d | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:442 | --bg-contextual-brand-pressed | #fdfdfd | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:443 | --bg-contextual-info | #4c94f8 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:444 | --bg-contextual-info-pressed | #2b7fff | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:445 | --bg-contextual-warning | #facc15 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:446 | --bg-contextual-danger | #ef3355 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:447 | --bg-contextual-success | #00dda3 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:448 | --bg-contextual-brand-subtle-alt | #fafafa | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:449 | --bg-contextual-info-subtle | #162456 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:450 | --bg-contextual-warning-subtle | #422006 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:451 | --bg-contextual-danger-subtle | #2f0009 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:452 | --bg-contextual-success-subtle | #002c21 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:453 | --bg-contextual-inverse | #ffffff | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:454 | --bg-contextual-white | #ffffff | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:455 | --bg-contextual-black | #080808 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:456 | --bg-contextual-overlay | #00000066 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:457 | --bg-contextual-overlay-evaluated | #1e1e1e99 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:458 | --bg-contextual-overlay-btn | #ffffff1a | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:459 | --border-bold-primary | #404040 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:460 | --border-primary | #262626 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:461 | --border-secondary | #171717 | dark | vsp | .dark | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(vinclub)/vsp-tokens.css:462 | --border-tertiary | #121212 | dark | vsp | .dark | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:463 | --border-onsurface | #080808 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:464 | --border-brand | #121212 | dark | vsp | .dark | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(vinclub)/vsp-tokens.css:465 | --border-brand-secondary | #33e4b5 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:466 | --border-info | #22d3ee | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:467 | --border-warning | #eab308 | dark | vsp | .dark | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:468 | --border-danger | #ef3355 | dark | vsp | .dark | 2 / 1 / 1 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:469 | --border-success | #33e4b5 | dark | vsp | .dark | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:470 | --decor-fg-lime | #84cc16 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:471 | --decor-fg-indigo | #6366f1 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:472 | --decor-fg-rose | #f43f5e | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:473 | --decor-fg-cyan | #06b6d4 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:474 | --decor-fg-green | #00dda3 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:475 | --decor-fg-purple | #a855f7 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:476 | --decor-fg-orange | #f97316 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:477 | --decor-fg-teal | #14b8a6 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:478 | --decor-fg-yellow | #eab308 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:479 | --decor-fg-fuchsia | #d946ef | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:480 | --decor-fg-blue | #2b7fff | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:481 | --decor-bg-lime-subtle | #1a2e05 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:482 | --decor-bg-indigo-subtle | #1e1b4b | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:483 | --decor-bg-rose-subtle | #4c0519 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:484 | --decor-bg-cyan-subtle | #053345 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:485 | --decor-bg-green-subtle | #001610 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:486 | --decor-bg-purple-subtle | #3b0764 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:487 | --decor-bg-orange-subtle | #431407 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:488 | --decor-bg-teal-subtle | #042f2e | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:489 | --decor-bg-yellow-subtle | #422006 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:490 | --decor-bg-fuchsia-subtle | #4a044e | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:491 | --decor-bg-blue-subtle | #162456 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:492 | --decor-bg-blue-subtle-2 | #162456 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:493 | --disabled-foreground | #737373 | dark | vsp | .dark | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:494 | --disabled-background | #525252 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:495 | --disabled-border | #343434 | dark | vsp | .dark | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(vinclub)/vsp-tokens.css:496 | --component-bg-toast | #262626 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:497 | --component-bg-island | #171717 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:498 | --component-bg-search | #171717 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:499 | --component-bg-secondary-btn | #ffffff1a | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:500 | --component-bg-masker-top | #00000000 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:501 | --component-bg-masker-bot | #080808 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:502 | --button-primary-drop-shadow-color | #ffffff00 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:503 | --button-primary-inner-shadow-color | #ffffff00 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:504 | --button-primary-border-color | #ffffff00 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:505 | --button-secondary-border-color | #ffffff00 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:506 | --bg-contextual-progress-active | #679183 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:507 | --bg-contextual-overlay-strong | #000000cc | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:508 | --bg-contextual-glass | #ffffff29 | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:509 | --border-glass | #ffffff59 | dark | vsp | .dark | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:510 | --fg-native | #fdfdfd | dark | vsp | .dark | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:513 | --fg-primary | #080808 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:514 | --fg-secondary | #262626 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:515 | --fg-tertiary | #828b8c | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:516 | --fg-inverse | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:517 | --fg-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:518 | --fg-brand-secondary | #1d858b | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:519 | --fg-info | #155dfc | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:520 | --fg-warning | #8b6f1d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:521 | --fg-danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:522 | --fg-success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:523 | --fg-white | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:524 | --fg-black | #080808 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:525 | --bg-surface-primary | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:526 | --bg-surface-primary-muted | #fdfdfd | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:527 | --bg-surface-primrary-evaluated | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:528 | --bg-surface-sub-primary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:529 | --bg-surface-secondary | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:530 | --bg-surface-tertiary | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:531 | --bg-contextual-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:532 | --bg-contextual-brand-subtle | #2dccd30d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:533 | --bg-contextual-brand-secondary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:534 | --bg-contextual-brand-ssecondary-subtle | #2dccd30d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:535 | --bg-contextual-brand-pressed | #1d858b | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:536 | --bg-contextual-info | #2b7fff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:537 | --bg-contextual-info-pressed | #155dfc | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:538 | --bg-contextual-warning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:539 | --bg-contextual-danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:540 | --bg-contextual-success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:541 | --bg-contextual-brand-subtle-alt | #edfafb | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:542 | --bg-contextual-info-subtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:543 | --bg-contextual-warning-subtle | #fbf8ed | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:544 | --bg-contextual-danger-subtle | #fbf2ee | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:545 | --bg-contextual-success-subtle | #eefbf2 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:546 | --bg-contextual-inverse | #080808 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:547 | --bg-contextual-white | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:548 | --bg-contextual-black | #080808 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:549 | --bg-contextual-overlay | #26262699 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:550 | --bg-contextual-overlay-evaluated | #ffffff99 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:551 | --bg-contextual-overlay-btn | #0a0a0a0d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:552 | --border-bold-primary | #d0d9d9 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:553 | --border-primary | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:554 | --border-secondary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"] | 29 / 0 / 1 | 11 / 29 / 1 |
| app/(vinclub)/vsp-tokens.css:555 | --border-tertiary | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"] | 2 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:556 | --border-onsurface | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:557 | --border-brand | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"] | 12 / 0 / 0 | 6 / 15 / 0 |
| app/(vinclub)/vsp-tokens.css:558 | --border-brand-secondary | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:559 | --border-info | #06b6d4 | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:560 | --border-warning | #d2a92d | brand-gsm | gsm | [data-brand="gsm"] | 10 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:561 | --border-danger | #d3492d | brand-gsm | gsm | [data-brand="gsm"] | 2 / 1 / 1 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:562 | --border-success | #29bd4e | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 2 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:563 | --decor-fg-lime | #84cc16 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:564 | --decor-fg-indigo | #6366f1 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:565 | --decor-fg-rose | #f43f5e | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:566 | --decor-fg-cyan | #06b6d4 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:567 | --decor-fg-green | #00dda3 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:568 | --decor-fg-purple | #a855f7 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:569 | --decor-fg-orange | #f97316 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:570 | --decor-fg-teal | #14b8a6 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:571 | --decor-fg-yellow | #eab308 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:572 | --decor-fg-fuchsia | #d946ef | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:573 | --decor-fg-blue | #2b7fff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:574 | --decor-bg-lime-subtle | #f7fee7 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:575 | --decor-bg-indigo-subtle | #eef2ff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:576 | --decor-bg-rose-subtle | #fff1f2 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:577 | --decor-bg-cyan-subtle | #ecfeff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:578 | --decor-bg-green-subtle | #e5fcf6 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:579 | --decor-bg-purple-subtle | #eef2ff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:580 | --decor-bg-orange-subtle | #fff7ed | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:581 | --decor-bg-teal-subtle | #f0fdfa | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:582 | --decor-bg-yellow-subtle | #fefce8 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:583 | --decor-bg-fuchsia-subtle | #fdf4ff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:584 | --decor-bg-blue-subtle | #eff6ff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:585 | --decor-bg-blue-subtle-2 | #ecfeff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:586 | --disabled-foreground | #a1aaab | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:587 | --disabled-background | #e5e5e5 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:588 | --disabled-border | #f5f6f7 | brand-gsm | gsm | [data-brand="gsm"] | 9 / 3 / 4 | 0 / 3 / 6 |
| app/(vinclub)/vsp-tokens.css:589 | --component-bg-toast | #262626 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:590 | --component-bg-island | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:591 | --component-bg-search | #eef1f2 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:592 | --component-bg-secondary-btn | #0a0a0a0d | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:593 | --component-bg-masker-top | #ffffff00 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:594 | --component-bg-masker-bot | #ffffff | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:595 | --button-primary-drop-shadow-color | #00000008 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:596 | --button-primary-inner-shadow-color | #ffffff1f | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:597 | --button-primary-border-color | #00000021 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:598 | --button-secondary-border-color | #00000021 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:599 | --bg-contextual-progress-active | #2dccd3 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:600 | --bg-contextual-overlay-strong | #080808cc | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:601 | --bg-contextual-glass | #ffffff29 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:602 | --border-glass | #ffffff59 | brand-gsm | gsm | [data-brand="gsm"] | 1 / 0 / 0 | 3 / 0 / 0 |
| app/(vinclub)/vsp-tokens.css:603 | --fg-native | #0a0c11 | brand-gsm | gsm | [data-brand="gsm"] | 0 / 0 / 0 | 0 / 0 / 0 |

## Proposed palette

Only existing values; no interpolation. Hue/step names are preserved where available; historical supplemental steps start at 1001.

| Token | Existing value |
|---|---|
| color.palette.blue.100 | #eff6ff |
| color.palette.blue.200 | #bfdbfe |
| color.palette.blue.300 | #93c5fd |
| color.palette.blue.400 | #60a5fa |
| color.palette.blue.450 | #4c94f8 |
| color.palette.blue.500 | #2b7fff |
| color.palette.blue.600 | #155dfc |
| color.palette.blue.800 | #193cb8 |
| color.palette.blue.900 | #1c398e |
| color.palette.blue.950 | #162456 |
| color.palette.blue.1001 | #006bad |
| color.palette.blue.1002 | #0079a8 |
| color.palette.blue.1003 | #0089bb |
| color.palette.blue.1004 | #0a84ff |
| color.palette.blue.1005 | #0a1d36 |
| color.palette.blue.1006 | #6b7899 |
| color.palette.blue.1007 | #0b1222 |
| color.palette.blue.1008 | #7abfe9 |
| color.palette.blue.1009 | #7f8aab |
| color.palette.blue.1010 | #0d3f9c |
| color.palette.blue.1011 | #8494b1 |
| color.palette.blue.1012 | #879397 |
| color.palette.blue.1013 | #8898ab |
| color.palette.blue.1014 | #90909c |
| color.palette.blue.1015 | #93b4f0 |
| color.palette.blue.1016 | #9ab8ff |
| color.palette.blue.1017 | #9ad9ff |
| color.palette.blue.1018 | #9baec5 |
| color.palette.blue.1019 | #9c9ee4 |
| color.palette.blue.1020 | #10121c |
| color.palette.blue.1021 | #101b9f |
| color.palette.blue.1022 | #a293ee |
| color.palette.blue.1023 | #a2a1ad |
| color.palette.blue.1024 | #a38bff |
| color.palette.blue.1025 | #a8d2ff |
| color.palette.blue.1026 | rgba(17, 26, 46, 0.6) |
| color.palette.blue.1027 | #111a2e |
| color.palette.blue.1028 | #111d35 |
| color.palette.blue.1029 | #abb0ba |
| color.palette.blue.1030 | #c3ccd9 |
| color.palette.blue.1031 | #c6d8e5 |
| color.palette.blue.1032 | #1464f4 |
| color.palette.blue.1033 | #141a2b |
| color.palette.blue.1034 | #142028 |
| color.palette.blue.1035 | #c8d9e4 |
| color.palette.blue.1036 | #cbd9e7 |
| color.palette.blue.1037 | #cfdee8 |
| color.palette.blue.1038 | #cfe9ff |
| color.palette.blue.1039 | #d1d9e0 |
| color.palette.blue.1040 | rgba(214, 236, 255, .3) |
| color.palette.blue.1041 | #161922 |
| color.palette.blue.1042 | #dce1f4 |
| color.palette.blue.1043 | #dce9f2 |
| color.palette.blue.1044 | #e0f7ff |
| color.palette.blue.1045 | #e3eff8 |
| color.palette.blue.1046 | #171e2a |
| color.palette.blue.1047 | #173a68 |
| color.palette.blue.1048 | #e6ebf2 |
| color.palette.blue.1049 | #e8f0f5 |
| color.palette.blue.1050 | #ecf8ff |
| color.palette.blue.1051 | #f0edff |
| color.palette.blue.1052 | #f0f7ff |
| color.palette.blue.1053 | #f3f8ff |
| color.palette.blue.1054 | #f5f2ff |
| color.palette.blue.1055 | #1a2540 |
| color.palette.blue.1056 | #1cb0f6 |
| color.palette.blue.1057 | #031d2766 |
| color.palette.blue.1058 | #1e3a8a |
| color.palette.blue.1059 | #1f2f4d |
| color.palette.blue.1060 | #22355a |
| color.palette.blue.1061 | #247c9b |
| color.palette.blue.1062 | #24304d |
| color.palette.blue.1063 | #263346 |
| color.palette.blue.1064 | #2e3b5c |
| color.palette.blue.1065 | #2f6bff |
| color.palette.blue.1066 | #314a56 |
| color.palette.blue.1067 | rgba(5, 10, 24, 0.5) |
| color.palette.blue.1068 | rgba(5, 10, 24, 0.82) |
| color.palette.blue.1069 | #050a18 |
| color.palette.blue.1070 | #323a43 |
| color.palette.blue.1071 | #3d7bff |
| color.palette.blue.1072 | #3d4a6b |
| color.palette.blue.1073 | #5c6e76 |
| color.palette.green.50 | #e5fcf6 |
| color.palette.green.100 | #ccf8ed |
| color.palette.green.200 | #99f1da |
| color.palette.green.300 | #66ebc8 |
| color.palette.green.400 | #33e4b5 |
| color.palette.green.500 | #00dda3 |
| color.palette.green.600 | #00b182 |
| color.palette.green.700 | #008562 |
| color.palette.green.800 | #005841 |
| color.palette.green.900 | #002c21 |
| color.palette.green.950 | #001610 |
| color.palette.green.1001 | #00854a |
| color.palette.green.1002 | #00b1820d |
| color.palette.green.1003 | #65705f |
| color.palette.green.1004 | #687062 |
| color.palette.green.1005 | #6e9b61 |
| color.palette.green.1006 | #70c6a9 |
| color.palette.green.1007 | #747c6d |
| color.palette.green.1008 | #78b677 |
| color.palette.green.1009 | #7fd7b6 |
| color.palette.green.1010 | #82b885 |
| color.palette.green.1011 | #86d8b8 |
| color.palette.green.1012 | #88d946 |
| color.palette.green.1013 | #a1f293 |
| color.palette.green.1014 | #b3d8a9 |
| color.palette.green.1015 | #b8d5cd |
| color.palette.green.1016 | #b9ffb0 |
| color.palette.green.1017 | #c7f0ae |
| color.palette.green.1018 | #14231b |
| color.palette.green.1019 | #c9eab7 |
| color.palette.green.1020 | #cbe1d7 |
| color.palette.green.1021 | #ccebd3 |
| color.palette.green.1022 | #d1edc9 |
| color.palette.green.1023 | #15803d |
| color.palette.green.1024 | #d3e2c7 |
| color.palette.green.1025 | #d6e3ca |
| color.palette.green.1026 | #dbf7eb |
| color.palette.green.1027 | #dceae6 |
| color.palette.green.1028 | #dcebdc |
| color.palette.green.1029 | #e1ead9 |
| color.palette.green.1030 | #e2eed7 |
| color.palette.green.1031 | #e4efd9 |
| color.palette.green.1032 | #e7f5da |
| color.palette.green.1033 | #e9f4e0 |
| color.palette.green.1034 | #f1f8ea |
| color.palette.green.1035 | #1c302999 |
| color.palette.green.1036 | #1c4a3c |
| color.palette.green.1037 | #1d4d3f |
| color.palette.green.1038 | #208c4b |
| color.palette.green.1039 | #23372a |
| color.palette.green.1040 | #234b1b |
| color.palette.green.1041 | #253525 |
| color.palette.green.1042 | #296b4d |
| color.palette.green.1043 | #2e3e29 |
| color.palette.green.1044 | #2fe0b0 |
| color.palette.green.1045 | #325c4c |
| color.palette.green.1046 | #33e4b50d |
| color.palette.green.1047 | #344432 |
| color.palette.green.1048 | #35492e |
| color.palette.green.1049 | #35604a |
| color.palette.green.1050 | #36422c12 |
| color.palette.green.1051 | #36422c20 |
| color.palette.green.1052 | #396850 |
| color.palette.green.1053 | #3a6951 |
| color.palette.green.1054 | #416c3c |
| color.palette.green.1055 | #456924 |
| color.palette.green.1056 | #477c2b |
| color.palette.green.1057 | #4ade80 |
| color.palette.green.1058 | #547b3b |
| color.palette.green.1059 | #557d49 |
| color.palette.green.1060 | #55992f |
| color.palette.green.1061 | #58cc02 |
| color.palette.green.1062 | #5c9064 |
| color.palette.green.1063 | #60994e |
| color.palette.green.1064 | #63775b |
| color.palette.grey.0 | #fff |
| color.palette.grey.25 | #fdfdfd |
| color.palette.grey.50 | #fafafa |
| color.palette.grey.75 | #f7f7f7 |
| color.palette.grey.100 | #f5f5f5 |
| color.palette.grey.150 | #f3f3f3 |
| color.palette.grey.200 | #e5e5e5 |
| color.palette.grey.300 | #d4d4d4 |
| color.palette.grey.400 | #a1a1a1 |
| color.palette.grey.500 | #737373 |
| color.palette.grey.600 | #525252 |
| color.palette.grey.700 | #404040 |
| color.palette.grey.750 | #343434 |
| color.palette.grey.800 | #262626 |
| color.palette.grey.850 | #1f1f1f |
| color.palette.grey.900 | #171717 |
| color.palette.grey.950 | #121212 |
| color.palette.grey.1000 | #080808 |
| color.palette.grey.1001 | #00000000 |
| color.palette.grey.1002 | rgba(0, 0, 0, 0.03) |
| color.palette.grey.1003 | #00000008 |
| color.palette.grey.1004 | rgba(0, 0, 0, 0.04) |
| color.palette.grey.1005 | rgba(0, 0, 0, 0.06) |
| color.palette.grey.1006 | rgba(0, 0, 0, .07) |
| color.palette.grey.1007 | rgba(0, 0, 0, 0.10) |
| color.palette.grey.1008 | #0000001a |
| color.palette.grey.1009 | rgba(0, 0, 0, 0.12) |
| color.palette.grey.1010 | #00000021 |
| color.palette.grey.1011 | rgba(0, 0, 0, 0.13) |
| color.palette.grey.1012 | #0002 |
| color.palette.grey.1013 | rgba(0, 0, 0, .14) |
| color.palette.grey.1014 | #00000026 |
| color.palette.grey.1015 | rgba(0, 0, 0, 0.15) |
| color.palette.grey.1016 | rgba(0, 0, 0, 0.16) |
| color.palette.grey.1017 | rgba(0,0,0,.18) |
| color.palette.grey.1018 | rgba(0, 0, 0, 0.20) |
| color.palette.grey.1019 | rgba(0, 0, 0, .22) |
| color.palette.grey.1020 | rgba(0, 0, 0, .24) |
| color.palette.grey.1021 | rgba(0, 0, 0, .25) |
| color.palette.grey.1022 | rgba(0, 0, 0, .26) |
| color.palette.grey.1023 | #0004 |
| color.palette.grey.1024 | rgba(0,0,0,.28) |
| color.palette.grey.1025 | rgba(0, 0, 0, 0.30) |
| color.palette.grey.1026 | #0000004d |
| color.palette.grey.1027 | rgba(0, 0, 0, .32) |
| color.palette.grey.1028 | rgba(0, 0, 0, .34) |
| color.palette.grey.1029 | rgba(0, 0, 0, .38) |
| color.palette.grey.1030 | #00000066 |
| color.palette.grey.1031 | rgba(0, 0, 0, .42) |
| color.palette.grey.1032 | rgba(0, 0, 0, .44) |
| color.palette.grey.1033 | rgba(0, 0, 0, .45) |
| color.palette.grey.1034 | rgba(0, 0, 0, .46) |
| color.palette.grey.1035 | rgba(0, 0, 0, .5) |
| color.palette.grey.1036 | rgba(0, 0, 0, .55) |
| color.palette.grey.1037 | rgba(0, 0, 0, .58) |
| color.palette.grey.1038 | rgba(0, 0, 0, .6) |
| color.palette.grey.1039 | #000b |
| color.palette.grey.1040 | #000000cc |
| color.palette.grey.1041 | black |
| color.palette.grey.1042 | rgba(10, 10, 10, 0.05) |
| color.palette.grey.1043 | #0a0a0a0d |
| color.palette.grey.1044 | #0a0a0a |
| color.palette.grey.1045 | rgba(10, 5, 4, .42) |
| color.palette.grey.1046 | #0a0806 |
| color.palette.grey.1047 | #666 |
| color.palette.grey.1048 | #6b6b6b |
| color.palette.grey.1049 | #6d6663 |
| color.palette.grey.1050 | #0b0b0b |
| color.palette.grey.1051 | #0b0906 |
| color.palette.grey.1052 | #74777b |
| color.palette.grey.1053 | #0c0c0c |
| color.palette.grey.1054 | #0c0c0d |
| color.palette.grey.1055 | rgba(120, 120, 120, .14) |
| color.palette.grey.1056 | rgba(128, 128, 128, .22) |
| color.palette.grey.1057 | rgba(128, 128, 128, .36) |
| color.palette.grey.1058 | #818681 |
| color.palette.grey.1059 | #0d0d0d |
| color.palette.grey.1060 | #888 |
| color.palette.grey.1061 | #8a8a8a |
| color.palette.grey.1062 | #8a8d91 |
| color.palette.grey.1063 | #0e0b08 |
| color.palette.grey.1064 | rgba(14, 14, 14, .56) |
| color.palette.grey.1065 | rgba(14, 14, 14, .78) |
| color.palette.grey.1066 | #8c8c8c |
| color.palette.grey.1067 | #8f9296 |
| color.palette.grey.1068 | #949a93 |
| color.palette.grey.1069 | #0f0f0f |
| color.palette.grey.1070 | rgba(15,17,23,.78) |
| color.palette.grey.1071 | #999 |
| color.palette.grey.1072 | #9a9da1 |
| color.palette.grey.1073 | #9da0a5 |
| color.palette.grey.1074 | #100c06 |
| color.palette.grey.1075 | #100f0c |
| color.palette.grey.1076 | #101010 |
| color.palette.grey.1077 | #101113 |
| color.palette.grey.1078 | #a2a5a9 |
| color.palette.grey.1079 | #a3a3a1 |
| color.palette.grey.1080 | #a3a3a3 |
| color.palette.grey.1081 | #a9acb0 |
| color.palette.grey.1082 | #11100f |
| color.palette.grey.1083 | #111111 |
| color.palette.grey.1084 | #111211 |
| color.palette.grey.1085 | #111715 |
| color.palette.grey.1086 | #aaa |
| color.palette.grey.1087 | #afafaf |
| color.palette.grey.1088 | #b0b0b0 |
| color.palette.grey.1089 | #12100c |
| color.palette.grey.1090 | #b4b4bf |
| color.palette.grey.1091 | #b4b7bb |
| color.palette.grey.1092 | #bcbcbc |
| color.palette.grey.1093 | #130e08 |
| color.palette.grey.1094 | #131313 |
| color.palette.grey.1095 | #131416 |
| color.palette.grey.1096 | #c1c7bc |
| color.palette.grey.1097 | #c2c4c8 |
| color.palette.grey.1098 | #c3c5c8 |
| color.palette.grey.1099 | #c4c4c2 |
| color.palette.grey.1100 | #c4c4c4 |
| color.palette.grey.1101 | #c5c5c5 |
| color.palette.grey.1102 | #c7c7c7 |
| color.palette.grey.1103 | #14100a |
| color.palette.grey.1104 | #141210 |
| color.palette.grey.1105 | #141313 |
| color.palette.grey.1106 | #141416 |
| color.palette.grey.1107 | #c9cacd |
| color.palette.grey.1108 | #c9cbce |
| color.palette.grey.1109 | #cfd1d4 |
| color.palette.grey.1110 | rgba(209, 212, 219, .92) |
| color.palette.grey.1111 | #151515 |
| color.palette.grey.1112 | rgba(21,23,31,.82) |
| color.palette.grey.1113 | #d5cdd3 |
| color.palette.grey.1114 | #d8d9dc |
| color.palette.grey.1115 | #d9d9db |
| color.palette.grey.1116 | #d9dbde |
| color.palette.grey.1117 | #16120b |
| color.palette.grey.1118 | #16120e |
| color.palette.grey.1119 | rgba(22, 22, 22, .86) |
| color.palette.grey.1120 | #16181a |
| color.palette.grey.1121 | #ddd |
| color.palette.grey.1122 | #dedfd5 |
| color.palette.grey.1123 | #dfe0e3 |
| color.palette.grey.1124 | #e1e4db |
| color.palette.grey.1125 | #e2e5de |
| color.palette.grey.1126 | #e2ebe4 |
| color.palette.grey.1127 | #e3e4e6 |
| color.palette.grey.1128 | #e4e5e7 |
| color.palette.grey.1129 | #171513 |
| color.palette.grey.1130 | #17171a |
| color.palette.grey.1131 | #17181a |
| color.palette.grey.1132 | #171b1a |
| color.palette.grey.1133 | #e6e7e9 |
| color.palette.grey.1134 | #e6e9ee |
| color.palette.grey.1135 | #e7e5e1 |
| color.palette.grey.1136 | #e8ebe5 |
| color.palette.grey.1137 | #e9e5f0 |
| color.palette.grey.1138 | #e9e7e4 |
| color.palette.grey.1139 | #e9eaec |
| color.palette.grey.1140 | #e9ebe5 |
| color.palette.grey.1141 | #eaece3 |
| color.palette.grey.1142 | #ececec |
| color.palette.grey.1143 | rgba(236,237,240,.2) |
| color.palette.grey.1144 | #ecedf0 |
| color.palette.grey.1145 | #ecefed |
| color.palette.grey.1146 | #edf3e8 |
| color.palette.grey.1147 | #edf3e9 |
| color.palette.grey.1148 | #eee3ec |
| color.palette.grey.1149 | #eeece8 |
| color.palette.grey.1150 | #eeeee7 |
| color.palette.grey.1151 | #eee |
| color.palette.grey.1152 | #eef1e8 |
| color.palette.grey.1153 | #efe9ec |
| color.palette.grey.1154 | #efedea |
| color.palette.grey.1155 | #efefef |
| color.palette.grey.1156 | #eff0f5 |
| color.palette.grey.1157 | #181717 |
| color.palette.grey.1158 | #181818 |
| color.palette.grey.1159 | #18181a |
| color.palette.grey.1160 | #181c1b |
| color.palette.grey.1161 | rgba(24, 28, 31, .6) |
| color.palette.grey.1162 | #181c1f |
| color.palette.grey.1163 | #f0ede5 |
| color.palette.grey.1164 | #f1ece6 |
| color.palette.grey.1165 | #f1f1e9 |
| color.palette.grey.1166 | #f1f1f1 |
| color.palette.grey.1167 | #f2f7f4 |
| color.palette.grey.1168 | #f3f4ee |
| color.palette.grey.1169 | #f3f4f0 |
| color.palette.grey.1170 | #f3f5f9 |
| color.palette.grey.1171 | #f3f8f3 |
| color.palette.grey.1172 | #f4f2f2 |
| color.palette.grey.1173 | #f4f3f0 |
| color.palette.grey.1174 | #f4f3f1 |
| color.palette.grey.1175 | #f4f4f3 |
| color.palette.grey.1176 | #f4f4f4 |
| color.palette.grey.1177 | #f4f5f6 |
| color.palette.grey.1178 | #f4f7f7 |
| color.palette.grey.1179 | #f4f8ff |
| color.palette.grey.1180 | #f5f4f2 |
| color.palette.grey.1181 | #f5f5f4 |
| color.palette.grey.1182 | #f5f5f7 |
| color.palette.grey.1183 | #f5f6f4 |
| color.palette.grey.1184 | #f5f7f7 |
| color.palette.grey.1185 | #f5f8ff |
| color.palette.grey.1186 | #f6f6f5 |
| color.palette.grey.1187 | #f7f7f6 |
| color.palette.grey.1188 | #f7f7f8 |
| color.palette.grey.1189 | #f8f5f1 |
| color.palette.grey.1190 | #f8f8f9 |
| color.palette.grey.1191 | #f8faff |
| color.palette.grey.1192 | #191919 |
| color.palette.grey.1193 | #fafbfb |
| color.palette.grey.1194 | #fbfaf8 |
| color.palette.grey.1195 | #fcfaf4 |
| color.palette.grey.1196 | #fcfbf9 |
| color.palette.grey.1197 | #fcfcfb |
| color.palette.grey.1198 | #fcfefa |
| color.palette.grey.1199 | #fdfdfd0d |
| color.palette.grey.1200 | rgba(255, 250, 244, .85) |
| color.palette.grey.1201 | #fffdf800 |
| color.palette.grey.1202 | #fffdf8f5 |
| color.palette.grey.1203 | #fffdf8 |
| color.palette.grey.1204 | #fffdf9 |
| color.palette.grey.1205 | #fffefa |
| color.palette.grey.1206 | #fffeff |
| color.palette.grey.1207 | #ffffff00 |
| color.palette.grey.1208 | rgba(255, 255, 255, .02) |
| color.palette.grey.1209 | rgba(255, 255, 255, .03) |
| color.palette.grey.1210 | rgba(255, 255, 255, .04) |
| color.palette.grey.1211 | rgba(255, 255, 255, .05) |
| color.palette.grey.1212 | #ffffff0d |
| color.palette.grey.1213 | rgba(255, 255, 255, .06) |
| color.palette.grey.1214 | rgba(255,255,255,.065) |
| color.palette.grey.1215 | rgba(255, 255, 255, .07) |
| color.palette.grey.1216 | rgba(255, 255, 255, .08) |
| color.palette.grey.1217 | rgba(255, 255, 255, .09) |
| color.palette.grey.1218 | rgba(255, 255, 255, 0.10) |
| color.palette.grey.1219 | #ffffff1a |
| color.palette.grey.1220 | rgba(255, 255, 255, 0.12) |
| color.palette.grey.1221 | #ffffff1f |
| color.palette.grey.1222 | rgba(255, 255, 255, .13) |
| color.palette.grey.1223 | rgba(255,255,255,.14) |
| color.palette.grey.1224 | rgba(255, 255, 255, 0.16) |
| color.palette.grey.1225 | #ffffff29 |
| color.palette.grey.1226 | rgba(255, 255, 255, .18) |
| color.palette.grey.1227 | rgba(255, 255, 255, .2) |
| color.palette.grey.1228 | rgba(255, 255, 255, .22) |
| color.palette.grey.1229 | #ffffff3d |
| color.palette.grey.1230 | rgba(255, 255, 255, .24) |
| color.palette.grey.1231 | rgba(255, 255, 255, .25) |
| color.palette.grey.1232 | rgba(255, 255, 255, .26) |
| color.palette.grey.1233 | rgba(255, 255, 255, .28) |
| color.palette.grey.1234 | rgba(255, 255, 255, .3) |
| color.palette.grey.1235 | rgba(255, 255, 255, .34) |
| color.palette.grey.1236 | #ffffff59 |
| color.palette.grey.1237 | rgba(255, 255, 255, 0.35) |
| color.palette.grey.1238 | rgba(255, 255, 255, .36) |
| color.palette.grey.1239 | rgba(255, 255, 255, .4) |
| color.palette.grey.1240 | rgba(255, 255, 255, .42) |
| color.palette.grey.1241 | rgba(255, 255, 255, .45) |
| color.palette.grey.1242 | rgba(255, 255, 255, .46) |
| color.palette.grey.1243 | rgba(255, 255, 255, .5) |
| color.palette.grey.1244 | rgba(255, 255, 255, .55) |
| color.palette.grey.1245 | rgba(255, 255, 255, .58) |
| color.palette.grey.1246 | #ffffff99 |
| color.palette.grey.1247 | rgba(255, 255, 255, .62) |
| color.palette.grey.1248 | rgba(255,255,255,.64) |
| color.palette.grey.1249 | rgba(255, 255, 255, .65) |
| color.palette.grey.1250 | rgba(255, 255, 255, .7) |
| color.palette.grey.1251 | rgba(255, 255, 255, .72) |
| color.palette.grey.1252 | rgba(255, 255, 255, .75) |
| color.palette.grey.1253 | rgba(255, 255, 255, .78) |
| color.palette.grey.1254 | rgba(255, 255, 255, .8) |
| color.palette.grey.1255 | rgba(255, 255, 255, .82) |
| color.palette.grey.1256 | rgba(255, 255, 255, .86) |
| color.palette.grey.1257 | rgba(255, 255, 255, .9) |
| color.palette.grey.1258 | #fffffff0 |
| color.palette.grey.1259 | rgba(255, 255, 255, .95) |
| color.palette.grey.1260 | rgba(26,22,17,.84) |
| color.palette.grey.1261 | #1a1611 |
| color.palette.grey.1262 | #1b1a19 |
| color.palette.grey.1263 | #1b1b1b |
| color.palette.grey.1264 | #1b1c1d |
| color.palette.grey.1265 | #1b1d1c |
| color.palette.grey.1266 | #1c1715 |
| color.palette.grey.1267 | #1c1c1c |
| color.palette.grey.1268 | #1c1c1e |
| color.palette.grey.1269 | #030303 |
| color.palette.grey.1270 | #1e1e1e99 |
| color.palette.grey.1271 | rgba(30, 30, 30, .8) |
| color.palette.grey.1272 | #1e1e1e |
| color.palette.grey.1273 | rgba(31, 26, 24, .02) |
| color.palette.grey.1274 | rgba(31, 26, 24, .03) |
| color.palette.grey.1275 | rgba(31, 26, 24, .04) |
| color.palette.grey.1276 | rgba(31, 26, 24, .05) |
| color.palette.grey.1277 | rgba(31, 26, 24, .06) |
| color.palette.grey.1278 | rgba(31, 26, 24, .07) |
| color.palette.grey.1279 | rgba(31, 26, 24, .08) |
| color.palette.grey.1280 | rgba(31, 26, 24, .09) |
| color.palette.grey.1281 | rgba(31, 26, 24, .1) |
| color.palette.grey.1282 | rgba(31, 26, 24, .12) |
| color.palette.grey.1283 | rgba(31, 26, 24, .13) |
| color.palette.grey.1284 | rgba(31, 26, 24, .14) |
| color.palette.grey.1285 | rgba(31, 26, 24, .15) |
| color.palette.grey.1286 | rgba(31, 26, 24, .16) |
| color.palette.grey.1287 | rgba(31,26,24,.18) |
| color.palette.grey.1288 | rgba(31, 26, 24, .2) |
| color.palette.grey.1289 | rgba(31, 26, 24, .22) |
| color.palette.grey.1290 | #1f1a18 |
| color.palette.grey.1291 | #1f1f1f0d |
| color.palette.grey.1292 | #1f2124 |
| color.palette.grey.1293 | #201e19 |
| color.palette.grey.1294 | #20201e |
| color.palette.grey.1295 | #202020 |
| color.palette.grey.1296 | #202924 |
| color.palette.grey.1297 | #222 |
| color.palette.grey.1298 | #24211c |
| color.palette.grey.1299 | #24242499 |
| color.palette.grey.1300 | rgba(36, 36, 36, .84) |
| color.palette.grey.1301 | #242424 |
| color.palette.grey.1302 | #24262a |
| color.palette.grey.1303 | #24292712 |
| color.palette.grey.1304 | #24292766 |
| color.palette.grey.1305 | #242927 |
| color.palette.grey.1306 | #252525 |
| color.palette.grey.1307 | #252b28 |
| color.palette.grey.1308 | #26262699 |
| color.palette.grey.1309 | rgba(38, 38, 38, .72) |
| color.palette.grey.1310 | rgba(38, 38, 38, .82) |
| color.palette.grey.1311 | rgba(38, 38, 38, .84) |
| color.palette.grey.1312 | #26262a |
| color.palette.grey.1313 | #272d2a |
| color.palette.grey.1314 | #040302 |
| color.palette.grey.1315 | #282828 |
| color.palette.grey.1316 | rgba(40, 42, 46, .5) |
| color.palette.grey.1317 | #292728 |
| color.palette.grey.1318 | #292f28 |
| color.palette.grey.1319 | #2a2a2b |
| color.palette.grey.1320 | #2b2b2c |
| color.palette.grey.1321 | rgba(43, 43, 46, .94) |
| color.palette.grey.1322 | #2b2d30 |
| color.palette.grey.1323 | #2c2c2c |
| color.palette.grey.1324 | #2e2e2e |
| color.palette.grey.1325 | #302d25 |
| color.palette.grey.1326 | #30372f |
| color.palette.grey.1327 | #050505 |
| color.palette.grey.1328 | #33363a |
| color.palette.grey.1329 | #363636 |
| color.palette.grey.1330 | #3a3d42 |
| color.palette.grey.1331 | #3a4040 |
| color.palette.grey.1332 | #3b3832 |
| color.palette.grey.1333 | #3b3e43 |
| color.palette.grey.1334 | #060606 |
| color.palette.grey.1335 | #454d4e |
| color.palette.grey.1336 | #464646 |
| color.palette.grey.1337 | #4b4b4b |
| color.palette.grey.1338 | #4c4b47 |
| color.palette.grey.1339 | rgba(8,10,15,.72) |
| color.palette.grey.1340 | rgba(8, 4, 3, .42) |
| color.palette.grey.1341 | #080807 |
| color.palette.grey.1342 | #0808081a |
| color.palette.grey.1343 | #08080833 |
| color.palette.grey.1344 | #080808cc |
| color.palette.grey.1345 | rgba(8, 8, 9, .52) |
| color.palette.grey.1346 | #080910 |
| color.palette.grey.1347 | #54575c |
| color.palette.grey.1348 | #55534d |
| color.palette.grey.1349 | #5c5c5c |
| color.palette.grey.1350 | #5c5e62 |
| color.palette.lime.50 | #f7fee7 |
| color.palette.lime.100 | #ecfccb |
| color.palette.lime.200 | #d9f99d |
| color.palette.lime.300 | #bef264 |
| color.palette.lime.400 | #a3e635 |
| color.palette.lime.500 | #84cc16 |
| color.palette.lime.600 | #65a30d |
| color.palette.lime.700 | #4d7c0f |
| color.palette.lime.800 | #3f6212 |
| color.palette.lime.900 | #365314 |
| color.palette.lime.950 | #1a2e05 |
| color.palette.lime.1001 | #7e8c65 |
| color.palette.lime.1002 | #858b7e |
| color.palette.lime.1003 | #8fbd35 |
| color.palette.lime.1004 | #91a777 |
| color.palette.lime.1005 | #96aa7b |
| color.palette.lime.1006 | #98c743 |
| color.palette.lime.1007 | #afdf5a |
| color.palette.lime.1008 | #b4d18b |
| color.palette.lime.1009 | #b4d96b |
| color.palette.lime.1010 | #b6d78c |
| color.palette.lime.1011 | #c1d1a1 |
| color.palette.lime.1012 | #c7d0bc |
| color.palette.lime.1013 | #c8d99a |
| color.palette.lime.1014 | #ccd6ae |
| color.palette.lime.1015 | #d7dfbf |
| color.palette.lime.1016 | #d7e6b9 |
| color.palette.lime.1017 | #d9f0bd |
| color.palette.lime.1018 | #dbffb0 |
| color.palette.lime.1019 | #dcebc6 |
| color.palette.lime.1020 | #e0edbe |
| color.palette.lime.1021 | #e1e5d7 |
| color.palette.lime.1022 | #e2ebd5 |
| color.palette.lime.1023 | #e4e6da |
| color.palette.lime.1024 | #e4eacb |
| color.palette.lime.1025 | #e5edc8 |
| color.palette.lime.1026 | #e5eddb |
| color.palette.lime.1027 | #e7efdd |
| color.palette.lime.1028 | #e7ffb8 |
| color.palette.lime.1029 | #e8f1d9 |
| color.palette.lime.1030 | #edf3dcbb |
| color.palette.lime.1031 | #eff3d9 |
| color.palette.lime.1032 | #3c412f |
| color.palette.lime.1033 | #47513b1f |
| color.palette.lime.1034 | #4f5b41 |
| color.palette.lime.1035 | #58a700 |
| color.palette.lime.1036 | #5b71352b |
| color.palette.orange.50 | #fff7ed |
| color.palette.orange.100 | #ffedd5 |
| color.palette.orange.200 | #fed7aa |
| color.palette.orange.300 | #fdba74 |
| color.palette.orange.400 | #fb923c |
| color.palette.orange.500 | #f97316 |
| color.palette.orange.600 | #ea580c |
| color.palette.orange.700 | #c2410c |
| color.palette.orange.800 | #9a3412 |
| color.palette.orange.900 | #7c2d12 |
| color.palette.orange.950 | #431407 |
| color.palette.orange.1001 | #6a5017 |
| color.palette.orange.1002 | #6b4a3e |
| color.palette.orange.1003 | #705315 |
| color.palette.orange.1004 | #77520e |
| color.palette.orange.1005 | #77613a |
| color.palette.orange.1006 | rgba(120, 85, 30, .18) |
| color.palette.orange.1007 | #795a30 |
| color.palette.orange.1008 | #827041 |
| color.palette.orange.1009 | #8a754e |
| color.palette.orange.1010 | #8a5a3c |
| color.palette.orange.1011 | #8a5f1e |
| color.palette.orange.1012 | #8b8066 |
| color.palette.orange.1013 | #8c7346 |
| color.palette.orange.1014 | #9a692b |
| color.palette.orange.1015 | #9b8456 |
| color.palette.orange.1016 | #9c612e |
| color.palette.orange.1017 | #a66c24 |
| color.palette.orange.1018 | #a79a75 |
| color.palette.orange.1019 | #aa7954 |
| color.palette.orange.1020 | #ad977a |
| color.palette.orange.1021 | #b3823c |
| color.palette.orange.1022 | #b49c5c |
| color.palette.orange.1023 | #b59548 |
| color.palette.orange.1024 | #b69535 |
| color.palette.orange.1025 | #b69c68 |
| color.palette.orange.1026 | #b69c60 |
| color.palette.orange.1027 | #b7853e |
| color.palette.orange.1028 | #b98c49 |
| color.palette.orange.1029 | #bc7929 |
| color.palette.orange.1030 | #be9137 |
| color.palette.orange.1031 | #bf9350 |
| color.palette.orange.1032 | #c1b59d |
| color.palette.orange.1033 | #c2ab8b |
| color.palette.orange.1034 | #c79939 |
| color.palette.orange.1035 | #c79a54 |
| color.palette.orange.1036 | rgba(20,14,4,.18) |
| color.palette.orange.1037 | #140e04 |
| color.palette.orange.1038 | rgba(20, 8, 4, .1) |
| color.palette.orange.1039 | rgba(20, 8, 4, .12) |
| color.palette.orange.1040 | rgba(20, 8, 4, .16) |
| color.palette.orange.1041 | rgba(20, 8, 4, .18) |
| color.palette.orange.1042 | rgba(20, 8, 4, .2) |
| color.palette.orange.1043 | rgba(20, 8, 4, .22) |
| color.palette.orange.1044 | rgba(20, 8, 4, .24) |
| color.palette.orange.1045 | #c99636 |
| color.palette.orange.1046 | #c9a45c |
| color.palette.orange.1047 | #c9a86a |
| color.palette.orange.1048 | #caa973 |
| color.palette.orange.1049 | #cdbb8c |
| color.palette.orange.1050 | #cdbf9f |
| color.palette.orange.1051 | #cfa45e |
| color.palette.orange.1052 | #d4a42b |
| color.palette.orange.1053 | #d6b9a2 |
| color.palette.orange.1054 | #d6bb80 |
| color.palette.orange.1055 | #d7b16d |
| color.palette.orange.1056 | rgba(217, 176, 111, .22) |
| color.palette.orange.1057 | rgba(217, 176, 111, .28) |
| color.palette.orange.1058 | rgba(217, 176, 111, .3) |
| color.palette.orange.1059 | #d9b06f |
| color.palette.orange.1060 | #d9b04a |
| color.palette.orange.1061 | rgba(217,191,140,0) |
| color.palette.orange.1062 | rgba(217,191,140,.06) |
| color.palette.orange.1063 | rgba(217,191,140,.08) |
| color.palette.orange.1064 | rgba(217,191,140,.1) |
| color.palette.orange.1065 | rgba(217,191,140,.12) |
| color.palette.orange.1066 | rgba(217,191,140,.14) |
| color.palette.orange.1067 | #d9c18a |
| color.palette.orange.1068 | #16110a |
| color.palette.orange.1069 | #dcb56a |
| color.palette.orange.1070 | #dcc69c |
| color.palette.orange.1071 | #dfc794 |
| color.palette.orange.1072 | #e2be79 |
| color.palette.orange.1073 | #e2c489 |
| color.palette.orange.1074 | #e2c9b2 |
| color.palette.orange.1075 | #e3c07c |
| color.palette.orange.1076 | #e4b5a3 |
| color.palette.orange.1077 | #e4cf9a |
| color.palette.orange.1078 | #e4cfac |
| color.palette.orange.1079 | #e6bba8 |
| color.palette.orange.1080 | #e6c8b4 |
| color.palette.orange.1081 | #e6d2b4 |
| color.palette.orange.1082 | #e6d7b8 |
| color.palette.orange.1083 | #e7ac40 |
| color.palette.orange.1084 | #e8c88a |
| color.palette.orange.1085 | rgba(233,211,168,.08) |
| color.palette.orange.1086 | rgba(233,211,168,.1) |
| color.palette.orange.1087 | rgba(233,211,168,.14) |
| color.palette.orange.1088 | #e9dfc5 |
| color.palette.orange.1089 | #e9e0d1 |
| color.palette.orange.1090 | #eccb86 |
| color.palette.orange.1091 | #edbb62 |
| color.palette.orange.1092 | #efd79d |
| color.palette.orange.1093 | #efe2cb |
| color.palette.orange.1094 | #f0dda6 |
| color.palette.orange.1095 | #f1dcb2 |
| color.palette.orange.1096 | #f1dcca |
| color.palette.orange.1097 | #f2a96a |
| color.palette.orange.1098 | #f2d08a |
| color.palette.orange.1099 | #f3ad71 |
| color.palette.orange.1100 | #f3d79f |
| color.palette.orange.1101 | #f59e0b |
| color.palette.orange.1102 | #f5e6c3 |
| color.palette.orange.1103 | #f5e8ca |
| color.palette.orange.1104 | #f6d67e |
| color.palette.orange.1105 | #f6dacd |
| color.palette.orange.1106 | #f6dfae |
| color.palette.orange.1107 | #f6ead7 |
| color.palette.orange.1108 | #f6efdc |
| color.palette.orange.1109 | #f7941d |
| color.palette.orange.1110 | #f8d3bc |
| color.palette.orange.1111 | #f8e0d4 |
| color.palette.orange.1112 | #f8edd5 |
| color.palette.orange.1113 | #f9d367 |
| color.palette.orange.1114 | #f9e6dd |
| color.palette.orange.1115 | #fbbf24 |
| color.palette.orange.1116 | #fbd9cd |
| color.palette.orange.1117 | #fbe7ad |
| color.palette.orange.1118 | #fbf3e2 |
| color.palette.orange.1119 | #fce5b1 |
| color.palette.orange.1120 | #ff9600 |
| color.palette.orange.1121 | #ffb04a |
| color.palette.orange.1122 | #ffb832 |
| color.palette.orange.1123 | #ffbd64 |
| color.palette.orange.1124 | #ffce59 |
| color.palette.orange.1125 | #ffcf82 |
| color.palette.orange.1126 | #ffcf59 |
| color.palette.orange.1127 | #ffd181 |
| color.palette.orange.1128 | rgba(255, 210, 150, .25) |
| color.palette.orange.1129 | #ffd2a8 |
| color.palette.orange.1130 | #ffd25a |
| color.palette.orange.1131 | #ffd37b |
| color.palette.orange.1132 | #ffd35a |
| color.palette.orange.1133 | rgba(255, 220, 190, .4) |
| color.palette.orange.1134 | rgba(255, 222, 200, .1) |
| color.palette.orange.1135 | #ffe0a8 |
| color.palette.orange.1136 | rgba(255, 225, 205, .14) |
| color.palette.orange.1137 | #ffe2a8 |
| color.palette.orange.1138 | #ffe39a |
| color.palette.orange.1139 | rgba(255, 228, 208, .16) |
| color.palette.orange.1140 | rgba(255, 240, 200, .7) |
| color.palette.orange.1141 | #fff0ca |
| color.palette.orange.1142 | #fff0cc |
| color.palette.orange.1143 | rgba(255, 240, 225, .34) |
| color.palette.orange.1144 | #fff1c8 |
| color.palette.orange.1145 | #fff1cb |
| color.palette.orange.1146 | #fff2d5 |
| color.palette.orange.1147 | #fff2ec |
| color.palette.orange.1148 | #fff3d5 |
| color.palette.orange.1149 | #fff4dc |
| color.palette.orange.1150 | #fff4dd |
| color.palette.orange.1151 | #fff4ea |
| color.palette.orange.1152 | #fff8e4 |
| color.palette.orange.1153 | rgba(255, 248, 230, .7) |
| color.palette.orange.1154 | #fffaf0 |
| color.palette.orange.1155 | #1a1009 |
| color.palette.orange.1156 | #1c1710 |
| color.palette.orange.1157 | #1f1712 |
| color.palette.orange.1158 | #24170d |
| color.palette.orange.1159 | #241d16 |
| color.palette.orange.1160 | #2a1c08 |
| color.palette.orange.1161 | #2a1f1a |
| color.palette.orange.1162 | #2a2015 |
| color.palette.orange.1163 | #2a2216 |
| color.palette.orange.1164 | #2b2118 |
| color.palette.orange.1165 | #2c2418 |
| color.palette.orange.1166 | #302014 |
| color.palette.orange.1167 | #362d22 |
| color.palette.orange.1168 | #3a2822 |
| color.palette.orange.1169 | #3a332a |
| color.palette.orange.1170 | #3b2a22 |
| color.palette.orange.1171 | rgba(60, 40, 20, .06) |
| color.palette.orange.1172 | rgba(60, 40, 20, .12) |
| color.palette.orange.1173 | #40311d |
| color.palette.orange.1174 | rgba(70, 44, 8, .55) |
| color.palette.orange.1175 | #4b3a1d |
| color.palette.orange.1176 | #54452a |
| color.palette.orange.1177 | #5b5142 |
| color.palette.orange.1178 | #5c4419 |
| color.palette.orange.1179 | #624324 |
| color.palette.purple.50 | #f3e8ff |
| color.palette.purple.200 | #e9d5ff |
| color.palette.purple.300 | #d8b4fe |
| color.palette.purple.400 | #c084fc |
| color.palette.purple.500 | #a855f7 |
| color.palette.purple.600 | #9333ea |
| color.palette.purple.700 | #7e22ce |
| color.palette.purple.800 | #6b21a8 |
| color.palette.purple.900 | #581c87 |
| color.palette.purple.950 | #3b0764 |
| color.palette.purple.1001 | #756b81 |
| color.palette.purple.1002 | #763ba0 |
| color.palette.purple.1003 | #8b5cf6 |
| color.palette.purple.1004 | #c77aff |
| color.palette.purple.1005 | #c8b7d7 |
| color.palette.purple.1006 | #d2b3ff |
| color.palette.purple.1007 | #d8c7ed |
| color.palette.purple.1008 | #d9b4ff |
| color.palette.purple.1009 | #d9d0e8 |
| color.palette.purple.1010 | #e4d6e9 |
| color.palette.purple.1011 | #e5c2ff |
| color.palette.purple.1012 | #e7d9f1 |
| color.palette.purple.1013 | #e7ddf6 |
| color.palette.purple.1014 | #e9dcf4 |
| color.palette.purple.1015 | #e9e3f5 |
| color.palette.purple.1016 | #e9e4f5 |
| color.palette.purple.1017 | #e9e5f3 |
| color.palette.purple.1018 | #efe8f4 |
| color.palette.purple.1019 | #62527717 |
| color.palette.purple.1020 | #62527724 |
| color.palette.red.50 | #fde5ea |
| color.palette.red.100 | #fbccd5 |
| color.palette.red.200 | #f9b2bf |
| color.palette.red.300 | #f36680 |
| color.palette.red.400 | #ef3355 |
| color.palette.red.500 | #eb002b |
| color.palette.red.600 | #bc0022 |
| color.palette.red.700 | #8d001a |
| color.palette.red.800 | #5e0011 |
| color.palette.red.900 | #2f0009 |
| color.palette.red.950 | #180004 |
| color.palette.red.1001 | #6f1217 |
| color.palette.red.1002 | #911c2a |
| color.palette.red.1003 | #9b231b |
| color.palette.red.1004 | #9e0025 |
| color.palette.red.1005 | #ad1738 |
| color.palette.red.1006 | #b51e34 |
| color.palette.red.1007 | #b64d43 |
| color.palette.red.1008 | #b64e36 |
| color.palette.red.1009 | #bb3f30 |
| color.palette.red.1010 | #c8102e |
| color.palette.red.1011 | #c82032 |
| color.palette.red.1012 | #c95e3b |
| color.palette.red.1013 | #cb8d82 |
| color.palette.red.1014 | #cc4735 |
| color.palette.red.1015 | #d56845 |
| color.palette.red.1016 | #d95e3e |
| color.palette.red.1017 | #df765c |
| color.palette.red.1018 | #e21f3d |
| color.palette.red.1019 | #e45a43 |
| color.palette.red.1020 | #e86e4a |
| color.palette.red.1021 | #ed1c24 |
| color.palette.red.1022 | #eebaaf |
| color.palette.red.1023 | #efb6a8 |
| color.palette.red.1024 | #ef4444 |
| color.palette.red.1025 | #f17d8c |
| color.palette.red.1026 | #f3bdac |
| color.palette.red.1027 | #f4b4a4 |
| color.palette.red.1028 | #f9c9bb |
| color.palette.red.1029 | #fbe0d8 |
| color.palette.red.1030 | #ff876e |
| color.palette.red.1031 | rgba(255,138,154,.28) |
| color.palette.red.1032 | #ff8a9a |
| color.palette.red.1033 | #ff977f |
| color.palette.red.1034 | #ffb3c6 |
| color.palette.red.1035 | #ff4b4b |
| color.palette.red.1036 | #ff4f7a |
| color.palette.red.1037 | #ff5a2e |
| color.palette.red.1038 | #1f1512 |
| color.palette.red.1039 | #2a1418 |
| color.palette.red.1040 | #2a1419 |
| color.palette.red.1041 | #2a1d19 |
| color.palette.red.1042 | #2b211e |
| color.palette.red.1043 | #2d1a14 |
| color.palette.red.1044 | #3b2a25 |
| color.palette.red.1045 | #49251f |
| color.palette.red.1046 | #4a342d |
| color.palette.teal.50 | #f0fdfa |
| color.palette.teal.100 | #ccfbf1 |
| color.palette.teal.200 | #99f6e4 |
| color.palette.teal.300 | #5eead4 |
| color.palette.teal.400 | #2dd4bf |
| color.palette.teal.500 | #14b8a6 |
| color.palette.teal.600 | #0d9488 |
| color.palette.teal.700 | #0f766e |
| color.palette.teal.800 | #115e59 |
| color.palette.teal.900 | #134e4a |
| color.palette.teal.950 | #042f2e |
| color.palette.teal.1001 | #00b9de |
| color.palette.teal.1002 | #73ddcd |
| color.palette.teal.1003 | #82cfdb |
| color.palette.teal.1004 | #8eb8b0 |
| color.palette.teal.1005 | #0f4a4e |
| color.palette.teal.1006 | #9af5ff |
| color.palette.teal.1007 | #9fe2d8 |
| color.palette.teal.1008 | #103f4300 |
| color.palette.teal.1009 | #103f43f0 |
| color.palette.teal.1010 | #103f43 |
| color.palette.teal.1011 | #a3c6c0 |
| color.palette.teal.1012 | #a3c8c0 |
| color.palette.teal.1013 | #a6e6de |
| color.palette.teal.1014 | #a9f8e5 |
| color.palette.teal.1015 | #bdeee7 |
| color.palette.teal.1016 | #021012 |
| color.palette.teal.1017 | #153d3e |
| color.palette.teal.1018 | #d3f5f0 |
| color.palette.teal.1019 | #d4eeea |
| color.palette.teal.1020 | #d5e8ed |
| color.palette.teal.1021 | #d9eef1 |
| color.palette.teal.1022 | #dceaea |
| color.palette.teal.1023 | #e2fdfd |
| color.palette.teal.1024 | #e3f0ed |
| color.palette.teal.1025 | #e4f1ef |
| color.palette.teal.1026 | #e5fbff |
| color.palette.teal.1027 | rgba(237, 250, 251, .7) |
| color.palette.teal.1028 | #1a5153 |
| color.palette.teal.1029 | #20585aef |
| color.palette.teal.1030 | #20585a |
| color.palette.teal.1031 | #04191b |
| color.palette.teal.1032 | #041a1c |
| color.palette.teal.1033 | #285457 |
| color.palette.teal.1034 | #2dccd30d |
| color.palette.teal.1035 | #34829b |
| color.palette.teal.1036 | #38b7c7 |
| color.palette.teal.1037 | #062c31 |
| color.palette.teal.1038 | #407674 |
| color.palette.teal.1039 | #07292e |
| color.palette.teal.1040 | #072b31 |
| color.palette.teal.1041 | #092c32 |
| color.palette.teal.1042 | #60e5f2 |
| color.palette.yellow.50 | #fefce8 |
| color.palette.yellow.100 | #fef9c3 |
| color.palette.yellow.200 | #fef08a |
| color.palette.yellow.300 | #fde047 |
| color.palette.yellow.400 | #facc15 |
| color.palette.yellow.500 | #eab308 |
| color.palette.yellow.600 | #ca8a04 |
| color.palette.yellow.700 | #a16207 |
| color.palette.yellow.800 | #854d0e |
| color.palette.yellow.900 | #713f12 |
| color.palette.yellow.950 | #422006 |
| color.palette.rose.50 | #fff1f2 |
| color.palette.rose.100 | #ffe4e6 |
| color.palette.rose.200 | #fecdd3 |
| color.palette.rose.300 | #fda4af |
| color.palette.rose.400 | #fb7185 |
| color.palette.rose.500 | #f43f5e |
| color.palette.rose.600 | #e11d48 |
| color.palette.rose.700 | #be123c |
| color.palette.rose.800 | #9f1239 |
| color.palette.rose.900 | #881337 |
| color.palette.rose.950 | #4c0519 |
| color.palette.rose.1001 | #d59bdf |
| color.palette.rose.1002 | #ee91cc |
| color.palette.rose.1003 | #ef83cf |
| color.palette.rose.1004 | #ffafdb |
| color.palette.rose.1005 | #ffb3cf |
| color.palette.rose.1006 | #ffc2ec |
| color.palette.rose.1007 | rgba(255, 228, 236, .35) |
| color.palette.rose.1008 | #ff2d78 |
| color.palette.rose.1009 | #3a1626 |
| color.palette.rose.1010 | #463747 |
| color.palette.cyan.50 | #ecfeff |
| color.palette.cyan.100 | #cffafe |
| color.palette.cyan.200 | #a5f3fc |
| color.palette.cyan.300 | #67e8f9 |
| color.palette.cyan.400 | #22d3ee |
| color.palette.cyan.500 | #06b6d4 |
| color.palette.cyan.600 | #0891b2 |
| color.palette.cyan.700 | #0e7490 |
| color.palette.cyan.800 | #155e75 |
| color.palette.cyan.900 | #164e63 |
| color.palette.cyan.950 | #053345 |
| color.palette.indigo.50 | #eef2ff |
| color.palette.indigo.100 | #e0e7ff |
| color.palette.indigo.200 | #c7d2fe |
| color.palette.indigo.300 | #a5b4fc |
| color.palette.indigo.400 | #818cf8 |
| color.palette.indigo.500 | #6366f1 |
| color.palette.indigo.600 | #4f46e5 |
| color.palette.indigo.700 | #4338ca |
| color.palette.indigo.800 | #3730a3 |
| color.palette.indigo.900 | #312e81 |
| color.palette.indigo.950 | #1e1b4b |
| color.palette.fuchsia.50 | #fdf4ff |
| color.palette.fuchsia.100 | #fae8ff |
| color.palette.fuchsia.200 | #f5d0fe |
| color.palette.fuchsia.300 | #f0abfc |
| color.palette.fuchsia.400 | #e879f9 |
| color.palette.fuchsia.500 | #d946ef |
| color.palette.fuchsia.600 | #c026d3 |
| color.palette.fuchsia.700 | #a21caf |
| color.palette.fuchsia.800 | #86198f |
| color.palette.fuchsia.900 | #701a75 |
| color.palette.fuchsia.950 | #4a044e |
| color.palette.dark-matter.25 | #dee9e6 |
| color.palette.dark-matter.50 | #cdddd8 |
| color.palette.dark-matter.100 | #bcd0ca |
| color.palette.dark-matter.200 | #abc4bc |
| color.palette.dark-matter.300 | #89aa9f |
| color.palette.dark-matter.400 | #679183 |
| color.palette.dark-matter.500 | #457867 |
| color.palette.dark-matter.600 | #376052 |
| color.palette.dark-matter.700 | #29483e |
| color.palette.dark-matter.750 | #1f3730 |
| color.palette.dark-matter.800 | #1c3029 |
| color.palette.dark-matter.850 | #15241f |
| color.palette.dark-matter.900 | #13201c |
| color.palette.dark-matter.950 | #0e1815 |
| color.palette.dark-matter.1000 | #070c0a |
| color.palette.xsm-cyan.10 | #edfafb |
| color.palette.xsm-cyan.20 | #ccf2f4 |
| color.palette.xsm-cyan.30 | #afebee |
| color.palette.xsm-cyan.40 | #8de2e7 |
| color.palette.xsm-cyan.50 | #6cdae0 |
| color.palette.xsm-cyan.60 | #4ed2d9 |
| color.palette.xsm-cyan.70 | #2dccd3 |
| color.palette.xsm-cyan.80 | #1d858b |
| color.palette.xsm-cyan.90 | #0e4043 |
| color.palette.xsm-grey.10 | #f5f6f7 |
| color.palette.xsm-grey.20 | #eef1f2 |
| color.palette.xsm-grey.30 | #f2f2f4 |
| color.palette.xsm-grey.40 | #d0d9d9 |
| color.palette.xsm-grey.50 | #c3c6cc |
| color.palette.xsm-grey.60 | #a1aaab |
| color.palette.xsm-grey.70 | #828b8c |
| color.palette.xsm-grey.80 | #606869 |
| color.palette.xsm-grey.90 | #3a3f40 |
| color.palette.xsm-grey.100 | #0a0c11 |
| color.palette.xsm-green.10 | #eefbf2 |
| color.palette.xsm-green.20 | #ccf4d6 |
| color.palette.xsm-green.30 | #afeebd |
| color.palette.xsm-green.40 | #8de6a2 |
| color.palette.xsm-green.50 | #6bdf87 |
| color.palette.xsm-green.60 | #4ed971 |
| color.palette.xsm-green.70 | #29bd4e |
| color.palette.xsm-green.80 | #1d8b31 |
| color.palette.xsm-green.90 | #0e4317 |
| color.palette.xsm-red.10 | #fbf2ee |
| color.palette.xsm-red.20 | #f4d3cc |
| color.palette.xsm-red.30 | #eeb9af |
| color.palette.xsm-red.40 | #e69c8d |
| color.palette.xsm-red.50 | #df7f6b |
| color.palette.xsm-red.60 | #d9654e |
| color.palette.xsm-red.70 | #d3492d |
| color.palette.xsm-red.80 | #8b301d |
| color.palette.xsm-red.90 | #43170e |
| color.palette.xsm-orange.10 | #fbf8ed |
| color.palette.xsm-orange.20 | #f4eacc |
| color.palette.xsm-orange.30 | #eedeaf |
| color.palette.xsm-orange.40 | #e7d18d |
| color.palette.xsm-orange.50 | #e0c36c |
| color.palette.xsm-orange.60 | #dab74e |
| color.palette.xsm-orange.70 | #d2a92d |
| color.palette.xsm-orange.80 | #8b6f1d |
| color.palette.xsm-orange.90 | #43360e |
| color.palette.gold.1001 | #756020 |
| color.palette.gold.1002 | #a29760 |
| color.palette.gold.1003 | #aeab99 |
| color.palette.gold.1004 | #b4a060 |
| color.palette.gold.1005 | #c6c2af |
| color.palette.gold.1006 | #d0cbb9 |
| color.palette.gold.1007 | #d2cec0 |
| color.palette.gold.1008 | #d4c79c |
| color.palette.gold.1009 | #d6b12d |
| color.palette.gold.1010 | #dcb635 |
| color.palette.gold.1011 | #dfcf82 |
| color.palette.gold.1012 | #e0c76c |
| color.palette.gold.1013 | #e2d6ae |
| color.palette.gold.1014 | #e6b800 |
| color.palette.gold.1015 | #ecda80 |
| color.palette.gold.1016 | #eee0a9 |
| color.palette.gold.1017 | #eee0b1 |
| color.palette.gold.1018 | #f0e2af |
| color.palette.gold.1019 | #f2de8c |
| color.palette.gold.1020 | #f8e7ad |
| color.palette.gold.1021 | #fbedb9 |
| color.palette.gold.1022 | #fef9d6 |
| color.palette.gold.1023 | #fefbe1 |
| color.palette.gold.1024 | #ffc800 |
| color.palette.gold.1025 | #ffcc00 |
| color.palette.gold.1026 | #ffd33f |
| color.palette.gold.1027 | #ffdb42 |
| color.palette.gold.1028 | #ffdc5c |
| color.palette.gold.1029 | #ffdf00 |
| color.palette.gold.1030 | #ffe9a7 |
| color.palette.gold.1031 | #ffeaa3 |
| color.palette.gold.1032 | #ffeb99 |
| color.palette.gold.1033 | #fff0a6 |
| color.palette.gold.1034 | #fff0b3 |
| color.palette.gold.1035 | #fff0b8 |
| color.palette.gold.1036 | #fff0c1 |
| color.palette.gold.1037 | #fff1b6 |
| color.palette.gold.1038 | #fff1ba |
| color.palette.gold.1039 | #fff1c2 |
| color.palette.gold.1040 | #fff3c2 |
| color.palette.gold.1041 | #fff3ce |
| color.palette.gold.1042 | #fff4cc |
| color.palette.gold.1043 | #fff5c4 |
| color.palette.gold.1044 | #fff5d2 |
| color.palette.gold.1045 | rgba(255, 246, 214, .3) |
| color.palette.gold.1046 | #fffdf0cc |
| color.palette.gold.1047 | #fffdf0f5 |
| color.palette.gold.1048 | #fffdf0 |
| color.palette.gold.1049 | #fffdf2 |
| color.palette.gold.1050 | #fffdf3 |
| color.palette.gold.1051 | #29271d |
| color.palette.gold.1052 | #2b291e |

## Proposed semantics

All entries below reference tier 1 directly.

| Token | Light palette | Dark palette | GSM palette | Description |
|---|---|---|---|---|
| color.text.primary | {color.palette.grey.1000} | {color.palette.grey.1142} | {color.palette.grey.1000} | Existing foregroundPrimary role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.secondary | {color.palette.grey.800} | {color.palette.grey.1100} | {color.palette.grey.800} | Existing foregroundSecondary role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.tertiary | {color.palette.grey.500} | {color.palette.grey.400} | {color.palette.xsm-grey.70} | Existing foregroundTertiary role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.inverse | {color.palette.grey.0} | {color.palette.grey.1000} | {color.palette.grey.0} | Existing foregroundInverse role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.brand | {color.palette.grey.1000} | {color.palette.grey.25} | {color.palette.xsm-cyan.70} | Existing foregroundBrand role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.brand-secondary | {color.palette.green.600} | {color.palette.green.500} | {color.palette.xsm-cyan.80} | Existing foregroundBrandSecondary role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.info | {color.palette.blue.1058} | {color.palette.blue.400} | {color.palette.blue.600} | Existing foregroundInfo role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.warning | {color.palette.orange.1004} | {color.palette.orange.1077} | {color.palette.xsm-orange.80} | Existing foregroundWarning role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.danger | {color.palette.red.1003} | {color.palette.red.1027} | {color.palette.xsm-red.70} | Existing foregroundDanger role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.success | {color.palette.green.1042} | {color.palette.green.1014} | {color.palette.xsm-green.70} | Existing foregroundSuccess role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.white | {color.palette.grey.0} | {color.palette.grey.0} | {color.palette.grey.0} | Existing foregroundWhite role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.black | {color.palette.grey.1000} | {color.palette.grey.1000} | {color.palette.grey.1000} | Existing foregroundBlack role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.disabled | {color.palette.grey.400} | {color.palette.grey.500} | {color.palette.xsm-grey.60} | Existing disabledForeground role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.native | {color.palette.grey.1000} | {color.palette.grey.1142} | {color.palette.xsm-grey.100} | Existing foregroundNative role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.on-brand | {color.palette.grey.0} | {color.palette.grey.1000} | {color.palette.grey.0} | Existing foregroundOnBrand role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.success-on-inverse | {color.palette.green.600} | {color.palette.green.500} | {color.palette.xsm-green.70} | Existing foregroundSuccessOnInverse role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.caret | {color.palette.orange.1091} | {color.palette.orange.1091} | {color.palette.xsm-cyan.80} | Existing foregroundCaret role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.placeholder | {color.palette.grey.500} | {color.palette.grey.400} | {color.palette.xsm-grey.70} | Existing foregroundPlaceholder role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.hint | {color.palette.grey.500} | {color.palette.grey.400} | {color.palette.xsm-grey.70} | Existing foregroundHint role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.amount-total | {color.palette.blue.1058} | {color.palette.blue.1015} | {color.palette.xsm-cyan.80} | Existing foregroundAmountTotal role; preserves live bridge values across VSP light/dark and GSM. |
| color.text.payment-header | {color.palette.grey.0} | {color.palette.grey.0} | {color.palette.grey.1000} | Existing headerPaymentForeground role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface-primary | {color.palette.grey.0} | {color.palette.grey.1069} | {color.palette.grey.0} | Existing backgroundSurfacePrimary role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface-primary-muted | {color.palette.grey.25} | {color.palette.grey.950} | {color.palette.grey.25} | Existing backgroundSurfacePrimaryMuted role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface-primary-evaluated | {color.palette.grey.0} | {color.palette.grey.900} | {color.palette.grey.0} | Existing backgroundSurfacePrimraryEvaluated role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface-sub-primary | {color.palette.grey.50} | {color.palette.grey.1267} | {color.palette.xsm-grey.10} | Existing backgroundSurfaceSubPrimary role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface-secondary | {color.palette.grey.150} | {color.palette.grey.800} | {color.palette.xsm-grey.20} | Existing backgroundSurfaceSecondary role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface-tertiary | {color.palette.grey.200} | {color.palette.grey.1324} | {color.palette.grey.200} | Existing backgroundSurfaceTertiary role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.brand | {color.palette.grey.850} | {color.palette.grey.0} | {color.palette.xsm-cyan.70} | Existing backgroundContextualBrand role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.brand-subtle | {color.palette.grey.1291} | {color.palette.grey.1199} | {color.palette.teal.1034} | Existing backgroundContextualBrandSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.brand-secondary | {color.palette.green.600} | {color.palette.green.400} | {color.palette.xsm-cyan.70} | Existing backgroundContextualBrandSecondary role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.brand-secondary-subtle | {color.palette.green.1002} | {color.palette.green.1046} | {color.palette.teal.1034} | Existing backgroundContextualBrandSsecondarySubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.brand-pressed | {color.palette.grey.950} | {color.palette.grey.25} | {color.palette.xsm-cyan.80} | Existing backgroundContextualBrandPressed role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.info | {color.palette.blue.500} | {color.palette.blue.450} | {color.palette.blue.500} | Existing backgroundContextualInfo role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.info-pressed | {color.palette.blue.600} | {color.palette.blue.500} | {color.palette.blue.600} | Existing backgroundContextualInfoPressed role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.warning | {color.palette.orange.1101} | {color.palette.orange.1115} | {color.palette.xsm-orange.70} | Existing backgroundContextualWarning role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.danger | {color.palette.red.1003} | {color.palette.red.1027} | {color.palette.xsm-red.70} | Existing backgroundContextualDanger role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.success | {color.palette.green.1042} | {color.palette.green.1014} | {color.palette.xsm-green.70} | Existing backgroundContextualSuccess role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.brand-subtle-alt | {color.palette.grey.50} | {color.palette.grey.900} | {color.palette.xsm-cyan.10} | Existing backgroundContextualBrandSubtleAlt role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.info-subtle | {color.palette.blue.100} | {color.palette.blue.950} | {color.palette.blue.100} | Existing backgroundContextualInfoSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.warning-subtle | {color.palette.orange.1150} | {color.palette.orange.1173} | {color.palette.xsm-orange.10} | Existing backgroundContextualWarningSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.danger-subtle | {color.palette.orange.1147} | {color.palette.red.1045} | {color.palette.xsm-red.10} | Existing backgroundContextualDangerSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.success-subtle | {color.palette.green.1034} | {color.palette.green.1041} | {color.palette.xsm-green.10} | Existing backgroundContextualSuccessSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.inverse | {color.palette.grey.1000} | {color.palette.grey.0} | {color.palette.grey.1000} | Existing backgroundContextualInverse role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.white | {color.palette.grey.0} | {color.palette.grey.0} | {color.palette.grey.0} | Existing backgroundContextualWhite role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.black | {color.palette.grey.1000} | {color.palette.grey.1000} | {color.palette.grey.1000} | Existing backgroundContextualBlack role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.overlay | {color.palette.grey.1308} | {color.palette.grey.1030} | {color.palette.grey.1308} | Existing backgroundContextualOverlay role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.overlay-evaluated | {color.palette.grey.1246} | {color.palette.grey.1270} | {color.palette.grey.1246} | Existing backgroundContextualOverlayEvaluated role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.overlay-btn | {color.palette.grey.1043} | {color.palette.grey.1219} | {color.palette.grey.1043} | Existing backgroundContextualOverlayBtn role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-lime-subtle | {color.palette.lime.50} | {color.palette.lime.950} | {color.palette.lime.50} | Existing decorBackgroundLimeSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-indigo-subtle | {color.palette.indigo.50} | {color.palette.indigo.950} | {color.palette.indigo.50} | Existing decorBackgroundIndigoSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-rose-subtle | {color.palette.rose.50} | {color.palette.rose.950} | {color.palette.rose.50} | Existing decorBackgroundRoseSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-cyan-subtle | {color.palette.cyan.50} | {color.palette.cyan.950} | {color.palette.cyan.50} | Existing decorBackgroundCyanSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-green-subtle | {color.palette.green.50} | {color.palette.green.950} | {color.palette.green.50} | Existing decorBackgroundGreenSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-purple-subtle | {color.palette.indigo.50} | {color.palette.purple.950} | {color.palette.indigo.50} | Existing decorBackgroundPurpleSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-orange-subtle | {color.palette.orange.50} | {color.palette.orange.950} | {color.palette.orange.50} | Existing decorBackgroundOrangeSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-teal-subtle | {color.palette.teal.50} | {color.palette.teal.950} | {color.palette.teal.50} | Existing decorBackgroundTealSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-yellow-subtle | {color.palette.yellow.50} | {color.palette.yellow.950} | {color.palette.yellow.50} | Existing decorBackgroundYellowSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-fuchsia-subtle | {color.palette.fuchsia.50} | {color.palette.fuchsia.950} | {color.palette.fuchsia.50} | Existing decorBackgroundFuchsiaSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-blue-subtle | {color.palette.blue.100} | {color.palette.blue.950} | {color.palette.blue.100} | Existing decorBackgroundBlueSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.decor-blue-subtle-2 | {color.palette.cyan.50} | {color.palette.blue.950} | {color.palette.cyan.50} | Existing decorBackgroundBlueSubtle2 role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.disabled | {color.palette.grey.200} | {color.palette.grey.600} | {color.palette.grey.200} | Existing disabledBackground role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.toast | {color.palette.grey.800} | {color.palette.grey.750} | {color.palette.grey.800} | Existing componentBackgroundToast role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.island | {color.palette.grey.0} | {color.palette.grey.900} | {color.palette.grey.0} | Existing componentBackgroundIsland role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.search | {color.palette.grey.150} | {color.palette.grey.900} | {color.palette.xsm-grey.20} | Existing componentBackgroundSearch role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.secondary-btn | {color.palette.grey.1043} | {color.palette.grey.1219} | {color.palette.grey.1043} | Existing componentBackgroundSecondaryBtn role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.masker-top | {color.palette.grey.1207} | {color.palette.grey.1001} | {color.palette.grey.1207} | Existing componentBackgroundMaskerTop role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.masker-bottom | {color.palette.grey.0} | {color.palette.grey.1000} | {color.palette.grey.0} | Existing componentBackgroundMaskerBot role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.progress-active | {color.palette.dark-matter.600} | {color.palette.dark-matter.400} | {color.palette.xsm-cyan.70} | Existing backgroundContextualProgressActive role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.overlay-strong | {color.palette.grey.1344} | {color.palette.grey.1040} | {color.palette.grey.1344} | Existing backgroundContextualOverlayStrong role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.glass | {color.palette.grey.1225} | {color.palette.grey.1219} | {color.palette.grey.1225} | Existing backgroundContextualGlass role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.payment-header-background | {color.palette.grey.1075} | {color.palette.grey.1075} | {color.palette.teal.1007} | Existing headerPaymentBackground role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.payment-header-shader-a | {color.palette.grey.1075} | {color.palette.grey.1075} | {color.palette.teal.1018} | Existing headerPaymentShaderA role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.payment-header-shader-b | {color.palette.orange.1165} | {color.palette.orange.1165} | {color.palette.teal.1013} | Existing headerPaymentShaderB role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.payment-header-shader-c | {color.palette.grey.1341} | {color.palette.grey.1341} | {color.palette.teal.1013} | Existing headerPaymentShaderC role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.payment-header-shader-d | {color.palette.orange.1176} | {color.palette.orange.1176} | {color.palette.teal.1013} | Existing headerPaymentShaderD role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.payment-header-foil | {color.palette.orange.1046} | {color.palette.orange.1046} | {color.palette.teal.1013} | Existing headerPaymentFoil role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.receive-card-shader-a | {color.palette.grey.1103} | {color.palette.grey.1103} | {color.palette.teal.1032} | Existing cardReceiveShaderA role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.receive-card-shader-b | {color.palette.orange.1178} | {color.palette.orange.1178} | {color.palette.teal.1005} | Existing cardReceiveShaderB role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.receive-card-shader-c | {color.palette.grey.1051} | {color.palette.grey.1051} | {color.palette.teal.1016} | Existing cardReceiveShaderC role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.receive-card-shader-d | {color.palette.orange.1045} | {color.palette.orange.1045} | {color.palette.xsm-cyan.70} | Existing cardReceiveShaderD role; preserves live bridge values across VSP light/dark and GSM. |
| color.bg.surface | {color.palette.grey.0} | {color.palette.grey.1069} | {color.palette.grey.0} | Default content surface. |
| color.border.bold-primary | {color.palette.grey.400} | {color.palette.grey.700} | {color.palette.xsm-grey.40} | Existing borderBoldPrimary role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.primary | {color.palette.grey.200} | {color.palette.grey.800} | {color.palette.xsm-grey.20} | Existing borderPrimary role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.secondary | {color.palette.grey.100} | {color.palette.grey.900} | {color.palette.xsm-grey.10} | Existing borderSecondary role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.tertiary | {color.palette.grey.50} | {color.palette.grey.950} | {color.palette.xsm-grey.10} | Existing borderTertiary role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.on-surface | {color.palette.grey.0} | {color.palette.grey.1000} | {color.palette.grey.0} | Existing borderOnsurface role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.brand | {color.palette.grey.950} | {color.palette.grey.0} | {color.palette.xsm-cyan.70} | Existing borderBrand role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.brand-secondary | {color.palette.green.600} | {color.palette.green.400} | {color.palette.xsm-cyan.70} | Existing borderBrandSecondary role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.info | {color.palette.cyan.500} | {color.palette.cyan.400} | {color.palette.cyan.500} | Existing borderInfo role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.warning | {color.palette.yellow.500} | {color.palette.yellow.400} | {color.palette.xsm-orange.70} | Existing borderWarning role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.danger | {color.palette.red.1003} | {color.palette.red.1027} | {color.palette.xsm-red.70} | Existing borderDanger role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.success | {color.palette.green.1042} | {color.palette.green.1014} | {color.palette.xsm-green.70} | Existing borderSuccess role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.disabled | {color.palette.grey.100} | {color.palette.grey.750} | {color.palette.xsm-grey.10} | Existing disabledBorder role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.glass | {color.palette.grey.1236} | {color.palette.grey.1229} | {color.palette.grey.1236} | Existing borderGlass role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.focus-ring | {color.palette.grey.1000} | {color.palette.grey.1142} | {color.palette.xsm-grey.90} | Existing borderFocusRing role; preserves live bridge values across VSP light/dark and GSM. |
| color.border.danger-subtle | {color.palette.red.200} | {color.palette.red.800} | {color.palette.xsm-red.30} | Existing borderDangerSubtle role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-lime | {color.palette.lime.500} | {color.palette.lime.500} | {color.palette.lime.500} | Existing decorForegroundLime role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-indigo | {color.palette.indigo.500} | {color.palette.indigo.500} | {color.palette.indigo.500} | Existing decorForegroundIndigo role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-rose | {color.palette.rose.500} | {color.palette.rose.500} | {color.palette.rose.500} | Existing decorForegroundRose role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-cyan | {color.palette.cyan.500} | {color.palette.cyan.500} | {color.palette.cyan.500} | Existing decorForegroundCyan role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-green | {color.palette.green.500} | {color.palette.green.500} | {color.palette.green.500} | Existing decorForegroundGreen role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-purple | {color.palette.purple.500} | {color.palette.purple.500} | {color.palette.purple.500} | Existing decorForegroundPurple role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-orange | {color.palette.orange.500} | {color.palette.orange.500} | {color.palette.orange.500} | Existing decorForegroundOrange role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-teal | {color.palette.teal.500} | {color.palette.teal.500} | {color.palette.teal.500} | Existing decorForegroundTeal role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-yellow | {color.palette.yellow.500} | {color.palette.yellow.500} | {color.palette.yellow.500} | Existing decorForegroundYellow role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-fuchsia | {color.palette.fuchsia.500} | {color.palette.fuchsia.500} | {color.palette.fuchsia.500} | Existing decorForegroundFuchsia role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.decor-blue | {color.palette.blue.500} | {color.palette.blue.500} | {color.palette.blue.500} | Existing decorForegroundBlue role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.bank-techcombank | {color.palette.red.1021} | {color.palette.red.1021} | {color.palette.red.1021} | Existing bankCardAccentTechcombank role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.bank-vietcombank | {color.palette.green.1001} | {color.palette.green.1001} | {color.palette.green.1001} | Existing bankCardAccentVietcombank role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.bank-bidv | {color.palette.orange.1052} | {color.palette.orange.1052} | {color.palette.orange.1052} | Existing bankCardAccentBidv role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.bank-vietinbank | {color.palette.blue.1001} | {color.palette.blue.1001} | {color.palette.blue.1001} | Existing bankCardAccentVietinbank role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.bank-mb | {color.palette.red.1018} | {color.palette.red.1018} | {color.palette.red.1018} | Existing bankCardAccentMb role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.bank-lpbank | {color.palette.orange.1109} | {color.palette.orange.1109} | {color.palette.orange.1109} | Existing bankCardAccentLpbank role; preserves live bridge values across VSP light/dark and GSM. |
| color.icon.primary | {color.palette.grey.1000} | {color.palette.grey.1142} | {color.palette.grey.1000} | Primary content icon. |
| color.icon.secondary | {color.palette.grey.800} | {color.palette.grey.1100} | {color.palette.grey.800} | Supporting content icon. |
| color.action.primary-drop-shadow-color | {color.palette.grey.1001} | {color.palette.grey.1207} | {color.palette.grey.1003} | Existing buttonPrimaryDropShadowColor role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.primary-inner-shadow-color | {color.palette.grey.1001} | {color.palette.grey.1207} | {color.palette.grey.1221} | Existing buttonPrimaryInnerShadowColor role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.primary-border-color | {color.palette.grey.1001} | {color.palette.grey.1207} | {color.palette.grey.1010} | Existing buttonPrimaryBorderColor role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.secondary-border-color | {color.palette.grey.1001} | {color.palette.grey.1207} | {color.palette.grey.1010} | Existing buttonSecondaryBorderColor role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.secondary-background | {color.palette.grey.1043} | {color.palette.grey.1219} | {color.palette.grey.1043} | Existing buttonSecondaryBackground role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.secondary-foreground | {color.palette.grey.1000} | {color.palette.grey.1142} | {color.palette.grey.1000} | Existing buttonSecondaryForeground role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.secondary-outline | {color.palette.grey.200} | {color.palette.grey.800} | {color.palette.xsm-cyan.70} | Existing buttonSecondaryOutline role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.primary-background | {color.palette.orange.1091} | {color.palette.orange.1091} | {color.palette.xsm-cyan.70} | Existing buttonPrimaryBackground role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.primary-foreground | {color.palette.orange.1164} | {color.palette.orange.1164} | {color.palette.grey.0} | Existing buttonPrimaryForeground role; preserves live bridge values across VSP light/dark and GSM. |
| color.action.primary.default | {color.palette.orange.1091} | {color.palette.orange.1091} | {color.palette.xsm-cyan.70} | Primary action fill. |
| color.action.primary.pressed | {color.palette.grey.950} | {color.palette.grey.25} | {color.palette.xsm-cyan.80} | Primary action pressed fill. |
| color.action.secondary | {color.palette.grey.1043} | {color.palette.grey.1219} | {color.palette.grey.1043} | Secondary action fill. |
| color.status.danger | {color.palette.red.1003} | {color.palette.red.1027} | {color.palette.xsm-red.70} | danger status fill. |
| color.status.success | {color.palette.green.1042} | {color.palette.green.1014} | {color.palette.xsm-green.70} | success status fill. |
| color.status.warning | {color.palette.orange.1101} | {color.palette.orange.1115} | {color.palette.xsm-orange.70} | warning status fill. |
| color.status.info | {color.palette.blue.500} | {color.palette.blue.450} | {color.palette.blue.500} | info status fill. |

## Identical aliases

| Legacy | New semantic token |
|---|---|
| --vsp-colors-backgroundContextualBlack | color.bg.black |
| --vsp-colors-backgroundContextualWhite | color.bg.white |
| --vsp-colors-bankCardAccentBidv | color.icon.bank-bidv |
| --vsp-colors-bankCardAccentLpbank | color.icon.bank-lpbank |
| --vsp-colors-bankCardAccentMb | color.icon.bank-mb |
| --vsp-colors-bankCardAccentTechcombank | color.icon.bank-techcombank |
| --vsp-colors-bankCardAccentVietcombank | color.icon.bank-vietcombank |
| --vsp-colors-bankCardAccentVietinbank | color.icon.bank-vietinbank |
| --vsp-colors-decorForegroundBlue | color.icon.decor-blue |
| --vsp-colors-decorForegroundCyan | color.icon.decor-cyan |
| --vsp-colors-decorForegroundFuchsia | color.icon.decor-fuchsia |
| --vsp-colors-decorForegroundGreen | color.icon.decor-green |
| --vsp-colors-decorForegroundIndigo | color.icon.decor-indigo |
| --vsp-colors-decorForegroundLime | color.icon.decor-lime |
| --vsp-colors-decorForegroundOrange | color.icon.decor-orange |
| --vsp-colors-decorForegroundPurple | color.icon.decor-purple |
| --vsp-colors-decorForegroundRose | color.icon.decor-rose |
| --vsp-colors-decorForegroundTeal | color.icon.decor-teal |
| --vsp-colors-decorForegroundYellow | color.icon.decor-yellow |
| --vsp-colors-foregroundBlack | color.bg.black |
| --vsp-colors-foregroundWhite | color.bg.white |
| --vsp-dls-color-background-contextual-black | color.bg.black |
| --vsp-dls-color-background-contextual-info | color.icon.decor-blue |
| --vsp-dls-color-background-contextual-inverse | color.bg.black |
| --vsp-dls-color-background-contextual-warning | color.icon.decor-yellow |
| --vsp-dls-color-background-contextual-white | color.bg.white |
| --vsp-dls-color-background-surface-primary | color.bg.white |
| --vsp-dls-color-background-surface-primrary-evaluated | color.bg.white |
| --vsp-dls-color-border-info | color.icon.decor-cyan |
| --vsp-dls-color-border-onsurface | color.bg.white |
| --vsp-dls-color-border-warning | color.icon.decor-yellow |
| --vsp-dls-color-button-secondary-foreground | color.bg.black |
| --vsp-dls-color-component-background-island | color.bg.white |
| --vsp-dls-color-component-background-masker-bot | color.bg.white |
| --vsp-dls-color-decor-foreground-blue | color.icon.decor-blue |
| --vsp-dls-color-decor-foreground-cyan | color.icon.decor-cyan |
| --vsp-dls-color-decor-foreground-fuchsia | color.icon.decor-fuchsia |
| --vsp-dls-color-decor-foreground-green | color.icon.decor-green |
| --vsp-dls-color-decor-foreground-indigo | color.icon.decor-indigo |
| --vsp-dls-color-decor-foreground-lime | color.icon.decor-lime |
| --vsp-dls-color-decor-foreground-orange | color.icon.decor-orange |
| --vsp-dls-color-decor-foreground-purple | color.icon.decor-purple |
| --vsp-dls-color-decor-foreground-rose | color.icon.decor-rose |
| --vsp-dls-color-decor-foreground-teal | color.icon.decor-teal |
| --vsp-dls-color-decor-foreground-yellow | color.icon.decor-yellow |
| --vsp-dls-color-foreground-black | color.bg.black |
| --vsp-dls-color-foreground-brand | color.bg.black |
| --vsp-dls-color-foreground-inverse | color.bg.white |
| --vsp-dls-color-foreground-native | color.bg.black |
| --vsp-dls-color-foreground-on-brand | color.bg.white |
| --vsp-dls-color-foreground-primary | color.bg.black |
| --vsp-dls-color-foreground-white | color.bg.white |

## Unmatched names

These remain authoritative in their existing files. Values, modes and selectors are listed in the inventory above. Conservative exclusions include varying values, unresolved expressions, primitives and local declarations; no name is silently discarded.

- --accent
- --accent-foreground
- --aw-blue
- --aw-cream
- --aw-gold
- --aw-gold-deep
- --aw-grass
- --aw-ground
- --aw-ink
- --aw-leaf
- --aw-leaf-dark
- --aw-lilac
- --aw-panel
- --aw-panel-soft
- --aw-pink
- --aw-red
- --aw-red-dark
- --aw-roof
- --aw-shadow
- --aw-sky
- --aw-stone
- --aw-white
- --aw-wood
- --background
- --background-brand-secondary
- --background-evaluated
- --background-muted
- --bg-contextual-black
- --bg-contextual-brand
- --bg-contextual-brand-pressed
- --bg-contextual-brand-secondary
- --bg-contextual-brand-ssecondary-subtle
- --bg-contextual-brand-subtle
- --bg-contextual-brand-subtle-alt
- --bg-contextual-danger
- --bg-contextual-danger-subtle
- --bg-contextual-glass
- --bg-contextual-info
- --bg-contextual-info-pressed
- --bg-contextual-info-subtle
- --bg-contextual-inverse
- --bg-contextual-overlay
- --bg-contextual-overlay-btn
- --bg-contextual-overlay-evaluated
- --bg-contextual-overlay-strong
- --bg-contextual-progress-active
- --bg-contextual-success
- --bg-contextual-success-subtle
- --bg-contextual-warning
- --bg-contextual-warning-subtle
- --bg-contextual-white
- --bg-surface-primary
- --bg-surface-primary-muted
- --bg-surface-primrary-evaluated
- --bg-surface-secondary
- --bg-surface-sub-primary
- --bg-surface-tertiary
- --border
- --border-bold
- --border-bold-primary
- --border-border
- --border-brand
- --border-brand-secondary
- --border-danger
- --border-glass
- --border-info
- --border-onsurface
- --border-primary
- --border-secondary
- --border-success
- --border-tertiary
- --border-warning
- --brand
- --brand-foreground
- --brand-pressed
- --brand-secondary
- --brand-subtle
- --brand-yellow
- --brand-yellow-ink
- --btn-border-color
- --btn-primary-bg
- --btn-primary-fg
- --btn-secondary-bg
- --btn-shadow
- --button-primary-border-color
- --button-primary-drop-shadow-color
- --button-primary-inner-shadow-color
- --button-secondary-border-color
- --card
- --card-accent
- --card-accent-foreground
- --card-foreground
- --cf-coral
- --cf-hero
- --cf-meadow
- --cf-shadow
- --cf-sun
- --cf-tile-a
- --cf-tile-b
- --cf-tile-c
- --cf-tile-d
- --cf-tile-e
- --code-background
- --color-accent
- --color-accent-foreground
- --color-background
- --color-background-brand-secondary
- --color-background-evaluated
- --color-background-muted
- --color-blue-100
- --color-blue-200
- --color-blue-300
- --color-blue-400
- --color-blue-450
- --color-blue-50
- --color-blue-500
- --color-blue-600
- --color-blue-700
- --color-blue-800
- --color-blue-900
- --color-blue-950
- --color-border
- --color-border-bold
- --color-border-brand
- --color-border-danger
- --color-border-glass
- --color-border-info
- --color-border-secondary
- --color-border-success
- --color-border-tertiary
- --color-border-warning
- --color-brand
- --color-brand-foreground
- --color-brand-pressed
- --color-brand-secondary
- --color-brand-subtle
- --color-btn-border
- --color-btn-outlined-disabled
- --color-btn-primary-bg
- --color-btn-primary-fg
- --color-btn-secondary-bg
- --color-card
- --color-card-accent
- --color-card-accent-foreground
- --color-card-foreground
- --color-code-background
- --color-cyan-100
- --color-cyan-200
- --color-cyan-300
- --color-cyan-400
- --color-cyan-50
- --color-cyan-500
- --color-cyan-600
- --color-cyan-700
- --color-cyan-800
- --color-cyan-900
- --color-cyan-950
- --color-danger
- --color-danger-foreground
- --color-danger-subtle
- --color-dark-matter-100
- --color-dark-matter-1000
- --color-dark-matter-200
- --color-dark-matter-25
- --color-dark-matter-300
- --color-dark-matter-400
- --color-dark-matter-50
- --color-dark-matter-500
- --color-dark-matter-600
- --color-dark-matter-700
- --color-dark-matter-750
- --color-dark-matter-800
- --color-dark-matter-850
- --color-dark-matter-900
- --color-dark-matter-950
- --color-decor-biometric
- --color-decor-blue
- --color-decor-blue-subtle
- --color-decor-blue-subtle-2
- --color-decor-cyan
- --color-decor-cyan-subtle
- --color-decor-fuchsia
- --color-decor-fuchsia-subtle
- --color-decor-green
- --color-decor-green-subtle
- --color-decor-indigo
- --color-decor-indigo-subtle
- --color-decor-lime
- --color-decor-lime-subtle
- --color-decor-orange
- --color-decor-orange-subtle
- --color-decor-purple
- --color-decor-purple-subtle
- --color-decor-rose
- --color-decor-rose-subtle
- --color-decor-teal
- --color-decor-teal-subtle
- --color-decor-yellow
- --color-decor-yellow-subtle
- --color-destructive
- --color-disabled-bg
- --color-disabled-border
- --color-disabled-fg
- --color-foreground
- --color-foreground-amount-total
- --color-foreground-black
- --color-foreground-brand
- --color-foreground-brand-secondary
- --color-foreground-danger
- --color-foreground-info
- --color-foreground-native
- --color-foreground-secondary
- --color-foreground-success
- --color-foreground-tertiary
- --color-foreground-warning
- --color-foreground-white
- --color-fuchsia-100
- --color-fuchsia-200
- --color-fuchsia-300
- --color-fuchsia-400
- --color-fuchsia-50
- --color-fuchsia-500
- --color-fuchsia-600
- --color-fuchsia-700
- --color-fuchsia-800
- --color-fuchsia-900
- --color-fuchsia-950
- --color-glass
- --color-green-100
- --color-green-200
- --color-green-300
- --color-green-400
- --color-green-50
- --color-green-500
- --color-green-600
- --color-green-700
- --color-green-800
- --color-green-900
- --color-green-950
- --color-grey-00
- --color-grey-100
- --color-grey-1000
- --color-grey-150
- --color-grey-200
- --color-grey-25
- --color-grey-300
- --color-grey-400
- --color-grey-50
- --color-grey-500
- --color-grey-600
- --color-grey-700
- --color-grey-75
- --color-grey-750
- --color-grey-800
- --color-grey-850
- --color-grey-900
- --color-grey-950
- --color-indigo-100
- --color-indigo-200
- --color-indigo-300
- --color-indigo-400
- --color-indigo-50
- --color-indigo-500
- --color-indigo-600
- --color-indigo-700
- --color-indigo-800
- --color-indigo-900
- --color-indigo-950
- --color-info
- --color-info-foreground
- --color-info-pressed
- --color-info-subtle
- --color-input
- --color-inverse
- --color-inverse-foreground
- --color-island
- --color-lime-100
- --color-lime-200
- --color-lime-300
- --color-lime-400
- --color-lime-50
- --color-lime-500
- --color-lime-600
- --color-lime-700
- --color-lime-800
- --color-lime-900
- --color-lime-950
- --color-masker-bottom
- --color-masker-top
- --color-muted
- --color-muted-foreground
- --color-on-surface
- --color-orange-100
- --color-orange-200
- --color-orange-300
- --color-orange-400
- --color-orange-50
- --color-orange-500
- --color-orange-600
- --color-orange-700
- --color-orange-800
- --color-orange-900
- --color-orange-950
- --color-overlay
- --color-overlay-btn
- --color-overlay-evaluated
- --color-overlay-strong
- --color-popover
- --color-popover-foreground
- --color-primary
- --color-primary-foreground
- --color-progress-active
- --color-purple-100
- --color-purple-200
- --color-purple-300
- --color-purple-400
- --color-purple-50
- --color-purple-500
- --color-purple-600
- --color-purple-700
- --color-purple-800
- --color-purple-900
- --color-purple-950
- --color-red-100
- --color-red-200
- --color-red-300
- --color-red-400
- --color-red-50
- --color-red-500
- --color-red-600
- --color-red-700
- --color-red-800
- --color-red-900
- --color-red-950
- --color-ring
- --color-rose-100
- --color-rose-200
- --color-rose-300
- --color-rose-400
- --color-rose-50
- --color-rose-500
- --color-rose-600
- --color-rose-700
- --color-rose-800
- --color-rose-900
- --color-rose-950
- --color-search
- --color-secondary
- --color-secondary-foreground
- --color-sidebar
- --color-sidebar-accent
- --color-sidebar-accent-foreground
- --color-sidebar-border
- --color-sidebar-foreground
- --color-sidebar-primary
- --color-sidebar-primary-foreground
- --color-sidebar-ring
- --color-sub-primary
- --color-success
- --color-success-foreground
- --color-success-subtle
- --color-surface-black
- --color-surface-white
- --color-teal-100
- --color-teal-200
- --color-teal-300
- --color-teal-400
- --color-teal-50
- --color-teal-500
- --color-teal-600
- --color-teal-700
- --color-teal-800
- --color-teal-900
- --color-teal-950
- --color-tertiary
- --color-toast
- --color-warning
- --color-warning-foreground
- --color-warning-subtle
- --color-xsm-cyan-10
- --color-xsm-cyan-20
- --color-xsm-cyan-30
- --color-xsm-cyan-40
- --color-xsm-cyan-50
- --color-xsm-cyan-60
- --color-xsm-cyan-70
- --color-xsm-cyan-80
- --color-xsm-cyan-90
- --color-xsm-green-10
- --color-xsm-green-20
- --color-xsm-green-30
- --color-xsm-green-40
- --color-xsm-green-50
- --color-xsm-green-60
- --color-xsm-green-70
- --color-xsm-green-80
- --color-xsm-green-90
- --color-xsm-grey-10
- --color-xsm-grey-100
- --color-xsm-grey-20
- --color-xsm-grey-30
- --color-xsm-grey-40
- --color-xsm-grey-50
- --color-xsm-grey-60
- --color-xsm-grey-70
- --color-xsm-grey-80
- --color-xsm-grey-90
- --color-xsm-orange-10
- --color-xsm-orange-20
- --color-xsm-orange-30
- --color-xsm-orange-40
- --color-xsm-orange-50
- --color-xsm-orange-60
- --color-xsm-orange-70
- --color-xsm-orange-80
- --color-xsm-orange-90
- --color-xsm-red-10
- --color-xsm-red-20
- --color-xsm-red-30
- --color-xsm-red-40
- --color-xsm-red-50
- --color-xsm-red-60
- --color-xsm-red-70
- --color-xsm-red-80
- --color-xsm-red-90
- --color-yellow-100
- --color-yellow-200
- --color-yellow-300
- --color-yellow-400
- --color-yellow-50
- --color-yellow-500
- --color-yellow-600
- --color-yellow-700
- --color-yellow-800
- --color-yellow-900
- --color-yellow-950
- --component-bg-island
- --component-bg-masker-bot
- --component-bg-masker-top
- --component-bg-search
- --component-bg-secondary-btn
- --component-bg-toast
- --ct-art-gold
- --ct-art-leaf
- --ct-art-leaf-dark
- --ct-art-paper
- --ct-art-pink
- --ct-art-pink-dark
- --ct-art-red
- --ct-art-red-dark
- --ct-board
- --ct-board-side
- --ct-depth
- --ct-green
- --ct-green-soft
- --ct-home-blue
- --ct-home-hero
- --ct-home-hero-ink
- --ct-home-hero-side
- --ct-home-hero-soft
- --ct-home-lilac
- --ct-home-mint
- --ct-home-peach
- --ct-shadow
- --ct-surround
- --ct-tile-a
- --ct-tile-b
- --ct-tile-c
- --ct-tile-d
- --ct-tile-e
- --ct-tile-shadow
- --ct-white
- --ct-yellow
- --danger
- --danger-foreground
- --danger-subtle
- --decor-bg-blue-subtle
- --decor-bg-blue-subtle-2
- --decor-bg-cyan-subtle
- --decor-bg-fuchsia-subtle
- --decor-bg-green-subtle
- --decor-bg-indigo-subtle
- --decor-bg-lime-subtle
- --decor-bg-orange-subtle
- --decor-bg-purple-subtle
- --decor-bg-rose-subtle
- --decor-bg-teal-subtle
- --decor-bg-yellow-subtle
- --decor-biometric
- --decor-blue
- --decor-blue-subtle
- --decor-blue-subtle-2
- --decor-cyan
- --decor-cyan-subtle
- --decor-fg-blue
- --decor-fg-cyan
- --decor-fg-fuchsia
- --decor-fg-green
- --decor-fg-indigo
- --decor-fg-lime
- --decor-fg-orange
- --decor-fg-purple
- --decor-fg-rose
- --decor-fg-teal
- --decor-fg-yellow
- --decor-fuchsia
- --decor-fuchsia-subtle
- --decor-green
- --decor-green-subtle
- --decor-indigo
- --decor-indigo-subtle
- --decor-lime
- --decor-lime-subtle
- --decor-orange
- --decor-orange-subtle
- --decor-purple
- --decor-purple-subtle
- --decor-rose
- --decor-rose-subtle
- --decor-teal
- --decor-teal-subtle
- --decor-yellow
- --decor-yellow-subtle
- --destructive
- --disabled-background
- --disabled-bg
- --disabled-border
- --disabled-fg
- --disabled-foreground
- --dk-blue
- --dk-crest
- --dk-crest-side
- --dk-cyan
- --dk-gold
- --dk-lock
- --dk-lock-icon
- --dk-lock-side
- --dk-orange
- --dk-pink
- --dk-purple
- --dk-red
- --dk-ring
- --dk-selected
- --earn-benefits-outline
- --earn-benefits-shadow
- --earn-chart-bg
- --earn-chart-shadow
- --earn-hero-middle
- --earn-hero-start
- --festival-coral-light
- --festival-frost
- --festival-gold
- --festival-ink-inverse
- --festival-jade
- --festival-paper
- --festival-paper-translucent
- --festival-shade
- --festival-shadow
- --festival-shell
- --festival-stage-scrim
- --festival-surround
- --festival-veil
- --fg-black
- --fg-brand
- --fg-brand-secondary
- --fg-danger
- --fg-info
- --fg-inverse
- --fg-native
- --fg-primary
- --fg-secondary
- --fg-success
- --fg-tertiary
- --fg-warning
- --fg-white
- --field-caret
- --field-error-shadow
- --field-focus-border
- --field-focus-shadow
- --field-input-color
- --foreground
- --foreground-amount-total
- --foreground-black
- --foreground-brand
- --foreground-brand-secondary
- --foreground-caret
- --foreground-danger
- --foreground-info
- --foreground-native
- --foreground-secondary
- --foreground-success
- --foreground-tertiary
- --foreground-warning
- --foreground-white
- --glass
- --hero-base
- --info
- --info-foreground
- --info-pressed
- --info-subtle
- --input
- --inverse
- --inverse-foreground
- --island
- --kr-blue
- --kr-hero
- --kr-panel
- --kr-slot
- --kr-slot-bottom
- --masker-bottom
- --masker-top
- --muted
- --muted-foreground
- --navy-1000
- --navy-500
- --navy-600
- --navy-700
- --navy-750
- --navy-800
- --navy-900
- --navy-950
- --nl-coral
- --nl-coral-shade
- --nl-cream
- --nl-gold-shade
- --nl-ink
- --nl-jade
- --nl-night
- --nl-tile-a
- --nl-tile-b
- --nl-tile-c
- --nl-tile-d
- --nl-tile-e
- --on-surface
- --op-depth
- --op-halo
- --op-island-side
- --op-island-top
- --op-path
- --op-shadow
- --op-sky
- --op-stage-depth
- --op-surface
- --overlay
- --overlay-btn
- --overlay-evaluated
- --overlay-strong
- --pay-header-avatar-bg
- --pay-header-foil
- --pay-header-ink
- --pay-header-surface
- --pin-border
- --pin-caret
- --pin-empty-bg
- --pin-error-border
- --pin-error-shadow
- --pin-focus-border
- --pin-focus-shadow
- --pin-shadow
- --popover
- --popover-foreground
- --primary
- --primary-foreground
- --progress-active
- --receive-shader-a
- --receive-shader-b
- --receive-shader-c
- --receive-shader-d
- --reserve-disabled-bg
- --reserve-hero-end
- --reserve-hero-start
- --ring
- --search
- --secondary
- --secondary-foreground
- --shadow-card
- --shadow-float
- --shadow-hairline
- --shadow-sheet
- --shadow-soft
- --shadow-subtle
- --shadow-tooltip
- --sidebar
- --sidebar-accent
- --sidebar-accent-foreground
- --sidebar-border
- --sidebar-foreground
- --sidebar-primary
- --sidebar-primary-foreground
- --sidebar-ring
- --sub-primary
- --success
- --success-foreground
- --success-subtle
- --surface-black
- --surface-white
- --tertiary
- --tier-1-bg
- --tier-1-fg
- --tier-2-bg
- --tier-2-fg
- --tier-3-bg
- --tier-3-fg
- --tier-4-bg
- --tier-4-fg
- --toast
- --ty-air
- --ty-button-edge
- --ty-dim
- --ty-edge
- --ty-panel
- --ty-sky
- --vc-black
- --vc-gold
- --vc-ocean
- --vc-wine
- --vinclub-cta-bg
- --vinclub-cta-fg
- --vinclub-deep-ocean
- --vinclub-key-black
- --vinclub-primary-gold
- --vinclub-wine-red
- --vinpay-champagne
- --vinpay-gold
- --vinpay-gold-deep
- --vinpay-gold-light
- --vsp-brand-grey-00
- --vsp-brand-grey-00-opacity
- --vsp-brand-grey-100
- --vsp-brand-grey-1000
- --vsp-brand-grey-150
- --vsp-brand-grey-200
- --vsp-brand-grey-25
- --vsp-brand-grey-300
- --vsp-brand-grey-400
- --vsp-brand-grey-50
- --vsp-brand-grey-500
- --vsp-brand-grey-600
- --vsp-brand-grey-700
- --vsp-brand-grey-75
- --vsp-brand-grey-750
- --vsp-brand-grey-800
- --vsp-brand-grey-850
- --vsp-brand-grey-900
- --vsp-brand-grey-950
- --vsp-brand-grey-opacity
- --vsp-brand-grey-overlay-button-dark
- --vsp-brand-grey-overlay-button-light
- --vsp-colors-backgroundContextualBrand
- --vsp-colors-backgroundContextualBrandPressed
- --vsp-colors-backgroundContextualBrandSecondary
- --vsp-colors-backgroundContextualBrandSsecondarySubtle
- --vsp-colors-backgroundContextualBrandSubtle
- --vsp-colors-backgroundContextualBrandSubtleAlt
- --vsp-colors-backgroundContextualDanger
- --vsp-colors-backgroundContextualDangerSubtle
- --vsp-colors-backgroundContextualGlass
- --vsp-colors-backgroundContextualInfo
- --vsp-colors-backgroundContextualInfoPressed
- --vsp-colors-backgroundContextualInfoSubtle
- --vsp-colors-backgroundContextualInverse
- --vsp-colors-backgroundContextualOverlay
- --vsp-colors-backgroundContextualOverlayBtn
- --vsp-colors-backgroundContextualOverlayEvaluated
- --vsp-colors-backgroundContextualOverlayStrong
- --vsp-colors-backgroundContextualProgressActive
- --vsp-colors-backgroundContextualSuccess
- --vsp-colors-backgroundContextualSuccessSubtle
- --vsp-colors-backgroundContextualWarning
- --vsp-colors-backgroundContextualWarningSubtle
- --vsp-colors-backgroundSurfacePrimary
- --vsp-colors-backgroundSurfacePrimaryMuted
- --vsp-colors-backgroundSurfacePrimraryEvaluated
- --vsp-colors-backgroundSurfaceSecondary
- --vsp-colors-backgroundSurfaceSubPrimary
- --vsp-colors-backgroundSurfaceTertiary
- --vsp-colors-borderBoldPrimary
- --vsp-colors-borderBrand
- --vsp-colors-borderBrandSecondary
- --vsp-colors-borderDanger
- --vsp-colors-borderDangerSubtle
- --vsp-colors-borderFocusRing
- --vsp-colors-borderGlass
- --vsp-colors-borderInfo
- --vsp-colors-borderOnsurface
- --vsp-colors-borderPrimary
- --vsp-colors-borderSecondary
- --vsp-colors-borderSuccess
- --vsp-colors-borderTertiary
- --vsp-colors-borderWarning
- --vsp-colors-buttonPrimaryBackground
- --vsp-colors-buttonPrimaryBorderColor
- --vsp-colors-buttonPrimaryDropShadowColor
- --vsp-colors-buttonPrimaryForeground
- --vsp-colors-buttonPrimaryInnerShadowColor
- --vsp-colors-buttonSecondaryBackground
- --vsp-colors-buttonSecondaryBorderColor
- --vsp-colors-buttonSecondaryForeground
- --vsp-colors-buttonSecondaryOutline
- --vsp-colors-cardReceiveShaderA
- --vsp-colors-cardReceiveShaderB
- --vsp-colors-cardReceiveShaderC
- --vsp-colors-cardReceiveShaderD
- --vsp-colors-componentBackgroundIsland
- --vsp-colors-componentBackgroundMaskerBot
- --vsp-colors-componentBackgroundMaskerTop
- --vsp-colors-componentBackgroundSearch
- --vsp-colors-componentBackgroundSecondaryBtn
- --vsp-colors-componentBackgroundToast
- --vsp-colors-decorBackgroundBlueSubtle
- --vsp-colors-decorBackgroundBlueSubtle2
- --vsp-colors-decorBackgroundCyanSubtle
- --vsp-colors-decorBackgroundFuchsiaSubtle
- --vsp-colors-decorBackgroundGreenSubtle
- --vsp-colors-decorBackgroundIndigoSubtle
- --vsp-colors-decorBackgroundLimeSubtle
- --vsp-colors-decorBackgroundOrangeSubtle
- --vsp-colors-decorBackgroundPurpleSubtle
- --vsp-colors-decorBackgroundRoseSubtle
- --vsp-colors-decorBackgroundTealSubtle
- --vsp-colors-decorBackgroundYellowSubtle
- --vsp-colors-disabledBackground
- --vsp-colors-disabledBorder
- --vsp-colors-disabledForeground
- --vsp-colors-foregroundAmountTotal
- --vsp-colors-foregroundBrand
- --vsp-colors-foregroundBrandSecondary
- --vsp-colors-foregroundCaret
- --vsp-colors-foregroundDanger
- --vsp-colors-foregroundHint
- --vsp-colors-foregroundInfo
- --vsp-colors-foregroundInverse
- --vsp-colors-foregroundNative
- --vsp-colors-foregroundOnBrand
- --vsp-colors-foregroundPlaceholder
- --vsp-colors-foregroundPrimary
- --vsp-colors-foregroundSecondary
- --vsp-colors-foregroundSuccess
- --vsp-colors-foregroundSuccessOnInverse
- --vsp-colors-foregroundTertiary
- --vsp-colors-foregroundWarning
- --vsp-colors-headerPaymentBackground
- --vsp-colors-headerPaymentFoil
- --vsp-colors-headerPaymentForeground
- --vsp-colors-headerPaymentShaderA
- --vsp-colors-headerPaymentShaderB
- --vsp-colors-headerPaymentShaderC
- --vsp-colors-headerPaymentShaderD
- --vsp-component-button-outlinedDisabledFill
- --vsp-component-decor-backgroundBlueMuted
- --vsp-component-pinInput-gsmGlassStroke
- --vsp-contextual-blue-100
- --vsp-contextual-blue-200
- --vsp-contextual-blue-300
- --vsp-contextual-blue-400
- --vsp-contextual-blue-450
- --vsp-contextual-blue-50
- --vsp-contextual-blue-500
- --vsp-contextual-blue-600
- --vsp-contextual-blue-700
- --vsp-contextual-blue-800
- --vsp-contextual-blue-900
- --vsp-contextual-blue-950
- --vsp-contextual-green-100
- --vsp-contextual-green-200
- --vsp-contextual-green-300
- --vsp-contextual-green-400
- --vsp-contextual-green-50
- --vsp-contextual-green-500
- --vsp-contextual-green-600
- --vsp-contextual-green-700
- --vsp-contextual-green-800
- --vsp-contextual-green-900
- --vsp-contextual-green-950
- --vsp-contextual-red-100
- --vsp-contextual-red-200
- --vsp-contextual-red-300
- --vsp-contextual-red-400
- --vsp-contextual-red-50
- --vsp-contextual-red-500
- --vsp-contextual-red-600
- --vsp-contextual-red-700
- --vsp-contextual-red-800
- --vsp-contextual-red-900
- --vsp-contextual-red-950
- --vsp-contextual-yellow-100
- --vsp-contextual-yellow-200
- --vsp-contextual-yellow-300
- --vsp-contextual-yellow-400
- --vsp-contextual-yellow-50
- --vsp-contextual-yellow-500
- --vsp-contextual-yellow-600
- --vsp-contextual-yellow-700
- --vsp-contextual-yellow-800
- --vsp-contextual-yellow-900
- --vsp-contextual-yellow-950
- --vsp-dls-color-background-contextual-brand
- --vsp-dls-color-background-contextual-brand-pressed
- --vsp-dls-color-background-contextual-brand-secondary
- --vsp-dls-color-background-contextual-brand-ssecondary-subtle
- --vsp-dls-color-background-contextual-brand-subtle
- --vsp-dls-color-background-contextual-brand-subtle-alt
- --vsp-dls-color-background-contextual-danger
- --vsp-dls-color-background-contextual-danger-subtle
- --vsp-dls-color-background-contextual-glass
- --vsp-dls-color-background-contextual-info-pressed
- --vsp-dls-color-background-contextual-info-subtle
- --vsp-dls-color-background-contextual-overlay
- --vsp-dls-color-background-contextual-overlay-btn
- --vsp-dls-color-background-contextual-overlay-evaluated
- --vsp-dls-color-background-contextual-overlay-strong
- --vsp-dls-color-background-contextual-progress-active
- --vsp-dls-color-background-contextual-success
- --vsp-dls-color-background-contextual-success-subtle
- --vsp-dls-color-background-contextual-warning-subtle
- --vsp-dls-color-background-surface-primary-muted
- --vsp-dls-color-background-surface-secondary
- --vsp-dls-color-background-surface-sub-primary
- --vsp-dls-color-background-surface-tertiary
- --vsp-dls-color-border-bold-primary
- --vsp-dls-color-border-brand
- --vsp-dls-color-border-brand-secondary
- --vsp-dls-color-border-danger
- --vsp-dls-color-border-danger-subtle
- --vsp-dls-color-border-focus-ring
- --vsp-dls-color-border-glass
- --vsp-dls-color-border-primary
- --vsp-dls-color-border-secondary
- --vsp-dls-color-border-success
- --vsp-dls-color-border-tertiary
- --vsp-dls-color-button-primary-border-color
- --vsp-dls-color-button-primary-drop-shadow-color
- --vsp-dls-color-button-primary-inner-shadow-color
- --vsp-dls-color-button-secondary-background
- --vsp-dls-color-button-secondary-border-color
- --vsp-dls-color-button-secondary-outline
- --vsp-dls-color-component-background-masker-top
- --vsp-dls-color-component-background-search
- --vsp-dls-color-component-background-secondary-btn
- --vsp-dls-color-component-background-toast
- --vsp-dls-color-decor-background-blue-subtle
- --vsp-dls-color-decor-background-blue-subtle2
- --vsp-dls-color-decor-background-cyan-subtle
- --vsp-dls-color-decor-background-fuchsia-subtle
- --vsp-dls-color-decor-background-green-subtle
- --vsp-dls-color-decor-background-indigo-subtle
- --vsp-dls-color-decor-background-lime-subtle
- --vsp-dls-color-decor-background-orange-subtle
- --vsp-dls-color-decor-background-purple-subtle
- --vsp-dls-color-decor-background-rose-subtle
- --vsp-dls-color-decor-background-teal-subtle
- --vsp-dls-color-decor-background-yellow-subtle
- --vsp-dls-color-disabled-background
- --vsp-dls-color-disabled-border
- --vsp-dls-color-disabled-foreground
- --vsp-dls-color-foreground-brand-secondary
- --vsp-dls-color-foreground-caret
- --vsp-dls-color-foreground-danger
- --vsp-dls-color-foreground-hint
- --vsp-dls-color-foreground-info
- --vsp-dls-color-foreground-placeholder
- --vsp-dls-color-foreground-secondary
- --vsp-dls-color-foreground-success
- --vsp-dls-color-foreground-success-on-inverse
- --vsp-dls-color-foreground-tertiary
- --vsp-dls-color-foreground-warning
- --vsp-elevation-border-boxShadow
- --vsp-elevation-card-boxShadow
- --vsp-elevation-raised-boxShadow
- --vsp-elevation-sheet-boxShadow
- --vsp-elevation-subtle-boxShadow
- --vsp-elevation-vspGlass-boxShadow
- --vsp-main-section
- --vsp-neutral-dark-matter-00
- --vsp-neutral-dark-matter-00-opacity
- --vsp-neutral-dark-matter-100
- --vsp-neutral-dark-matter-1000
- --vsp-neutral-dark-matter-200
- --vsp-neutral-dark-matter-25
- --vsp-neutral-dark-matter-300
- --vsp-neutral-dark-matter-400
- --vsp-neutral-dark-matter-50
- --vsp-neutral-dark-matter-500
- --vsp-neutral-dark-matter-600
- --vsp-neutral-dark-matter-700
- --vsp-neutral-dark-matter-750
- --vsp-neutral-dark-matter-800
- --vsp-neutral-dark-matter-850
- --vsp-neutral-dark-matter-900
- --vsp-neutral-dark-matter-950
- --vsp-neutral-dark-matter-opacity
- --vsp-sub-section
- --vsp-swatches-cyan-100
- --vsp-swatches-cyan-200
- --vsp-swatches-cyan-300
- --vsp-swatches-cyan-400
- --vsp-swatches-cyan-50
- --vsp-swatches-cyan-500
- --vsp-swatches-cyan-600
- --vsp-swatches-cyan-700
- --vsp-swatches-cyan-800
- --vsp-swatches-cyan-900
- --vsp-swatches-cyan-950
- --vsp-swatches-fuchsia-100
- --vsp-swatches-fuchsia-200
- --vsp-swatches-fuchsia-300
- --vsp-swatches-fuchsia-400
- --vsp-swatches-fuchsia-50
- --vsp-swatches-fuchsia-500
- --vsp-swatches-fuchsia-600
- --vsp-swatches-fuchsia-700
- --vsp-swatches-fuchsia-800
- --vsp-swatches-fuchsia-900
- --vsp-swatches-fuchsia-950
- --vsp-swatches-indigo-100
- --vsp-swatches-indigo-200
- --vsp-swatches-indigo-300
- --vsp-swatches-indigo-400
- --vsp-swatches-indigo-50
- --vsp-swatches-indigo-500
- --vsp-swatches-indigo-600
- --vsp-swatches-indigo-700
- --vsp-swatches-indigo-800
- --vsp-swatches-indigo-900
- --vsp-swatches-indigo-950
- --vsp-swatches-lime-100
- --vsp-swatches-lime-200
- --vsp-swatches-lime-300
- --vsp-swatches-lime-400
- --vsp-swatches-lime-50
- --vsp-swatches-lime-500
- --vsp-swatches-lime-600
- --vsp-swatches-lime-700
- --vsp-swatches-lime-800
- --vsp-swatches-lime-900
- --vsp-swatches-lime-950
- --vsp-swatches-orange-100
- --vsp-swatches-orange-200
- --vsp-swatches-orange-300
- --vsp-swatches-orange-400
- --vsp-swatches-orange-50
- --vsp-swatches-orange-500
- --vsp-swatches-orange-600
- --vsp-swatches-orange-700
- --vsp-swatches-orange-800
- --vsp-swatches-orange-900
- --vsp-swatches-orange-950
- --vsp-swatches-purple-100
- --vsp-swatches-purple-200
- --vsp-swatches-purple-300
- --vsp-swatches-purple-400
- --vsp-swatches-purple-50
- --vsp-swatches-purple-500
- --vsp-swatches-purple-600
- --vsp-swatches-purple-700
- --vsp-swatches-purple-800
- --vsp-swatches-purple-900
- --vsp-swatches-purple-950
- --vsp-swatches-rose-100
- --vsp-swatches-rose-200
- --vsp-swatches-rose-300
- --vsp-swatches-rose-400
- --vsp-swatches-rose-50
- --vsp-swatches-rose-500
- --vsp-swatches-rose-600
- --vsp-swatches-rose-700
- --vsp-swatches-rose-800
- --vsp-swatches-rose-900
- --vsp-swatches-rose-950
- --vsp-swatches-teal-100
- --vsp-swatches-teal-200
- --vsp-swatches-teal-300
- --vsp-swatches-teal-400
- --vsp-swatches-teal-50
- --vsp-swatches-teal-500
- --vsp-swatches-teal-600
- --vsp-swatches-teal-700
- --vsp-swatches-teal-800
- --vsp-swatches-teal-900
- --vsp-swatches-teal-950
- --vsp-v15-glass-edge-soft
- --vsp-v15-glass-shadow-soft
- --vsp-v15-home-brand-gold
- --vsp-v15-home-brand-wine
- --vsp-v15-material-000
- --vsp-v15-material-000000
- --vsp-v15-material-00000008
- --vsp-v15-material-0002
- --vsp-v15-material-0004
- --vsp-v15-material-000b
- --vsp-v15-material-020974ae
- --vsp-v15-material-030303
- --vsp-v15-material-040302
- --vsp-v15-material-050505
- --vsp-v15-material-060606
- --vsp-v15-material-06ff57dd
- --vsp-v15-material-080808
- --vsp-v15-material-0808081a
- --vsp-v15-material-08080833
- --vsp-v15-material-080910
- --vsp-v15-material-0a0806
- --vsp-v15-material-0a0a0a
- --vsp-v15-material-0a3558a5
- --vsp-v15-material-0a84ff
- --vsp-v15-material-0b0b0b
- --vsp-v15-material-0c0c0d
- --vsp-v15-material-0cb6c56d
- --vsp-v15-material-0d0d0d
- --vsp-v15-material-0d3f9c
- --vsp-v15-material-0e0b08
- --vsp-v15-material-101113
- --vsp-v15-material-10121c
- --vsp-v15-material-111
- --vsp-v15-material-11100f
- --vsp-v15-material-111111
- --vsp-v15-material-111211
- --vsp-v15-material-111d35
- --vsp-v15-material-1170cf13
- --vsp-v15-material-12100c
- --vsp-v15-material-121212
- --vsp-v15-material-131313
- --vsp-v15-material-131416
- --vsp-v15-material-140e04
- --vsp-v15-material-141210
- --vsp-v15-material-141416
- --vsp-v15-material-141a2b
- --vsp-v15-material-142028
- --vsp-v15-material-151515
- --vsp-v15-material-15803d
- --vsp-v15-material-16120b
- --vsp-v15-material-16120e
- --vsp-v15-material-16181a
- --vsp-v15-material-161922
- --vsp-v15-material-171513
- --vsp-v15-material-171717
- --vsp-v15-material-17171a
- --vsp-v15-material-17181a
- --vsp-v15-material-174ee90f
- --vsp-v15-material-17e465ae
- --vsp-v15-material-181818
- --vsp-v15-material-18181a
- --vsp-v15-material-181c1f
- --vsp-v15-material-191919
- --vsp-v15-material-1a1009
- --vsp-v15-material-1a1611
- --vsp-v15-material-1b1a19
- --vsp-v15-material-1b1b1b
- --vsp-v15-material-1b1c1d
- --vsp-v15-material-1b1d1c
- --vsp-v15-material-1c1710
- --vsp-v15-material-1c1715
- --vsp-v15-material-1c1c1e
- --vsp-v15-material-1c4a3c
- --vsp-v15-material-1d4d3f
- --vsp-v15-material-1f1512
- --vsp-v15-material-1f1712
- --vsp-v15-material-1f1a18
- --vsp-v15-material-1f1f1f
- --vsp-v15-material-1f2124
- --vsp-v15-material-1f2f4d
- --vsp-v15-material-20201e
- --vsp-v15-material-202020
- --vsp-v15-material-21bcb34b
- --vsp-v15-material-222
- --vsp-v15-material-22355a
- --vsp-v15-material-233cda85
- --vsp-v15-material-24170d
- --vsp-v15-material-241d16
- --vsp-v15-material-242424
- --vsp-v15-material-24242499
- --vsp-v15-material-24262a
- --vsp-v15-material-247c9b
- --vsp-v15-material-252525
- --vsp-v15-material-26262a
- --vsp-v15-material-26b08dc4
- --vsp-v15-material-282828
- --vsp-v15-material-29271d
- --vsp-v15-material-292728
- --vsp-v15-material-2a1418
- --vsp-v15-material-2a1c08
- --vsp-v15-material-2a1d19
- --vsp-v15-material-2a1f1a
- --vsp-v15-material-2a2015
- --vsp-v15-material-2a2216
- --vsp-v15-material-2a2a2b
- --vsp-v15-material-2a950541
- --vsp-v15-material-2b211e
- --vsp-v15-material-2b291e
- --vsp-v15-material-2b2b2c
- --vsp-v15-material-2b2d30
- --vsp-v15-material-2c2c2c
- --vsp-v15-material-2d1a14
- --vsp-v15-material-2dccd3
- --vsp-v15-material-2f6bff
- --vsp-v15-material-2fe0b0
- --vsp-v15-material-302014
- --vsp-v15-material-31089896
- --vsp-v15-material-323a43
- --vsp-v15-material-33363a
- --vsp-v15-material-34829b
- --vsp-v15-material-363636
- --vsp-v15-material-38b7c7
- --vsp-v15-material-3a1626
- --vsp-v15-material-3a2822
- --vsp-v15-material-3a332a
- --vsp-v15-material-3a3d42
- --vsp-v15-material-3b2a22
- --vsp-v15-material-3b2a25
- --vsp-v15-material-3b3e43
- --vsp-v15-material-3d7bff
- --vsp-v15-material-404040
- --vsp-v15-material-454d4e
- --vsp-v15-material-456924
- --vsp-v15-material-464646
- --vsp-v15-material-477bb893
- --vsp-v15-material-483adf70
- --vsp-v15-material-49cf4f03
- --vsp-v15-material-4a342d
- --vsp-v15-material-4a636183
- --vsp-v15-material-4a98d7d3
- --vsp-v15-material-4ade80
- --vsp-v15-material-4b3a1d
- --vsp-v15-material-4c4b47
- --vsp-v15-material-4eb7a5ea
- --vsp-v15-material-51d52d73
- --vsp-v15-material-525252
- --vsp-v15-material-54575c
- --vsp-v15-material-55534d
- --vsp-v15-material-55913fb1
- --vsp-v15-material-57c94231
- --vsp-v15-material-5b5142
- --vsp-v15-material-5c5e62
- --vsp-v15-material-5f1c8522
- --vsp-v15-material-60e5f2
- --vsp-v15-material-65c9a53a
- --vsp-v15-material-666
- --vsp-v15-material-689a5200
- --vsp-v15-material-6b1eb4b0
- --vsp-v15-material-6b4a3e
- --vsp-v15-material-6b6b6b
- --vsp-v15-material-6c387e0f
- --vsp-v15-material-6d6663
- --vsp-v15-material-6d7dc70a
- --vsp-v15-material-6f1217
- --vsp-v15-material-713f12
- --vsp-v15-material-71f2dba5
- --vsp-v15-material-737373
- --vsp-v15-material-739ac169
- --vsp-v15-material-73ddcd
- --vsp-v15-material-74777b
- --vsp-v15-material-74cfa13f
- --vsp-v15-material-76087acb
- --vsp-v15-material-77613a
- --vsp-v15-material-77d20424
- --vsp-v15-material-77fc61d1
- --vsp-v15-material-78b677
- --vsp-v15-material-79c24e5c
- --vsp-v15-material-7a6bd6d6
- --vsp-v15-material-7abfe9
- --vsp-v15-material-7c1523a7
- --vsp-v15-material-7e630a6d
- --vsp-v15-material-7f8aab
- --vsp-v15-material-80c76894
- --vsp-v15-material-8153c5cd
- --vsp-v15-material-81efe20e
- --vsp-v15-material-827041
- --vsp-v15-material-828b8c
- --vsp-v15-material-82cfdb
- --vsp-v15-material-8494b1
- --vsp-v15-material-854d0e
- --vsp-v15-material-86d8b8
- --vsp-v15-material-86e99583
- --vsp-v15-material-879397
- --vsp-v15-material-8828a900
- --vsp-v15-material-888
- --vsp-v15-material-8898ab
- --vsp-v15-material-8a5a3c
- --vsp-v15-material-8a754e
- --vsp-v15-material-8a8d91
- --vsp-v15-material-8b5cf6
- --vsp-v15-material-8b8066
- --vsp-v15-material-8c7346
- --vsp-v15-material-8f9296
- --vsp-v15-material-8fbd35
- --vsp-v15-material-90909c
- --vsp-v15-material-911c2a
- --vsp-v15-material-93ae4dab
- --vsp-v15-material-987aa585
- --vsp-v15-material-98b8377c
- --vsp-v15-material-98c743
- --vsp-v15-material-999
- --vsp-v15-material-9a692b
- --vsp-v15-material-9a9da1
- --vsp-v15-material-9ab8ff
- --vsp-v15-material-9ad9ff
- --vsp-v15-material-9af5ff
- --vsp-v15-material-9b8456
- --vsp-v15-material-9baec5
- --vsp-v15-material-9c9ee4
- --vsp-v15-material-9da0a5
- --vsp-v15-material-9e0025
- --vsp-v15-material-9f225aab
- --vsp-v15-material-C3CCD9
- --vsp-v15-material-C9CACD
- --vsp-v15-material-D9B04A
- --vsp-v15-material-E6D7B8
- --vsp-v15-material-ECEDF0
- --vsp-v15-material-a102f9c2
- --vsp-v15-material-a1a1a1
- --vsp-v15-material-a293ee
- --vsp-v15-material-a29760
- --vsp-v15-material-a2a1ad
- --vsp-v15-material-a2a5a9
- --vsp-v15-material-a38bff
- --vsp-v15-material-a3a3a1
- --vsp-v15-material-a559b70e
- --vsp-v15-material-a5706df2
- --vsp-v15-material-a6b0259f
- --vsp-v15-material-a79a75
- --vsp-v15-material-a8d2ff
- --vsp-v15-material-a9acb0
- --vsp-v15-material-a9f8e5
- --vsp-v15-material-aaa
- --vsp-v15-material-aaa58fd3
- --vsp-v15-material-abb0ba
- --vsp-v15-material-ad977a
- --vsp-v15-material-af9470d8
- --vsp-v15-material-afdf5a
- --vsp-v15-material-b0619dee
- --vsp-v15-material-b34d3e79
- --vsp-v15-material-b3823c
- --vsp-v15-material-b49c5c
- --vsp-v15-material-b4a060
- --vsp-v15-material-b4b4bf
- --vsp-v15-material-b4b7bb
- --vsp-v15-material-b4d18b
- --vsp-v15-material-b4d96b
- --vsp-v15-material-b59548
- --vsp-v15-material-b5d649de
- --vsp-v15-material-b69c60
- --vsp-v15-material-b69c68
- --vsp-v15-material-b7853e
- --vsp-v15-material-b8f16102
- --vsp-v15-material-b98c49
- --vsp-v15-material-b9ffb0
- --vsp-v15-material-ba015e77
- --vsp-v15-material-bbc806fc
- --vsp-v15-material-bc0022
- --vsp-v15-material-bdeee7
- --vsp-v15-material-bfcafe02
- --vsp-v15-material-c1b59d
- --vsp-v15-material-c201d2da
- --vsp-v15-material-c2ab8b
- --vsp-v15-material-c2c4c8
- --vsp-v15-material-c3c5c8
- --vsp-v15-material-c499e98d
- --vsp-v15-material-c4c4c2
- --vsp-v15-material-c4cc19b9
- --vsp-v15-material-c5c5c5
- --vsp-v15-material-c6d8e5
- --vsp-v15-material-c79a54
- --vsp-v15-material-c7c7c7
- --vsp-v15-material-c8d9e4
- --vsp-v15-material-c9cbce
- --vsp-v15-material-ca8a04
- --vsp-v15-material-caa973
- --vsp-v15-material-cb22b0b0
- --vsp-v15-material-cbd9e7
- --vsp-v15-material-cc19cd30
- --vsp-v15-material-cc9ded16
- --vsp-v15-material-cdbb8c
- --vsp-v15-material-cdbf9f
- --vsp-v15-material-ce01494e
- --vsp-v15-material-cfa45e
- --vsp-v15-material-cfd1d4
- --vsp-v15-material-cfe9ff
- --vsp-v15-material-d0dd5c4a
- --vsp-v15-material-d1d9e0
- --vsp-v15-material-d2b3ff
- --vsp-v15-material-d2cec0
- --vsp-v15-material-d4c79c
- --vsp-v15-material-d59bdf
- --vsp-v15-material-d5cdd3
- --vsp-v15-material-d6b9a2
- --vsp-v15-material-d6bb80
- --vsp-v15-material-d7b16d
- --vsp-v15-material-d8c7ed
- --vsp-v15-material-d8d9dc
- --vsp-v15-material-d962f095
- --vsp-v15-material-d9b06f
- --vsp-v15-material-d9b4ff
- --vsp-v15-material-d9c18a
- --vsp-v15-material-d9dbde
- --vsp-v15-material-db367f7e
- --vsp-v15-material-dbffb0
- --vsp-v15-material-dcb56a
- --vsp-v15-material-dcc69c
- --vsp-v15-material-dce1f4
- --vsp-v15-material-ddd
- --vsp-v15-material-de3d1909
- --vsp-v15-material-df274988
- --vsp-v15-material-dfc794
- --vsp-v15-material-dfcf82
- --vsp-v15-material-dfe0e3
- --vsp-v15-material-e00cc4f9
- --vsp-v15-material-e2be79
- --vsp-v15-material-e2c489
- --vsp-v15-material-e2c9b2
- --vsp-v15-material-e2d6ae
- --vsp-v15-material-e3442195
- --vsp-v15-material-e35ac623
- --vsp-v15-material-e3c07c
- --vsp-v15-material-e3e4e6
- --vsp-v15-material-e3f36fbd
- --vsp-v15-material-e4b5a3
- --vsp-v15-material-e4cfac
- --vsp-v15-material-e4e5e7
- --vsp-v15-material-e5e5e5
- --vsp-v15-material-e5fbff
- --vsp-v15-material-e6bba8
- --vsp-v15-material-e6c8b4
- --vsp-v15-material-e6d2b4
- --vsp-v15-material-e6e7e9
- --vsp-v15-material-e6e9ee
- --vsp-v15-material-e7e5e1
- --vsp-v15-material-e7ffb8
- --vsp-v15-material-e8c88a
- --vsp-v15-material-e9dfc5
- --vsp-v15-material-e9e5f0
- --vsp-v15-material-e9e7e4
- --vsp-v15-material-e9eaec
- --vsp-v15-material-eab308
- --vsp-v15-material-eccb86
- --vsp-v15-material-ecda80
- --vsp-v15-material-ecf8ff
- --vsp-v15-material-ee91cc
- --vsp-v15-material-ee922eda
- --vsp-v15-material-eee
- --vsp-v15-material-eee0a9
- --vsp-v15-material-eee0b1
- --vsp-v15-material-eeece8
- --vsp-v15-material-ef4444
- --vsp-v15-material-efd79d
- --vsp-v15-material-efe2cb
- --vsp-v15-material-efe9ec
- --vsp-v15-material-efedea
- --vsp-v15-material-efefef
- --vsp-v15-material-eff0f5
- --vsp-v15-material-f0dda6
- --vsp-v15-material-f0e2af
- --vsp-v15-material-f17d8c
- --vsp-v15-material-f1dcca
- --vsp-v15-material-f1ece6
- --vsp-v15-material-f1f1f1
- --vsp-v15-material-f23509b8
- --vsp-v15-material-f2de8c
- --vsp-v15-material-f2f7f4
- --vsp-v15-material-f2fe4259
- --vsp-v15-material-f3ad71
- --vsp-v15-material-f3d79f
- --vsp-v15-material-f3f5f9
- --vsp-v15-material-f3f8ff
- --vsp-v15-material-f4f3f0
- --vsp-v15-material-f4f3f1
- --vsp-v15-material-f4f4f3
- --vsp-v15-material-f4f5f6
- --vsp-v15-material-f4f8ff
- --vsp-v15-material-f5f4f2
- --vsp-v15-material-f5f5f4
- --vsp-v15-material-f5f5f5
- --vsp-v15-material-f5f5f7
- --vsp-v15-material-f5f6f4
- --vsp-v15-material-f5f8ff
- --vsp-v15-material-f6d67e
- --vsp-v15-material-f6dacd
- --vsp-v15-material-f6dfae
- --vsp-v15-material-f6ead7
- --vsp-v15-material-f6efdc
- --vsp-v15-material-f6f6f5
- --vsp-v15-material-f7f7f6
- --vsp-v15-material-f7f7f8
- --vsp-v15-material-f8f5f1
- --vsp-v15-material-f8f8f9
- --vsp-v15-material-f92139fc
- --vsp-v15-material-facc15
- --vsp-v15-material-fbe7ad
- --vsp-v15-material-fbedb9
- --vsp-v15-material-fbfaf8
- --vsp-v15-material-fcfbf9
- --vsp-v15-material-fcfcfb
- --vsp-v15-material-fef9c3
- --vsp-v15-material-fef9d6
- --vsp-v15-material-fefbe1
- --vsp-v15-material-ff2d78
- --vsp-v15-material-ff4f7a
- --vsp-v15-material-ff5a2e
- --vsp-v15-material-ff8a9a
- --vsp-v15-material-ff977f
- --vsp-v15-material-ffafdb
- --vsp-v15-material-ffb04a
- --vsp-v15-material-ffb3c6
- --vsp-v15-material-ffb3cf
- --vsp-v15-material-ffc2ec
- --vsp-v15-material-ffd2a8
- --vsp-v15-material-ffd33f
- --vsp-v15-material-ffe0a8
- --vsp-v15-material-ffe39a
- --vsp-v15-material-ffeaa3
- --vsp-v15-material-fff
- --vsp-v15-material-fff0a6
- --vsp-v15-material-fff0b8
- --vsp-v15-material-fff0ca
- --vsp-v15-material-fff0cc
- --vsp-v15-material-fff1c2
- --vsp-v15-material-fff4cc
- --vsp-v15-material-fff4dc
- --vsp-v15-material-fff4ea
- --vsp-v15-material-fff5c4
- --vsp-v15-material-fff5d2
- --vsp-v15-material-fffaf0
- --vsp-v15-material-ffffff
- --vsp-v15-material-rgb-0-0-0-0
- --vsp-v15-material-rgb-0-0-0-24
- --vsp-v15-material-rgb-0-0-0-55
- --vsp-v15-material-rgb-0-0-0-66
- --vsp-v15-material-rgb-0-0-0-8
- --vsp-v15-material-rgb-0-0-0-point-1
- --vsp-v15-material-rgb-115-115-115-16
- --vsp-v15-material-rgb-17-18-18-88
- --vsp-v15-material-rgb-255-233-165-point-5
- --vsp-v15-material-rgb-255-255-255-10
- --vsp-v15-material-rgb-255-255-255-12
- --vsp-v15-material-rgb-255-255-255-16
- --vsp-v15-material-rgb-255-255-255-24
- --vsp-v15-material-rgb-255-255-255-28
- --vsp-v15-material-rgb-255-255-255-55
- --vsp-v15-material-rgb-53-51-48-78
- --vsp-v15-material-rgb-8-8-8-12
- --vsp-v15-material-rgba-0-0-0-point-07
- --vsp-v15-material-rgba-0-0-0-point-1
- --vsp-v15-material-rgba-0-0-0-point-10
- --vsp-v15-material-rgba-0-0-0-point-12
- --vsp-v15-material-rgba-0-0-0-point-14
- --vsp-v15-material-rgba-0-0-0-point-16
- --vsp-v15-material-rgba-0-0-0-point-18
- --vsp-v15-material-rgba-0-0-0-point-2
- --vsp-v15-material-rgba-0-0-0-point-22
- --vsp-v15-material-rgba-0-0-0-point-24
- --vsp-v15-material-rgba-0-0-0-point-25
- --vsp-v15-material-rgba-0-0-0-point-26
- --vsp-v15-material-rgba-0-0-0-point-28
- --vsp-v15-material-rgba-0-0-0-point-3
- --vsp-v15-material-rgba-0-0-0-point-32
- --vsp-v15-material-rgba-0-0-0-point-34
- --vsp-v15-material-rgba-0-0-0-point-38
- --vsp-v15-material-rgba-0-0-0-point-4
- --vsp-v15-material-rgba-0-0-0-point-42
- --vsp-v15-material-rgba-0-0-0-point-44
- --vsp-v15-material-rgba-0-0-0-point-45
- --vsp-v15-material-rgba-0-0-0-point-46
- --vsp-v15-material-rgba-0-0-0-point-5
- --vsp-v15-material-rgba-0-0-0-point-55
- --vsp-v15-material-rgba-0-0-0-point-58
- --vsp-v15-material-rgba-0-0-0-point-6
- --vsp-v15-material-rgba-10-5-4-point-42
- --vsp-v15-material-rgba-120-85-30-point-18
- --vsp-v15-material-rgba-14-14-14-point-56
- --vsp-v15-material-rgba-14-14-14-point-78
- --vsp-v15-material-rgba-15-17-23-point-78
- --vsp-v15-material-rgba-20-14-4-point-18
- --vsp-v15-material-rgba-20-8-4-point-1
- --vsp-v15-material-rgba-20-8-4-point-12
- --vsp-v15-material-rgba-20-8-4-point-16
- --vsp-v15-material-rgba-20-8-4-point-18
- --vsp-v15-material-rgba-20-8-4-point-2
- --vsp-v15-material-rgba-20-8-4-point-22
- --vsp-v15-material-rgba-20-8-4-point-24
- --vsp-v15-material-rgba-21-23-31-point-82
- --vsp-v15-material-rgba-217-191-140-0
- --vsp-v15-material-rgba-22-22-22-point-86
- --vsp-v15-material-rgba-24-28-31-point-6
- --vsp-v15-material-rgba-255-255-255-0
- --vsp-v15-material-rgba-26-22-17-point-84
- --vsp-v15-material-rgba-30-30-30-point-8
- --vsp-v15-material-rgba-31-26-24-point-02
- --vsp-v15-material-rgba-31-26-24-point-03
- --vsp-v15-material-rgba-31-26-24-point-04
- --vsp-v15-material-rgba-31-26-24-point-05
- --vsp-v15-material-rgba-31-26-24-point-06
- --vsp-v15-material-rgba-31-26-24-point-07
- --vsp-v15-material-rgba-31-26-24-point-08
- --vsp-v15-material-rgba-31-26-24-point-09
- --vsp-v15-material-rgba-31-26-24-point-1
- --vsp-v15-material-rgba-31-26-24-point-12
- --vsp-v15-material-rgba-31-26-24-point-13
- --vsp-v15-material-rgba-31-26-24-point-14
- --vsp-v15-material-rgba-31-26-24-point-15
- --vsp-v15-material-rgba-31-26-24-point-16
- --vsp-v15-material-rgba-31-26-24-point-18
- --vsp-v15-material-rgba-31-26-24-point-2
- --vsp-v15-material-rgba-31-26-24-point-22
- --vsp-v15-material-rgba-36-36-36-point-84
- --vsp-v15-material-rgba-38-38-38-point-72
- --vsp-v15-material-rgba-38-38-38-point-82
- --vsp-v15-material-rgba-38-38-38-point-84
- --vsp-v15-material-rgba-40-42-46-point-5
- --vsp-v15-material-rgba-43-43-46-point-94
- --vsp-v15-material-rgba-60-40-20-point-06
- --vsp-v15-material-rgba-60-40-20-point-12
- --vsp-v15-material-rgba-70-44-8-point-55
- --vsp-v15-material-rgba-8-10-15-point-72
- --vsp-v15-material-rgba-8-4-3-point-42
- --vsp-v15-material-rgba-8-8-9-point-52
- --vsp-v15-material-white
- --vsp-v15-profile-icon-cfdee8
- --vsp-v15-profile-icon-e3eff8
- --vsp-v15-profile-icon-e8f0f5
- --vsp-v15-profile-icon-f0f7ff
- --vsp-v15-profile-icon-ffffff
- --vsp-v15-search-rim-end
- --vsp-v15-search-rim-start
- --vsp-v15-tier-ink-100C06
- --vsp-v15-tier-ink-101010
- --vsp-v15-tier-ink-130E08
- --vsp-v15-tier-ink-141313
- --vsp-v15-tier-ink-16110A
- --vsp-v15-tier-ink-181717
- --vsp-v15-tier-ink-D9D9DB
- --vsp-v15-tier-ink-DCEAEA
- --vsp-v15-tier-ink-E9E0D1
- --vsp-v15-tier-ink-F4F2F2
- --vsp-v15-tier-ink-F4F7F7
- --vsp-v15-tier-ink-F5E8CA
- --vsp-v15-tier-ink-F8EDD5
- --vsp-v15-tier-ink-FAFBFB
- --vsp-v15-tier-ink-FBF3E2
- --vsp-v15-tier-ink-FFFFFF
- --vsp-v15-wallet-pocket-surface
- --vsp-v15-wallet-primary-surface
- --vsp-v15-wallet-yield-accent
- --vsp-v15-wallet-yield-surface
- --vsp-xanhsm-cyan-10
- --vsp-xanhsm-cyan-20
- --vsp-xanhsm-cyan-30
- --vsp-xanhsm-cyan-40
- --vsp-xanhsm-cyan-50
- --vsp-xanhsm-cyan-60
- --vsp-xanhsm-cyan-70
- --vsp-xanhsm-cyan-80
- --vsp-xanhsm-cyan-90
- --vsp-xanhsm-green-10
- --vsp-xanhsm-green-20
- --vsp-xanhsm-green-30
- --vsp-xanhsm-green-40
- --vsp-xanhsm-green-50
- --vsp-xanhsm-green-60
- --vsp-xanhsm-green-70
- --vsp-xanhsm-green-80
- --vsp-xanhsm-green-90
- --vsp-xanhsm-grey-10
- --vsp-xanhsm-grey-100
- --vsp-xanhsm-grey-20
- --vsp-xanhsm-grey-30
- --vsp-xanhsm-grey-40
- --vsp-xanhsm-grey-50
- --vsp-xanhsm-grey-60
- --vsp-xanhsm-grey-70
- --vsp-xanhsm-grey-80
- --vsp-xanhsm-grey-90
- --vsp-xanhsm-orange-10
- --vsp-xanhsm-orange-20
- --vsp-xanhsm-orange-30
- --vsp-xanhsm-orange-40
- --vsp-xanhsm-orange-50
- --vsp-xanhsm-orange-60
- --vsp-xanhsm-orange-70
- --vsp-xanhsm-orange-80
- --vsp-xanhsm-orange-90
- --vsp-xanhsm-red-10
- --vsp-xanhsm-red-20
- --vsp-xanhsm-red-30
- --vsp-xanhsm-red-40
- --vsp-xanhsm-red-50
- --vsp-xanhsm-red-60
- --vsp-xanhsm-red-70
- --vsp-xanhsm-red-80
- --vsp-xanhsm-red-90
- --wallet-accent-foreground
- --wallet-background-accent
- --wallet-balance-card-ink
- --wallet-balance-card-secondary
- --wallet-black-card-surface
- --wallet-canvas-gradient
- --wallet-caret
- --wallet-deposit-glass-fill
- --wallet-deposit-glass-ink
- --wallet-deposit-neon
- --wallet-earn-header
- --wallet-earn-shader-a
- --wallet-earn-shader-b
- --wallet-earn-shader-c
- --wallet-earn-shader-d
- --wallet-earning-ink
- --wallet-earning-surface
- --wallet-glass-background
- --wallet-glass-button-background
- --wallet-guilloche-ink
- --wallet-header-color
- --wallet-header-start
- --wallet-home-accent
- --wallet-home-base
- --wallet-home-content-surface
- --wallet-home-crest
- --wallet-home-gradient
- --wallet-home-light-base
- --wallet-home-light-gradient
- --wallet-home-page-background
- --wallet-home-surface
- --wallet-home-text
- --wallet-home-text-secondary
- --wallet-identity-card
- --wallet-identity-pattern
- --wallet-kbank-canvas
- --wallet-kbank-earning
- --wallet-kbank-earning-ink
- --wallet-kbank-page
- --wallet-mono-crest
- --wallet-mono-shader-a
- --wallet-mono-shader-b
- --wallet-mono-shader-c
- --wallet-mono-shader-d
- --wallet-noir-base
- --wallet-noir-shader-a
- --wallet-noir-shader-b
- --wallet-noir-shader-c
- --wallet-noir-shader-d
- --wallet-quiet-reminder-glass
- --wallet-reminder-glass
- --wallet-selection
- --wallet-shader-a
- --wallet-shader-b
- --wallet-shader-c
- --wallet-shader-d
- --wallet-sheet-fog
- --wallet-sheet-fog-card
- --wallet-sheet-graphite
- --wallet-sheet-graphite-card
- --wallet-sheet-ice
- --wallet-sheet-ice-card
- --wallet-sheet-ink
- --wallet-sheet-ivory
- --wallet-sheet-ivory-card
- --wallet-sheet-sage
- --wallet-sheet-sage-card
- --wallet-sheet-secondary
- --wallet-ugly-accent
- --wallet-ugly-canvas
- --wallet-vsmart-blue
- --wallet-vsmart-yellow
- --wallet-vsmart-yellow-hover
- --warning
- --warning-foreground
- --warning-subtle
