# Earn service icon — coins v1 (Huy 09/12)

Huy 09/12: "gen lại icon service sinh lời theo hình đã chốt theo style của Vinclub". Hình chốt: Figma Nlsi1Fg4oCktsOZSM2epgf node 40027704:72008 (ba chồng xu tăng dần + mũi tên xanh). Tool: Codex image_gen (transparent_background), ref: service--deposit, service-uber-v3 fund/insurance, crop hình chốt. Visual reviewer: vòng 1 FAIL (xu opal trắng giống database, mũi tên xanh kẹo, đốm sáng, alpha bẩn) → vòng 2 PASS, chọn cand-2.

Hậu kỳ (sharp): alpha < 40 → 0 (RGB+A), cắt theo bbox alpha > 128, đặt giữa khung vuông vật thể 78%, 1024 master → runtime public/visual-system/glass-champagne-v3/service/earn-coins.webp 512×512 (manifest service--earn-coins, status candidate chờ Huy chốt).

Runtime: app/(core)/(vsp)/sinhloi/earn-service-icon.tsx (theo <html data-brand>; VinClub icon mới; GSM và ?earnIcon=v1 icon cũ earn-hero-chart.webp).

## Prompt (vòng 2)

```text
Use the image_gen tool to generate 3 separate candidate images (three separate calls, transparent_background true), then save them as PNG files in the current directory named cand-1.png, cand-2.png, cand-3.png. Do not edit any other file. Reply with the three file paths.

Attached references:
- ref-deposit.png = APPROVED VinClub service icon "deposit": copy its COIN material (solid brushed-gold disc with reeded rim) and its ARROW (deep emerald green, thick block of even width with a soft bevel) exactly.
- ref-fund.png, ref-insurance.png = APPROVED family finish: opal glass + satin silver + soft studio light, camera.
- ref-figma-coins-big.png = APPROVED subject and layout ONLY (three coin stacks short/medium/tall left to right, bold arrow rising lower-left to upper-right behind them). Do not copy its flat cartoon style.

Prompt:
Create one VSP service asset matching the attached approved VinClub family (deposit, safe, shield). Soft large key light upper-left, neutral studio fill, restrained reflections, no external shadow or floor, no sparkles, no glitter specks, no bloom, no rainbow glints, no ghost edges, no haze. Camera: restrained three-quarter product view, yaw about 15 degrees showing the right side, elevation about 10-12 degrees (top faces of coins only slightly visible), long lens, no wide-angle. The icon must remain recognizable at 44px. True transparent alpha with a clean hard cutout: background pixels fully transparent, no grey or coloured fringe. Square 1024 frame, full object centred, object about 75% of the canvas width, nothing cropped. No text, no currency symbol, no watermark, no UI label.
Subject: three stacks of coins side by side rising left to right (2, 3 and 4 coins), plus one bold upward arrow from lower-left to upper-right behind and above the stacks.
Role: service icon (Sinh lời / earn growth).
Material pattern: coins are solid brushed-gold discs exactly like the coin in ref-deposit.png, thin realistic coin thickness with reeded edges, faces plain (no symbols); each stack sits on one slim satin-silver base plate (family structural metal). 
Fixed dark parts: none.
Accent: the arrow is the same deep emerald green as the ref-deposit.png arrow, glossy enamel, a thick chunky block of EVEN width along its whole length with a soft bevel and a big triangular head; the tail is a flat cut end, not tapered. Green only on the arrow.
Reference camera: ref-deposit.png / ref-fund.png.
Intended display size: 40-48px.
Keep the approved family silhouette, framing and lighting.
```
