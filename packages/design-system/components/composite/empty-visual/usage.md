# EmptyVisual

Use when: display decorative artwork selected by semantic empty-state kind.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Keep all existing kind-to-URL mappings, exported numeric default bounds and caller-supplied numeric size compatibility. Artwork is decorative.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `empty-visual.tsx` and `empty-visual.css`. Contract: `spec.json`. Default bounds use the shared semantic dimension. Custom numeric bounds are retained through a sizing attribute; artwork remains decorative and all existing kind-to-URL mappings are unchanged.
