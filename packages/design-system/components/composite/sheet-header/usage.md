# SheetHeader

Use when: group the existing edge-sheet heading and description.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

This is the existing SheetHeader exported from sheet.tsx, relocated without a new wrapper or API. BottomSheet full/grabber headers remain separate prototype composition.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `sheet-header.tsx`. Contract: `spec.json`. Browser G1/G4 and pixel parity remain unverified in this sandbox; source validation alone does not certify G1–G5.
