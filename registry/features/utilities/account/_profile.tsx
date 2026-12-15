"use client"
/* Cài đặt › Thông tin tài khoản (Trang user profile, VinClub). Request Teams 30/11: chỉ đổi UI theo template VinClub.
   Nội dung theo VinClub v1 "Thông tin tài khoản" như đã dựng ở app/(vinclub)/vinclub-home/visual-10/gold-profile.tsx:
   ảnh đại diện (Chụp ảnh / Chọn từ thư viện) · Họ tên · Ngày sinh · Giới tính · Email và Số điện thoại.
   PO Trâm 09/12 ("Không có Bottomsheet này"): Họ tên, Ngày sinh, Giới tính lấy từ eKYC, không sửa được → không có sheet sửa,
   dòng không có mũi tên. GTTT sắp hết hạn (Trâm 09/12): thẻ nhắc xác thực lại ở đầu màn, "Xác thực ngay" mở eKYC.
   Thẻ đầu (avatar + tên + số điện thoại + dấu đã xác thực) giống thẻ profile của GreenSM ở màn Cài đặt. Dữ liệu hội viên là mẫu.
   Review: ?state=profile|id-expiring|photo */
import * as React from "react"
import { Camera01Icon, Image02Icon, SquareLock02Icon, UserIcon } from "@hugeicons/core-free-icons"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message"
import { Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { AccountFrame, useAccountNav, useToast, useVinclubTemplate } from "./_frame"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { ClubSection } from "@vsp/design-system/components/composite/section/section"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import account from "./account.module.css"
import css from "./support.module.css"

type Edit = "photo" | null
const PHONE = "0912***999"
const EMAIL = "manh.nguyen@gmail.com"
const pad = (n: number) => String(n).padStart(2, "0")
const dmy = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`

export function ProfileScreen() {
  const query = useSearchParams()
  const go = useAccountNav()
  const state = query.get("state")
  /* Thông tin cá nhân lấy từ eKYC, chỉ xem (PO Trâm 09/12). */
  const name = "Nguyễn Văn Mạnh"
  const birth = new Date(1990, 7, 15)
  const gender = "Nam"
  const idExpiring = state === "id-expiring"
  const [edit, setEdit] = React.useState<Edit>(state === "photo" ? state : null)
  const [toast, toastNode] = useToast()
  const open = (next: Exclude<Edit, null>) => setEdit(next)
  const close = React.useCallback(() => setEdit(null), [])
  const vinclub = useVinclubTemplate()
  const lock = <Icon icon={SquareLock02Icon} size={20} className="text-foreground-secondary" aria-label="Không đổi được" />
  const personal = <>
    <ItemListItem className={account.row} label="Họ tên" metadata={name} />
    <ItemListItem className={account.row} label="Ngày sinh" metadata={dmy(birth)} />
    <ItemListItem className={account.row} label="Giới tính" metadata={gender} />
  </>
  const contact = <>
    <ItemListItem className={account.row} label="Số điện thoại" metadata={PHONE} suffix={lock} />
    <ItemListItem className={account.row} label="Email" metadata={EMAIL} suffix={lock} />
  </>

  /* GTTT sắp hết hạn (PO Trâm 09/12, nguyên văn comment): InformMessage cảnh báo của DS, hành động mở luồng eKYC. */
  const reKyc = idExpiring && <section className={css.section} aria-label="Giấy tờ tùy thân sắp hết hạn">
    <InformMessage hierarchy={vinclub ? "warning" : "outline"} /* GSM nền xám: outline (nền trắng, viền mảnh) để thẻ không chìm, cùng mặt với các thẻ trắng (InformMessage usage) */ body="Giấy tờ tùy thân của bạn sắp hết hạn. Vui lòng xác thực lại tài khoản để không gián đoạn dịch vụ."
      actionLabel="Xác thực ngay" onAction={() => go("/driver-care/ekyc?lv=l1")} />
  </section>

  const sheet = edit && <Sheet title="Ảnh đại diện" onClose={close}>
    {edit === "photo" && <div>
      <ItemListItem label="Chụp ảnh" prefixType="icon" prefix={<Icon icon={Camera01Icon} size={22} />} onPress={() => { close(); toast("Bản xem thử: mở máy ảnh của hệ thống") }} />
      <ItemListItem label="Chọn từ thư viện" prefixType="icon" prefix={<Icon icon={Image02Icon} size={22} />} onPress={() => { close(); toast("Bản xem thử: mở thư viện ảnh của hệ thống") }} />
    </div>}
  </Sheet>

  return <>
    <AccountFrame title="Thông tin tài khoản" scenarioId="account-profile" onBack={() => go("/core-wallet/account")} overlay={sheet || undefined}>
      {/* Template VinClub (Trâm 03/12): như Hồ sơ VinClub › Thông tin tài khoản — ảnh đại diện căn giữa + "Thay đổi ảnh đại diện",
          nhóm có tiêu đề trên thẻ xám; cùng nội dung và thao tác với bản GSM bên dưới. */}
      {reKyc}
      {vinclub ? <>
        <section className={css.section} aria-label="Hồ sơ">
          <div className={account.head}>
            <Avatar size="lg"><AvatarFallback><Icon icon={UserIcon} size={28} className="text-foreground-tertiary" aria-hidden /></AvatarFallback></Avatar>
            <TextButton label="Thay đổi ảnh đại diện" leftIcon={<Icon icon={Camera01Icon} size={20} aria-hidden />} onClick={() => open("photo")} />
          </div>
        </section>
        {/* Nhóm VinClub = ClubSection của DS (thẻ xám, tiêu đề nằm trong thẻ thẳng hàng với dòng) — cùng nhóm ở Liên hệ & hỗ trợ. */}
        <section className={css.section} aria-label="Thông tin cá nhân"><ClubSection title="Thông tin cá nhân">{personal}</ClubSection></section>
        <section className={css.section} aria-label="Thông tin liên hệ"><ClubSection title="Thông tin liên hệ">{contact}</ClubSection></section>
      </> : <>
      <section className={css.section} aria-label="Hồ sơ">
        <div className={`${account.card} ${account.profile} bg-background`}>
          <span className={css.avatarButton}>
            <span className={account.avatar}><span className={account.avatarFace}><Icon icon={UserIcon} size={32} className="text-foreground-tertiary" aria-hidden /></span></span>
            <span className={css.camera}><IconButton icon={Camera01Icon} label="Đổi ảnh đại diện" shape="circle" size="24" iconSize={14} onClick={() => open("photo")} /></span>
          </span>
          <span className={account.profileCopy}><h1>{name}</h1><p>{PHONE}</p></span>
        </div>
      </section>
      <section className={css.section} aria-label="Thông tin cá nhân">
        <div className={`${account.card} bg-background`}>{personal}</div>
      </section>
      <section className={css.section} aria-label="Thông tin liên hệ">
        <div className={`${account.card} bg-background`}>{contact}</div>
      </section>
      </>}
    </AccountFrame>
    {toastNode}
  </>
}
