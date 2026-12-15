# Khuôn mặt mẫu eKYC (10/12/2026)

Huy 10/12 "hình người gen hình mặt khác vào". Một người hư cấu dùng chung cho ảnh thẻ CCCD và selfie. Codex image_gen; illustrator gen, visual-reviewer PASS vòng 1.

- A (ảnh thẻ, 768×1024) → ghép vào ô ảnh thẻ x26 y124 191×262, bo 9 (phóng 1.18): `public/driver-care/activation/cccd-front-qr.webp`, `public/driver-care/optimized/7cc53947ede82ff6c9ea.webp` (driver-cccd-front); bản chân dung `public/driver-care/optimized/557f9ad20de4117b4825.webp` (driver-portrait).
- B (selfie 1280×720, -i A) → cắt 86% bề ngang từ mép trên, 643×360: `public/core-wallet/qr-pay/face-photo.webp`.

## Prompt A

```text
Use the image_gen tool to generate ONE photorealistic image and save it in the current directory as id-portrait-1.png (portrait 3:4, 768x1024). Do not write any code or other files.

Image: official ID-card photo of a fictional Vietnamese man, about 33 years old. oval face with a softly rounded jaw and full cheeks, slightly wider nose, thick straight eyebrows, short neat black hair with a clean side part on his left, combed smoothly to the side, tidy short sides. Clean-shaven, no stubble, no mustache. Neutral calm expression, mouth closed, eyes open looking straight into the camera. No glasses, no jewelry, no earrings. Wearing a plain white collared shirt, top button open, no tie, no logo. Straight-on frontal head-and-shoulders framing: top of the head about 10% from the top edge, face centered horizontally, shoulders fill the bottom edge of the frame. Plain flat uniform cool light grey background (#CDD0D6), no gradient, no texture. Soft even studio lighting, no harsh shadows, natural realistic skin texture with pores, true-to-life color, sharp focus. Clearly a fictional person who must not resemble any real or famous person. No text, no border, no watermark, no frame.
```

## Prompt B

```text
Use the image_gen tool to generate ONE photorealistic image and save it in the current directory as selfie.png (landscape 16:9, 1280x720). Use the attached reference image as the identity reference. Do not write any code or other files.

Image: the SAME man as in the attached reference photo; keep his identity identical: same face shape, same eyes, eyebrows, nose, mouth, ears, skin tone, and the same short neat black hair with the same side part. Clean-shaven. Front-facing selfie as captured by a face-verification phone camera: head straight, looking directly into the camera, neutral calm expression, mouth closed, eyes open. No glasses, no jewelry. Wearing the same plain white collared shirt. Framing: landscape 16:9, face centered horizontally, eyes at about 43% of the frame height from the top, face (chin to hairline) about 70% of the frame height, bare neck and the shirt collar/shoulders visible at the bottom edge. Pure white seamless background (#FFFFFF), no gradient, no objects. Soft even studio lighting, natural realistic skin texture, sharp focus. No phone, no hands, no text, no UI overlay, no border, no watermark.
```
