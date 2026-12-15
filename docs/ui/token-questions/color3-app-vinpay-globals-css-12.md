# Colour packet color3-app-vinpay-globals-css-12

The Alipay courtyard overrides `--secondary`, `--tertiary` and `--brand` with #e4eacb, #ccd6ae and #ffd35a respectively. The corresponding aliases in `app/dls-bridge.css` resolve to different colours and vary by mode. Mapping these overrides to the bridge tokens would change their declared values, so their existing values are retained in purpose-specific extra tokens pending a decision on whether the override should change.
