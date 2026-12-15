# Home rethink — implementation brief

Latest user constraint: rethink the Home layout and hierarchy; information must remain complete. The prior fixed-IA/skeleton requirement is superseded. An independent feedback agent must inspect real renders and motion, then verify fixes in a loop.

Implementation: `/vinclub-home/rethink?layout=atelier|daily|editorial` in `/Users/huykieu/Documents/vinclub-prototype`. Original `/vinclub-home` is preserved. The review build can run in isolated `.next-rethink` on port3314 while port3300 is occupied by concurrent generation; code is the same repository.

## Structural choices

- **Atelier (primary):** readable wallet and VPoint stacked on the left, compact tactile member pass on the right; a real global-search layout slot; contextual Member education/action; one panoramic experience then compact information-rich rows. The former tiny account pill, dominant empty tier rectangle and horizontal poster rail are replaced.
- **Daily:** equal wallet/point panels, full-width horizontal member pass, contextual action, search, one feature and a two-column discovery grid.
- **Editorial:** experience imagery and details lead the screen; global search over the feature; account tray/member pass below; remaining experiences in a vertical list. This deliberately trades immediate balance access for discovery.

These are independently composed arrangements, not different textures on the old stack. The existing components own the flows: TierCard/TierDetail, ExperienceRail booking, SiriSearch, LegacyEnhancements and VinPayMiniApp.

## Information manifest

Must remain available and reachable:
- Profile and notifications.
- Wallet balance 28.650.000₫, entry to VinPay, privacy toggle.
- VPoint balance from the existing summary store, entry to point management; privacy also covers accessible names.
- Current Member tier, holder Nguyễn Văn Minh, original tier detail/flight interaction.
- Global search states: idle/open/thinking/answer and return.
- Five existing experiences: sunset/VinWonders, escape/Vinpearl, drive/VinFast, taste/Vincom, active/Vinhomes. Keep title, partner, location/date, price/action and original destination.
- Navigation Trang chủ, Tiện ích, Mua sắm, VinCare and QR entry.
- Correct Member explanation: transfer reception requires eKYC; earning on spending starts at Gold.
- Prototype sample-data disclosure.

Source QR is intentionally unavailable: its existing handler emits a development note. Preserve truthful feedback; do not pretend to enable payments. Wallet-host checks are not evidence of transaction completion.

## Changed shared components

- ExperienceRail gains optional `afterFeatured` and `showSearchAnchor`; original defaults preserve existing Home. The insertion slot lets Editorial compose its account tray after the featured card without moving React-owned DOM imperatively.
- TierCard gains optional `label` and `decoration`; defaults preserve the original. The clone uses a shorter label and a restrained VinClub etch on the actual moving face.
- Holo material hook extracted from the existing premium prototype, preserving pointer spring and reduced-motion behavior.
- Source silver-tier benefit copy no longer suggests earning VPoint on every Xanh SM journey, consistent with the existing Member/Bạc policy documentation. No policy or financial behavior changed.

## Feedback evidence

Independent agent definition: `.claude/agents/vinclub-home-feedback.md`.
Loop: `.claude/workflows/home-feedback-loop/workflow.md`.
Reviews and stable issue IDs: `docs/design-reviews/home-rethink-feedback/`.
Implementation evidence: `/Users/huykieu/Documents/vsp-ui/output/vinclub-rethink/`.
Reproduce: `node scripts/vinclub-rethink/check.cjs`, with `VINCLUB_BASE_URL`, `VINCLUB_QA_OUTPUT` and optional `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

The QA CLI captures measurements, screenshots and video; it does not silently run an AI reviewer. The orchestrating agent explicitly spawns/follows up the independent feedback agent using the workflow contract.

## Verified handoff

- Nine layout/width cases: Atelier, Daily, Editorial ×320/390/430px. No measured main-scroll overflow, search/context collision or clipped money row; status54px and visible time ink; complete five-experience inventory and holder name.
- Exercised tier flight/back with background inert and focus return, search through answer, profile/back, points, event entry, wallet-host entry/Escape, prototype-unavailable QR feedback, and reduced-motion tier/search.
- Profile tier explicitly checked consistent with Member; Home/Mua sắm/VinCare navigation checked; drive booking opens, isolates background and dismisses with Escape. No booking submission or financial transaction performed.
- NativeCook-inspired foil responds to fine-pointer motion, settles back to zero, and is disabled for reduced-motion; numeric pose evidence and a dedicated video are saved.
- Secondary experience metadata captured in full at390/320px, not merely counted in DOM.
- Production build passed using an isolated build cache; whole-repo TypeScript still has existing unrelated errors, with no remaining diagnostics on changed feature paths in the final scoped grep. Auto-added temporary build-cache tsconfig include entries were removed after verification.
- Independent feedback verdict and score are in the reviewer-owned round-3 files. Expert judgment is not user research or proof of conversion; browser checks are not physical-device/FPS or full WCAG certification.

Post-review completeness supplement: the original unread notification count was restored from the existing notification store. Home badge → notification list → mark-read → Home badge update was verified and captured in `notifications.png`; it does not invent new notifications. The reusable request and manifest JSON record this supplement separately from the independent review's earlier visual packet.
