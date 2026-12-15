# Onboarding controls · canonical VSP DLS

Source: `/Users/huykieu/Documents/vsp-design-os`, the catalog at `http://localhost:8081/`.
Theme: VSP Dark. Generated semantic colors, typography, global theme metrics, layout insets and radii are scoped to `.v15ob`; Inter is self-hosted. No palette overrides from the Home skin.

`controls.tsx` / `controls.module.css` port the canonical React Native control anatomy to React DOM: Button size48 with inset press feedback, Header back row56, TextField58/r12, PIN48/r8 with 1.5px inset focus, and the flat custom Keyboard with 56px keys. Real HTML inputs support typing, paste and OTP autocomplete; the preview uses the custom keypad. A country prefix composes with the phone field. The suggestion row supplies the prototype demo values.

The source hashes are in `source-manifest.json`. Refresh tokens and fonts with `node scripts/dls/sync-onboarding.mjs [source-directory]` from the standalone app. Component ports require review when upstream anatomy changes. Story gestures, imagery and membership-card handoff remain application compositions, not canonical DLS components.

Browser verification: `node evidence/onboarding-dls/verify.mjs` (uses the local DLS installation's Playwright). Checks the actual iPhone iframe393×852, input states, keyboard, signup/returning-member paths, dimensions, and narrow preview widths. Screenshots/results live beside that script. This validates the used controls; it is not a claim of full-library pixel parity.
