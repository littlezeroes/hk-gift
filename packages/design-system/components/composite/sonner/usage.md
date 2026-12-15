# Toaster

Use when: configure the existing Sonner toast host and status artwork.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

The default profile follows the active DLS brand. The VinClub profile preserves the shipped status fills, border pigments and blue/orange status marks. It uses dark fills when the next-themes host explicitly selects dark. The loadingIcon slot carries existing product artwork. Flutter can resolve the listed component color roles against the same host theme selection.

Sonner continues to own its generated toast DOM, ARIA and layout defaults. This wrapper owns its supplied icons, theme and color/radius custom properties.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `sonner.tsx`. Contract: `spec.json`. Browser G1/G4 and pixel parity remain unverified in this sandbox; source validation alone does not certify G1–G5.
