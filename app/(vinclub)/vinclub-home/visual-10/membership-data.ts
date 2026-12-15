/* Membership open state · data.
   Perks per rank: vinclub.vn "Điều kiện và chính sách ưu đãi" (read 2026-11-06), split into lines the way the
   production app shows them (VinFast Gold = "Giảm 0,5% giá trị giao dịch" + "Tích 0,5% … thành VPoint").
   Rank milestones (SAMPLE): v1 STAGING shots in Figma yn9dmCEvFll3VRFG9DdbKt (03-10…03-14: Diamond, Gold, Platinum
   tabs) plus the production Gold tab (VinFast 200 tr–800 tr, Vinmec 10 tr–100 tr, Vinhomes to 15 tỉ, Vinschool 1 con).
   Unknown cells stay empty (e.g. Vinpearl Gold/Platinum, Green SM Gold, Vinschool Platinum/Diamond).
   Member stats are SAMPLE for a Vàng member: one Gold milestone met (Vinmec), no Platinum one.
   Rule (v1): a rank needs ANY ONE milestone; spend = year N + 30% of N-1; review 31/12; upgrade as soon as met. */
export const LADDER = ["Thành viên", "Vàng", "Bạch Kim", "Kim Cương"] as const;
export type Tier = (typeof LADDER)[number];
export type Paid = Exclude<Tier, "Thành viên">;
export const isTier = (value: string): value is Tier => (LADDER as readonly string[]).includes(value);
export const isPaid = (value: string): value is Paid => isTier(value) && value !== "Thành viên";
const PAID: Paid[] = ["Vàng", "Bạch Kim", "Kim Cương"];

export const REVIEW_DATE = "31/12/2026";
export const YEAR = 2026;

export type BrandId = "vinfast" | "vinmec" | "vinhomes" | "vinschool" | "vinpearl" | "xanh-sm";
export const BRAND: Record<BrandId | "total", { name: string; logo: string }> = {
  vinfast: { name: "VinFast", logo: "/vinclub/dls/brand-vinfast.png" },
  vinmec: { name: "Vinmec", logo: "/vinclub/dls/brand-vinmec.png" },
  vinhomes: { name: "Vinhomes", logo: "/vinclub/dls/brand-vinhomes.png" },
  vinschool: { name: "Vinschool", logo: "/vinclub/dls/brand-vinschool.png" },
  vinpearl: { name: "Vinpearl", logo: "/vinclub/dls/brand-vinpearl.png" },
  "xanh-sm": { name: "Green SM", logo: "/vinclub/dls/brand-xanh-sm.png" },
  total: { name: "VinClub", logo: "/vinclub/pattern-lab/logo.svg" },
};

/* V15 gold-sharp icon family (public/ui-templates/sumeria/home/gold-sharp). */
export type PerkKind = "discount" | "vpoint" | "gift";
export const PERK_ICON: Record<PerkKind, string> = {
  discount: "/ui-templates/sumeria/home/gold-sharp/svc-card.webp",
  vpoint: "/ui-templates/sumeria/home/gold-sharp/svc-piggy.webp",
  gift: "/ui-templates/sumeria/home/gold-sharp/svc-gift.webp",
};
type Line = { kind: PerkKind; text: string };
const pair = (off: string, earn: string, unit = "giá trị giao dịch"): Line[] => [{ kind: "discount", text: `Giảm ${off} ${unit}` }, { kind: "vpoint", text: `Tích ${earn} ${unit} thành VPoint` }];
/* Production brand order (VinFast, Vinmec, Vinhomes, Vinschool, …). */
export const PNLS: { brand: BrandId; perks: Record<Paid, Line[]> }[] = [
  { brand: "vinfast", perks: { "Vàng": pair("0,5%", "0,5%"), "Bạch Kim": pair("1%", "1%"), "Kim Cương": pair("1,5%", "1,5%") } },
  { brand: "vinmec", perks: { "Vàng": pair("1%", "1%", "giá dịch vụ"), "Bạch Kim": pair("2%", "2%", "giá dịch vụ"), "Kim Cương": pair("3%", "3%", "giá dịch vụ") } },
  /* vinclub.vn: up to 1% / 1,3% / 1,7% by project group, half off the price and half as VPoint. */
  { brand: "vinhomes", perks: Object.fromEntries(PAID.map((tier, i) => { const half = ["0,5%", "0,65%", "0,85%"][i]; return [tier, [{ kind: "discount", text: `Giảm đến ${half} giá bán, tùy nhóm dự án` }, { kind: "vpoint", text: `Tích đến ${half} giá trị giao dịch thành VPoint` }]]; })) as Record<Paid, Line[]> },
  { brand: "vinschool", perks: Object.fromEntries(PAID.map((tier, i) => [tier, [{ kind: "discount", text: `Giảm ${["2%", "3%", "4%"][i]} học phí chính khóa, ngoại khóa, xe bus, đồng phục` }]])) as Record<Paid, Line[]> },
  { brand: "vinpearl", perks: Object.fromEntries(PAID.map((tier, i) => [tier, [{ kind: "vpoint", text: `Tích ${["1%", "1,5%", "2%"][i]} thành VPoint trên tất cả dịch vụ` }]])) as Record<Paid, Line[]> },
  { brand: "xanh-sm", perks: { "Vàng": pair("6%", "1%", "giá trị mỗi cuốc xe"), "Bạch Kim": pair("7%", "1,5%", "giá trị mỗi cuốc xe"), "Kim Cương": pair("8%", "2%", "giá trị mỗi cuốc xe") } },
];
/* Thành viên: no discount or earning (vinclub.vn: "Chỉ áp dụng tích VPoint cho hạng thành viên Gold, Platinum, Diamond"). */
export const MEMBER_PERKS: Line[] = [
  { kind: "gift", text: "Tiêu VPoint khi thanh toán đơn hàng online, offline và mua voucher" },
  { kind: "vpoint", text: "Nạp VPoint sau khi xác thực eKYC · tối thiểu 10, tối đa 5.000 VPoint/ngày" },
];

