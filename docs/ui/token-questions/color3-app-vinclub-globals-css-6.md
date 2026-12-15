# Color packet 6 — unresolved dark decor mixes

The eight `.dark` declarations for `--decor-{sand,clay,butter,sage,lagoon,denim,lilac,rose}-subtle` retain `color-mix(in srgb, var(--decor-*) 16%, var(--background))`. Their operands are custom properties and can be overridden, so replacing the whole expression with a fixed palette-backed token would not preserve every rendered value. They remain pending a token representation for a dynamic mix or a decision restricting overrides.
