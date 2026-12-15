# ToastBar

Use when: present a compact status message with optional action and dismiss control.

Do not use when: the message is persistent form guidance; use InformMessage.

The prototype supplies its existing default glyphs and role=status. Passing icon=null hides its glyph.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `toast-bar.tsx` and `toast-bar.css`. Contract: `spec.json`. Default, error and success fills follow the type state. Optional action and dismissal remain native buttons with visible keyboard focus.
