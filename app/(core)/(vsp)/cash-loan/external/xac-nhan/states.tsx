"use client"

/*
 * State dựng sẵn của Kiểm tra thông tin (section 64:216009) và Ký hợp đồng (section 64:214740)
 * — Figma B59vkwL2oTi5tjhBfNij3p. Mỗi state = 1 id route, dùng lại đúng màn gốc với sheet/trạng thái mở sẵn.
 */
import XacNhanKiemTra from "./kiem-tra"
import XacNhanContract from "./contract"

/** 64:216010 — sheet "Thông tin bổ sung" (form sửa) */
export const KiemTraEditSheet = () => <XacNhanKiemTra initialSheet="form" />
/** 64:216088 — sheet chọn "Nghề nghiệp" (radio) */
export const KiemTraJobSheet = () => <XacNhanKiemTra initialSheet="job" />
/** 64:216070 — sheet "Địa chỉ tạm trú" (ô nhập, Lưu tắt khi rỗng) */
export const KiemTraAddressSheet = () => <XacNhanKiemTra initialSheet="address" />

/** 64:214742 — chưa cuộn hết: FAB "Cuộn xuống", chưa có bottom bar */
export const ContractUnscrolled = () => <XacNhanContract initial="unscrolled" />
/** 64:214741 — đã cuộn hết, chưa tick consent, CTA tắt */
export const ContractUnchecked = () => <XacNhanContract initial="unchecked" />
