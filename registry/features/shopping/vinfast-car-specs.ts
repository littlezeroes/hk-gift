/* Thông số sản phẩm từng mẫu (user 02/12 "làm lại thông số, phân cấp rõ như trang VinFast"):
   lấy từ mục "Thông số sản phẩm" (tab Kích thước / Pin & Sạc) trên vinfastauto.com ngày 02/12/2026, phiên bản cơ sở của mỗi mẫu.
   Túi khí + màn hình: mục "Công nghệ trang bị" trên vinfastauto.com ngày 04/12/2026, bản cơ sở (Eco / Comfort).
   Ô nào VinFast không công bố thì để trống → không hiện dòng đó. Quãng đường, công suất, số chỗ, bảo hành lấy từ CARS. */
export type CarSpec = {
  dim?: string /* D × R × C, mm */; wheelbase?: number /* mm */; clearance?: number /* mm */; turn?: string
  torque?: number /* Nm */; drive?: string
  airbags?: number; screen?: string /* inch, màn hình giải trí (vf2/minio: màn hình sau vô lăng) */
  battery?: string /* kWh */; fast?: number /* phút 10–70% */; dc?: string /* kW */; ac?: string
  /* tab "Công nghệ trang bị" trên vinfastauto.com (bản cơ sở, 04/12/2026), đúng những mục VinFast công bố cho mẫu đó: [giá trị, đơn vị, nhãn] */
  tech?: [string, string, string][]
}
const ABS: [string, string, string] = ["ABS", "", "Chống bó cứng phanh"], HSA: [string, string, string] = ["HSA", "", "Hỗ trợ ngang dốc"]
const TECH: Record<string, [string, string, string][]> = {
  vf2: [["1", "túi khí", "Hệ thống túi khí"], ["7", "inch", "Màn hình sau vô lăng"], ABS],
  vf3: [["1", "túi khí", "Hệ thống túi khí"], ["10", "inch", "Màn hình"], ABS, HSA],
  vf5: [["6", "túi khí", "Hệ thống túi khí"], ["8", "inch", "Màn hình"], ["PM 2.5", "", "Lọc không khí"], ["1 vùng", "", "Điều hoà chỉnh cơ"]],
  "vf5-moi": [["6", "túi khí", "Hệ thống túi khí"], ["LED", "", "Hệ thống đèn"], ["4", "chế độ", "Phanh tái sinh"], ["10", "inch", "Màn hình"]],
  vf6: [["4", "túi khí", "Hệ thống túi khí"], ["12,9", "inch", "Màn hình"], ABS, HSA],
  "vf6-moi": [["2", "túi khí", "Hệ thống túi khí"], ["10", "inch", "Màn hình"], ["6", "loa", "Hệ thống âm thanh"], ["PM 2.5", "", "Lọc không khí"]],
  vf7: [["4", "túi khí", "Hệ thống túi khí"], ["12,9", "inch", "Màn hình"], ["2 vùng", "", "Điều hoà tự động"]],
  mpv7: [["4", "túi khí", "Hệ thống túi khí"], ["10,1", "inch", "Màn hình"], ["1 vùng", "", "Điều hoà tự động"], ["PM 2.5", "", "Lọc không khí"]],
  vf8: [["11", "túi khí", "Hệ thống túi khí"], ["15,6", "inch", "Màn hình"], ["2 vùng", "", "Điều hoà tự động"], ["Combi 1.0", "", "Lọc không khí"]],
  "vf8-moi": [["6", "túi khí", "Hệ thống túi khí"], ["12,9", "inch", "Màn hình"], ["2 vùng", "", "Điều hoà tự động"], ["Combi 1.0", "", "Lọc không khí"]],
  vf9: [["11", "túi khí", "Hệ thống túi khí"], ["15,6", "inch", "Màn hình"], ["3 vùng", "", "Điều hoà tự động"], ["Combi 1.0", "", "Lọc không khí"]],
  minio: [["1", "túi khí", "Hệ thống túi khí"], ["7", "inch", "Màn hình sau vô lăng"], ABS],
  herio: [["2", "túi khí", "Hệ thống túi khí"], ["8", "inch", "Màn hình"], ["PM 2.5", "", "Lọc không khí"], ["1 vùng", "", "Điều hoà chỉnh cơ"]],
  "vf5-green": [["2", "túi khí", "Hệ thống túi khí"], ["LED", "", "Hệ thống đèn"], ["4", "chế độ", "Phanh tái sinh"], ["10", "inch", "Màn hình"]],
  limo: [["4", "túi khí", "Hệ thống túi khí"], ["10,1", "inch", "Màn hình"], ["1 vùng", "", "Điều hoà tự động"]],
}
export const CAR_SPECS: Record<string, CarSpec> = {
  vf2: { airbags: 1, screen: "7", dim: "3.090 × 1.496 × 1.663", wheelbase: 2065, torque: 65, battery: "18,3", fast: 34, dc: "24 kW" },
  vf3: { airbags: 1, screen: "10", drive: "Cầu sau (RWD)", dim: "3.190 × 1.679 × 1.652", wheelbase: 2075 /* trang đặt cọc VF 3, 04/12 */, turn: "9 m", torque: 110, battery: "18,64", fast: 36, dc: "24 kW" },
  vf5: { airbags: 6, screen: "8", drive: "Cầu trước (FWD)", dim: "3.967 × 1.723 × 1.579", wheelbase: 2514, torque: 135, battery: "37,23", fast: 33, dc: "50 kW", ac: "6,6 kW" },
  "vf5-moi": { airbags: 6, screen: "10", drive: "Cầu trước (FWD)", dim: "3.987 × 1.772 × 1.595", torque: 180, battery: "43", dc: "60 kW", ac: "6,6 kW" },
  vf6: { airbags: 4, screen: "12,9", drive: "Cầu trước (FWD)", dim: "4.241 × 1.834 × 1.580", torque: 250, battery: "59,6", fast: 25, dc: "100 kW", ac: "7,2 kW" },
  "vf6-moi": { airbags: 2, screen: "10", drive: "Cầu trước (FWD)", dim: "4.246 × 1.827 × 1.616", clearance: 190, battery: "60", dc: "100 kW", ac: "7,2 kW" },
  vf7: { airbags: 4, screen: "12,9", drive: "Cầu trước (FWD)", dim: "4.545 × 1.890 × 1.636", wheelbase: 2840, torque: 250 },
  mpv7: { airbags: 4, screen: "10,1", drive: "Cầu trước (FWD)", dim: "4.740 × 1.872 × 1.734", wheelbase: 2840, torque: 280, battery: "60,13", fast: 30, dc: "80 kW", ac: "6,9 kW" },
  vf8: { airbags: 11, screen: "15,6", drive: "2 cầu (AWD)", dim: "4.750 × 1.934 × 1.667", wheelbase: 2950, torque: 310, battery: "87,7", dc: "149 kW", ac: "6,6 kW (1 pha) / 11 kW (3 pha)" },
  "vf8-moi": { airbags: 6, screen: "12,9", dim: "4.701 × 1.872 × 1.670", wheelbase: 2840, torque: 330 },
  vf9: { airbags: 11, screen: "15,6", drive: "2 cầu (AWD)", dim: "5.118 × 2.254 × 1.696", wheelbase: 3149, torque: 620, battery: "123", fast: 35, ac: "6,6 kW (1 pha) / 11 kW (3 pha)" },
  wild: { screen: "10", dim: "5.376 × 2.069 × 1.873", wheelbase: 3258, torque: 280, battery: "46,4", fast: 32, dc: "90 kW", ac: "6,6 kW" },
  minio: { airbags: 1, screen: "7", dim: "3.090 × 1.496 × 1.663", wheelbase: 2065, torque: 65, battery: "18,3", fast: 34, dc: "24 kW", ac: "3,3 kW" },
  herio: { airbags: 2, screen: "8", drive: "Cầu trước (FWD)", dim: "3.967 × 1.723 × 1.579", wheelbase: 2514, torque: 135, battery: "37,23", fast: 33, dc: "50 kW", ac: "6,6 kW" },
  "vf5-green": { airbags: 2, screen: "10", drive: "Cầu trước (FWD)", dim: "3.987 × 1.772 × 1.587", wheelbase: 2513, torque: 180 },
  limo: { airbags: 4, screen: "10,1", drive: "Cầu trước (FWD)", dim: "4.740 × 1.872 × 1.729", wheelbase: 2840, torque: 280, battery: "60,13", dc: "80 kW", ac: "6,9 kW" },
  nerio: { wheelbase: 2611, clearance: 165, torque: 242, drive: "Cầu trước (FWD)", battery: "41,9", fast: 27, dc: "60 kW" },
}
for (const [id, t] of Object.entries(TECH)) if (CAR_SPECS[id]) CAR_SPECS[id].tech = t
