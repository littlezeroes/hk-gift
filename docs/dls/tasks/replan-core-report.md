# Core component re-plan report

Authority: `ARCHITECTURE.md` §14 and `replan-core.md`. Components are processed in the prescribed order. Local commits only; no push. Gate scripts, baselines, playbook and `app/` screens remain unchanged.

| Component | Result | Exception tokens | Batch tokens to rename | Playbook own-page change | Blocker |
| --- | --- | --- | --- | --- | --- |
| button | done | `x-button-glow-inset` (size.1), `x-button-pulse-inset` (size.3), `x-button-glow-blur` (size.4), `x-button-glow-duration` (duration.5200), `x-button-pulse-duration` (duration.2200), `x-button-motion-easing` (easing.ease-in-out) | None | 0 px | None |
| tab | done | None | `size-inputs-control`, `size-inputs-focus-stroke` (shared with other controls) | 7,854 px | None; permitted adapter-precedence change |
| avatar | done | None | None | 0 px (accepted Tab unchanged) | None |
| badge | done | None | None | 0 px (accepted Tab unchanged) | None |
| checkbox | done | None | None | 0 px (accepted Tab unchanged) | None |

## Button

Owns `base/button/button.css`, including wallet motion previously in the core CSS module. Both adapters are pure re-exports. Preserved `.vsp-button`, background/icon/label/spinner selectors and DOM, including the label measured by Button Group. Canonical props include motion, null normalization and transparent-fill compatibility; the legacy TextButton helper remains exported. Component and Figma role tokens stay semantic. The six minority exceptions describe wallet-only motion debt and reference primitives; the new duration primitive preserves 5200ms.

Gates: `tokens:publish`, `ds:ontology`, `ds:check` passed (67 tests: 66 passed, 1 existing optional browser test skipped); Button status **10/10**; playbook **58 pages, 0 errors, IDENTICAL**; core payment **120 states, 0 errors, IDENTICAL**. `git diff --check` passed.

Retry evidence: the initial playbook capture was interrupted by HMR; the next omitted bank logos on two unrelated pages. A complete repeat was IDENTICAL. The initial core capture had aborted navigations during recompilation and a 39px difference; a complete repeat was IDENTICAL. No gate or baseline was modified to accept those failed captures.

## Tab

Canonical Tab owns standard underline tabs (including screen inset scrolling), compact primary tabs, notification dots and secondary pills. Preserves both branches' existing DOM and `data-slot` hooks. Existing role and typography tokens stay semantic; no new exceptions. The two retained batch tokens are shared with Input, Select, SegmentTab and other controls. Batch utilities remain available to the unmigrated controls and dynamic `createInputClassNames` consumers.

Gates: `tokens:publish`, `ds:ontology`, `ds:check` passed (66 passed, 1 optional test skipped); Tab **10/10**; playbook **58 pages, 0 errors, only tab changed: 7,854 px**; core payment **120 states, 0 errors, IDENTICAL**. The Tab page difference is the explicit adapter-precedence exception in the task; no baseline was edited. Earlier HMR/image-affected playbook attempts failed and were superseded by this complete stable run. `git diff --check` passed.

Following components must preserve the accepted Tab rendering above. Full prescribed baseline comparisons will continue to report its accepted own-page difference; any new difference on Tab or any other page requires investigation. The original baselines remain untouched.

## avatar

Owns all Avatar slot layout and existing semantic rules in avatar.css. Both adapters only re-export. Existing class/group/size hooks and DOM are preserved. The first core gate caught lost caller sizing on AvatarFallback; low-specificity layout defaults restored the original overrides within Avatar. Focused F03-S04 verification was 0 px, then all full gates passed. Image-affected playbook captures were rerun without changing scripts or baselines.

Gates: `tokens:publish`, `ds:ontology`, `ds:check` passed (66 tests passed, 1 existing optional test skipped); **10/10**; playbook **58 pages, 0 errors, no new differences** (accepted Tab remains 7,854 px against the untouched baseline and matches its accepted screenshot pixel for pixel); core payment **120 states, 0 errors, IDENTICAL**. `git diff --check` passed.

## badge

Badge and BadgeIndicator now share canonical badge.tsx and owned badge.css. Indicator type=label|number|dot and outline variants moved from the core adapter and are declared in spec/usage. Both adapters only re-export; existing style selectors and slots remain stable. No exception or batch tokens. The first playbook capture omitted unrelated bank logos; the full unchanged repeat passed.

Gates: `tokens:publish`, `ds:ontology`, `ds:check` passed (66 tests passed, 1 existing optional test skipped); **10/10**; playbook **58 pages, 0 errors, no new differences** (accepted Tab remains 7,854 px against the untouched baseline and matches its accepted screenshot pixel for pixel); core payment **120 states, 0 errors, IDENTICAL**. `git diff --check` passed.

## checkbox

Owns the existing selection classes plus high-contrast, active, disabled and glyph state rules in checkbox.css. Both adapters only re-export. Checkbox-only rules were removed from selection.css; Radio/Toggle shared rules remain. The core gate caught a shared-selector cascade regression on Toggle (493 px in eight states); scoping the copied defaults to Checkbox at the same specificity fixed it without changing any other component. Focused F01-S01 returned 0 px and the complete rerun was IDENTICAL. Spec no longer claims unsupported style/children props or unrelated Toggle tokens. Failed image/screenshot captures were repeated unchanged.

Gates: `tokens:publish`, `ds:ontology`, `ds:check` passed (66 tests passed, 1 existing optional test skipped); **10/10**; playbook **58 pages, 0 errors, no new differences** (accepted Tab remains 7,854 px against the untouched baseline and matches its accepted screenshot pixel for pixel); core payment **120 states, 0 errors, IDENTICAL**. `git diff --check` passed.
