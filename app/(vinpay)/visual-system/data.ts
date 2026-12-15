/* VinClub · Visual system — inventory of every visual the live prototype renders
   (crawled 2026-11-03 from /vinclub-home, wallet, VinCare, Trải nghiệm, Tết game)
   and the shared prompt kits that control colour + material. */

export type Theme = "app" | "game"
export const THEMES: { id: Theme; label: string; note: string }[] = [
  { id: "app", label: "VinClub app", note: "Home, Ví VinPay, Trải nghiệm, VinCare — ruby + champagne, sang, tiết chế." },
  { id: "game", label: "Game Tết đủ đầy", note: "Theme riêng của mini-game — vinyl toy, đỏ son + vàng, vui. Không trộn sang app." },
]
export type Kit = { id: string; label: string; text: string; theme?: Theme }

/* ── COLOR KITS ─────────────────────────────────────────────── */
export const COLOR_KITS: Kit[] = [
  { id: "vinclub", label: "VinClub · Ruby + Champagne", text: "Colour world: champagne gold #caa973 as the main metal, warm ivory #f6f1e7 porcelain, ruby red #911c2a as a single restrained accent, charcoal #292728 for deep shadows, navy #111d35 only as a background tone. No green, no purple, no teal, no saturated rainbow colours." },
  { id: "vinclub-dark", label: "VinClub · Black luxe", text: "Colour world: near-black charcoal #0b0b0b to #292728 ground, champagne gold #caa973 glints and rims, ivory #f6f1e7 highlights, ruby #911c2a used sparingly. Low-key, premium, no green, no blue, no rainbow." },
  { id: "vinpay-blue", label: "VinPay · Xanh brand", text: "Colour world: white-silver neutral body, VinPay brand blue #2470f3 as the only accent colour on the glass badge, soft cool-grey shadows. No gold, no red, no other hues." },
  { id: "gold-accent", label: "Accent vàng (host VinClub)", text: "Colour world: white-silver neutral body, warm gold #e8be35 → amber #cd8406 as the only accent on the glass badge, soft warm-grey shadows. No blue, no red, no other hues." },
  { id: "tet", theme: "game", label: "Tết · Đỏ son + vàng", text: "Colour world: lacquer red #c8201e, warm gold #f2b705, ivory cream #fff4dc, small touches of jade #3f8f5a only for banh chung leaves. Festive, warm, saturated but harmonious." },
  { id: "natural", label: "Ảnh thật · màu tự nhiên", text: "Colour world: natural, true-to-life photographic colour, warm daylight grade, gentle contrast, highlights never clipped; keep any brand red #911c2a or champagne #caa973 accents subtle." },
]

/* ── MATERIAL KITS ──────────────────────────────────────────── */
export const MATERIAL_KITS: Kit[] = [
  { id: "champagne-porcelain", label: "Champagne titanium + sứ ngà", text: "Material: brushed champagne titanium and glossy ivory porcelain, soft beveled sculpted forms, satin ribbon where needed, tiny polished gold edges. Softbox upper-left, gentle ambient occlusion, close soft contact shadow." },
  { id: "chrome-glass", label: "Chrome bạc + badge kính màu", text: "Material: soft white-silver chrome main object with rounded inflated forms and subtle reflections, plus ONE small translucent coloured glass badge/symbol overlapping the lower-right corner. Clean studio light from upper-left, no floor." },
  { id: "clear-crystal", label: "Kính trong + nét sơn mài đen", text: "Material: clear optical crystal glass with thick refractive edges and caustic highlights, the key symbol in glossy black lacquer. Neutral studio light, transparent background." },
  { id: "glass-gold-rim", label: "Kính trong + viền vàng", text: "Material: clear frosted glass object with polished champagne-gold rims and gold coins/details, soft internal refraction, airy and light. Softbox top, no floor." },
  { id: "product-render", label: "3D product render mềm", text: "Material: premium soft 3D product render, realistic but simplified surfaces (painted metal, matte plastic, fabric), small cream podium or floating, soft studio lighting, gentle contact shadow." },
  { id: "vinyl-toy", theme: "game", label: "Vinyl toy bóng (game)", text: "Material: chunky glossy vinyl-toy / clay 3D, thick gold beveled rims, rounded proportions, strong sculpted highlights, playful mobile-game finish." },
  { id: "editorial-photo", label: "Ảnh editorial thật", text: "Material: photorealistic editorial photography, real lens and depth of field, natural textures, no CGI look, no HDR halos." },
  { id: "ambient-3d", label: "Nền 3D ambient", text: "Material: soft glossy 3D environment, smooth satin surfaces, floating glossy spheres, wide airy composition where nothing dominates, gentle bloom." },
]

