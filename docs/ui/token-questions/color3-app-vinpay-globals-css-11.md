# Colour packet 11: legacy overrides

The Kakao, path and courtyard prototype selectors intentionally override `--secondary`, `--tertiary` and `--brand` with fixed prototype colours. The tokens used by `app/dls-bridge.css` for those names have different values and mode behavior. Mapping these overrides to the bridge tokens would change their rendered colours, so the prototype-specific extra tokens preserve the existing values pending a decision on those overrides.

`npm run ds:ontology` also generates `docs/dls/ARCHITECTURE.md`. That file is outside the permitted edit scope for this packet, so its generated token list remains unchanged and `npm run ds:check` reports generated drift there.
