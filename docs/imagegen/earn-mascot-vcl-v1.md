# Linh vật Chuỗi sinh lời — VinClub v1 (Huy 10/12)

Huy 10/12: "chỗ con linh vật dùng icon" (Figma k8O71GbRiiWsL0xG0f1qSh, section Streak State 40057694:272161, component Mascot 40057694:272381: Chưa nạp 272398 · Đứt chuỗi 272396 · Ít 272392 · Vừa 272386 · Nhiều 272382), rồi "gen con linh vật … phải style của VCL".

Tool: Codex image_gen (transparent_background), 5 lần gọi. Ref: 5 export Figma (tư thế, trạng thái, số xu) + họ VCL glass-champagne-v3 (illustration/saving, coin, safe; service/earn-coins).

Hậu kỳ (sharp): alpha < 24 → 0, contain vào 782×500 (cùng khung Figma, giữ tỉ lệ giữa các trạng thái) (vòng 1, có đống xu — không dùng). GSM dùng export Figma gốc mascot-{…}.webp.

Runtime: client.tsx ô Chuỗi sinh lời — chưa nạp · đứt chuỗi (có số dư, 0 ngày) · ≤5 ngày · ≤10 ngày · >10 ngày.



## Prompt



```text

Use the image_gen tool to generate 5 separate images (five separate calls, transparent_background true), and save them as PNG files in the current directory named vcl-chua-nap.png, vcl-dut-chuoi.png, vcl-it.png, vcl-vua.png, vcl-nhieu.png. Do not edit any other file. Reply with the five file paths.

Attached references:
- ref-figma-chua-nap.png, ref-figma-dut-chuoi.png, ref-figma-it.png, ref-figma-vua.png, ref-figma-nhieu.png = APPROVED mascot character, poses and states (subject, pose, expression, number of coins) ONLY. Keep the same character design: a small round-headed robot sprout mascot with a leaf sprout on top, big eyes on a dark visor face, short arms. Do NOT copy its teal/green cartoon colour scheme.
- ref-vcl-saving.png, ref-vcl-coin.png, ref-vcl-safe.png, ref-vcl-earn-coins.png = APPROVED VinClub (VCL) visual family: copy the MATERIALS, palette, lighting and finish exactly — opal / pearly white glass, satin silver metal, warm champagne-gold accents, solid brushed-gold coins with reeded rims, soft large key light upper-left, restrained reflections, premium and calm.

Style for all five: the mascot re-rendered in the VinClub family: body in pearly opal glass with satin-silver joints, face visor deep glossy charcoal with soft warm-white glowing eyes, the leaf sprout in champagne gold (not green, not teal), coins are solid brushed gold like ref-vcl-coin.png. No teal, no cyan, no saturated green anywhere. Same camera, scale and framing as the matching figma reference (wide 782x500 canvas, character centred low). True transparent alpha with a clean cutout; no floor, no cast shadow, no background, no sparkles, no glitter, no bloom, no text, numbers, logos or watermark. Must stay readable at 120px wide.

States (match each figma reference's pose and coin amount):
1. vcl-chua-nap.png (from ref-figma-chua-nap.png): never deposited — mascot happily hugging a small stack of gold coins.
2. vcl-dut-chuoi.png (from ref-figma-dut-chuoi.png): streak broken — mascot sitting alone, sad face, no coins.
3. vcl-it.png (from ref-figma-it.png): short streak — mascot on a small pile of gold coins.
4. vcl-vua.png (from ref-figma-vua.png): medium streak — bigger pile of gold coins, one coin flying.
5. vcl-nhieu.png (from ref-figma-nhieu.png): long streak — mascot cheerful on a large spread of gold coins filling the width (transparent background, no yellow fill).
```


## Vòng 2 — chỉ linh vật, không xu (Huy 10/12 "chỉ con linh vật ko có đống tiền", "khóc cười vui")

Ref: hai ảnh vòng 1 (đứt chuỗi, ít) làm mẫu nhân vật. Chọn 3 biểu cảm: khóc (solo-dut-chuoi) · cười (solo-it) · vui (solo-nhieu). Hậu kỳ: alpha < 24 → 0, contain 512×512 → public/ui-templates/sumeria/vsp/earn/mascot-vcl-{khoc,cuoi,vui}.webp. Runtime: đứt chuỗi = khóc · chưa nạp / ≤ 5 ngày = cười · > 5 ngày = vui.

