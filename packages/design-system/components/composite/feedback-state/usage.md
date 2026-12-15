# FeedbackState

Use when: present block or screen feedback with artwork, copy and an optional action.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Keep explicit semantic empty artwork, nested legacy artwork discovery, illustration sizing and text-versus-button actions. The prototype retains status/default and no-visual hiding behavior.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `feedback-state.tsx` and `feedback-state.css`. Contract: `spec.json`. Layout follows block/screen state attributes; the visual slot uses semantic default dimensions. Existing custom dimensions remain a compatibility hook through the visual-size attribute. Child Text, Button and artwork contracts own their paint.
