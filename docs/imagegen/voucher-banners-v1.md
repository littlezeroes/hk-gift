# Đổi ưu đãi — banner Chi tiết voucher v1

- Ngày: 2026-12-04
- Công cụ: Codex CLI 0.162.1, built-in `image_gen`, hai lần `codex exec --skip-git-repo-check -s workspace-write -C <thư mục trống> - < prompt.txt` chạy song song (6 + 6 ảnh), 1536 × 1024. Không ảnh tham chiếu.
- Tham chiếu thị giác (chỉ để viết prompt, không gửi cho Codex): ảnh chụp app VinClub production — banner = key visual chiến dịch (nền màu thương hiệu, ảnh chủ thể, tiêu đề lớn), lấp đầy thanh trạng thái + header ở Chi tiết voucher; Figma "VinClub · Sitemap STAGING" › Luồng 13 (13-01, 13-08, 13-09, 13-11).
- Export: `public/vinclub-vouchers/banners/{cw,cww,cgs,cb,cvp,cvm,cw100,cvpmeal,cgs30,cww50,cfood,default}.webp` — Sharp cắt 16:9 căn đáy (bỏ 160 px trên cùng của 1024: prompt giữ 38% trên cho header, 15% dưới cho thẻ), 1080 × 608, webp q82, tổng ~500 KB.
- Dùng ở: `registry/features/utilities/voucher` — `bannerOf(v)` (`/vinclub-vouchers/banners/<id>.webp`), `DEFAULT_BANNER` khi voucher không có banner (v1 13-01, 13-09); banner là `backdrop` của `Phone` (lấp status bar + header, user 04/12 "voucher bg fill the entire header like v1").
- Không logo trong ảnh: logo thật (`/vinclub-vouchers/logos-cut`) nằm trên thẻ tóm tắt.

## Prompt nguyên văn — lần A

```text
Use your built-in image generation tool (image_gen) to create SIX landscape (3:2, 1536x1024) promotional banner images. One image_gen call per file. Save PNGs in the current directory with exactly these names: cw.png, cww.png, cgs.png, cb.png, cvp.png, cvm.png.

They must look like real in-app voucher campaign banners (key visuals) in a premium Vietnamese membership app: a clean brand-coloured background with a soft gradient and a few subtle soft geometric shapes, ONE photographic subject on the right half (people, when present, look natural, friendly and Southeast Asian), and ONE large short headline in a bold modern sans-serif on the left half, written exactly as given, with the small word "VOUCHER" in letter-spaced caps just above it. Bright, polished, high-end advertising look, consistent as one set.

Layout rules (the app draws its own status bar and header over the TOP and a white card over the BOTTOM): keep the top 38% of the image as calm background only (no text, no faces, no important detail there); keep the bottom 15% calm background only; place the subject and the headline inside the middle band. Landscape 3:2 (1536x1024).

Hard constraints: no logos, no brand marks, no other words or numbers than the given headline and "VOUCHER", no watermarks, no QR codes, no UI elements.

Files (background colour · subject · headline):
- cw.png: warm supermarket red (#C8102E) fading to deeper crimson · a modern shopping basket full of fresh fruit and vegetables · headline "50K"
- cww.png: bright sky blue to turquoise · a colourful theme-park ferris wheel and roller coaster at golden hour · headline "-25%"
- cgs.png: fresh teal green (#00A7A7) to deep teal · a compact teal electric taxi car on a clean city street · headline "15%"
- cb.png: leafy green (#2E9E4F) to deep green · a modern electric city bus at a tree-lined stop · headline "-30%"
- cvp.png: deep navy (#0B2A4A) with warm gold accents · a luxury beach-resort infinity pool with palm trees and calm sea · headline "-40%"
- cvm.png: clinical blue (#1E5BB8) with soft white shapes · a smiling doctor in a white coat holding a tablet · headline "-20%"

When done, print the six file paths. Do not modify any other files.
```

## Prompt nguyên văn — lần B

```text
Use your built-in image generation tool (image_gen) to create SIX landscape (3:2, 1536x1024) images. One image_gen call per file. Save PNGs in the current directory with exactly these names: cw100.png, cvpmeal.png, cgs30.png, cww50.png, cfood.png, default.png.

For the first FIVE files:
They must look like real in-app voucher campaign banners (key visuals) in a premium Vietnamese membership app: a clean brand-coloured background with a soft gradient and a few subtle soft geometric shapes, ONE photographic subject on the right half (people, when present, look natural, friendly and Southeast Asian), and ONE large short headline in a bold modern sans-serif on the left half, written exactly as given, with the small word "VOUCHER" in letter-spaced caps just above it. Bright, polished, high-end advertising look, consistent as one set.

Layout rules (the app draws its own status bar and header over the TOP and a white card over the BOTTOM): keep the top 38% of the image as calm background only (no text, no faces, no important detail there); keep the bottom 15% calm background only; place the subject and the headline inside the middle band. Landscape 3:2 (1536x1024).

Hard constraints: no logos, no brand marks, no other words or numbers than the given headline and "VOUCHER", no watermarks, no QR codes, no UI elements.

Files (background colour · subject · headline):
- cw100.png: warm supermarket red (#C8102E) to deeper crimson · a full shopping trolley with groceries and household goods · headline "100K"
- cvpmeal.png: deep navy (#0B2A4A) with warm gold accents · an elegant plated seafood dinner on a resort terrace at sunset · headline "-20%"
- cgs30.png: fresh teal green (#00A7A7) to deep teal · a white-and-teal electric motorbike taxi with a rider in a teal jacket and helmet · headline "30K"
- cww50.png: bright sky blue to turquoise · a family enjoying a water park slide with splashes · headline "50K"
- cfood.png: warm terracotta orange (#D9572B) to deep red · a bowl of Vietnamese pho and fresh spring rolls on a food-court table · headline "-20%"

default.png is DIFFERENT: the default banner shown when a voucher has no campaign image. A smooth diagonal gradient from warm espresso brown (#5A4632) at the top-left to near black (#141210) at the bottom-right, with ONE glossy golden voucher ticket (two slightly offset stacked tickets, rounded notches on the sides, a soft gold glow) and a few small four-point gold sparkles, centred horizontally and placed in the middle band (keep the top 38% and bottom 15% as plain gradient). No text, no logos, no letters at all.

When done, print the six file paths. Do not modify any other files.
```
