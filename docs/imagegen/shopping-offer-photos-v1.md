# Mua sắm — ảnh card ưu đãi theo thương hiệu v1

- Ngày: 2026-12-01
- Công cụ: Codex CLI 0.171.0, built-in `image_gen`, bảy lần gọi.
- Tham chiếu: `public/shopping/editorial/resort-v1.webp` (phong cách ảnh).
- Export: `public/shopping/offers/{vinwonders,winmart,xanhsm,vinpearl,vinmec,vinbus,vincom}.webp`, Sharp cover 640 × 640, webp q82.
- Dùng ở: Mua sắm 24/12 › Ưu đãi của tôi (VoucherCard image), màn Thương hiệu (Ưu đãi, Dành cho bạn). User 01/12: "hình là image gen image ko phải icon".

## Prompt nguyên văn

```text
Use your built-in image generation tool (image_gen) to create SEVEN square (1:1) lifestyle photos for voucher cards in a premium membership app. One image_gen call per file. Save PNGs in the current directory with exactly these names: vinwonders.png, winmart.png, xanhsm.png, vinpearl.png, vinmec.png, vinbus.png, vincom.png.

Attached image 1 (ref-style.webp) is the photographic style reference: bright, warm natural light, clean premium editorial photography, soft depth of field, Vietnam setting.

Common rules: photorealistic photo, square 1:1, one clear subject centered with breathing room, no text, no logos, no signage lettering, no watermarks, no brand marks, no recognizable faces (people may appear from behind or small in the distance).

Subjects:
- vinwonders.png: a colourful amusement park with a ferris wheel and roller coaster at golden hour, Vietnam coastal resort.
- winmart.png: a bright modern supermarket aisle with fresh fruit and a shopping basket in the foreground.
- xanhsm.png: a teal-green electric taxi car driving on a clean modern Vietnamese city street at dusk.
- vinpearl.png: a luxury beach resort infinity pool with palm trees and a calm sea.
- vinmec.png: a calm, modern hospital reception lobby with soft daylight and plants.
- vinbus.png: a modern electric city bus at a clean bus stop in a green urban boulevard.
- vincom.png: an upscale shopping mall food court with warm lighting and plated dishes in the foreground.

When done, print the seven file paths. Do not modify any other files.
```

## v2 — 2026-12-01 (thay v1)

User: "gen hình lại cho voucher hình khác style simple hiện đại hơn". Codex image_gen, bảy lần gọi, không ảnh tham chiếu. Export đè `public/shopping/offers/*.webp`, Sharp cover 640 × 640, webp q84.

```text
Use your built-in image generation tool (image_gen) to create SEVEN square (1:1) images for voucher cards in a premium, modern membership app. One image_gen call per file. Save PNGs in the current directory with exactly these names: vinwonders.png, winmart.png, xanhsm.png, vinpearl.png, vinmec.png, vinbus.png, vincom.png.

Style (same for all seven, must look like one set): simple, modern, minimal still-life. ONE clean object, centered, soft studio light, gentle soft shadow, on a single flat pastel background colour with a subtle gradient. Matte, smooth surfaces, rounded forms, slightly 3D render look (clay/soft-plastic), lots of negative space. No people, no hands, no text, no numbers, no logos, no signage, no watermark, no busy scenery.

Subject and background colour:
- vinwonders.png: a small ferris wheel object, soft sky-blue background.
- winmart.png: a shopping basket with a few fresh fruits, soft mint background.
- xanhsm.png: a compact teal electric car, soft aqua background.
- vinpearl.png: a beach umbrella with a folded towel, soft sand-beige background.
- vinmec.png: a stethoscope shaped into a heart, soft lilac background.
- vinbus.png: a small green electric bus, soft pale-green background.
- vincom.png: a bowl of noodles with chopsticks, soft peach background.

When done, print the seven file paths. Do not modify any other files.
```

## v3 — 2026-12-01 (thay v2)

User: "gen hình background voucher khác dùng brand simple hơn". Nền màu brand trơn + 1 vật thể trắng tối giản. Export đè `public/shopping/offers/*.webp`, 640 × 640, webp q84.

