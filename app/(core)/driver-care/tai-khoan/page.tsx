"use client"

import Link from "next/link"
import { ShieldCheck, Lock, UserRound, Wallet, Bell, Headset, FileText } from "../_icons"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useDC } from "../_ui"
import { WhiteShell, V2Title } from "../_v2"

/* Tab Tài khoản — PROFILE tài xế (KHÁC Ví VinPay). Nền trắng, đơn giản.
 *   Profile: avatar + tên + SĐT + trạng thái xác thực
 *   Tài khoản: Thông tin cá nhân · Xác thực · Ví VinPay (→ màn Ví riêng)
 *   Khác: Thông báo · Hỗ trợ · Điều khoản */
export default function Account() {
  const { lv, href } = useDC()
  const verified = lv === "l2"

  return (
    <WhiteShell title="Tài khoản" active="tai-khoan">
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-item-gap)]">
        <span className="size-[64px] rounded-full bg-secondary flex items-center justify-center typo-title-m">M</span>
        <span className="flex-1">
          <span className="block typo-title-m">Nguyễn Văn Minh</span>
          <span className="block typo-body-s text-foreground-secondary">0938 *** 732 · Tài xế 2W</span>
          {verified ? (
            <span className="mt-[var(--vp-space-stack-xs)] inline-flex items-center gap-[var(--vp-space-inline-xs)] typo-caption-m text-foreground-success"><ShieldCheck size={14} />Đã xác thực</span>
          ) : (
            <Link href={href("/driver-care/ekyc", { from: "home" })} className="mt-[var(--vp-space-stack-xs)] inline-flex items-center gap-[var(--vp-space-inline-xs)] typo-caption-m text-foreground-warning"><Lock size={14} />Chưa xác thực · Xác thực ngay ›</Link>
          )}
        </span>
      </div>

      <V2Title title="Tài khoản" />
      <ItemList className="px-[var(--vp-space-card-padding)]">
        <ItemListItem label="Thông tin cá nhân" prefix={<UserRound size={24} />} prefixType="icon" showChevron divider />
        <Link href={verified ? "#" : href("/driver-care/ekyc", { from: "home" })}>
          <ItemListItem label="Xác thực tài khoản" sublabel={verified ? "Đã xác thực" : "Chưa xác thực"} prefix={<ShieldCheck size={24} />} prefixType="icon" showChevron divider />
        </Link>
        <Link href={href("/driver-care/home/vi")}>
          <ItemListItem label="Ví VinPay" sublabel="Nạp, rút, chuyển tiền" prefix={<Wallet size={24} />} prefixType="icon" showChevron />
        </Link>
      </ItemList>

      <V2Title title="Khác" />
      <ItemList className="px-[var(--vp-space-card-padding)]">
        <ItemListItem label="Thông báo" prefix={<Bell size={24} />} prefixType="icon" showChevron divider />
        <ItemListItem label="Hỗ trợ" prefix={<Headset size={24} />} prefixType="icon" showChevron divider />
        <ItemListItem label="Điều khoản & chính sách" prefix={<FileText size={24} />} prefixType="icon" showChevron />
      </ItemList>
    </WhiteShell>
  )
}
