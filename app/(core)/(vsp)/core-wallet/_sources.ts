import { PAGES } from "@core-app/(tools)/canvas/driver-care/flows"
import vinpay from "@core-app/(tools)/vinpay-review/screens.json"
import { FLOWS, GROUPS } from "./flows/_catalog"
import type { Brand } from "@core/lib/brands"
import type { PreviewTheme } from "./_preview-theme"
import { FINTECH_HEADERS } from "../driver-home/_fintech-header-catalog"
import { HOME_HEADERS } from "../driver-home/_home-header-catalog"

export const SOURCE_CATEGORIES = [
  { id: "home", label: "Core Ví", section: "Tham chiếu" },
  { id: "activation", label: "Kích hoạt VinPay", section: "Onboarding" },
  { id: "account", label: "Tài khoản & điều khoản", section: "Vinpay" },
  { id: "identity", label: "Định danh & xác thực", section: "Vinpay" },
  { id: "banks", label: "Liên kết ngân hàng", section: "Vinpay" },
  { id: "payment-money", label: "Nạp & rút tiền", section: "Core Payment" },
  { id: "payment-transfer", label: "Chuyển tiền", section: "Core Payment" },
  { id: "payment-qr", label: "Thanh toán & QR", section: "Core Payment" },
  { id: "payment-utility", label: "Tiện ích giao dịch", section: "Core Payment" },
  { id: "payment-history", label: "Lịch sử giao dịch", section: "Core Payment" },
] as const
export type SourceCategory = typeof SOURCE_CATEGORIES[number]["id"]
export type WalletSource = {
  id: string
  category: SourceCategory
  group: string
  groupLabel: string
  title: string
  kind: "home" | "reference" | "payment" | "vinpay" | "activation"
  width: number
  height: number
  branch?: "entry" | "qr"
  flow?: string
  state?: string
  route?: string | null
  reference?: boolean
}

const paymentCategories: SourceCategory[] = ["payment-money", "payment-transfer", "payment-qr", "payment-utility", "payment-history"]
const references: WalletSource[] = [
  { id: "home:uglycash", category: "home", group: "home", groupLabel: "Home VinPay", title: "Home · Mới nhất · Wireframe", kind: "home", width: 390, height: 844, route: "/driver-home?concept=uglycash" },
  { id: "home:slots", category: "home", group: "home", groupLabel: "Home VinPay", title: "Home · Slots 5 khối", kind: "home", width: 390, height: 844, route: "/driver-home?concept=slots" },
  { id: "home:sumeria", category: "home", group: "home", groupLabel: "Home VinPay", title: "Home · Ví Sumeria", kind: "home", width: 390, height: 844, route: "/driver-home?concept=sumeria" },
  ...HOME_HEADERS.filter(option => option.id !== "default").map(option => ({ id: `home:hdr-${option.id}`, category: "home" as const, group: "home", groupLabel: "Home VinPay", title: `Home · Header ${option.name}`, kind: "home" as const, width: 390, height: 844, route: `/driver-home?concept=uglycash&hdr=${option.id}` })),
  ...FINTECH_HEADERS.map(layout => ({ id: `home:header-${layout.id}`, category: "home" as const, group: "home", groupLabel: "Home VinPay", title: `Home · Header ${layout.name}`, kind: "home" as const, width: 390, height: 844, route: `/driver-home?concept=uglycash&header=${layout.id}` })),
  { id: "home:revolut-center", category: "home", group: "home", groupLabel: "Home VinPay", title: "Home · Revolut cũ · Center", kind: "home", width: 390, height: 844, route: "/driver-home?concept=revolut-center" },
  { id: "reference:entry", category: "home", group: "reference", groupLabel: "Core Wallet · Thanh toán", title: "Nhập số tiền", kind: "reference", branch: "entry", width: 390, height: 844 },
  { id: "reference:qr", category: "home", group: "reference", groupLabel: "Core Wallet · Thanh toán", title: "QR mang sẵn số tiền", kind: "reference", branch: "qr", width: 390, height: 844 },
]

