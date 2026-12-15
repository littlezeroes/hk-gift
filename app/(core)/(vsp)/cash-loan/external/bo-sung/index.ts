import type { ScreenDef } from "../_kit/types"
import {
  BoSungAccountCheckingScreen,
  BoSungAccountMismatchScreen,
  BoSungAccountNotFoundScreen,
  BoSungAddressSameScreen,
  BoSungBankSheetScreen,
  BoSungContactsPermissionScreen,
  BoSungFormErrorScreen,
  BoSungFormFilledScreen,
  BoSungFormScreen,
  BoSungOptionSheetScreen,
  BoSungProvinceSheetScreen,
  BoSungSearchEmptyScreen,
} from "./bo-sung-form"

/* Figma B59vkwL2oTi5tjhBfNij3p · section 64:214747 "Bổ sung thông tin" (form 64:215406 / 484:49111) */
export const screens: ScreenDef[] = [
  { id: "bo-sung-form", title: "Bổ sung thông tin", figmaNode: "64:215406", Component: BoSungFormScreen },
  { id: "bo-sung-form-error", title: "Bổ sung thông tin · Bỏ trống field (lỗi)", figmaNode: "64:215060", Component: BoSungFormErrorScreen },
  { id: "bo-sung-form-filled", title: "Bổ sung thông tin · Đã điền đủ", figmaNode: "64:215293", Component: BoSungFormFilledScreen },
  // Tài khoản nhận tiền (64:215159)
  { id: "bo-sung-account-checking", title: "Tài khoản nhận tiền · Đang kiểm tra", figmaNode: "64:215266", Component: BoSungAccountCheckingScreen },
  { id: "bo-sung-account-mismatch", title: "Tài khoản nhận tiền · Không chính chủ", figmaNode: "64:215321", Component: BoSungAccountMismatchScreen },
  { id: "bo-sung-account-not-found", title: "Tài khoản nhận tiền · Không tồn tại", figmaNode: "64:215349", Component: BoSungAccountNotFoundScreen },
  { id: "bo-sung-bank-sheet", title: "Sheet · Chọn Ngân hàng", figmaNode: "64:215163", Component: BoSungBankSheetScreen },
  // Người liên hệ khẩn cấp (64:214748)
  { id: "bo-sung-contacts-permission", title: "Dialog · Cho phép truy cập danh bạ", figmaNode: "64:214881", Component: BoSungContactsPermissionScreen },
  // Nghề nghiệp (64:214886) — cùng UI với Chức vụ 64:214999 · Mục đích vay 64:214888 · Mối quan hệ 64:214749
  { id: "bo-sung-option-sheet", title: "Sheet chọn · Nghề nghiệp (radio)", figmaNode: "64:214887", Component: BoSungOptionSheetScreen },
  // Địa chỉ hiện tại (64:215001) — sheet Tỉnh cùng UI sheet Phường/Xã 64:215007
  { id: "bo-sung-address-same", title: "Địa chỉ · Giống địa chỉ thường trú", figmaNode: "64:215038", Component: BoSungAddressSameScreen },
  { id: "bo-sung-province-sheet", title: "Sheet tìm kiếm · Tỉnh / Thành phố", figmaNode: "64:215003", Component: BoSungProvinceSheetScreen },
  { id: "bo-sung-search-empty", title: "Sheet tìm kiếm · Không tìm thấy kết quả", figmaNode: "64:215005", Component: BoSungSearchEmptyScreen },
]