/* Milestones per brand and rank (SAMPLE, sources above). Several goals in one cell = "hoặc". */
type Metric = "spend" | "nights" | "children";
type Goal = { metric: Metric; min: number };
const spend = (min: number): Goal => ({ metric: "spend", min });
const RULES: Record<BrandId | "total", Partial<Record<Paid, Goal[]>>> = {
  vinfast: { "Vàng": [spend(200e6)], "Bạch Kim": [spend(800e6)], "Kim Cương": [spend(1.5e9)] },
  vinmec: { "Vàng": [spend(10e6)], "Bạch Kim": [spend(100e6)], "Kim Cương": [spend(500e6)] },
  vinhomes: { "Vàng": [spend(5e6)], "Bạch Kim": [spend(15e9)], "Kim Cương": [spend(30e9)] },
  vinschool: { "Vàng": [{ metric: "children", min: 1 }] },
  vinpearl: { "Kim Cương": [{ metric: "nights", min: 50 }, spend(100e6)] },
  "xanh-sm": { "Bạch Kim": [spend(10e6)], "Kim Cương": [spend(30e6)] },
  total: { "Bạch Kim": [spend(3.5e9)], "Kim Cương": [spend(7.5e9)] },
};

/* SAMPLE member stats (đồng; this year, last year = 0 everywhere as in v1 staging). */
const SPEND: Record<BrandId, number> = { vinfast: 12_000_000, vinmec: 44_000_000, vinhomes: 0, vinschool: 0, vinpearl: 73_700_000, "xanh-sm": 8_660_000 };
const NIGHTS: Partial<Record<BrandId, number>> = { vinpearl: 0 };
const CHILDREN: Partial<Record<BrandId, number>> = { vinschool: 0 };
const TOTAL = Object.values(SPEND).reduce((sum, value) => sum + value, 0);
export const spentAt = (brand: BrandId | "total") => brand === "total" ? TOTAL : SPEND[brand];

const decimal = (value: number) => value.toLocaleString("vi-VN", { maximumFractionDigits: 2 });
/** Short money for milestone copy: 200 triệu · 1,5 tỉ. */
export function money(value: number) {
  if (value >= 1e9) return `${decimal(value / 1e9)} tỉ`;
  if (value >= 1e6) return `${decimal(value / 1e6)} triệu`;
  return `${value.toLocaleString("vi-VN")} đồng`;
}
/** Full amount as v1 shows it: 12.000.000 VNĐ. */
export const vnd = (value: number) => `${value.toLocaleString("vi-VN")} VNĐ`;

export type Milestone = Goal & { label: string; value: number; pct: number; met: boolean };
export type PnlCard = { brand: BrandId | "total"; perks?: Line[]; goals: Milestone[]; met: boolean; spent: number; nights?: number; children?: number };

/** Milestone copy in the production wording; spend shows its band up to the next rank's milestone at the same brand. */
function labelOf(brand: BrandId | "total", tier: Paid, goal: Goal) {
  if (goal.metric === "nights") return `Ở từ ${goal.min} đêm phòng/năm.`;
  if (goal.metric === "children") return `Có ${goal.min} con đang học tại Vinschool.`;
  const above = PAID.slice(PAID.indexOf(tier) + 1).map(next => RULES[brand][next]?.find(g => g.metric === "spend")).find(Boolean);
  const subject = brand === "total" ? "Tổng chi tiêu tại các thương hiệu" : "Chi tiêu";
  return above ? `${subject} từ ${money(goal.min)} đến dưới ${money(above.min)} đồng/năm.` : `${subject} từ ${money(goal.min)} đồng/năm.`;
}

/** One card per PnL for `tier` (perks + that brand's milestones), then VinClub's ecosystem milestone if the rank has one. */
export function cardsFor(tier: Paid): PnlCard[] {
  const build = (brand: BrandId | "total", perks?: Line[]): PnlCard => {
    const nights = brand === "total" ? undefined : NIGHTS[brand];
    const children = brand === "total" ? undefined : CHILDREN[brand];
    const goals = (RULES[brand][tier] ?? []).map(goal => {
      const value = goal.metric === "nights" ? nights ?? 0 : goal.metric === "children" ? children ?? 0 : spentAt(brand);
      const met = value >= goal.min;
      /* Never round an unmet milestone up to 100%. */
      return { ...goal, label: labelOf(brand, tier, goal), value, met, pct: met ? 100 : Math.min(99, Math.round((value / goal.min) * 100)) };
    });
    return { brand, perks, goals, met: goals.some(goal => goal.met), spent: spentAt(brand), nights, children };
  };
  const cards = PNLS.map(pnl => build(pnl.brand, pnl.perks[tier]));
  return RULES.total[tier] ? [...cards, build("total")] : cards;
}

/** Breakdown shown under "Xem thêm" (v1 sheet "Xét hạng tại …"). */
export const formulaFor = (spent: number) => ({
  rule: "Cách tính doanh số tích lũy xét hạng năm N: doanh số năm N + 30% doanh số năm N-1.",
  rows: [`Doanh số ${YEAR}: ${vnd(spent)}`, `Doanh số ${YEAR - 1}: ${vnd(0)}`],
  note: "Năm N là năm hiện tại. Doanh số là tổng giá trị chi tiêu từ các giao dịch đủ điều kiện được tích lũy xét hạng theo chính sách của từng công ty thành viên.",
});
