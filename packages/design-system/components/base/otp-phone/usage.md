# OtpPhone

Use when: Emphasize the destination phone within OTP instructions.

Use only for destination emphasis inside instructions; it does not initiate a call or edit the phone number.

Preserve the props and exports in `otp-phone.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. OtpDescription keeps its existing phone regex, masked destination handling and fragment-only output. No wrapper is added for descriptions.

Styles live in `otp-phone.css`; only the emphasis weight is owned, while the surrounding instruction supplies its typography. Radii stay in CSS for SmoothCornersProvider. Existing zero/percent geometry, opacity, artwork coordinates, runtime content measurements and primitive positioning variables remain dimensionless or externally owned.

Validation: ontology/schema and token-reference checks apply. Compact sizes require caller-provided touch accommodation where necessary; browser pixel parity and Inspector certification must be checked separately.
