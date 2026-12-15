import type { ScreenDef, SectionDef } from "./types"
import { screens as onboarding } from "../onboarding"
import { screens as offering } from "../offering"
import { screens as ekyc } from "../ekyc"
import { screens as otp } from "../otp"
import { screens as boSung } from "../bo-sung"
import { screens as xacNhan } from "../xac-nhan"
import { screens as trangThai } from "../trang-thai"
import { screens as errors } from "../errors"
import { screens as quanLy } from "../quan-ly"

export const SECTIONS: SectionDef[] = [
  { id: "onboarding", title: "Onboarding", screens: onboarding },
  { id: "offering", title: "Offering", screens: offering },
  { id: "ekyc", title: "eKYC · OCR · NFC · Khuôn mặt", screens: ekyc },
  { id: "otp", title: "SMS OTP", screens: otp },
  { id: "bo-sung", title: "Bổ sung thông tin", screens: boSung },
  { id: "xac-nhan", title: "Xác nhận thông tin & Ký hợp đồng", screens: xacNhan },
  { id: "trang-thai", title: "Trạng thái hồ sơ · Giải ngân · Khoản vay", screens: trangThai },
  { id: "quan-ly", title: "Quản lý khoản vay · Trả nợ · Thanh toán · Tiện ích", screens: quanLy },
  { id: "errors", title: "Lỗi", screens: errors },
]

export const ALL_SCREENS: ScreenDef[] = SECTIONS.flatMap((s) => s.screens)

export function findScreen(id: string): ScreenDef | undefined {
  return ALL_SCREENS.find((s) => s.id === id)
}
