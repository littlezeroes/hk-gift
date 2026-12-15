import type { ScreenDef } from "../_kit/types"
import XacNhanInfo from "./info"
import XacNhanKiemTra from "./kiem-tra"
import XacNhanContract from "./contract"
import { ContractUnchecked, ContractUnscrolled, KiemTraAddressSheet, KiemTraEditSheet, KiemTraJobSheet } from "./states"

export const screens: ScreenDef[] = [
  { id: "xac-nhan-info", title: "Xác nhận thông tin", figmaNode: "64:215997", Component: XacNhanInfo },
  { id: "xac-nhan-kiem-tra", title: "Kiểm tra thông tin · Chỉnh sửa thông tin bổ sung", figmaNode: "239:70096", Component: XacNhanKiemTra },
  { id: "xac-nhan-kiem-tra-edit-sheet", title: "Sheet · Sửa thông tin bổ sung", figmaNode: "64:216010", Component: KiemTraEditSheet },
  { id: "xac-nhan-kiem-tra-job-sheet", title: "Sheet chọn · Nghề nghiệp (sửa)", figmaNode: "64:216088", Component: KiemTraJobSheet },
  { id: "xac-nhan-kiem-tra-address-sheet", title: "Sheet · Địa chỉ tạm trú (sửa)", figmaNode: "64:216070", Component: KiemTraAddressSheet },
  { id: "xac-nhan-contract", title: "Ký hợp đồng", figmaNode: "64:216176", Component: XacNhanContract },
  { id: "xac-nhan-contract-unscrolled", title: "Ký hợp đồng · Chưa cuộn hết", figmaNode: "64:214742", Component: ContractUnscrolled },
  { id: "xac-nhan-contract-unchecked", title: "Ký hợp đồng · Đã cuộn hết, chưa tick", figmaNode: "64:214741", Component: ContractUnchecked },
]
