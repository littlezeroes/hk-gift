# Bảo hiểm — xe VinFast (Vật chất xe) + hình banner hub — Codex v1

- Ngày: 2026-12-01
- Lý do: review Huy 01/12 — "Xe gen hình xe Vin bỏ vào" (thẻ Bảo hiểm Vật chất xe ô tô) và "Banner làm style khác, màu theo brand VCL đậm, text trắng, hình nổi bật — ko dùng chung mấy cái illus".
- Công cụ: Codex CLI 0.171.0 (`codex exec`), built-in `image_gen`, `transparent_background: true`, hai lần gọi (mỗi ảnh một lần).
- Tham chiếu đính kèm: `public/visual-system/glass-champagne-v3/service/car.webp`, `insurance.webp` (chất liệu, ánh sáng, khung hình của bộ icon dịch vụ).
- Export (Pillow): cắt theo alpha > 12, Lanczos, webp có alpha.
  - `public/insurance/products/vinfast-material.webp` — 400 × 236, q86 (gốc 1254 × 1254). Dùng ở thẻ sản phẩm "Bảo hiểm Vật chất xe ô tô" (hub) và `ProductArt` của hợp đồng Vật chất. Thay `products/car-material.png` (đã xoá).
  - `public/insurance/banner/tnds-hero.webp` — 510 × 420, q84 (gốc 1536 × 1024). Dùng ở `InsuranceHeroBanner` (tab Sản phẩm), hiển thị cao 144px ở góc phải dưới khung banner 346 × 151 (bo radius-card-compact), trên nền VinClub Brand Guideline (`vinclub-brand-bg.webp` cắt từ trang 2 PDF 18/07/2024, trên token `color-extra-background-insurance-banner` = Wine Red; GSM chỉ màu token).

## Prompt nguyên văn — vinfast-car.png

```text
Use your built-in image generation tool (image_gen) to create ONE new image, with transparent_background true. Save it as a PNG file in the current directory named exactly: vinfast-car.png (square, at least 1024x1024, true alpha).

Attached references: image 1 car.webp and image 2 insurance.webp = existing VinClub service icons (3D studio render style, lighting, framing, material quality).

Subject: a modern VinFast electric crossover SUV in the style of the VinFast VF 6 — compact 5-door crossover, smooth closed front without a grille, the signature VinFast V-shaped LED light bar running across the front between slim headlights, a small chrome V-wing emblem centred on the nose, sculpted bonnet, flush door handles, two-tone multi-spoke alloy wheels, black roof and dark tinted glass. Body paint: glossy deep VinFast blue metallic with soft champagne-silver reflections.

Style (must read as part of the same collection as the references): premium polished 3D product render, slightly simplified but clearly a real VinFast car (not a toy or cartoon), soft studio light from upper left, crisp clean edges, satin silver trims, graphite tyres strongly opaque and readable. Front three-quarter view facing left, camera slightly above, the whole car fully visible, centred, occupying about 86% of the canvas width, readable at 120px.

No text, no licence plate characters, no labels, no other logos, no shield, no wrench, no pedestal, no floor, no ground plane, no reflection, no cast shadow, no glow, no sparkles. TRUE transparent background.

When done, print the file path. Do not modify any other files.
```

## Prompt nguyên văn — banner-hero.png

```text
Use your built-in image generation tool (image_gen) to create ONE new image, with transparent_background true. Save it as a PNG file in the current directory named exactly: banner-hero.png (landscape 3:2, at least 1536x1024, true alpha).

Attached references: image 1 car.webp and image 2 insurance.webp = existing VinClub service icons (3D render quality and material language only — this banner art must be a bolder, larger hero composition, not another small icon).

Purpose: hero artwork for a promotional banner "Compulsory motor liability insurance — buy online, receive the certificate instantly". The artwork sits on the RIGHT side of a banner whose background is a DEEP NAVY BLUE (and in another theme a deep dark teal), with white text on the left. It must pop strongly against a dark background.

Subject (one compact group): a large glossy protective shield in polished pearl-white glass and satin silver metal with a bold brushed-gold check mark emblem, standing slightly behind and to the right; in front of it, overlapping its lower left, a sleek modern VinFast-style electric crossover car (smooth closed front, V-shaped LED light bar, small chrome V-wing emblem, glossy pearl-white paint, black roof, dark tinted glass) in front three-quarter view facing left; and a thin floating insurance certificate card (pearl glass, gold seal, abstract lines only, no readable text) tilted beside the shield. Bright crisp rim light from the right and top so the edges glow cleanly against a dark background, soft cool highlights, high contrast, premium 3D render.

Composition: the group fills the right two-thirds of the canvas, left third empty transparent. Objects large and close to the camera. No text, no letters, no numbers, no licence plate characters, no other logos, no floor, no pedestal, no ground plane, no cast shadow, no background colour, no glow halo outside the objects, no sparkles. TRUE transparent background.

When done, print the file path. Do not modify any other files.
```

Ghi chú: Codex báo bản banner còn quầng sáng nhẹ quanh vật thể; ghép thử trên nền blue-925 và gsm-cyan-850 không thấy viền xám nên giữ nguyên.
