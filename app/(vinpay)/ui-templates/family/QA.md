# Family source UI corrections

Validated on the shared QC development server at `http://localhost:3204/ui-templates/family` on 2026-10-29. The 12 original compositions and native/light/dark palettes are retained.

- 36 screen-mode cases passed: zero automated WCAG A/AA axe violations, runtime errors, horizontal document/content overflow, or changes to the 393×852 screen envelope. Decorative-symbol contrast checks remain explicitly incomplete where axe cannot interpret the glyph.
- Scoped semantic TypeScript check using the actual React/Lucide/Button dependencies: zero diagnostics.
- OTP accepts typing/paste and removes non-digits before limiting to 6; keypad/delete accessible names, six-digit gate and real input state replace fabricated code injection.
- Contact validation no longer claims to send a message from the template. Password eligibility follows its documented 10 character/number/special-character policy; visibility is keyboard accessible and announced.
- Search filters actual token/site data; no unrelated Aave row appears for an unknown query. Token tabs/chips expose selected state.
- Scroll content is keyboard focusable, negative changes use the existing semantic danger token, ticker copy truncates within its column, and numeric prices share a right baseline.
- Logout confirmation has a named dialog, inert background, focus scope, Tab cycle and Escape dismissal.
- `design-system.tsx` demonstrates the actual exported Action/Row/Token/IconButton helpers; no replacement component was introduced.

Targeted browser regressions passed for OTP paste/delete/required length, invalid/valid contact, password eligibility/visibility, empty search, selected token tab and modal focus/Tab/Escape. Evidence and the reproducible temporary test are at `/tmp/family-source-dev-final/` and `/tmp/family-source-qa.mjs`. Production 3202 must be rebuilt by the root agent before attributing these checks to production.


## R8 original-reference iteration

Native product mode now owns a scoped `fidelity.css` layer. Light/dark retain the shared adapted system. Editable vectors replace Unicode artwork for source-reference mode; neither whole screenshots nor raster text are embedded.

Five measured iterations on local3205 reduced all12 native DPR3 aggregate RGB MAE from13.427989 to7.546137 (earlier R7 shared-system release16.018499). Current7,933,734 changed pixels of36,162,288 examined. This is a mismatch, not a pixel-perfect pass.

Changes: original48px form columns and40px CTA insets; source action/disabled/destructive palettes; source keyboard fill, rows and return/suggestion controls; 3+3 OTP grouping;64px search rows; source sheet geometry, scrim and text density; editable source-inspired welcome/empty-state/avatar/token vectors; corrected source quantity and logout copy. Photos, exact original token artwork and font provenance remain unknown. Native palette observations include modal scrimRGB178 and dominant CTA RGB235,59,61 from lossy source rasters, not recovered design tokens.

Evidence: Stealuxe/test-results/fidelity-loop/family/r8/{baseline,iteration-1..iteration-5}/metrics.json and summary.json. Measurements compare original cropped1179x2556 physical pixels to same-size browser captures without resize, registration or masks. Contact sheets are explicitly resized reading aids only.
