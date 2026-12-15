# Breadcrumb

Use when: compose the current breadcrumb navigation primitives.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Keep asChild, current-page semantics and hidden separators/ellipsis labels.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `breadcrumb.tsx`. Contract: `spec.json`. Browser G1/G4 and pixel parity remain unverified in this sandbox; source validation alone does not certify G1–G5.
