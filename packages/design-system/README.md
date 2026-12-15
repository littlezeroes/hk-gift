# @vsp/design-system

React DOM runtime package in the handoff monorepo. Components import shared contracts through `@vsp/tokens`; no Native runtime dependency is present.

```tsx
import { Button } from '@vsp/design-system/components/ui/button';
import '@vsp/tokens/legacy.css';
import '@vsp/tokens/web.css';
```

Restored legacy controls require the Tailwind 4 pipeline used by the docs app. Canonical controls are progressively bound to exact Native semantic roles; migration to this package does not imply completed token/state parity. Check the docs audit before treating a control as a canonical equivalent.

`components/`, `lib/`, and `hooks/` are active library code. `src/react-dom/` is the installed Home profile, preserved except for explicitly recorded user-authorized amendments, with its original app-specific dependencies; it is retained as a separate consumer/reference, not silently merged into canonical controls. `reference/`, `reference-dependencies/`, and extraction manifests retain provenance.

Run `npm run test:ds-home` from handoff root to verify 169 original Home extraction hashes and the exact authorized Profile amendment. Source history remains in the original staging repository; no source repository was deleted or pushed.

The user-authorized 2026-11-16 Profile CSS correction is recorded in `home-profile-amendments.json`, including both original and authorized hashes. The extraction manifest remains unchanged. The Home gate reports 169 unchanged files plus one explicit authorized revision and rejects any other difference. Prototype/Screen/Flow screenshot synchronization is tracked by the parent session; source provenance is not screenshot validation.

## Inline actions: Chi tiết

Hướng dẫn chủ dự án (2026-11-20): hành động bổ trợ “Chi tiết” dùng xanh dương đậm (`Foreground/Info`, `text-foreground-info`) hoặc đen secondary (`Foreground/Secondary`, `text-foreground-secondary`). Với VinClub light, `Foreground/Info` là xanh navy theo token hiện hành. Không dùng màu vàng brand hay màu warning cho hành động này. Giữ trạng thái pressed, disabled và focus của `TextButton`; không thay màu mặc định của mọi TextButton.

Sheet: nút đóng X nằm bên trái header; dùng slot leading (`onBack={onClose}`, `closeIcon="x"` trong adapter prototype), giữ tiêu đề căn giữa. Không đặt X trong slot trailing.

## Sheet close action

Hướng dẫn chủ dự án (2026-11-20): sheet có tiêu đề đặt nút đóng X ở bên trái, tiêu đề ở giữa. Trong adapter prototype dùng `onBack={onClose}` và `closeIcon="x"`; slot phải dành cho hành động riêng, không dùng để đặt nút đóng trùng.


## VSP Visual System · approved service artwork

The source contract is `visual-system/system.json`; the pinned runtime artwork, original generation prompts and WebP SHA-256 hashes are in `visual-system/manifest.json` and `visual-system/assets/`. Service revision `opal-glass-v11` was approved on 2026-11-20, using the shirt and airplane as material references. The collection contains 31 final service icons, 22 currently applied illustrations and 14 currently applied empty-state assets, plus the preserved notification bell reference. GSM remains a separate collection.

The contract covers roles, geometry, camera, material/PBR starting points, colour placement, material patterns and texture, lighting, composition, empty states, output/integration and visual QA. Numeric camera/PBR ranges are recommended starting values; the generated raster masters do not contain measured 3D scene parameters.

Both the React DOM docs (`apps/design-system-docs`, `/visual-system`) and Native docs (`dls`, `/visual-system`) consume this contract. Documentation asset copies are generated, never hand-edited. From `handoff/`:

```sh
npm run visual:check --workspace @vsp/design-system
npm run visual:sync --workspace @vsp/design-system
```

The check compares all pinned files with the app runtime and both documentation copies. New artwork must be reviewed before explicitly importing a new approved snapshot using `node packages/design-system/scripts/sync-visual-system.mjs --import-approved`. Ordinary sync/check commands do not approve changed runtime assets. The import source is the local Design Engine inventory; this command needs the paired Engine/prototype workspace described in SETUP.md. Assets and specs remain usable directly from this package without Engine.

Runtime consumers continue using `serviceVisualUrl`, `illustrationVisualUrl`, `emptyVisualUrl` and the shared EmptyState/EmptyVisual components. This documentation import changes no product content or flow behavior.

User-requested semantic amendment `semantic-corrections-v12` (2026-11-20): deposit arrow is emerald green, electricity is an opal-glass light bulb, and Xanh SM taxi accents use GSM cyan #2DCCD3. The rest of the approved material direction is preserved.
