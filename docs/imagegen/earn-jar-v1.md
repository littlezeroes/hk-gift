# VinPay Earn jar v1

- Ngày: 2026-11-27
- Công cụ: built-in `image_gen.imagegen`, hai lần gọi, `transparent_background: true`.
- Tham chiếu: `public/visual-system/glass-champagne-v3/illustration/saving.webp`, `public/sinhloi/intro/earn-hero-v2.png`, `public/ui-templates/sumeria/vsp/earn/coin-gold.webp`. Ảnh hũ trống được dùng làm mẫu chỉnh sửa cho ảnh hũ đầy.
- Export: `public/ui-templates/sumeria/vsp/earn/jar-empty.png` và `jar-full.png`, PNG 512 × 512; resize Lanczos3 bằng Sharp, giữ alpha từ ảnh tạo, không xoá nền thủ công.

## Prompt nguyên văn — jar-empty.png

```text
Use case: stylized-concept. Asset type: a premium fintech savings widget illustration, empty state. Image 1 is the material and jar-shape reference; image 2 is the pearly clear glass rendering reference; image 3 is the gold coin material reference. Create one empty open glass savings jar, derived from the simple rounded-square jar in image 1, with a clearly visible wide open elliptical mouth for coins to fall into; no lid or other objects. Thick transparent pearly glass, subtle champagne and satin silver rim, realistic refraction and soft top-left studio lighting. Slight elevated front three-quarter view, centered and fully visible with generous padding on a square canvas. The jar must remain readable on light and dark UI backgrounds. TRUE transparent alpha background. No coins, no arrow, no text, numbers, currency symbols, logos, watermark, floor, pedestal, cast shadow, background or checkerboard.
```

## Prompt nguyên văn — jar-full.png

```text
Use case: precise-object-edit. Asset type: the full state of a premium fintech savings widget. Image 1 is the exact empty jar to edit; image 2 is the gold coin material reference. Add a plentiful pile of small gold coins INSIDE the jar up to approximately 80% of its interior height, visible through the glass, with fine ridged edges and plain faces matching image 2. Keep the jar itself exactly unchanged: same open mouth, silver rim, silhouette, position, size, perspective, glass, highlights, lighting, and square canvas. Change only the empty interior to contain coins. This image must align with image 1 when swapped in an animation. TRUE transparent alpha background. No lid, no coins outside the jar, no arrow, no text, numbers, currency symbols, logos, watermark, floor, pedestal, cast shadow, background or checkerboard.
```

## Hai trạng thái bổ sung — 27/11/2026

- Công cụ: built-in `image_gen.imagegen`, hai lần gọi, `transparent_background: true`.
- Tham chiếu: `jar-empty.png` là ảnh chỉnh sửa; `jar-full.png` là mẫu chất liệu xu.
- Export: `jar-few.png` và `jar-overflow.png`, PNG 512 × 512; resize Lanczos3 bằng Sharp, giữ alpha từ ảnh tạo.

## Prompt nguyên văn — jar-few.png

```text
Use case: precise-object-edit. Asset type: premium fintech savings widget, few days state. Image 1 is the exact empty jar to edit; image 2 is the gold coin material reference. Add a small randomly scattered pile of realistic gold coins INSIDE the jar covering only the bottom 20–25% of its interior height. Include tilted and upright coins, physically plausible shadows inside glass, reflective metallic gold and finely ridged edges, plain faces matching image 2. Keep the jar exactly unchanged: same open mouth, silver rim, silhouette, position, size, perspective, glass, highlights, lighting and square canvas. Align precisely with image 1 for swapping. TRUE transparent alpha background. No lid, coins outside, arrow, text, numbers, currency symbols, logos, watermark, floor, pedestal, cast shadow, background or checkerboard.
```

## Prompt nguyên văn — jar-overflow.png

```text
Use case: precise-object-edit. Asset type: premium fintech savings widget, many days overflow state. Image 1 is the exact empty jar to edit; image 2 is the gold coin material reference. Fill the jar with a plentiful randomly piled heap of realistic gold coins, heaped above its open mouth, with a few coins falling or lying outside beside its base. Coins have reflective metallic gold, finely ridged edges, plain faces, varied tilt and physically plausible shadows matching image 2. Keep the jar exactly unchanged: same open mouth, silver rim, silhouette, position, size, perspective, glass, highlights, lighting and square canvas. Align precisely with image 1 for swapping. TRUE transparent alpha background. No lid, arrow, text, numbers, currency symbols, logos, watermark, floor, pedestal, background or checkerboard.
```

## Một xu — 27/11/2026

- Công cụ: built-in `image_gen.imagegen`, `transparent_background: true`; ảnh đầu là `jar-empty.png`, ảnh thứ hai là `jar-few.png`. Export `jar-one.png` 512 × 512 bằng Sharp, giữ alpha.
- Prompt nguyên văn:

```text
Use case: precise-object-edit. Edit image 1 (empty jar) for an app illustration. Add exactly ONE single gold coin resting inside at the bottom, matching the individual gold coins in image 2. Preserve the jar's exact shape, size, angle, position, iridescent glass, lighting and framing from image 1. No other coins, objects, text or shadows outside the jar. Transparent background.
```
