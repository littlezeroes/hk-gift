# Popover

Use when: show contextual content anchored to a trigger.

Do not use when: the task needs a modal decision.

Radix owns placement, focus and dismissal. The existing numeric sideOffset override remains accepted; the default comes from space-inline-xs.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `popover.tsx`. Contract: `spec.json`. Browser G1/G4 and pixel parity remain unverified in this sandbox; source validation alone does not certify G1–G5.
