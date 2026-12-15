# Token questions: utilities 2

- vpoint-payment.css:3 `--color-yellow-200` — VPoint wallet action foreground — no semantic token specifies the VPoint-specific colour on this wallet artwork.
- vpoint-payment.css:4 `color-mix(... --vinclub-primary-gold 10% ...)` — VPoint payment hint background — no semantic token specifies a VPoint-specific gold tint independent of the active brand.
- vpoint-payment.css:6 `color-mix(... --vinclub-primary-gold 18% ...)` — guide symbol background — no semantic token specifies this VPoint-specific gold tint.
- vpoint.css:59 `--vsp-v15-material-fff`; vpoint.css:65 `--vsp-v15-material-1b1b1b` — policy card surface in explicit light/dark modes — semantic surface mode is not tied here to the local `data-mode` selector.
- vpoint.css:82 `--color-yellow-900` — history action on the yellow VPoint hero — no semantic foreground token describes this artwork-specific contrast.
- vpoint.css:107 `--vsp-v15-material-fff`; vpoint.css:124 `--vsp-v15-material-1b1b1b` — history list surface in explicit light/dark modes — semantic surface mode is not tied here to the local `data-mode` selector.
- vpoint.css:112 `--color-yellow-400` at 22% — VPoint history icon background — no semantic token describes the VPoint-specific tint.
- revolut.css:24 `--vsp-v15-material-3b2a22`, `--vsp-v15-material-f6d67e` — partner wallet action fallback background and glyph — no semantic token describes the partner-specific fallback pair.
- revolut.css:39 `--vsp-v15-material-fff`, `--vsp-v15-material-71f2dba5`; revolut.css:40 `--vsp-v15-material-181c1f`, `--vsp-v15-material-rgba-24-28-31-point-6` — wallet foregrounds over the hero in local dark/light modes — no semantic token specifies this hero contrast in both local modes.
- revolut.css:56 `--vsp-v15-material-2a1f1a` — partner wallet action fallback — no semantic token describes the partner-specific wallet colour.
- revolut.css:68 `--vsp-v15-material-fff`; revolut.css:69 `--vsp-v15-material-151515` — wallet sheet in explicit light/dark modes — semantic surface mode is not tied here to the local `data-mode` selector.
- revolut.css:82 `--vsp-v15-material-141210`, `--vsp-v15-material-fff`; revolut.css:113 `--vsp-v15-material-141210` — wallet CTA fallback pair — no semantic token describes this partner wallet colour and foreground pair.
- revolut.css:92 `--vsp-v15-material-1f1712`, `--vsp-v15-material-e8c88a` — VinClub-specific inverted action pair — no semantic token describes these VinClub-only colours in both modes.
- services-layouts.css:7,38 `color-mix(... --ink 5% ...)`; services-layouts.css:27 `color-mix(... --ink 6% ...)` — service tile backgrounds — no semantic token specifies the local hero ink-derived tint in both modes.
- services-layouts.css:55 `--color-grey-950`, `--color-yellow-400` — VPoint badge background and foreground — no semantic token describes this VPoint-specific pair.
