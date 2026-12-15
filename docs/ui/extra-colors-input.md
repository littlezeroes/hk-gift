# Màu có vai trò nhưng chưa có token (input cho nhóm color.extra)

199 chỗ, 122 cặp (vai trò, giá trị).

## foreground var(--vp-palette-grey-0) (20)
- lý do: nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white
- app/(vinpay)/globals.css:646 — `--card-accent-foreground: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1177 — `--brand-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:525 — `--primary-foreground: var(--vp-palette-grey-0);   /* FG.Inverse */`
- app/(core)/globals.css:545 — `--danger-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:548 — `--success-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:554 — `--info-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:585 — `--sidebar-primary-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:600 — `--brand-foreground:    var(--vp-palette-grey-0);  /* FG.White */`
- app/(core)/globals.css:739 — `--accent-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:744 — `--danger-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:753 — `--info-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:771 — `--card-accent-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:782 — `--sidebar-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:786 — `--sidebar-accent-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:883 — `--primary-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:894 — `--danger-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:896 — `--success-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:900 — `--info-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:925 — `--sidebar-primary-foreground: var(--vp-palette-grey-0);`
- app/(core)/globals.css:939 — `--brand-foreground:    var(--vp-palette-grey-0);`

## foreground var(--vp-palette-grey-1000) (11)
- lý do: nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native
- app/(vinpay)/globals.css:530 — `--card-accent-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:540 — `--accent-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:551 — `--warning-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:572 — `--card-accent-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:583 — `--sidebar-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:587 — `--sidebar-accent-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:726 — `--primary-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:747 — `--success-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:750 — `--warning-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:784 — `--sidebar-primary-foreground: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:799 — `--brand-foreground:    var(--vp-palette-grey-1000);`

## background var(--vp-palette-grey-0) (11)
- lý do: nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated
- app/(vinpay)/globals.css:1041 — `--background-muted: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1089 — `--op-surface: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1101 — `--background-muted: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1115 — `--background-muted: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1163 — `--background: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1172 — `--background: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1200 — `--background: var(--vp-palette-grey-0);`
- app/(vinpay)/globals.css:1201 — `--background-muted: var(--vp-palette-grey-0);`
- app/(core)/globals.css:643 — `--surface-white: var(--vp-palette-grey-0);`
- app/(core)/globals.css:822 — `--surface-white: var(--vp-palette-grey-0);`
- app/(core)/globals.css:980 — `--surface-white: var(--vp-palette-grey-0);`

## foreground var(--vp-palette-gsm-grey-100) (6)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:740 — `--card-accent-foreground: var(--vp-palette-gsm-grey-100);`
- app/(core)/globals.css:890 — `--accent-foreground: var(--vp-palette-gsm-grey-100);`
- app/(core)/globals.css:898 — `--warning-foreground: var(--vp-palette-gsm-grey-100);`
- app/(core)/globals.css:914 — `--card-accent-foreground: var(--vp-palette-gsm-grey-100);`
- app/(core)/globals.css:923 — `--sidebar-foreground: var(--vp-palette-gsm-grey-100);`
- app/(core)/globals.css:927 — `--sidebar-accent-foreground: var(--vp-palette-gsm-grey-100);`

## border #ffffff59 (4)
- lý do: không có token border nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:198 — `--vsp-dls-color-border-glass: #ffffff59;`
- app/(vinclub)/vsp-tokens.css:33 — `--border-glass: #ffffff59;`
- app/(vinclub)/vsp-tokens.css:45 — `--border-glass: #ffffff59;`
- app/(vinclub)/vsp-tokens.css:57 — `--border-glass: #ffffff59;`

