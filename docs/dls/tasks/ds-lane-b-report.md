# Lane B · DS standard report

All playbook captures use `PORT=3372`; commits remain local.

| Component | Done / reverted | Exception tokens added | Batch tokens still shared (to rename) | Blocker |
|---|---|---|---|---|
| input | done · 12/12; ds:check passes; focused input and full 58 pages IDENTICAL | control, stroke, focus-stroke, focus-halo, file-height, disabled-opacity, transparent | Shared utility rules retained after consumer search; batch tokens used by remaining controls are to rename | — |
| otp-phone | done · 12/12; ds:check passes; focused otp-phone and full 58 pages IDENTICAL | none | none | — |
| text-field | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | field-height, stroke | no owned batch tokens remain; shared batch rules untouched | — |
| special-text-field | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | caret-width, typing-caret-height, empty-caret-height, caret-overlap, row-height, currency-spacer, hint-opacity, fit | none; unused dedicated batch file removed | — |
| text-area | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | min-height, stroke | shared utility rules retained after consumer search; remaining batch tokens to rename | — |
| search-bar | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | focus-stroke, input-opacity | shared utility rules retained after consumer search; remaining batch tokens to rename | Fixed host-composition text color priority on second pixel attempt; no remaining blocker |
| dropdown | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-dropdown-field-height, x-dropdown-stroke, x-dropdown-menu-height, x-dropdown-shadow-offset, x-dropdown-shadow-blur, x-dropdown-shadow-spread, x-dropdown-shadow-secondary-offset, x-dropdown-shadow-secondary-blur, x-dropdown-hidden, x-dropdown-visible | none in owned CSS; shared batch rules retained where other consumers remain | — |
| date-field | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-date-field-field-height, x-date-field-stroke | none in owned CSS; shared batch rules retained where other consumers remain | — |
| date-wheel | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-date-wheel-track-position | none in owned CSS | — |
| pin-input | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-pin-input-width, x-pin-input-height, x-pin-input-stroke | none in owned CSS; shared batch rules retained where other consumers remain | Complete shipped typography role recorded in DS-20261124-B01; no blocker |
| otp-input | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-otp-input-stroke, x-otp-input-disabled-opacity, x-otp-input-hidden-opacity | none in owned CSS | — |
| keypad-ios | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-keypad-ios-key-height, x-keypad-ios-letter-height, x-keypad-ios-stroke, x-keypad-ios-shadow-blur, x-keypad-ios-shadow-small-blur, x-keypad-ios-pressed-opacity | none in owned CSS; shared batch rules retained where other consumers remain | — |
| select-box | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-select-box-width, x-select-box-stroke, x-select-box-focus-stroke | none in owned CSS; shared batch rules retained where other consumers remain | — |
| stepper | done · 12/12; ds:check passes; focused and full 58 pages IDENTICAL | x-stepper-marker-size, x-stepper-connector-inset, x-stepper-stroke, x-stepper-numbers-width, x-stepper-check-size, x-stepper-check-stroke | none in owned CSS; shared batch rules retained where other consumers remain | — |
