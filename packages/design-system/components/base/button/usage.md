# Button

Use when: one action should have a clear label and optional leading icon. Use primary for the step's main action;
secondary for alternatives; surface preserves the existing secondary treatment. Use `tone="white"` on a dark surface for a white button with black text. Use danger for destructive actions.

Don't use when: the action belongs inline with text → use TextButton. Do not add a second primary action.

Rules: the default size is `48`; `40` and `32` are existing compact choices. Keep a full touch target around compact
controls. Loading disables activation, replaces content with the spinner and retains the accessible name.
`pressed` previews the same inset as the active state. Outlined preserves existing behavior; it adds no new border.
Sizes and colors come from semantic tokens. Use the brand/theme mode for GSM rounding and effects.

Do: `<Button disabled={!ready}>Continue</Button>`; keep the action visible while requirements are incomplete.
Don't: change its padding, color or typography through a screen class or inline style. Existing DOM compatibility
hooks are retained for migration; they are not part of the styling contract.

Button owns opt-in `motion="auto|none|glow|pulse"` (default `none`), reduced-motion handling,
transparent-fill compatibility and null-to-default normalization. Existing `.vsp-button` slot selectors and DOM stay stable. The shared legacy
TextButton helper is re-exported from shared compatibility code to preserve its existing import.
Background and spinner paint live in the component CSS, including smoothed SVG paths.

For existing membership and native payment surfaces, import `ClubButton` or `PaymentButton` from `components/base/button/surface-button`. Both share size, intent, disabled, press and loading behavior. Club retains a pill at either brand; Payment reads the host brand radius, border and shadow. Existing branded templates supply semantic foreground and surface bindings at their theme boundary. Set `type` explicitly when the action belongs to a form. An application may supply its existing animated glyph through `loadingIcon`.

Contract: [spec.json](./spec.json). Implementation: [button.tsx](./button.tsx).
