import type { ScreenDef } from "../_kit/types"
import {
  Error12018Screen,
  Error12026AgeScreen,
  Error12017Screen,
  Error12027Screen,
  Error12104Screen,
  Error12003Screen,
  ErrorDeScreen,
  ErrorNetworkDialogScreen,
} from "./screens"

// Thứ tự theo Figma section "Error" 314:138273 (trái → phải; 12104 nằm ở cột Flow shape 345:43560)
export const screens: ScreenDef[] = [
  { id: "errors-12018", title: "Lỗi 12018 · CCCD đã hết hạn", figmaNode: "345:43569", Component: Error12018Screen },
  { id: "errors-12026-age", title: "Lỗi 12026 (AGE) · Chưa đủ điều kiện độ tuổi", figmaNode: "345:43640", Component: Error12026AgeScreen },
  { id: "errors-12017", title: "Lỗi 12017 · Vượt số lần tạo OTP", figmaNode: "345:43686", Component: Error12017Screen },
  { id: "errors-12027", title: "Lỗi 12027 · Chưa thể xác thực khuôn mặt", figmaNode: "345:43732", Component: Error12027Screen },
  { id: "errors-12104", title: "Lỗi 12104 / 12002 · Dịch vụ đang được cập nhật", figmaNode: "392:59719", Component: Error12104Screen },
  { id: "errors-12003", title: "Lỗi 12003 / 12007 · Gói vay vừa được cập nhật", figmaNode: "345:43824", Component: Error12003Screen },
  { id: "errors-de", title: "Lỗi DE / 12026 khác · Chưa có gói vay phù hợp", figmaNode: "345:43875", Component: ErrorDeScreen },
  { id: "errors-dialog", title: "Mất kết nối mạng (dialog)", figmaNode: "354:55785", Component: ErrorNetworkDialogScreen },
]
