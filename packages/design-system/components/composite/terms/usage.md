# Terms

Use when: show terms copy with optional consent through a controlled checkbox.

Do not use when: an independent action button is required.

Pass copy and links as children. `withCheckbox` adds the existing checkbox; control it through `checked` and `onChange`. Terms links retain their medium weight, primary foreground and no underline. Checkbox alignment and the existing compact text metrics are unchanged.

Implementation: `terms.tsx` and `terms.css`. Contract: `spec.json`.
