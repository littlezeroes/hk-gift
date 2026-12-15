# Thẻ Sinh lời theo hạng — xanh lá v1

Ngày 27/11/2026. Dùng built-in image_gen, tham chiếu trực tiếp `public/vinclub-design/cards/machined/emerald-field.webp` (1002 × 632) và `public/ui-templates/sumeria/vsp/earn/piggy-green.webp` (600 × 540). Cơ bản giữ nguyên hai ảnh gốc. Ảnh tạo được đổi kích thước về đúng kích thước ảnh gốc và lưu WebP; heo giữ kênh alpha.

## Prompt nền

- Đồng hành: “Edit the reference card background into matte jade gemstone: soft subtle stone veining, light gradient from upper left, deep enough green for white text. Keep the same full-bleed landscape card composition and closely retain the dense fine machined flowing wave grooves of the reference. No text, logos, objects, or mockup.”
- Ưu tiên: “Edit the reference card background into thick layered frosted green glass with subtle light refraction and a green to deep teal gradient. Retain the same full-bleed landscape card composition and dense fine machined flowing wave grooves of the reference, readable dark green space for white text. No text, logos, objects, or mockup.”
- Đặc quyền (simple + tối, 27/11): built-in `image_gen.imagegen`, tham chiếu nền Đặc quyền cũ, `emerald-field.webp` cho sóng phay và `piggy-privilege.webp` cho ánh khúc xạ. Prompt: “Create a full-bleed landscape background texture for an app privilege card, aspect ratio 1002:632. Make the surface very dark deep green-black, smooth, luxurious, almost plain. Barely visible low-contrast flowing machined wave grooves reminiscent of emerald-field, submerged in darkness. Exactly one restrained accent in one corner: a few extremely thin, dim holographic refraction streaks with a faint rainbow, as if diamond light reflected on the card. Most of the image remains uninterrupted dark green-black for white text. No dense pattern, facets, stone veins, gold lines, lettering, logos, borders, objects, card mockup, or bright glow.” Ảnh xuất được thu về 1002 × 632 và lưu WebP.

## Prompt heo

- Đồng hành, tạo lại sau khi bản đầu sinh thêm khung: “Edit the reference piggy only: make its body polished soft green jade stone with delicate cloudy veins and silver metal coin-slot. Preserve the exact piggy shape, angle, silhouette and framing. Cut out the pig as a single isolated object on a completely transparent alpha background. Absolutely no card, border, rectangle, backdrop, ground or other object.”
- Ưu tiên: “Change the reference piggy bank material to thick layered translucent deep green glass with premium refraction and metallic slot trim; it is a small metal-mounted ornament on a card. Preserve exact piggy pose, angle, silhouette, framing, proportions and details. Isolated on genuinely transparent background, no floor, no shadow, no text.”
- Đặc quyền: “Change the reference piggy bank material to polished dark green malachite with subtle near-black stone bands and refined champagne gold metal slot and small accents; it is a premium metal-mounted ornament on a card. Preserve exact piggy pose, angle, silhouette, framing, proportions and details. Isolated on genuinely transparent background, no floor, no shadow, no text.”

## Kiểm ảnh

Ghép thử bốn nền với heo ở góc dưới phải và tên hạng màu trắng; ảnh review lưu ngoài repo. Cả bốn cùng họ xanh, chữ trắng đọc được ở vị trí thử. Nền Đồng hành và Ưu tiên khá gần nhau ở kích thước xem thử; heo phân biệt vật liệu rõ hơn. Các ảnh AI giữ dáng gần ảnh gốc, không bảo đảm trùng chính xác từng pixel.

Ngày 27/11, bản simple + tối: ghép thử nền Đặc quyền với heo pha lê góc dưới phải và chữ trắng `12.500.000đ` góc trên trái. Chữ và heo nổi rõ; sóng phay chìm, vệt cầu vồng mảnh ở góc trên phải. Ảnh ghép kiểm lưu ngoài repo; chưa kiểm trên màn chạy thực tế.

## Chỉnh hai nền theo Đồng hành — 27/11/2026

