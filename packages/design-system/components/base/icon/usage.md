# Icon

Use when: existing icon artwork communicates a concept.
Do not use when: a glyph itself must be interactive; wrap it in IconButton.
Named icon exports remain aliases of their original Hugeicons artwork. With neither icon nor paths, Icon renders null. Caller supplies accessible naming or aria-hidden; library metadata is preserved.

Implementation: `icon.tsx`; machine-readable contract: `spec.json`. Styles use semantic tokens.
Existing HTML/primitive compatibility props remain accepted; new callers must not override spacing, color or type.