## background var(--vp-palette-ui-foundation-btn-secondary-bg) (4)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:579 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-btn-secondary-bg); /* Component.Background.Secondary-btn */`
- app/(core)/globals.css:645 — `--overlay-btn: var(--vp-palette-ui-foundation-btn-secondary-bg);`
- app/(core)/globals.css:920 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-btn-secondary-bg);`
- app/(core)/globals.css:982 — `--overlay-btn: var(--vp-palette-ui-foundation-btn-secondary-bg);`

## background var(--vp-palette-grey-1000) (3)
- lý do: nhiều token cùng vai trò background cùng giá trị: vp-color-background-contextual-inverse, vp-color-background-contextual-black, vp-color-background-contextual-overlay-strong
- app/(core)/globals.css:644 — `--surface-black: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:823 — `--surface-black: var(--vp-palette-grey-1000);`
- app/(core)/globals.css:981 — `--surface-black: var(--vp-palette-grey-1000);`

## border var(--vp-palette-ui-foundation-border-glass) (3)
- lý do: không có token border nào cùng giá trị
- app/(core)/globals.css:680 — `--border-glass: var(--vp-palette-ui-foundation-border-glass);`
- app/(core)/globals.css:859 — `--border-glass: var(--vp-palette-ui-foundation-border-glass);`
- app/(core)/globals.css:1017 — `--border-glass: var(--vp-palette-ui-foundation-border-glass);`

## border var(--vp-palette-gsm-cyan-500) (3)
- lý do: có token cùng giá trị nhưng khác vai trò (border): vp-color-component-vinclub-partner-accent-greensm
- app/(core)/globals.css:907 — `--ring: var(--vp-palette-gsm-cyan-500);`
- app/(core)/globals.css:929 — `--sidebar-ring: var(--vp-palette-gsm-cyan-500);`
- app/(core)/globals.css:947 — `--border-brand:        var(--vp-palette-gsm-cyan-500);`

## background #ffffff (2)
- lý do: nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated
- apps/vinclub/dls/react/tokens.css:123 — `--vsp-dls-color-background-surface-primrary-evaluated: #ffffff;`
- apps/vinclub/dls/react/tokens.css:190 — `--vsp-dls-color-component-background-masker-bot: #ffffff;`

## background var(--vp-palette-rose-50) (2)
- lý do: có token cùng giá trị nhưng khác vai trò (background): vp-color-decor-background-rose-subtle, vp-color-component-sonner-error-surface
- app/(vinpay)/globals.css:529 — `--card-accent: var(--vp-palette-rose-50);          /* Rose.50 */`
- app/(core)/globals.css:571 — `--card-accent: var(--vp-palette-rose-50);          /* Rose.50 */`

## background var(--vp-palette-ui-foundation-card-accent) (2)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:645 — `--card-accent: var(--vp-palette-ui-foundation-card-accent);          /* Dark rose */`
- app/(core)/globals.css:770 — `--card-accent: var(--vp-palette-ui-foundation-card-accent);          /* Dark rose */`

## background var(--vp-palette-gsm-cyan-25) (2)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:739 — `--card-accent: var(--vp-palette-gsm-cyan-25);`
- app/(core)/globals.css:913 — `--card-accent: var(--vp-palette-gsm-cyan-25);`

## border var(--vp-palette-ui-foundation-btn-border-color) (2)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:790 — `--btn-border-color:     var(--vp-palette-ui-foundation-btn-border-color);`
- app/(core)/globals.css:964 — `--btn-border-color:     var(--vp-palette-ui-foundation-btn-border-color);`

## background var(--vp-palette-gsm-grey-0) (2)
- lý do: có token cùng giá trị nhưng khác vai trò (background): vp-color-component-earn-dashboard-nav-fade, vp-color-button-outlined-disabled-background
- app/(vinpay)/globals.css:918 — `--reserve-disabled-bg: var(--vp-palette-gsm-grey-0);`
- app/(core)/globals.css:1216 — `--reserve-disabled-bg: var(--vp-palette-gsm-grey-0);`

## background var(--vp-palette-ui-foundation-earn-chart-bg) (2)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:935 — `--earn-chart-bg: var(--vp-palette-ui-foundation-earn-chart-bg);`
- app/(core)/globals.css:1233 — `--earn-chart-bg: var(--vp-palette-ui-foundation-earn-chart-bg);`

