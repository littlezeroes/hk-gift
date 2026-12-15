import type { ComponentProps } from "react"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { UserIcon, SecurityCheckIcon, MoreHorizontalIcon, GridViewIcon, ViewIcon, ViewOffIcon, Clock01Icon, BankIcon, Money03Icon, MoneySend02Icon, Wallet01Icon, SavingsIcon, Notification02Icon, Cancel01Icon, Add01Icon, ArrowUpDownIcon, ArrowDown02Icon, ArrowUp02Icon, ArrowRight01Icon, ArrowDown01Icon, ArrowUp01Icon, ArrowLeft01Icon } from "@hugeicons/core-free-icons"

const icons = {
  "user": UserIcon,
  "security-check": SecurityCheckIcon,
  "more-horizontal": MoreHorizontalIcon,
  "grid-view": GridViewIcon,
  "view": ViewIcon,
  "view-off": ViewOffIcon,
  "clock-01": Clock01Icon,
  "bank": BankIcon,
  "money-03": Money03Icon,
  "money-send-02": MoneySend02Icon,
  "wallet-01": Wallet01Icon,
  "savings": SavingsIcon,
  "notification-02": Notification02Icon,
  "cancel-01": Cancel01Icon,
  "add-01": Add01Icon,
  "arrow-up-down": ArrowUpDownIcon,
  "arrow-down-02": ArrowDown02Icon,
  "arrow-up-02": ArrowUp02Icon,
  "arrow-right-01": ArrowRight01Icon,
  "arrow-down-01": ArrowDown01Icon,
  "arrow-up-01": ArrowUp01Icon,
  "arrow-left-01": ArrowLeft01Icon,
  "user-solid": [
  ["path", { d: "M17.8063 14.8372C17.9226 14.9064 18.0663 14.9875 18.229 15.0793C18.9418 15.4814 20.0193 16.0893 20.7575 16.8118C21.2191 17.2637 21.6578 17.8592 21.7375 18.5888C21.8223 19.3646 21.4839 20.0927 20.8048 20.7396C19.6334 21.8556 18.2276 22.75 16.4093 22.75H7.59104C5.77274 22.75 4.36695 21.8556 3.1955 20.7396C2.51649 20.0927 2.17802 19.3646 2.26283 18.5888C2.34257 17.8592 2.78123 17.2637 3.2429 16.8118C3.98106 16.0893 5.05857 15.4814 5.77139 15.0793C5.93404 14.9875 6.07773 14.9064 6.19404 14.8372C9.74809 12.7209 14.2523 12.7209 17.8063 14.8372Z", fill: "currentColor" }],
  ["path", { d: "M6.75018 6.5C6.75018 3.6005 9.10068 1.25 12.0002 1.25C14.8997 1.25 17.2502 3.6005 17.2502 6.5C17.2502 9.39949 14.8997 11.75 12.0002 11.75C9.10068 11.75 6.75018 9.39949 6.75018 6.5Z", fill: "currentColor" }],
],
  "clock-01-solid": [
  ["path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 1.25a10.75 10.75 0 1 0 0 21.5 10.75 10.75 0 0 0 0-21.5ZM12 7.25a.75.75 0 0 0-.75.75v4c0 .199.079.39.22.53l2 2a.75.75 0 0 0 1.06-1.06l-1.78-1.78V8a.75.75 0 0 0-.75-.75Z", fill: "currentColor" }],
],
  "wallet-01-solid": [
  ["path", { fillRule: "evenodd", clipRule: "evenodd", d: "M18.7077 5.14056C18.7931 5.45838 18.8239 5.80745 18.835 6.21949C18.981 6.23237 19.1214 6.24764 19.2563 6.26574C20.1631 6.38736 20.9639 6.65253 21.6051 7.29223C22.2463 7.93193 22.512 8.73087 22.6339 9.6355C22.7501 10.4972 22.75 11.5859 22.75 12.9061V14.9937C22.75 16.314 22.7501 17.4027 22.6339 18.2643C22.512 19.169 22.2463 19.9679 21.6051 20.6076C20.9639 21.2473 20.1631 21.5125 19.2563 21.6341C18.3927 21.7499 17.3014 21.7499 15.978 21.7499H9.97398C8.19196 21.7499 6.75559 21.7499 5.6259 21.5984C4.45303 21.4411 3.4655 21.1045 2.68118 20.322C1.89687 19.5395 1.55952 18.5543 1.40183 17.3842C1.24995 16.2571 1.24997 14.8241 1.25 13.0463V13.0463V5.17496C1.25 3.55953 2.56262 2.24997 4.18182 2.24997L14.089 2.24992C14.8663 2.2495 15.4435 2.24919 15.9436 2.38286C17.2926 2.74348 18.3462 3.79471 18.7077 5.14056ZM15.4372 4.2664C15.22 4.20833 14.9259 4.19995 13.9541 4.19995H4.18137C3.64164 4.19995 3.2041 4.63647 3.2041 5.17495C3.2041 5.71342 3.64164 6.14994 4.18137 6.14994L15.9776 6.14994C16.2901 6.14993 16.5897 6.14992 16.8763 6.15144C16.8674 5.89936 16.8505 5.7613 16.8193 5.64525C16.6386 4.97232 16.1117 4.44671 15.4372 4.2664ZM17.5 11.9999C18.6046 11.9999 19.5 12.8953 19.5 13.9999C19.5 15.1044 18.6046 15.9999 17.5 15.9999C16.3954 15.9999 15.5 15.1044 15.5 13.9999C15.5 12.8953 16.3954 11.9999 17.5 11.9999Z", fill: "currentColor" }],
],
} satisfies Record<string, ComponentProps<typeof Icon>["icon"]>

export type HomeIconName = keyof typeof icons
export function HomeIcon({ name, size = 24, ...props }: Omit<ComponentProps<typeof Icon>, "icon" | "size"> & { name: HomeIconName; size?: number }) {
  /* Icon solid chỉ tô (fill): nét 1.5 của bộ outline lấp mất chỗ khoét — kim đồng hồ Lịch sử thành chấm đen (Work 08/12, LD-driver-error). */
  return <Icon icon={icons[name]} size={size} strokeWidth={name.endsWith("-solid") ? 0 : 1.5} aria-hidden="true" data-home-icon={name} {...props} />
}
