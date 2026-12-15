# Tab

Use when: Switch between controlled underline tabs or the existing segment variant.

Use SegmentTab for the compact segmented choice or Tabs for associated Radix panels.

Preserve the props and exports in `tab.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Prototype compact sizes, dot badges and pill fallback remain supported. Screen inset and active-tab scrolling read the same semantic inset. Existing secondary delegates to SegmentTab.

Styles use generated tier-2 tokens in `../../ui/inputs.css`. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.

Core payment is authoritative: secondary uses pills, primary size 32 or items with dots use the alternate row. Standard primary retains screen inset scrolling. Both adapters only re-export. Compact captions retain their legacy primitive-valued typography via scoped exceptions.

Both tab presentations use root, track, list, trigger, dot and indicator slots. `tab.css` owns their states and focus ring; the standard list retains its active-tab scrolling behavior. Shared inputs control/stroke tokens remain pending a shared role rename.

Use `ClubTab` for the membership scroll strip and `PaymentTab` for the native payment strip with optional notification dots. Both forward tab changes and the selected value.

Use `NavigationTabs` for the opaque five-destination wallet navigation. Supply the original label order and the active destination. The component owns the compact glyphs, selection, hit area and device home indicator.