## border var(--vp-palette-ui-foundation-border) (2)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:1000 — `--border: var(--vp-palette-ui-foundation-border);`
- app/(vinpay)/globals.css:1001 — `--border-border: var(--vp-palette-ui-foundation-border);`

## foreground var(--vp-palette-ui-foundation-foreground-2) (2)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1042 — `--foreground: var(--vp-palette-ui-foundation-foreground-2);`
- app/(vinpay)/globals.css:1047 — `--brand-foreground: var(--vp-palette-ui-foundation-foreground-2);`

## border var(--vp-palette-ui-foundation-border-2) (2)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:1051 — `--border: var(--vp-palette-ui-foundation-border-2);`
- app/(vinpay)/globals.css:1052 — `--border-border: var(--vp-palette-ui-foundation-border-2);`

## foreground var(--vp-palette-ui-foundation-brand-foreground-2) (2)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1104 — `--brand-foreground: var(--vp-palette-ui-foundation-brand-foreground-2);`
- app/(vinpay)/globals.css:1105 — `--foreground: var(--vp-palette-ui-foundation-brand-foreground-2);`

## foreground var(--vp-palette-ui-foundation-brand-foreground-4) (2)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1140 — `--brand-foreground: var(--vp-palette-ui-foundation-brand-foreground-4);`
- app/(vinpay)/globals.css:1141 — `--foreground: var(--vp-palette-ui-foundation-brand-foreground-4);`

## foreground var(--vp-palette-ui-foundation-foreground-5) (2)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1202 — `--foreground: var(--vp-palette-ui-foundation-foreground-5);`
- app/(vinpay)/globals.css:1207 — `--brand-foreground: var(--vp-palette-ui-foundation-foreground-5);`

## background var(--vp-palette-ui-foundation-background-muted-3) (2)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1258 — `--background-muted: var(--vp-palette-ui-foundation-background-muted-3);`
- app/(vinpay)/globals.css:1266 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-background-muted-3);`

## background var(--vp-palette-overlay-grey-60) (2)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:575 — `--overlay: var(--vp-palette-overlay-grey-60);`
- app/(core)/globals.css:916 — `--overlay: var(--vp-palette-overlay-grey-60);`

## border var(--vp-palette-grey-950) (2)
- lý do: có token cùng giá trị nhưng khác vai trò (border): vp-color-background-inverse-strong-pressed, vp-color-border-inverse-strong, vp-color-component-surface-action-pressed
- app/(core)/globals.css:608 — `--border-brand:        var(--vp-palette-grey-950);  /* Grey.950 */`
- app/(core)/globals.css:807 — `--border-brand:        var(--vp-palette-grey-950);  /* Grey.950 */`

## background var(--vp-palette-ui-foundation-overlay-evaluated) (2)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:613 — `--overlay-evaluated:   var(--vp-palette-ui-foundation-overlay-evaluated);`
- app/(core)/globals.css:952 — `--overlay-evaluated:   var(--vp-palette-ui-foundation-overlay-evaluated);`

## background var(--vp-palette-ui-foundation-overlay-strong) (2)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:678 — `--overlay-strong: var(--vp-palette-ui-foundation-overlay-strong);`
- app/(core)/globals.css:1015 — `--overlay-strong: var(--vp-palette-ui-foundation-overlay-strong);`

## border var(--vp-palette-grey-0) (2)
- lý do: nhiều token cùng vai trò border cùng giá trị: vp-color-border-on-surface, vp-color-border-glass, vp-color-border-absolute-white
- app/(core)/globals.css:762 — `--ring: var(--vp-palette-grey-0);`
- app/(core)/globals.css:788 — `--sidebar-ring: var(--vp-palette-grey-0);`

## background var(--vp-palette-ui-foundation-btn-secondary-bg-2) (2)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:778 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-btn-secondary-bg-2); /* Component.Background.Secondary-btn dark */`
- app/(core)/globals.css:824 — `--overlay-btn: var(--vp-palette-ui-foundation-btn-secondary-bg-2);`

