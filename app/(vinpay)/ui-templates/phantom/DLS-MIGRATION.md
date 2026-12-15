# Phantom template foundations

The implemented catalog contains 18 source-linked templates from the 19 October 2026 snapshot. Additional discovery records in `source-evidence.json` are not implemented catalog screens. Newest available Mobbin version is not independently confirmed.

Native layouts and product colors take precedence over generic VSP screen geometry. Source app content is 1179×2556 physical pixels (393×852 CSS pixels at DPR 3); the 120px Mobbin footer is excluded. Some images have one extra right-edge column. Native content uses a measured 20px inset, rather than forcing the VSP 16px inset. Product aliases in `fidelity.css` link measured sizes to shared spacing/type primitives, while Inter remains the shared user-requested font. Light mode is a local adaptation; the supplied original Phantom screenshots are dark.

`styles.css` holds the base primitives, `quality.css` keyboard/semantic refinements, and `fidelity.css` source-specific geometry and palette observations. The Design System panel exports the actual active tokens and helper inventory. Raster color observations are approximate values from lossy WebP, not recovered original Phantom token definitions.

`artwork.tsx` contains editable vector reconstructions of brand icons and illustrations. They replace Unicode placeholders and do not embed screenshots. These vectors, missing company/token artwork represented by monograms, font metrics and some native effects remain fidelity limitations. This is not a pixel-perfect original-Mobbin claim.

The October 30 repair restores source groupings, sample data and component structure in Settings, Earnings, History, Explore, Profile, Receive, Search and Perps, while retaining keyboard controls and local demo interactions. No banking, wallet network, authentication or device backend is implemented.
