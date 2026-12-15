# VinWonders mini app — ảnh minh hoạ v1 (01/12/2026)

Dùng cho `registry/features/shopping/miniapp-vinwonders.tsx` (Figma VCL › ⭐️ Mini App ⭐️ › [Vinwonder] Mini app bán vé). Không dùng ảnh export từ Figma.

- Công cụ: `codex exec --skip-git-repo-check -s workspace-write -C <dir> --image public/shopping/editorial/park-v1.webp - < prompt.txt` (built-in image_gen), 1 lần chạy cho 7 ảnh.
- Ảnh tham chiếu (chỉ phong cách): `public/shopping/editorial/park-v1.webp`.
- Hậu kỳ: PNG 1448×1086 → sharp `resize(1024,768).webp({quality:80})`.
- Đầu ra: `public/shopping/vinwonders/{hero-swing,castle,island-park,aquarium,harbour,mud-bath,zookeeper}.webp`.
- Ảnh repo dùng lại (không gen): `/shopping/editorial/park-v1.webp` (Wave Park), `/shopping/editorial/resort-v1.webp` (Aquafield), logo `/vinclub-vouchers/logos-cut/vinwonders.png`.

## Prompt (nguyên văn)

```text
Use your built-in image_gen tool to create 7 separate images, then save each one as a PNG file in the current working directory with exactly the file names below. Do not write any code other than what is needed to save the images. Do not create any other files.

Shared style for all 7: photorealistic-natural. A genuine-looking editorial travel photograph of a Vietnamese theme park / resort destination, real-camera photography, credible perspective, organic real-world texture, restrained warm colour grading, well-exposed subject, realistic daylight. Landscape 4:3 composition, the useful subject stays visible when cropped to a square card. The entire canvas is a real photographed scene with an opaque background. No text, no typography, no logos, no watermark, no signage lettering, no UI, no illustration, no 3D render, no cartoon. Identifiable faces should be small or turned away. The attached reference image is photographic style and mood only; do not reproduce its framing.

1. hero-swing.png — a tall colourful chain swing carousel ride spinning above a tropical amusement park on a bright sunny day, blue sky with white clouds, palm trees, riders' legs swinging outward, low angle.
2. castle.png — a fairytale European-style castle with many spires in a tropical theme park at golden dusk, pink and purple sky, lit windows, gardens in foreground (evokes Phu Quoc theme park).
3. island-park.png — a white castle-like theme park building on an island seen across turquoise sea water, green hills behind, sunny day, a small beach and rocks in the foreground (evokes Nha Trang island park).
4. aquarium.png — an indoor aquarium with a large curved blue glass tank full of fish and coral, rows of visitor benches in the foreground, cool blue light.
5. harbour.png — a colourful European-style waterfront harbour town with pastel buildings and a promenade at sunset, people strolling, calm water reflections.
6. mud-bath.png — an outdoor natural mineral mud bath and hot spring resort among lush tropical trees, visitors relaxing in a stone mud pool seen from a distance.
7. zookeeper.png — young children in small khaki zookeeper uniforms and white bucket hats gently feeding a spotted deer with bowls in a green safari park, a friendly adult keeper beside them, children seen mostly from the side or behind.
```
