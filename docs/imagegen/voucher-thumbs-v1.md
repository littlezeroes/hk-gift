# Đổi ưu đãi — thumbnail thẻ voucher v1

- Ngày: 2026-12-07
- Công cụ: Codex CLI 0.162.1, built-in `image_gen`, hai lần `codex exec --skip-git-repo-check -s workspace-write -C <thư mục trống> - < prompt.txt` chạy song song (6 + 6 ảnh), 1024 × 1024. Không ảnh tham chiếu.
- Tham chiếu thị giác (chỉ để viết prompt, không gửi cho Codex): ảnh chụp app VinClub production, lưới "All vouchers" — mỗi thẻ có ảnh vuông riêng của voucher (key visual chiến dịch, khác asset banner ngang ở Chi tiết voucher), đặt lọt trong thẻ, rồi đường cắt vé, logo + tên thương hiệu, tên voucher, giá VPoint.
- Là bản vuông đi cặp với `voucher-banners-v1.md`: cùng màu nền, chủ thể, tiêu đề cho từng id; bố cục cho ô vuông nhỏ (tiêu đề góc trên trái, chủ thể góc dưới phải).
- Export: `public/vinclub-vouchers/thumbs/{cw,cww,cgs,cb,cvp,cvm,cw100,cvpmeal,cgs30,cww50,cfood,default}.webp` — Sharp resize 1024 → 600 × 600, webp q82, tổng 639 KB (lớn nhất cww 77,9 KB, nhỏ nhất default 15,4 KB).
- Dùng ở: `registry/features/utilities/voucher` — `thumbOf(v)` (`/vinclub-vouchers/thumbs/<id>.webp`), `DEFAULT_THUMB` khi voucher không có thumbnail (`thumb: null`, vd. `cbday`) hoặc ảnh lỗi; `VoucherThumb` ở mọi ô nhỏ/vuông — thẻ `VoucherCard` (Khám phá, Voucher theo thương hiệu / danh mục, hai rail của Mua sắm), dòng `VoucherRow` (Tìm kiếm, Voucher của tôi, đang xử lý), Xác nhận đổi, Chi tiết dạng compact của Mua sắm (user 07/12: "the voucher thumbnails should be consistent everywhere"). Ô 16:9 (sản phẩm ở trang thương hiệu Mua sắm) dùng banner của chính voucher đó.
- Không logo trong ảnh: logo thật (`/vinclub-vouchers/logos-cut`) nằm ở dòng thương hiệu của thẻ.

## Prompt nguyên văn — lần A

```text
Use your built-in image generation tool (image_gen) to create SIX square (1:1, 1024x1024) images. One image_gen call per file. Save PNGs in the current directory with exactly these names: cw.png, cww.png, cgs.png, cb.png, cvp.png, cvm.png.

They must look like real in-app voucher campaign thumbnails (key visuals) in a premium Vietnamese membership app, the SQUARE companion of an existing wide banner set: a clean brand-coloured background with a soft gradient and a few subtle soft geometric shapes, ONE photographic subject, and ONE large short headline in a bold modern sans-serif written exactly as given, with the small word "VOUCHER" in letter-spaced caps just above it. Bright, polished, high-end advertising look, consistent as one set.

Layout rules (shown small, about 160 px wide, as the image at the top of a 2-column voucher card): put "VOUCHER" + the headline in the UPPER-LEFT area, large and very legible (headline about 22-26% of the image height); put the subject in the LOWER-RIGHT area, large, filling roughly the lower 60% and right 65%, it may be cropped by the bottom and right edges. Keep a calm margin of about 7% on every side for the headline. Square 1:1 (1024x1024).

Hard constraints: no logos, no brand marks, no other words or numbers than the given headline and "VOUCHER", no watermarks, no QR codes, no UI elements, no borders or rounded frames.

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
Use your built-in image generation tool (image_gen) to create SIX square (1:1, 1024x1024) images. One image_gen call per file. Save PNGs in the current directory with exactly these names: cw100.png, cvpmeal.png, cgs30.png, cww50.png, cfood.png, default.png.

For the first FIVE files:
They must look like real in-app voucher campaign thumbnails (key visuals) in a premium Vietnamese membership app, the SQUARE companion of an existing wide banner set: a clean brand-coloured background with a soft gradient and a few subtle soft geometric shapes, ONE photographic subject, and ONE large short headline in a bold modern sans-serif written exactly as given, with the small word "VOUCHER" in letter-spaced caps just above it. Bright, polished, high-end advertising look, consistent as one set.

Layout rules (shown small, about 160 px wide, as the image at the top of a 2-column voucher card): put "VOUCHER" + the headline in the UPPER-LEFT area, large and very legible (headline about 22-26% of the image height); put the subject in the LOWER-RIGHT area, large, filling roughly the lower 60% and right 65%, it may be cropped by the bottom and right edges. Keep a calm margin of about 7% on every side for the headline. Square 1:1 (1024x1024).

Hard constraints: no logos, no brand marks, no other words or numbers than the given headline and "VOUCHER", no watermarks, no QR codes, no UI elements, no borders or rounded frames.

Files (background colour · subject · headline):
- cw100.png: warm supermarket red (#C8102E) to deeper crimson · a full shopping trolley with groceries and household goods · headline "100K"
- cvpmeal.png: deep navy (#0B2A4A) with warm gold accents · an elegant plated seafood dinner on a resort terrace at sunset · headline "-20%"
- cgs30.png: fresh teal green (#00A7A7) to deep teal · a white-and-teal electric motorbike taxi with a rider in a teal jacket and helmet · headline "30K"
- cww50.png: bright sky blue to turquoise · a family enjoying a water park slide with splashes · headline "50K"
- cfood.png: warm terracotta orange (#D9572B) to deep red · a bowl of Vietnamese pho and fresh spring rolls on a food-court table · headline "-20%"

default.png is DIFFERENT: the default thumbnail shown when a voucher has no campaign image. A smooth diagonal gradient from warm espresso brown (#5A4632) at the top-left to near black (#141210) at the bottom-right, with ONE glossy golden voucher ticket (two slightly offset stacked tickets, rounded notches on the sides, a soft gold glow) and a few small four-point gold sparkles, centred, filling about half of the square. No text, no logos, no letters at all. Square 1:1 (1024x1024).

When done, print the six file paths. Do not modify any other files.
```
