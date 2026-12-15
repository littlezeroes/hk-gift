# Global search motion — corrected scope

Target: /vinclub-home/directions-20, existing Home AI card.
Reference: https://60fps.design/shots/google-ai-mode-search-morph-interaction

The earlier four-app assistant UI was removed. This implementation animates only the existing search entry → global search surface → original entry. The real search form translates from the trigger rectangle while a clip-path reveals the modal; text is not scaled. Header and suggestions enter after the surface opens. Closing and Escape reverse the transition. Reduced motion skips the morph.

Existing VinClub sample content/flow is reused; no model or voice integration. The reference's dark theme is adapted to the current light VinClub surface. This is a web recreation of the interaction, not extracted native source or a claim to have cloned121 AI shots.

Checks: request/result path and close work; no four-app selector remains; browser screenshots under output/ai60/global-search-*.png. Focus and overflow checked at320/390/430. Whole-project TypeScript has unrelated pre-existing errors; changed-file diagnostics checked separately.
