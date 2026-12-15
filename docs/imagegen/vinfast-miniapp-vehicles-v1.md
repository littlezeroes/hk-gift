# Mini app VinFast — ảnh mẫu xe v1

- Ngày: 2026-12-01
- Công cụ: Codex CLI 0.171.0, built-in `image_gen`, `transparent_background: true`, chín lần gọi.
- Tham chiếu: `public/shopping/curated/drive-photo-v2.webp` (mood).
- Export: `public/shopping/vinfast/{vf9,vf8,vf7,vf6,vf5,vf3,ec-van,vero-x,feliz}.webp`, Sharp trim + contain 720 × 480, webp q86, giữ alpha.
- Dùng ở mini app Ô tô / Xe máy (Figma VCL 27777:22684, 28020:47168) — không dùng hình Figma.

## Prompt nguyên văn

```text
Use your built-in image generation tool (image_gen) with transparent_background true to create NINE product photos for a car-dealer mini app catalogue grid. One image_gen call per file. Save PNGs in the current directory with exactly these names:
vf9.png, vf8.png, vf7.png, vf6.png, vf5.png, vf3.png, ec-van.png (cars), vero-x.png, feliz.png (electric scooters).

Attached image 1 (ref-drive.webp) shows the brand mood only.

Common style for all nine: photorealistic studio product render of ONE modern electric vehicle, front three-quarter view facing left, whole vehicle visible, centered, occupying ~85% of a 3:2 landscape canvas, soft studio lighting with a subtle contact shadow directly under the tyres only, TRUE transparent background, no text, no logos, no badges, no number plates, no people, no scenery.

Subjects (generic designs, do not copy any real brand badge):
- vf9.png: large 7-seat electric SUV, glossy black.
- vf8.png: mid-size electric SUV, graphite grey.
- vf7.png: sporty coupe-style electric crossover, deep green.
- vf6.png: compact electric crossover, crimson red.
- vf5.png: small city electric crossover, sage green-grey.
- vf3.png: tiny boxy two-door electric mini SUV, lemon yellow with white roof.
- ec-van.png: compact electric delivery van, brick red.
- vero-x.png: modern electric step-through scooter, pearl white with black seat, side three-quarter view.
- feliz.png: retro-style electric scooter, mint green with tan seat, side three-quarter view.

When done, print the nine file paths. Do not modify any other files.
```

## v2 — 2026-12-01: 14 xe máy + banner theo Figma "Mini App / 1.1 Xe máy"

```text
Use your built-in image generation tool (image_gen). Create FIFTEEN images, one call per file, saved as PNGs in the current directory.

A) Fourteen electric scooter product photos with transparent_background true, matching the attached reference image 1 (ref.webp) exactly in style: photorealistic studio render, side three-quarter view facing left, whole scooter visible, centred, ~85% of a 3:2 landscape canvas, soft studio light, very soft contact shadow under tyres only, no text, no logos, no badges, no plates, no people. Generic modern Vietnamese electric scooter designs (do not copy real badges). File names and look:
theon-s.png (sporty maxi-scooter, matte black), vento-s.png (sporty scooter, pearl white with red trim), vento-neo.png (sporty scooter, bright yellow), feliz-s.png (classic step-through, white), feliz-neo.png (classic step-through, slate grey), klara-s2.png (retro rounded scooter, cream white), klara-neo.png (retro rounded scooter, white with black seat), motio.png (small city moped, white), evo-200.png (compact scooter, white with tan seat), evo-neo.png (compact scooter, deep wine red), evo-200-lite.png (compact scooter, bright red), evo-lite-neo.png (compact scooter, dark teal), evo-grand.png (larger comfy scooter, sage green), evo-grand-lite.png (larger comfy scooter, soft lilac).

B) One banner photo bike-banner.png, 16:9, NOT transparent: bright cheerful Vietnamese city street scene with three people riding modern electric scooters side by side, blue sky, colourful but clean, festive feel, generous calm sky area at the top for overlay; no text, no logos, no flags with text.

When done, print the fifteen file paths. Do not modify any other files.
```

## Icon lưới VinFast (user "phải gen đúng xe của Vin") → codex-2412/car-vf3.webp, bike.webp

```text
Use your built-in image generation tool (image_gen) with transparent_background true to create TWO icons, one call per file, PNG in the current directory: car.png and bike.png (square, at least 512x512, true alpha).

Attached image 1 (style-car.webp) and image 2 (style-bike.webp) are the APPROVED STYLE: keep exactly this look — pearl/opal white glossy body, satin silver, small brushed-gold accents, dark graphite tyres and windows, soft studio light from upper left, near-frontal three-quarter view, single object centred at ~78% of the square, no floor, no shadow, no text.

But the vehicles must be recognisably REAL VinFast models (Vietnamese EV brand):
- car.png: VinFast VF 3 — the tiny boxy two-door electric mini SUV: upright square body, short bonnet, flat roof, very short overhangs, large wheels pushed to corners, VinFast's signature thin V-shaped LED light bar across the front connecting the headlights with the small V emblem in the middle, closed grille, chunky wheel-arch cladding.
- bike.png: VinFast Feliz S electric scooter — classic step-through e-scooter: rounded front apron with VinFast V-shaped LED headlight signature on the front, long flat seat, slim body side panels with the battery under the seat, rear hub motor wheel, small round mirrors.

When done, print the two file paths. Do not modify any other files.
```