## border var(--vp-palette-ui-foundation-pin-border) (2)
- lý do: có token cùng giá trị nhưng khác vai trò (border): vp-color-component-reference-cashapp-back-shadow
- app/(core)/globals.css:1069 — `--pin-border: var(--vp-palette-ui-foundation-pin-border);`
- app/(vinclub)/globals.css:495 — `--outline-subtle:    var(--vp-palette-ui-foundation-pin-border);   /* hairline divider, card border at rest */`

## foreground #080808 (1)
- lý do: nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-primary, vp-color-foreground-inverse-strong, vp-color-foreground-black, vp-color-foreground-native
- apps/vinclub/dls/react/tokens.css:96 — `--foreground: #080808;`

## background #fff (1)
- lý do: nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-primary, vp-color-background-surface-primary-elevated, vp-color-background-contextual-white, vp-color-background-contextual-overlay-evaluated
- apps/vinclub/dls/react/tokens.css:98 — `--background: #fff;`

## background #0a0a0a0d (1)
- lý do: không có token background nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:103 — `--btn-secondary-bg: #0a0a0a0d;`

## foreground #737373 (1)
- lý do: nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-tertiary, vp-color-foreground-placeholder, vp-color-foreground-hint
- apps/vinclub/dls/react/tokens.css:106 — `--muted-foreground: #737373;`

## background #ecfeff (1)
- lý do: nhiều token cùng vai trò background cùng giá trị: vp-color-decor-background-cyan-subtle, vp-color-decor-background-blue-subtle-2
- apps/vinclub/dls/react/tokens.css:181 — `--vsp-dls-color-decor-background-blue-subtle2: #ecfeff;`

## background #ffffff00 (1)
- lý do: không có token background nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:189 — `--vsp-dls-color-component-background-masker-top: #ffffff00;`

## foreground #101010 (1)
- lý do: có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-reference-revolut-preview-canvas, vp-color-component-vinclub-appearance-noir-sheet, vp-color-component-vinclub-layout-preview-dial-surface
- apps/vinclub/dls/react/tokens.css:1143 — `--vsp-v15-tier-ink-101010: #101010;`

## foreground #141313 (1)
- lý do: không có token foreground nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:1144 — `--vsp-v15-tier-ink-141313: #141313;`

## foreground #181717 (1)
- lý do: không có token foreground nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:1145 — `--vsp-v15-tier-ink-181717: #181717;`

## foreground #ffffff (1)
- lý do: nhiều token cùng vai trò foreground cùng giá trị: vp-color-foreground-inverse, vp-color-foreground-white
- apps/vinclub/dls/react/tokens.css:1307 — `--vsp-v15-profile-icon-ffffff: #FFFFFF;`

## foreground #e8f0f5 (1)
- lý do: không có token foreground nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:1308 — `--vsp-v15-profile-icon-e8f0f5: #E8F0F5;`

## foreground #cfdee8 (1)
- lý do: không có token foreground nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:1309 — `--vsp-v15-profile-icon-cfdee8: #CFDEE8;`

## foreground #f0f7ff (1)
- lý do: không có token foreground nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:1310 — `--vsp-v15-profile-icon-f0f7ff: #F0F7FF;`

## foreground #e3eff8 (1)
- lý do: không có token foreground nào cùng giá trị
- apps/vinclub/dls/react/tokens.css:1311 — `--vsp-v15-profile-icon-e3eff8: #E3EFF8;`

## background var(--vp-palette-ui-foundation-background) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:989 — `--background: var(--vp-palette-ui-foundation-background);`

## background var(--vp-palette-ui-foundation-background-muted) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:990 — `--background-muted: var(--vp-palette-ui-foundation-background-muted);`

## foreground var(--vp-palette-ui-foundation-foreground) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:992 — `--foreground: var(--vp-palette-ui-foundation-foreground);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:993 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary);`

