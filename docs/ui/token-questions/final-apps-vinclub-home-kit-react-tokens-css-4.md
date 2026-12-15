# VinClub home kit token questions

Two legacy colours are used in different roles and cannot safely alias one role-specific colour token without changing consumers outside this packet's permitted files:

- `--vsp-v15-material-b8f16102` (`rgba(255, 255, 255, .24)`) is both a background gradient stop and an inset shadow highlight in `apps/vinclub/home-kit/react/styles/utilities/visuals.css` and its shared React counterpart. Split the consumers into background and border tokens before replacing the alias.
- `--vsp-v15-material-e2c489` (`#e2c489`) is used for text, border and background in `packages/design-system/src/react-dom/styles/wallet-layouts/wallet-layouts.css`. Split its consumers by role before replacing the alias.

Both declarations retain their original values until those consumers can be edited. The theme file alone cannot express different role tokens for the same variable.
