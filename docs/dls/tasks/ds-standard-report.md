# DLS standard report

Scope: design system only. Components are processed in the task order; each done row passed publishing, ontology, `ds:check`, 12/12 architecture checks, targeted pixels for active playbook pages, and the full 58-page pixel gate (`IDENTICAL`). No app, adapter, gate, or baseline edits; local commits only.

| Component | Status | Exception tokens added | Batch tokens still shared (to rename) | Blocker |
|---|---|---|---|---|
| button | done | x-button-opacity-hidden, x-button-opacity-visible, x-button-pulse-opacity-start, x-button-pulse-opacity-end, x-button-reduced-glow-opacity, x-button-reduced-pulse-opacity, x-button-pulse-scale-start, x-button-pulse-scale-end, x-button-spin-turn | — | — |
| text-button | done | x-text-button-active-opacity | — | — |

| dialog | done | x-dialog-overlay-blur, x-dialog-image-height, x-dialog-icon-size, x-dialog-block-inset | size-surface-*, type-surface-*, space-surface-amount-inset remain shared by other components (to rename) | — |
| sheet | done | x-sheet-maximum-width, x-sheet-close-icon, x-sheet-close-opacity, x-sheet-close-hover-opacity, x-sheet-hidden-label, x-sheet-enter-duration, x-sheet-exit-duration, x-sheet-fade-duration, x-sheet-animation-easing, x-sheet-stroke, x-sheet-edge-width, x-sheet-hidden-opacity | color-component-surface-ring, color-component-surface-muted and shared surface utilities (to rename) | —; shared dialog elevation has an edge-state override: the shipped sheet uses a different two-layer shadow. Targeted sheet page contains notes; sidebar has no playbook page. |
