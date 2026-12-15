# Colour packet 6: unresolved shared colour

- `--vsp-v15-material-de3d1909` (`rgba(255, 255, 255, .34)`) is shared by unrelated glass surfaces, a reminder gradient, and material pocket highlight stops in `apps/vinclub/dls/react/styles/utilities/vsp.css` and `visuals.css` (and their DLS copies). Its single alias spans different purposes, so there is no defensible single semantic colour role. The declaration remains unchanged until those uses can be separated by role; changing the callers is outside this packet's permitted files.
