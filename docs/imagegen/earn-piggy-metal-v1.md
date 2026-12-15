# Heo theo hạng · 27/11/2026

Tạo bằng built-in image_gen, mỗi hạng một lần, `transparent_background: true`. Ảnh đầu vào và bố cục tham chiếu: `public/ui-templates/sumeria/vsp/earn/piggy-green.webp`. Nền thẻ dùng chung để kiểm: `public/vinclub-design/cards/machined/emerald-field.webp`.

## Prompt chung

> Use case: precise-object-edit. Asset: transparent UI card emblem. Edit the supplied piggy bank: preserve exactly its silhouette, pose, right-facing angle, proportions, framing, curled tail, ears, feet, snout, eye and coin slot. Replace its green glass material with opaque solid cast metal, like a polished cast metal badge mounted on a card. No glass, no translucency, no background, no floor, no text. Preserve transparent background and same object scale and position.

## Chất liệu theo hạng

- `piggy-base.webp` — Cơ bản: “Warm matte bronze, restrained subdued highlights and slightly brushed texture, entry tier.”
- `piggy-companion.webp` — Đồng hành: “Polished silver, clean bright silvery reflections, higher premium finish.”
- `piggy-priority.webp` — Ưu tiên: “Rich polished yellow gold, vivid warm metallic reflections, more luxurious and brilliant.”
- `piggy-privilege.webp` — Đặc quyền: tạo lại bằng built-in image_gen, `transparent_background: true`; dùng heo Đặc quyền cũ làm ảnh cần sửa và ba heo đồng, bạc, vàng làm tham chiếu bộ. Prompt: “Preserve image 1's exact piggy silhouette, right-facing three-quarter angle, proportions, position, framing, curled tail, ears, snout, eye, feet and coin slot. Replace black material with luminous transparent diamond crystal, cut into clear jewel facets across the round body, with sophisticated rainbow dispersion and brilliant white sparkle. Platinum metal outlines, coin slot rim and hooves. Highest, most luxurious diamond tier above gold; legible against dark malachite green. Match the polished 3D product rendering of the family. Isolated object, genuinely transparent background, no ground, no shadow, no text, no additional objects.”

Ảnh đầu ra được đổi sang WebP lossless với alpha, kích thước 600 × 540 như ảnh tham chiếu. Đã ghép bốn ảnh trên nền thẻ tương ứng (Cơ bản dùng emerald-field, các hạng còn lại dùng card-companion, card-priority và card-privilege) và xem cả ở khung 64 × 64 px: bốn hạng phân biệt được, heo kim cương đọc rõ trên nền malachite tối.