## foreground var(--vp-palette-ui-foundation-foreground-tertiary) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:994 — `--foreground-tertiary: var(--vp-palette-ui-foundation-foreground-tertiary);`

## foreground var(--vp-palette-ui-foundation-foreground-brand) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:996 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand);`

## foreground var(--vp-palette-ui-foundation-brand-foreground) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:997 — `--brand-foreground: var(--vp-palette-ui-foundation-brand-foreground);`

## background var(--vp-palette-ui-foundation-secondary) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:998 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-secondary);`

## border var(--vp-palette-ui-foundation-foreground-brand) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:1002 — `--ring: var(--vp-palette-ui-foundation-foreground-brand);`

## background var(--vp-palette-ui-foundation-disabled-bg) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1003 — `--disabled-bg: var(--vp-palette-ui-foundation-disabled-bg);`

## foreground var(--vp-palette-ui-foundation-disabled-fg) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1004 — `--disabled-fg: var(--vp-palette-ui-foundation-disabled-fg);`

## foreground var(--vp-palette-ui-foundation-foreground-success) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1006 — `--foreground-success: var(--vp-palette-ui-foundation-foreground-success);`

## foreground var(--vp-palette-ui-foundation-brand-secondary) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1008 — `--foreground-warning: var(--vp-palette-ui-foundation-brand-secondary);`

## foreground var(--vp-palette-ui-foundation-nl-ink) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1013 — `--nl-ink: var(--vp-palette-ui-foundation-nl-ink);`

## background var(--vp-palette-wallet-receipt-paper) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (background): vp-color-component-wallet-receipt-paper
- app/(vinpay)/globals.css:1040 — `--background: var(--vp-palette-wallet-receipt-paper);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-2) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1043 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-2);`

## foreground var(--vp-palette-ui-foundation-foreground-tertiary-2) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1044 — `--foreground-tertiary: var(--vp-palette-ui-foundation-foreground-tertiary-2);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-2) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1048 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-2);`

## background var(--vp-palette-ui-foundation-secondary-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1050 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-secondary-2);`

## border var(--vp-palette-ui-foundation-ring) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:1053 — `--ring: var(--vp-palette-ui-foundation-ring);`

## background var(--vp-palette-ui-foundation-disabled-bg-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1054 — `--disabled-bg: var(--vp-palette-ui-foundation-disabled-bg-2);`

## foreground var(--vp-palette-ui-foundation-disabled-fg-2) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1055 — `--disabled-fg: var(--vp-palette-ui-foundation-disabled-fg-2);`

## foreground var(--vp-palette-ui-foundation-foreground-success-2) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1056 — `--foreground-success: var(--vp-palette-ui-foundation-foreground-success-2);`

## foreground var(--vp-palette-ui-foundation-foreground-warning) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1059 — `--foreground-warning: var(--vp-palette-ui-foundation-foreground-warning);`

## background var(--vp-palette-ui-foundation-background-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1100 — `--background: var(--vp-palette-ui-foundation-background-2);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-3) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1106 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-3);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-3) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1107 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-3);`

## background var(--vp-palette-ui-foundation-background-3) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1114 — `--background: var(--vp-palette-ui-foundation-background-3);`

## foreground var(--vp-palette-ui-foundation-brand-foreground-3) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1118 — `--brand-foreground: var(--vp-palette-ui-foundation-brand-foreground-3);`

## foreground var(--vp-palette-ui-foundation-foreground-3) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1119 — `--foreground: var(--vp-palette-ui-foundation-foreground-3);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-4) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1120 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-4);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-4) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1121 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-4);`

## background var(--vp-palette-ui-foundation-background-4) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1136 — `--background: var(--vp-palette-ui-foundation-background-4);`

## background var(--vp-palette-ui-foundation-background-muted-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1137 — `--background-muted: var(--vp-palette-ui-foundation-background-muted-2);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-5) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1142 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-5);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-5) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1143 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-5);`

