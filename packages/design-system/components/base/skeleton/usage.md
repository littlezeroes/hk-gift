# Skeleton

Use when: loading content has a predictable shape.
Do not use when: a loading action already has a spinner or no content is expected.
The prototype maps shape and null to text and preserves existing caller-owned width/height classes. Circle derives width from explicit height. Reduced Motion keeps the skeleton still; the existing still prop remains DLS-only.

Implementation: `skeleton.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.

Built-in shape, text height, pulse duration and opacity live in `skeleton.css`. Caller-supplied width/height remain compatibility values. `still` and Reduce Motion stop the pulse.
