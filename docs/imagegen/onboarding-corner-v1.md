# Minh hoạ corner case Onboarding v1

- 02/12/2026 · Codex CLI image_gen, alpha. Tham chiếu glass-champagne-v3/illustration bank-link-failed, otp-setup, safe.
- Export public/driver-care/activation/corner/{device-blocked,account-blocked,app-update}.webp 400×400, đệm 10%.

```text
Use your built-in image generation tool (image_gen) with transparent_background true to create THREE status illustrations for a mobile wallet app's error screens, one call each. Save as PNG in the current directory named exactly device-blocked.png, account-blocked.png, app-update.png (square, at least 512x512, true alpha).

Attached references (bank-link-failed, otp-setup, safe) are the app's CURRENT illustration family: premium opal/pearly glass with satin silver, a few brushed champagne-gold accents, and a small glossy red error badge with white X where needed. Match their material, lighting (soft studio light from upper left), near-frontal three-quarter camera, framing and scale exactly so they read as one set. One simple isolated composition centred, about 75% of the square, readable at 120px. No text, letters, numbers, logos, floor, pedestal, glow, sparkles or cast shadow. TRUE transparent background.

Subjects:
1. device-blocked.png — a pearly glass smartphone (blank screen) with a small glossy red circular badge with a white X at its lower right (device not supported / not allowed).
2. account-blocked.png — a pearly glass user profile card (simple person silhouette in satin silver) with a small glossy red circular badge with a white X at lower right (account cannot be activated).
3. app-update.png — a pearly glass smartphone with a champagne-gold circular badge containing a white upward arrow at lower right (update the app).

When done, print the three file paths. Do not modify any other files.
```

## v2 (02/12, user 'các illus ko consistent camera góc')
Tạo lại account-blocked + app-update theo master device-blocked (cùng góc máy, phối cảnh, cỡ huy hiệu).
```text
Use your built-in image generation tool (image_gen) with transparent_background true to create TWO illustrations, one call each, saved as PNG in the current directory named exactly account-blocked-v2.png and app-update-v2.png (square, at least 512x512, true alpha).

Attached image 1 (master.png) is the MASTER of this illustration set: a pearly glass smartphone with satin silver frame, seen from a slight three-quarter angle rotated to the RIGHT (we see its right side edge), with a glossy red error badge at lower right. Both new images MUST use EXACTLY the same camera angle, rotation direction, perspective, object height in frame, lighting from upper left, materials and badge size/position as the master so the three look like one consistent set side by side. Same pearly glass + satin silver + champagne gold accent materials. One object, centred, about 75% of the square. No text, letters, numbers, logos, floor, pedestal, glow, sparkles or cast shadow. TRUE transparent background.

1. account-blocked-v2.png — the same smartphone body as the master (same angle/rotation), with a simple satin-silver person silhouette and two short silver lines on its screen (a profile card UI), and the same glossy red circular badge with white X at the lower right.
2. app-update-v2.png — the same smartphone as the master (same angle/rotation, blank pearly screen), but the badge at the lower right is champagne-gold with a white upward arrow, same badge size/position as the master.

When done, print the two file paths. Do not modify any other files.
```

## rules-prohibited (02/12, màn A-rules — user "hình khác")

Ref: glass-champagne-v3 contract-pending + bank-link-failed. Codex exec -i (prompt qua stdin):

```
Create ONE new 3D illustration in exactly the same visual style as the two reference images (glass-champagne-v3 set): frosted white glass + brushed silver/chrome metal, deep navy blue accents, small crimson red accent badge, soft studio light from top-left, same camera angle (slight 3/4 front view, eye level, no tilt), same scale/padding, pure transparent background, no text, no letters, no numbers.
Subject: "prohibited actions / rules you must not break" — a frosted glass document sheet (rules list) with a few short navy lines, slightly tilted, and in front-right a round crimson red badge with a white prohibition sign (circle with diagonal slash). Simple, clean, few shapes.
Output: a 1024x1024 PNG with transparent background saved as rules-prohibited.png in the current directory.
```

## story-hand qr/nfc/face + lock-open (02/12, user "gen hình detail hơn như figma có tay", "ổ khoá mở kì")

```
Create ONE 3D illustration for an onboarding step "Scan the QR code on the citizen ID card": a stylized realistic human hand (soft matte skin, simple, no nails detail) holding a modern smartphone; the phone screen shows a camera viewfinder framing a glass chip ID card (card has a small square QR area and a gold chip, no readable text); two green glass scan-corner brackets around the card on screen. Composition like the GSM reference (hand from bottom-right holding the phone). Same visual style as the reference images: frosted clear glass + polished champagne silver/chrome metal, soft studio light from top-left, 3/4 front camera at eye level, clean, premium, no text, no letters, no numbers, transparent background, 1024x1024 PNG. Green accents #1fb07a for scan corners only. Save as story-qr.png in the current directory.
```