```text
Use the image_gen tool to generate 5 separate images (five separate calls, transparent_background true), and save them as PNG files in the current directory named solo-chua-nap.png, solo-dut-chuoi.png, solo-it.png, solo-vua.png, solo-nhieu.png. Do not edit any other file. Reply with the five file paths.

Attached references: ref-vcl-character.png and ref-vcl-happy.png = the APPROVED VinClub mascot. Keep this exact character design, materials and finish in every image: small round robot with pearly opal glass body, satin-silver joints, deep glossy charcoal visor face with warm-white glowing eyes, champagne-gold leaf sprout on top, soft large key light upper-left, restrained reflections.

IMPORTANT: ONLY the mascot. NO coins, no coin pile, no money, no props, no objects at all. True transparent alpha, clean cutout, no floor, no cast shadow, no background, no sparkles, no glitter, no text, numbers, logos or watermark. Same camera and the same mascot size in all five images, character centred on a square canvas with generous padding, readable at 64px.

States (only expression and pose change):
1. solo-chua-nap.png: never deposited — friendly, curious, waving one hand, inviting.
2. solo-dut-chuoi.png: streak broken — sitting down, sad face with a small tear, shoulders dropped.
3. solo-it.png: short streak — standing, happy smile with squinting happy eyes.
4. solo-vua.png: medium streak — excited, both arms raised, big smile, small warm-gold burst lines near the head.
5. solo-nhieu.png: long streak — very proud and joyful, jumping in the air with arms up, star-shaped glowing eyes.
```


## Vòng 3 — gần bản gốc, clean (Huy 10/12 "con đó xấu gen cho giống gốc 1 chút và clean")

Ref: export Figma gốc (nhân vật, tư thế) + coin/safe VCL chỉ để lấy màu. Thân trắng satin mờ, khớp bạc, mặt than, mầm vàng champagne; bỏ ánh cầu vồng. Chọn khoc-b · cuoi-a · vui-b → mascot-vcl-{khoc,cuoi,vui}.webp (thay vòng 2).

```text
Use the image_gen tool to generate 6 separate images (six separate calls, transparent_background true), and save them as PNG files in the current directory: khoc-a.png, khoc-b.png, cuoi-a.png, cuoi-b.png, vui-a.png, vui-b.png. Do not edit any other file. Reply with the six file paths.

Attached references:
- ref-figma-character.png, ref-figma-khoc.png, ref-figma-cuoi.png, ref-figma-vui.png = the ORIGINAL approved mascot. Stay VERY CLOSE to it: same character design, same chunky proportions (big round helmet head, small rounded body, short stubby arms and legs), same big dark visor face with simple glowing eye and mouth shapes, same two-leaf sprout on top, same cute soft-toy 3D look, same pose and expression for each state. IGNORE all coins and the yellow background in these references.
- ref-vcl-coin.png, ref-vcl-safe.png = VinClub colour/material family, used ONLY for the colours.

Recolour only: body and helmet in clean soft white (smooth matte-satin, like the white parts of the original), joints and small details in soft satin silver, visor face deep charcoal with warm-white glowing eyes and mouth, the two-leaf sprout in warm champagne gold. NO teal, no cyan, no green. NO iridescent / rainbow / pearl sheen, no glitter, no sparkles, minimal clean reflections, smooth simple shading — clean and calm, premium. Same soft studio light as the original.

ONLY the mascot: no coins, no money, no props, no burst lines. True transparent alpha, clean cutout, no floor, no cast shadow, no background, no text, logos or watermark. Square canvas, character centred with generous padding, same size in all images, readable at 64px.

Images (a and b = two slightly different takes of the same state):
- khoc-a.png, khoc-b.png: sad / crying — pose and face like ref-figma-khoc.png (sitting, sad eyes, a small tear).
- cuoi-a.png, cuoi-b.png: smiling — face like ref-figma-cuoi.png (happy squinting smile), standing, relaxed.
- vui-a.png, vui-b.png: joyful — face like ref-figma-vui.png (very happy, eyes closed in laughter), arms raised cheerfully.
```


## Vòng 4 — giống GSM hơn, ngồi trên đống xu (Huy 10/12 "cho nằm trên đống tiền ở góc chuỗi và con đó giống GSM hơn, clean hơn")

Ref: 5 export Figma gốc (vẽ lại đúng nhân vật, chỉ đổi màu) + coin VCL. Đống xu gọn, cao dần theo trạng thái. Chọn khoc-a · cuoi-a · vui-b → mascot-vcl-{khoc,cuoi,vui}.webp (thay vòng 3).