## background var(--vp-palette-grey-50) (1)
- lý do: nhiều token cùng vai trò background cùng giá trị: vp-color-background-surface-sub-primary, vp-color-background-contextual-brand-subtle-alt
- app/(vinpay)/globals.css:1161 — `--kr-panel: var(--vp-palette-grey-50);`

## foreground var(--vp-palette-grey-900) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-preview-device-frame, vp-color-component-vinclub-preview-reset-ink
- app/(vinpay)/globals.css:1165 — `--foreground: var(--vp-palette-grey-900);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-6) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-blocks-wu-rule-edge-neutral
- app/(vinpay)/globals.css:1166 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-6);`

## foreground var(--vp-palette-ui-foundation-foreground-4) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1174 — `--foreground: var(--vp-palette-ui-foundation-foreground-4);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-7) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1175 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-7);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-6) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1178 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-6);`

## foreground var(--vp-palette-ui-foundation-dk-lock-icon) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1184 — `--dk-lock-icon: var(--vp-palette-ui-foundation-dk-lock-icon);`

## border var(--vp-palette-ui-foundation-dk-ring) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:1190 — `--dk-ring: var(--vp-palette-ui-foundation-dk-ring);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-8) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1203 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-8);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-7) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1208 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-7);`

## background var(--vp-palette-ui-foundation-secondary-5) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1209 — `--btn-secondary-bg: var(--vp-palette-ui-foundation-secondary-5);`

## border var(--vp-palette-ui-foundation-ring-2) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/globals.css:1214 — `--ring: var(--vp-palette-ui-foundation-ring-2);`

## background var(--vp-palette-ui-foundation-overlay-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1215 — `--overlay: var(--vp-palette-ui-foundation-overlay-2);`

## background var(--vp-palette-ui-foundation-disabled-bg-3) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1216 — `--disabled-bg: var(--vp-palette-ui-foundation-disabled-bg-3);`

## foreground var(--vp-palette-ui-foundation-disabled-fg-3) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1217 — `--disabled-fg: var(--vp-palette-ui-foundation-disabled-fg-3);`

## foreground var(--vp-palette-ui-foundation-home-hero-ink) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1246 — `--ct-home-hero-ink: var(--vp-palette-ui-foundation-home-hero-ink);`

## background var(--vp-palette-ui-foundation-background-5) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1257 — `--background: var(--vp-palette-ui-foundation-background-5);`

## foreground var(--vp-palette-ui-foundation-foreground-6) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1259 — `--foreground: var(--vp-palette-ui-foundation-foreground-6);`

## foreground var(--vp-palette-ui-foundation-foreground-secondary-9) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1260 — `--foreground-secondary: var(--vp-palette-ui-foundation-foreground-secondary-9);`

## foreground var(--vp-palette-ui-foundation-brand-foreground-5) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1264 — `--brand-foreground: var(--vp-palette-ui-foundation-brand-foreground-5);`

## foreground var(--vp-palette-ui-foundation-foreground-brand-8) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1265 — `--foreground-brand: var(--vp-palette-ui-foundation-foreground-brand-8);`

## foreground var(--vp-palette-ui-foundation-ink) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/globals.css:1290 — `--aw-ink: var(--vp-palette-ui-foundation-ink);`

## background var(--vp-palette-ui-foundation-panel) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1299 — `--aw-panel: var(--vp-palette-ui-foundation-panel);`

## background var(--vp-palette-ui-foundation-panel-soft) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1300 — `--aw-panel-soft: var(--vp-palette-ui-foundation-panel-soft);`

## background var(--vp-palette-ui-foundation-ty-panel) (1)
- lý do: không có token background nào cùng giá trị
- app/(vinpay)/globals.css:1313 — `--ty-panel: var(--vp-palette-ui-foundation-ty-panel);`

## background var(--vp-palette-ui-foundation-overlay) (1)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:774 — `--overlay: var(--vp-palette-ui-foundation-overlay);`

