/*
 * VinClub — bộ định nghĩa nhịp (rhythm) nền tảng
 *
 * NGUỒN: nhịp UI của Revolut iOS, đo trên Mobbin (29/10/2026)
 *   dashboard     mobbin.com/screens/48b789cf-a061-4e74-b3f2-e553d3e885e5
 *   grouped list  mobbin.com/screens/00c35f86-e594-4caf-b7eb-35562906f8b8
 *   detail        mobbin.com/screens/cfa1a923-8e97-4ffc-89ed-0ce688209a96
 *   intro         mobbin.com/screens/ed61bfd3-c4de-45e0-a2e3-d67edae09215
 *
 * CHỈ COPY NHỊP, KHÔNG COPY MÀU. Màu/chữ vẫn là Sơn mài sống (theme.css):
 * nền kem #f7f2e8, thẻ #ede6d6, brand đỏ #8e1b12, heading Barlow Condensed.
 *
 * Luật gốc của nhịp này: NHÓM BẰNG MẶT PHẲNG, KHÔNG BẰNG ĐƯỜNG KẺ.
 * Một thẻ = một nhóm. Không divider, không border. Màu chỉ xuất hiện ở
 * icon, con số và đúng một nút primary.
 *
 * Mọi màn VinClub lấy class từ file này, không viết class rời ở từng màn.
 */

export const VC = {
  /* ── Khung màn ─────────────────────────────────────────────────────
   * Khung máy 430 (giống app/vinclub/dls/client.tsx) để so cạnh nhau.
   */
  frame: "relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-background shadow-sheet",
  scroll: "min-h-0 flex-1 overflow-y-auto overscroll-contain outline-none",

  /* ── Lề ─────────────────────────────────────────────────────────────
   * 16 — trùng luôn với lề nội dung của VSP, không phải đổi gì.
   * Riêng khối hero của template Dashboard/Intro là full-bleed, phá lề 16
   * đúng một khối đó (Revolut cũng vậy).
   */
  gutter: "px-[var(--vp-space-card-padding)]",

  /* ── Nhịp dọc ───────────────────────────────────────────────────────
   * section → section   24   (= pt-[24px] của VSP, không lệch)
   * nhãn    → thẻ       12
   * thẻ     → thẻ       12
   */
  section: "w-full flex flex-col pt-[var(--vp-space-section-gap)]",
  sectionLabel: "px-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding-compact)] typo-body-s text-foreground-secondary",
  /** Chồng thẻ trong một section — khe 12, lề 16 */
  stack: "flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)]",

  /* ── Thẻ nhóm ───────────────────────────────────────────────────────
   * Revolut: bo 16, không viền, không shadow. radius/md của DLS = 16px.
   * Hàng nằm sát mép thẻ, padding dồn vào hàng (px-16) để vùng chạm
   * chạy hết chiều ngang thẻ.
   */
  card: "w-full bg-secondary rounded-16 overflow-hidden",
  /** Thẻ nội dung tự do (không phải list hàng) — padding 16 bốn phía */
  cardPad: "w-full bg-secondary rounded-16 px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding)]",

  /* ── Hàng trong thẻ ─────────────────────────────────────────────────
   * 1 dòng = 56, 2 dòng = 72. Khe icon → chữ 12.
   * Chia nhóm bằng thẻ mới, KHÔNG bằng divider.
   */
  row: "w-full flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)] min-h-[56px] py-[var(--vp-space-card-padding-compact)] text-left",
  rowPress: "transition-colors duration-100 active:bg-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
  /** Vòng tròn 28 bọc glyph 16 — chỗ duy nhất trong hàng được có màu */
  rowIcon: "size-[28px] shrink-0 rounded-full bg-tertiary flex items-center justify-center",
  rowIconBrand: "size-[28px] shrink-0 rounded-full bg-brand text-brand-foreground flex items-center justify-center",
  rowTitle: "typo-title-s-subtle text-foreground",
  rowSub: "typo-body-s text-foreground-secondary",
  /** Hàng nhãn–giá trị của template Detail: nhãn trái mờ, giá trị phải đậm */
  keyLabel: "flex-1 min-w-0 typo-body-s text-foreground-secondary",
  keyValue: "shrink-0 typo-title-s-subtle text-foreground text-right",

  /* ── Bậc chữ ────────────────────────────────────────────────────────
   * Revolut đo được → token DLS tương ứng:
   *   48 số hero      → typo-heading-xl
   *   34 tên màn      → typo-heading-m
   *   34 display hoa  → typo-heading-l + uppercase (Barlow Condensed hợp)
   *   17 chữ hàng     → typo-title-s-subtle
   *   15 phụ/nhãn     → typo-body-s
   *   12 chân trang   → typo-body-xs
   */
  pageTitle: "px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-sm)] typo-heading-m text-foreground",
  heroValue: "typo-heading-xl tabular-nums",
  display: "typo-heading-l uppercase leading-[1.05]",
  footnote: "px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] typo-body-xs text-foreground-secondary text-center",

  /* ── Hero full-bleed ────────────────────────────────────────────────
   * Dashboard: mảng brand chạy hết bề ngang, số canh giữa, nút pill dưới số.
   * Intro: ảnh/arts full-bleed bo 16, display hoa đè dưới.
   */
  /** Header nằm ĐÈ lên hero: mảng màu bắt đầu từ đỉnh màn, không có dải nền ở trên */
  heroTop: "shrink-0 bg-brand text-brand-foreground [&_[data-status-bar]_*]:!text-brand-foreground",
  hero: "w-full bg-brand text-brand-foreground px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-section-gap)] flex flex-col items-center",
  heroEyebrow: "typo-body-xs opacity-80",
  /** Vành 4 nút tròn dưới hero */
  quickRing: "w-full grid grid-cols-4 gap-[var(--vp-space-inline-md)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]",
  quickItem: "flex flex-col items-center gap-[var(--vp-space-stack-sm)] min-w-0",
  quickCircle: "size-[56px] rounded-full bg-secondary flex items-center justify-center",
  quickLabel: "typo-caption-m text-foreground text-center whitespace-nowrap",

  /* ── Đáy màn ────────────────────────────────────────────────────────
   * Một nút primary pill full-width, nền màn (không viền trên).
   */
  /** Khối art của Intro — sơn mài: vệt vàng loang trên nền nâu đậm */
  art: "w-full rounded-16 overflow-hidden aspect-[4/3] flex items-center justify-center bg-[radial-gradient(circle_at_30%_22%,var(--vc-gold-light),var(--vc-gold)_28%,var(--vc-dark-raised)_72%)] text-[var(--vc-dark)]",

  bottom: "static shrink-0 pt-[var(--vp-space-card-padding-compact)] [&>div:last-child]:mt-[var(--vp-space-stack-lg)]",
} as const
