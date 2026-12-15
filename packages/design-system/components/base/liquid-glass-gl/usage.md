# GlassLayer (liquid glass, WebGL2)

Use when: a surface must read as real glass that bends what is behind it (wallet pocket on Tiện ích). Huy 15/12: "thay glass từ https://liquidglass.onemorethink.dev/docs".
Do not use when: a plain frosted surface is enough (use the existing CSS glass / GlassBar).

Put `<GlassLayer/>` as the first child of a positioned host marked `data-glass-host`. Tint colour: `--glass-tint` on the host (token). Without WebGL2 the host keeps its CSS look.
Engine files (`engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx`) are vendored verbatim from https://github.com/bilalgursen/liquid-glass (MIT, see LICENSE); only change: dotAll regex rewritten for the repo's TS target.
