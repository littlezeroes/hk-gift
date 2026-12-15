# BottomSheet

Use when: present bottom-anchored modal content with optional header, footer and home indicator.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Wallet payment screens import `WalletBottomSheet` from `wallet-bottom-sheet.tsx`. It renders in the host frame, supports inline or hug/max presentation, title plus leading and trailing actions, and swipe dismissal. The core adapter re-exports this API.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `bottom-sheet.tsx` and `bottom-sheet.css`. Contract: `spec.json`. Open state, modal focus restoration, fixed header/footer and grabber visibility are preserved. The runtime layer attribute positions panel and overlay at the same stacking layer.