// Only the current wallet Home belongs in this catalog; old Driver Care Home entries are excluded.
const hiddenSources = new Set(["40029373:196034", "40029373:124345"])

/** One catalog composed from the complete upstream manifests, without copying states. */
export const WALLET_SOURCES: WalletSource[] = [
  ...references,
  ...PAGES.find(page => page.id === "activate")!.sections.flatMap(section => section.frames.map((frame) => ({
    id: `activation:${frame.url}`, category: "activation" as const,
    group: `activation:${section.title}`, groupLabel: section.title, title: frame.url.split("?")[0] === "/driver-care/activate" ? "Giới thiệu · Kích hoạt ví VinPay" : frame.name,
    kind: "activation" as const, route: frame.url, width: 390, height: 844,
  }))),
  ...[1, 2, 3].map(step => ({
    id: `activation:story:${step}`, category: "activation" as const,
    group: "activation:story", groupLabel: "Hướng dẫn xác thực", title: `Hướng dẫn xác thực · Bước ${step}`,
    kind: "activation" as const, route: `/driver-care/activate/verification?lv=l0&storyStep=${step}`, width: 390, height: 844,
  })),
  ...FLOWS.flatMap(flow => flow.states.map(state => ({
    id: `payment:${state.id}`, category: paymentCategories[GROUPS.findIndex(group => group.flows.includes(flow.id))],
    group: flow.id, groupLabel: `${flow.id} · ${flow.title}`, title: `${state.id} · ${state.label}`,
    kind: "payment" as const, flow: flow.id, state: state.id, width: 390,
    height: state.view === "detail" ? (["pending", "failed"].includes(state.variant) ? 961 : 881)
      : state.view === "result" && ["pending", "failed"].includes(state.variant) ? 865 : 844,
  }))),
  ...vinpay.flatMap(group => group.entries.filter(entry => !hiddenSources.has(entry.id)).map(entry => ({
    id: `vinpay:${entry.id}`, category: (group.id === "S01" ? "home" : Number(group.id.slice(1)) <= 4 ? "account" : Number(group.id.slice(1)) <= 12 ? "identity" : "banks") as SourceCategory,
    group: group.id, groupLabel: `${group.id} · ${group.name}`, title: entry.title,
    kind: "vinpay" as const, state: entry.id, route: entry.url, width: entry.width, height: entry.height,
    reference: entry.kind === "reference",
  }))),
]

export function sourceURL(source: WalletSource, brand: Brand, theme: PreviewTheme, home: { services: string; actions: string; reminders: string; sheet?: string; bg?: string; bal?: string; earn?: string; loan?: string; otp?: string }) {
  if (source.kind === "reference" || (source.kind === "vinpay" && !source.route)) return null
  const url = new URL(source.kind === "payment" ? "/core-wallet/flows" : source.route || "/core-wallet", "http://localhost")
  url.searchParams.set("brand", brand)
  url.searchParams.set("theme", theme)
  if (source.kind === "home") {
    url.searchParams.set("bar", "0")
    url.searchParams.set("svc", home.services)
    url.searchParams.set("actions", home.actions)
    url.searchParams.set("reminders", home.reminders)
    for (const key of ["bal", "earn", "loan", "otp"] as const) {
      const value = home[key]
      if (value) url.searchParams.set(key, value)
    }
    if (home.sheet) url.searchParams.set("sheet", home.sheet)
    if (home.bg && (source.id === "home:uglycash" || source.id.startsWith("home:hdr-"))) url.searchParams.set("bg", home.bg)
  } else {
    url.searchParams.set("embedded", "1")
    if (source.kind === "activation") url.searchParams.set("from", "h4")
    if (source.kind === "activation" || source.kind === "vinpay") url.searchParams.set("wallet", "1")
    if (source.kind === "payment") {
      url.searchParams.set("flow", source.flow!)
      url.searchParams.set("state", source.state!)
    }
  }
  return `${url.pathname}${url.search}`
}

export function findWalletSource(value: string | null) {
  return WALLET_SOURCES.find(source => source.id === (value === "home:driver" || value === "home:kbank" ? "home:uglycash" : value)) ?? WALLET_SOURCES[0]
}
