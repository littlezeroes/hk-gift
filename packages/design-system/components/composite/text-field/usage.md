# TextField

Use when: Enter a labeled value with clear, helper and error feedback.

Use SearchBar for search, TextArea for multiline content, or SpecialTextField for formatted digits.

Preserve the props and exports in `text-field.tsx`; `spec.json` describes owned styling and states. Native/primitive props are compatibility APIs, not permission to patch spacing or color at the call site. Keep existing callbacks, native attributes, primitive slots, controlled values and disabled behavior.

Styles live in `text-field.css`, matching the slot/state contract. Field height and stroke width are component exceptions; shared roles supply spacing, typography, colors and motion. Radii stay in CSS for SmoothCornersProvider.

Validation includes ontology/schema, token-reference, architecture, playbook pixel gates. Compact controls require caller-provided touch accommodation where necessary.

Styles belong to `text-field.css`. The core and DLS ui entry points are pure re-exports. Floating/resting labels, focus, errors, disabled fields, clear actions, and preview carets are owned here; native input props and compatibility class hooks are forwarded. Component exceptions and shared semantic roles are enumerated in the spec under DS-20261124-02.