Dùng built-in `image_gen` chỉnh trực tiếp `card-companion.webp`: giữ bố cục, góc sáng và họ sóng phay; Ưu tiên xanh đậm hơn với ánh vàng kim loại mảnh trên sóng; Đặc quyền xanh đậm hơn nữa với ánh khúc xạ xanh tím nhẹ trên sóng. Không yêu cầu vệt sáng lớn hay glow phủ thẻ. Prompt Ưu tiên: “Preserve precisely the composition, all machined wave groove paths, framing, proportions, rounded corners and direction of illumination. Only make the green one step darker, and tint the existing fine wave highlights with subtle metallic gold sheen following the grooves. No large light streaks or glow overlay.” Prompt Đặc quyền: “Preserve composition, wave groove paths, fine line density, framing, rounded corners, proportions and existing top-left light angle. Deep emerald green, never black; extremely subtle diamond-like rainbow refraction along the fine lines. No bright overlay or glow.”

Ảnh sinh được đổi về 1002 × 632 WebP; bản Đặc quyền giảm độ sáng còn 82% để phân bậc. Ảnh AI bám gần hình gốc nhưng không bảo đảm từng đường sóng trùng pixel. Ghép kiểm ba thẻ với heo bạc, vàng, kim cương và chữ trắng ở `/tmp/earn-tiers-review.png` (ảnh kiểm ngoài repo). Chưa kiểm màn chạy thực tế.

## Gen lại nền Đặc quyền — 27/11/2026

Dùng built-in `image_gen` với `card-companion.webp` làm ảnh cần chỉnh và `card-priority.webp` làm mốc hạng giữa. Prompt: “Preserve the first image's exact landscape framing, rounded corners, overall composition, and dense finely machined flowing wave grooves. Make it visibly darker than the second reference: deep forest green / dark emerald, clearly green, not black. Along the wave grooves add clearly visible, refined diamond refraction in teal, violet and pale pink, with small sharp glint points like cut diamond facets distributed along the waves; these must read at 345px card width. Keep the effect fine and luxurious, no broad glow. No text, logo, objects, pig, card mockup or additional border.” Ảnh sinh được đổi về 1002 × 632 và lưu WebP chất lượng 95; đường sóng giữ cùng bố cục nhưng không trùng từng pixel.

Đo trung bình kênh sáng bằng Pillow (`convert('L')`, thang 0–255) trên ảnh WebP: Đồng hành **54,846**, Ưu tiên **31,189**, Đặc quyền **17,298**; Đặc quyền thấp hơn Ưu tiên **44,5%**. Đã mở ảnh ghép ba thẻ rộng 345px với heo bạc/vàng/kim cương và chữ trắng tại `/tmp/earn-tiers-h21-review.png`: ánh màu và điểm lóe nhìn thấy dọc sóng, chữ đọc được. Đây là ảnh ghép kiểm, chưa kiểm màn chạy thực tế hay live.

## Làm sạch nền Đặc quyền — 27/11/2026

Dùng built-in `image_gen`, ảnh cần chỉnh là `card-privilege.webp` hiện tại và ảnh tham chiếu bề mặt, bố cục sóng là `card-priority.webp`. Prompt: “Preserve image 1's very dark deep emerald green brightness, landscape framing, rounded corners, and the composition and fine flowing machined wave paths shared by both references. Clean the entire card surface: remove grain, noise, speckles, scattered glints, cloudy smudges and dirty streaks. Smooth pristine polished surface. Add only a few sparse, thin, clear, sharp rainbow diamond refraction bands directly following the existing wave grooves, like light on cut diamond facets. No scattered sparkles, no broad glow. No text, logos, objects, mockup or additional borders.”

Ảnh sinh được thu về **1002 × 632**, tăng sáng 1,25 lần để gần mức cũ rồi lưu WebP chất lượng 95. Độ sáng trung bình ảnh WebP theo Pillow `convert('L')`: **16,753/255** (≤ 20; bản trước 17,298; Ưu tiên 31,189). Bố cục sóng được giữ gần ảnh tham chiếu, không trùng từng pixel. Đã mở ảnh ghép rộng 345px với `piggy-privilege.webp` và chữ trắng `12.500.000đ` tại `/tmp/earn-privilege-clean-review.png`: chữ và heo rõ, ánh màu thưa. Chưa kiểm trên màn chạy thực tế hoặc live.