```text
Use the image_gen tool to generate 6 separate images (six separate calls, transparent_background true), and save them as PNG files in the current directory: khoc-a.png, khoc-b.png, cuoi-a.png, cuoi-b.png, vui-a.png, vui-b.png. Do not edit any other file. Reply with the six file paths.

Attached references:
- ref-figma-chua-nap.png, ref-figma-dut-chuoi.png, ref-figma-it.png, ref-figma-vua.png, ref-figma-nhieu.png = the ORIGINAL GSM mascot. Reproduce this character AS CLOSELY AS POSSIBLE: identical head/helmet shape and proportions, identical visor face and simple glowing eye/mouth shapes, identical two-leaf sprout, identical stubby arms and legs, identical soft-toy 3D rendering style, simple smooth shading, few clean highlights. It must look like the same character, only recoloured.
- ref-vcl-coin.png = the coin to use: solid brushed-gold coin with reeded rim, plain faces.

Recolour: body/helmet clean soft white (smooth satin), the teal parts become soft satin silver, visor deep charcoal with warm-white glowing face, the two leaves warm champagne gold. No teal, no cyan, no green, no rainbow / iridescent sheen, no glitter, no sparkles, no burst lines. Clean and simple.

Composition for every image: the mascot SITTING ON TOP of a compact, neat, rounded pile of gold coins (coins like ref-vcl-coin.png, tidy, not scattered, no coins flying). Pile and mascot together form one compact rounded group that fits a square, centred with generous padding, viewed slightly from the front-right. True transparent alpha, clean cutout, no floor, no cast shadow, no background, no text, numbers, logos or watermark. Readable at 72px. Same camera and mascot size in all six.

States (a and b = two takes):
- khoc-a.png, khoc-b.png: streak broken — mascot sitting on a very small low pile (just a few coins), sad face with a small tear, like ref-figma-dut-chuoi.png.
- cuoi-a.png, cuoi-b.png: short streak — mascot sitting on a small pile, happy squinting smile, like ref-figma-it.png.
- vui-a.png, vui-b.png: long streak — mascot sitting on a taller fuller pile, joyful laughing face with one arm raised, like ref-figma-nhieu.png.
```


## Vòng 5 — lá xanh lá, formal hơn, xu đơn giản (Huy 10/12 "con này phải màu xanh lá … formal hơn", "đồng xu phải simple hơn")

Ref: 3 ảnh vòng 4 (nhân vật, tư thế, đống xu) + export Figma gốc (chỉ lấy ý lá xanh). Hậu kỳ: alpha < 24 → 0, contain 512×512, không trim (giữ cùng cỡ linh vật). Chọn khoc-a · cuoi-a · vui-b → mascot-vcl-{khoc,cuoi,vui}.webp (thay vòng 4).

```text
Use the image_gen tool to generate 6 separate images (six separate calls, transparent_background true), and save them as PNG files in the current directory: khoc-a.png, khoc-b.png, cuoi-a.png, cuoi-b.png, vui-a.png, vui-b.png. Do not edit any other file. Reply with the six file paths.

Attached references:
- ref-current-khoc.png, ref-current-cuoi.png, ref-current-vui.png = the CURRENT mascot on a coin pile. Keep the same character (round white helmet head, dark visor face with simple glowing eyes and mouth, two-leaf sprout, short stubby arms and legs), the same pose and expression per state, the same composition (mascot sitting on top of a compact rounded coin pile), same camera and framing.
- ref-gsm-original.png = the original character, used ONLY for the green leaf sprout idea. Ignore its coins, background and teal limbs.

Changes:
1. The two-leaf sprout is GREEN: a calm, deep natural green (like a fresh leaf, slightly desaturated, refined), smooth satin finish. Not teal, not cyan, not neon, not lime.
2. More FORMAL and premium: calmer, more composed proportions and expression, refined clean white satin body, soft satin-silver joints, deep charcoal visor with soft warm-white eyes and mouth. Minimal, restrained, elegant, like a premium banking app mascot. No cartoon exaggeration, no glitter, no sparkles, no iridescent sheen, no burst lines.
3. SIMPLE coins: plain smooth gold discs with a simple thin raised rim, flat faces, NO reeded/ridged edges, no engraving, no symbols. Soft matte-satin gold, few clean highlights. Fewer coins, neatly stacked in a tidy low rounded pile, not scattered.

True transparent alpha, clean cutout, no floor, no cast shadow, no background, no text, numbers, logos or watermark. Square canvas, group centred with generous padding, same mascot size in all six, readable at 72px.

States (a and b = two takes):
- khoc-a.png, khoc-b.png: streak broken — sitting on a very small low pile (a few coins), sad face with a small tear.
- cuoi-a.png, cuoi-b.png: short streak — sitting on a small pile, gentle happy smile.
- vui-a.png, vui-b.png: long streak — sitting on a taller fuller pile, joyful face, one arm raised.
```
