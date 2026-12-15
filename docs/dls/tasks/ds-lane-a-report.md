# DS lane A report

| Component | Status | Exception tokens added | Batch tokens still shared (to rename) | Blocker |
|---|---|---|---|---|
| icon-button | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| checkbox | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| radio | reverted | None | None | Targeted pixel gate changed 1 px at selected dot (422,102) on three attempts, including restored SVG dimension attributes; source checks and 12/12 passed. |
| toggle | done | hidden, visible, disabled-off, disabled-on | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. funding-summary has no side-menu page. |
| chip | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| badge | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| label | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| avatar | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| divider | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. payment-parts has no side-menu page. |
| skeleton | done | pulse-dim, visible | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. payment-parts/sidebar have no side-menu pages. |
| tooltip | done | hidden, visible, enter-scale | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. sidebar has no side-menu page. |
| clear-icon | done | None | None | None; 12/12, source gates pass, targeted dependents and full 58-page playbook IDENTICAL. |
| slot-popup | done | None | size-surface-dialog-icon (shared with Dialog/surfaces; to rename) | None; 12/12, source gates pass, no side-menu page, full 58-page playbook IDENTICAL. |
| header | done | battery-cap-opacity | None; ui/header.css typography rules retained as shared publisher/parity-fixture inputs | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. New type-header-status-time role recorded in decisions. Other dependents have no side-menu page. |
| tab | done | alternate-inset, compact-padding, notification-size | size-inputs-control, size-inputs-focus-stroke (shared; to rename) | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. |
| fixed-bottom | done | None | None | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. Direct actions retain their props, keys, refs and slots. |
| keyboard | done | pressed-opacity | size-inputs-key, size-inputs-key-caption, size-inputs-stroke, size-inputs-focus-halo, size-inputs-focus-stroke (shared; to rename) | None; 12/12, source gates pass, targeted and full 58-page playbook IDENTICAL. Keyboard now owns its renderer; canonical named KeypadIOS export retained (function identity is no longer shared). Compared both renderers: 12 cells, 11 keys, digit/delete callbacks, focus prevention, custom delete icon all match. |
