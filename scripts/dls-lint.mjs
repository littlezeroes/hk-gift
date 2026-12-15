#!/usr/bin/env node
/* DLS gate — chặn các lỗi lặp lại ở Core Wallet (chạy trước khi báo "xong" bất kỳ sửa UI nào).
 *   node scripts/dls-lint.mjs            → quét toàn bộ core-wallet, exit 1 nếu có lỗi
 *   node scripts/dls-lint.mjs <file…>    → chỉ quét các file đưa vào
 *   node scripts/dls-lint.mjs --json     → in JSON (dùng cho dls-guard / Design Engine)
 * Rule = lỗi người review đã bắt nhiều lần (docs/dls/recurring-errors.md). Ngoại lệ có chủ đích: thêm comment
 * `dls-allow: <rule> — <lý do>` trên cùng dòng (hoặc dòng ngay trên). Không có lý do = vẫn lỗi. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(decodeURIComponent(new URL(import.meta.url).pathname)), '..');
/* --scope <dir> (lặp được) để quét khu khác; mặc định Core Wallet + registry (code đã tách khỏi ví vẫn phải qua gate). */
const scopeArgs = process.argv.slice(2).flatMap((a, i, all) => a === '--scope' ? [all[i + 1]] : []);
const SCOPE = path.join(ROOT, 'app/(core)/(vsp)/core-wallet');
const SCOPES = scopeArgs.length ? scopeArgs.map(d => path.resolve(ROOT, d)) : [SCOPE, path.join(ROOT, 'registry')];
const args = process.argv.slice(2);
const asJson = args.includes('--json');
const files = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--scope').map(f => path.resolve(f));

