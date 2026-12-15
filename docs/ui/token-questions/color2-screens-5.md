# color2-screens-5 — unresolved gradient stops

`app/(vinpay)/ui-templates/sumeria/vsp/leather-wallet.css` defines two wallet balance card material gradients:

- `.lw[data-card=light]`: `--vp-palette-vinclub-wallet-iteration-balance-bg-stop-1`, `--vp-palette-vinclub-wallet-iteration-balance-bg-stop-2`, and `--vp-palette-vinclub-wallet-iteration-balance-bg-stop-3`.
- `.lw[data-card=noir]`: `--vp-palette-vinclub-wallet-iteration-balance-bg-stop-1-2`, `--vp-palette-playbook-ink`, and `--vp-palette-vinclub-wallet-iteration-balance-bg-stop-3-2`.

These are individual stops in decorative card material, with no evidenced distinct semantic purpose for each stop. They remain unchanged pending a design decision; naming them by position or colour would not establish a role.
