"use client"

/*
 * Offering + sheet "Lịch thanh toán dự kiến" mở sẵn — Figma B59vkwL2oTi5tjhBfNij3p
 *   1058:49416 sheet 6 kỳ (hug content) — nền: Offering có gói 0% (206:76452), kỳ 6 tháng
 *   1058:49535 sheet 12 kỳ (max height, bảng cuộn) — nền: Offering thường (206:75804), kỳ 12 tháng
 */
import { OfferingScreen } from "./offering-screen"

export function OfferingSchedule6() {
  return <OfferingScreen initialAmount={3_000_000} zeroMax={3_000_000} initialMonths={6} scheduleOpen />
}

export function OfferingSchedule12() {
  return <OfferingScreen initialAmount={3_000_000} initialMonths={12} scheduleOpen />
}
