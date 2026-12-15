# Lane C · DS standard report

Each done row passed token publishing, ontology generation, `ds:check`, architecture 12/12, focused playbook comparison where a page exists, and the full 58-page comparison (`IDENTICAL`), using `PORT=3373`. Commits are local only.

| Component | done / reverted | Exception tokens added | Batch tokens still shared (to rename) | Blocker |
|---|---|---|---|---|
| pagination | done | None | size-surface-grabber-height, size-surface-key-inset, size-surface-focus-stroke, color-component-surface-ring, motion-surface-tab-duration | None |
| top-nav-bar | done | None | None | None |
| button-group | done | None | None (measurement reads type-title-m) | None |
| glass-bar | reverted | None retained | Existing glass material and surface tokens retained | Automated gates and pixels passed the attempted migration, but source review failed token-only material and runtime lens ownership. Reverted; original CSS module and unique lens behavior retained. |
| uploader | done | tile-size, remove-size, upload-icon-size | size-product-stroke, size-product-focus-stroke, size-product-motion-distance, space-surface-inline-inset | None |
| feedback-state | done | block-inset, screen-inset, screen-gap, text-gap, visual-stroke | size-surface-feedback-icon, size-surface-feedback-illustration, size-surface-empty-visual | None |
| toast-bar | done | None | space-surface-inline-inset, radius-surface-corner-small, size-surface-stroke, color-component-surface-ring | None |
| inform-message | done | None | space-surface-inline-inset | None |
| empty-visual | done | None | size-surface-empty-visual | None |
| dialog | reverted | None retained | Existing surface shadow, dialog and typography tokens retained | Three rejected representations: spec property array (schema requires string), shadow primitive array (Invalid shadow color), composite CSS shadow primitive (Invalid value). Existing two-layer shadow cannot become one contract token with the current publisher; scripts are out of scope. |
| bottom-sheet | done | maximum-height | size-surface-stroke, size-surface-dialog-icon, size-surface-grabber-height, size-surface-home-area | None; runtime layer 75 verified on overlay and panel |
| sheet | reverted | None retained | Existing surface shadow and motion tokens retained | Three rejected representations of the existing two-layer shadow: contract token array, primitive shadow array, primitive composite CSS string. Same schema/publisher limitation as Dialog; no script or UI changes retained. |
| terms | done | None | None | None |
| item-list | done | press-duration | radius-surface-corner-small, size-surface-stroke, size-surface-focus-stroke, color-component-surface-ring | None |
| section | done | None | size-surface-stroke | None |
| card | done | None | size-surface-stroke | None |
| image-frame | done | pulse-opacity, loading-opacity, loaded-opacity (number.0-5 primitive added) | None; pulse uses existing motion-skeleton roles | None; caller rounded-28 precedence verified by pixel gate |