```text
Use your built-in image generation tool (image_gen) to create SEVEN square (1:1) images for voucher cards in a premium, modern membership app. One image_gen call per file. Save PNGs in the current directory with exactly these names: vinwonders.png, winmart.png, xanhsm.png, vinpearl.png, vinmec.png, vinbus.png, vincom.png.

Style (identical for all seven, one coherent set): very simple and modern. A SOLID flat background in the brand colour (no gradient, no texture, no scene), and ONE small minimal object centered with generous empty space around it (object ~45% of the frame). The object is a clean, smooth, matte 3D render in white/off-white with a few accents of a lighter tint of the brand colour, soft even studio light and a very soft short shadow. No people, no hands, no text, no numbers, no logos, no signage, no watermark.

Brand colour (background) and object:
- vinwonders.png: warm orange background; a small ferris wheel.
- winmart.png: bright red background; a shopping bag.
- xanhsm.png: teal-cyan background; a compact electric car.
- vinpearl.png: deep navy blue background; a beach umbrella.
- vinmec.png: medical blue background; a heart with a small plus sign.
- vinbus.png: fresh green background; a small electric bus.
- vincom.png: deep burgundy-red background; a bowl of noodles.

When done, print the seven file paths. Do not modify any other files.
```

## v4 — 2026-12-01 (thay v3, theo VinClub Brand Guideline)

User: "xem lại brand để design lại background voucher". Màu: Deep Ocean #0A1D36, Wine Red #9E0025, Key Black #292728, Primary Gold #D9B06F; giấy vân + ép nhũ vàng nét mảnh.

```text
Use your built-in image generation tool (image_gen) to create SEVEN square (1:1) voucher card images for VinClub, a premium luxury loyalty programme. One image_gen call per file. Save PNGs in the current directory with exactly these names: vinwonders.png, winmart.png, xanhsm.png, vinpearl.png, vinmec.png, vinbus.png, vincom.png.

Follow the VinClub brand guideline strictly:
- Brand palette ONLY: Primary Deep Ocean navy #0A1D36, Wine Red #9E0025, Key Black #292728, Primary Gold #D9B06F (gold foil). No other colours.
- Material: fine textured premium paper / linen card stock as the flat background, with a subtle soft vignette; the object is embossed gold foil (hot-stamped, slightly raised, warm metallic sheen), like the VinClub business cards and membership box.
- Minimal and refined: ONE simple object drawn as an elegant thin-line, embossed gold-foil emblem, centered, about 40% of the frame, lots of empty space. Warm soft light from top-left. Luxurious, calm, consistent as one set.
- No text, no letters, no numbers, no logos, no people, no extra decoration.

Background colour and gold-foil emblem:
- vinwonders.png: Deep Ocean navy paper; a ferris wheel emblem.
- winmart.png: Wine Red paper; a shopping bag emblem.
- xanhsm.png: Key Black paper; a compact car emblem.
- vinpearl.png: Deep Ocean navy paper; a beach umbrella emblem.
- vinmec.png: Wine Red paper; a heart with a small plus sign emblem.
- vinbus.png: Key Black paper; a city bus emblem.
- vincom.png: Deep Ocean navy paper; a bowl with chopsticks emblem.

When done, print the seven file paths. Do not modify any other files.
```

## v5 — 2026-12-01 minh hoạ chi tiết (user "voucher gen hình khác illus chi tiết")

```text
Use your built-in image generation tool (image_gen) to create SEVEN square (1:1) DETAILED ILLUSTRATIONS for VinClub voucher cards, one call per file, PNGs in the current directory named exactly: vinwonders.png, winmart.png, xanhsm.png, vinpearl.png, vinmec.png, vinbus.png, vincom.png.

One consistent set. Style: rich, detailed editorial illustration (fine gouache / risograph-like texture, delicate linework, layered depth, small charming details), elegant and premium, NOT flat clip-art, NOT 3D render. Palette strictly based on the VinClub brand: Deep Ocean navy #0A1D36, Wine Red #9E0025, Key Black #292728, Primary Gold #D9B06F, with warm ivory/cream highlights and soft tonal variations of those colours only. Each image a full-bleed scene, centred composition, readable at small size. No text, no letters, no numbers, no logos, no brand names.

- vinwonders.png (navy dominant): an amusement park at dusk — ferris wheel, roller coaster loop, castle towers, tiny gold lights and fireworks.
- winmart.png (wine red dominant): an overflowing shopping basket of fresh produce — fruit, bread, flowers, groceries — on a market counter.
- xanhsm.png (key black dominant): a modern electric taxi gliding through a night city street with glowing gold street lamps.
- vinpearl.png (navy dominant): a luxury beach resort — infinity pool, palm trees, sun loungers and umbrella, sea and sunset.
- vinmec.png (wine red dominant): a calm premium clinic scene — stethoscope, heart symbol, plants, soft light through a window.
- vinbus.png (key black dominant): an electric city bus at a stylish bus stop with trees and city skyline.
- vincom.png (navy dominant): an elegant shopping mall atrium with a gourmet dining table — bowl of noodles with chopsticks, dishes, warm pendant lights.

When done, print the seven file paths. Do not modify any other files.
```