const RULES = [
  { id: 'raw-button', re: /<button\b/, ext: /\.tsx$/, fix: 'Dùng Button / TextButton / IconButton / Chip / Tab / SelectBox / ItemList của DLS (@core/components/ui/*), không <button> tự style.' },
  { id: 'non-dls-icon', re: /from\s+["'](lucide-react|react-icons[^"']*|@heroicons[^"']*)["']/, ext: /\.tsx?$/, fix: 'Icon phải là Hugeicons (@hugeicons/react + @hugeicons/core-free-icons) theo DLS.' },
  { id: 'hex-color', re: /(?<![\w&/-])#[0-9a-fA-F]{3,8}\b(?![\w-]*\.(png|svg|webp))/, ext: /\.(tsx|css)$/, skip: /(url\(|data:image|\.svg|viewBox|https?:)/, fix: 'Màu qua token DLS (var(--…)), không hex cứng.' },
  { id: 'dialog-custom-icon', re: /<Dialog\b[^>]*\bicon=\{/, ext: /\.tsx$/, fix: 'Dialog dùng iconType (icon DLS, kiểu solid theo spec) — không truyền icon tự chọn.' },
  /* Screen / page titles (Title M+ or a "header|title" class) — section labels in Title S/XS are normal headings. */
  { id: 'raw-heading-header', re: /<(h1|h2)\b[^>]*className="[^"]*(header|typo-title-(m|l|xl)\b|typo-heading)/i, ext: /\.tsx$/, fix: 'Tiêu đề màn dùng Header DLS (default / large title), không tự vẽ h1/h2.' },
  /* 2026-11-11: OTP / mã ngân hàng / sinh trắc học each drew their own Title/L — one AuthStepLayout (Header large title). */
  { id: 'hand-made-large-title', re: /<h[1-3]\b[^>]*\btypo-title-(l|xl)\b|<p\b[^>]*\b(typo-title-(l|xl)\b[^>]*role="heading"|role="heading"[^>]*typo-title-(l|xl)\b)/, ext: /\.tsx$/, fix: 'Tiêu đề lớn của màn = Header variant="large-title" (màn nhập mã / xác thực: AuthStepLayout); khối icon + tiêu đề + mô tả = FeedbackState.' },
  { id: 'raw-input', re: /<input\b(?![^>]*type="(file|hidden)")/, ext: /\.tsx$/, fix: 'Ô nhập dùng TextField / SearchBar / PinInput / SpecialTextField của DLS (ô số tiền: AmountInput trong _parts.tsx).' },
  /* 2026-11-11: overlays focused their close X / CTA → browser focus ring = "viền ngoài nút X". */
  { id: 'overlay-focus-button', re: /\b\w*(confirm|close|cta|primary|button|btn|action|submit)\w*Ref\.current\??\.focus\(/i, ext: /\.tsx?$/, fix: 'Mở overlay thì focus container [role=dialog] (tabIndex -1) — usePhoneOverlayFocus — không focus nút X / CTA (vẽ focus ring).' },
  /* 2026-11-11: QR "Thêm số tiền" sheet stretched to max height with empty space. */
  { id: 'sheet-max-height', re: /<BottomSheet\b[^>]*\bheight=\{?["']max["']/, ext: /\.tsx$/, fix: 'BottomSheet mặc định hug content; height="max" chỉ cho danh sách cuộn dài (thêm dls-allow + lý do).' },
  /* 2026-11-11: Figma template slots shipped as literal text ({Tên Ngân Hàng}, {{…}}, hh:mm). */
  { id: 'figma-placeholder', re: /\{\{\s*[A-ZÀ-Ỹ…][^{}:;,()=$]*\}\}|\{(Tên|Số |Nội dung|Ngày|Mã |Họ tên)[^}]*\}|\bhh:mm\b|\bdd\/mm(\/yyyy)?\b/, ext: /\.tsx?$/, skip: /^\s*(\/\/|\/?\*)|\/\*.*(\{\{|hh:mm|dd\/mm).*\*\//, fix: 'Placeholder Figma ({…}, {{…}}, hh:mm, dd/mm) phải thay bằng dữ liệu mẫu thật trước khi render.' },
  /* 2026-11-11: icon-only actions drawn as Button secondary + one HugeiconsIcon (history header filter, search close, sheet close, account back, VPoint help) — review LD-list-ready "Header không đúng DLS". */
  { id: 'icon-only-button', re: /<Button\b[^>]*>\s*<HugeiconsIcon\b[^>]*\/>\s*<\/Button>/, ext: /\.tsx$/, fix: 'Nút chỉ có icon = IconButton DLS (@core/components/ui/icon-button: plain / circle, size 44 | 24) — không Button secondary + HugeiconsIcon + class tự chỉnh.' },
  /* Same pattern with a wrapped icon component (<Minus/>, <ChevronLeft/>) and arrow props (onClick={() => …}). Scoped to VinClub for now (repeat-check Mua sắm 2026-11-12); Core Wallet hits reported to its owner. */
  { id: 'icon-only-button-wrapped', re: /<Button\b(?:=>|[^>])*>\s*<[A-Z][A-Za-z0-9]*\b(?:=>|[^<>])*\/>\s*<\/Button>/, ext: /\(vinclub\).*\.tsx$/, fix: 'Nút chỉ có icon = IconButton DLS (@core/components/ui/icon-button), truyền glyph Hugeicons — không Button secondary bọc icon component.' },
  /* 2026-11-17 (user: "cái không đồng bộ này là lỗi thường xuyên"): one source per shared brand piece / shared screen.
     `owner` = the only file allowed to hold it; everyone else imports from there. */
  { id: 'vinpay-logo-source', re: /vinpay-(?:mark|glass|glass-mark)\.(?:svg|png)|logo-balance\.webp|vsp-wallet\.svg|bank-logos\/vinpay|vinpay-logo\.svg/, ext: /\.(tsx?|css)$/, owner: /registry\/blocks\/wallet-card\/wallet-logo\.tsx$/, fix: 'Logo VinPay chỉ lấy từ registry/blocks/wallet-card (VINPAY_GLASS_MARK / WalletLogo), không trỏ thẳng file ảnh.' },
  { id: 'app-origin-source', re: /localhost:33\d\d|vinpay-all\.vercel\.app/, ext: /\.tsx?$/, skip: /^\s*(\/\/|\/?\*)/, owner: /lib\/app-origins\.ts$/, fix: 'Địa chỉ app nhúng lấy từ apps/vinpay/lib/app-origins.ts (CORE_APP_ORIGIN…), không ghi cứng localhost/Vercel (App review 404 2026-11-17).' },
  { id: 'receipt-shared', re: /Giao dịch (?:thành công|thất bại|đang xử lý)/, ext: /\.tsx$/, skip: /^\s*(\/\/|\/?\*)/, owner: /registry\/features\/history\/screens\.tsx$/, fix: 'Màn Kết quả / Chi tiết giao dịch dùng ReceiptResultScreen / ReceiptDetailScreen (core-wallet/flows/_receipt-adapter) — không dựng màn kết quả riêng.' },
  /* Mua sắm 2026-11-12 (lỗi lặp bo góc): superellipse làm méo thẻ/ảnh; tab dùng bo 14 (thẻ) / 8 (ảnh trong thẻ), corner-shape round. */
  { id: 'corner-shape-superellipse', re: /corner-shape:\s*superellipse/, ext: /\(vinclub\)[\/\\]vinclub-home[\/\\]experience[\/\\].*\.css$/, fix: 'Bo góc tab Mua sắm: thẻ 14 · ảnh trong thẻ 8 · corner-shape: round (không superellipse).' },
  /* 2026-11-17 (bug viền chọn ô Nguồn thanh toán bị bậc ở góc tick): smooth-corners-provider nhân mọi radius ×1.25, nên lớp viền
     phủ trong thẻ (absolute inset-0) phải kế thừa đúng góc thẻ: rounded-[inherit] + data-smooth-inherit="true", không tự đặt rounded-14/16. */
  { id: 'overlay-border-radius', re: /absolute inset-0[^"`]*\brounded-(?!full\b|\[inherit\])[\w[\]().-]+[^"`]*\bborder(?:-|\b)|\bborder(?:-\[|\s)[^"`]*absolute inset-0[^"`]*\brounded-(?!full\b|\[inherit\])/, ext: /\.tsx?$/, fix: 'Viền phủ trong thẻ (absolute inset-0) dùng rounded-[inherit] [corner-shape:inherit] và gắn data-smooth-inherit="true" — không đặt radius riêng (lệch góc với thẻ khi bo mượt).' },
  { id: 'inherit-radius-not-smoothed', re: /rounded-\[inherit\](?![^>]*data-smooth-inherit)|methodCard\.border\b(?![^>]*data-smooth-inherit)/, ext: /\.tsx$/, skip: /data-smooth-inherit/, fix: 'Phần tử kế thừa radius của thẻ phải có data-smooth-inherit="true", nếu không smooth-corners-provider nhân radius thêm lần nữa.' },
  /* 2026-11-11: amount field sized in `ch` over-counted "." separators and pushed "₫" away. */
  { id: 'ch-width', re: /(\d+(\.\d+)?ch\b(?![\w-])|\}ch[`"'])/, ext: /\.(tsx?|css)$/, fix: 'Không đo chiều rộng số tiền bằng `ch` (dấu "." hẹp hơn 1ch) — đo text thật (SpecialTextField) hoặc để inline-size auto.' },
  /* 2026-11-11: Cash Loan — 2 stepper 3 bước tự vẽ (bo-sung/parts Stepper, xac-nhan/_shared LoanStepper) lệch nhau (đường nối tràn, viền 1 vs 1.5, nhãn khác typo). */
  { id: 'hand-made-stepper', re: /\bfunction\s+\w*Stepper\b|\bconst\s+\w*Stepper\s*=/, ext: /\.tsx$/, fix: 'DLS chưa có Stepper — dùng 1 component chung của luồng (Cash Loan: LoanStepper ở cash-loan/external/_kit/ui.tsx), không định nghĩa stepper riêng từng màn.' },
  /* 2026-11-12 (LD-filter-month-disabled "Sai màu xem lại DLS"): screen CSS repainted disabled SelectBox months with XanhSM greys + a border. */
  { id: 'disabled-color-override', re: /:disabled\b[^{]*\{[^}]*\b(background(-color)?|color|border-color)\s*:\s*(?!var\(--(disabled|btn-primary)|transparent|inherit)/, ext: /\.css$/, fix: 'Trạng thái disabled lấy từ component DLS (token disabled-bg / disabled-border / disabled-fg) — CSS màn không tô lại màu disabled.' },
  /* 2026-11-12 (LD-search-open "cái này là liquid glass bar"): search docked on keyboard / screen bottom drawn as plain SearchBar on a white strip. */
  { id: 'docked-search-not-glass', re: /<SearchBar\b.*(dock|Dock|keyboard|Keyboard)|(dock|Dock|keyboard|Keyboard).*<SearchBar\b/, ext: /\.tsx$/, fix: 'Ô tìm kiếm nổi trên bàn phím / đáy màn = GlassSearchBar (DLS search-bar.tsx, Figma glassSearch, vật liệu GlassBar) — không SearchBar thường + nền trắng.' },
  /* 2026-11-18 ("ko alignment text", màn số tiền "Số dư ví không đủ để thanh toán · Nạp thêm"): chữ 12px đứng cạnh TextButton 14px → lệch cỡ + baseline.
     Chữ và TextButton cùng một dòng: chữ cùng cỡ với TextButton (size 20 ↔ typo-body-s · size 24 ↔ typo-body-m), hàng căn items-baseline, không ép !font-*. */
  { id: 'inline-text-action', re: /className="(?![^"]*flex-col)[^"]*(?<![\w-])flex(?![\w-])[^"]*".*typo-(body-xs|caption-[\w-]+)\b.*<TextButton\b|<TextButton\b[^>]*className="[^"]*!(font|text)-/, ext: /\.tsx$/, fix: 'Chữ + TextButton cùng dòng: chữ dùng cỡ khớp TextButton (20 ↔ typo-body-s, 24 ↔ typo-body-m), hàng items-baseline, không override !font-/!text- trên TextButton.' },
  /* 2026-11-12 (LD-list-filter-empty "arrow sai sai"): back drawn with the free rounded ArrowLeft01Icon instead of the DLS V-app chevron. */
  /* user 2026-11-18 "bàn phím bị lật lên": BottomSheet tự bỏ đệm đáy + home indicator khi chứa bàn phím hệ thống — màn không bù margin âm. */
  { id: 'keyboard-sheet-offset', re: /<HistoryKeyboard\b.*-mb-|-mb-[^"]*"[^>]*>\s*<HistoryKeyboard\b|[Kk]eyboard[\w-]*\s*\{[^}]*margin\s*:\s*\S+\s+\S+\s+-\d/, ext: /\.(tsx|css)$/, fix: 'Bàn phím hệ thống trong BottomSheet: không margin âm ở đáy (-mb- / margin … -16px). BottomSheet tự để bàn phím sát mép dưới và dùng home indicator của bàn phím.' },
  /* user 2026-11-18 "dư helptext": helptext chỉ là chữ có trong Figma / PRD (giới hạn ký tự, hướng dẫn nhập) — không câu tự giải thích hệ thống. */
  { id: 'explain-helptext', re: /helpText=[^>]*["`][^"`]*(\bvì\b|mặc định|tự động điền|do hệ thống)[^"`]*["`]/i, ext: /\.tsx$/, fix: 'Helptext không giải thích lý do (vì / mặc định / tự điền). Chỉ dùng chữ có trong Figma/PRD; muốn ghi chú thì báo trong chat.' },
  /* user 2026-12-01 "liên hệ hỗ trợ sai header và status bar … lỗi hệ thống lặp lại, ko dùng component DLS": màn mới tự dựng khung
     (Header thô + statusChrome={<StatusBar/>}, tiêu đề lệch trái) thay vì khung Phone (_ui.tsx) / Header hostTypography + WalletIconButton. */
  { id: 'hand-made-screen-chrome', re: /statusChrome=|<StatusBar\b|<Header\b(?![^\n]*\b(hostTypography|variant=["']large-title))/, ext: /\.tsx$/, skip: /^\s*(\/\/|\/?\*)/, fix: 'Màn ví dùng khung Phone (app/(core)/(vsp)/core-wallet/flows/_ui.tsx, headerTone="white") — hoặc đúng pattern <Header hostTypography title background={false} leading={<WalletIconButton icon="back" …/>}>. Status bar do Header tự vẽ: không import StatusBar, không statusChrome, không CSS ghi đè header.' },
  { id: 'free-back-glyph', re: /label=["'](Quay lại|Back|Trở về)["'][^>]*icon=\{ArrowLeft01Icon\}|icon=\{ArrowLeft01Icon\}[^>]*label=["'](Quay lại|Back|Trở về)["']/, ext: /\.tsx$/, fix: 'Nút back = <IconButton icon="back"> (glyph DLS ArrowLeft01VAppIcon / GSM arrow) — không ArrowLeft01Icon free.' },
];

/* Dev tooling that is never rendered inside a wallet flow (catalog / inspector pages) — not app UI, not gated.
 * Verified 2026-11-11: only reachable from /core-wallet (catalog) and /core-wallet/need-figma (placeholder for missing states). */
const SKIP = [
  'app/(core)/(vsp)/core-wallet/page.tsx',            // catalog page: source browser + style editor toolbar
  'app/(core)/(vsp)/core-wallet/_source-browser.tsx', // catalog inspector (imported only by page.tsx)
  'app/(core)/(vsp)/core-wallet/_style-editor.tsx',   // catalog colour editor (imported only by page.tsx)
  'app/(core)/(vsp)/core-wallet/need-figma/page.tsx', // "Cần Figma" placeholder page, not a product screen
];

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!/node_modules|\.next/.test(e.name)) out.push(...walk(p)); }
    else if (/\.(tsx?|css)$/.test(e.name)) out.push(p);
  }
  return out;
}

/* Component DLS (apps/core/components/ui) là nguồn chuẩn — không chấm chính nó. */
const targets = (files.length ? files : SCOPES.flatMap(walk)).filter(f => !f.includes('/components/ui/') && !SKIP.includes(path.relative(ROOT, f)));
const issues = [];
for (const file of targets) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const r of RULES) {
      if (!r.ext.test(file) || (r.owner && r.owner.test(file)) || !r.re.test(line) || (r.skip && r.skip.test(line))) continue;
      const allow = [line, lines[i - 1] || ''].some(l => new RegExp(`dls-allow:\\s*${r.id}\\s*—\\s*\\S`).test(l));
      if (!allow) issues.push({ rule: r.id, file: path.relative(ROOT, file), line: i + 1, code: line.trim().slice(0, 140), fix: r.fix });
    }
  });
}

if (asJson) console.log(JSON.stringify({ ok: !issues.length, count: issues.length, issues }, null, 1));
else {
  const by = Object.groupBy ? Object.groupBy(issues, x => x.rule) : issues.reduce((a, x) => ((a[x.rule] ??= []).push(x), a), {});
  for (const [rule, list] of Object.entries(by)) {
    console.log(`\n✗ ${rule} (${list.length}) — ${list[0].fix}`);
    for (const x of list) console.log(`   ${x.file}:${x.line}  ${x.code}`);
  }
  console.log(issues.length ? `\nDLS gate: FAIL — ${issues.length} lỗi` : 'DLS gate: PASS');
}
process.exit(issues.length ? 1 : 0);
