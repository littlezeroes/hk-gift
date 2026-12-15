import type { ScreenDef } from "../_kit/types"
import { ProcessingScreen } from "./processing-screen"
import { DisbursedScreen, DisbursedZeroRateScreen } from "./disbursed-screen"
import { LoansScreen, loansState } from "./loans-screen"
import { NoOfferScreen, PendingScreen, RejectedScreen } from "./result-screens"

// Flow (Figma section 64:216283): kích hoạt → "Thành công?" → Approved: Giải ngân thành công → Danh sách khoản vay
//                                                         → NO: không duyệt / chưa có gói vay
//                                                         → Chờ duyệt: Result Status
// Section 247:47050 "① Đăng ký & duyệt hồ sơ" (Quản lý khoản vay 64:314623): 4 trạng thái hồ sơ trên Danh sách khoản vay;
//   Đang phê duyệt → sheet Giải ngân thành công 346:45817 / 346:45830 (cùng UI trang-thai-disbursed / -0).
export const screens: ScreenDef[] = [
  { id: "trang-thai-processing", title: "Kích hoạt · Đang phê duyệt (3 phút)", figmaNode: "308:77079", Component: ProcessingScreen },
  { id: "trang-thai-disbursed", title: "Giải ngân thành công", figmaNode: "206:65993", Component: DisbursedScreen },
  { id: "trang-thai-loans", title: "Danh sách khoản vay", figmaNode: "314:131182", Component: LoansScreen },
  { id: "trang-thai-loans-incomplete", title: "Danh sách khoản vay · Hồ sơ chờ hoàn tất", figmaNode: "64:314681", Component: loansState("incomplete") },
  { id: "trang-thai-loans-reviewing", title: "Danh sách khoản vay · Đang phê duyệt hồ sơ", figmaNode: "64:314682", Component: loansState("reviewing") },
  { id: "trang-thai-loans-failed", title: "Danh sách khoản vay · Đăng ký không thành công", figmaNode: "247:47051", Component: loansState("failed") },
  { id: "trang-thai-loans-rejected", title: "Danh sách khoản vay · Hồ sơ bị từ chối", figmaNode: "247:47676", Component: loansState("rejected") },
  { id: "trang-thai-disbursed-0", title: "Giải ngân thành công · Gói vay ưu đãi 0%", figmaNode: "206:66047", Component: DisbursedZeroRateScreen },
  { id: "trang-thai-pending", title: "Chờ phê duyệt (1 ngày làm việc)", figmaNode: "64:216289", Component: PendingScreen },
  { id: "trang-thai-rejected", title: "Hồ sơ không được duyệt", figmaNode: "64:368038", Component: RejectedScreen },
  { id: "trang-thai-no-offer", title: "Chưa có gói vay phù hợp", figmaNode: "64:369715", Component: NoOfferScreen },
]