export const GLOBAL_NEGATIVE = "No text, no letters, no logos, no watermark, no UI, no frame or tile behind the object, no people unless stated, no extra objects."

export type Asset = { id: string; src: string; subject: string; where: string; alt?: string[] }
export type Family = {
  id: string; theme?: Theme; group: "background" | "illustration" | "icon" | "logo"
  name: string; where: string; size: string
  useCase: string; format: string
  material: string; color: string
  status: "ok" | "warn" | "fixed"; note: string
  assets: Asset[]
}

const P = "/ui-templates/sumeria/home"
export const FAMILIES: Family[] = [
  /* ── BACKGROUNDS ── */
  { id: "bg-home", group: "background", name: "Nền header Home", where: "Home · header (picker ?homeBg=)", size: "1024×1536 dọc", useCase: "Premium mobile home-screen header background, ambient, not an ad", format: "Portrait 1024x1536. Upper 45% calm and airy for the balance card; subject in the lower third; edges fade softly.", material: "ambient-3d", color: "vinclub", status: "warn", note: "Mặc định đang là shader đen (MeshGradient champagne trên đen, vẽ bằng code). 10 ảnh dưới là preset để chọn; trộn 3D (yellow, satin) với ảnh thật (Đảo Ngọc) → cần chốt 1 hướng.", assets: [
    { id: "shader-dark", src: "", subject: "CODE: MeshGradient #caa973 trộn 99/94/70% về #0b0b0b — không gen ảnh", where: "Mặc định" },
    { id: "vinclub-yellow-v2", src: `${P}/occasions/vinclub-yellow-v2.webp`, subject: "a bright sunny yellow sky with soft clouds, Landmark 81 glass towers on the right, a small glossy ruby electric SUV on a curved road, floating glossy spheres", where: "Preset · Vàng Landmark" },
    { id: "vinclub-champagne", src: `${P}/occasions/vinclub-champagne.webp`, subject: "rolling champagne satin dunes, a distant tall glass tower skyline and a small ruby electric SUV", where: "Preset · Champagne" },
    { id: "vinclub-silk", src: `${P}/occasions/vinclub-silk.webp`, subject: "flowing champagne silk drapery filling the frame, soft folds and light", where: "Preset · Lụa champagne" },
    { id: "vinclub-satin", src: `${P}/occasions/vinclub-satin.webp`, subject: "a dark stage with a glowing gold hexagon emblem above soft hills, a tiny car, a cable car and a gift box", where: "Preset · Xe vàng" },
    { id: "vinclub-dao-ngoc", src: `${P}/occasions/vinclub-dao-ngoc.webp`, subject: "a tropical island resort at golden sunset over calm water, seen from a distance", where: "Preset · Đảo Ngọc" },
    { id: "vinclub-ecosystem", src: `${P}/occasions/vinclub-ecosystem.webp`, subject: "a ruby electric SUV on a reflective waterfront at sunset with palm trees and a tall tower", where: "Preset · Hệ sinh thái" },
    { id: "tet-vinyl-v2", src: `${P}/occasions/tet-vinyl-v2.webp`, subject: "a red Vietnamese temple gate courtyard full of yellow apricot blossoms and lanterns under blue sky", where: "Preset · Tết" },
    { id: "tet-village", src: `${P}/occasions/tet-village.webp`, subject: "a warm Vietnamese village street at Tet with flower stalls and apricot trees", where: "Preset · Tết sum vầy" },
    { id: "83", src: `${P}/occasions/83.webp`, subject: "pale blush paper with sculpted pink paper roses framing the left and right edges", where: "Preset · 8/3" },
    { id: "noel", src: `${P}/occasions/noel.webp`, subject: "white snowy paper landscape with soft sage pine trees on the edges", where: "Preset · Noel" },
  ] },
  { id: "bg-photo", group: "background", name: "Ảnh sự kiện / trải nghiệm", where: "Home · Mua sắm & trải nghiệm, Dành cho bạn, Xem nhà", size: "4:5 (318×420), 2:1 thẻ nhà", useCase: "Bright premium editorial experience banner for a mobile card", format: "Portrait 4:5. Upper quarter simple for a live heading, lower edge uncluttered for metadata.", material: "editorial-photo", color: "natural", status: "warn", note: "Ảnh thật; tone lệch nhau (concert/resort tối, active nhạt, food top-down). Nên thống nhất grade ấm + cùng góc máy.", assets: [
    { id: "concert", src: "/vinclub-assets/events-v1/concert-v2.webp", subject: "a night music concert on a tropical island stage with golden fireworks and a crowd silhouette", where: "Đêm nhạc giữa đảo ngọc" },
    { id: "resort", src: "/vinclub-assets/events-v1/resort.webp", subject: "an infinity pool resort at blue hour with warm villa lights", where: "Trải nghiệm resort" },
    { id: "food", src: "/vinclub-assets/events-v1/food.jpg", subject: "a top-down grilled seafood and skewers platter with dipping sauces", where: "Ẩm thực" },
    { id: "active", src: "/vinclub-assets/events-v1/active.jpg", subject: "a runner on a golden grassy ridge above a sea of clouds", where: "Thể thao" },
    { id: "vinfast-day", src: "/vinclub-duo/foryou/vinfast-day-v1.png", subject: "a pearl-white electric SUV three-quarter front on a warm stone coastal boulevard, turquoise sea, midday light", where: "Dành cho bạn" },
    { id: "dao-ngoc-villa", src: "/vinclub-assets/living/dao-ngoc-villa.jpg", subject: "a neoclassical ivory villa with tropical garden and iron gate under blue sky", where: "Xem nhà trước khi đến" },
  ] },
  { id: "bg-group", group: "background", name: "Thẻ Vingroup hôm nay", where: "Home · Vingroup hôm nay", size: "3:2 (300×200)", useCase: "Premium 3D brand-story card art for the Vingroup news rail", format: "Landscape 3:2. Object on the right 55%, left 45% plain tone-on-tone for headline; subtle polka-dot texture in the ground colour.", material: "product-render", color: "vinclub", status: "ok", note: "Đúng palette brand: nền ruby / navy / champagne + chấm bi.", assets: [
    { id: "vinfast", src: "/vinclub-assets/group-news/vinfast-vinclub-v3.jpg", subject: "a white electric SUV on a curved champagne ribbon road, small globe and pin; ruby #911c2a dotted ground", where: "VinFast" },
    { id: "vinhomes", src: "/vinclub-assets/group-news/vinhomes-vinclub-v3.jpg", subject: "a miniature island city of ivory towers with a turquoise marina; navy #111d35 dotted ground", where: "Vinhomes" },
    { id: "vinpearl", src: "/vinclub-assets/group-news/vinpearl-vinclub-v3.jpg", subject: "an ivory travel suitcase, striped towel, sunglasses and a small plane; champagne #caa973 dotted ground", where: "Vinpearl" },
  ] },
  { id: "bg-texture", group: "background", name: "Chất liệu nền thẻ", where: "Thẻ Hạng (đen), nền pattern logo", size: "tile", useCase: "Seamless UI surface texture", format: "Wide 3:1, seamless, no focal object.", material: "glass-gold-rim", color: "vinclub-dark", status: "ok", note: "glass.webp = viền kính prismatic trên đen cho thẻ Hạng; logo VinClub làm watermark.", assets: [
    { id: "glass", src: "/vinclub-duo/voucher/glass.webp", subject: "a black glass card surface with a thin prismatic rainbow-refraction rim", where: "Thẻ Hạng thành viên" },
  ] },

  /* ── ILLUSTRATIONS ── */
  { id: "il-a-member", group: "illustration", name: "Type A · Quyền lợi thành viên", where: "Home · shortcut quyền lợi, badge Hạng", size: "40–48px, nguồn 512²", useCase: "Single premium 3D membership-benefit icon for a luxury Vietnamese super-app", format: "Square 1024, transparent background, object centred filling 80%, legible at 40px.", material: "champagne-porcelain", color: "vinclub", status: "ok", note: "Chuẩn tham chiếu — bộ đẹp và đồng nhất nhất. Dùng làm style gốc cho mọi icon VinClub.", assets: [
    { id: "employee", src: "/vinclub-december/rights-employee-v1.png", subject: "an ivory employee ID badge with a champagne satin lanyard and a person glyph", where: "Ưu đãi nhân viên" },
    { id: "points", src: "/vinclub-december/rights-points-v1.png", subject: "a stack of champagne gold coins with an embossed four-point star", where: "Điểm VPoint" },
    { id: "voucher", src: "/vinclub-december/rights-voucher-v1.png", subject: "two ivory ticket vouchers with a gold seal", where: "Voucher" },
    { id: "gift", src: "/vinclub-december/welcome-gift-v1.png", subject: "an open ivory gift box with a champagne satin bow and a pearl inside", where: "Quà chào mừng" },
    { id: "tier-vang", src: "/vinclub-duo/tier/vang@2x.png", subject: "a polished gold rhombus gem badge", where: "Badge Hạng Vàng" },
  ] },
  { id: "il-b-promo", group: "illustration", name: "Type B · Promo tài chính", where: "Ví VinPay · Dành cho bạn", size: "112×100", useCase: "Premium 3D finance promo illustration for an offer card", format: "Square 1024, transparent, object anchored bottom-right, generous margin.", material: "glass-gold-rim", color: "vinclub", status: "ok", note: "Kính trong + vàng, khớp Type A. Có bản Rive.", assets: [
    { id: "saving", src: "/vsp-visual-library/vinpay-activation-glass-v9/saving.poster.png", subject: "a clear glass piggy bank with gold coins and an upward arrow", where: "Sinh lời" },
    { id: "loan", src: "/vsp-visual-library/vinpay-activation-glass-v9/loan.poster.png", subject: "a clear glass wallet with banknotes and a gold coin", where: "Vay linh hoạt" },
  ] },
  { id: "il-c-voucher", group: "illustration", name: "Type C · Voucher đối tác", where: "Home · Flash sale, VinCare · Ưu đãi", size: "132–165px, 640²", useCase: "Premium 3D product-render illustration for a partner voucher card", format: "Square 640, cream studio ground, subject centred 75%, soft contact shadow.", material: "product-render", color: "vinclub", status: "warn", note: "Đang dùng v2: màu thật của từng brand (bus xanh lá, xe teal, đu quay tím) → lệch rule 'no green'. Bản v9 champagne đã có prompt nhưng chưa thay.", assets: [
    { id: "vinbus", src: "/vinclub-vouchers/illustrations-v2/vinbus.webp", subject: "a modern electric city bus three-quarter view", where: "VinBus" },
    { id: "vinmec", src: "/vinclub-vouchers/illustrations-v2/vinmec.webp", subject: "a white medical kit with a stethoscope and pills", where: "Vinmec" },
    { id: "vinpearl", src: "/vinclub-vouchers/illustrations-v2/vinpearl.webp", subject: "a miniature tropical villa with a private pool and palm trees on a sand islet", where: "Vinpearl" },
    { id: "vinwonders", src: "/vinclub-vouchers/illustrations-v2/vinwonders.webp", subject: "a miniature amusement park with a Ferris wheel and roller coaster", where: "VinWonders" },
    { id: "winmart", src: "/vinclub-vouchers/illustrations-v2/winmart.webp", subject: "a grocery tote bag full of bread, vegetables and fruit", where: "WinMart" },
    { id: "xanhsm", src: "/vinclub-vouchers/illustrations-v2/xanhsm.webp", subject: "a compact electric taxi car three-quarter front", where: "Xanh SM" },
  ] },
  { id: "il-d-product", group: "illustration", name: "Type D · Sản phẩm Vincom", where: "Trải nghiệm · Ưu đãi tại Vincom", size: "132px", useCase: "Premium 3D retail product render for a mall-deal card", format: "Square 640, cream studio ground, single product centred.", material: "product-render", color: "vinclub", status: "ok", note: "Tone champagne/kem — khớp brand.", assets: [
    { id: "headphones", src: "/vinclub-assets/city/v2/headphones.webp", subject: "champagne over-ear wireless headphones", where: "Echo Audio" },
    { id: "serum", src: "/vinclub-assets/city/v2/serum.webp", subject: "an amber glass serum dropper bottle with a gold cap and a small ceramic dish", where: "Lumi Beauty" },
    { id: "sneakers", src: "/vinclub-assets/city/v2/sneakers.webp", subject: "a pair of ivory running sneakers with blush accents", where: "Pulse Sport" },
  ] },
  { id: "game-bg", theme: "game", group: "background", name: "Nền game", where: "Game · màn chính", size: "402×874 dọc", useCase: "Full-screen background for a cheerful premium Vietnamese Tet mobile game", format: "Portrait 1024x2048. Centre kept open for the title and mascot; bottom 20% calm for the CTA button.", material: "vinyl-toy", color: "tet", status: "ok", note: "Sân đình + mai vàng, đèn lồng. Lớp scenery mờ phía sau, courtyard phía trước.", assets: [
    { id: "courtyard", src: "/vinclub/tet-2027/styles/vinyl/courtyard-ai.webp", subject: "a red temple gate courtyard with apricot blossoms, lanterns and a small stage", where: "Courtyard" },
    { id: "scenery", src: "/vinclub/tet-2027/styles/vinyl/scenery-v3.webp", subject: "a soft hazy far view of a temple gate and blossom trees under pale sky", where: "Scenery xa" },
    { id: "button", src: "/vinclub/tet-2027/styles/vinyl/button.webp", subject: "a long glossy red pill button with a gold rim, blank", where: "Nút CTA" },
  ] },
  { id: "game-illus", theme: "game", group: "illustration", name: "Nhân vật & vật phẩm", where: "Game · mascot, Mâm Tết, FAB Home", size: "40–88px", useCase: "Cheerful premium Vietnamese Tet mobile-game asset", format: "Square, transparent, object fills 90%, front-facing.", material: "vinyl-toy", color: "tet", status: "ok", note: "Dê con áo dài đỏ là mascot. Vật phẩm cùng góc máy, cùng ánh sáng.", assets: [
    { id: "fab", src: "/vinclub-game/mo-cua-tet-fab-v1.png", subject: "a cute cream baby goat in a red ao dai popping above a red plaque reading 'MỞ CỬA TẾT'", where: "FAB trên Home app" },
    { id: "title", src: "/vinclub/tet-2027/title-tet-du-day-v1.png", subject: "the title lettering 'TẾT ĐỦ ĐẦY' in bold red with gold outline and blossoms", where: "Tiêu đề game" },
    { id: "banh-chung", src: "/vinclub/tet-2027/styles/vinyl/item-0.webp", subject: "a square banh chung wrapped in green leaves tied with bamboo strings", where: "Bánh mứt" },
    { id: "teapot", src: "/vinclub/tet-2027/styles/vinyl/item-2.webp", subject: "a jade celadon teapot", where: "Trà và hạt" },
    { id: "giftbox", src: "/vinclub/tet-2027/styles/vinyl/item-5.webp", subject: "a red lacquer gift box with a gold ribbon and flower seal", where: "Túi quà" },
    { id: "gate", src: "/vinclub/tet-2027/styles/vinyl/item-7.webp", subject: "a small red Vietnamese gate with tiled roof and lanterns", where: "Cửa" },
  ] },

  /* ── ICONS ── */
  { id: "ic-service", group: "icon", name: "Icon dịch vụ (Service)", where: "Ví VinPay · lưới dịch vụ", size: "44px, nguồn 512²", useCase: "Single premium 3D fintech service icon", format: "Square 512, transparent, object fills 80%, legible at 44px.", material: "chrome-glass", color: "vinpay-blue", status: "ok", note: "1 bộ, 2 biến thể accent: blue (VinPay) / gold (host VinClub). Đổi Color kit để gen biến thể mới.", assets: [
    { id: "data", src: `${P}/blue/data.webp`, alt: [`${P}/gold/data.webp`], subject: "a SIM card with an upload arrow badge", where: "Data" },
    { id: "internet", src: `${P}/blue/internet.webp`, alt: [`${P}/gold/internet.webp`], subject: "a wifi router with signal waves", where: "Internet/WiFi" },
    { id: "saving", src: `${P}/blue/saving.webp`, alt: [`${P}/gold/saving.webp`], subject: "a coin stack with a rising arrow", where: "Sinh lời" },
    { id: "bill", src: `${P}/blue/svc-bill.webp`, alt: [`${P}/gold/svc-bill.webp`], subject: "a paper bill receipt with a check badge", where: "Hóa đơn" },
    { id: "phone", src: `${P}/blue/svc-phone.webp`, alt: [`${P}/gold/svc-phone.webp`], subject: "a smartphone with a plus badge", where: "Nạp điện thoại" },
    { id: "plug", src: `${P}/blue/svc-plug.webp`, alt: [`${P}/gold/svc-plug.webp`], subject: "an electric plug with a lightning bolt badge", where: "Điện" },
    { id: "water", src: `${P}/blue/water.webp`, alt: [`${P}/gold/water.webp`], subject: "a water tap with a falling drop", where: "Nước" },
    { id: "vay", src: `${P}/blue/vay.webp`, alt: [`${P}/gold/vay.webp`], subject: "banknotes with a lightning bolt badge", where: "Khoản vay" },
    { id: "nap-rut", src: `${P}/blue/nap-rut.webp`, alt: [`${P}/gold/nap-rut.webp`], subject: "a wallet with up and down arrows", where: "Nạp/Rút" },
    { id: "xem-tat-ca", src: `${P}/blue/xem-tat-ca.webp`, alt: [`${P}/gold/xem-tat-ca.webp`], subject: "a 2x2 grid of rounded glass tiles, one tinted", where: "Xem tất cả" },
  ] },
  { id: "ic-reminder", group: "icon", name: "Icon reminder", where: "Ví VinPay · reminder stack", size: "40px, @1x/2x/3x", useCase: "Single premium 3D reminder icon", format: "Square, transparent, object fills 85%, export @1x/@2x/@3x.", material: "clear-crystal", color: "vinclub-dark", status: "warn", note: "Kính trong + đen — khác hẳn bộ service (chrome + màu). Nếu muốn đồng bộ: gen lại bằng Material 'Chrome bạc + badge kính màu'.", assets: [
    { id: "otp", src: `${P}/icons/clear/otp@2x.png`, subject: "a shield with a check mark", where: "Kích hoạt Smart OTP" },
    { id: "bank", src: `${P}/icons/clear/bank@2x.png`, subject: "a classical bank building", where: "Liên kết ngân hàng" },
    { id: "bill", src: `${P}/icons/clear/bill@2x.png`, subject: "a paper receipt with a check", where: "Hóa đơn đến hạn" },
    { id: "data", src: `${P}/icons/clear/data@2x.png`, subject: "a smartphone with signal waves", where: "Data" },
    { id: "earn", src: `${P}/icons/clear/earn@2x.png`, subject: "coin stacks with a rising arrow", where: "Sinh lời" },
    { id: "insure", src: `${P}/icons/clear/insure@2x.png`, subject: "an umbrella", where: "Bảo hiểm" },
    { id: "later", src: `${P}/icons/clear/later@2x.png`, subject: "a shopping bag with a clock", where: "Trả sau" },
    { id: "loan", src: `${P}/icons/clear/loan@2x.png`, subject: "a stack of banknotes with a lightning bolt", where: "Vay" },
    { id: "offer", src: `${P}/icons/clear/offer@2x.png`, subject: "a gift box with a bow", where: "Ưu đãi" },
    { id: "water", src: `${P}/icons/clear/water@2x.png`, subject: "a water drop with a check", where: "Nước" },
  ] },
  { id: "ic-offer-cat", group: "icon", name: "Icon danh mục ưu đãi (Home)", where: "Home · Ưu đãi theo danh mục", size: "48px", useCase: "Single premium 3D offer-category icon", format: "Square 512, transparent, object fills 85%, legible at 48px.", material: "champagne-porcelain", color: "vinclub", status: "warn", note: "Đang dùng icons-metal: mỗi icon 1 màu (hồng, tím, teal, cam) → lệch brand nặng nhất. Gen lại theo Type A để đồng bộ.", assets: [
    { id: "food", src: "/vinclub-assets/icons-metal/food.webp", subject: "a noodle bowl with chopsticks", where: "Ẩm thực" },
    { id: "fun", src: "/vinclub-assets/icons-metal/fun.webp", subject: "a Ferris wheel", where: "Vui chơi" },
    { id: "health", src: "/vinclub-assets/icons-metal/health.webp", subject: "a shield with a medical cross", where: "Sức khỏe" },
    { id: "home", src: "/vinclub-assets/icons-metal/home.webp", subject: "a two-storey modern house", where: "Nhà" },
    { id: "learn", src: "/vinclub-assets/icons-metal/learn.webp", subject: "books with a graduation cap", where: "Học tập" },
    { id: "move", src: "/vinclub-assets/icons-metal/move.webp", subject: "an electric SUV", where: "Di chuyển" },
    { id: "shop", src: "/vinclub-assets/icons-metal/shop.webp", subject: "a shopping bag", where: "Mua sắm" },
    { id: "stay", src: "/vinclub-assets/icons-metal/stay.webp", subject: "a sun lounger with a beach umbrella", where: "Lưu trú" },
  ] },
  { id: "ic-exp-cat", group: "icon", name: "Icon danh mục trải nghiệm", where: "Tab Trải nghiệm · danh mục", size: "56px", useCase: "Single premium 3D experience-category icon", format: "Square 512, transparent, object fills 80%, legible at 56px.", material: "chrome-glass", color: "gold-accent", status: "ok", note: "Bạc + badge vàng — cùng họ với icon dịch vụ bản gold.", assets: [
    { id: "assistant", src: "/vinclub-assets/icons-v2/assistant.webp", subject: "a ticket with a star badge", where: "Trợ lý" },
    { id: "car", src: "/vinclub-assets/icons-v2/car.webp", subject: "a compact car with a steering-wheel badge", where: "Xe" },
    { id: "food", src: "/vinclub-assets/icons-v2/food.webp", subject: "a dining cloche with a fork-and-knife badge", where: "Ẩm thực" },
    { id: "home", src: "/vinclub-assets/icons-v2/home.webp", subject: "a house with a key badge", where: "Nhà" },
    { id: "hotel", src: "/vinclub-assets/icons-v2/hotel.webp", subject: "a beach lounger with a sun badge", where: "Khách sạn" },
    { id: "shopping", src: "/vinclub-assets/icons-v2/shopping.webp", subject: "a shopping bag with a price-tag badge", where: "Mua sắm" },
  ] },
  { id: "ic-game", theme: "game", group: "icon", name: "Icon UI game", where: "Game Tết · nút", size: "40px", useCase: "Round premium Tet mobile-game UI button icon", format: "Square, transparent, round button fills 90%, front-facing.", material: "vinyl-toy", color: "tet", status: "ok", note: "Nút sứ ngà + viền vàng đôi, glyph nâu caramel.", assets: [
    { id: "back", src: "/vinclub/tet-2027/styles/vinyl/icon-back.webp", subject: "an ivory porcelain round button with a caramel chevron-left glyph", where: "Back" },
    { id: "info", src: "/vinclub/tet-2027/styles/vinyl/icon-info.webp", subject: "an ivory porcelain round button with a caramel 'i' glyph", where: "Info" },
    { id: "speaker", src: "/vinclub/tet-2027/icon-speaker-v1.png", subject: "an ivory porcelain round button with a caramel speaker glyph", where: "Âm thanh" },
    { id: "mission", src: "/vinclub/tet-2027/styles/vinyl/mission-medallion.webp", subject: "a red medallion with an ivory checklist scroll", where: "Nhiệm vụ" },
  ] },

  /* ── LOGOS (không gen) ── */
  { id: "logo", group: "logo", name: "Logo đối tác / ngân hàng", where: "VinCare, voucher, liên kết NH", size: "32–56px", useCase: "—", format: "—", material: "", color: "", status: "ok", note: "Logo gốc của brand — KHÔNG gen bằng AI. Chỉ chuẩn hóa: nền tròn trắng, padding 20%.", assets: [
    { id: "vinmec", src: "/vinclub-rank/dls/brand-vinmec.png", subject: "logo gốc", where: "Vinmec" },
    { id: "vinpearl", src: "/vinclub-rank/dls/brand-vinpearl.png", subject: "logo gốc", where: "Vinpearl" },
    { id: "xanhsm", src: "/vinclub-rank/dls/brand-xanh-sm.png", subject: "logo gốc", where: "Xanh SM" },
    { id: "vinbus", src: "/vinclub-vouchers/logos/vinbus.png", subject: "logo gốc", where: "VinBus" },
    { id: "vinwonders", src: "/vinclub-vouchers/logos/vinwonders.png", subject: "logo gốc", where: "VinWonders" },
    { id: "winmart", src: "/vinclub-vouchers/logos/winmart.jpg", subject: "logo gốc", where: "WinMart" },
  ] },
]