```
Create ONE 3D illustration for an onboarding step "Read the ID card chip via NFC": a stylized realistic human hand (soft matte skin) holding a glass chip ID card with a gold chip against the BACK of a modern smartphone (top area), with 2-3 soft green glass NFC wave arcs between card and phone. Composition like the GSM reference (hand from bottom-right). Same visual style as the reference images: frosted clear glass + polished champagne silver/chrome metal, soft studio light from top-left, 3/4 front camera at eye level, clean, premium, no text, no letters, no numbers, transparent background, 1024x1024 PNG. Green accents #1fb07a for the NFC waves only. Save as story-nfc.png in the current directory.
```

```
Create ONE 3D illustration for an onboarding step "Face verification": a stylized realistic human hand (soft matte skin) holding a modern smartphone in selfie position; the phone screen shows a simple friendly glass face bust inside an oval face frame with green glass scan-corner brackets. Composition like the GSM reference (hand from bottom-right holding the phone). Same visual style as the reference images: frosted clear glass + polished champagne silver/chrome metal, soft studio light from top-left, 3/4 front camera at eye level, clean, premium, no text, no letters, no numbers, transparent background, 1024x1024 PNG. Green accents #1fb07a for scan corners only. Save as story-face.png in the current directory.
```

```
Create ONE 3D illustration of an UNLOCKED padlock, matching lock.png exactly (same glass body, same black keyhole, same camera, same size and position). The shackle must be clearly OPEN: the left leg of the shackle is pulled fully out of the body and lifted up, the shackle rotated ~30 degrees so there is an obvious gap between the left leg and the body; the right leg stays inserted. It must read instantly as "unlocked". Same visual style as the reference images: frosted clear glass + polished champagne silver/chrome metal, soft studio light from top-left, 3/4 front camera at eye level, clean, premium, no text, no letters, no numbers, transparent background, 1024x1024 PNG. Save as lock-open.png in the current directory.
```

## story-hand v2 minh hoạ (02/12, user "ko dùng hình thật dùng illus thôi")

```
One illustration: a stylized glass hand holding a stylized phone; on the phone screen a simplified glass ID card with a gold chip and a small QR square, framed by two green glass scan corners. STYLIZED 3D ILLUSTRATION, NOT photorealistic, NOT a photo: match the reference icon set exactly — frosted white glass + brushed silver/chrome + champagne gold details, deep navy blue accents, soft studio light from top-left, smooth simplified shapes, few details, toy-like rounded forms. The hand is a simplified stylized hand made of frosted white glass with silver edges (no skin, no nails, no realistic anatomy). The phone is a simplified glass/silver phone (no real brand, no camera bump details). Green glass accents (#1fb07a) only for scan corners / NFC waves. Transparent background, no text, no letters, no numbers, 1024x1024 PNG, subject centered with ~8% padding. Save as story-qr.png in the current directory.
```

```
One illustration: a stylized glass hand holding a simplified glass ID card with a gold chip against the back of a stylized silver phone, with 3 green glass NFC wave arcs between them. STYLIZED 3D ILLUSTRATION, NOT photorealistic, NOT a photo: match the reference icon set exactly — frosted white glass + brushed silver/chrome + champagne gold details, deep navy blue accents, soft studio light from top-left, smooth simplified shapes, few details, toy-like rounded forms. The hand is a simplified stylized hand made of frosted white glass with silver edges (no skin, no nails, no realistic anatomy). The phone is a simplified glass/silver phone (no real brand, no camera bump details). Green glass accents (#1fb07a) only for scan corners / NFC waves. Transparent background, no text, no letters, no numbers, 1024x1024 PNG, subject centered with ~8% padding. Save as story-nfc.png in the current directory.
```

```
One illustration: a stylized glass hand holding a stylized phone in selfie position; on the screen a simple friendly glass face bust in an oval frame with two green glass scan corners. STYLIZED 3D ILLUSTRATION, NOT photorealistic, NOT a photo: match the reference icon set exactly — frosted white glass + brushed silver/chrome + champagne gold details, deep navy blue accents, soft studio light from top-left, smooth simplified shapes, few details, toy-like rounded forms. The hand is a simplified stylized hand made of frosted white glass with silver edges (no skin, no nails, no realistic anatomy). The phone is a simplified glass/silver phone (no real brand, no camera bump details). Green glass accents (#1fb07a) only for scan corners / NFC waves. Transparent background, no text, no letters, no numbers, 1024x1024 PNG, subject centered with ~8% padding. Save as story-face.png in the current directory.
```

## story-hand face v3 (02/12, user "cái này xấu quá … gen hình khác")
Master = story-hand/qr.webp (cùng tay, máy, màn navy, cổ tay bạc); chỉ đổi nội dung màn: bóng người kính mờ (không mắt/miệng) + 4 góc quét xanh. Codex exec -i master-qr.png, prompt ở scratchpad facegen/prompt.txt (không vạch quét, không line sáng).
