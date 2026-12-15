# ImageFrame

Use when: display an image with existing aspect, loading, fallback and error states.

Do not use when: the task is better served by the ordinary in-flow content or its existing base control.

Keep fallback retry, source changes and cached-image hydration behavior. The prototype retains additional ratios, radius and scaleBy APIs.

Use the semantic defaults. Existing inherited class/style hooks, numeric size/placement overrides and prototype-only mappings remain compatibility APIs where declared in the TS signatures. New callers must not patch spacing, color or typography. Root and owned slots are annotated; third-party generated toast markup and caller-owned children retain their own responsibilities.

Implementation: `image-frame.tsx` and `image-frame.css`. Contract: `spec.json`. Loading, loaded and error states are reflected by status attributes. The existing loading pulse, cache checks, fallback attempt and image event handlers remain; default/nullable ratio handling is preserved.

ImageArtwork renders the native artwork element. Its kind selects the original silhouette, inset or pseudo-element corner treatment. The host supplies content and positioning.
