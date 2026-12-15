# DiscoveryBanner safe zones

The React DLS component owns the contract. Product screens supply copy, artwork, brand and callbacks.

| Zone | Normal banner | Banner height ≤150px |
|---|---|---|
| Copy inset, left/top | 12px | 8px |
| Artwork focal area | Right 40% | Right 40% |
| Footer | 48px high, 10px from bottom/sides | 36px high, 8px from bottom/sides |
| Space between copy and footer | At least 8px | At least 6px |
| Headline fit steps | 20/24 → 18/22 → 16/20 → 14/18 | Same bounded fit steps |

The title and tag wrap inside the copy box. No line clamp, ellipsis, hidden overflow or text painted across the image focal area. `ResizeObserver` and font readiness re-evaluate the actual copy dimensions. `data-safe-zone-overflow` exposes a failing content/layout combination to browser checks.

All dimensions and fit steps are defined by the versioned V15 DLS profile. The image remains a 16:9 banner. Account and membership cards separately use 1.586:1.

The later visual adjustments intentionally supersede the migration baseline: a softer glass edge/shadow, opaque dark primary and warm dark yield cards, gold VPoint, and full-size card proportions. The initial zero-pixel Home migration comparison remains evidence for the code/token move before those requested adjustments.