## border var(--vp-palette-grey-800) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (border): vp-color-foreground-secondary, vp-color-background-contextual-overlay, vp-color-component-background-toast
- app/(core)/globals.css:787 — `--sidebar-border: var(--vp-palette-grey-800);`

## background var(--vp-palette-ui-foundation-overlay-evaluated-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:812 — `--overlay-evaluated:   var(--vp-palette-ui-foundation-overlay-evaluated-2);`

## background var(--vp-palette-ui-foundation-overlay-strong-2) (1)
- lý do: không có token background nào cùng giá trị
- app/(core)/globals.css:857 — `--overlay-strong: var(--vp-palette-ui-foundation-overlay-strong-2);`

## border var(--vp-palette-gsm-grey-75) (1)
- lý do: không có token border nào cùng giá trị
- app/(core)/globals.css:928 — `--sidebar-border: var(--vp-palette-gsm-grey-75);`

## background var(--vp-palette-earn-dashboard-btn-bg) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (background): vp-color-component-earn-dashboard-btn-bg
- app/(core)/globals.css:1068 — `--pin-empty-bg: var(--vp-palette-earn-dashboard-btn-bg);`

## border var(--vp-palette-ui-foundation-outline-base) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinclub)/globals.css:496 — `--outline-base:      var(--vp-palette-ui-foundation-outline-base);   /* default outline */`

## border var(--vp-palette-ui-foundation-outline-strong) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (border): vp-color-component-driver-back-swipe-shadow
- app/(vinclub)/globals.css:497 — `--outline-strong:    var(--vp-palette-ui-foundation-outline-strong);   /* visible separator */`

## border var(--vp-palette-ui-foundation-outline-subtle) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinclub)/globals.css:609 — `--outline-subtle:    var(--vp-palette-ui-foundation-outline-subtle);`

## border var(--vp-palette-ui-foundation-btn-secondary-bg-2) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinclub)/globals.css:610 — `--outline-base:      var(--vp-palette-ui-foundation-btn-secondary-bg-2);`

## border var(--vp-palette-ui-foundation-glass) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinclub)/globals.css:611 — `--outline-strong:    var(--vp-palette-ui-foundation-glass);`

## foreground var(--vp-palette-vinclub-layout-preview-selected-surface) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-layout-preview-selected-surface
- app/(vinpay)/vinclub/theme.css:13 — `--foreground-brand: var(--vp-palette-vinclub-layout-preview-selected-surface);`

## border var(--vp-palette-vinclub-theme-brand-secondary) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/vinclub/theme.css:23 — `--border-brand: var(--vp-palette-vinclub-theme-brand-secondary);`

## border var(--vp-palette-vinclub-layout-preview-selected-surface) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (border): vp-color-component-vinclub-layout-preview-selected-surface
- app/(vinpay)/vinclub/theme.css:25 — `--ring: var(--vp-palette-vinclub-layout-preview-selected-surface);`

## foreground var(--vp-palette-vinclub-layout-preview-ink) (1)
- lý do: có token cùng giá trị nhưng khác vai trò (foreground): vp-color-component-vinclub-layout-preview-ink, vp-color-component-vinclub-ui-promo-tag-surface-stone, vp-color-component-vinclub-ui-fan-shadow-stone
- app/(vinpay)/vinclub/theme.css:60 — `--brand-foreground: var(--vp-palette-vinclub-layout-preview-ink);`

## foreground var(--vp-palette-vinclub-theme-gold-light) (1)
- lý do: không có token foreground nào cùng giá trị
- app/(vinpay)/vinclub/theme.css:61 — `--foreground-brand: var(--vp-palette-vinclub-theme-gold-light);`

## border var(--vp-palette-vinclub-theme-gold-light) (1)
- lý do: không có token border nào cùng giá trị
- app/(vinpay)/vinclub/theme.css:65 — `--ring: var(--vp-palette-vinclub-theme-gold-light);`
