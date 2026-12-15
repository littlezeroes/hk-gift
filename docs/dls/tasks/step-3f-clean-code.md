# Task · DLS step 3f · Clean, readable token code

Follow `docs/dls/ARCHITECTURE.md` §4.5 (code quality). **Behaviour must not change**: generated files byte-identical before/after (except the header comment if needed), tests pass, UI pixel-identical. Do not commit or push. Do not edit components or screens.

1. Extract shared logic from `packages/tokens/scripts/publish*.mjs` into `packages/tokens/scripts/lib/` (read W3C sources, walk tokens, resolve references, modes, write generated with header + `--check`, legacy alias builder, value normalisers).
2. Rewrite each publisher as a short, readable file: header comment (reads / writes / architecture section), small named functions, no line > 120 chars, no nested ternaries, no packed one-liners.
3. Rename leftover `vsp` in sources/scripts to `vp` (`$extensions.vsp` → `$extensions.vp`), except legacy alias names.
4. Same for tests: one clear `describe`/`test` per rule, readable assertions.
5. Remove dead code and commented-out code.
6. Report `docs/dls/tasks/step-3f-report.md`: file list with line counts before/after, and proof generated output is unchanged (hashes).
