# IconButton

Use when: one glyph conveys a navigation or compact action.
Do not use when: the action needs a visible text label; use Button or TextButton.
Always supply label. Existing prototype strokeWidth/children/Button HTML props remain supported. Prototype circle artwork differs from the standalone DLS control and is preserved.

Implementation: `icon-button.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

Wallet navigation uses `WalletIconButton` from `wallet-icon-button.tsx`. It uses the secondary Button surface to retain the active brand’s corner treatment, typography and pressed state. Its glyph and accessible label use the same icon, shape, tone and size inputs.

Use `SurfaceIconButton` for a native header that supplies existing glyph artwork. Set an accessible name and use `appearance` and `glyphSize` to keep the touch target independent from its icon. Use `surface` for the filled circular action.

SurfaceIconButton appearance `history-back` retains the wallet toolbar back target and its original chevron artwork. The component sizes the glyph and exposes the foreground role to the host palette.
