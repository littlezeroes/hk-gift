"use client"
import { earnName } from "@core-app/(vsp)/core-wallet/_brand-name"
import { CountUp } from "./earn-tier-sheet"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
/* Figma 40027151:6747 (informMessage Số dư sinh lời) — bản tiếng Việt, tên sản phẩm theo app. */
const EARN_TRUST_NOTE = "VinPay Earn là sản phẩm tài chính được cung cấp bởi Công ty Cổ phần WealthNet, giúp Khách hàng góp vốn hợp tác kinh doanh với WealthNet trên nền tảng Ứng dụng VinPay. Số tiền góp vốn đầu tư do Khách hàng chuyển vào tài khoản VinPay Earn sẽ được ủy thác đầu tư cho Công ty Cổ phần Quản lý Quỹ Kỹ thương và được lưu ký tại Ngân hàng TMCP Kỹ Thương Việt Nam. Để làm rõ, VinPay Earn là hoạt động đầu tư linh hoạt, không phải tiền gửi tiết kiệm."
import { createPortal } from "react-dom"
import { HISTORY_TYPES, historyRowMatch } from "@registry/lib/history-taxonomy"
import { ImageArtwork } from "@vsp/design-system/components/composite/image-frame/artwork-shape";
import { color as dlsColors } from "../../../../../packages/tokens/generated/color"
import { size as dlsSize } from "../../../../../packages/tokens/generated/size"
import { spacing as dlsSpacing } from "../../../../../packages/tokens/generated/tokens"
import { layout as dlsLayout } from "../../../../../packages/tokens/generated/layout"

import { isFlowPreview } from "@registry/lib/flow-preview"
import { illustrationVisualUrl, serviceVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual"
import { ServiceArtwork } from "@vsp/design-system/components/composite/service-artwork/service-artwork"
import { serviceArtUrl } from "@vinpay/lib/service-art" /* receipts: same service icon as VAS + Lịch sử */
import "./utilities-qa.css";
import {resolveMembershipTier} from "@vinclub-app/vinclub-home/visual-10/membership-tiers";
import {MembershipCardFace} from "@vinclub-app/vinclub-home/visual-10/membership-card-face";
import "@vinclub-app/vinclub-home/visual-10/red-shader.css";
import "./whiteglass-wallet.css";
import "./vinclub-home-ui.css";
import "./option2-material.css";
import {ContourPattern} from "@vinclub-app/vinclub-home/visual-10/contour-pattern";

import {VPointPaymentGuide} from "./vpoint-payment-guide";
import {ServiceGlyph,type ServiceIconStyle} from "@vsp/design-system/components/composite/service-icon/wallet-service-glyph";
import "./vpoint-payment.css";
import {REMINDERS,ReminderCard,reminderArt,type Reminder} from "./wallet-reminders";

import { lockPageBounce } from "@vinclub/lib/no-bounce";
import { CORE_APP_ORIGIN, VINCLUB_APP_ORIGIN } from "@vinpay/lib/app-origins";
import { HOME_BACKGROUNDS, homeBackgroundImage } from "@vinpay/lib/home-backgrounds";
const PaymentsFlow = dynamic(() => import("@vinclub-app/vinclub-home/december/payments").then(m=>m.PaymentsFlow), {ssr:false});
import "@vinclub-app/vinclub-december/release.css";
import "./vpoint.css";
import "./services-layouts.css";
import { NativeSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { VSMART_PAY_BRAND_COLOR, VSMART_HEADER_GOLD, SHARED_PROMO_ILLUSTRATIONS } from "@vinpay/lib/brand-visual-config"

import type * as React from "react"
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { useEarnServiceIcon } from "@core-app/(vsp)/sinhloi/earn-service-icon"
import dynamic from "next/dynamic"
import { IconButton, SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { WalletIconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import { ActivateWelcome } from "./activate-welcome"
import { ActivateRing } from "./activate-ring"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { ClubButton } from "@vsp/design-system/components/base/button/surface-button";
import { Button as DlsButton } from "@vsp/design-system/components/base/button/button";
import {v15Runtime} from "@vsp-dls/runtime";
import {WalletPocket} from "@vsp/design-system/react-dom/wallet-pocket";
import {EarnSheetContent} from "./earn-sheet-content";
import { ServiceSwitchSheet } from "@core-app/(vsp)/vas/_components/service-switch-sheet";
import { Section } from "@vsp/design-system/components/composite/section/section";
import { serviceWidgets, type ServiceWidgetId } from "@registry/features/utilities/services/_data";
import { getService as getVasService } from "@core-app/(vsp)/vas/_lib/data";
import {getEarnBenefit} from "./earn-benefits";
import {WalletActions, WalletRoundAction} from "@vsp/design-system/components/composite/wallet-actions/wallet-actions";
import {WalletAssetCard} from "@vsp/design-system/components/composite/wallet-asset-card/wallet-asset-card";
import {Card} from "@vsp/design-system/components/composite/card/card";
import {WalletCardLogo} from "@vsp/design-system/react-dom/wallet-card-logo";
import {WalletPicker} from "@vsp/design-system/react-dom/wallet-picker";
import {VPOINT_HISTORY,WALLET_BALANCE,EARN_BALANCE,EARN_RATE,VPOINT_BALANCE} from "./wallet-data";
import {VPOINT_LEDGER} from "@core-app/(vsp)/core-wallet/vpoint/_data";
import {WalletDeck,warmWalletDeck,type DeckCard,type DeckId} from "./wallet-deck";
import {type HistoryRow} from "./history-item";
import {withArt,HistoryTransactionList,type HistoryListRow} from "@core-app/(vsp)/core-wallet/flows/_history-row";
import {TransactionHistory,HistoryRowDetail,historyViewState,vpointHistoryRows,useWalletHistoryRows,gsmHistoryFeed} from "@core-app/(vsp)/core-wallet/flows/_history-screens";
import {Tab} from "@vsp/design-system/components/composite/tab/tab";
import { WalletDialog as MaintenanceDialog } from "@vsp/design-system/components/composite/dialog/dialog";
import "./wallet-deck.css";
import {GsmIslandBar} from "./gsm-island-bar";
import "./wallet-design.css";
import {LeatherWallet,WALLET_TUNE_DEFAULTS,walletCardVars,type WalletTune} from "./leather-wallet";
import {VPointDeckSections,type VPointFlow} from "./vpoint-deck";
import {pageBackground} from "./bg-png";
import {schemeById} from "./wallet-schemes";
import {sceneBackgroundAsync} from "./scheme-bg";
import {ServiceGrid, WalletServiceItem as ServiceItem, WalletBentoService, WalletUtilityTile, WalletServiceBentoTile} from "@vsp/design-system/components/composite/service-grid/service-grid"
import { PaymentTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import CORE_FLOWS from "./_core-flows.json"
import ACTIVATION_STEPS from "./_activation-flow.json"
import { Icon as DlsIcon, } from "@vsp/design-system/components/base/icon/icon"
import * as Glyphs from "@hugeicons/core-free-icons"
import { InlineTextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Dropdown } from "@vsp/design-system/components/composite/dropdown/dropdown"
import { Input } from "@vsp/design-system/components/base/input/input"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { EarnSheet, SheetLai } from "@core-app/(vsp)/sinhloi/intro/_sheet" /* Huy 16/12 "tìm lại 2 sheet trong source": sheet Công thức / Thời điểm nhận lợi nhuận của màn Giới thiệu Sinh lời */
import { PayoutTimeline } from "@core-app/(vsp)/sinhloi/activate/_timeline"
import { WalletGlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { Header, StatusBar } from "@vsp/design-system/components/composite/header/header"
import { QrCodeIcon, Settings01Icon, Home01Icon, UserIcon } from "@hugeicons/core-free-icons"
import { QrStrokeIcon } from "@vsp-dls/iconography"
const glyph = (icon: NonNullable<React.ComponentProps<typeof DlsIcon>["icon"]>) => (props: Omit<React.ComponentProps<typeof DlsIcon>, "icon">) => <DlsIcon icon={icon} {...props} />
const Receipt = glyph(Glyphs.ReceiptIcon), ShieldCheck = glyph(Glyphs.Shield01Icon), Banknote = glyph(Glyphs.BanknoteIcon), Percent = glyph(Glyphs.PercentIcon), Settings = glyph(Glyphs.Settings01Icon), Gift = glyph(Glyphs.GiftIcon), ArrowDown = glyph(Glyphs.ArrowDown01Icon), ArrowLeft = glyph(Glyphs.ArrowLeft01Icon), ArrowRight = glyph(Glyphs.ArrowRight01Icon), ArrowUpDown = glyph(Glyphs.ArrowUpDownIcon), ArrowUpRight = glyph(Glyphs.ArrowUpRight01Icon), ArrowDownLeft = glyph(Glyphs.ArrowDownLeft01Icon), Bell = glyph(Glyphs.Notification01Icon), ChevronLeft = glyph(Glyphs.ArrowLeft01Icon), ChevronRight = glyph(Glyphs.ArrowRight01Icon), CircleCheck = glyph(Glyphs.CheckmarkCircle02Icon), ClipboardList = glyph(Glyphs.ClipboardIcon), Info = glyph(Glyphs.InformationCircleIcon), Ellipsis = glyph(Glyphs.MoreHorizontalIcon), Eye = glyph(Glyphs.ViewIcon), EyeOff = glyph(Glyphs.ViewOffSlashIcon), History = glyph(Glyphs.HistoryIcon), Moon = glyph(Glyphs.Moon01Icon), PanelLeftClose = glyph(Glyphs.SidebarLeft01Icon), PanelLeftOpen = glyph(Glyphs.ViewSidebarLeftIcon), Plus = glyph(Glyphs.Add01Icon), Sun = glyph(Glyphs.Sun01Icon), User = glyph(Glyphs.UserIcon), X = glyph(Glyphs.Cancel01Icon), LayoutGrid = glyph(Glyphs.Grid02Icon)
const VoucherIcon = glyph(Glyphs.Ticket01Icon)
import { type HomeIconName } from "@vsp/design-system/components/base/icons-home/wallet-home-icon"
import { NotificationSolidIcon } from "@vsp/design-system/components/base/icons-home/icons-home"
import { Badge, BadgeIndicator } from "@vsp/design-system/components/base/badge/badge"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { NOTIFICATION_EVENTS, unreadCount } from "@vinclub-app/vinclub-home/december/notifications"
import { readWalletHistory } from "@vinpay/lib/wallet-history"

/* VSP adaptation. Glass and bar values are measured from Stealuxe project 29d2f7a482004d35.
   Icons are Iconography geometry (_icons.tsx).
   The bar follows GlassBar with its main item. qr-code is not exported to _icons.tsx yet and uses the same-named Hugeicons glyph. Reminder, services and promo follow the driver-home components and assets; amounts are sample data. */

/* Page structure only. Wallet material and backdrop are separate controls. */
const VISUALS = [
  { id: "plain", label: "Không sheet" },
  { id: "sheet", label: "Sheet" },
]

/* Wallet colour per ecosystem partner. Hex values are the --brand presets in the workflow repo's brand-themes.css. */
const BRANDS = [
  { id: "", label: "Da nâu (đã lưu)", color: "" },
  { id: "black", label: "Đen", color: VSMART_PAY_BRAND_COLOR },
  { id: "espresso", label: "Espresso", color: dlsColors["vp-light"]["color-component-wallet-material-espresso"] },
  { id: "cognac", label: "Cognac", color: dlsColors["vp-light"]["color-component-wallet-material-cognac"] },
  { id: "taupe", label: "Taupe", color: dlsColors["vp-light"]["color-component-wallet-material-taupe"] },
  { id: "bordeaux", label: "Bordeaux", color: dlsColors["vp-light"]["color-component-wallet-material-bordeaux"] },
  { id: "midnight", label: "Xanh đêm", color: dlsColors["vp-light"]["color-component-wallet-material-midnight"] },
  { id: "forest", label: "Xanh rêu", color: dlsColors["vp-light"]["color-component-wallet-material-forest"] },
  { id: "gsm", label: "GreenSM", color: dlsColors["vp-light"]["color-component-vinclub-partner-accent-greensm"] },
  { id: "duhat", label: "Duhat", color: dlsColors["vp-light"]["color-component-wallet-material-duhat"] },
  { id: "vinfast", label: "VinFast", color: dlsColors["vp-light"]["color-component-wallet-material-vinfast"] },
  { id: "vinhomes", label: "Vinhomes", color: dlsColors["vp-light"]["color-component-wallet-material-vinhomes"] },
  { id: "vinpearl", label: "Vinpearl", color: dlsColors["vp-light"]["color-component-vinclub-partner-accent-vinpearl"] },
  { id: "vinwonders", label: "VinWonders", color: dlsColors["vp-light"]["color-component-vinclub-partner-accent-vinwonders"] },
  { id: "vincom", label: "Vincom", color: dlsColors["vp-light"]["color-component-vinclub-partner-accent-retail"] },
  { id: "vinmec", label: "Vinmec", color: dlsColors["vp-light"]["color-component-vinclub-partner-accent-vinmec"] },
  { id: "vinschool", label: "Vinschool", color: dlsColors["vp-light"]["color-component-wallet-material-vinschool"] },
  { id: "vinbus", label: "VinBus", color: dlsColors["vp-light"]["color-component-vinclub-partner-accent-vinbus"] },
  { id: "vinclub", label: "VinClub", color: VSMART_PAY_BRAND_COLOR },
]

/* Every self-contained shader in the installed library. Image-input shaders are left out because they need a source photo. */
const SHADER_OPTIONS = [{"id": "spiral", "label": "Xoắn ốc"}, {"id": "swirl", "label": "Xoáy"}, {"id": "warp", "label": "Khói"}, {"id": "waves", "label": "Sóng"}, {"id": "voronoi", "label": "Tế bào"}, {"id": "neuroNoise", "label": "Mạng thần kinh"}, {"id": "simplexNoise", "label": "Nhiễu mềm"}, {"id": "perlinNoise", "label": "Nhiễu Perlin"}, {"id": "smokeRing", "label": "Vòng khói"}, {"id": "dotOrbit", "label": "Chấm quỹ đạo"}, {"id": "dotGrid", "label": "Lưới chấm"}, {"id": "metaballs", "label": "Giọt lỏng"}, {"id": "godRays", "label": "Tia sáng"}, {"id": "dithering", "label": "Dithering"}, {"id": "colorPanels", "label": "Tấm màu"}, {"id": "pulsingBorder", "label": "Viền phát sáng"}, {"id": "grainGradient", "label": "Hạt màu"}, {"id": "meshGradient", "label": "Mesh"}, {"id": "staticMeshGradient", "label": "Mesh tĩnh"}, {"id": "staticRadialGradient", "label": "Radial tĩnh"}];
const BACKGROUNDS = [
  { id: "", label: "Không" },
  { id: "glow", label: "Quầng sáng" },
  { id: "drift", label: "Sáng trôi" },
  { id: "grain", label: "Quầng sáng, hạt" },
  ...SHADER_OPTIONS,
]

const MATERIALS = [
  { id: "", label: "Da trơn" },
  { id: "togo", label: "Da hạt Togo" },
  { id: "saffiano", label: "Saffiano" },
  { id: "croc", label: "Da cá sấu" },
  { id: "nappa", label: "Nappa" },
  { id: "carbon", label: "Carbon dệt" },
  { id: "titan", label: "Titan xước" },
  { id: "glass", label: "Kính" },
  { id: "lacquer", label: "Sơn mài dát vàng" },
  { id: "ceramic", label: "Gốm bóng" },
  { id: "anodized", label: "Nhôm anode" },
  { id: "liquid", label: "Kim loại lỏng" },
]
const CARDS = [
  { id: "platinum", label: "Platinum" },
  { id: "pearl", label: "Ngọc trai" },
  { id: "champagne", label: "Champagne" },
  { id: "rose", label: "Rose gold" },
  { id: "gold", label: "Gold" },
  { id: "ice", label: "Bạc băng" },
  { id: "matte-white", label: "Trắng mờ" },
  { id: "graphite", label: "Graphite" },
  { id: "matte-black", label: "Đen mờ" },
  { id: "midnight", label: "Xanh đêm" },
  { id: "emerald", label: "Ngọc lục" },
]
/* Backdrop tone, independent of the wallet, so shader and wallet colours never have to fight. */
const TONES = [
  { id: "", label: "Theo ví", color: "" },
  { id: "warm", label: "Trắng ấm", color: dlsColors["vp-light"]["color-component-wallet-leather-warm"] },
  { id: "cool", label: "Xám lạnh", color: dlsColors["vp-light"]["color-component-wallet-leather-cool"] },
  { id: "champagne", label: "Champagne", color: dlsColors["vp-light"]["color-component-wallet-leather-champagne"] },
  { id: "rose", label: "Hồng phấn", color: dlsColors["vp-light"]["color-component-wallet-leather-rose"] },
  { id: "ice", label: "Xanh băng", color: dlsColors["vp-light"]["color-component-wallet-leather-ice"] },
  { id: "mint", label: "Xanh mint", color: dlsColors["vp-light"]["color-component-wallet-leather-mint"] },
  { id: "lavender", label: "Lavender", color: dlsColors["vp-light"]["color-component-wallet-leather-lavender"] },
]
/* Top edge of the pocket per shape, drawn as a light-catching rim on the glass wallet. */
const POCKET_RIMS: Record<string, string> = {
  "": "M.5 59V8Q.5 .5 8 .5H108C114 .5 117 2 120 6L124 10.5C126.5 13 129 13 134 13H212C217 13 219.5 13 222 10.5L226 6C229 2 232 .5 238 .5H338Q345.5 .5 345.5 8V59",
  straight: "M.5 59V10Q.5 .5 10 .5H336Q345.5 .5 345.5 10V59",
  arch: "M.5 59V8Q.5 .5 8 .5C70 .5 112 26 173 26C234 26 276 .5 338 .5Q345.5 .5 345.5 8V59",
  envelope: "M.5 59V6Q.5 .5 6 1.5L165 30Q173 32 181 30L340 1.5Q345.5 .5 345.5 6V59",
}
/* Túi ví mặc định vẽ cho bề ngang 346px; màn rộng hơn (iPhone Plus/Pro Max) thì giữ nguyên khe giữa, kéo dài hai bên. */
const pocketClip = (w: number) => { const d = w - 346, h = d / 2; return `M0 8Q0 0 8 0H${108 + h}C${114 + h} 0 ${117 + h} 2 ${120 + h} 6L${124 + h} 10.5C${126.5 + h} 13 ${129 + h} 13 ${134 + h} 13H${212 + h}C${217 + h} 13 ${219.5 + h} 13 ${222 + h} 10.5L${226 + h} 6C${229 + h} 2 ${232 + h} 0 ${238 + h} 0H${338 + d}Q${346 + d} 0 ${346 + d} 8V59C${346 + d} 79 ${336 + d} 93 ${314 + d} 93H32C10 93 0 79 0 59Z` }
const pocketRim = (w: number) => { const d = w - 346, h = d / 2; return `M.5 59V8Q.5 .5 8 .5H${108 + h}C${114 + h} .5 ${117 + h} 2 ${120 + h} 6L${124 + h} 10.5C${126.5 + h} 13 ${129 + h} 13 ${134 + h} 13H${212 + h}C${217 + h} 13 ${219.5 + h} 13 ${222 + h} 10.5L${226 + h} 6C${229 + h} 2 ${232 + h} .5 ${238 + h} .5H${338 + d}Q${345.5 + d} .5 ${345.5 + d} 8V59` }
const WALLET_SHAPES = [
  { id: "", label: "Túi có rãnh" },
  { id: "straight", label: "Túi thẳng" },
  { id: "arch", label: "Túi cong" },
  { id: "envelope", label: "Bì thư" },
]

/* VinClub is not a separate host: the default option is VinPay (the wallet inside VinClub), with the VinClub button style. */
/** <html data-brand> changes (BrandSync, Engine brand switch). */
const subscribeHtmlBrand=(onChange:()=>void)=>{const o=new MutationObserver(onChange);o.observe(document.documentElement,{attributes:true,attributeFilter:["data-brand"]});return()=>o.disconnect()}
const PARTNERS = new Set(["gsm", "duhat", "vinfast", "vinhomes", "vinpearl", "vinwonders", "vincom", "vinmec", "vinschool", "vinbus", "vinclub"])

/* Complete header looks: wallet, card and backdrop are chosen together so their colours never clash. */
const HEADERS = [
  { id: "saved", label: "Da nâu", note: "Bản đã lưu", visual: "plain", brand: "", material: "", card: "platinum", tone: "", background: "" },
  { id: "noir", label: "Da đen, Platinum", note: "Nền trắng ấm", visual: "plain", brand: "black", material: "togo", card: "platinum", tone: "warm", background: "glow" },
  { id: "espresso", label: "Espresso, Champagne", note: "Nền champagne", visual: "plain", brand: "espresso", material: "togo", card: "champagne", tone: "champagne", background: "glow" },
  { id: "lacquer", label: "Sơn mài đen, Gold", note: "Vàng lá, nền ấm", visual: "plain", brand: "black", material: "lacquer", card: "gold", tone: "warm", background: "drift" },
  { id: "bordeaux", label: "Bordeaux, Rose gold", note: "Nền hồng phấn", visual: "plain", brand: "bordeaux", material: "nappa", card: "rose", tone: "rose", background: "glow" },
  { id: "midnight", label: "Xanh đêm, Bạc băng", note: "Sheet, nền xanh băng", visual: "sheet", brand: "midnight", material: "saffiano", card: "ice", tone: "ice", background: "drift" },
  { id: "forest", label: "Xanh rêu, Ngọc trai", note: "Sheet, nền mint", visual: "sheet", brand: "forest", material: "togo", card: "pearl", tone: "mint", background: "glow" },
  { id: "taupe", label: "Taupe, Trắng mờ", note: "Sheet, nền xám lạnh", visual: "sheet", brand: "taupe", material: "nappa", card: "matte-white", tone: "cool", background: "glow" },
  { id: "titan", label: "Titan, Graphite", note: "Sheet, nền xám lạnh", visual: "sheet", brand: "black", material: "titan", card: "graphite", tone: "cool", background: "drift" },
  { id: "cognac", label: "Cognac, Champagne", note: "Nền trắng ấm", visual: "plain", brand: "cognac", material: "saffiano", card: "champagne", tone: "warm", background: "glow" },
  { id: "ceramic", label: "Gốm đen, Ngọc trai", note: "Nền trắng ấm", visual: "plain", brand: "black", material: "ceramic", card: "pearl", tone: "warm", background: "glow" },
  { id: "midnight-gold", label: "Sơn mài xanh đêm, Gold", note: "Sheet, nền champagne", visual: "sheet", brand: "midnight", material: "lacquer", card: "gold", tone: "champagne", background: "drift" },
  { id: "bordeaux-gold", label: "Sơn mài Bordeaux, Champagne", note: "Nền champagne", visual: "plain", brand: "bordeaux", material: "lacquer", card: "champagne", tone: "champagne", background: "glow" },
  { id: "emerald", label: "Gốm xanh rêu, Ngọc lục", note: "Sheet, nền mint", visual: "sheet", brand: "forest", material: "ceramic", card: "emerald", tone: "mint", background: "glow" },
  { id: "anodized", label: "Nhôm đen, Đen mờ", note: "Nền xám lạnh", visual: "plain", brand: "black", material: "anodized", card: "matte-black", tone: "cool", background: "drift" },
  { id: "glass", label: "Ví kính, Platinum", note: "Nền lavender", visual: "plain", brand: "black", material: "glass", card: "platinum", tone: "lavender", background: "drift" },
  { id: "espresso-rose", label: "Espresso, Rose gold", note: "Sheet, nền hồng phấn", visual: "sheet", brand: "espresso", material: "nappa", card: "rose", tone: "rose", background: "glow" },
  { id: "revolut", label: "Revolut", note: "Layout và nền Revolut", visual: "revolut", brand: "espresso", material: "togo", card: "champagne", tone: "champagne", background: "glow" },
]
/* Card stack on the VinPay preview: 32 = Đảo màu + thẻ nhỏ (default), 33 = + Swipe, 0 = Gốc. */
const DEFAULT_PREVIEW_STACK = "32"
const PREVIEW_STACKS = [{ id: "0", label: "Gốc" }, { id: "32", label: "Đảo màu + thẻ nhỏ" }, { id: "33", label: "+ Swipe" }]
/* Shown up front in Header visual; the rest sit in Archive. */
const MAIN_HEADERS = new Set(["espresso", "revolut"])
/* Only option 3 gets the vivid gold dark shader; Revolut uses the standard dark one (near black with soft champagne light) so white type stays clean. */
const ESPRESSO_LOOK = new Set(["espresso"])

/* Embedding rule: a partner app supplies one brand colour, and nothing else is hand-tuned per partner. */
const NEUTRAL_CARDS = new Set(["platinum", "pearl", "matte-white", "graphite", "matte-black"])
function contrastWithWhite(hex: string) {
  const [r, g, b] = [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  return 1.05 / (.2126 * r + .7152 * g + .0722 * b + .05)
}
function readableBrand(hex: string) {
  let result = hex
  for (let step = 0; step < 32 && contrastWithWhite(result) < 14; step++) result = mix(result, dlsColors["vp-light"]["color-component-wallet-brand-high-contrast-ink"], .1)
  return result
}

/* Red and blue partners look harsh when lit, so their accent stays white. */
const WHITE_ACCENT = new Set(["vincom", "vinschool", "vinclub", "vinfast", "vinhomes", "vinmec"])

/* Bright accent for icons on dark glass: same hue as the brand, lifted to a fixed lightness so it always reads. */
function brightAccent(hex: string, lightness = 74) {
  const [r, g, b] = [1, 3, 5].map(at => parseInt(hex.slice(at, at + 2), 16) / 255)
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min
  const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return `hsl(${Math.round(h * 60)} 90% ${lightness}%)`
}

/* Option 3 is the chosen look. The others stay in Archive and still open by link. */
const DEFAULT_HEADER = "espresso"

/* Core Payment shares this origin with the wallet. Browser event handlers use its absolute URL. */
const CORE_PAYMENT = `${CORE_APP_ORIGIN}/core-wallet/flows`
/* Iteration Room · Sáng: page backgrounds to try (?lb=). */
const LIGHT_BG: Record<string, string> = { ivory: "var(--vp-palette-vinclub-layout-preview-sidebar)", pearl: "linear-gradient(180deg,var(--vp-palette-wallet-pearl-backdrop-top) 0%,var(--vp-palette-wallet-pearl-backdrop-middle) 55%,var(--vp-palette-wallet-pearl-backdrop-bottom) 100%)", champagne: "radial-gradient(90% 55% at 50% 0%,var(--vp-palette-wallet-champagne-backdrop-glint) 0%,var(--vp-palette-wallet-champagne-backdrop-body) 45%,var(--vp-palette-wallet-champagne-backdrop-edge) 100%)", mist: "radial-gradient(100% 60% at 50% 0%,var(--vp-palette-vas-mist-highlight) 0%,var(--vp-palette-vas-mist-body) 50%,var(--vp-palette-vas-mist-shade) 100%)", blush: "radial-gradient(100% 60% at 50% 0%,var(--vp-palette-wallet-blush-backdrop-glint) 0%,var(--vp-palette-wallet-blush-backdrop-body) 50%,var(--vp-palette-wallet-blush-backdrop-edge) 100%)", gsm: "radial-gradient(110% 60% at 50% 0%,var(--vp-color-component-wallet-gsm-page-light-top) 0%,var(--vp-color-component-wallet-gsm-page-light-middle) 45%,var(--vp-color-component-wallet-gsm-page-light-bottom) 100%)", "gsm-dark": "radial-gradient(120% 50% at 50% 0%,var(--vp-color-component-wallet-gsm-page-dark-top) 0%,var(--vp-color-component-wallet-gsm-page-dark-middle) 45%,var(--vp-color-component-wallet-gsm-page-dark-bottom) 100%)" }
const ACTION_FLOW: Record<string, string> = { "Nạp / Rút": "F01-S01", "Chuyển tiền": "F06-S01", "Nhận tiền": "F13-S01" }

/* Green accents in Core Payment become this: the brand darkened only until it reads on white. */
function accentOnWhite(hex: string) {
  let result = hex
  for (let step = 0; step < 16 && contrastWithWhite(result) < 4.5; step++) result = mix(result, dlsColors["vp-light"]["color-component-wallet-brand-high-contrast-ink"], .08)
  return result
}

function mix(hex: string, target: string, amount: number) {
  const channel = (value: string, at: number) => parseInt(value.slice(at, at + 2), 16)
  return "#" + [1, 3, 5].map(at => Math.round(channel(hex, at) * (1 - amount) + channel(target, at) * amount).toString(16).padStart(2, "0")).join("")
}

const ShaderBackdrop = dynamic(() => import("./shader-backdrop"), {ssr:false});

const ASSET = "/ui-templates/sumeria/home"
const ACTIONS = [
  { icon: "arrow-up-down" as HomeIconName, title: "Nạp / Rút" },
  { icon: "money-send-02" as HomeIconName, title: "Chuyển tiền" },
  { icon: "arrow-down-02" as HomeIconName, title: "Nhận tiền" },
]
const FUND_ACTION: { icon: HomeIconName; title: string }[] = [{ icon: "add-01", title: "Nạp tiền ngay" }]
/* Tiện ích · thẻ VPoint ở trước: bộ thao tác, nhắc việc, cách dùng, lịch sử và ưu đãi riêng cho VPoint (dữ liệu mẫu). */
const VPOINT_ACTIONS: { icon: HomeIconName; title: string }[] = [
  { icon: "add-01", title: "Thanh toán" },
  { icon: "money-send-02", title: "Đổi ưu đãi" },
  { icon: "arrow-down-02", title: "Chuyển điểm" },
]
/* Three reminders so the stack shows two layered beneath, like Số dư. Gold-accent icons (gold-sharp set) match the yellow-badge service icons. */
const GOLD_ICON = "/ui-templates/sumeria/home/gold-sharp"
const VPOINT_REMINDERS: Reminder[] = [
  { art: "offer", src: `${GOLD_ICON}/svc-gift.webp`, title: "Tiêu 352 VPoint sắp hết hạn", sub: "Hết hạn 31/12/2026", cta: "Dùng" },
  { art: "earn", src: `${GOLD_ICON}/vpoint-reminder.webp`, title: "820 VPoint đang chờ cộng", sub: "Từ đặt phòng Vinpearl Nha Trang", cta: "Xem" },
  { art: "bank", src: `${GOLD_ICON}/wallet.webp`, title: "Nạp VPoint nhanh từ ví VinPay", sub: "Không mất phí nạp", cta: "Nạp" },
]
const VPOINT_USES = [
  { slug: "voucher-vpoint", fallback: "/vinclub-visual/vinclub/icon-privilege/voucher-vang.webp", title: "Đổi voucher" },
  { slug: "greensm", fallback: "/vinclub-visual/vinclub/icon-category/move.webp", title: "Đi Green SM" },
  { slug: "vinfast", fallback: "/vinclub-visual/vinclub/icon-category/move.webp", title: "Mua xe VinFast" },
  { slug: "vinpearl", fallback: "/vinclub-visual/vinclub/icon-category/stay.webp", title: "Đặt phòng Vinpearl" },
]
const VPOINT_TERMS_KEY = "vinclub:vpoint-terms-seen:2026-07-01"
const VPOINT_PROMO = { src: "/vsp-visual-library/vinpay-activation-glass-v9/vpoint.poster.png", fallback: "/vsp-visual-library/vinpay-activation-glass-v9/saving.poster.png" }

/* Lịch sử (VinClub Tiện ích): one list for VinPay money (the shared wallet ledger, same data as the core history)
   and VPoint, newest first, grouped by month. Tabs: Tất cả · Tiền · VPoint. */
function historyRows(): HistoryRow[] {
  const at = (date: string, time = "00:00") => { const [d, m, y] = date.split("/").map(Number); const [h, mi] = time.split(":").map(Number); return new Date(y, m - 1, d, h, mi).getTime() }
  const money: HistoryRow[] = readWalletHistory().map(r => ({ id: r.id, kind: "money", title: r.title, sub: r.recipient, amount: r.amount, when: at(r.date, r.time), date: r.date, time: r.time, status: r.status === "success" ? undefined : r.status }))
  const vpoint: HistoryRow[] = VPOINT_HISTORY.map(r => { const [time, date] = r.time.split(" · "); return { id: r.id, kind: "vpoint", title: `${r.verb} VPoint`, sub: r.item, amount: r.amount, when: at(date, time), date, time, status: r.status === "success" ? undefined : r.status } })
  return [...money, ...vpoint].sort((a, b) => b.when - a.when)
}
/* user 2026-11-25 (màn Tiện ích sáng GreenSM): "bỏ hết widget dưới, bỏ history, show card list 5 transaction gần nhất" — ?sheet=recent.
   Same shared Lịch sử row as the history panel; money only (VPoint bỏ ở bản này); tap → Chi tiết giao dịch. */
/* user 27/11 "lịch sử giao dịch ở GSM sai": GreenSM — dịch vụ của GSM (Đặt xe, Đồ ăn, Giao hàng) dùng icon GSM (Figma VSP x GSM);
   Chuyển tiền / Nạp tiền giữ icon hiện tại. Dùng chung cho Giao dịch gần đây và Lịch sử giao dịch. */
const GSM_TX = "/ui-templates/sumeria/vsp/gsm-tx"
const GSM_HISTORY: HistoryListRow[] = [
  { id: "gsm-ride", title: "Thanh toán", recipient: "Đặt xe (Xe máy)", amount: -150000, status: "success", source: "wallet", date: "10/03/2026", time: "11:15", art: "", image: `${GSM_TX}/ride.webp` },
  { id: "gsm-food", title: "Thanh toán", recipient: "Đồ ăn", amount: -150000, status: "success", source: "wallet", date: "10/03/2026", time: "10:42", art: "", image: `${GSM_TX}/food.webp` },
  { id: "gsm-delivery", title: "Thanh toán", recipient: "Giao hàng", amount: -150000, status: "success", source: "wallet", date: "09/03/2026", time: "18:20", art: "", image: `${GSM_TX}/delivery.webp` },
  { id: "gsm-ride-2", title: "Thanh toán", recipient: "Đặt xe (Ô tô)", amount: -86000, status: "success", source: "wallet", date: "09/03/2026", time: "08:05", art: "", image: `${GSM_TX}/ride.webp` },
  { id: "gsm-food-2", title: "Thanh toán", recipient: "Đồ ăn", amount: -64000, status: "success", source: "wallet", date: "08/03/2026", time: "12:30", art: "", image: `${GSM_TX}/food.webp` },
]

function RecentTransactions({ gsm, onSeeAll, none = false, own, extra }: { gsm: boolean; onSeeAll?: () => void; none?: boolean; own?: HistoryListRow[]; extra?: HistoryListRow[] }) {
  const [detail, setDetail] = useState<HistoryListRow | null>(null)
  /* Huy 15/12 "click vào màn chi tiết giao dịch nó đè lên": chi tiết phủ cả màn → báo khung ngoài ẩn bottom bar */
  /* Huy 15/12 "lúc back cái screen sao animation kì": back trượt ra phải như Lịch sử (HistoryPanel data-closing 380ms), không biến mất tức thì */
  const [detailClosing, setDetailClosing] = useState(false)
  const closeDetail = useCallback(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDetail(null); return } setDetailClosing(true); window.setTimeout(() => { setDetail(null); setDetailClosing(false) }, 380) }, [])
  const detailShown = useRef(false)
  useEffect(() => { if (window.parent === window || (!detail && !detailShown.current)) return; detailShown.current = detail !== null; window.parent.postMessage({ type: "vinpay:flow", open: detail !== null }, window.location.origin) }, [detail])
  const rows = useMemo(() => { const art = new Map(withArt(readWalletHistory()).map(r => [r.id, r])); return historyRows().filter(r => r.kind === "money").slice(0, 5).map((r): HistoryListRow => art.get(r.id) ?? { id: r.id, title: r.title, recipient: r.sub, amount: r.amount, status: r.status ?? "success", source: "wallet", date: r.date, time: r.time, art: "v2/transfer.png" }) }, [])
  const gsmRows: HistoryListRow[] = [...GSM_HISTORY.slice(0, 2), ...rows.filter(r => r.title === "Chuyển tiền").slice(0, 1)]
  /* Chi tiết phủ cả màn: .vh-history là absolute inset 0, đặt trong .vh-sheet (relative) thì chỉ phủ nửa dưới — gắn vào .vh-phone. */
  const phone = detail && typeof document !== "undefined" ? document.querySelector<HTMLElement>(".vh-phone") : null
  const sheet = detail && <section className="vh-history" data-history-host role="dialog" aria-modal="true" aria-label="Chi tiết giao dịch" data-closing={detailClosing || undefined}><HistoryRowDetail row={detail} scenarioId="tien-ich-recent" onBack={closeDetail} /></section>
  if (sheet && !phone) return sheet
  return <>{sheet && phone && createPortal(sheet, phone)}<section className="vh-recent" data-theme="dls" aria-label="Giao dịch gần đây"><HistoryTransactionList title="Giao dịch gần đây" rows={none ? [] : own ?? [...(extra ?? []), ...(gsm ? gsmRows : rows)] /* Huy 15/12 "cả 2 đều kích hoạt thì sao": ví mới chỉ hiện giao dịch user vừa làm, không trộn dữ liệu mẫu */} empty={"Các giao dịch của bạn sẽ được\nhiển thị ở đây."} showSource={false} onPress={setDetail} onSeeAll={none ? undefined : onSeeAll} /></section></>
}

/* Lịch sử giao dịch (Tiện ích): the shared screen (TransactionHistory — same as F22 and VPoint › Lịch sử, user 2026-11-20
   "unify"; user 2026-11-26 "trang lịch sử sai": the old in-file panel with its own tabs came back in the DLS port). Pushed in from
   the right; opens on the wallet card in view: VPoint card → VPoint tab, otherwise VinPay. */
function HistoryPanel({ initial, onClose, noVpoint = false }: { initial: "all" | "money" | "vpoint"; onClose: () => void; noVpoint?: boolean }) {
  const [closing, setClosing] = useState(false)
  const walletRows = useWalletHistoryRows()
  const vpointRows = useMemo(() => vpointHistoryRows(VPOINT_LEDGER), [])
  const gsmRows = useMemo(() => [...GSM_HISTORY, ...walletRows.filter(r => /Chuyển tiền|Nạp tiền|Rút tiền/.test(r.title))], [walletRows])
  const gsmFeed = useMemo(() => gsmHistoryFeed(gsmRows), [gsmRows]) /* chung với F22 ?brand=gsm (GSM Driver) */
  const close = useCallback(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onClose(); return } setClosing(true); window.setTimeout(onClose, 380) }, [onClose])
  useEffect(() => { const key = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector("[data-history-source] [data-history-keyboard]") && close(); window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key) }, [close])
  return <section className="vh-history" data-history-host role="dialog" aria-modal="true" aria-label="Lịch sử giao dịch" data-closing={closing || undefined}>
    <TransactionHistory scenarioId="tien-ich-history" initial={historyViewState(noVpoint ? "all" : initial === "vpoint" ? "vpoint" : "wallet")} walletRows={walletRows} feed={noVpoint ? gsmFeed : undefined} vpointRows={vpointRows} onBack={close} />
  </section>
}

/** Swap to a fallback image if the generated one isn't there yet. */
const withFallback = (fallback: string) => (event: React.SyntheticEvent<HTMLImageElement>) => { const img = event.currentTarget; if (!img.dataset.fallback) { img.dataset.fallback = "1"; img.srcset = ""; img.src = fallback } }

function VPointContent({onGuide}:{onGuide:()=>void}) {
  return <>
    <section className="vh-offers" aria-label="Dành cho bạn">
      <h2>Dành cho bạn</h2>
      <Promo label="VPoint" title="Dùng VPoint để thanh toán" sub="Tại điểm chấp nhận VPoint" art="vpoint" src={VPOINT_PROMO.src} fallback={VPOINT_PROMO.fallback} cta="Xem cách dùng" onClick={onGuide} />
    </section>
    <section className="vh-vp-section vh-vp-last">
      <ItemListItem className="vh-vp-policy" label="Chính sách VPoint" prefix={<ClipboardList size={22} strokeWidth={1.8} aria-hidden />} prefixType="icon" showChevron onPress={() => {}} />
    </section>
  </>
}
type PaymentService = { art:string; title:string; sub:string; billType?:"electricity"|"water"|"internet"; route?:string }
const SERVICES: PaymentService[] = [
  { art: "saving", title: "Sinh lời", sub: "Đến 5,75%/năm" },
  { art: "data", title: "Data", sub: "Gói data di động" },
  { art: "svc-phone", title: "Nạp điện thoại", sub: "Nạp tiền di động" },
  { art: "svc-bill", title: "Hóa đơn", sub: "Hóa đơn của tôi" },
  { art: "svc-plug", title: "Điện", sub: "Thanh toán tiền điện", billType:"electricity" },
  { art: "water", title: "Nước", sub: "Thanh toán tiền nước", billType:"water" },
  { art: "internet", title: "Internet/WiFi", sub: "Thanh toán internet", billType:"internet" },
  { art: "vay", title: "Khoản vay", sub: "Quản lý khoản vay", route:"/cash-loan/external/trang-thai-loans" },
]

/* Tết uses the approved Tết 2027 game art (Vinyl Festival skin): its courtyard scenery is the backdrop. */
/* VinClub Home, served by the vsp-ui dev server. */
/* Baseline preserved at /vinclub-home?approach=stack; December UI is additive. */
const VINCLUB_HOME = `${VINCLUB_APP_ORIGIN}/vinclub-home?embedded=1&skin=3&hook=1&style=8&pos=1&vinclubState=1&giftTone=1&giftCount=1&walletState=1`
const OCCASIONS = HOME_BACKGROUNDS
const TABS: { title: string; icon: HomeIconName; activeIcon?: HomeIconName }[] = [
  { title: "VinPay", icon: "wallet-01", activeIcon: "wallet-01-solid" },
  { title: "Lịch sử", icon: "clock-01", activeIcon: "clock-01-solid" },
]

/* user 01/12 (TI-earn-empty, SL-wallet-disabled) "con heo đổi thành chart và đồng xu": Hugeicons free không có icon gộp, nên ghép
   3 cột của ChartUpIcon + đồng xu trên cột cao nhất (cùng nét 1.5, bo tròn) — khớp hình 3D biểu đồ + đồng xu ở màn giới thiệu Sinh lời. */
const S_EARN = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5" } as const
const EARN_GROWTH_ICON = [Glyphs.ChartUpIcon[0], Glyphs.ChartUpIcon[3], Glyphs.ChartUpIcon[4], ["circle", { cx: "19", cy: "4.5", r: "3", ...S_EARN, key: "coin" }], ["path", { d: "M19 3.25V5.75", ...S_EARN, key: "coin-edge" }]] as unknown as typeof Glyphs.ChartUpIcon

function Icon({ icon, size = 24 }: { icon: HomeIconName; size?: number }) {
  const icons: Partial<Record<HomeIconName, NonNullable<React.ComponentProps<typeof DlsIcon>["icon"]>>> = {
    "wallet-01": Glyphs.Wallet01Icon, "wallet-01-solid": Glyphs.Wallet01Icon,
    "clock-01": Glyphs.Clock01Icon, "clock-01-solid": Glyphs.Clock01Icon,
    "view": Glyphs.ViewIcon, "view-off": Glyphs.ViewOffSlashIcon,
    "arrow-up-down": Glyphs.ArrowUpDownIcon, "arrow-down-02": Glyphs.ArrowDown02Icon,
    "money-send-02": Glyphs.MoneySend01Icon, "add-01": Glyphs.Add01Icon,
    "more-horizontal": Glyphs.MoreHorizontalIcon, "savings": Glyphs.PiggyBankIcon,
  }
  return <DlsIcon icon={icons[icon] ?? Glyphs.MoreHorizontalIcon} size={size} />
}

/* Three icon styles: outline on glass, silver and gold 3D for content, full colour illustration for promos. */
/* Each partner gets the same icon shapes with its own accent colour. */
const IconSet = createContext("")
/* ?tint=blue (VinClub Tiện ích): icon dịch vụ navy VinClub #111d35 */ /* dls-allow: hex-color — artwork: comment naming the VinClub navy art colour */
const NavyTint = createContext(false)
function Art({ name, size = 44 }: { name: string; size?: number }) {
  const set = useContext(IconSet)
  if (name === "otp") return <img className="vh-3d" src={illustrationVisualUrl("otp-setup")} alt="" width={size} height={size} />
  const dir = `${ASSET}/icons/${set === "vinclub-blue" ? "vinfast/" : set && set !== "vinclub" ? set + "/" : ""}`
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="vh-3d" src={`${dir}${name}@1x.png`} srcSet={`${dir}${name}@2x.png 2x, ${dir}${name}@3x.png 3x`} alt="" width={size} height={size} />
}

function Stepper({ label, values, value, onChange }: { label: string; values: number[]; value: number; onChange: (next: number) => void }) {
  return <div className="vh-control">
    <p>{label}</p>
    <div role="group" aria-label={label}>{values.map(item => <InlineTextButton type="button" key={item} aria-pressed={value === item} onClick={() => onChange(item)}>{item}</InlineTextButton>)}</div>
  </div>
}

/* Same behaviour as ReminderStack: two reminders stack; tapping opens all of them at the stack position. */
function Reminders({ count, onOpen, rail = false, list = REMINDERS }: { count: number; onOpen: (top: number) => void; rail?: boolean; list?: typeof REMINDERS }) {
  const items = list.slice(0, count)
  /* Rail: mọi nhắc việc nằm ngang, vuốt để xem thêm */
  if (rail) return <section className="vh-reminder-rail" aria-label="Cần hoàn tất">{items.map(item => <div className="vh-reminder-slide" key={item.title}><ReminderCard reminder={item} /></div>)}</section>
  const multiple = items.length > 1
  return <section className="vh-stack" data-multiple={multiple} aria-label="Cần hoàn tất">
    {multiple && <><i data-layer="3" /><i data-layer="2" /></>}
    <button type="button" aria-haspopup={multiple ? "dialog" : undefined} onClick={event => {
      if (!multiple) return
      const phone = event.currentTarget.closest(".vh-phone")!.getBoundingClientRect()
      onOpen(event.currentTarget.getBoundingClientRect().top - phone.top)
    }}><ReminderCard reminder={items[0]} /></button>
  </section>
}

/* Same rule as HomeFinance: 1 service is a row card, 2 are white cards, 3 or more become the icon grid. */
/* Service layout study (2026-11-05, Mobbin refs): grid (current) · grouped (Setel/Shopee) · tiles (Uber) · hybrid (Gojek) · rail (Grab/Fresha) · cards (Vivid). ?svcLayout= */
export type ServiceLayout="grid"|"grouped"|"tiles"|"hybrid"|"rail"|"cards"|"bento"
const LEAD_SUB:Record<string,string>={"voucher-vpoint":"Dùng VPoint đổi ưu đãi",greensm:"Tích VPoint mỗi chuyến",vinfast:"Ưu đãi hội viên",vinpearl:"Tích VPoint khi đặt phòng"}
/* Tiện ích widgets (replaces the icon grid for the iteration wallet): the two VinPay services on the roadmap —
   Hóa đơn (VAS: điện, nước, điện thoại, data, internet) and Bảo hiểm (TNDS now, VCX from 31/01/2027) — each with live
   data and one action, then the VinClub ecosystem as a compact text row. Prototype data. */
type SvcStyle = "bento" | "live" | "metal" | "glass" | "line" | "emboss" | "stamp"
/* Illustration style per service (?us=): live = paper + live data (default); others swap only the art. */
function SvcArt({ style, kind, date }: { style: SvcStyle; kind: "bill" | "ins" | "loan"; date: string }) {
  const metal = { bill: "bill", ins: "insurance", loan: "saving" }[kind], glass = { bill: "electricity", ins: "moto-shield", loan: "phone" }[kind]
  const Icon = { bill: Receipt, ins: ShieldCheck, loan: Banknote }[kind]
  if (style === "metal") return <span className="sa sa-img" aria-hidden>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/vinclub-visual/utility-icons-gold-glass-v6/${metal}.png`} alt="" width={64} height={64} /></span>
  if (style === "glass") return <span className="sa sa-img sa-glass" aria-hidden>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/vinclub-visual/service-glass-v1/${glass}.png`} alt="" width={68} height={68} /></span>
  if (style === "line") return <span className="sa sa-line" aria-hidden><Icon size={48} strokeWidth={1.4} /></span>
  if (style === "emboss") return <span className="sa sa-emboss" aria-hidden><Icon size={50} strokeWidth={2.2} /></span>
  if (style === "stamp") return <span className="sa sa-stamp" aria-hidden><small>VINPAY</small><b>{date}</b></span>
  return null
}

/* Bento (refs: Sber "Финансы", Yandex Pay cashback): rounded tiles, small title, one big number, and a large
   silver + gold-glass object bleeding off the bottom-right edge. Hóa đơn tall left, Bảo hiểm / Vay stacked right, Vé tàu full width. */
function BentoServices({ onBills, onInsurance, onLoan, has }: { onBills: (type?: "electricity" | "water" | "internet") => void; onInsurance: () => void; onLoan?: () => void; has: { bill: boolean; insurance: boolean; loan?: boolean; train?: boolean } }) {
  const GG = "/vinclub-visual/utility-icons-gold-glass-v6"
  const art = (file: string, cls: string) => /* eslint-disable-next-line @next/next/no-img-element */ <img className={`bt-art ${cls}`} src={`${GG}/${file}.png`} alt="" />
  return <section className="bt" aria-label="Dịch vụ">
    <WalletServiceBentoTile className="bt-bill" title="Hóa đơn" value={has.bill ? "606.000đ" : "Thêm"} detail={has.bill ? "2 sắp đến hạn" : "Điện, nước, internet"} due={has.bill} muted={!has.bill} onPress={() => onBills(has.bill ? "electricity" : undefined)} artwork={art("bill", "bt-art-bill")} supporting={has.bill && <span className="bx-kinds"><span data-due style={{ "--tone": "var(--vp-color-decor-foreground-yellow)" } as React.CSSProperties}><i />Điện</span><span data-due style={{ "--tone": "var(--vp-color-decor-foreground-blue)" } as React.CSSProperties}><i />Nước</span><span style={{ "--tone": "var(--vp-color-decor-foreground-purple)" } as React.CSSProperties}><i />Internet</span></span>} />
    <WalletServiceBentoTile className="bt-ins" title="Bảo hiểm" value={has.insurance ? "7 ngày" : "TNDS"} detail={has.insurance ? "TNDS xe máy" : "Xe máy, ô tô"} due={has.insurance} muted={!has.insurance} onPress={onInsurance} artwork={art("insurance", "bt-art-ins")} />
    <WalletServiceBentoTile className="bt-loan" title="Vay tiền mặt" value={has.loan ? "1,25tr" : "50tr"} detail={has.loan ? "Kỳ tới · 05/12" : "Hạn mức đến"} warning={has.loan} artwork={art("saving", "bt-art-loan")} />
    <WalletServiceBentoTile className="bt-train" title="Vé tàu" value={has.train ? "SE1 · 20/12" : "Đặt vé"} detail={has.train ? "Hà Nội → Sài Gòn · 06:00" : "Bắc – Nam, chọn chỗ ngồi"} muted={!has.train} artwork={art("train", "bt-art-train")} />
  </section>
}

/* Huy 10/12 "timeline 31/12 và sau 15/1": mốc phát hành ?timeline=. 31/12 (mặc định) = chưa có ô Hóa đơn & điện thoại / Bảo hiểm,
   Tiện ích hiện Giao dịch gần đây (history) thay chỗ; "1501" = 15/1 thêm các ô vào Tiện ích (như trước). */
export const RELEASE_TIMELINES = [{ id: "3112", label: "31/12" }, { id: "1501", label: "Sau 15/1" }] as const
function UtilityWidgets(props: UtilityWidgetsProps) {
  const timeline = useSearchParams().get("timeline") === "1501" ? "1501" : "3112"
  if (timeline === "3112") return props.onSupport ? <section className="fw-grid" aria-label="Hỗ trợ" data-count={0}><div className="fw-support"><ItemListItem label="Gửi yêu cầu hỗ trợ" prefixType="icon" prefix={<DlsIcon icon={Glyphs.CustomerSupportIcon} size={22} />} showChevron onPress={props.onSupport} /></div></section> : null
  /* gate (wallet not activated): every tile shows its "not used yet" state and any tap opens wallet activation instead. */
  if (props.gate) { const gate = props.gate; return <UtilityWidgetsView {...props} has={{ bill: false, insurance: false, loan: false, train: false }} billUnchecked={false} onBills={() => gate()} onInsurance={gate} onLoan={gate} onCheckBill={undefined} onMaintenance={undefined} insuranceMaintenance={false} /> }
  return <UtilityWidgetsView {...props} />
}
type UtilityWidgetsProps = { off?: string[]; soon?: boolean; gsm?: boolean; legacyTiles?: boolean; billSaved?: boolean; services?: number; onAllServices?: () => void; onDev?: () => void; extra?: "soon" | "odd"; promo?: boolean; onSoon?: () => void; onSupport?: () => void; gate?: () => void; billUnchecked?: boolean; onCheckBill?: () => void; billOnly?: boolean; count?: number; insuranceMaintenance?: boolean; onMaintenance?: () => void; onBills: (type?: "electricity" | "water" | "internet") => void; onInsurance: () => void; onLoan?: () => void; has: { bill: boolean; insurance: boolean; loan?: boolean; train?: boolean }; style?: SvcStyle }
function UtilityWidgetsView({ gsm = false, legacyTiles = false, billSaved = false, services, onAllServices, onDev, onBills, onInsurance, onLoan, has, style = "live", count, insuranceMaintenance = false, onMaintenance, billUnchecked = false, onCheckBill, billOnly = false, onSupport, extra, promo = false, onSoon, soon = false, off = [] }: UtilityWidgetsProps) {
  /* Hóa đơn = a live deck of receipts that cycles (ref: CRED Autopay bills stack, 60fps); Bảo hiểm = a pass-style ticket
     with a countdown ring. Both state-aware. */
  const BILLS = [
    { type: "electricity" as const, name: "Điện", biller: "EVN Hà Nội", amount: "420.000đ", due: "Hạn 15/11", tone: "var(--vp-color-decor-foreground-yellow)" },
    { type: "water" as const, name: "Nước", biller: "Nước sạch Hà Nội", amount: "186.000đ", due: "Hạn 28/11", tone: "var(--vp-color-decor-foreground-blue)" },
    { type: "internet" as const, name: "Internet", biller: "Viettel", amount: "230.000đ", due: "Hạn 02/12", tone: "var(--vp-color-decor-foreground-purple)" },
  ]
  /* Service icons: service-soft-v1 (soft matte 3D, champagne palette) once generated; gold-glass v6 until then. */
  const SOFT_READY = true
  /* Uber-style isometric set (service-iso-v1), used once generated. */
  const ISO_READY = false
  const ico = (k: "electricity" | "water" | "internet" | "insurance" | "loan" | "train") => ISO_READY ? `/vinclub-visual/service-iso-v1/${({ electricity: "bill", water: "bill", internet: "bill", insurance: "insurance", loan: "fund", train: "train" } as const)[k]}.png` : SOFT_READY ? `/vinclub-visual/service-soft-v1/${k}.png` : k === "insurance" ? "/vinclub-visual/service-glass-v1/moto-shield.png" : `/vinclub-visual/utility-icons-gold-glass-v6/${({ electricity: "electricity", water: "water", internet: "internet", insurance: "insurance", loan: "saving", train: "train" } as const)[k]}.png`
  const [top, setTop] = useState(0)
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; const t = window.setInterval(() => setTop(v => (v + 1) % BILLS.length), 2600); return () => window.clearInterval(t) }, [BILLS.length])
  const current = BILLS[top]
  /* Simple 2×2: icon, name, one status line; no buttons — the whole tile is the target, the motion says the state. */
  if (style === "live") {
    /* Uber-style isometric set (service-iso-v1). Row 1: Hóa đơn (paper receipts flip) | Quỹ dự phòng (piggy, coin drops in / out).
       Row 2: Bảo hiểm (scooter + shield) | Vé tàu (train drives in). No buttons; motion = state. */
    const ISO = "/vinclub-visual/service-uber-v3"
    /* eslint-disable-next-line @next/next/no-img-element */
    /* user 14/12 "chung icon màu nhưng khác material": một bộ icon cho cả hai brand — GSM 3D màu theo Driver Care, VinClub 3 màu: kính trong viền êm
       chút holo, vàng satin bớt kim loại, xanh lá chỉ cho phần "lên" (user 14/12). Hóa đơn thẳng mép, không răng cưa. */
    const CLEAN = `/vinclub-visual/service-icons-v2/${gsm ? "gsm" : "vcl"}`, cleanFile: Record<string, string> = { bill: "bill", "bill-v2": "bill", phone: "bill", insurance: "insurance", fund: "fund", train: "train" }
    const src = (f: string) => cleanFile[f] ? `${CLEAN}/${cleanFile[f]}.png` : `${ISO}/${f}.png`
    const img = (f: string, cls = "") => <img className={`fw-img ${cls}`} src={src(f)} alt="" width={84} height={84} />
    const receipts = <span className="bx-rolo fw-rolo"><span className="bx-drum" style={{ "--turn": top } as React.CSSProperties}>
      {BILLS.map((bill, i) => <ImageArtwork kind="receipt" key={bill.type} className="bx-paper bx-face" data-on={i === top || undefined} data-empty={!has.bill || undefined} style={{ "--tone": bill.tone, "--i": i } as React.CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bx-paper-ico" src={serviceArtUrl(bill.type === "electricity" ? "electric" : bill.type)} alt="" width={26} height={26} /><b>{bill.name}</b>{has.bill && <small>{bill.biller}</small>}{has.bill ? <><i className="bx-rule" /><strong>{bill.amount}</strong><em>{bill.due}</em></> : null}
      </ImageArtwork>)}
    </span></span>
    /* user 01/12 "chưa kiểm tra ở đó là gì — nên để cái hóa đơn animation": hóa đơn chưa kiểm tra tự động được (?bill=unchecked)
       = tờ hóa đơn in ra từ khe máy in, tia laser quét — cùng hình tờ hóa đơn "vas-slip" ở Chi tiết hóa đơn VAS mà ô mở ra.
       Chưa kiểm tra thì chưa có số tiền: dòng tiền / hạn để trống; tờ ghi mã khách hàng (tên nhà cung cấp dài, chui dưới ảnh). Hóa đơn mẫu = #2 SAVED_BILLS (vas/_lib/data.ts). */
    const checkReceipt = <span className="bx-rolo fw-rolo fw-print">
      <i className="fw-print-slot" />
      <span className="fw-print-feed"><span className="bx-drum" style={{ "--turn": 0 } as React.CSSProperties}>
        <ImageArtwork kind="receipt" className="bx-paper bx-face" data-on style={{ "--tone": BILLS[1].tone, "--i": 0 } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bx-paper-ico" src={serviceArtUrl("water")} alt="" width={26} height={26} /><b>Nước</b><small>DB12345678</small><i className="bx-rule" /><i className="fw-print-blank" /><i className="fw-print-blank" data-short />
        </ImageArtwork>
      </span></span>
    </span>
    /* QA 08/12 (RE-11): bản GreenSM dùng ảnh dịch vụ GSM của visual system (ServiceArtwork, cùng ảnh trang Tất cả dịch vụ GSM);
       VinClub giữ bộ ảnh vàng service-uber-v3 đã duyệt. */
    const art = (vcl: string, name: string) => gsm && !cleanFile[vcl] ? <ServiceArtwork name={name} size={84} className="fw-img" /> : img(vcl)
    /* user 14/12 "glass clean": két Quỹ dự phòng đứng như các ảnh khác, bỏ khung hoạt hoạ tiền rơi cũ (làm ảnh nhỏ và lệch). */
    const piggy = img("fund")

    if (count === 0) return null
    /* Teams "[Tiện ích Vinclub] Home ví" mục 2 (Trâm 17/11): khu Dịch vụ gom theo nhóm, tối đa 6 widget; hơn 6 → "Xem tất cả" mở trang
       Tất cả dịch vụ theo nhóm (registry/features/utilities/services). Thứ tự + nguồn tên: services/_data.ts. ?services=N = số dịch vụ
       đang mở trên kênh (mặc định 2: Hóa đơn & điện thoại, Bảo hiểm); ?tiles=odd = 3, ?tiles=soon = 4 với Vé tàu Sắp ra mắt. */
    const { shown: open, more } = serviceWidgets(services ?? (extra === "soon" ? 4 : extra === "odd" ? 3 : 2))
    const shown = open.filter(id => !(id === "insurance" && off.includes("ins")))
    const billOff = off.includes("bill")
    /* user 14/12 "trường hợp 1 widget": chỉ còn một ô → thẻ ngang (layout wide của WalletUtilityTile). */
    const single = !billOnly && (billOff ? 0 : 1) + shown.filter(id => id !== "bill-phone").length === 1
    /* user 14/12 "case 1,2,3,4 dịch vụ": số ô lẻ (3, 5) → ô cuối thành thẻ ngang trải hết hàng, không để một ô vuông lẻ loi. */
    const rest = shown.filter(id => id !== "bill-phone")
    const wideLast = !gsm && (billOff ? 0 : 1) + rest.length > 1 && ((billOff ? 0 : 1) + rest.length) % 2 === 1 ? rest[rest.length - 1] : null
    const trainSoon = extra === "soon"
    /* user 09/12 "2 widget làm đơn giản lại", "thêm description, bỏ action +": mỗi ô = tên + một dòng mô tả theo trạng thái + ảnh 3D, bấm cả ô
       mở luồng như cũ. Hóa đơn: chưa thêm (?uw không có bill) · đến hạn (mặc định) · đã lưu, chưa đến hạn (?bill=saved). Bảo hiểm: chưa có hợp
       đồng = các loại đang bán (TNDS xe máy, ô tô · Vật chất xe ô tô) · có hợp đồng sắp hết hạn (TNDS xe máy 59X1-234.56 hết 17/12/2026).
       Bản cũ (nút + , ẩn mô tả — user 04/12) giữ làm case so sánh: ?tile=v1. */
    const billStatus = legacyTiles ? (has.bill ? "2 hóa đơn cần thanh toán" : "Thêm hóa đơn") : !has.bill ? "Chưa thêm hóa đơn" : billSaved ? "Đã lưu 3 hóa đơn" : ""
    /* user 14/12 "bỏ chữ hóa đơn cần thanh toán": ô Hóa đơn không còn dòng trạng thái mặc định (trước đó PO Trâm 09/12 "Hóa đơn cần thanh toán"). */
    const billWarn = false
    /* user 14/12 "bỏ TNDS xe máy còn 8 ngày": ô Bảo hiểm khi đã có hợp đồng không còn dòng trạng thái mặc định. */
    const insStatus = legacyTiles || !has.insurance ? (legacyTiles ? "TNDS xe máy, ô tô" : "TNDS, vật chất xe ô tô") : ""
    const insWarn = !legacyTiles && has.insurance
    const tile = (id: ServiceWidgetId) => {
      switch (id) {
        case "bill-phone": return null
        /* ?maintenance=feature: ô khoá (ảnh xám, chữ phụ nhạt) của WalletUtilityTile; bấm báo Tính năng đang bảo trì. */
        /* ?promo=1 (UI-08): badge ưu đãi ghép ngoài ô (WalletUtilityTile gốc không có badge — DS-LOCK); user 02/12 "label nằm dưới text description", "nổi hơn glass" → ngay dưới dòng mô tả; "hiện đại hơn màu xanh lá" → Badge success. */
        /* ?soon=1 (PO 12/12): Hóa đơn & điện thoại, Bảo hiểm chưa mở → ô khoá "Sắp ra mắt", bấm hiện popup Sắp ra mắt (cùng ô Vé tàu UI-23). */
        case "insurance": return soon ? <WalletUtilityTile key={id} surface={gsm ? "plain" : "pastel"} layout={single || id === wideLast ? "wide" : "tile"} accent="neutral" title="Bảo hiểm" status="" badge="Sắp ra mắt" /* user 14/12 "sắp ra mắt là badge" */ onPress={() => onSoon?.()} artwork={art("insurance", "insurance")} motion="locked"/> : promo ? <div key={id} className="fw-promo"><WalletUtilityTile surface={gsm ? "plain" : "pastel"} layout={single ? "wide" : "tile"} accent="neutral" title="Bảo hiểm" status={insStatus} warning={insWarn} onPress={onInsurance} artwork={art("insurance", "insurance")} motion="insurance"/><Badge variant="success" className="fw-promo-badge">Giảm 20%</Badge></div>
          : <WalletUtilityTile key={id} surface={gsm ? "plain" : "pastel"} layout={single || id === wideLast ? "wide" : "tile"} accent="neutral" title="Bảo hiểm" status={insuranceMaintenance ? "Đang bảo trì" : insStatus} warning={!insuranceMaintenance && insWarn} onPress={insuranceMaintenance && onMaintenance ? onMaintenance : onInsurance} artwork={art("insurance", "insurance")} motion={insuranceMaintenance ? "locked" : "insurance"}/>
        case "fund": return <WalletUtilityTile key={id} surface={gsm ? "plain" : "pastel"} layout={single || id === wideLast ? "wide" : "tile"} accent="neutral" title="Quỹ dự phòng" status="Hạn mức đến 50 triệu" onPress={() => onLoan?.()} artwork={piggy} motion="cash"/>
        /* ?tiles=soon (UI-23): ô Vé tàu chưa mở, bấm hiện popup Sắp ra mắt. */
        case "train": return <WalletUtilityTile key={id} surface={gsm ? "plain" : "pastel"} layout={single || id === wideLast ? "wide" : "tile"} accent="neutral" title="Vé tàu" status={trainSoon ? "" : "Bắc – Nam, chọn chỗ ngồi"} badge={trainSoon ? "Sắp ra mắt" : undefined} onPress={() => trainSoon ? onSoon?.() : onDev?.()} artwork={art("train", "train")} motion={trainSoon ? "locked" : "insurance"}/>
        case "stay": return <WalletUtilityTile key={id} surface={gsm ? "plain" : "pastel"} layout={single || id === wideLast ? "wide" : "tile"} accent="neutral" title="Nghỉ dưỡng" status="Đặt phòng khách sạn" onPress={() => onDev?.()} artwork={art("vinpearl", "stay")} motion="insurance"/>
        case "move": return <WalletUtilityTile key={id} surface={gsm ? "plain" : "pastel"} layout={single || id === wideLast ? "wide" : "tile"} accent="neutral" title="Di chuyển" status="Đặt xe, sạc xe điện" onPress={() => onDev?.()} artwork={art("vinfast", "car")} motion="insurance"/>
        case "clinic": return null /* thứ 7: chỉ ở trang Tất cả dịch vụ */
      }
    }
    const grid = <section className="fw-grid" aria-label="Dịch vụ" data-count={billOnly ? 1 : count ?? shown.filter(id => id !== "bill-phone").length + (billOff ? 0 : 1)} data-bill-only={billOnly || undefined} data-bill={billUnchecked ? "check" : has.bill ? "due" : "empty"} data-tile={legacyTiles ? "v1" : undefined}>{/* user 26/11 "service block 2 cột": luôn 2 cột */}
      {!billOff && <div className="fw-bill-due">
        {/* ?bill=unchecked: lời gọi "Kiểm tra" + nhà cung cấp, không cảnh báo đến hạn; bấm mở Chi tiết hóa đơn VAS đang kiểm tra. */}
        {soon
          ? <WalletUtilityTile surface={gsm ? "plain" : "pastel"} layout={single ? "wide" : "tile"} accent="neutral" title={gsm ? "Hóa đơn & điện thoại" : "Hóa đơn\n& điện thoại"} status="" badge="Sắp ra mắt" /* user 14/12 "sắp ra mắt là badge" */ onPress={() => onSoon?.()} artwork={img("bill") /* user 14/12 "hóa đơn và điện thoại gen 1 hình thôi và ko cần animation" */} motion="locked"/>
          : billUnchecked && onCheckBill
          ? <WalletUtilityTile surface={gsm ? "plain" : "pastel"} layout={single ? "wide" : "tile"} accent="neutral" title={gsm ? "Hóa đơn & điện thoại" : "Hóa đơn\n& điện thoại"} status="Kiểm tra hóa đơn nước" onPress={onCheckBill} artwork={checkReceipt} motion="flip"/>
          : <WalletUtilityTile surface={gsm ? "plain" : "pastel"} layout={single ? "wide" : "tile"} accent="neutral" title={gsm ? "Hóa đơn & điện thoại" : "Hóa đơn\n& điện thoại"} status={billStatus} warning={billWarn} onPress={() => onBills(has.bill ? BILLS[top].type : undefined)} artwork={img("bill") /* user 14/12 "hóa đơn và điện thoại gen 1 hình thôi và ko cần animation" */} motion="flip"/>}
        {legacyTiles && <IconButton shape="circle" icon={Glyphs.Add01Icon} label="Thêm hóa đơn" className="fw-bill-add" onClick={() => onBills(undefined)}/>}
      </div>}
      {/* ?tiles=odd (UI-24) / số dịch vụ lẻ: ô cuối hàng để trống, không kéo dài. */}
      {!billOnly && shown.map(tile)}
      {onSupport && !billOnly && <div className="fw-support"><ItemListItem label="Gửi yêu cầu hỗ trợ" prefixType="icon" prefix={<DlsIcon icon={Glyphs.CustomerSupportIcon} size={22} />} showChevron onPress={onSupport} /></div>}
    </section>
    if (billOnly) return grid
    /* user 14/12 "bỏ chữ Dịch vụ": không còn tiêu đề khu Dịch vụ; chỉ giữ hàng tiêu đề khi cần nút Xem tất cả (nhiều dịch vụ hơn lưới). */
    if (!more) return <div className="fw-services">{grid}</div>
    return <Section className="fw-services" title="Dịch vụ" actionLabel="Xem tất cả" onActionPress={onAllServices} paddingTop={false} paddingBottom={false}>{grid}</Section>
  }
  if (style === "bento") return <BentoServices onBills={onBills} onInsurance={onInsurance} onLoan={onLoan} has={has} />
  return <section className="bx" aria-label="Dịch vụ">
    <button type="button" className="bx-bills" data-empty={!has.bill || undefined} onClick={() => onBills(has.bill ? current.type : undefined)} aria-label={has.bill ? `Hóa đơn ${current.name} ${current.amount}, ${current.due}` : "Thêm hóa đơn"}>
      <span className="bx-copy"><b>Hóa đơn</b><small>{has.bill ? "2 sắp đến hạn" : "Nhắc hạn, trả một chạm"}</small>
        {/* Which bills are inside: tone dot + name (due ones in amber, the receipt on top emphasised); supported kinds when empty. */}
        <span className="bx-kinds">{has.bill
          ? BILLS.map((bill, i) => <span key={bill.type} data-due={bill.type !== "internet" || undefined} data-on={i === top || undefined} style={{ "--tone": bill.tone } as React.CSSProperties}><i />{bill.name}</span>)
          : ["Điện", "Nước", "Internet", "Truyền hình"].map(name => <span key={name} data-muted><i />{name}</span>)}</span><em>{has.bill ? "Trả ngay" : "Thêm hóa đơn"}</em></span>
      {/* Rolodex flip (same idea as vinclub-home/member-card-flip): receipts sit on a cylinder that turns one step per bill. */}
      {(style as SvcStyle) !== "live" ? <SvcArt style={style} kind="bill" date="15/11" /> : <span className="bx-rolo" aria-hidden>
        <span className="bx-drum" style={{ "--turn": top } as React.CSSProperties}>
          {BILLS.map((bill, i) => <ImageArtwork kind="receipt" key={bill.type + i} className="bx-paper bx-face" data-on={i === top || undefined} data-empty={!has.bill || undefined} style={{ "--tone": bill.tone, "--i": i } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="bx-paper-ico" src={serviceArtUrl(bill.type === "electricity" ? "electric" : bill.type)} alt="" width={30} height={30} /><b>{bill.name}</b><small>{has.bill ? bill.biller : "Chưa thêm"}</small><i className="bx-rule" /><strong>{has.bill ? bill.amount : "—"}</strong>{has.bill && bill.due && <em>{bill.due}</em>}<i className="bx-barcode" />
          </ImageArtwork>)}
        </span>
      </span>}
    </button>
    <div className="bx-pair">
    <button type="button" className="bx-pass" data-empty={!has.insurance || undefined} onClick={onInsurance}>
      <span className="bx-copy"><b>Bảo hiểm</b><small data-warn={has.insurance || undefined}>{has.insurance ? "Còn 7 ngày" : "TNDS xe máy, ô tô"}</small><em>{has.insurance ? "Gia hạn" : "Mua online"}</em></span>
      {(style as SvcStyle) !== "live" ? <SvcArt style={style} kind="ins" date="17/11" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img className="bx-card-ico" src={ico("insurance")} alt="" width={44} height={44} />}
    </button>
    {/* Vay tiền mặt: not yet → limit offer (bar fills); borrowing → next instalment + repaid progress. */}
    <button type="button" className="bx-loan" data-active={has.loan || undefined} onClick={() => onLoan?.()}>
      {(style as SvcStyle) !== "live" ? <SvcArt style={style} kind="loan" date="05/12" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img className="bx-card-ico" src={ico("loan")} alt="" width={44} height={44} />}
      <span className="bx-copy"><b>Quỹ dự phòng</b><small data-warn={has.loan || undefined}>{has.loan ? "Kỳ tới 1.250.000đ · 05/12" : "Hạn mức đến 50 triệu"}</small></span>
      <em>{has.loan ? "Trả kỳ này" : "Kiểm tra hạn mức"}</em>
    </button>
    </div>
    {/* Lowest need (seasonal, launches 28/02/2027): Vé tàu drops to one slim row. */}
    {(style as SvcStyle) === "live"
      ? <button type="button" className="bx-train2" data-active={has.train || undefined}>
          <span className="bx-copy"><b>Vé tàu</b><small>{has.train ? "SE1 · 20/12 · 06:00" : "Bắc – Nam, chọn chỗ ngồi"}</small><em>{has.train ? "Xem vé" : "Đặt vé"}</em></span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bx-train2-art" src="/vinclub-visual/utility-icons-gold-glass-v6/train.png" alt="" />
        </button>
      : <button type="button" className="bx-mini" data-active={has.train || undefined}><span className="bx-mini-train" aria-hidden><ImageArtwork as="i" kind="train" className="bx-loco" /></span>{has.train ? <><b>SE1 · HN → SG</b><small>20/12 · 06:00 ›</small></> : <><b>Vé tàu</b><small>Đặt vé ›</small></>}</button>}
  </section>
}

function Services({ count, onEarn, onBills, lead = [], layout = "grid", svcArt = "chrome", iconStyle = "current", onlyBills = false }: { onlyBills?: boolean; count: number; onEarn:()=>void; onBills:(type?:"electricity"|"water"|"internet")=>void; lead?: typeof VPOINT_USES; layout?: ServiceLayout; svcArt?: "chrome"|"clay"; iconStyle?: ServiceIconStyle }) {
  const [moreOpen,setMoreOpen]=useState(false)
  const items:PaymentService[] = onlyBills ? [{art:"svc-bill",title:"Hóa đơn & tiện ích",sub:"Tra cứu và thanh toán"}] : SERVICES.slice(0, count)
  const host=useContext(IconSet)
  const earnIcon=useEarnServiceIcon()
  /* Icon dịch vụ theo theme premium (bạc + vàng) kể cả khi ?tint=blue — navy chỉ còn ở nền header. */
  /* Shared approved glass/silver family; coloured details vary by the service meaning. */
  const VINCLUB_SVC:Record<string,string>={"svc-phone":"topup","svc-bill":"bill","svc-plug":"electric",vay:"loan",saving:"saving-service"}
  const artSrc=(item:PaymentService)=>item.art==="saving"?earnIcon:host==="vinclub"?serviceVisualUrl(VINCLUB_SVC[item.art]??item.art):`${ASSET}/${host==="vinclub-blue"?"blue":"gold-sharp"}/${item.art}.webp`
  const art=(item:PaymentService)=>item.art!=="saving"&&iconStyle!=="current"?<ServiceGlyph name={item.art} treatment={iconStyle}/>:<img className="vh-3d" src={artSrc(item)} alt="" width={44} height={44}/>
  /* Bento art: default = the app's chrome service icons (on-brand); ?svcArt=clay = the soft-3D set generated 2026-11-05 from the Yandex ref (user: "xấu quá" on the dark/chrome wallet, kept for comparison only). */
  const BENTO_ART="/vinclub-visual/vinclub/service-bento/"
  const bentoArt=(key:string,chrome:string)=>key!=="saving"&&svcArt==="clay"?<img className="vh-3d" src={`${BENTO_ART}${key}.webp`} onError={withFallback(chrome)} alt="" width={120} height={120}/>:<img className="vh-3d" src={chrome} alt="" width={120} height={120}/>
  const open=(item:PaymentService)=>item.art==="saving"?onEarn():item.route?window.location.assign(new URL(item.route,CORE_PAYMENT).toString()):onBills(item.billType)
  if(count===1)return <ServiceItem appearance="row" icon={art(items[0])} title={items[0].title} subtitle={items[0].sub} onPress={()=>open(items[0])}/>
  if(count===2)return <div className="vh-service-cards">{items.map(item=><ServiceItem key={item.title} appearance="summary" icon={art(item)} title={item.title} subtitle={item.sub} onPress={()=>open(item)}/>)}</div>
  /* eslint-disable-next-line @next/next/no-img-element */
  const leadArt=(use:typeof VPOINT_USES[number])=>iconStyle!=="current"?<ServiceGlyph name={use.slug} treatment={iconStyle}/>:<img className="vh-3d" src={serviceVisualUrl(use.slug)} onError={withFallback(use.fallback)} alt="" width={44} height={44}/>
  const leadBtn=(use:typeof VPOINT_USES[number])=><ServiceItem key={use.slug} icon={leadArt(use)} title={use.title}/>
  const itemBtn=(item:PaymentService)=><ServiceItem key={item.title} icon={art(item)} title={item.title} onPress={()=>open(item)}/>
  const pay=items.filter(i=>["data","svc-phone","svc-bill","svc-plug","water","internet"].includes(i.art)),fin=items.filter(i=>["saving","vay"].includes(i.art))
  const total=items.length+lead.length
  if(layout==="grouped")return <div className="vh-svc vh-svc-grouped">
    <section><h3>VinClub</h3><ServiceGrid count={total}>{lead.map(leadBtn)}</ServiceGrid></section>
    <section><h3>Thanh toán</h3><ServiceGrid count={total}>{pay.map(itemBtn)}</ServiceGrid></section>
    <section><h3>Tài chính</h3><ServiceGrid count={total}>{fin.map(itemBtn)}</ServiceGrid></section>
  </div>
  if(layout==="tiles")return <div className="vh-svc vh-svc-tiles">
    <section><h3>VinClub</h3><div className="vh-svc-tile-grid">{lead.map(leadBtn)}</div></section>
    <section><h3>Thanh toán</h3><div className="vh-svc-tile-grid">{pay.map(itemBtn)}</div></section>
    <section><h3>Tài chính</h3><div className="vh-svc-tile-grid">{fin.map(itemBtn)}</div></section>
  </div>
  if(layout==="hybrid")return <div className="vh-svc vh-svc-hybrid">
    <section><h3>Hay dùng</h3><ServiceGrid count={total}>{lead.map(leadBtn)}</ServiceGrid></section>
    <section><h3>Thanh toán</h3><div className="vh-svc-list">{pay.map(item=><ServiceItem key={item.title} appearance="list" icon={art(item)} title={item.title} subtitle={item.sub} trailing={<ChevronRight size={18}/>} onPress={()=>open(item)}/>)}</div></section>
    <section><h3>Tài chính</h3><div className="vh-svc-list">{fin.map(item=><ServiceItem key={item.title} appearance="list" icon={art(item)} title={item.title} subtitle={item.sub} trailing={<ChevronRight size={18}/>} onPress={()=>open(item)}/>)}</div></section>
  </div>
  if(layout==="rail")return <div className="vh-svc vh-svc-rail" role="region" aria-label="Dịch vụ, vuốt ngang để xem thêm">
    <div className="vh-svc-rail-track">{lead.map(leadBtn)}{items.map(itemBtn)}<ServiceItem appearance="rail-all" icon={<span><LayoutGrid size="var(--vp-size-button-icon-lg)"/></span>} title="Tất cả"/></div>
  </div>
  /* bento (Yandex Go ref, 2026-11-05): one hero tile, two stacked tiles, then a row of four squares; labels under the tiles, 3D art bleeding past the tile edge.
     "Hóa đơn" merges Hóa đơn + Điện + Nước + Internet into one entry; "Thêm" reveals the rest. */
  if(layout==="bento"){
    const by=(a:string)=>items.find(i=>i.art===a)!
    const bills=by("svc-bill"),rest=[by("svc-phone"),by("data"),by("vay")].filter(Boolean)
    const tile=(key:string,size:"hero"|"wide"|"small",artNode:React.ReactNode,label:string,onClick?:()=>void,badge?:string,pressed?:boolean)=> <WalletBentoService key={key} size={size} icon={artNode} label={label} onPress={onClick} badge={badge} pressed={pressed}/>
    return <div className="vh-svc vh-svc-bento" data-more={moreOpen||undefined}>
      <div className="vh-bento-top">
        {tile(lead[0].slug,"hero",bentoArt("voucher",serviceVisualUrl(lead[0].slug)),lead[0].title)}
        <div className="vh-bento-stack">{tile(lead[1].slug,"wide",bentoArt("greensm",serviceVisualUrl(lead[1].slug)),lead[1].title)}{tile(lead[3].slug,"wide",bentoArt("vinpearl",serviceVisualUrl(lead[3].slug)),lead[3].title)}</div>
      </div>
      <div className="vh-bento-row">
        {tile(lead[2].slug,"small",bentoArt("vinfast",serviceVisualUrl(lead[2].slug)),lead[2].title)}
        {tile("saving","small",bentoArt("saving",artSrc(by("saving"))),"Sinh lời",()=>open(by("saving")),"+5,75%")}
        {tile("bills","small",bentoArt("bills",artSrc(bills)),"Hóa đơn",()=>onBills())}
        {tile("more","small",<DlsIcon className="vh-bento-more" icon={Glyphs.Grid02Icon} aria-hidden="true" />,moreOpen?"Thu gọn":"Thêm",()=>setMoreOpen(v=>!v),undefined,moreOpen)}
      </div>
      {moreOpen&&<div className="vh-bento-row">{rest.map(item=>tile(item.art,"small",bentoArt({"svc-phone":"phone",data:"data",vay:"loan"}[item.art]??item.art,artSrc(item)),item.title,()=>open(item)))}</div>}
    </div>
  }
  if(layout==="cards")return <div className="vh-svc vh-svc-cards">
    <div className="vh-svc-card-grid">{lead.map(use=><ServiceItem key={use.slug} appearance="list" icon={leadArt(use)} title={use.title} subtitle={LEAD_SUB[use.slug]}/>)}</div>
    <section><h3>Thanh toán &amp; tài chính</h3><ServiceGrid count={total}>{items.map(itemBtn)}</ServiceGrid></section>
  </div>
  /* One merged grid on both cards: VinClub's VPoint uses first, then the VinPay services. */
  return <ServiceGrid count={total}>{lead.map(leadBtn)}{items.map(itemBtn)}</ServiceGrid>
}

function Promo({ label, title, sub, art, cta = "Khám phá", onClick, src, fallback }: { onClick?: () => void; label: string; title: string; sub: string; art: string; cta?: string; src?: string; fallback?: string }) {
  const host = useContext(IconSet)
  const earnIcon = useEarnServiceIcon()
  const promoSrc = art === "saving" ? earnIcon : src ?? (["vinclub", "vinclub-blue", "vsmart", "original", ""].includes(host) ? SHARED_PROMO_ILLUSTRATIONS[art === "saving" ? "saving" : "loan"] : `/vsp-visual-library/illustrations-smoke-glass-v4/${art === "saving" ? "soft-saving" : "soft-loan"}.poster.png`)
  const card = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const element = card.current
    const image = element?.querySelector("img")
    /* The image can fail before React hydrates, so onError never runs: apply the fallback here too. */
    if (image && fallback && image.complete && image.naturalWidth === 0 && !image.dataset.fallback) { image.dataset.fallback = "1"; image.srcset = ""; image.src = fallback }
    if (!element || !image || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let motion: Animation | undefined
    let entered = false
    let visible = false
    const phone = element.closest("[data-boot]")
    const reveal = () => {
      if (!visible || entered || phone?.getAttribute("data-boot") === "loading") return
      entered = true
      motion = image.animate([{opacity:0,transform:"translateY(12px) scale(.96)"},{opacity:1,transform:"translateY(0) scale(1)"}], {duration:650,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"})
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; reveal() }, {threshold:.35})
    const ready = new MutationObserver(reveal)
    if (phone) ready.observe(phone, {attributes:true,attributeFilter:["data-boot"]})
    observer.observe(element)
    return () => { observer.disconnect(); ready.disconnect(); motion?.cancel() }
  }, [promoSrc])
  return <button ref={card} type="button" className="vh-promo" onClick={onClick}>
    <span className="vh-promo-copy"><small>{label}</small><strong>{title}</strong><em>{sub}</em><b>{cta}<ArrowUpRight size={16} aria-hidden /></b></span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={promoSrc} alt="" width={200} height={180} onError={fallback ? withFallback(fallback) : undefined} />
  </button>
}

// Square upper corners, rounded lower corners, and a recessed picker opening.
function utilityPocketCutout(width:number,height:number) {
 const c=width/2,r=14;
 // The 112 × 28 visible button sits 6px below the pocket top. Leave a
 // single pixel around its sides and lower capsule, with square outer tops.
 return `M0 0H${c-65}Q${c-57} 0 ${c-57} 8V20A15 15 0 0 0 ${c-42} 35H${c+42}A15 15 0 0 0 ${c+57} 20V8Q${c+57} 0 ${c+65} 0H${width}V${height-r}Q${width} ${height} ${width-r} ${height}H${r}Q0 ${height} 0 ${height-r}Z`;
}

/* Huy 15/12 "animation đẩy lên màu xanh kì quá … kiểu cái line splash cái thẻ": nạp tiền = vệt sáng trắng nhẹ quét qua thẻ Số dư ví; Huy 15/12 "splash lên chứ nhẹ lên và số chạy": vệt đi từ dưới lên, mờ hơn, số dư chạy cùng lúc; bỏ quầng sáng dâng lên và lá vàng. */
function sweepBalanceCard(wallet: Element) {
  const card = wallet.querySelector<HTMLElement>(".vh-card-balance, .lw-card[data-kind=\"balance\"]")
  if (!card) return
  const sweep = document.createElement("i")
  sweep.className = "vh-card-sweep"
  sweep.setAttribute("aria-hidden", "")
  card.appendChild(sweep)
  const run = sweep.animate([{ transform: "translateY(260%)", opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .7 }, { transform: "translateY(-160%)", opacity: 0 }], { duration: 1400, delay: 40, easing: "cubic-bezier(.22,.8,.2,1)" /* Huy 15/12 "flash chưa mượt chưa wow": chậm đầu nhanh giữa êm cuối */, fill: "both" })
  run.finished.then(() => sweep.remove(), () => sweep.remove())
}

export default function VspHome() {
  const [menuOpen, setMenuOpen] = useState(true)
  useEffect(() => lockPageBounce(), []);
  /* Card-stack exploration (?stack=21..26): interactive treatments need a little state. */
  const [stackOpen, setStackOpen] = useState(false)
  const [stackPick, setStackPick] = useState<"balance" | "earn" | "vpoint">("balance")
  const [stackDrag, setStackDrag] = useState(0)
  const dragStart = useRef<number | null>(null)
  const stackPointer = {
    onPointerDown: (event: React.PointerEvent) => { if (stackMode !== "29") return; dragStart.current = event.clientY; (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId) },
    onPointerMove: (event: React.PointerEvent) => { if (stackMode !== "29" || dragStart.current === null) return; const base = stackOpen ? 64 : 0; setStackDrag(Math.max(0, Math.min(72, base + event.clientY - dragStart.current))) },
    onPointerUp: () => { if (stackMode !== "29" || dragStart.current === null) return; dragStart.current = null; setStackOpen(stackDrag > 32); setStackDrag(0) },
  }
  const stackTap = (event: React.MouseEvent) => {
    if (isV15) {
      /* IA: cards are a glance at balances. Tap any card → that card's detail.
         Actions below are fixed by task, so no card has to be "selected" first. */
      const target = event.target as HTMLElement;
      if (target.closest("button[aria-pressed]")) return;
      const card = target.closest<HTMLElement>(".vh-card");
      if (!card) return;
      event.preventDefault(); event.stopPropagation();
      /* Iteration only (?walletDesign=noir|pearl): the tapped card lifts into the wallet deck, X Money style. */
      if (walletDesign) { setDeck({ id: card.classList.contains("vh-card-earn") ? "earn" : card.classList.contains("vh-card-vpoint") ? "vpoint" : "balance", origin: card.getBoundingClientRect() }); return }
      /* Simplified: one tap opens that card's screen directly, no card swapping or picker. */
      if (card.classList.contains("vh-card-earn")) showEarn();
      else if (card.classList.contains("vh-card-vpoint")) setVpointHelp("guide");
      else showAccount();
      return;
    }
    const card = (event.target as HTMLElement).closest(".vh-card")
    if (!card || (event.target as HTMLElement).closest("button[aria-pressed]")) return
    if (stackMode === "22" || stackMode === "23") { event.preventDefault(); event.stopPropagation(); setStackOpen(v => !v) }
    if (stackMode === "24") {
      const kind = card.classList.contains("vh-card-vpoint") ? "vpoint" : card.classList.contains("vh-card-earn") ? "earn" : "balance"
      if (kind !== stackPick) { event.preventDefault(); event.stopPropagation(); setStackPick(kind) }
    }
    /* 32: chạm thẻ Số dư đen (hoặc vạch nhỏ ở chỗ khuyết) thì cả 3 thẻ nhảy lên; chạm lần nữa để thu về */
    if (stackMode === "32" && !(event.target as HTMLElement).closest("button[aria-pressed]")) { event.preventDefault(); event.stopPropagation(); setStackOpen(true) }
  }
  const [previewScale, setPreviewScale] = useState("80")
  const rawQuery = useSearchParams()
  /* user 30/11 "màn ví sai UI" → "giống chart Tiện ích (tối)": case Sinh lời (?reviewEarn) từng ép ví pearl + tune riêng nên Ví khác hẳn
     chart Tiện ích. Cùng một Ví: dùng noir như Tiện ích, bỏ tune/nền sáng của bản pearl. */
  const query = useMemo(() => {
    if (!rawQuery.get("reviewEarn") || rawQuery.get("walletDesign") !== "pearl") return rawQuery
    const q = new URLSearchParams(rawQuery.toString()); q.set("walletDesign", "noir"); if (q.get("hostTab") === "1") q.set("previewHostBar", "1") /* không có app VinClub bao ngoài → tự vẽ status bar */; for (const k of ["tune", "lb", "lc", "ll", "us", "uw"]) q.delete(k)
    return q as unknown as typeof rawQuery
  }, [rawQuery])
  /* user 2026-11-25 "liên kết như thiệp đỏ vào home": host (VinClub Home) báo ví vừa kích hoạt → đổi trạng thái tại chỗ, không tải lại iframe */
  const [liveActivated, setLiveActivated] = useState(false)
  const inactive = query.get("state") === "inactive" && !liveActivated
  /* user 2026-11-26 thêm case "Lỗi tải" (PRD v0.6 US01, CR06): thông tin ví quá 3 giây → chỉ thẻ ví báo lỗi, VPoint vẫn dùng được.
     Thẻ Số dư: "Chưa tải được số dư" + Thử lại lớn. */
  /* UI-15 (Trâm checklist 30/11, Work 08/12 "phải một thẻ lỗi 'Chưa tải được' + Thử lại, đang hai thẻ lỗi + nút to"): ?walletError=1 → chỉ MỘT thẻ
     (VinPay Earn) ghi "Chưa tải được" + Thử lại nhỏ trên thẻ; thẻ VinPay, VPoint và nút ví dùng bình thường. ?walletError=main = thẻ VinPay lỗi (nút Thử lại lớn). */
  const walletError = query.get("walletError") === "main"
  const earnError = query.get("walletError") === "1" || query.get("walletError") === "earn"
  /* Review TI-inactive 2c67af39 (28/11): "Bổ sung các trường hợp: Bảo trì: ví bảo trì, các tính năng bảo trì".
     ?maintenance=wallet → thẻ Tài khoản chính + Sinh lời ghi "Đang bảo trì", bấm nút ví báo dialog; ?maintenance=feature → ô Bảo hiểm khoá.
     Chữ lấy từ mẫu bảo trì đã có: "Đang bảo trì" (nguồn tiền, core-wallet _ui), "Tính năng đang bảo trì" (TNDS), "Bạn hãy quay lại sau nhé!" (VAS nhà mạng). */
  const walletMaintenance = query.get("maintenance") === "wallet"
  const featureMaintenance = query.get("maintenance") === "feature"
  const [maintenanceNote, setMaintenanceNote] = useState(false)
  /* Checklist rà soát UI Tiện ích (Trâm, 30/11) — các case còn thiếu, mỗi cờ = một case trong chart Tiện ích:
     ?net=offline  UI-06 mất mạng → ToastBar lỗi (chữ lấy từ màn QR core: "Không có kết nối…").
     ?net=deeplink UI-06 deeplink lỗi → dialog "Đã có lỗi xảy ra" (chữ pay-err của core).
     ?loading=1|services UI-07 skeleton từng zone (1 = ví + gợi ý + ô dịch vụ; services = ví đã tải, phần dưới đang tải).
     ?promo=1      UI-08 badge ưu đãi trên một ô dịch vụ (chữ minh họa).
     ?cardOff=earn|vpoint UI-17 tắt một thẻ qua cấu hình → thẻ còn lại dồn lên, nút tắt theo.
     ?remLong=1    UI-18 reminder chữ dài: tiêu đề tối đa 2 dòng, nội dung 1 dòng …, nút không xuống dòng.
     ?tiles=soon|odd|0 UI-23 ô Sắp ra mắt + popup · UI-24 số ô lẻ (ô cuối trống) · tắt hết ô (ẩn khu dịch vụ). */
  const netCase = query.get("net")
  const [netNote, setNetNote] = useState<"offline" | "deeplink" | null>(netCase === "offline" || netCase === "deeplink" ? netCase : null)
  const loadingCase = query.get("loading")
  const walletLoading = loadingCase === "1"
  const sheetLoading = loadingCase === "1" || loadingCase === "services"
  const cardOff = (query.get("cardOff") ?? "").split(",").filter(Boolean)
  /* UI-16 (Trâm 08/12): một thẻ tài chính đang bảo trì (?cardMaint=earn|vpoint) → thẻ ghi "Đang bảo trì" + badge, không nút Thử lại,
     không số liệu; bấm thẻ / nút của thẻ báo dialog "Tính năng đang bảo trì" (cùng mẫu ví bảo trì). Khác UI-15 (tải lỗi → Thử lại). */
  const cardMaint = (query.get("cardMaint") ?? "").split(",").filter(Boolean)
  const actionOff = (label: string) => (label === "Sinh lời" && cardOff.includes("earn")) || (label === "VPoint" && cardOff.includes("vpoint"))
  const promoCase = query.get("promo") === "1"
  const longReminder = query.get("remLong") === "1"
  const tilesCase = query.get("tiles")
  /* ?services=N: số dịch vụ đang mở trên kênh (khu Dịch vụ gom nhóm, tối đa 6 widget, hơn 6 có Xem tất cả) — services/_data.ts. */
  /* user 14/12: ?services=0 = kênh chưa mở dịch vụ nào (VinClub: không có khu Dịch vụ → hiện Giao dịch gần đây, ẩn nút Lịch sử trên header). */
  const servicesCount = query.has("services") ? (n => Number.isNaN(n) ? 2 : Math.max(0, Math.min(7, n)))(Number(query.get("services"))) : undefined
  /* Teams PO 12/12 (Tiện ích VinClub): "Vẫn hiển thị card Hóa đơn và Bảo hiểm, hiển thị theo Coming soon - Sắp ra mắt" → ?soon=1. */
  const servicesSoon = query.get("soon") === "1"
  /* user 14/12 "config 2 loại: 1 bottom bar, 2 nav bar": ?nav=bar = Tiện ích là tab (bottom bar), ?nav=back = trang riêng có nút back, ẩn bottom bar.
     Không đặt = theo case (utilityPage=1 của host). Báo cho host (Trang chủ VinClub) để ẩn/hiện bottom bar. */
  const pageNav = query.get("brand") !== "gsm" && (query.get("nav") === "back" || (query.get("nav") !== "bar" && query.get("utilityPage") === "1"))
  useEffect(() => { if (query.get("hostTab") === "1" && window.parent !== window) window.parent.postMessage({ type: "vinclub:utility-nav", page: pageNav }, window.location.origin) }, [pageNav, query])
  /* Huy 15/12 "cho tao case off cái này", "cho cáo toggle": ?scan=0 (công tắc Nút Quét QR ở bảng Cấu hình) tắt nút Quét QR giữa thanh GSM — báo cả thanh của khung VinClub. */
  const scanOff = query.get("scan") === "0"
  useEffect(() => { if (window.parent !== window) window.parent.postMessage({ type: "vinclub:utility-scan", off: scanOff }, window.location.origin) }, [scanOff])
  /* user 14/12 "làm toggle đi onoff từng loại": ?svcOff=bill,ins tắt từng ô dịch vụ (bảng Cấu hình Tiện ích); tắt cả hai = không có dịch vụ. */
  const svcOff = (query.get("svcOff") ?? "").split(",").filter(Boolean)
  /* Teams PO 12/12 — user chưa hoàn tất onboarding (?onb=): l0 = đã liên kết ví, chưa xác thực + chưa liên kết ngân hàng → thẻ nhắc hoàn tất nhận ưu đãi;
     l2 = đã xác thực, chưa liên kết ngân hàng (bỏ dở sau xác thực) → thẻ nhắc liên kết nhận ưu đãi; l2-unlinked = từng đủ onboarding rồi huỷ liên kết
     → bấm Nạp/Rút · Chuyển tiền · Nhận hiện popup Liên kết ngân hàng (chữ của sheet link-required F01). Chữ thẻ nhắc: ux-writer 14/12, chờ Huy/PO chốt. */
  const onbCase = query.get("onb")
  const [linkNote, setLinkNote] = useState<string | null>(null)
  const LINK_PURPOSE: Record<string, string> = { "Nạp / Rút": "nạp hoặc rút tiền", "Chuyển tiền": "chuyển tiền", "Nhận": "nhận tiền" }
  const needLink = <T extends { label: string; onPress: () => void }>(action: T): T => onbCase === "l2-unlinked" && LINK_PURPOSE[action.label] ? { ...action, onPress: () => setLinkNote(LINK_PURPOSE[action.label]) } : action
  const [soonNote, setSoonNote] = useState(false)
  const [trustOpen, setTrustOpen] = useState(false)
  const [earnSheet, setEarnSheet] = useState<"formula" | "timing" | null>(null)
  /* review TI-maintenance-wallet 12bb89a1 (Huy 03/12 "disable, click vào show dialog"): nút ví xám (locked) nhưng vẫn bấm được để báo bảo trì. */
  const blockMaintenance = <T extends { onPress: () => void }>(action: T): T => walletMaintenance ? { ...action, locked: true, onPress: () => setMaintenanceNote(true) } : action
  /* UI-16: nút trên thẻ đang bảo trì cũng khoá như ví bảo trì. */
  const blockCard = (id: string) => <T extends { onPress: () => void }>(action: T): T => cardMaint.includes(id) ? { ...action, locked: true, onPress: () => setMaintenanceNote(true) } : id === "vpoint" ? action /* ví bảo trì không khoá VPoint */ : blockMaintenance(action)
  useEffect(() => { const receive = (event: MessageEvent) => { if (event.origin !== location.origin) return; const lw = document.querySelector<HTMLElement>(".vh-wallet .lw"); const sheet = document.querySelector<HTMLElement>(".vh-sheet")
      /* user 2026-11-25 "hoặc là sheet phải có gì đó": ví bay vào thì sheet lùi xuống, ví đáp xong sheet trượt lên — ví không bao giờ đè lên sheet */
      if (event.data?.type === "vsp-wallet-hide" && lw) { lw.style.visibility = "hidden"; sheet?.animate([{ transform: "none", opacity: 1 }, { transform: "translateY(64px)", opacity: 0 }], { duration: 260, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" }) } if (event.data?.type === "vsp-wallet-activated") { setLiveActivated(true); if (lw && lw.style.visibility === "hidden") { lw.style.visibility = ""; lw.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: "ease-out" }); sheet?.getAnimations().forEach(x => x.cancel()); sheet?.animate([{ transform: "translateY(64px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" }) } } }; window.addEventListener("message", receive); return () => window.removeEventListener("message", receive) }, [])
  const isV15=query.get("homeUI")==="v15"
  /* user 2026-11-25 màn Tiện ích sáng cho GreenSM: ?brand=gsm (token + ví kính trong), ?vpoint=0 bỏ VPoint */
  /* user 2026-11-26 "ko switch dc brand": follow the brand applied on <html data-brand> (Engine's brand switch changes it live,
     without reloading), not only ?brand at load. GreenSM has no VPoint. */
  const appliedGsm=useSyncExternalStore(subscribeHtmlBrand,()=>document.documentElement.dataset.brand==="gsm",()=>false)
  const earnIcon=useEarnServiceIcon()
  /* BrandSync puts ?brand on <html> at load, so the applied brand alone decides (a stale ?brand=gsm must not win after switching back). */
  const gsmTheme=appliedGsm
  const [notificationUnread, setNotificationUnread] = useState(0)
  useEffect(() => { const sync = () => setNotificationUnread(unreadCount()); sync(); NOTIFICATION_EVENTS.forEach(event => window.addEventListener(event, sync)); window.addEventListener("storage", sync); return () => { NOTIFICATION_EVENTS.forEach(event => window.removeEventListener(event, sync)); window.removeEventListener("storage", sync) } }, [])
  /* Huy 10/12 "hide Vpoint ở tất cả mọi nơi trên ví của tôi": ẩn VPoint mặc định (thẻ trong Ví của tôi, thẻ ở Tiện ích, Đổi voucher, tab VPoint lịch sử); ?vpoint=1 hiện lại để so sánh. */
  const noVpoint=query.get("vpoint")!=="1"||gsmTheme
  /* ?persona=driver (GSM): tài xế không có Quét QR trên thanh dưới; khách GSM giữ (Trâm 08/12 a40b4390). */
  const gsmDriver=gsmTheme&&query.get("persona")==="driver"
  /* user 2026-11-25 case Tiện ích: ?rem=0 không reminder · ?acts=1..4 số action · ?wn=0..6 số widget (0 = card 5 giao dịch gần nhất) */
  const widgetCount=query.has("wn")?Math.max(0,Math.min(6,Number(query.get("wn"))||0)):undefined
  /* user 14/12 "ko có dịch vụ nào hiện history ẩn history button phía trên" + Teams PO 12/12 "Không hiển thị Giao dịch gần đây" (khi có dịch vụ):
     VinClub không có dịch vụ → khối Giao dịch gần đây (như GSM) và không nút Lịch sử trên header; có dịch vụ → giữ nút Lịch sử, không khối giao dịch. */
  /* Huy 10/12 "31/12 thêm history · 15/1 thêm vào tiện ích": mốc 31/12 (mặc định) Tiện ích = Giao dịch gần đây thay 2 ô dịch vụ; ?timeline=1501 = có ô Hóa đơn & điện thoại / Bảo hiểm. */
  const noServices=!gsmTheme&&(servicesCount===0||tilesCase==="0"||widgetCount===0||(svcOff.includes("bill")&&svcOff.includes("ins")&&(servicesCount??2)<=2))
  const recentOnly=gsmTheme||query.get("sheet")==="recent"||widgetCount===0||(query.get("timeline")!=="1501"&&servicesCount===undefined)||noServices
  const noReminder=query.get("rem")==="0"
  /* Teams "[Tiện ích Vinclub] Home ví" (17/11, scenario 2): có hóa đơn đã lưu nhưng không kiểm tra tự động được. ?bill=unchecked
     user 01/12: thể hiện ngay trên ô Hóa đơn bằng tờ hóa đơn đang in (animation) + "Kiểm tra <nhà cung cấp>", bỏ thẻ gợi ý trong slider. */
  const billUnchecked=query.get("bill")==="unchecked"
  /* user 09/12: ô dịch vụ có mô tả theo trạng thái; ?tile=v1 = bản cũ (nút +, ẩn mô tả) để so sánh; ?bill=saved = có hóa đơn đã lưu, chưa đến hạn. */
  const legacyTiles=query.get("tile")==="v1", billSaved=query.get("bill")==="saved"
  /* user 2026-11-25 "thêm bar ON/OFF: Home, QR scan, Profile" — ?nav=1 */
  const navBar=query.get("nav")==="1"
  const actCount=query.has("acts")?Math.max(1,Math.min(4,Number(query.get("acts"))||1)):4
  /* bug 2026-11-25 (ít widget / không reminder → lộ nền đen dưới sheet): sheet luôn kéo tới đáy khung cuộn */
  useEffect(() => { const fit = () => { const sheet = document.querySelector<HTMLElement>(".vh-sheet"), scroll = document.querySelector<HTMLElement>(".vh-scroll"); if (!sheet || !scroll) return; sheet.style.minHeight = ""; const gap = scroll.getBoundingClientRect().bottom - sheet.getBoundingClientRect().bottom; if (gap > 0) sheet.style.minHeight = `${sheet.getBoundingClientRect().height + gap}px` }; const t = [0, 300, 1200, 3000].map(ms => window.setTimeout(fit, ms)); window.addEventListener("resize", fit); return () => { t.forEach(window.clearTimeout); window.removeEventListener("resize", fit) } }, [widgetCount, actCount, noReminder, recentOnly, query.toString() /* user 14/12 bug: đổi cấu hình trên bảng Engine (thẻ, dịch vụ, onboarding) → đo lại, sheet không hở đáy sau thanh tab */])
  const noHistory=query.get("history")==="0"
  /* Huy 11/12 "bỏ cái này": không còn sheet "Sẵn sàng mở ví VinPay" (S03) — Kích hoạt ngay đi thẳng vào màn Kích hoạt ví VinPay (như bấm Đồng ý trước đây). starting = cảnh màn chào dừng tới khi lớp kích hoạt phủ lên. */
  const [starting,setStarting]=useState(false)
  /* Wallet iteration (opt-in, see /vinclub-home/wallet-iteration): simple flat wallet + X-style deck. Absent = current wallet. */
  /* The two chosen options (1 · Sáng, 2 · Tối) can be switched live by the host (Design Engine → Home → here). */
  const [designPick,setDesignPick]=useState<"pearl"|"noir"|null>(null)
  const designAsked=designPick??query.get("walletDesign")??""
  const walletDesign=isV15&&["noir","pearl"].includes(designAsked)?designAsked:""
  useEffect(()=>{const on=(event:MessageEvent)=>{if(event.origin===window.location.origin&&event.data?.type==="vinclub:wallet-design"&&(event.data.design==="pearl"||event.data.design==="noir"))setDesignPick(event.data.design)};window.addEventListener("message",on);return()=>window.removeEventListener("message",on)},[])
  const [utilityReady,setUtilityReady]=useState(false)
  useEffect(()=>setUtilityReady(true),[])
  const membershipTier=resolveMembershipTier(query.get("tier"))
  const stackMode = query.get("stack") || DEFAULT_PREVIEW_STACK
  /* Lịch sử in VinClub Tiện ích: native money + VPoint history (the core F22 flow isn't available in the embed). */
  const [historyOpen, setHistoryOpen] = useState<"all" | "money" | "vpoint" | null>(null)
  const [headerId, setHeaderId] = useState(() => HEADERS.find(item => item.id === query.get("header"))?.id ?? DEFAULT_HEADER)
  const [host, setHost] = useState(() => { const selected = query.get("host") ?? "vinclub"; return PARTNERS.has(selected) ? selected : "" })
  const setParam = (key: string, id: string) => {
    if (isFlowPreview()) return
    const url = new URL(window.location.href)
    if (id) url.searchParams.set(key, id); else url.searchParams.delete(key)
    window.history.replaceState(null, "", url)
  }
  const [mode, setMode] = useState(() => query.get("mode") === "dark" ? "dark" : "light")
  const preset = HEADERS.find(item => item.id === headerId) ?? HEADERS.find(item => item.id === DEFAULT_HEADER)!
  const { visual, material } = preset
  const viewMode = mode
  const brand = host || preset.brand
  const card = host && !NEUTRAL_CARDS.has(preset.card) ? "platinum" : preset.card
  const tone = host ? "" : preset.tone
  const background = host ? preset.background || "glow" : preset.background
  const activeSkin = query.get("skin") || "";
  const cloneWallet = query.get("wallet") === "figma" && query.get("hostTab") === "1"
  const walletShape = ""
  const brandColor = BRANDS.find(item => item.id === brand)?.color
  const walletColor = brandColor ? readableBrand(brandColor) : brandColor
  const hostLabel = host ? BRANDS.find(item => item.id === host)?.label : undefined
  const toneColor = TONES.find(item => item.id === (host === "vinclub" ? "champagne" : tone))?.color
  const iconAccent = WHITE_ACCENT.has(host) ? "var(--vsp-colors-foregroundWhite)" : host && brandColor ? brightAccent(brandColor) : tone && ["ice", "mint", "rose", "lavender"].includes(tone) && toneColor ? brightAccent(toneColor) : "var(--vp-color-component-wallet-brand-icon-gold)"
  const [occasion, setOccasion] = useState(() => OCCASIONS.some(item => item.id === query.get("bg")) ? query.get("bg")! : "")
  const [userPhoto, setUserPhoto] = useState("")
  const photoInput = useRef<HTMLInputElement>(null)
  const pickOccasion = (id: string) => { setOccasion(id); setParam("bg", id) }
  const occasionImage = homeBackgroundImage(occasion, userPhoto)
  const photoBackdrop = occasionImage ? <div className="vh-occasion" aria-hidden style={{ backgroundImage: `url("${occasionImage}")` }} /> : null
  const unifiedHeader = !host || host === "vinclub"
  /* ?tint=blue: VinClub Tiện ích dùng navy VinClub (#111d35) cho nền và icon, giữ nguyên ví */ /* dls-allow: hex-color — artwork: comment naming the VinClub navy art colour */
  const blueTint = host === "vinclub" && ["blue", "green"].includes(query.get("tint") ?? "")
  /* ?scrollTo=services: open with the service section at the top (service layout study previews). */
  useEffect(() => { if (query.get("scrollTo") !== "services") return; let runs = 0; const timer = setInterval(() => { const section = document.querySelector<HTMLElement>(".vh-services"), scroller = document.querySelector<HTMLElement>(".vh-scroll"); if (section && scroller) scroller.scrollTop = section.getBoundingClientRect().top + scroller.scrollTop - 12; if (++runs >= 12) clearInterval(timer) }, 500); return () => clearInterval(timer) }, [query])
  const shader = (frozen: boolean) => background ? <ShaderBackdrop green={query.get("tint") === "green"} vpoint={!frozen && walletCard === "vpoint"} navy={blueTint} unified={unifiedHeader} frozen={frozen} key={background + visual + viewMode + host + frozen + blueTint + (query.get("palette") ?? "")} dark={viewMode === "dark"} strong={blueTint || (!unifiedHeader && ESPRESSO_LOOK.has(headerId) && viewMode === "dark")} cream={!unifiedHeader && ESPRESSO_LOOK.has(headerId) && !host && viewMode === "dark"} kind={background} color={unifiedHeader ? (query.get("palette") === "luxe" ? "#2a1e12" : query.get("palette") === "gold" ? "#6b4a22" : blueTint ? "#111d35" : VSMART_HEADER_GOLD) : toneColor || brandColor || "#8a5a3c"} /> : null /* dls-allow: hex-color — artwork: shader header colour (fed to shader colour math) */
  const [activeTab, setActiveTab] = useState(TABS[0].title)
  const flowAccent = accentOnWhite(host && brandColor ? brandColor : dlsColors["vp-light"]["color-component-wallet-brand-flow-gold"]).slice(1)
  const vinclubApproach = "stack"
  const [flowId, setFlowId] = useState("F01-S02")
  const [activationRoute, setActivationRoute] = useState(ACTIVATION_STEPS[0].route)
  const [activationChoice, setActivationChoice] = useState(ACTIVATION_STEPS[0].route)
  const activationFrame = useRef<HTMLIFrameElement>(null)
  const [activationReplay, setActivationReplay] = useState(0)
  // Both SSR and hydration emit a root-relative iframe src. The origin only parses the catalog route.
  const activationUrl = new URL(activationRoute, "https://wallet.invalid")
  for (const [key, value] of Object.entries({ embedded: "1", wallet: "1", hostCanvas: "sumeria", from: "h4", theme: viewMode, brand: host === "duhat" || host === "vinclub" ? "vsp" : host || "vsp", accent: flowAccent })) activationUrl.searchParams.set(key, value)
  const isMiniApp = query.get("miniApp") === "vinpay"
  const embeddedWallet = isMiniApp || query.get("embedded") === "1";
  const [miniFlowOpen, setMiniFlowOpen] = useState(false)
  const [transferBalances, setTransferBalances] = useState({ wallet: 0, earn: 0 })
  const [flowWarm,setFlowWarm]=useState(false)
  useEffect(()=>{const t=window.setTimeout(()=>setFlowWarm(true),2500),off=window.setTimeout(()=>setFlowWarm(false),45000);
    /* trang tải ngầm không được gửi tin cho Tiện ích (đóng luồng, đổi màu status bar…) */
    const mute=(event:MessageEvent)=>{if([...document.querySelectorAll<HTMLIFrameElement>(".vh-flow-warm iframe")].some(f=>f.contentWindow===event.source))event.stopImmediatePropagation()};window.addEventListener("message",mute,true);
    return()=>{clearTimeout(t);clearTimeout(off);window.removeEventListener("message",mute,true)}},[])
  const [transferReady,setTransferReady]=useState(false),[transferClosing,setTransferClosing]=useState<false|"back"|"done">(false)
  const transferCloseTimer=useRef<ReturnType<typeof setTimeout>|null>(null)
  useEffect(()=>()=>{if(transferCloseTimer.current)clearTimeout(transferCloseTimer.current)},[])
  const overlayOpenRef = useRef(false)
  const [pocketW, setPocketW] = useState(346)
  const [pocketH, setPocketH] = useState(98)
  const pocketObserver = useRef<ResizeObserver | null>(null)
  /* Callback ref: chỉ gắn 1 observer cho túi ví, không tạo lại mỗi lần render */
  const pocketRef = useCallback((el: HTMLDivElement | null) => {
    pocketObserver.current?.disconnect()
    if (!el) return
    pocketObserver.current = new ResizeObserver(([entry]) => {setPocketW(Math.round(entry.contentRect.width) || 346);setPocketH(Math.round(entry.contentRect.height) || 98)})
    pocketObserver.current.observe(el)
  }, [])
  /* Tell an embedding host (VinClub Home · Tiện ích) when a full-screen flow is open, so it can hide its own tab bar. */
  useEffect(() => {
    if (window.parent === window) return
    window.parent.postMessage({ type: "vinpay:flow", open: miniFlowOpen || ((isV15 || stackMode === "32") && stackOpen) || overlayOpenRef.current || historyOpen !== null }, window.location.origin)
  }, [miniFlowOpen, stackOpen, stackMode, historyOpen])
  const [coreView, setCoreView] = useState<"flow" | "account" | "earn" | "earnIntro" | "bills" | "transfer" | "insurance" | "loan" | "vpoint" | "voucher">("flow")
  /* Tiện ích › VPoint flows (/core-wallet/vpoint): Nạp · Chuyển · Lịch sử · Điều khoản · Cách tích · Chính sách. */
  const [vpointFlow, setVpointFlow] = useState<VPointFlow>("topup")
  const showVPoint = (flow: VPointFlow) => { setVpointFlow(flow); setCoreView("vpoint"); setMiniFlowOpen(true) }
  /* Tiện ích › VPoint › Đổi ưu đãi (/core-wallet/voucher): explore, redeem, Voucher của tôi. */
  const showVoucher = () => { setCoreView("voucher"); setMiniFlowOpen(true) }
  /* The "Điều khoản VPoint vừa được cập nhật" banner stays hidden once dismissed or read (until the next terms change). */
  const [vpointTermsSeen, setVpointTermsSeen] = useState(false)
  useEffect(() => { if (isFlowPreview()) return; try { setVpointTermsSeen(localStorage.getItem(VPOINT_TERMS_KEY) === "1") } catch {} }, [])
  const dismissVpointTerms = () => { setVpointTermsSeen(true); if(isFlowPreview())return; try { localStorage.setItem(VPOINT_TERMS_KEY, "1") } catch {} }
  /* Opened from a Home deep link (?flow / ?view): closing returns to the host's Home, not to Tiện ích. */
  const deepLinkEntry = useRef(false)
  const closeCore = (done?: unknown) => {
    const finish=()=>{setMiniFlowOpen(false);setVasPath("/vas/home");setActiveTab(TABS[0].title);setTransferReady(false);setTransferClosing(false);transferCloseTimer.current=null;if(deepLinkEntry.current&&window.parent!==window){deepLinkEntry.current=false;window.parent.postMessage({type:"mini-app:close"},window.location.origin)}}
    /* Giới thiệu Sinh lời GSM: mờ dần 220ms rồi đóng; các phần ví chạy ngược về (effect earnExit) */
    if(coreView==="earnIntro"&&earnIntroSection.current&&!matchMedia("(prefers-reduced-motion: reduce)").matches){{const back=earnExit.current;earnExit.current=[];back.forEach(a=>{a.updatePlaybackRate(1.25);a.reverse();a.finished.then(()=>a.cancel(),()=>{})})}earnIntroSection.current.animate([{opacity:1},{opacity:0}],{duration:220,easing:"cubic-bezier(.4,0,1,1)",fill:"forwards"}).finished.then(a=>{finish();requestAnimationFrame(()=>a.cancel())},()=>finish());return}
    if(coreView!=="transfer"||matchMedia("(prefers-reduced-motion: reduce)").matches){finish();return}
    if(transferCloseTimer.current)return
    setTransferClosing(done===true?"done":"back");transferCloseTimer.current=setTimeout(finish,done===true?360:420)
  }
  /* Transfer opens the conversational recipient-first journey. */
  const [devNote, setDevNote] = useState(0)
  /* Thẻ đang ở trước trong ví (Tiện ích): Số dư hoặc VPoint. ?card=vpoint mở thẳng VPoint. */
  const [walletCard, setWalletCard] = useState<"balance" | "vpoint" | "earn">("balance")
  const [deck, setDeck] = useState<{ id: DeckId; origin: DOMRect } | null>(null)
  // ?deck=earn|balance|vpoint mở thẳng deck thẻ (user 27/11 xem 4 hạng Sinh lời cạnh nhau bằng iframe)
  useEffect(() => { const d = new URLSearchParams(window.location.search).get("deck"); if (d === "earn" || d === "balance" || d === "vpoint") { const t = window.setTimeout(() => setDeck({ id: (d === "vpoint" && noVpoint ? "balance" : d) as DeckId, origin: new DOMRect(16, 120, window.innerWidth - 32, 200) }), 600); return () => window.clearTimeout(t) } }, [])
  useEffect(() => { if (walletDesign) warmWalletDeck() }, [walletDesign])
  /* Host status bar ink: light on the dark wallet, dark while the (light) wallet screen is open. */
  /* A core flow on a dark surface (QR camera) asks for a light status bar; the host VinClub draws it. */
  const [flowStatusLight, setFlowStatusLight] = useState(false)
  useEffect(() => { if (!miniFlowOpen) setFlowStatusLight(false) }, [miniFlowOpen])
  /* Status bar template (one rule for every Tiện ích screen): the bar is transparent and its ink follows the surface under it:
     white ink on dark (dark wallet, Ví của bạn), black ink on light (Lịch sử, light flows). A flow frame reports its own ink. */
  useEffect(() => { if ((walletDesign || flowStatusLight) && window.parent !== window) window.parent.postMessage({ type: "vinclub:status-ink", light: miniFlowOpen ? flowStatusLight : historyOpen ? false : walletDesign === "noir" }, window.location.origin) }, [walletDesign, historyOpen, miniFlowOpen, flowStatusLight])
  /* Wallet iteration tuning: ?tune=<json> for the first paint, then live updates posted by the iteration page. */
  /* Seed the tune on the first render (server HTML included) so the wallet is in the page from the first paint
     instead of popping in after hydration and pushing everything below it down. */
  const [walletTune, setWalletTune] = useState<WalletTune | null>(() => {
    if (!walletDesign) return null
    const base = WALLET_TUNE_DEFAULTS[walletDesign as "noir" | "pearl"]
    try { const raw = query.get("tune"); if (raw) return { ...base, ...JSON.parse(raw) } } catch {}
    return base
  })
  /* Scene backgrounds may need the old wallet photo loaded first, so resolve them asynchronously. */
  const [scenePage, setScenePage] = useState("")
  useEffect(() => { let live = true; setScenePage(""); /* "card-tint": a light page generated from the main card's colour (silver card → pale silver, sapphire → pale sapphire). */ if ((walletTune?.scene as string) === "card-tint") { const sapphire = walletTune?.layout === "colors-bottom" || walletTune?.layout === "colors" || walletTune?.layout === "cards"; const [hi, mid, lo] = sapphire ? ["var(--vp-color-component-wallet-sapphire-scene-highlight)", "var(--vp-color-component-wallet-sapphire-scene-body)", "var(--vp-color-component-wallet-sapphire-scene-base)"] : ["var(--vp-color-component-wallet-silver-scene-highlight)", "var(--vp-color-component-wallet-silver-scene-body)", "var(--vp-color-component-wallet-silver-scene-base)"]; setScenePage(`radial-gradient(120% 60% at 15% 0%, ${hi} 0%, transparent 60%), radial-gradient(90% 50% at 100% 30%, var(--vp-color-component-wallet-scene-soft-highlight) 0%, transparent 55%), linear-gradient(170deg, ${mid} 0%, ${lo} 55%, ${mid} 100%)`); return () => { live = false } } /* "gold-image": Codex image_gen champagne silk matched to the gold card (docs/imagegen/champagne-background-gen-v4.md). */ if ((walletTune?.scene as string) === "gold-image") { setScenePage(`url("/vinclub-materials/option2/champagne-background-gen-v4.webp") center top/cover no-repeat`); return () => { live = false } } if (walletTune?.scheme && walletTune.scene) void sceneBackgroundAsync(gsmTheme && walletTune.scheme.startsWith("d") ? "gsmd" : walletTune.scheme, walletTune.scene).then(v => { if (live) setScenePage(v) }); return () => { live = false } }, [walletTune?.scheme, walletTune?.scene, walletTune?.layout, gsmTheme])
  useEffect(() => {
    if (!walletDesign) return
    const base = WALLET_TUNE_DEFAULTS[walletDesign as "noir" | "pearl"]
    let initial = base
    try { const raw = query.get("tune"); if (raw) initial = { ...base, ...JSON.parse(raw) } } catch {}
    setWalletTune(initial)
    const receive = (event: MessageEvent) => { if (event.origin !== window.location.origin || event.data?.type !== "wallet-tune") return; setWalletTune({ ...base, ...event.data.tune }) }
    window.addEventListener("message", receive)
    /* Tell the iteration page we can take live tune updates (anything it posted before this was lost). */
    if (window.parent !== window) window.parent.postMessage({ type: "wallet-tune-ready" }, window.location.origin)
    return () => window.removeEventListener("message", receive)
  }, [walletDesign, query])
  const [vpointHelp,setVpointHelp]=useState<"guide"|"places"|null>(null)
  useEffect(() => { if (new URLSearchParams(window.location.search).get("card") === "vpoint") setWalletCard("vpoint") }, [])
  /* Swap (same motion as before): the picked card rises out of the stack from its rear tab to a peak above the wallet
     while Sinh lời and the old front card sink into the pocket (340ms), then drops in front into the slot while the
     old front card goes to the rear tab (380ms). The rising card is a copy styled like the "Ví của bạn" card (full skin,
     rounded corners, footer) drawn IN FRONT of the stack, so it is never cut. It starts as the 28px strip the tab shows
     and its bottom edge stays above the sinking Sinh lời tab the whole way (8→72 vs 8→76), so it never overlaps either.
     At the peak nothing touches it; it then drops under the pocket and hands over to the real card (140ms fade). */
  type FlightBox = { left: number; top: number; width: number; height: number }
  type Flight = { id: "balance" | "vpoint" | "earn"; label: string; value: string; note: string; from: FlightBox; peak: FlightBox; slot: FlightBox }
  const [flight, setFlight] = useState<Flight | null>(null)
  const [flying, setFlying] = useState<"balance" | "vpoint" | "earn" | null>(null)
  const [lift, setLift] = useState<"balance" | "vpoint" | "earn" | null>(null)
  const flightRef = useRef<HTMLDivElement>(null)
  const swapTimers = useRef<number[]>([])
  const cardPositions = useRef<Map<HTMLElement,DOMRect>|null>(null)
  const cardAnimations = useRef<Animation[]>([])
  useEffect(() => () => swapTimers.current.forEach(clearTimeout), [])
  useEffect(()=>()=>cardAnimations.current.forEach(animation=>animation.cancel()),[])
  const pickCard = (id: "balance" | "vpoint" | "earn", sheetCard: HTMLElement) => {
    swapTimers.current.forEach(clearTimeout); swapTimers.current = []
    const wallet = document.querySelector<HTMLElement>(".vh-wallet")
    const cards = wallet?.querySelector<HTMLElement>(".vh-cards")
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setStackOpen(false)
    if (id === walletCard && !flight) return
    if(isV15&&cards){
      // Read the current visual positions before cancelling an interrupted swap.
      cardPositions.current=still?null:new Map(Array.from(cards.querySelectorAll<HTMLElement>(".vh-card")).map(card=>[card,card.getBoundingClientRect()]))
      cardAnimations.current.forEach(animation=>animation.cancel())
      cardAnimations.current=[]
      setFlight(null);setFlying(null);setLift(null);setWalletCard(id)
      return
    }
    if (!wallet || !cards || still) { setFlight(null); setFlying(null); setLift(null); setWalletCard(id); return }
    const w = wallet.getBoundingClientRect(), c = cards.getBoundingClientRect()
    const x = c.left - w.left, y = c.top - w.top
    /* Legacy flight geometry is kept for other previews; V15 selects full-ratio cards directly. */
    const source=sheetCard.getBoundingClientRect();
    const from = isV15 ? {left:source.left-w.left,top:source.top-w.top,width:source.width,height:source.height} : { left: x + 27, top: y - 20, width: c.width - 54, height: v15Runtime.walletFlight.peekHeight }
    const peak = { left: x + 11, top: y - 80, width: c.width - 22, height: isV15?(c.width-22)/1.586:v15Runtime.walletFlight.peakHeight }
    const slot = isV15?{left:x+6,top:y+88,width:c.width-12,height:(c.width-12)/1.586}:{ left: x + 11, top: y + 36, width: c.width - 22, height: v15Runtime.walletFlight.slotHeight }
    const text = (sel: string) => sheetCard.querySelector(sel)?.textContent ?? ""
    setFlight({ id, label: text("span:not(.vh-card-logo)"), value: text("strong"), note: text("small"), from, peak, slot })
    setFlying(id)
    setLift(id)
  }
  useLayoutEffect(()=>{
    const previous=cardPositions.current
    cardPositions.current=null
    if(!isV15||!previous)return
    // The cards keep their real materials and dimensions. Only compositor properties move.
    const targets=Array.from(previous,([card,from])=>({card,from,to:card.getBoundingClientRect()}))
    cardAnimations.current=targets.map(({card,from,to})=>{
      const x=from.left-to.left,y=from.top-to.top,sx=from.width/to.width,sy=from.height/to.height
      const selected=card.classList.contains(`vh-card-${walletCard}`)
      const frames:Keyframe[]=[{translate:`${x}px ${y}px`,scale:`${sx} ${sy}`,transformOrigin:"top left"}]
      if(selected)frames.push({translate:`${x*.42}px ${y*.42-18}px`,scale:`${1+(sx-1)*.42} ${1+(sy-1)*.42}`,transformOrigin:"top left",offset:.52})
      frames.push({translate:"0px 0px",scale:"1 1",transformOrigin:"top left"})
      return card.animate(frames,{duration:selected?440:360,easing:"cubic-bezier(.22,.8,.22,1)"})
    })
    const sheet=document.querySelector<HTMLElement>(".vh-sheet")
    if(sheet)cardAnimations.current.push(sheet.animate([{opacity:.65,translate:"0 6px"},{opacity:1,translate:"0 0"}],{duration:200,easing:"cubic-bezier(.2,.7,.2,1)"}))
  },[walletCard,isV15])
  useLayoutEffect(() => {
    const el = flightRef.current
    if (!flight || !el) return
    const motion=v15Runtime.walletFlight;
    const ease = motion.ease
    const T1 = motion.riseDuration, T2 = motion.fallDuration, total = T1 + T2, o = T1 / total
    const box = (b: FlightBox) => ({ left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` })
    const shadow=motion.shadow,flat=motion.flat
    const run = (target: Element | null, a: Keyframe, b: Keyframe, z: Keyframe) => target?.animate([{ ...a, easing: ease }, { ...b, offset: o, easing: ease }, z], { duration: total, fill: "forwards" })
    const anims = [
      run(el, { ...box(flight.from), ...motion.fromStyle,boxShadow:flat }, { ...box(flight.peak), ...motion.peakStyle,boxShadow:shadow }, { ...box(flight.slot), ...motion.slotStyle,boxShadow:flat }),
      run(el.querySelector("span"), motion.labelFrames[0],motion.labelFrames[1],motion.labelFrames[2]),
      run(el.querySelector("strong"), motion.valueFrames[0],motion.valueFrames[1],motion.valueFrames[2]),
      run(el.querySelector("small"), { opacity: 0 }, { opacity: .7 }, { opacity: 0 }),
    ]
    const layer = el.parentElement!
    layer.dataset.phase = "up"
    swapTimers.current.push(window.setTimeout(() => { layer.dataset.phase = "down"; setLift(null); setWalletCard(flight.id) }, T1))
    swapTimers.current.push(window.setTimeout(() => { setFlying(null); el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: motion.handoffDuration, easing: ease, fill: "forwards" }) }, total))
    swapTimers.current.push(window.setTimeout(() => setFlight(null), total + motion.handoffDuration))
    return () => anims.forEach(a => a?.cancel())
  }, [flight])
  useEffect(() => { if (!devNote) return; const t = window.setTimeout(() => setDevNote(0), 2200); return () => window.clearTimeout(t) }, [devNote])
  /* Ví trong VinClub giữ các flow Nạp / Rút và Chuyển tiền; các lối vào chưa dựng vẫn báo đang phát triển. */
  const lockEntry = (event: React.MouseEvent) => {
    if (host !== "vinclub" || query.get("embedded") !== "1") return
    const el = (event.target as Element).closest("button, a, [role=button], [role=tab]")
    if (!el) return
    if (el.closest(".vh-gsm-header,.vh-utility-back")) return
    if (isV15 && el.closest(".vh-all-cards")) return
    if(isV15&&el.closest('.vh-actions,.vh-services,.vu-widgets,.vh-mini-flow[data-core-view="bills"]'))return
    if (el.closest(".vh-wallet-sheet,.wd-root,.wd-benefits-sheet,.ets,.lw,.lw-reminders,.uw,.sb,.sq-grid,.bx,.bt,.g4-grid,.fw-grid,.fw-services,.lw-home-source,.lw-home-slider,.pr-sec,.eco-row") || el.matches("button[aria-pressed]") || el.closest(".vh-cards") || el.closest(".vh-host-tab-history") || el.closest(".vh-history,.vh-recent")) return
    /* Local VPoint education is available inside the embedded prototype. */
    if(el.closest(".vp-payment-guide,.vp-payment-hint"))return
    if(walletCard==="vpoint"&&el.closest(".vh-actions")&&/Thanh toán|Đổi ưu đãi/.test(el.textContent??""))return
    if(walletCard==="vpoint"&&el.closest(".vh-promo"))return
    /* Nạp / Rút và Chuyển tiền mở flow thật trong prototype. */
    if (/^\s*(Nạp\s*\/\s*Rút|Chuyển tiền)\s*$/.test(el.textContent ?? "")) return
    event.preventDefault(); event.stopPropagation(); setDevNote(Date.now())
  }
  /* QR (F10) opens the core-wallet QR journey (Figma [Handoff] QR), not the bills scan entry. */
  const showFlow = (id: string) => { if (/^F06-/.test(id)) { setTransferReady(false);setTransferClosing(false);cancelAnimationFrame(openingCountFrame.current); setCountUp(null); setTransferBalances({wallet:fresh ? 0 : balance,earn:earnOn ? earnAmount : 0}); setCoreView("transfer"); setFlowId(id); setMiniFlowOpen(true); return } if (!isV15 && /^F13-/.test(id)) { setDevNote(Date.now()); return } setCoreView("flow"); setFlowId(id); setMiniFlowOpen(true) }
  const [earnPath, setEarnPath] = useState<"dashboard" | "intro" | "deposit" | "withdraw" | "settings" | "history">("dashboard")
  const showEarn = (path: "dashboard" | "intro" | "deposit" | "withdraw" | "settings" | "history" = "dashboard") => {
    /* user 30/11 "prototype sinh lời smooth": không mở dashboard cũ — chưa bật → luồng đăng ký; đã bật → thẻ Sinh lời trong Ví của tôi */
    if (path === "dashboard") { if (!earnOn) path = "intro"; else { setDeck({ id: "earn", origin: new DOMRect(16, 120, window.innerWidth - 32, 200) }); return } }
    /* Huy 15/12 "cần cái thẻ kết nối với lại cái onboarding bên trong": GSM mở Giới thiệu Sinh lời → gửi vị trí thẻ Sinh lời trên ví (?peek=x,y,w,bo góc);
       màn Giới thiệu vẽ thẻ đúng chỗ đó trên cùng nền ví, chỉ sheet trượt lên → thẻ như đứng yên, phần còn lại của ví đổi thành sheet. */
    const earnCard = false /* Huy 15/12 "vào page kích hoạt đơn giản thôi": không giữ thẻ / trượt ví, mở trang như flow thường */ && gsmTheme && path === "intro" ? document.querySelector<HTMLElement>(".lw .lw-card[data-kind=earn]") : null, r = earnCard?.getBoundingClientRect()
    setEarnPeek(r && r.width > 0 ? `&peek=${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)},${parseFloat(getComputedStyle(earnCard!).borderTopLeftRadius) || 0},${Math.round(r.height)}` : "")
    /* Huy 15/12 "animation giữa 2 page ko ok", "loop đến khi hoàn hảo": bấm là ví chuyển cảnh ngay (không chờ trang tải) — mọi thứ trừ thẻ Sinh lời
       (thẻ ví, túi, nút, các khối dưới, chữ VINPAY + icon header) trượt xuống, mờ đi; nền Aurora + thẻ Sinh lời đứng yên. Trang Giới thiệu vẽ đè đúng khung đó
       (cùng nền, thẻ cùng chỗ/cỡ) rồi chữ thẻ hiện + sheet trượt lên. Đóng → các phần chạy ngược về. */
    if (earnCard && r && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stop = earnCard.closest(".vh-phone") ?? document.body, out: Element[] = []
      for (let el: Element = earnCard; el.parentElement && el !== stop; el = el.parentElement) for (const sib of el.parentElement.children) if (sib !== el && !sib.matches("[class*=aurora],[class*=shader],[class*=backdrop],.vh-mini-flow,.vh-flow-warm,style,script")) out.push(sib)
      out.push(...document.querySelectorAll(".vh-gsm-header-logo, .vh-gsm-header [aria-label='Ẩn số dư'], .vh-gsm-header [aria-label^='Thông báo']"))
      earnExit.current.forEach(a => a.cancel())
      earnExit.current = [
        ...out.filter(el => !el.contains(earnCard)).map(el => el.animate([{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "0 40px" }], { duration: 220, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" })),
        /* chữ trên thẻ Sinh lời của ví cũng mờ đi → thẻ trống một nhịp rồi chữ của Giới thiệu hiện vào, không chồng hai lớp chữ */
        ...[...earnCard.querySelectorAll(".lw-card-row")].map(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-in", fill: "forwards" })),
      ]
    }
    /* GSM Giới thiệu: dùng khung Giới thiệu đã tải sẵn (ẩn) → hiện ngay, không tải trang (dev tải mới mất 2–4s, lộ ví trống). Vị trí thẻ gửi qua postMessage. */
    if (earnCard && r && earnIntroFrame.current?.contentWindow && earnIntroReady.current) {
      /* chỉ hiện sau khi trang đã vẽ thẻ đúng chỗ (vsp:earn-peek-applied) — không thấy khung thẻ ở chỗ mặc định rồi nhảy; quá 300ms thì hiện luôn */
      const win = earnIntroFrame.current.contentWindow
      /* hiện lớp Giới thiệu khi ví đã dọn gần xong (≥180ms sau khi bấm) — không chồng hai màn lên nhau */
      const t0 = performance.now()
      let shown = false; const show = () => { if (shown) return; shown = true; window.removeEventListener("message", ack); window.setTimeout(() => { setEarnPath(path); setCoreView("earnIntro"); setMiniFlowOpen(true) }, Math.max(0, 180 - (performance.now() - t0))) }
      const ack = (e: MessageEvent) => { if (e.source === win && e.data?.type === "vsp:earn-peek-applied") show() }
      window.addEventListener("message", ack); window.setTimeout(show, 300)
      win.postMessage({ type: "vsp:earn-peek", peek: [Math.round(r.left), Math.round(r.top), Math.round(r.width), parseFloat(getComputedStyle(earnCard).borderTopLeftRadius) || 0, Math.round(r.height)] }, window.location.origin)
      return
    }
    setEarnPath(path); setCoreView("earn"); setMiniFlowOpen(true) }
  const [earnPeek, setEarnPeek] = useState("")
  const earnIntroFrame = useRef<HTMLIFrameElement>(null), earnIntroReady = useRef(false), earnIntroSection = useRef<HTMLElement>(null)
  /* mở: lớp Giới thiệu hiện dần 260ms đè lên ví đang trượt đi (thẻ Sinh lời cùng chỗ cả hai bên nên đứng yên) — Huy 15/12: màn này không bay sheet */
  useLayoutEffect(() => { if (miniFlowOpen && coreView === "earnIntro" && !matchMedia("(prefers-reduced-motion: reduce)").matches) earnIntroSection.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "cubic-bezier(.2,.8,.2,1)" }) }, [miniFlowOpen, coreView])
  const [earnIntroKey, setEarnIntroKey] = useState(0)
  /* khung Giới thiệu đã dùng (có thể đã sang bước Đăng ký) → đóng xong nạp lại trang Giới thiệu cho lần sau */
  useEffect(() => { if (miniFlowOpen || coreView !== "earnIntro") return; const t = window.setTimeout(() => { earnIntroReady.current = false; setEarnIntroKey(k => k + 1); setCoreView("flow") }, 450); return () => window.clearTimeout(t) }, [miniFlowOpen, coreView])
  useEffect(() => { const on = (e: MessageEvent) => { if (e.data?.type === "vsp:earn-intro-ready" && e.source === earnIntroFrame.current?.contentWindow) earnIntroReady.current = true }; window.addEventListener("message", on); return () => window.removeEventListener("message", on) }, [])
  const earnExit = useRef<Animation[]>([])
  /* đóng lớp Giới thiệu → các phần ví đã trượt đi chạy ngược về chỗ */
  useEffect(() => { if (miniFlowOpen || !earnExit.current.length) return; const list = earnExit.current; earnExit.current = []; list.forEach(a => { a.updatePlaybackRate(1.25); a.reverse(); a.finished.then(() => a.cancel(), () => {}) }) }, [miniFlowOpen])
  const [accountPath, setAccountPath] = useState("")
  const showAccount = () => { setAccountPath(""); setCoreView("account"); setMiniFlowOpen(true) }
  /* review 01/12 TI-active 2ecd728a "Thiếu gửi yêu cầu hỗ trợ": dòng Gửi yêu cầu hỗ trợ dưới nhóm Hóa đơn/Bảo hiểm → Liên hệ & hỗ trợ (/core-wallet/account/support). */
  const showSupport = () => { setAccountPath("/support"); setCoreView("account"); setMiniFlowOpen(true) }
  /* "Xem tất cả" ở khu Dịch vụ (hơn 6 dịch vụ) → trang Tất cả dịch vụ theo nhóm, cùng khung ví như Cài đặt. */
  const showAllServices = () => { setAccountPath("/core-wallet/services"); setCoreView("account"); setMiniFlowOpen(true) }
  const [paymentEntry, setPaymentEntry] = useState<"bills" | "qr">("bills")
  /* Trang VAS mở trong khung Hóa đơn: mặc định VAS Home; ô Hóa đơn chưa kiểm tra mở thẳng tờ hóa đơn đang kiểm tra. */
  const [vasPath, setVasPath] = useState("/vas/home")
  /* Tiện ích (đã kích hoạt) › Hóa đơn (comment PO v.thanhmt12 TI-active "research luồng thêm hóa đơn"): "Thêm hóa đơn" (widget
     trống / nút +) mở VAS Home với sheet "Thêm hóa đơn mới" (chọn loại hóa đơn → nhà cung cấp / nhập mã → tờ hóa đơn → Lưu),
     cùng bước CTA "Thêm hóa đơn mới" trong VAS; bấm hóa đơn đã có → VAS Home (danh sách Đã lưu). */
  const vasBillsEntry = (type?: string) => type ? "/vas/home" : "/vas/home?sheet=add-bill"
  /* PO v.thanhmt12 TI-active 03/12 (9413fab1): "Thêm hóa đơn" (nút + / widget trống) mở sheet "Chọn dịch vụ" (nhóm hóa đơn) ngay
     trên Tiện ích, không vào VAS Home rồi mới hiện sheet. Chọn loại → mở thẳng bước đầu của dịch vụ đó (cùng ServiceSwitchSheet VAS). */
  const [addBillOpen, setAddBillOpen] = useState(false)
  const openVas = (path: string) => { setVasPath(path); setPaymentEntry("bills"); setCoreView("bills"); setMiniFlowOpen(true) }
  const openBills = (type?: "electricity" | "water" | "internet") => { setBillService(type); if (type) openVas(vasBillsEntry(type)); else setAddBillOpen(true) }
  /* Cùng hành vi nút Kiểm tra ở VAS Home (card chưa kiểm tra → /vas/bill-detail?print=1&check=1); hóa đơn #2 SAVED_BILLS. */
  const checkBill = () => { setVasPath("/vas/bill-detail?id=2&print=1&check=1"); setPaymentEntry("bills"); setCoreView("bills"); setMiniFlowOpen(true) }
  const showScan = () => { setPaymentEntry("qr"); setBillService(undefined); setBillCustomer(""); setCoreView("bills"); setMiniFlowOpen(true) }
  /* Dashboard deep links: ?flow=F01-S02 opens a flow, ?view=earn|account|history opens a core view. */
  useEffect(() => {
    const flow = query.get("flow"), view = query.get("view")
    deepLinkEntry.current = Boolean(flow || view)
    if (flow) showFlow(flow)
    else if (view === "bills") {setVasPath("/vas/home?sheet=add-bill");setCoreView("bills");setMiniFlowOpen(true)} /* Home "Thêm hóa đơn để thanh toán · Thêm ngay" */
    else if (view === "earn") showEarn()
    else if (view === "earn-intro") showEarn("intro") /* GSM prototype: Kích hoạt Sinh lời lần đầu */
    else if (view === "account") showAccount()
    else if (view === "history") { setActiveTab("Lịch sử"); setCoreView("flow"); setFlowId("F22-S03"); setMiniFlowOpen(true) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!isMiniApp) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { if (miniFlowOpen) closeCore(); else window.parent.postMessage({ type: "mini-app:close" }, document.referrer ? new URL(document.referrer).origin : window.location.origin) } }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [isMiniApp, miniFlowOpen])
  const activeFlow = CORE_FLOWS.find(item => item.states.some(state => state.id === flowId)) ?? CORE_FLOWS.find(item => flowId.startsWith(`${item.id}-`)) /* state thêm ở _catalog (vd. F25-S19 Smart OTP) chưa có trong bản JSON */ ?? CORE_FLOWS[0]
  const [actions, setActions] = useState(3)
  const [reminders, setReminders] = useState(() => Math.max(0, Math.min(10, query.has("reminders") ? Number(query.get("reminders")) || 0 : 2)))
  /* VinClub host: 4 ô VinClub + 4 dịch vụ = 2 hàng (quyết định 2026-11-05: "2 dòng icon thôi"). Các host khác giữ 8 dịch vụ. */
  const [services, setServices] = useState(host === "vinclub" ? 4 : 8)
  const [billCustomer, setBillCustomer] = useState("")
  const [billService, setBillService] = useState<"electricity" | "water" | "internet" | undefined>()
  const [fresh, setFresh] = useState(() => query.get("state") === "new")
  const [earnSetting, setEarnOn] = useState(true)
  /* Preview scenarios affect the wallet and its widget together. */
  useEffect(() => {
    const preview = query.get("earn");
    if (preview === "0") setEarnOn(false);
    else if (preview === "empty") { setEarnOn(true); setEarnAmount(0); }
  }, [])
  const earnOn = earnSetting /* Huy 15/12 "cả 2 đều kích hoạt thì sao": Sinh lời độc lập với ví 0đ — bật Sinh lời trước rồi mới nạp vẫn giữ trạng thái đã bật */
  /* Ví mới (state=new) là user thật mới: Sinh lời bắt đầu 0đ, lịch sử chỉ gồm giao dịch user làm trong phiên (nạp lần đầu…) */
  const [newUser] = useState(() => query.get("state") === "new")
  const [ownTx, setOwnTx] = useState<HistoryListRow[]>([])
  useEffect(() => { if (newUser && query.get("earn") === "empty") setEarnAmount(0) }, []) /* Huy 15/12 "sao 0đ hết vậy": chỉ ép Sinh lời 0đ khi cấu hình không chọn "Đã bật · có tiền" */
  const [intro, setIntro] = useState(fresh)
  /* user 2026-11-25 "click tiếp tục → về ví tiện ích, animation ví bay vào tiện ích page": ?arrive=wallet (từ màn Kích hoạt thành công)
     → ví bay lên từ dưới, vào chỗ bằng nhịp spring. Chạy một lần; giảm chuyển động thì hiện ngay. */
  useEffect(() => {
    const arrive = query.get("arrive")
    if (!arrive || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const started = performance.now()
    /* Chờ tới khi ví thật hiện (qua pha tải skeleton), tối đa 6s */
    const run = () => {
      const wallet = document.querySelector<HTMLElement>(".vh-wallet .lw")
      const ready = wallet && wallet.getBoundingClientRect().height > 40 && !document.querySelector(".vh-wallet [data-skeleton], .vh-wallet .vh-skeleton")
      if (!ready) { if (performance.now() - started < 6000) frame = requestAnimationFrame(run); return }
      /* user 2026-11-25 "ví to lên thành cái tiện ích, liên kết nó lại": FLIP từ vị trí ví ở màn Kích hoạt thành công (from=x,y,w) về chỗ thật;
         phần còn lại của trang hiện dần sau. Không có from: ví bay lên từ dưới. */
      /* Huy 15/12 "sao ko thấy animation flash và tiền change lúc về home vinpay": vừa kích hoạt xong về ví → vệt sáng quét qua thẻ Số dư ví một lần, số dư chạy từ 0 lên. */
      const emptyWallet = query.get("state") === "new" /* Huy 15/12: vừa kích hoạt = chưa nạp tiền → số dư 0đ, chỉ quét sáng, không đếm số */
      if (!emptyWallet) setCountUp(0)
      window.setTimeout(() => {
        const card = document.querySelector<HTMLElement>(".vh-wallet .lw-card[data-kind=balance], .vh-wallet .lw-card")
        if (card) { card.querySelector(":scope > .vp-card-flash")?.remove(); const flash = document.createElement("i"); flash.className = "vp-card-flash"; flash.setAttribute("aria-hidden", "true"); flash.addEventListener("animationend", () => flash.remove(), { once: true }); card.appendChild(flash) }
        if (emptyWallet) return
        const t0 = performance.now(), target = balance
        const tick = (now: number) => { const k = Math.min(1, (now - t0) / 1200); setCountUp(Math.round(target * (1 - (1 - k) ** 3))); if (k < 1) openingCountFrame.current = requestAnimationFrame(tick); else setCountUp(null) }
        openingCountFrame.current = requestAnimationFrame(tick)
      }, 450)
      const box = wallet.getBoundingClientRect()
      const [fx, fy, fw] = (query.get("from") ?? "").split(",").map(Number)
      const rest = [...document.querySelectorAll<HTMLElement>(".vh-phone > *, .vh-scroll > *")].filter(e => !e.contains(wallet))
      /* user 2026-11-25 "cái ví phải rơi vào": arrive=drop — ví rơi từ trên xuống đúng chỗ, chạm nảy nhẹ; phần còn lại đứng yên */
      if (arrive === "drop") {
        wallet.animate([
          { transform: "translateY(-240px) scale(.9)", opacity: 0 },
          { opacity: 1, offset: .25 },
          { transform: "translateY(10px) scale(1)", opacity: 1, offset: .68, easing: "cubic-bezier(.2,.7,.3,1)" },
          { transform: "translateY(-3px)", offset: .84 },
          { transform: "none", opacity: 1 },
        ], { duration: 650, easing: "cubic-bezier(.5,0,.9,.6)" })
        return
      }
      if (fw > 0) {
        const k = fw / box.width
        wallet.style.transformOrigin = "0 0"
        /* cùng một ví: bắt đầu đúng chỗ/kích thước ở màn Kích hoạt thành công rồi bung vào chỗ thật, nảy nhẹ khi đặt xuống.
           Túi ví bo 2 góc dưới trong lúc bay (bình thường nền đen che góc vuông). */
        const pocket = wallet.querySelector<HTMLElement>(".lw-pocket-wrap")
        if (pocket) pocket.style.clipPath = "inset(0 round 0 0 var(--lw-r,22.5px) var(--lw-r,22.5px))"
        wallet.animate([
          { transform: `translate(${fx - box.left}px, ${fy - box.top}px) scale(${k})` },
          { transform: "translate(0, 6px) scale(1.01)", offset: .78 },
          { transform: "none" },
        ], { duration: 560, easing: "cubic-bezier(.25,.8,.25,1)" }).finished.then(() => { wallet.style.transformOrigin = ""; if (pocket) pocket.style.clipPath = "" })
      } else {
        wallet.animate([{ transform: "translateY(120px) scale(.86)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" })
      }
      rest.forEach(e => e.animate([{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }))
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [query])
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== new URL(CORE_PAYMENT).origin || event.source !== activationFrame.current?.contentWindow) return
      if (event.data?.type === "vsp-activation-step") {
        try {
          const current = new URL(event.data.url)
          const found = ACTIVATION_STEPS.find(item => {
            const candidate = new URL(item.route, CORE_PAYMENT)
            return candidate.pathname === current.pathname && [...candidate.searchParams].every(([key, value]) => current.searchParams.get(key) === value)
          })
          if (found) setActivationChoice(found.route)
        } catch {}
      }
      if (event.data?.type === "vsp-activation-complete" || event.data?.type === "vsp-activation-close") {
        if (event.data.type === "vsp-activation-complete") { setFresh(true); setIntro(true) }
        setActivationChoice(ACTIVATION_STEPS[0].route); setActivationRoute(ACTIVATION_STEPS[0].route); setActivationReplay(value => value + 1)
        const target = event.data.type === "vsp-activation-close" && new URLSearchParams(window.location.search).get("host") === "vinclub" ? ".vh-vinclub-frame" : ".vh-phone-col"
        document.querySelector(target)?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
      }
    }
    window.addEventListener("message", receive)
    return () => window.removeEventListener("message", receive)
  }, [])
  /* Entry: the wallet shell is there at once, its data arrives as a skeleton, then settles in. Sample delay, a real build waits for the data. */
  const [bootReplay,setBootReplay] = useState(0)
  const [boot, setBoot] = useState<"loading" | "reveal" | null>(isV15 ? null : "loading")
  /* Tab Tiện ích VinClub nhúng ví (embedded=1) và giữ sẵn iframe: mỗi lần mở lại chạy lại animation vào ví. */
  const replayable = isMiniApp || query.get("embedded") === "1"
  useEffect(() => {
    if (!replayable) return
    const replay = (event: MessageEvent) => {
      if (event.source !== window.parent || event.origin !== window.location.origin || event.data?.type !== "vinclub:wallet-open") return
      if(event.data.flow==="F01-S02")showFlow("F01-S02")
      if (!isV15) { setBootReplay(v=>v+1); setBoot("loading") }
    }
    window.addEventListener("message", replay)
    window.parent.postMessage({type:"vinpay:ready"},window.location.origin)
    return () => window.removeEventListener("message", replay)
  }, [replayable, isV15])
  useEffect(() => {
    if (boot === null) return
    const timer = window.setTimeout(() => setBoot(boot === "loading" ? "reveal" : null), boot === "loading" ? (replayable ? 650 : 1400) : 700)
    return () => window.clearTimeout(timer)
  }, [boot, replayable, bootReplay])
  const finishIntro = () => {
    setIntro(false)
    requestAnimationFrame(() => document.querySelector(".vh-card-earn")?.animate([{ transform: "translateY(64px)" }, { transform: "translateY(0)" }], { duration: 520, easing: "cubic-bezier(.16, 1, .3, 1)" }))
  }
  /* Card intro, first time after activation only: runs once, tap to skip, skipped entirely with reduced motion. */
  useEffect(() => {
    if (!intro || boot === "loading") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setIntro(false); return }
    const timer = window.setTimeout(finishIntro, 2700)
    return () => window.clearTimeout(timer)
  }, [intro, boot])
  const [countUp, setCountUp] = useState<number | null>(null)
  const openingCountFrame = useRef(0)
  const funding = useRef(false)
  /* First deposit, the one moment worth celebrating: light rises into the pocket, the card lifts, the amount counts up, then the normal actions appear. */
  /* Not activated: ask the host (VinClub Home) to open its activation flow. */
  /* user 2026-11-23: "vào tiện ích phải click vào kích hoạt ngay". Trong Home (gold-home) → Home mở luồng kích hoạt;
     mở thẳng Tiện ích (Design Engine, tab riêng) → tự mở luồng kích hoạt, thoát về đây, xong về Tiện ích đã kích hoạt. */
  /* consent="current": từ màn chào (bấm Kích hoạt ngay) → màn Kích hoạt ví VinPay mới của onboarding (walletLevel=none, goal=activate). Giữ đủ ô đồng ý ở màn đó (user 04/12 "sao mất hết consent và text r" → không gửi shareConsent=current). */
  const openActivation = (consent?: "current") => {
    let hostedByHome = false
    try { hostedByHome = window.parent !== window && window.parent.location.pathname.includes("/vinclub-home") } catch {}
    const welcomeQuery = consent ? `&channel=vinclub&walletLevel=none&goal=activate` : ""
    if (hostedByHome) { window.parent.postMessage({ type: "vinclub:open-activation", query: welcomeQuery, entry: window.location.pathname + window.location.search }, window.location.origin); return }
    const here = window.location.pathname + window.location.search
    const done = here.replace(/([?&])state=inactive(&|$)/, (_m, a: string, b: string) => (b ? a : ""))
    const brand = document.documentElement.dataset.brand === "gsm" ? "gsm" : "vsp"
    window.location.assign(`/driver-care/activate?embedded=1&wallet=1&hostCanvas=sumeria&brand=${brand}&theme=light${welcomeQuery}&entry=${encodeURIComponent(here)}&returnTo=${encodeURIComponent(done)}`)
  }
  const firstDeposit = (event: React.MouseEvent<HTMLElement>) => {
    if (funding.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setFresh(false); return }
    funding.current = true
    const wallet = event.currentTarget.closest(".vh-wallet")!
    const ease = "cubic-bezier(.2, .9, .3, 1)"
    sweepBalanceCard(wallet)
    wallet.querySelector(".vh-card-balance, .lw-card[data-kind=\"balance\"]")?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-12px) scale(1.015)", offset: .3 }, { transform: "translateY(3px)", offset: .62 }, { transform: "translateY(0)" }], { duration: 1150, easing: ease })
    wallet.querySelector(".vh-card-earn, .lw-card[data-kind=\"earn\"]")?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-6px)", offset: .35 }, { transform: "translateY(0)" }], { duration: 1050, delay: 70, easing: ease })
    const target = 2328000, duration = 1200, delay = 220, start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start - delay) / duration))
      setCountUp(Math.round(target * (1 - (1 - t) ** 3) / 1000) * 1000)
      if (t < 1) { requestAnimationFrame(tick); return }
      window.setTimeout(() => { setFresh(false); setCountUp(null); funding.current = false; setParam("state", "") }, 260)
    }
    requestAnimationFrame(tick)
  }
  /* Core Payment top-up, "Về trang chủ": Home option 4 plays the same moment, and the balance counts up by the amount. */
  const [balance, setBalance] = useState(WALLET_BALANCE)
  const [earnAmount, setEarnAmount] = useState(EARN_BALANCE)
  const [depositing, setDepositing] = useState(false)
  const playDeposit = (amount: number) => {
    if (funding.current) return
    setHeaderId("lacquer"); setParam("header", "lacquer")
    document.querySelector(".vh-phone-col")?.scrollIntoView({ block: "start", behavior: "smooth" })
    /* Huy 15/12 "sao nạp xong tiền về 0 v": ví mới (state=new, 0đ) nạp lần đầu → bỏ trạng thái ví mới, số dư chạy từ 0 lên đúng số vừa nạp */
    const firstTopup = fresh
    { const now = new Date(), pad = (n: number) => String(n).padStart(2, "0"); setOwnTx(list => [{ id: `topup-${now.getTime()}`, title: "Nạp tiền", recipient: "Từ LPBank", amount, status: "success", source: "bank", date: `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`, time: `${pad(now.getHours())}:${pad(now.getMinutes())}`, art: "v2/deposit.png" }, ...list]) }
    if (firstTopup) { setCountUp(0); setFresh(false); setParam("state", "") }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setCountUp(null); setBalance(value => (firstTopup ? 0 : value) + amount); return }
    funding.current = true
    setDepositing(true)
    const from = firstTopup ? 0 : balance, to = from + amount
    window.setTimeout(() => {
      const wallet = document.querySelector(".vh-phone .vh-wallet")
      const ease = "cubic-bezier(.2, .9, .3, 1)"
      if (wallet) sweepBalanceCard(wallet)
      wallet?.querySelector(".vh-card-balance, .lw-card[data-kind=\"balance\"]")?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-12px) scale(1.015)", offset: .3 }, { transform: "translateY(3px)", offset: .62 }, { transform: "translateY(0)" }], { duration: 1150, easing: ease })
      wallet?.querySelector(".vh-card-earn, .lw-card[data-kind=\"earn\"]")?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-6px)", offset: .35 }, { transform: "translateY(0)" }], { duration: 1050, delay: 70, easing: ease })
      const duration = 1000, delay = 250, start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start - delay) / duration))
        setCountUp(Math.round((from + (to - from) * (1 - (1 - t) ** 3)) / 1000) * 1000)
        if (t < 1) { requestAnimationFrame(tick); return }
        window.setTimeout(() => { setBalance(to); setCountUp(null); setDepositing(false); funding.current = false }, 260)
      }
      requestAnimationFrame(tick)
    }, 450)
  }
  const miniFlowFrame = useRef<HTMLIFrameElement>(null)
  /* If the transfer frame's ready message is lost (it may be sent before we listen, or a hidden cross-origin frame
     gets no animation frames to send it), show the flow anyway after a short wait. */
  useEffect(() => { if (!miniFlowOpen || coreView !== "transfer" || transferReady) return; const t = window.setTimeout(() => setTransferReady(true), 1000); return () => clearTimeout(t) }, [miniFlowOpen, coreView, transferReady])
  useEffect(() => {
    if (!miniFlowOpen) return
    const receive = (event: MessageEvent) => {
      if (event.origin !== new URL(CORE_PAYMENT).origin || (event.source !== miniFlowFrame.current?.contentWindow && !(coreView === "earnIntro" && event.source === earnIntroFrame.current?.contentWindow))) return
      if (event.data?.type === "vsp:transfer-ready") {setTransferReady(true);return}
      if (event.data?.type === "vsp:status-ink") {setFlowStatusLight(Boolean(event.data.light));return}
      if (event.data?.type === "vsp:earn-balance") {
        const { earnBalance, walletBalance } = event.data
        if (Number.isFinite(earnBalance) && earnBalance >= 0 && Number.isFinite(walletBalance) && walletBalance >= 0) { cancelAnimationFrame(openingCountFrame.current); setCountUp(null); setEarnAmount(earnBalance); setBalance(walletBalance) }
      }
      if (event.data?.type === "vsp:home") {
        const earnBack = event.data?.earn === "on"
        if (earnBack) { setEarnOn(true); const { earnBalance, walletBalance } = event.data; if (Number.isFinite(earnBalance) && earnBalance >= 0) setEarnAmount(earnBalance); if (Number.isFinite(walletBalance) && walletBalance >= 0) setBalance(walletBalance) }
        closeCore(event.data?.done === true)
        /* Back từ bước đầu dịch vụ mở qua sheet "Chọn dịch vụ" → về lại sheet đó trên Tiện ích (không về VAS Home). */
        if (event.data?.back === "add-bill") window.setTimeout(() => setAddBillOpen(true), 280)
        /* về đúng thẻ Sinh lời trong Ví của tôi (không rơi về Tiện ích) */
        if (earnBack) window.setTimeout(() => setDeck({ id: "earn", origin: new DOMRect(16, 120, window.innerWidth - 32, 200) }), 280)
      } /* Sinh lời: đăng ký xong / về trang Sinh lời → thẻ Sinh lời đã bật trong Ví */
      if (event.data?.type === "vsp-activation-complete" && event.data.smartOtp) setOtpDone(true)
      if (event.data?.type === "vsp:vpoint-terms-seen") dismissVpointTerms()
      if (event.data?.type === "vsp:vpoint" && ["topup", "transfer", "history", "terms", "guide", "policy"].includes(event.data?.flow)) showVPoint(event.data.flow as VPointFlow)
      if (event.data?.type === "vsp:vinclub") {
        closeCore()
        if (isMiniApp) window.parent.postMessage({ type: "mini-app:close" }, document.referrer ? new URL(document.referrer).origin : window.location.origin)
      }
    }
    window.addEventListener("message", receive)
    return () => window.removeEventListener("message", receive)
  }, [miniFlowOpen, isMiniApp, coreView])
  const latestDeposit = useRef(playDeposit)
  latestDeposit.current = playDeposit
  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== new URL(CORE_PAYMENT).origin || event.data?.type !== "vsp:home" || event.data.purpose !== "topup") return
      const amount=Number(event.data.amount)
      if(!flowId.startsWith("F01")||!Number.isFinite(amount)||amount<=0)return
      latestDeposit.current(amount)
    }
    window.addEventListener("message", receive)
    return () => window.removeEventListener("message", receive)
  }, [flowId])
  const countedOnOpen = useRef(false)
  useEffect(() => {
    if (isV15 || countedOnOpen.current || boot === "loading" || intro || fresh) return
    countedOnOpen.current = true
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const started = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 1200)
      setCountUp(Math.round(balance * (1 - (1 - progress) ** 3)))
      if (progress < 1) openingCountFrame.current = requestAnimationFrame(tick)
      else setCountUp(null)
    }
    openingCountFrame.current = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(openingCountFrame.current); setCountUp(null) }
  }, [boot, intro, fresh, isV15])
  /* ?hide=1: mở màn với số dư đang ẩn (case Ẩn số dư) */
  const [shown, setShown] = useState(query.get("hide") !== "1")
  const [overlayTop, setOverlayTop] = useState<number | null>(null)
  /* Iteration wallet: Sinh lời as the default funding source (chosen from its reminder) and the reminders under the wallet. */
  const [earnDefault, setEarnDefault] = useState(false)
  const [homeSlide, setHomeSlide] = useState(0)
  const homeOverlay = false
  /* Sinh lời as main source: page goes deep green. Inline !important because v15 page backgrounds sit in an !important layer. */
/* user 2026-11-25 "tối luôn cho đồng bộ, chỉ khác background": ?brand=gsm dùng nền sáng ?lb= cả với ví tối (noir) */
  const baseBgRef = useRef("")
  useEffect(() => { const lightBg = walletDesign === "pearl" ? LIGHT_BG[query.get("lb") ?? "mist"] : gsmTheme && query.get("lb") ? LIGHT_BG[query.get("lb")!] : undefined; const normalBg = lightBg ? lightBg : walletDesign && walletTune ? (scenePage || schemeById(walletTune.scheme)?.page || "") : ""; /* user 27/11 "background dưới phải giống, chỉ đổi màu": GreenSM giữ nền thường, phủ tông xanh Sinh lời */ /* user 27/11 "bg dùng bg chung, ko define riêng": Sinh lời nguồn chính không đổi nền */ if (!earnDefault && normalBg) baseBgRef.current = normalBg; const bg = /* Huy 15/12 "ko cần gen, lấy lại background này" (Engine TI-active): GSM dùng chung nền ví như VinClub */ earnDefault ? (baseBgRef.current || normalBg) : normalBg; /* giữ đúng nền đang dùng, không rơi về nền navy khi thẻ Sinh lời lên trước */ document.querySelectorAll<HTMLElement>(".vh-phone,.vh-scroll,.vh-home-backdrop").forEach(el => { if (bg) el.style.setProperty("background", bg, "important"); else el.style.removeProperty("background"); }); document.querySelectorAll<HTMLElement>(".vh-host-tab-title").forEach(el => { if (earnDefault) el.style.setProperty("color", "var(--vsp-colors-foregroundWhite)", "important"); else if (gsmTheme && walletDesign !== "pearl" && query.get("lb") && !query.get("lb")!.endsWith("dark")) el.style.setProperty("color", "var(--vp-color-foreground-primary)", "important"); else el.style.removeProperty("color") }) }, [earnDefault, gsmTheme, walletDesign, walletTune?.scene, walletTune?.scheme, scenePage, query])
  const [remList, setRemList] = useState<Reminder[] | null>(null)
  const [remDone, setRemDone] = useState<string[]>([])
  const earnReminder: Reminder = { art: "earn", title: "Trả bằng Sinh lời", sub: "Vừa chi tiêu vừa sinh lời 5,75%/năm", cta: "Bật" }
  const walletReminders: Reminder[] = [...((walletTune?.layout === "bottom" || walletTune?.layout === "colors-bottom") && earnOn && earnAmount > 0 && !fresh && !inactive && !earnDefault ? [earnReminder] : []), ...REMINDERS.filter(item => !remDone.includes(item.title)).slice(0, 2)]
  /* Reminder list overlay is full-screen too: hide the host tab bar + Tết icon while it is open. */
  useEffect(() => {
    overlayOpenRef.current = overlayTop !== null || homeOverlay
    /* App iOS (tab Tiện ích là WKWebView riêng): báo flow toàn màn hình để ẩn thanh tab gốc */
    const nativeOpen = miniFlowOpen || ((isV15 || stackMode === "32") && stackOpen) || overlayTop !== null || homeOverlay || historyOpen !== null || deck !== null
    ;(window as unknown as { webkit?: { messageHandlers?: { vinclub?: { postMessage: (m: object) => void } } } }).webkit?.messageHandlers?.vinclub?.postMessage({ flow: nativeOpen })
    if (window.parent === window) return
    /* Màn "Ví của bạn" (WalletDeck) cũng là màn toàn màn hình: ẩn tab bar của Home. */
    window.parent.postMessage({ type: "vinpay:flow", open: nativeOpen }, window.location.origin)
  }, [overlayTop, homeOverlay, miniFlowOpen, stackOpen, stackMode, historyOpen, deck])
  useEffect(() => {
    if (overlayTop === null && !homeOverlay) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOverlayTop(null) }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [overlayTop, homeOverlay])
  const [mascotTap, setMascotTap] = useState(0) /* Huy 15/12 "click vào đổi luôn ruột": bấm ô Chuỗi sinh lời đổi linh vật khóc · cười · vui */
  const [anim, setAnim] = useState(0)
  const busy = useRef(false)
  /* Timeline from the reference video: cards sink, the value swaps while hidden, then they spring back in stagger. */
  const toggleBalance = () => {
    if (isV15) { setShown(value=>!value); return }
    if (busy.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(value => !value); return }
    busy.current = true
    setAnim(value => value + 1)
    window.setTimeout(() => setShown(value => !value), 300)
    window.setTimeout(() => { busy.current = false }, 1050)
  }
  const money = (value: string) => shown ? value : "••••••đ"

  /* Revolut-style glyphs for every wallet action (Revolut option and the wallet bar): simple bold strokes, one idea each, single colour. */
  const RV_GLYPHS: Record<string, typeof Plus> = { "Nạp VPoint": Plus, "Chuyển VPoint": ArrowUpRight, "Nhận VPoint": ArrowDownLeft, "Nạp / Rút": ArrowUpDown, "Chuyển tiền": ArrowUpRight, "Nhận tiền": ArrowDownLeft, "Thêm": Ellipsis, "Nạp tiền ngay": Plus }
  const walletActions: {icon:HomeIconName;title:string}[] = fresh ? FUND_ACTION : isV15 ? [...ACTIONS.slice(0,3),{icon:"savings",title:"Sinh lời"}] : walletCard==="vpoint" ? VPOINT_ACTIONS : ACTIONS.slice(0,actions)
  /* "Hoạt động gần đây" in Ví của bạn = rows of Lịch sử giao dịch (F22), same data + same row component. */
  const deckMoney = deck ? withArt(readWalletHistory()) : []
  /* Sinh lời recent activity (prototype data, same row component as history): interest, top-up, withdrawal. */
  const earnRows: HistoryListRow[] = !deck || !earnOn || inactive || earnAmount === 0 /* vừa đăng ký, chưa nạp → chưa có giao dịch */ ? [] : [
    { id: "earn-1", type: "earn-profit", title: "Lãi Sinh lời", recipient: "Cộng lãi hằng ngày", amount: 2054, status: "success", source: "earn", date: "10/11/2026", time: "06:00", art: "v3/tx-earn-profit.png" }, /* user 27/11 "ko đồng bộ với transaction history": cùng icon loại giao dịch như Lịch sử */
    { id: "earn-2", type: "earn-topup", title: "Nạp vào Sinh lời", recipient: "Từ ví VinPay", amount: 5000000, status: "success", source: "earn", date: "08/11/2026", time: "20:14", art: "v3/tx-earn-topup.png" },
    { id: "earn-3", type: "earn-withdraw", title: "Rút về ví VinPay", recipient: "Từ Sinh lời", amount: -1000000, status: "success", source: "earn", date: "05/11/2026", time: "09:32", art: "v3/tx-earn-withdraw.png" },
  ]
  /* Ví của bạn · Revolut-style round actions: one bold single-colour glyph per action. */
  const rv = (Glyph: typeof Plus) => <Glyph size={22} strokeWidth={2.4} aria-hidden />
  /* Teams WS2c 07/12 (PO Trang chốt): VCL phase này KHÔNG có Tier Earn → VinClub không hạng lợi suất (không widget hạng, sheet hạng, logo/nền thẻ theo hạng); GSM giữ nguyên. */
  /* Huy 10/12 "lợi suất ko click dc và mất icon" → chọn "Như GSM: sheet hạng": VinClub dùng lại ô hạng lợi suất như GSM (icon, thanh hạng, sheet hạng) — đảo quyết định PO 07/12. */
  const tierEarn = true;
  const earnBenefit = getEarnBenefit(tierEarn ? query.get("earnTier") : null);
  const deckCards: DeckCard[] = !deck ? [] : ([
    /* user 14/12 "UI bên ví của tôi ko đồng bộ thẻ với VinPay": tên thẻ trong Ví của tôi = tên thẻ ở chồng ví Tiện ích (Huy 10/12: VinClub "Số dư ví", GSM tên ví V-Smart). */
    { id: "balance", label: "Số dư ví" /* Huy 15/12 "V-Smart -> Số dư ví": GSM cùng tên VinClub */, brand: "VinPay", value: walletError ? "Chưa tải được số dư" : inactive ? "Chưa kích hoạt" : money(fresh ? "0đ" : `${balance.toLocaleString("vi-VN")}đ`),
      /* Same state as the wallet: no actions before activation or while empty, one CTA instead. */
      cta: inactive ? { label: "Kích hoạt ngay", onPress: () => openActivation() } : undefined,
      actions: inactive ? [] : [...ACTIONS.map((action, i) => fresh && i === 0 ? { label: "Nạp tiền", glow: true, icon: rv(Plus), onPress: () => showFlow(ACTION_FLOW["Nạp / Rút"]) } : { label: action.title.replace(/ tiền$/, ""), icon: rv(RV_GLYPHS[action.title] ?? Plus), onPress: () => showFlow(ACTION_FLOW[action.title]) })].filter(action => !gsmTheme || ["Nạp / Rút", "Nạp tiền"].includes(action.label)),
      stats: [],
      /* user 27/11 "thiếu reminder": Tài khoản chính trong Ví của tôi có gợi ý như Tiện ích */ extra: (close) => !gsmTheme /* Huy 15/12 GSM "bỏ Chi tiêu bằng Sinh lời" */ && !cardMaint.includes("earn") && !fresh && !inactive && (earnOn ? earnAmount > 0 && !earnDefault : true) /* Huy 15/12 "thêm trường hợp user chưa kích hoạt sinh lời, reminder content thay đổi theo": chưa bật → mời bật, bấm ra onboarding */ ? <section className="wd-earn-source lw-home-source wd-remind" aria-label={earnOn ? "Nguồn tiền chính" : "Bật Sinh lời"}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/vinclub-visual/service-icons-v2/${gsmTheme ? "gsm" : "vcl"}/earn.png`} /* user 14/12 "trên reminder thì icon gold", GSM theo style Driver Care */ /* user 27/11 "bỏ con heo vào reminder" (heo trên thẻ sẽ thành huy hiệu kim loại theo hạng) */ alt="" width={32} height={32} decoding="async" />
        <span><b>{earnOn ? "Chi tiêu bằng Sinh lời" : "Bật Sinh lời"}</b><small>{earnOn ? "Vừa chi tiêu vừa sinh lời" : "Tiền nhàn rỗi sinh lời"} <em className="lw-rate-up">đến 5,75%/năm</em></small></span>
        <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={() => earnOn ? setEarnDefault(true) : close(() => showEarn("intro"))}>{earnOn ? "Bật" : "Kích hoạt ngay" /* Huy 15/12 "chỗ sinh lời là kích hoạt ngay" */}</DlsButton>
      </section> : null,
      rowsTitle: "Giao dịch gần đây", empty: "Các giao dịch của bạn sẽ được hiển thị ở đây.", /* user 27/11 "đồng bộ prototype và mọi flow": GSM dùng cùng giao dịch GSM như Tiện ích */ rows: inactive || fresh ? [] : gsmTheme ? [...GSM_HISTORY.slice(0, 2), ...deckMoney.filter(r => r.title === "Chuyển tiền").slice(0, 1)] : deckMoney.filter(r => earnOn || !/lãi/i.test(r.title)).slice(0, 3) /* chưa bật Sinh lời → không có dòng Nhận lãi */, seeAll: inactive || fresh ? undefined : gsmTheme ? () => { setDeck(null); setHistoryOpen("money") } : () => { setActiveTab("Lịch sử"); setCoreView("flow"); setFlowId("F22-S03"); setMiniFlowOpen(true) } },
    { id: "earn", onGainDetail: () => showEarn("history") /* Huy 16/12 "Chi tiết lợi nhuận": màn Chi tiết lợi nhuận (năm, tháng) chưa có → tạm mở Lịch sử Sinh lời */, onTrust: () => setTrustOpen(true) /* An toàn và đảm bảo → sheet đoạn đối tác (WealthNet · Techcom Capital · Techcombank), Figma informMessage 40027151:6747 */, /* user 27/11 "đúng với gốc, ko được đổi": 2 chỉ số Lợi nhuận của tôi (trang Sinh lời cũ) — nhãn trước, tiền sau */ gain: earnOn && !inactive ? (() => { /* Huy 15/12 "2 số ước tính thêm vào": số theo số dư × lợi suất — tháng này = 1/12 năm, tổng = 90 ngày chuỗi sinh lời */ const r = parseFloat(earnBenefit.rate.replace(",", ".")) / 100; const vnd = (n: number) => `${Math.round(n).toLocaleString("vi-VN")}đ`; return `Ước tính tháng này|${money(vnd(earnAmount * r / 12))}|Tổng lợi nhuận|${money(vnd(earnAmount * r / 365 * 90))}` })() : undefined, label: "Số dư sinh lời" /* Huy 15/12 "Số dư ví / Số dư sinh lời / Số dư VPoint — sửa tất cả": mọi brand cùng tên (trước: GSM "Sinh lời") */ /* Huy 15/12 "đồng bộ content 2 cái card": cùng tên thẻ ở chồng ví Tiện ích */, brand: "Sinh lời", hidden: !shown, onToggleVisibility: () => setShown(value => !value), rate: tierEarn ? `${earnBenefit.rate}% / năm` : EARN_RATE, benefit: tierEarn ? earnBenefit : undefined, value: inactive ? "Chưa kích hoạt" : earnOn ? money(`${earnAmount.toLocaleString("vi-VN")}đ`) : "Kích hoạt ngay", note: inactive || !earnOn ? `Lên đến ${EARN_RATE}` : tierEarn ? `Lợi suất đến ${earnBenefit.rate}%/năm` : `Lợi suất ${EARN_RATE}`,
      /* Sinh lời: cùng bộ nút tròn Nạp / Rút · Chuyển · Nhận như ví chính, thêm Cài đặt. */
      actions: inactive || !earnOn ? [] : [
        { label: "Nạp / Rút", icon: rv(ArrowUpDown), onPress: () => showEarn("deposit") },
        /* user 27/11 "GSM ko có chuyển nhận — chỉ nạp rút, cài đặt" */
        ...(gsmTheme ? [] : [{ label: "Chuyển tiền", icon: rv(ArrowUpRight), onPress: () => showFlow(ACTION_FLOW["Chuyển tiền"]) }]), /* Huy 10/12 "bỏ nhận luôn" */
        { label: "Cài đặt", icon: rv(Settings), onPress: () => showEarn("settings") },
      ], stats: [],
      /* Con heo xanh và các khối dưới nút Nạp / Rút của trang Sinh lời cũ sống trong thẻ và màn Ví. */
      art: `/sinhloi/tier/vinpay-v-${earnBenefit.id}.webp?v=1` /* VinClub không Tier → luôn logo Cơ bản (getEarnBenefit(null)) */, /* user 02/12 "icon lấy logo theo hạng": logo VinPay V theo hạng (Codex, docs: scratchpad vtier) */ /* review 01/12 TI-earn-base/companion/priority/privilege "Con heo đổi thành chart và đồng xu cùng style" + user 01/12 "ko dùng màu vàng nâu, màu vẫn bám theo heo cũ": hình biểu đồ + đồng xu của SL-intro, tô theo dải màu heo cũ từng hạng (Cơ bản ngọc xanh · Đồng hành bạc · Ưu tiên vàng · Đặc quyền kim cương) */
      extra: (close,benefitEntry) => <>
        {!gsmTheme /* Huy 15/12 GSM "bỏ Chi tiêu bằng Sinh lời" */ && earnOn && earnAmount > 0 && !fresh && !inactive && <section className="wd-earn-source lw-home-source wd-remind" data-on={earnDefault || undefined} aria-label="Nguồn tiền chính">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/vinclub-visual/service-icons-v2/${gsmTheme ? "gsm" : "vcl"}/earn.png`} /* user 14/12 "trên reminder thì icon gold", GSM theo style Driver Care */ /* user 27/11 "bỏ con heo vào reminder" (heo trên thẻ sẽ thành huy hiệu kim loại theo hạng) */ alt="" width={32} height={32} decoding="async" />
        <span><b>{earnDefault ? "Đang chi tiêu bằng Sinh lời" : "Chi tiêu bằng Sinh lời" /* user 27/11 "text ngắn để ko rớt dòng" */}</b><small>{earnDefault ? "Thanh toán trừ từ Sinh lời trước" : "Vừa chi tiêu vừa sinh lời" /* review TI-earn-base 552676d4 (PO 02/12 "thông tin bị rối hơn bản cũ trên GSM"): màn đang có 3 con số lãi (5,75% ở đây, 5,0% và 5,75% ở widget Lợi suất) → lãi chỉ nói ở widget Lợi suất, dòng này còn 1 dòng */}</small></span>
        <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={() => earnDefault ? close(() => showEarn("settings")) : setEarnDefault(true)}>{earnDefault ? "Chi tiết" : "Bật"}</DlsButton>
      </section>}
        {/* user 27/11 "làm gọn, nghĩ như user": chuỗi 7 ngày trên cùng → dòng quyền lợi → giao dịch; bỏ khối Lợi nhuận của tôi (tổng lời lên thẻ), gộp Công thức/Thời điểm vào Câu hỏi thường gặp cuối sheet */}
        {/* user 27/11 "Chuỗi 1 card vuông, Mức cơ bản 1 card vuông widget": 2 widget vuông cạnh nhau như Hóa đơn / Bảo hiểm ở Tiện ích */}
        {earnOn && !inactive /* chưa bật Sinh lời: chưa có chuỗi, chưa có lợi suất của mình → chỉ thẻ + nút Bật sinh lời + An toàn và đảm bảo */ && <div className="wd-earn-widgets">
          <Card padding="none" gap="none" className="wd-earn-widget wd-earn-streak-widget" aria-label="Chuỗi sinh lời" onPress={() => setMascotTap(t => t + 1)}>{/* user 27/11 "ko có xem chi tiết, chỉ cần cái lọ to để visual" */}
            <b>Chuỗi sinh lời</b>
            {/* user 27/11 "được bao nhiêu ngày thôi; animation tiền đầy hũ mỗi ngày tiền rơi vào hũ, rút ra hũ trống":
                số ngày nhận lãi liên tiếp tới hôm nay; hũ kính có số xu = số ngày, mỗi nhịp 1 xu rơi vào; chưa có lãi / đã rút hết = hũ trống. */}
            {(() => { const earnedDays = ["04/11", "05/11", "06/11", "07/11", "08/11", "09/11", "10/11"].map((_, i) => earnOn && earnAmount > 0 && ![1, 4].includes(i)); let streak = 0; for (let i = earnedDays.length - 1; i >= 0 && earnedDays[i]; i--) streak++; { const q = Number(query.get("streak") ?? 90); if (earnOn && earnAmount > 0 && Number.isFinite(q)) streak = q } /* user 27/11 demo 90 ngày; ?streak=N */ const coins = earnOn && earnAmount > 0 ? Math.max(streak, 0) : 0; const mood = mascotTap ? (["khoc","cuoi","vui"] as const)[mascotTap % 3] : earnOn && earnAmount > 0 && streak === 0 ? "khoc" : !earnOn || earnAmount === 0 || streak <= 5 ? "cuoi" : "vui"; /* Huy 15/12: linh vật đã chốt "simple và clean", chung 2 brand */; return <>
              {/* user 27/11 "gen hũ khác, animation khác": hũ kính gen (docs/imagegen/earn-jar-v1.md) — mức xu = số ngày liên tiếp / 7, xu rơi vào miệng hũ, hũ nảy khi chạm; chưa có lãi = hũ trống */}
              {/* user 27/11 "hũ trống · gửi vài ngày · gửi nhiều ngày tràn ra": ảnh theo trạng thái (docs/imagegen/earn-jar-v1.md), xu rơi vào miệng hũ, hũ nảy khi chạm */}
              {/* Huy 10/12 "chỗ con linh vật dùng icon" (Figma Streak State 40057694:272381): linh vật theo trạng thái chuỗi thay hũ xu —
                  chưa nạp lần nào · đứt chuỗi (có số dư, 0 ngày) · ít (≤ 5 ngày) · vừa (≤ 10) · nhiều (> 10). */}
              <span className="wd-jar2 wd-mascot" data-empty={coins === 0 || undefined} data-mood={mood} key={mascotTap} aria-hidden>{/* Huy 15/12 "cười khóc animation rõ": data-mood → animation theo cảm xúc; key đổi để chạy lại khi bấm */}
                {/* Huy 15/12 "sao ko đồng bộ customer": GSM cùng cách như VinClub — chỉ linh vật tách nền, khóc · cười · vui (màu GSM, docs/imagegen/earn-mascot-vcl-v1.md vòng GSM) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/ui-templates/sumeria/vsp/earn/mascot-sprout-${mood}.webp` /* Huy 15/12 "con linh vật đồng bộ nhé": 1 linh vật chung VinClub + GSM */ /* Huy 10/12 "chỉ con linh vật ko có đống tiền", "khóc cười vui": VinClub = linh vật VCL không xu (docs/imagegen/earn-mascot-vcl-v1.md) — đứt chuỗi khóc · chưa nạp / ≤ 5 ngày cười · > 5 ngày vui */} alt="" width={156} height={100} data-square /* ảnh linh vật GSM giờ cũng vuông (bản trắng simple) */ decoding="async" />
                {/* Huy 10/12 "tiền rơi xuống": VinClub — xu rơi vào đống dưới linh vật (không rơi khi đứt chuỗi). */}
                {streak > 0 && mood === "vui" /* Huy 15/12 "con linh vật chỉ vui khi có tiền rơi thôi, buồn thì tiền ko rơi" */ && [0, 1, 2].map(n => <img key={n} className="wd-mascot-coin" style={{ "--n": n } as React.CSSProperties} src="/ui-templates/sumeria/vsp/earn/coin-gold.webp" alt="" width={20} height={20} decoding="async" />)}
              </span>
              <strong><CountUp to={streak} /> <small>ngày</small></strong>{/* user 27/11 "90 to đậm, ngày nhỏ" */}
            </> })()}
          </Card>
          {benefitEntry ?? /* VinClub (không Tier Earn): ô Lợi suất chỉ nói mức lãi, không hạng, không thanh hạng, không mở sheet hạng */ <div className="wd-earn-widget"><b>Lợi suất</b><strong>{EARN_RATE.replace("/năm", "")}<small>/năm</small></strong></div>}
        </div>}
        {/* Huy 10/12 "an toàn và đảm bảo tìm chỗ khác để hiện": rời khỏi mặt thẻ, thành một dòng ItemList dưới hai ô Chuỗi sinh lời / Lợi suất, mở cùng sheet đối tác. */}
        <div className="wd-earn-trust-row"><ItemListItem label="An toàn và đảm bảo" prefixType="icon" prefix={<DlsIcon icon={Glyphs.Shield01Icon} size={22} />} showChevron onPress={() => setTrustOpen(true)} />{/* Huy 16/12 "thêm vào dưới an toàn đảm bảo: Công thức tính lợi nhuận, Thời điểm nhận lợi nhuận" */}<ItemListItem label="Công thức tính lợi nhuận" prefixType="icon" prefix={<DlsIcon icon={Glyphs.Calculator01Icon} size={22} />} showChevron onPress={() => setEarnSheet("formula")} /><ItemListItem label="Thời điểm nhận lợi nhuận" prefixType="icon" prefix={<DlsIcon icon={Glyphs.Calendar03Icon} size={22} />} showChevron onPress={() => setEarnSheet("timing")} /></div>
      </>,
      after: <><section className="wd-earn-note" aria-label="Thông tin sản phẩm">
        <p>{EARN_TRUST_NOTE}</p>
        <div><img src="/sinhloi/result/logo-wealthnet.webp" alt="WealthNet" width={66} height={16} loading="lazy" decoding="async" /><img src="/sinhloi/result/logo-tcc.webp" alt="Techcom Capital" width={108} height={16} loading="lazy" decoding="async" /><img src="/sinhloi/result/logo-tcb.webp" alt="Techcombank" width={98} height={16} loading="lazy" decoding="async" /></div>
      </section></>,
      rowsTitle: earnOn && !inactive ? "Giao dịch gần đây" : undefined, empty: "Chưa có giao dịch Sinh lời.", rows: earnRows, seeAll: () => showEarn("history"),
      cta: inactive ? { label: "Kích hoạt ngay", onPress: () => openActivation() } : earnOn ? undefined : { label: "Kích hoạt ngay", onPress: () => showEarn("intro") /* user 30/11 "prototype sinh lời bug": Bật = luồng đăng ký (Giới thiệu → Đăng ký → Hợp đồng → Kết quả), không mở dashboard cũ */ } },
    { id: "vpoint", label: "Số dư VPoint" /* Huy 15/12 "Số dư ví / Số dư sinh lời / Số dư VPoint" */, brand: "VinClub", value: !shown ? "••••••" /* UI-09: ẩn số dư thì ẩn cả VPoint */ : fresh ? "0" : VPOINT_BALANCE.toLocaleString("vi-VN"),
      /* VPoint screen, layout C (2026-11-10): Nạp · Chuyển · Lịch sử open the VPoint flows; spending lives in "Dùng VPoint" below. */
      actions: [
        { label: "Nạp", icon: rv(Plus), onPress: () => showVPoint("topup") },
        { label: "Chuyển", icon: rv(ArrowUpRight), onPress: () => showVPoint("transfer") },
        { label: "Lịch sử", icon: rv(History), onPress: () => showVPoint("history") },
      ],
      stats: [], rows: [],
      extra: close => <VPointDeckSections termsSeen={vpointTermsSeen} onDismissTerms={dismissVpointTerms} onFlow={flow => close(() => showVPoint(flow))} onVoucher={() => close(showVoucher)} onPay={() => close(() => setVpointHelp("guide"))} onPlaces={() => close(() => setVpointHelp("places"))} /> },
  ] satisfies DeckCard[]).filter(card => (!noVpoint || card.id !== "vpoint") && !cardMaint.includes(card.id) /* UI-16: thẻ bảo trì không vuốt tới trong Ví của tôi */)
  /* Header option "Revolut": Revolut Home layout (measured in revolut.css), current Espresso colours and VSP content. */
  const revolutHero = <section className="vh-rv" aria-label="Tiền của bạn">
    <header className="vh-rv-top">
      {host ? <SurfaceIconButton type="button" aria-label={`Về ${hostLabel}`}><ArrowLeft size={20} strokeWidth={2.4} aria-hidden /></SurfaceIconButton> : <SurfaceIconButton type="button" aria-label="Tài khoản"><User size={20} strokeWidth={2.4} aria-hidden /></SurfaceIconButton>}
      <SurfaceIconButton type="button" className="vh-rv-last" aria-label="Thông báo"><Bell size={20} strokeWidth={2.4} aria-hidden /></SurfaceIconButton>
    </header>
    <div className="vh-rv-balance">
      <span>Ví VinPay · VND<SurfaceIconButton type="button" className="vh-rv-eye" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(value => !value)}>{shown ? <Eye size={18} strokeWidth={2.2} aria-hidden /> : <EyeOff size={18} strokeWidth={2.2} aria-hidden />}</SurfaceIconButton></span>
      <strong>{countUp !== null && shown ? `${countUp.toLocaleString("vi-VN")}đ` : money(fresh ? "0đ" : `${balance.toLocaleString("vi-VN")}đ`)}</strong>
      <span className="vh-rv-sub">Sinh lời · {earnOn ? money(`${earnAmount.toLocaleString("vi-VN")}đ`) : "Chưa bật"}</span>
    </div>
    <div className="vh-rv-dots" aria-hidden><i aria-current /><i /></div>
    {fresh ? <div className="vh-rv-start" aria-label="Bắt đầu dùng ví">
      <InlineTextButton type="button" className="vh-rv-cta" onClick={() => showFlow("F01-S02")}><Plus size={20} strokeWidth={2.6} aria-hidden />Nạp tiền</InlineTextButton>
      <InlineTextButton type="button" className="vh-rv-cta2" onClick={() => showFlow("F13-S01")}><ArrowDown size={20} strokeWidth={2.6} aria-hidden />Nhận tiền</InlineTextButton>
    </div> : <nav className="vh-rv-actions" aria-label="Thao tác ví">
      {[...ACTIONS.slice(0, actions), { icon: "more-horizontal" as HomeIconName, title: "Thêm" }].map(action => <WalletRoundAction key={action.title} appearance="home" label={action.title} onPress={fresh ? () => { setFresh(false); setParam("state", "") } : () => { if (ACTION_FLOW[action.title]) showFlow(ACTION_FLOW[action.title]) }} icon={(() => { const Glyph = RV_GLYPHS[action.title] ?? Plus; return <Glyph size={26} strokeWidth={2.6} aria-hidden /> })()} />)}
    </nav>}
  </section>

  const selectTab = (title: string) => {
    setActiveTab(title)
    if (title === "Lịch sử") { setCoreView("flow"); setFlowId("F22-S03"); setMiniFlowOpen(true) }
    else if (title === "Tài khoản") showAccount()
    else { setMiniFlowOpen(false); if (title === "Dịch vụ") document.querySelector(".vh-services")?.scrollIntoView({ block: "center", behavior: "smooth" }) }
  }

  /* Huy 10/12 "ko nối qua flow này mà vào home ví hiện reminder": kích hoạt ví xong chưa bật Smart OTP (?otpReminder=1, từ màn Kích hoạt VinPay thành công)
     → thẻ nhắc Kích hoạt Smart OTP đứng đầu slider gợi ý; bấm mới mở màn Kích hoạt Smart OTP (F25-S19), xong về lại đây không còn thẻ nhắc. */
  /* Huy 15/12 "đảm bảo các flow click smooth": Smart OTP mở trong lớp flow của ví (như Nạp tiền: trượt lên, phủ status bar + island bar host),
     không tải lại cả trang ví trong khung host (trước: chớp đen, hai status bar chồng nhau, island bar host đè nút CTA). Bật xong → ẩn thẻ nhắc. */
  const [otpDone, setOtpDone] = useState(false)
  const otpReminder = query.get("otpReminder") === "1" && !otpDone
  const openSmartOtp = () => showFlow("F25-S19")
  /* Huy 15/12 "reminder cho tao các case": ?rem=otp|autopay|paylater|earnauto → thẻ nhắc tương ứng đứng đầu slider gợi ý (chữ chờ ux-writer / PO chốt). */
  const remCase = query.get("rem")
  const REM_CASES: Record<string, { art: string; src?: string; title: string; sub: string; cta: string }> = {
    otp: { art: "otp", title: "Kích hoạt Smart OTP", sub: "Để xác thực giao dịch", cta: "Bật ngay" },
    autopay: { art: "bill", title: "Bật thanh toán tự động", sub: "Không lo trễ hạn hóa đơn", cta: "Bật" },
    paylater: { art: "later", title: "Hóa đơn V-Smart Pay Later", sub: "2.350.000đ · Đến hạn 25/12", cta: "Trả" },
    /* Huy 15/12 "reminder chỉ có smart OTP và thanh toán tự động bằng nguồn tiền liên kết" (chữ chờ ux-writer / PO chốt) */
    autolink: { art: "autopay", src: "/ui-templates/sumeria/vsp/reminders/autopay-glass.webp", title: "Bật thanh toán tự động", sub: "Bằng nguồn tiền đã liên kết", cta: "Bật" },
    /* Huy 16/12 "icon cho re-ekyc, lên hk-gift reminder": thẻ nhắc xác thực lại giấy tờ (chữ nháp, chờ ux-writer / PO chốt); icon kính cùng bộ Smart OTP / thanh toán tự động */
    reekyc: { art: "reekyc", src: "/ui-templates/sumeria/vsp/reminders/reekyc-glass.webp", title: "Cập nhật giấy tờ tùy thân", sub: "Xác thực lại để tiếp tục giao dịch", cta: "Cập nhật" },
    earnauto: { art: "earn", src: `/vinclub-visual/service-icons-v2/${gsmTheme ? "gsm" : "vcl"}/earn.png`, title: "Kích hoạt Sinh lời tự động", sub: "Tiền nhàn rỗi tự sinh lời mỗi ngày", cta: "Kích hoạt" },
  }
  /* Huy 15/12 "có nhiều reminder": ?rem=otp,autopay,paylater,earnauto — nhiều thẻ nhắc cùng lúc trong dải trượt ngang. */
  const remItems = (remCase ?? "").split(",").filter(key => key in REM_CASES)
  const homeSuggestions = [
    /* Huy 15/12 "reminder slide ngang": Smart OTP là 1 thẻ trong dải reminder trượt ngang (cùng template), không đứng riêng. */
    ...(otpReminder && !inactive ? [<section key="otp" className="lw-home-source" aria-label={REMINDERS[0].title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ui-templates/sumeria/vsp/reminders/smart-otp-glass.webp" alt="" width={64} height={64} decoding="async" />{/* Huy 15/12 "icon bên phải sát và là glass giống empty state" */}
      <span><b>{REMINDERS[0].title}</b><small>{REMINDERS[0].sub}</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={openSmartOtp}>{REMINDERS[0].cta}</DlsButton>
    </section>] : []),
    ...(!inactive ? remItems.map(key => { const remItem = REM_CASES[key]; return <section key={`rem-${key}`} className="lw-home-source" aria-label={remItem.title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={reminderArt(remItem) ?? ""} alt="" width={key === "autolink" || key === "reekyc" ? 64 : 36} height={key === "autolink" || key === "reekyc" ? 64 : 36} decoding="async" />
      <span><b>{remItem.title}</b><small>{remItem.sub}</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={key === "otp" ? openSmartOtp : key === "earnauto" ? () => showEarn("intro") : undefined}>{remItem.cta}</DlsButton>
    </section> }) : []),
    ...(!inactive && (onbCase === "l0" || onbCase === "l2") ? [<section key="onb" className="lw-home-source" aria-label={onbCase === "l0" ? "Hoàn tất onboarding" : "Liên kết ngân hàng"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={(onbCase === "l0" ? serviceVisualUrl("deals") /* ảnh ưu đãi của reminder "Ưu đãi sắp hết hạn"; chưa có ảnh xác thực tài khoản */ : reminderArt(REMINDERS[1])) ?? ""} alt="" width={36} height={36} decoding="async" />
      <span><b>{onbCase === "l0" ? "Hoàn tất 2 bước để nhận ưu đãi" : "Còn 1 bước để nhận ưu đãi"}</b><small>{onbCase === "l0" ? "Xác thực tài khoản, liên kết ngân hàng" : "Liên kết ngân hàng để hoàn tất"}</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={() => onbCase === "l0" ? openActivation("current") : showFlow("F26-S01")}>{onbCase === "l0" ? "Hoàn tất" : "Liên kết"}</DlsButton>
    </section>] : []),
    /* user 01/12 (SL điểm vào) "gộp số dư sinh lời và reminder lại 1 screen": chưa bật Sinh lời thì thẻ hiện "Bật ngay" và reminder vẫn hiện; Bật → luồng kích hoạt. */
    ...(longReminder ? [<section key="long" className="lw-home-source" aria-label="Reminder chữ dài">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={reminderArt(REMINDERS[1]) ?? ""} alt="" width={36} height={36} decoding="async" />
      <span><b>Liên kết ngân hàng để nạp rút nhanh hơn</b><small>Chỉ mất 1 phút thôi</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button">Liên kết</DlsButton>
    </section>] : []),
    ...(!gsmTheme /* Huy 15/12 GSM: "bỏ reminder Chi tiêu bằng Sinh lời" — reminder GSM chỉ Smart OTP + Thanh toán tự động */ && !cardOff.includes("earn") && !cardMaint.includes("earn") /* UI-16: Sinh lời bảo trì → không mời bật */ && (earnOn && earnAmount > 0 && !fresh && !earnDefault) /* Huy 15/12 "bỏ cái này (Bật Sinh lời)": Sinh lời chưa bật → thẻ xanh nhô khỏi ví có nút Kích hoạt, không còn reminder Bật Sinh lời */ ? [<section key="earn" className="wd-earn-source lw-home-source" aria-label="Nguồn tiền chính">
      <img src={`/vinclub-visual/service-icons-v2/${gsmTheme ? "gsm" : "vcl"}/earn.png`} /* user 14/12 "trên reminder thì icon gold", GSM theo style Driver Care */ alt="" width={40} height={40} decoding="async" />
      {/* user 02/12 "không phải chi tiêu = sinh lời mà là bật Sinh lời": chưa có Sinh lời → lời mời bật; đã có → giữ lời mời dùng làm nguồn chi tiêu. */}
      <span><b>{earnOn ? "Chi tiêu bằng Sinh lời" : "Bật Sinh lời"}</b><small>{earnOn ? <>Vừa chi tiêu vừa sinh lời <em className="lw-rate-up">đến 5,75%/năm</em></> : <>Tiền nhàn rỗi sinh lời <em className="lw-rate-up">đến 5,75%/năm</em></>}</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={event => { event.stopPropagation(); if (earnOn) setEarnDefault(true); else showEarn("intro") }}>{earnOn ? "Bật" : "Kích hoạt ngay"}</DlsButton>
    </section>] : []),
    ...(!noVpoint && !cardOff.includes("vpoint") ? [<section key="voucher" className="lw-home-source" aria-label="Đổi voucher">
      <img src={serviceVisualUrl("voucher-vpoint")} alt="" width={36} height={36} decoding="async" />
      <span><b>Đổi voucher bằng VPoint</b><small>352 VPoint sắp hết hạn 31/12</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button">Đổi</DlsButton>
    </section>] : []),
    /* user 30/11 "thêm UI cho case nhiều reminder": ?reminders=N (N>2) nối thêm nhắc việc thật vào slider, cùng thẻ, chấm theo số thẻ. */
    ...(reminders > 2 ? REMINDERS.slice(0, reminders - 2) : []).map(item => <section key={item.title} className="lw-home-source" aria-label={item.title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={reminderArt(item) ?? `/ui-templates/sumeria/home/icons/clear/${item.art}@3x.png`} alt="" width={36} height={36} decoding="async" />
      <span><b>{item.title}</b><small>{item.sub}</small></span>
      <DlsButton variant="secondary" size="32" motion="none" type="button">{item.cta}</DlsButton>
    </section>),
  ]

  /* user 04/12 "clone đi" (Type Kích hoạt ví, ?motion=float): ví chưa kích hoạt = cả trang là màn chào kích hoạt, nút mở Onboarding. */
  /* Huy 11/12 "bỏ cái này" (sheet chia sẻ S03): Kích hoạt ngay → thẳng luồng kích hoạt. Giữ cảnh dừng tới khi Home báo lớp kích hoạt đã phủ lên; ngoài Home (chuyển trang) thì không cần. */
  const startActivation = () => {
    setStarting(true)
    let done = false; const settle = () => { if (done) return; done = true; window.removeEventListener("message", onShown); setStarting(false) }
    const onShown = (event: MessageEvent) => { if (event.origin === window.location.origin && event.data?.type === "vinclub:activation-shown") settle() }
    window.addEventListener("message", onShown); window.setTimeout(settle, 8000)
    openActivation("current")
  }
  /* Huy 15/12 "kích hoạt ví GSM ko có cái video này", "chỗ video ko cần thiết ở GSM": video chào kích hoạt chỉ cho VinClub/VinPay; GSM giữ Tiện ích chưa kích hoạt như cũ. */
  if (inactive && !gsmTheme && (query.get("motion") === "float" || query.get("motion") === "ring")) return <>{/* ?motion=ring: bản thử vòng tiền 3D (user 06/12) */}{query.get("motion") === "ring" ? <ActivateRing onStart={startActivation} paused={starting} inHost={query.get("hostTab") === "1"} /> : <ActivateWelcome onStart={startActivation} paused={starting} inHost={query.get("hostTab") === "1"} />}</>
  return <IconSet.Provider value={host}><NavyTint.Provider value={blueTint}><main className="vh-page" data-host-metal={!gsmTheme ? ({ "Thành viên": "member", "Vàng": "gold", "Bạch Kim": "platinum", "Kim Cương": "diamond" } as const)[membershipTier] /* UI-01: thẻ VPoint theo hạng (shader-backdrop chỉ chạy khi có nền shader) */ : undefined} data-earn-rank={earnBenefit.id /* user 27/11 "thẻ phải hiện ngoài home Tiện ích" */} data-home-ui={query.get("homeUI")==="v15"?"v15":undefined} data-wallet-design={walletDesign||undefined} data-light-look={query.get("ll")||undefined} data-light-card={query.get("lc") ?? "pearl"} data-light-bg={query.get("lb") ?? "mist"} data-brand-theme={gsmTheme?"gsm":undefined} /* Huy 16/12 "làm hết giùm cho tao config local", "ví đen trắng background đủ loại": ví đen / kính trắng + 10 nền chọn từ config /gsm-journey */ data-card-tone={gsmTheme ? undefined /* Huy 15/12 "ví đen -> giống VCL trên GSM": thẻ GSM đen như VCL, bỏ deep teal */ : ["graphite","obsidian","midnight","teal","forest"].includes(query.get("card") ?? "") ? query.get("card")! : undefined} data-earn-default={earnDefault||undefined} data-wallet-card={walletTune?.card} data-wallet-picker={isV15||query.get("walletPicker")==="compact"?"compact":undefined} data-tint={blueTint ? "blue" : undefined} data-wallet-approach={query.get("walletApproach")||undefined} data-wallet-look={query.get("walletLook")==="whiteglass"?"whiteglass":query.get("walletLook")==="midnight"?"midnight":undefined} data-stack={query.get("stack") || DEFAULT_PREVIEW_STACK} data-menu-open={menuOpen} data-preview-scale={previewScale} data-skin={activeSkin || undefined} data-mini-app={isMiniApp || undefined} data-embedded={query.get("embedded") === "1" || undefined} data-occasion={occasion && occasion !== "user" ? occasion : undefined} data-mode={viewMode} data-palette={["gold", "luxe"].includes(query.get("palette") ?? "") ? query.get("palette")! : undefined} data-header={headerId} data-visual={visual} data-header-background={unifiedHeader ? "gold" : undefined} data-host={host || undefined} data-host-tab={query.get("hostTab") === "1" || undefined} data-preview-host-bar={query.get("previewHostBar") === "1" || undefined} data-brand={brand || undefined} data-bg={background || undefined} data-card={brand ? card : undefined} data-material={material || undefined} data-shape={walletShape || undefined} style={{ "--icon-accent": iconAccent, ...(brandColor ? { "--brand-bright": brightAccent(brandColor, 66) } : {}), ...(walletColor ? { "--wallet": walletColor } : {}), ...(toneColor ? { "--tone": toneColor } : {}), ...(walletDesign && walletTune ? (() => { const sc = schemeById(walletTune.scheme); return (sc ? { "--wd-page-bg": /* user 27/11 "nền giống nhau ở mọi case" — không đổi nền khi Sinh lời nguồn chính */ (scenePage || sc.page), "--wd-balance-bg": sc.main, "--wd-balance-ink": sc.mainInk, "--wd-earn-bg": sc.earn, "--wd-earn-ink": sc.earnInk } : { "--wd-page-bg": pageBackground(walletTune.bg ?? "glow", walletDesign === "noir") }) as Record<string, string> })() : {}), /* Deck cards = the wallet's cards (Option 1 palette included). */ ...walletCardVars(walletDesign ? walletTune : null) } as React.CSSProperties}> {}
    <header className="vh-workspace-toolbar"><div><Button variant="secondary" size="32" aria-label={menuOpen ? "Ẩn menu" : "Hiện menu"} aria-expanded={menuOpen} aria-controls="vh-workspace-menu" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <PanelLeftClose size={18}/> : <PanelLeftOpen size={18}/>}<span>{menuOpen ? "Ẩn menu" : "Hiện menu"}</span></Button><strong>VinPay · Preview</strong><small>4 màn hình</small></div><div><Dropdown label="Thu phóng" value={previewScale} onChange={setPreviewScale} options={["65", "80", "100"].map(value => ({ value, label: `${value}%` }))} /></div></header>
    {!isV15 && <div className="vh-left" id="vh-workspace-menu" hidden={!menuOpen}>
    <aside className="vh-controls vh-controls-left" aria-label="Giao diện">
      <h1>Giao diện</h1>
      <a href="/ui-templates/sumeria/vsp/visual-library" target="_blank" rel="noreferrer" className="text-foreground-secondary vp-type-caption-m-subtle underline underline-offset-4">Visual library ↗</a>
      <div className="vh-mode" role="group" aria-label="Giao diện">
        <SurfaceIconButton type="button" aria-label="Sáng" title="Sáng" aria-pressed={viewMode === "light"} onClick={() => { setMode("light"); setParam("mode", "") }}><Sun size={18} aria-hidden /></SurfaceIconButton>
        <SurfaceIconButton type="button" aria-label="Tối" title="Tối" aria-pressed={viewMode === "dark"} onClick={() => { setMode("dark"); setParam("mode", "dark") }}><Moon size={18} aria-hidden /></SurfaceIconButton>
      </div>
    </aside>
    <aside className="vh-controls vh-controls-left" aria-label="Xếp thẻ ví">
      <h1>Xếp thẻ ví</h1>
      <div className="vh-stack-pick" role="group" aria-label="Xếp thẻ ví">
        {PREVIEW_STACKS.map(item => <InlineTextButton type="button" key={item.id} aria-pressed={(query.get("stack") || DEFAULT_PREVIEW_STACK) === item.id} onClick={() => setParam("stack", item.id === DEFAULT_PREVIEW_STACK ? "" : item.id)}>{item.label}</InlineTextButton>)}
      </div>
    </aside>
    <aside className="vh-controls vh-controls-left" aria-label="Timeline">
      <h1>Timeline</h1>
      <div className="vh-stack-pick" role="group" aria-label="Timeline">
        {RELEASE_TIMELINES.map(item => <InlineTextButton type="button" key={item.id} aria-pressed={(query.get("timeline") === "1501" ? "1501" : "3112") === item.id} onClick={() => setParam("timeline", item.id === "3112" ? "" : item.id)}>{item.label}</InlineTextButton>)}
      </div>
    </aside>
    {/* Huy 10/12 "đủ case linh vật khóc vui cười": chọn nhanh trạng thái Chuỗi sinh lời (?streak). */}
    <aside className="vh-controls vh-controls-left" aria-label="Linh vật">
      <h1>Linh vật</h1>
      <div className="vh-stack-pick" role="group" aria-label="Linh vật">
        {([["0", "Khóc"], ["3", "Cười"], ["", "Vui"]] as const).map(([v, label]) => <InlineTextButton type="button" key={label} aria-pressed={(query.get("streak") ?? "") === v} onClick={() => setParam("streak", v)}>{label}</InlineTextButton>)}
      </div>
    </aside>
    <aside className="vh-controls vh-controls-left" aria-label="Header visual">
      <h1>Header visual</h1>
      <div className="vh-header-list" role="group" aria-label="Header visual">
        {HEADERS.map((item, index) => MAIN_HEADERS.has(item.id) && <InlineTextButton type="button" key={item.id} title={item.label} aria-label={`${index + 1}. ${item.label}`} aria-pressed={headerId === item.id} onClick={() => { setHeaderId(item.id); setParam("header", item.id === DEFAULT_HEADER ? "" : item.id) }}>{index + 1}</InlineTextButton>)}
      </div>
      <details className="vh-archive" open={!MAIN_HEADERS.has(headerId) || undefined}>
        <summary>Archive ({HEADERS.length - MAIN_HEADERS.size})</summary>
        <div className="vh-header-list" role="group" aria-label="Archive">
          {HEADERS.map((item, index) => !MAIN_HEADERS.has(item.id) && <InlineTextButton type="button" key={item.id} title={item.label} aria-label={`${index + 1}. ${item.label}`} aria-pressed={headerId === item.id} onClick={() => { setHeaderId(item.id); setParam("header", item.id === DEFAULT_HEADER ? "" : item.id) }}>{index + 1}</InlineTextButton>)}
        </div>
      </details>
    </aside>
    <aside className="vh-controls vh-controls-left" aria-label="Gắn vào app">
      <h1>Gắn vào app</h1>
      <div className="vh-control vh-visuals"><div role="group" aria-label="Gắn vào app">
        <InlineTextButton type="button" aria-pressed={!host} onClick={() => { setHost(""); setParam("host", "") }}>VinPay</InlineTextButton>
        {BRANDS.filter(item => PARTNERS.has(item.id)).map(item => <InlineTextButton type="button" key={item.id} aria-pressed={host === item.id} onClick={() => { setHost(item.id); setParam("host", item.id) }}><i style={{ background: item.color }} />{item.label}</InlineTextButton>)}
      </div></div>
    </aside>
    <aside className="vh-controls vh-controls-left" aria-label="Nền">
      <h1>Nền</h1>
      <div className="vh-control vh-visuals"><div role="group" aria-label="Nền">
        <InlineTextButton type="button" aria-pressed={!occasion} onClick={() => pickOccasion("")}>Mặc định</InlineTextButton>
        <InlineTextButton type="button" aria-pressed={occasion === "user"} onClick={() => { if (userPhoto) pickOccasion("user"); photoInput.current?.click() }}>{userPhoto ? "Đổi ảnh của bạn" : "Ảnh của bạn"}</InlineTextButton>
        {OCCASIONS.map(item => <InlineTextButton type="button" key={item.id} aria-pressed={occasion === item.id} onClick={() => pickOccasion(item.id)}>{item.label}</InlineTextButton>)}
        <Input ref={photoInput} type="file" accept="image/*" hidden aria-label="Chọn ảnh nền" onChange={event => { const file = event.target.files?.[0]; if (!file) return; setUserPhoto(URL.createObjectURL(file)); pickOccasion("user"); event.target.value = "" }} />
      </div></div>
    </aside>
    <aside className="vh-controls vh-controls-left" aria-label="Số lượng">
      <h1>Số lượng</h1>
      <div className="vh-control"><p>Trạng thái user</p><div role="group" aria-label="Trạng thái user">
        <InlineTextButton type="button" aria-pressed={!fresh} onClick={() => { setFresh(false); setIntro(false); setParam("state", "") }}>Đang dùng</InlineTextButton>
        <InlineTextButton type="button" aria-pressed={fresh} onClick={() => { setFresh(true); setIntro(true); setParam("state", "new") }}>Mới kích hoạt</InlineTextButton>
      </div></div>
      <Stepper label="Action" values={[1, 2, 3]} value={actions} onChange={setActions} />
      <Stepper label="Reminder" values={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]} value={reminders} onChange={setReminders} />
      <Stepper label="Dịch vụ" values={[1, 2, 3, 4, 5, 6, 7, 8]} value={services} onChange={setServices} />
      <div className="vh-control"><p>Sinh lời</p><div role="group" aria-label="Sinh lời">
        <InlineTextButton type="button" aria-pressed={!earnSetting} onClick={() => setEarnOn(false)}>Chưa bật</InlineTextButton>
        <InlineTextButton type="button" aria-pressed={earnSetting} onClick={() => setEarnOn(true)}>Đã bật</InlineTextButton>
      </div></div>
    </aside>
    </div>}

    <div className="vh-preview-canvas">
    <div className="vh-phone-col">
    <p className="vh-frame-name"><b>01</b> VinPay<small>{preset.note}{hostLabel ? ` · Trên ${hostLabel}` : ""}</small></p>
    <div className="vh-phone" onClickCapture={lockEntry} data-nav-tab={activeTab === "Lịch sử" && miniFlowOpen && coreView === "flow" && flowId.startsWith("F22") ? "history" : undefined} data-wallet-screen data-utility-ready={isV15 && utilityReady || undefined} data-boot={boot || undefined} aria-busy={boot === "loading"}>
      {vpointHelp&&<VPointPaymentGuide mode={vpointHelp} onMode={setVpointHelp} onClose={()=>setVpointHelp(null)}/>}
      {devNote > 0 && <div className="vh-dev-note" role="status" key={devNote}>Tính năng đang được phát triển</div>}
      {netNote === "offline" && <div className="vh-net-toast"><ToastBar type="error" role="alert" title="Không có kết nối" body="Vui lòng kiểm tra lại kết nối internet và thử lại." onClose={() => setNetNote(null)} /></div>}
      <MaintenanceDialog open={netNote === "deeplink"} onClose={() => setNetNote(null)} type="icon" iconType="warning" title="Đã có lỗi xảy ra" description="Không mở được trang này. Bạn hãy thử lại sau nhé!" primaryLabel="Đã hiểu" intent="action" footerProps={{ showSecondary: false, primaryProps: { onClick: () => setNetNote(null) } }} />
      {addBillOpen && <ServiceSwitchSheet groups={["bill"]} onClose={() => setAddBillOpen(false)} onSelect={id => { setAddBillOpen(false); const href = getVasService(id).href; openVas(`${href}${href.includes("?") ? "&" : "?"}entry=add-bill`) }} />}
      {/* Huy 10/12 "an toàn đảm bảo click ko dc", "sao ko có X": sheet mở trong khung Ví (portal vào .wd-root), header có X đóng (closeIcon x cần onBack). */}
      {(trustOpen || earnSheet) && typeof document !== "undefined" && document.querySelector(".wd-root") ? createPortal(<>
      <SheetLai open={earnSheet === "formula"} onClose={() => setEarnSheet(null)} />
      <EarnSheet open={earnSheet === "timing"} title="Thời điểm nhận lợi nhuận" onClose={() => setEarnSheet(null)}><PayoutTimeline className="-my-[var(--vp-space-stack-lg)]" /></EarnSheet>
      <BottomSheet open={trustOpen} onClose={() => setTrustOpen(false)} onBack={() => setTrustOpen(false)} closeIcon="x" title="An toàn và đảm bảo">
        <section className="wd-earn-note vh-trust-sheet" aria-label="Thông tin sản phẩm"><p>{EARN_TRUST_NOTE}</p>
          <div><img src="/sinhloi/result/logo-wealthnet.webp" alt="WealthNet" width={66} height={16} loading="lazy" decoding="async" /><img src="/sinhloi/result/logo-tcc.webp" alt="Techcom Capital" width={108} height={16} loading="lazy" decoding="async" /><img src="/sinhloi/result/logo-tcb.webp" alt="Techcombank" width={98} height={16} loading="lazy" decoding="async" /></div>
        </section>
      </BottomSheet>
      </>, document.querySelector(".wd-root")!) : null}
      <MaintenanceDialog open={linkNote !== null} onClose={() => setLinkNote(null)} type="default" title="Liên kết ngân hàng" description={`Bạn cần liên kết tài khoản ngân hàng để ${linkNote ?? "nạp hoặc rút tiền"}.`} primaryLabel="Thêm ngân hàng" secondaryLabel="Để sau" intent="action" footerProps={{ showSecondary: true, primaryProps: { onClick: () => { setLinkNote(null); showFlow("F26-S01") } }, secondaryProps: { onClick: () => setLinkNote(null) } }} />
      <MaintenanceDialog open={soonNote} onClose={() => setSoonNote(false)} type="icon" iconType="info" title="Sắp ra mắt" description="Tính năng đang được phát triển. Bạn hãy quay lại sau nhé!" primaryLabel="Đã hiểu" intent="action" footerProps={{ showSecondary: false, primaryProps: { onClick: () => setSoonNote(false) } }} />
      <MaintenanceDialog open={maintenanceNote} onClose={() => setMaintenanceNote(false)} type="icon" iconType="warning" title="Tính năng đang bảo trì" description="Bạn hãy quay lại sau nhé!" primaryLabel="Đã hiểu" intent="action" footerProps={{ showSecondary: false, primaryProps: { onClick: () => setMaintenanceNote(false) } }} />
      {historyOpen && <HistoryPanel initial={historyOpen} noVpoint={gsmTheme} onClose={() => setHistoryOpen(null)} />}
      {query.get("hostTab") === "1" && query.get("previewHostBar") !== "1" && <style>{`html body .vh-page[data-host-tab] .wd-root .wd-head [data-status-bar],html body .vh-page[data-host-tab] .wd-root .wd-head [data-status-bar] *{visibility:hidden!important}`}</style>}
      {deck && <WalletDeck memberTier={membershipTier} cards={deck.id === "earn" ? deckCards : deckCards.filter(card => !(card.id === "earn" && card.cta)) /* Huy 15/12 "chưa kích hoạt thì ko swipe dc sang sinh lời" */} initial={deck.id} origin={deck.origin} onClose={() => setDeck(null)} closeIcon={<X size={22} strokeWidth={2.2}/>} returnTarget={walletDesign ? id => document.querySelector<HTMLElement>(`.lw .lw-card[data-kind="${id}"]`) : undefined}/>}
      {(isV15 || stackMode === "32") && stackOpen && <WalletPicker onClose={()=>setStackOpen(false)} closeIcon={<X size={20} strokeWidth={2.2}/>}>
        {([...(query.get("hostTab") === "1" && !noVpoint ? [["vpoint", "VPoint", "12.450", "VPoint khả dụng"]] : []), ["earn", "Số dư Sinh lời", money(`${earnAmount.toLocaleString("vi-VN")}đ`), "Đến 5,75%/năm"], ["balance", "Tài khoản chính", countUp !== null && shown ? `${countUp.toLocaleString("vi-VN")}đ` : money(fresh ? "0đ" : `${balance.toLocaleString("vi-VN")}đ`), "Ví VinPay"]] as [("vpoint" | "earn" | "balance"), string, string, string][]).map(([id, label, value, note], i, all) => {
          return <WalletAssetCard as="button" key={id} className={`vh-card vh-card-${id} vh-sheet-card`} data-member-tier={id==="vpoint"?membershipTier:undefined} aria-current={walletCard === id || undefined} style={{ "--i": i, "--n": all.length } as React.CSSProperties} onPress={event => { if (isV15) pickCard(id,event.currentTarget); else if (id === "earn") { setStackOpen(false); showEarn() } else pickCard(id as "balance" | "vpoint", event.currentTarget) }}>{isV15?<><WalletCardLogo kind={id}/><span>{label}</span><strong>{value}</strong><small>{note}</small></>:id==="vpoint"&&query.get("walletLook")==="whiteglass"?<><div className="vp-home-card gold-stage" aria-hidden="true"><MembershipCardFace tier={membershipTier} points="12.450" showPoints={false}/></div><span>{label}</span><strong>{value}</strong><small>Thanh toán tại điểm chấp nhận VPoint</small></>:<>{isV15&&id!=="vpoint"&&<WalletCardLogo kind={id}/>}<span>{label}</span><strong>{value}</strong><small>{note}</small></>}</WalletAssetCard>
        })}
      </WalletPicker>}
      <div className="vh-scroll">
        {query.get("homeUI")==="v15"?<div className="vh-home-backdrop" aria-hidden="true" inert/>:photoBackdrop ?? shader(false)}{gsmTheme && <div className="vh-gsm-aurora" aria-hidden="true" inert/> /* Huy 15/12: nền aurora GSM chuyển động ở đầu trang */}
        <div className="vh-status">{query.get("previewHostBar") === "1" ? <StatusBar white={walletDesign === "noir"} /> : "9:41"}</div>
        {visual === "revolut" ? revolutHero : <>
        {gsmTheme ? <Header className="vh-gsm-header" centerControl={<img className="vh-gsm-header-logo" src="/brand/vinpay-2026/vinpay-wordmark-white.svg" /* Huy 15/12 "chỉ text thôi ko cần logo": chữ VINPAY cắt từ logo ngang 2026, bỏ dấu V */ alt="VinPay" decoding="async" />} /* Huy 15/12 "VinPay này logo text giống logo": tiêu đề = logo chữ VinPay (bộ 2026, bản trắng trên nền đen), không gõ chữ */ background={false} showStatusBar={false}
          textTheme={earnDefault || (walletDesign === "noir" && (!query.get("lb") || query.get("lb")!.endsWith("dark"))) ? "white" : "default"}
          leading={<WalletIconButton icon="back" label="Quay lại" tone={earnDefault || (walletDesign === "noir" && (!query.get("lb") || query.get("lb")!.endsWith("dark"))) ? "white" : "default"} onClick={() => window.parent.postMessage({ type: "mini-app:close" }, window.location.origin)} />} /* user 30/11 "nút back không giống, to đùng": cùng IconButton back của mọi header app (WalletIconButton), không dùng bản icon-button gốc nét dày */
          /* user 27/11 "thêm noti vào GSM header, bên phải, link qua noti page" → host mở trang Thông báo */
          trailing={/* review 01/12 v.huykm TI-acts-2 "noti thiếu shape tròn giống home": chuông trong nút tròn kính tối 44px như nút Thông báo Home VinClub — ClubButton (DLS, luôn bo tròn, cùng component nút tròn Nạp/Rút · Cài đặt ở Ví Sinh lời) + kiểu nút Cài đặt header Tiện ích; badge đặt ngoài nút để luật kính không xoá nền badge */<div className="vh-header-actions">{!(walletLoading || walletError || walletMaintenance || inactive) && <ClubButton variant="secondary" size="32" className="vh-host-tab-history vh-host-tab-settings" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={toggleBalance}>{/* Huy 15/12 "ẩn hiện để lên cạnh noti" */}<Icon icon={shown ? "view" : "view-off"} size={22} /></ClubButton>}<span className="vh-notification-glyph"><ClubButton variant="secondary" size="32" className="vh-host-tab-history vh-host-tab-settings" aria-label={notificationUnread ? `Thông báo, ${notificationUnread} chưa đọc` : "Thông báo"} onClick={() => window.parent.postMessage({ type: "vinpay:notifications" }, window.location.origin)}><NotificationSolidIcon width={22} height={22} /></ClubButton>{notificationUnread > 0 && <BadgeIndicator type="number" className="vh-notification-badge" aria-hidden>{notificationUnread > 9 ? "9+" : notificationUnread}</BadgeIndicator>}</span></div>} /* user 27/11 "noti sai, xem lại home": cùng icon chuông đặc của Home (DLS icons-home) */ />
        : <header className="vh-header">
          {host && !isMiniApp && query.get("hostBack") !== "1" && <SurfaceIconButton type="button" className="vh-back" onClick={() => document.querySelector(".vh-vinclub-frame")?.scrollIntoView({ block: "start", behavior: "smooth" })} aria-label={`Về ${hostLabel}`}><ChevronLeft size={24} aria-hidden /></SurfaceIconButton>}
          {query.get("hostTab") === "1" && <>{pageNav && /* Huy 10/12 "tiện ích thành 1 page có nút back, hide cái bar cho 31/12", "Tiện ích nằm cạnh back": back về Trang chủ, tiêu đề ngay cạnh */ <WalletIconButton icon="back" label="Quay lại" shape="plain" className="vh-utility-back" tone={earnDefault || (walletDesign === "noir" && (!query.get("lb") || query.get("lb")!.endsWith("dark"))) ? "white" : "default"} onClick={() => window.parent.postMessage({ type: "vinclub:utility-back" }, window.location.origin)} />}<h1 className="vh-host-tab-title">Tiện ích</h1><div className="vh-header-actions">{!gsmTheme && !noHistory && !noServices && <Button variant="secondary" size="32" className="vh-host-tab-history" aria-label="Lịch sử" title="Lịch sử" onClick={() => { if (isV15 || blueTint) { setHistoryOpen(walletCard === "vpoint" ? "vpoint" : "all"); return } setActiveTab("Lịch sử"); setCoreView("flow"); setFlowId("F22-S03"); setMiniFlowOpen(true) }}><Icon icon="clock-01" size={22} />{isV15 && "Lịch sử"}</Button>}{isV15 && !gsmTheme && !inactive /* TI-inactive 01/12 (Trâm "chưa kích hoạt có icon Cài đặt k"): Cài đặt = cài đặt ví, chưa có ví thì không có gì để cài → ẩn, như GSM */ && <Button variant="secondary" size="32" className="vh-host-tab-history vh-host-tab-settings" aria-label="Cài đặt" title="Cài đặt" onClick={showAccount}><DlsIcon icon={Settings01Icon} size={22} aria-hidden/></Button>}</div></>}
          {isMiniApp ? <><Button variant="secondary" size="32" className="vh-level-one-back" aria-label="Quay lại VinClub" onClick={() => window.parent.postMessage({ type: "mini-app:close" }, document.referrer ? new URL(document.referrer).origin : window.location.origin)}><ChevronLeft size={24}/></Button><h1 className="vh-level-one-title">VinPay</h1></> : null}
        </header>}

        <section className="vh-wallet" data-figma-clone={cloneWallet || undefined} aria-label="Tiền của bạn" data-intro={(intro && boot !== "loading" && !walletDesign) || undefined} data-stack-open={stackOpen || undefined} data-stack-pick={stackMode === "24" || stackMode === "28" ? stackPick : undefined} data-stack-drag={stackDrag > 0 || undefined} style={stackMode === "29" ? { "--drag": `${stackDrag}px` } as React.CSSProperties : undefined}>
          {cloneWallet && <link rel="stylesheet" href="/vinclub-assets/wallet-glass.css" />}
          {walletDesign && walletTune && <LeatherWallet skeleton={walletLoading} actionsReady={utilityReady} earnDefault={earnDefault} tune={walletTune} onOpen={(id, card) => { /* review TI-maintenance-wallet: ví bảo trì → bấm thẻ cũng báo bảo trì */ if ((walletMaintenance && id !== "vpoint") || cardMaint.includes(id)) { setMaintenanceNote(true); return } /* user 01/12 "click bật ngay ra onboarding luôn": Sinh lời chưa bật → Giới thiệu, không mở Ví Sinh lời */ if (id === "earn" && !earnOn && !inactive) { showEarn("intro"); return } setDeck({ id, origin: card.getBoundingClientRect() }) }} accounts={([
            /* ?state=inactive (chưa kích hoạt) / ?state=new (số dư 0): one "Nạp ngay" CTA replaces the main actions. */
            /* user 06/12: tên thẻ ở chồng thẻ ví "Tài khoản chính -> VinPay", "Số dư sinh lời -> VinPay Earn" (tag Mặc định đã bỏ theo user 06/12 "thôi bỏ chữ mặc định") */ { id: "balance", label: "Số dư ví" /* Huy 15/12 "V-Smart -> Số dư ví" (trước: GSM tên ví V-Smart) */ /* Huy 10/12: GSM tên ví V-Smart; VinClub "VinPay -> Số dư ví" */, brand: "VinPay", badge: walletMaintenance && !walletError, eye: gsmTheme /* Huy 15/12 "ẩn hiện để lên cạnh noti": GSM đưa nút mắt lên header */ || walletLoading || walletError || walletMaintenance || inactive ? undefined : { shown, onToggle: toggleBalance, icon: <Icon icon={shown ? "view" : "view-off"} size={18} /> }, value: walletError ? "Chưa tải được số dư" : walletMaintenance ? "Đang bảo trì" : inactive ? "Chưa kích hoạt" : money(countUp !== null ? `${countUp.toLocaleString("vi-VN")}đ` : fresh ? "0đ" : `${balance.toLocaleString("vi-VN")}đ`),
              hideOpenHint: walletLoading || inactive || walletError || walletMaintenance,
              /* Not activated → activate first (Home opens its activation flow); empty → top up. */
              cta: walletError ? { label: "Thử lại", icon: "activate", onPress: () => location.reload() } : inactive ? { label: "Kích hoạt ngay", icon: "activate", onPress: () => openActivation() } : undefined,
              /* Số dư 0 (Revolut-style): keep the round actions; the top-up one is renamed and carries a moving light. */
              actions: [fresh ? { label: "Nạp tiền ngay", glow: true, icon: <Plus size={22} strokeWidth={2.2} aria-hidden />, onPress: () => showFlow(ACTION_FLOW["Nạp / Rút"]) /* Huy 15/12 "nạp tiền phải vào nạp tiền chứ": mở luồng Nạp tiền, không chạy hiệu ứng nạp giả */ } : { label: "Nạp / Rút", icon: <ArrowUpDown size={22} strokeWidth={1.8} aria-hidden />, onPress: () => showFlow(ACTION_FLOW["Nạp / Rút"]) },
                ...(!gsmTheme ? [{ label: "Chuyển tiền", icon: <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden />, onPress: () => showFlow(ACTION_FLOW["Chuyển tiền"]) }] : []),
                { earn: true, label: gsmTheme && !earnOn ? "Kích hoạt Sinh lời" : "Sinh lời" /* Huy 15/12 "phải 2 button trên dưới", "nạp tiền ngay là secondary": GSM ví 0đ chưa bật Sinh lời → Kích hoạt Sinh lời là nút chính ở trên */, icon: <DlsIcon icon={EARN_GROWTH_ICON} size={22} /> /* user 30/11 "icon outline con heo": nút Sinh lời cùng kiểu icon nét với Nạp/Rút · Chuyển · VPoint */, onPress: () => { if (cardMaint.includes("earn")) { setMaintenanceNote(true); return } if (!earnOn && !inactive) { showEarn("intro"); return } const card = document.querySelector(".lw"); if (card) setDeck({ id: "earn", origin: card.getBoundingClientRect() }) } },
                ...(gsmTheme ? [] : noVpoint ? [] /* Huy 10/12 "bỏ nhận luôn": ẩn VPoint thì không thay bằng Nhận */ : [{ label: "VPoint", icon: /* user 14/12 "LOGO VPOINT": nút VPoint dùng logo VPoint (cánh chim vàng) thay icon hộp quà */ <img src="/wallet-logo/logo-vpoint.webp" alt="" aria-hidden width={24} height={24} decoding="async" style={{ objectFit: "contain" }} />, onPress: () => { if (cardMaint.includes("vpoint")) { setMaintenanceNote(true); return } const card = document.querySelector(".lw"); if (card) setDeck({ id: "vpoint", origin: card.getBoundingClientRect() }) } }])].filter(action => !actionOff(action.label)).filter(action => !(gsmTheme && "earn" in action && earnOn)) /* Huy 16/12 "miễn sinh lời chưa KH thì vẫn còn CTA": ví có tiền vẫn hiện Kích hoạt Sinh lời */ /* Huy 15/12 "phải 2 button trên dưới": GSM chỉ hiện nút Sinh lời khi ví 0đ chưa bật Sinh lời */.sort((a, b) => gsmTheme && !earnOn ? Number("earn" in b) - Number("earn" in a) : 0) /* Huy 15/12 "bỏ button ko phải bỏ thẻ": GSM bỏ nút Sinh lời trên thẻ Số dư ví (kể cả ví 0đ), thẻ Sinh lời giữ nguyên */.filter(action => !fresh || !!action.glow || ("earn" in action && !earnOn) /* Huy 15/12 "button kích hoạt … move xuống dưới cái Nạp tiền ngay" */ /* Huy 15/12 "chưa nạp tiền CTA nạp tiền ngay center và có border sáng xung quanh": ví 0đ chỉ còn 1 nút Nạp tiền ngay ở giữa */).map(action => fresh && !earnOn ? (action.label === "Sinh lời" ? { ...action, label: "Kích hoạt Sinh lời", glow: true } : { ...action, glow: false }) : action).sort((a, b) => Number(!!b.glow) - Number(!!a.glow)) /* Huy 15/12 "kích hoạt sinh lời primary, nạp tiền ngay second" */.map(needLink).slice(0, actCount).map(action => (action.label === "Sinh lời" && cardMaint.includes("earn")) || (action.label === "VPoint" && cardMaint.includes("vpoint")) ? { ...action, locked: true } /* UI-16: nút tới thẻ bảo trì mờ, bấm vẫn báo dialog (Huy 03/12) */ : blockMaintenance(action)) },
            { id: "earn", label: "Số dư sinh lời" /* Huy 15/12 "Số dư ví / Số dư sinh lời / Số dư VPoint — sửa tất cả": mọi brand cùng tên (trước: GSM "Sinh lời") */ /* Huy 10/12: GSM V-Smart Earn; VinClub "VinPay Earn -> Số dư sinh lời" */, brand: "Sinh lời", badge: (walletMaintenance || cardMaint.includes("earn")) && !walletError && !earnError, value: earnError ? "Chưa tải được" : walletError ? "••••••" : walletMaintenance || cardMaint.includes("earn") ? "Đang bảo trì" : inactive ? "Chưa kích hoạt" : earnOn ? money(`${earnAmount.toLocaleString("vi-VN")}đ`) : "Kích hoạt ngay", promo: !cardMaint.includes("earn") && (inactive || !earnOn) ? `Lên đến ${EARN_RATE}` : undefined, rate: !cardMaint.includes("earn") && (inactive || !earnOn) ? `Lên đến ${EARN_RATE}` : undefined, stripNote: earnError ? "Chưa tải được" : undefined, stripAction: walletError || earnError ? "Thử lại" : cardMaint.includes("earn") ? undefined : !inactive && !earnOn ? "Kích hoạt ngay" /* Huy 15/12 "chỗ sinh lời là kích hoạt ngay" */ : undefined,
              /* user 27/11 "nạp rút là 1 action ko chia 2" — chỉ GreenSM ("chỉ đổi cho GSM ko đổi VCL"); VinClub giữ 3 nút tròn */ actions: gsmTheme ? [{ label: "Nạp / Rút", icon: <Icon icon="arrow-up-down" size={22} />, onPress: () => showEarn("deposit") }, { label: earnOn ? "Sinh lời" : "Bật", icon: <DlsIcon icon={EARN_GROWTH_ICON} size={22} /> /* user 30/11 "icon outline con heo": nút Sinh lời cùng kiểu icon nét với Nạp/Rút · Chuyển · VPoint */, onPress: () => showEarn() }] : /* user 27/11 "giống các case khác ở VCL: Nạp/Rút · Chuyển · Sinh lời · VPoint" */ [fresh ? { label: "Nạp tiền", glow: true, icon: <Plus size={22} strokeWidth={2.2} aria-hidden />, onPress: () => firstDeposit({ currentTarget: document.querySelector(".lw") } as unknown as React.MouseEvent<HTMLElement>) } : { label: "Nạp / Rút", icon: <ArrowUpDown size={22} strokeWidth={1.8} aria-hidden />, onPress: () => showFlow(ACTION_FLOW["Nạp / Rút"]) },
                ...(!gsmTheme ? [{ label: "Chuyển tiền", icon: <ArrowUpRight size={22} strokeWidth={1.8} aria-hidden />, onPress: () => showFlow(ACTION_FLOW["Chuyển tiền"]) }] : []),
                { label: "Sinh lời", icon: <DlsIcon icon={EARN_GROWTH_ICON} size={22} /> /* user 30/11 "icon outline con heo": nút Sinh lời cùng kiểu icon nét với Nạp/Rút · Chuyển · VPoint */, onPress: () => { if (cardMaint.includes("earn")) { setMaintenanceNote(true); return } if (!earnOn && !inactive) { showEarn("intro"); return } const card = document.querySelector(".lw"); if (card) setDeck({ id: "earn", origin: card.getBoundingClientRect() }) } },
                ...(gsmTheme ? [] : noVpoint ? [] /* Huy 10/12 "bỏ nhận luôn": ẩn VPoint thì không thay bằng Nhận */ : [{ label: "VPoint", icon: /* user 14/12 "LOGO VPOINT": nút VPoint dùng logo VPoint (cánh chim vàng) thay icon hộp quà */ <img src="/wallet-logo/logo-vpoint.webp" alt="" aria-hidden width={24} height={24} decoding="async" style={{ objectFit: "contain" }} />, onPress: () => { if (cardMaint.includes("vpoint")) { setMaintenanceNote(true); return } const card = document.querySelector(".lw"); if (card) setDeck({ id: "vpoint", origin: card.getBoundingClientRect() }) } }])].filter(action => !actionOff(action.label)).map(blockCard("earn")) },
            { id: "vpoint", label: "Số dư VPoint" /* Huy 15/12 "Số dư ví / Số dư sinh lời / Số dư VPoint" */, brand: "VinClub", badge: cardMaint.includes("vpoint"), value: cardMaint.includes("vpoint") ? "Đang bảo trì" : !shown ? "••••••" /* UI-09: ẩn số dư thì ẩn cả VPoint */ : fresh ? "0" : VPOINT_BALANCE.toLocaleString("vi-VN"), stripAction: fresh && !cardMaint.includes("vpoint") ? "Nạp VPoint" : undefined,
              actions: VPOINT_ACTIONS.map(action => ({ label: action.title, icon: action.title === "Thanh toán" ? <DlsIcon icon={QrCodeIcon} size={22} aria-hidden /> : action.title === "Đổi ưu đãi" ? <VoucherIcon /> : <Icon icon={action.icon} size={22} />, onPress: action.title === "Thanh toán" ? () => setVpointHelp("guide") : action.title === "Đổi ưu đãi" ? () => document.querySelector(".vh-services")?.scrollIntoView({ behavior: "smooth", block: "start" }) : () => setDevNote(Date.now()) })).map(blockCard("vpoint")) },
          ] as Parameters<typeof LeatherWallet>[0]["accounts"]).filter(account => !(noVpoint && account.id === "vpoint") && !cardOff.includes(account.id))} />}
          {stackMode === "28" && <Tab className="vh-stack-tabs" label="Loại tiền" variant="secondary" size="32" activeTab={stackPick} onTabChange={value => setStackPick(value as typeof stackPick)} tabs={[{ value: "balance", label: "Số dư" }, { value: "earn", label: "Sinh lời" }, ...(!noVpoint ? [{ value: "vpoint", label: "VPoint" }] : [])]} />}
          <div className="vh-wallet-back" />
          <div key={`${headerId}-${host}`} className="vh-cards" data-animate={anim > 0} data-front={walletCard} data-flying={flying ?? undefined} data-lift={lift ?? undefined} onKeyDown={event=>{if(isV15&&event.target===event.currentTarget){return}if(isV15&&(event.key==="Enter"||event.key===" ")&&!(event.target as HTMLElement).closest("button")){event.preventDefault();(event.target as HTMLElement).click()}}} onClickCapture={stackTap} {...stackPointer}>
            {query.get("hostTab") === "1" && !noVpoint && <WalletAssetCard as={isV15?"button":"div"} aria-label={isV15?"Xem VPoint":undefined} className="vh-card vh-card-vpoint" data-member-tier={membershipTier}>{isV15?<><WalletCardLogo kind="vpoint"/><span>VPoint · Thanh toán</span><strong>12.450</strong><ChevronRight className="vh-card-entry-chevron" size={16} aria-hidden="true"/></>:query.get("walletLook")==="whiteglass"?<div className="vp-home-card gold-stage"><MembershipCardFace tier={membershipTier} points="12.450"/><span className="vp-card-summary"><span>VPoint <small className="vp-card-payment-label">· Thanh toán</small></span><strong>12.450</strong></span></div>:<><span>VPoint <small className="vp-card-payment-label">· Thanh toán</small></span><strong>12.450</strong></>}</WalletAssetCard>}
            <WalletAssetCard as="button" key={`earn-${anim}`} className="vh-card vh-card-earn" data-earning={(earnOn && earnAmount > 0) || undefined} aria-label={isV15?(!(earnOn && earnAmount > 0)?"Bật sinh lời":"Xem Sinh lời"):undefined} onPress={()=>showEarn()}>{isV15&&<WalletCardLogo kind="earn"/>}<span>Số dư Sinh lời</span><strong key={String(shown)}>{earnOn ? money(`${earnAmount.toLocaleString("vi-VN")}đ`) : "Kích hoạt ngay"}</strong>{isV15&&<ChevronRight className="vh-card-entry-chevron" size={16} aria-hidden="true"/>}</WalletAssetCard>
            <WalletAssetCard key={`balance-${anim}`} className="vh-card vh-card-balance" role={isV15?"button":undefined} tabIndex={isV15?0:undefined} aria-label={isV15?"Xem tài khoản chính":undefined}>
              {isV15&&<WalletCardLogo kind="balance"/>}
              <span>Tài khoản chính{isV15&&<ChevronRight className="vh-balance-entry-chevron" size={16} aria-hidden="true"/>}</span>
              
              <strong key={String(shown)}>{countUp !== null && shown ? `${countUp.toLocaleString("vi-VN")}đ` : money(fresh ? "0đ" : `${balance.toLocaleString("vi-VN")}đ`)}</strong>
              <SurfaceIconButton type="button" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={toggleBalance}><Icon icon={shown ? "view" : "view-off"} size={18} /></SurfaceIconButton>
            </WalletAssetCard>
          </div>
          {flight && <div className="vh-wallet-sheet vh-wallet-flight" aria-hidden><div ref={flightRef} className={`vh-card vh-card-${flight.id} vh-sheet-card`} data-member-tier={flight.id==="vpoint"?membershipTier:undefined} style={{ "--i": 0, left: flight.from.left, top: flight.from.top, width: flight.from.width, height: flight.from.height, right: "auto" } as React.CSSProperties}>{flight.id==="vpoint"&&query.get("walletLook")==="whiteglass"?<div className="vp-home-card gold-stage"><MembershipCardFace tier={membershipTier} points="12.450"/></div>:<><span>{flight.label}</span><strong>{flight.value}</strong><small>{flight.note}</small></>}</div></div>}
          {/* The legacy "white VinPay card flies in" intro and fund glow belong to the old card stack, not the iteration wallet. */}
          {intro && boot !== "loading" && !walletDesign && <div className="vh-intro" onClick={finishIntro}>
            <div className="vh-intro-card">
              <div className="vh-card vh-card-balance vh-intro-front">
                <span>Tài khoản chính</span>
                <strong>0đ</strong>
                
              </div>
              <div className="vh-card vh-card-balance vh-intro-back">
                <b>VinPay</b>
                <small>Ví của bạn đã sẵn sàng</small>
              </div>
            </div>
          </div>}
          {isV15 ? <div className="vh-pocket-shadow"><div className="vh-pocket" ref={pocketRef} style={{"--utility-pocket-cutout":`path("${utilityPocketCutout(pocketW,pocketH)}")`} as React.CSSProperties}/></div> : <WalletPocket width={pocketW} viewWidth={walletShape?346:pocketW} stretched={Boolean(walletShape)} pocketRef={pocketRef} clipPath={pocketW!==346&&!walletShape?`path("${headerId==="glass"&&query.get("hostTab")==="1"?pocketClip(pocketW).split("V59")[0]+`V93H0Z`:pocketClip(pocketW)}")`:undefined} rim={walletShape?POCKET_RIMS[walletShape]:headerId==="glass"&&query.get("hostTab")==="1"?pocketClip(pocketW).split("V59")[0]:pocketRim(pocketW)}/>}
          {/* Chưa nạp: the light pulsing under the card stays (only the legacy white-card intro is off for the iteration wallet). */}
          {fresh && <i className="vh-fund-glow" aria-hidden />}
          <WalletActions key={`${headerId}-${host}-${mode}-${fresh}-${intro}-${walletCard}`} data-count={walletActions.length} data-fresh={fresh || undefined} data-card={walletCard} aria-label={walletCard === "vpoint" ? "Thao tác VPoint" : "Thao tác ví"} items={walletActions.map(action=>({label:action.title,icon:(isV15?(action.title==="Quét QR"?<DlsIcon icon={QrCodeIcon} size={24} aria-hidden/>:<Icon icon={action.icon} size={24}/>):walletCard==="vpoint"&&action.title==="Thanh toán"?<DlsIcon icon={QrCodeIcon} size={24} aria-hidden/>:walletCard==="vpoint"&&action.title==="Đổi ưu đãi"?<VoucherIcon/>:walletCard==="vpoint"?<Icon icon="money-send-02" size={24}/>:<span className="vp-original-action-icon"><Icon icon={action.icon} size={24}/></span>),subtitle:walletCard==="vpoint"&&action.title==="Thanh toán"?"bằng VPoint":undefined,onPress:(fresh ? firstDeposit : action.title==="Quét QR" ? showScan : action.title==="Sinh lời"?()=>showEarn():walletCard === "vpoint" ? () => {if(action.title==="Thanh toán")setVpointHelp("guide");else if(action.title==="Đổi ưu đãi")document.querySelector(".vh-services")?.scrollIntoView({behavior:"smooth",block:"start"});else setDevNote(Date.now())} : () => showFlow(ACTION_FLOW[action.title]))}))}/>
        </section>
        </>}

        {!isV15 && reminders > 0 && (walletCard === "vpoint" ? <Reminders key="vpoint" count={VPOINT_REMINDERS.length} list={VPOINT_REMINDERS} onOpen={setOverlayTop} /> : <Reminders key="balance" count={reminders} onOpen={setOverlayTop} />)}
        <div className="vh-sheet" data-card={walletCard} data-recent-only={recentOnly || undefined}>
          {/* Reminders at the top of the sheet (iteration wallet), original glass reminder style: "Trả bằng Sinh lời" first while Sinh lời has money and is not the default source. */}
          {/* Home: black "Sinh lời as main funding source" card (same state as the deck card). */}
          {/* user 27/11 "thôi để như cũ đi đừng xếp chồng": gợi ý về slider ngang + chấm như cũ; gợi ý Sinh lời vẫn ẩn sau khi Bật. */}
          {walletDesign && walletTune && sheetLoading && <div className="lw-home-slider vh-sheet-skeleton" role="status" aria-label="Đang tải gợi ý"><div className="vh-tile-skeleton vh-tile-skeleton-row"><Skeleton variant="circle" width={32} height={32}/><span><Skeleton width={150} height={14}/><Skeleton width={200} height={12}/></span></div></div>}
          {/* Huy 10/12 "sao có cái này vậy / icon sai / card có border đâu / icon sai quá bé": nhắc Kích hoạt Smart OTP là thẻ reminder riêng ở đầu khu reminder
              (không trượt chung slider gợi ý, không lẫn vào Giao dịch gần đây); có viền; icon = minh hoạ kính Smart OTP (otp-setup, cùng ảnh màn Kích hoạt Smart OTP) đủ cỡ icon reminder. */}
          {false && walletDesign && walletTune && !sheetLoading && !inactive && otpReminder && <section className="lw-otp-reminder" aria-label={REMINDERS[0].title}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={reminderArt(REMINDERS[0]) ?? ""} alt="" width={40} height={40} decoding="async" />
            <span><b>{REMINDERS[0].title}</b><small>{REMINDERS[0].sub}</small></span>
            <DlsButton variant="secondary" size="32" motion="none" type="button" onClick={openSmartOtp}>{REMINDERS[0].cta}</DlsButton>
          </section>}
          {walletDesign && walletTune && !sheetLoading && !inactive && !noReminder && homeSuggestions.length > 0 && <div className="lw-home-slider" aria-label="Gợi ý">
            <div className="lw-home-track" onScroll={e => { const el = e.currentTarget; setHomeSlide(Math.round(el.scrollLeft / el.clientWidth)) }}>{homeSuggestions}</div>
            {homeSuggestions.length > 1 && <div className="lw-home-dots" aria-hidden>{homeSuggestions.map((_, n) => <i key={n} data-on={n === homeSlide || undefined} />)}</div>}
          </div>}
          {/* lịch sử 5 giao dịch nằm dưới reminder */}
          {/* user 14/12 "xóa nhé GSM ko có cái này" (Dịch vụ · Hóa đơn & điện thoại): GreenSM không có khu Dịch vụ / ô dịch vụ nào, kể cả khi cấu hình ?services hay hóa đơn chưa kiểm tra. */}
          {recentOnly && <RecentTransactions gsm={gsmTheme} none={inactive || fresh || noHistory /* Huy 15/12 config "Chưa có giao dịch" */ || (newUser && ownTx.length === 0)} own={newUser ? ownTx : undefined} extra={ownTx /* Huy 15/12 "sao giao dịch ko đổi": giao dịch nạp vừa làm luôn lên đầu danh sách */} onSeeAll={() => setHistoryOpen("money")} />/* user 27/11: chưa kích hoạt / chưa nạp → chưa có giao dịch *//* user 27/11 "thiếu nút xem tất cả để vào lịch sử giao dịch" */}
{false && walletDesign && walletTune && walletReminders.length > 0 && <section key={walletReminders[0].title} className="vh-stack lw-reminders" data-multiple={walletReminders.length > 1} aria-label="Cần hoàn tất">
            {walletReminders.length > 1 && <><i data-layer="3" /><i data-layer="2" /></>}
            {/* Top card acts directly: "Trả bằng Sinh lời" makes Sinh lời the default source; others open the list. */}
            <button type="button" onClick={() => { const top = walletReminders[0]; if (top.title === earnReminder.title) { setEarnDefault(true); return } /* Prototype: other reminders are marked done and the next one slides in. */ setRemDone(done => [...done, top.title]) }}><ReminderCard reminder={walletReminders[0]} /></button>
          </section>}
        {isV15&&walletCard==="earn"?<EarnSheetContent enabled={earnOn} onDetails={()=>showEarn()} activity={historyRows().filter(row=>row.kind==="money"&&/sinh lời/i.test(`${row.title} ${row.sub}`))}/>:isV15&&walletCard==="vpoint"?<VPointContent onGuide={()=>setVpointHelp("guide")}/>:walletDesign?(gsmTheme ? null : sheetLoading ? <section className="fw-grid vh-sheet-skeleton" role="status" aria-label="Đang tải dịch vụ">{[0, 1].map(i => <div key={i} className="vh-tile-skeleton"><Skeleton width={72} height={16}/><Skeleton width={110} height={12}/><Skeleton variant="circle" width={64} height={64} className="vh-tile-skeleton-art"/></div>)}</section> : <UtilityWidgets legacyTiles={legacyTiles} billSaved={billSaved} services={servicesCount} onAllServices={showAllServices} onDev={() => setDevNote(Date.now())} extra={tilesCase === "soon" || tilesCase === "odd" ? tilesCase : undefined} promo={promoCase} onSoon={() => setSoonNote(true)} soon={servicesSoon} off={svcOff} count={noServices ? 0 : widgetCount} /* TI-inactive 01/12 (Trâm "chưa kích hoạt có group Hóa đơn, Bảo hiểm k"): vẫn hiện để biết ví làm được gì, nhưng ở trạng thái chưa dùng (chưa có ví thì chưa có hóa đơn/hợp đồng); bấm ô nào cũng mở luồng kích hoạt ví — như điểm vào Bảo hiểm khi chưa có ví (insurance/entry no-wallet → /driver-care/activate). */ {...(inactive ? { gate: openActivation } : {}) /* user 02/12 "gửi yêu cầu hỗ trợ để trong profile": bỏ dòng hỗ trợ ở Tiện ích — vào từ Cài đặt › Liên hệ hỗ trợ */} onLoan={() => { setCoreView("loan"); setMiniFlowOpen(true) }} style={(["bento", "live", "metal", "glass", "line", "emboss", "stamp"].includes(query.get("us") ?? "") ? query.get("us") : "live") as SvcStyle} has={(() => { /* ?uw=bill,ins,loan,train (each = đã dùng); "both" = all; "none" = all new. */ const uw = query.get("uw") ?? "both"; const on = (k: string) => uw === "both" || uw.split(",").includes(k); return { bill: on("bill"), insurance: on("ins"), loan: on("loan"), train: on("train") } })()} onBills={openBills} billUnchecked={billUnchecked} onCheckBill={checkBill} onInsurance={()=>{setCoreView("insurance");setMiniFlowOpen(true)}} insuranceMaintenance={featureMaintenance} onMaintenance={()=>setMaintenanceNote(true)}/>):<section className="vh-services" aria-label="Dịch vụ" data-layout={query.get("svcLayout")??"grid"}><Services iconStyle={query.get("svcIcons")==="outline"?"outline":query.get("svcIcons")==="duotone"?"duotone":"current"} layout={(query.get("svcLayout")??"grid") as ServiceLayout} svcArt={query.get("svcArt")==="clay"?"clay":"chrome"} count={services} lead={VPOINT_USES} onEarn={()=>showEarn()} onBills={(type)=>{setBillService(type);setVasPath(vasBillsEntry(type));setPaymentEntry("bills");setCoreView("bills");setMiniFlowOpen(true)}} /></section>}
        {/* "Dành cho bạn" is dropped for the iteration wallet (widgets cover it). */}
        {!walletDesign&&(isV15&&walletCard==="balance"||!isV15)&&(!isV15&&walletCard === "vpoint" ? <VPointContent onGuide={()=>setVpointHelp("guide")}/> : <>

        <section className="vh-offers" aria-label="Dành cho bạn">
          <h2>Dành cho bạn</h2>
          <Promo onClick={()=>showEarn()} label="SINH LỜI" title="Vừa chi tiêu vừa sinh lời" sub="Đến 5,75%/năm" art="saving" cta={earnOn ? "Xem chi tiết" : "Khám phá"} />
          <Promo label="VAY LINH HOẠT" title="Chủ động cho những dự định mới" sub="Khám phá giải pháp vay linh hoạt" art="loan" />
        </section>
        </>)}
        </div>
      </div>

      {/* user 2026-11-25 "GSM là thanh riêng": bản GreenSM dùng GsmIslandBar (Home · QR · Profile); ?nav=1 bản thường = thanh 3 nút */}
      {navBar && gsmTheme ? (inactive ? null : <GsmIslandBar onChange={value => { if (value === "profile") showAccount() }} onScan={gsmDriver || scanOff ? undefined : () => showFlow("F10-S01")} />) : navBar ? <nav className="vh-bar vh-bar-host" data-tab-count="3" aria-label="Điều hướng chính" style={{ display: "flex" }}>
        <i className="vh-tab-pill" aria-hidden />
        <button type="button" aria-current="page"><DlsIcon icon={Home01Icon} size={24} strokeWidth={1.8} aria-hidden /><small>Home</small></button>
        <span className="vh-main-item"><button type="button" aria-label="Quét QR" onClick={() => showFlow("F10-S01")}><DlsIcon icon={QrStrokeIcon} size={28} strokeWidth={1.5} aria-hidden /><i className="vh-scan-beam" aria-hidden /></button></span>
        <button type="button" onClick={showAccount}><DlsIcon icon={UserIcon} size={24} strokeWidth={1.8} aria-hidden /><small>Profile</small></button>
      </nav> : <WalletGlassBar className="vh-bar" aria-label="Điều hướng chính" bottomFade={query.get("hostTab") !== "1"}
        items={TABS.map(tab => ({ value: tab.title, label: tab.title, icon: <Icon icon={tab.icon} />, activeIcon: <Icon icon={tab.activeIcon ?? tab.icon} /> }))}
        activeItem={activeTab} onItemChange={selectTab}
        mainItem={{ label: "Quét QR", onClick: () => showFlow("F10-S01"), icon: <><DlsIcon icon={QrStrokeIcon} size={28} strokeWidth={1.5} aria-hidden /><i className="vh-scan-beam" aria-hidden /></> }} />}
      <div className="vh-indicator" />
      
      {overlayTop !== null && <div className="vh-overlay" role="dialog" aria-modal="true" aria-label="Nhắc nhở" onClick={() => setOverlayTop(null)}>
        {(() => { const open = walletDesign && remList ? remList : walletCard === "vpoint" ? VPOINT_REMINDERS : REMINDERS.slice(0, reminders); return <div style={{ marginTop: Math.max(dlsSpacing["space-section-break-spacious"] + dlsSpacing["space-inline-lg"], Math.min(Math.round(overlayTop / dlsSpacing["space-detail-gap"]) * dlsSpacing["space-detail-gap"], dlsLayout["vp-light"]["layout-phone-preview-height"] - (dlsSize["vp-light"]["size-60"] + dlsSpacing["space-inline-lg"]) * open.length - dlsSpacing["space-section-group-gap"])) }}>{open.map(item => item.title === earnReminder.title ? <button type="button" key={item.title} className="vh-reminder-action" onClick={() => { setEarnDefault(true); setOverlayTop(null) }}><ReminderCard reminder={item} /></button> : <ReminderCard key={item.title} reminder={item} />)}</div> })()}
      </div>}
    {/* Huy 15/12 "click vào mọi thứ ra màn trắng quá nhiều nhất là nạp rút chuyển tiền": nguyên nhân — luồng mở trong iframe chỉ được tạo lúc bấm, trang con phải tải (và ở dev phải biên dịch) từ đầu nên trắng 1–3 giây. Tải ngầm sẵn các trang Nạp / Rút, Chuyển tiền, Sinh lời sau khi Tiện ích hiện xong để lần bấm đầu đã có sẵn mã. */}
    {flowWarm && <div className="vh-flow-warm" aria-hidden="true">{[`${new URL("/core-wallet/transfer", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&canvas=native&fit=viewport&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}`, `${new URL("/sinhloi/deposit-withdraw", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&from=vinpay&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}`, `${new URL("/sinhloi/intro", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&from=vinpay&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}` /* tải sẵn Giới thiệu Sinh lời: bấm thẻ/nút Kích hoạt Sinh lời vẽ nhanh */, `${CORE_PAYMENT}?flow=F01&state=F01-S01&embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}`].map(src => <iframe key={src} src={src} tabIndex={-1} title="" loading="eager" />)}</div>}
    {gsmTheme && <section ref={earnIntroSection} className="vh-mini-flow" data-core-view="earn" aria-hidden={!(miniFlowOpen && coreView === "earnIntro")} inert={!(miniFlowOpen && coreView === "earnIntro")} style={miniFlowOpen && coreView === "earnIntro" ? { background: "transparent" } : { background: "transparent", opacity: 0, pointerEvents: "none" } /* Giới thiệu Sinh lời GSM tải sẵn, ẩn; mở = hiện ngay */}><iframe ref={earnIntroFrame} key={earnIntroKey} src={`${new URL("/sinhloi/intro", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&from=vinpay&brand=gsm&theme=${viewMode}&earnBalance=${earnOn ? earnAmount : 0}&walletBalance=${fresh ? 0 : balance}${tierEarn ? `&earnTier=${encodeURIComponent(query.get("earnTier") ?? "base")}` : ""}&peekWait=1${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}`} title="VinPay · Sinh lời tự động" /></section>}
    {miniFlowOpen && coreView !== "earnIntro" && <section className="vh-mini-flow" data-core-view={coreView} style={coreView === "earn" && earnPath === "intro" && earnPeek ? { background: "transparent" } : undefined /* Huy 15/12 "thẻ kết nối với onboarding": lớp phủ trong suốt lúc trang Giới thiệu đang tải → ví vẫn hiện, không chớp trắng; trang tự vẽ nền ví + thẻ đúng chỗ */} data-transfer-ready={transferReady||undefined} data-transfer-closing={transferClosing||undefined} role="dialog" aria-modal="true" aria-label={coreView === "bills" ? "Hóa đơn" : coreView === "earn" ? "Sinh lời tự động" : coreView === "account" ? "Tài khoản VinPay" : coreView === "vpoint" ? "VPoint" : coreView === "voucher" ? "Đổi ưu đãi" : activeFlow.title}>
      {!isV15 && (photoBackdrop ?? shader(true))}
      {coreView==="bills"&&paymentEntry!=="qr"?/* Hóa đơn = VAS mới (/vas/home, UI Chuyển tiền); luồng BillPayFlow cũ đã gỡ. VAS "Quay lại" gửi vsp:home → closeCore. */<iframe ref={miniFlowFrame} key="vas" src={`${CORE_APP_ORIGIN}${vasPath}${vasPath.includes("?") ? "&" : "?"}live=1&embedded=1&hostCanvas=sumeria&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}`} title="VinPay · Thanh toán hóa đơn" />:coreView==="bills"?<PaymentsFlow entry={paymentEntry} onReceive={paymentEntry==="qr"?()=>showFlow(ACTION_FLOW["Nhận tiền"]):undefined} initialBillType={billService} initialCustomer={billCustomer} onClose={closeCore}/>:(<iframe ref={miniFlowFrame} key={`${coreView}-${flowId}-${earnPath}-${vpointFlow}`} src={coreView === "loan" ? `${new URL("/cash-loan/external/onboarding-intro", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}` : coreView === "insurance" ? `${new URL("/insurance", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}` /* user 30/11 "lỗi header": như Vay — khung Prototype không vẽ status bar cho iframe, trang tự chừa */ : coreView === "transfer" ? `${new URL("/core-wallet/transfer", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&canvas=native&fit=viewport&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}&walletBalance=${transferBalances.wallet}&earnBalance=${transferBalances.earn}` : coreView === "earn" ? `${new URL(earnPath === "intro" ? "/sinhloi/intro" : earnPath === "settings" ? "/sinhloi/thong-tin" : earnPath === "history" ? "/sinhloi/history" : "/sinhloi/deposit-withdraw", CORE_PAYMENT)}?embedded=1${earnPath === "withdraw" ? "&tab=withdraw" : "" /* Huy 15/12 "onboarding ko ok bỏ đi, onboarding sinh lời thay thành cái hiện tại": bỏ màn chào động (welcome=1), vào thẳng Giới thiệu Sinh lời */}&hostCanvas=sumeria&from=vinpay&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}&earnBalance=${earnOn ? earnAmount : 0}&walletBalance=${fresh ? 0 : balance}${tierEarn ? `&earnTier=${encodeURIComponent(query.get("earnTier") ?? "base")}` : ""}${earnPath === "intro" ? earnPeek : ""}${query.get("hostTab") === "1" ? "&hostStatus=1" /* Huy 15/12: Sinh lời trong khung Home host bị hai status bar chồng (9:41 đôi) */ : ""}` : coreView === "vpoint" ? `${new URL("/core-wallet/vpoint", CORE_PAYMENT)}?flow=${vpointFlow}&embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}` : coreView === "voucher" ? `${new URL("/core-wallet/voucher", CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=${gsmTheme ? "gsm" : "vsp"}&theme=${viewMode}${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}` : coreView === "account" ? `${new URL(accountPath.startsWith("/core-wallet/") ? accountPath : "/core-wallet/account" + accountPath, CORE_PAYMENT)}?embedded=1&hostCanvas=sumeria&brand=${gsmTheme ? "gsm" : host === "vinclub" ? "vsp" : host || "vsp"}&theme=${viewMode}${accountPath === "/core-wallet/services" ? `&services=${servicesCount ?? 2}${tilesCase === "soon" ? "&soon=train" : ""}` : ""}` : `${CORE_PAYMENT}?flow=${activeFlow.id}&state=${flowId}&embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=${gsmTheme ? "gsm" : host === "vinclub" ? "vsp" : host || "vsp"}&theme=${viewMode}&accent=${flowAccent}${earnOn ? "" : "&earn=off" /* chưa đăng ký Sinh lời → Nạp tiền không có dòng Nạp vào Sinh lời / Nhận thêm (PO 745ca069) */}${tierEarn ? `&earnTier=${encodeURIComponent(query.get("earnTier") ?? "base")}` : ""}${query.get("hostTab") === "1" ? "&hostStatus=1" : ""}`} title={coreView === "transfer" ? "VinPay · Chuyển tiền" : coreView === "earn" ? "VinPay · Sinh lời tự động" : coreView === "account" ? "VinPay · Tài khoản" : coreView === "vpoint" ? "VinClub · VPoint" : coreView === "voucher" ? "VinClub · Đổi ưu đãi" : `VinPay · ${activeFlow.title}`} />)}
    </section>}
    </div>


    </div>
      {!isMiniApp && !isV15 && <><section className="vh-flow-frame vh-vinclub-frame" aria-label="VinClub">
      <p className="vh-frame-name"><b>02</b> VinClub<small>Trang chủ hội viên</small></p>
      <div className="vh-flow-phone"><iframe key={`${vinclubApproach}-${viewMode}-${occasion}-${userPhoto}`} src={`${VINCLUB_HOME}&approach=${vinclubApproach}&mode=${viewMode}&bg=${encodeURIComponent(occasion)}${occasion === "user" ? `&bgImage=${encodeURIComponent(userPhoto)}` : ""}`} title="VinClub" /></div>
    </section>
      <section className="vh-flow-frame" aria-label="Core Payment">
      <div className="vh-flow-filter"><span className="vh-preview-number">03</span>
        <Dropdown label="Màn hình" value={flowId} onChange={setFlowId} options={CORE_FLOWS.flatMap(item => item.states.map(state => ({ value: state.id, label: `${item.id} · ${item.title} — ${state.id} · ${state.label}` })))} />
      </div>
      <div className="vh-flow-phone">{photoBackdrop ?? shader(true)}<iframe key={`${flowId}-${host}-${mode}`} src={`${CORE_PAYMENT}?flow=${activeFlow.id}&state=${flowId}&embedded=1&hostCanvas=sumeria&canvas=host&fit=viewport&brand=${gsmTheme ? "gsm" /* Huy 15/12 "bug rồi": luồng mở từ Tiện ích GSM phải mang brand gsm (trước luôn vsp → màn kết quả header đen VinClub) */ : host === "duhat" || host === "vinclub" ? "vsp" : host || "vsp"}&theme=${viewMode}&accent=${flowAccent}`} title={activeFlow.title} /></div>
    </section>
    <section id="wallet-activation" className="vh-flow-frame vh-activation-frame" aria-label="Kích hoạt ví">
      <div className="vh-flow-filter"><span className="vh-preview-number">04</span>
        <Dropdown label="Bước kích hoạt ví" value={activationChoice} onChange={value => { setActivationChoice(value); setActivationRoute(value) }} options={ACTIVATION_STEPS.map((step, index) => ({ value: step.route, label: `${String(index + 1).padStart(2, "0")} · ${step.label}` }))} />
      </div>
      <div className="vh-flow-phone"><iframe ref={activationFrame} referrerPolicy="origin" key={`${activationRoute}-${host}-${viewMode}-${activationReplay}`} src={activationUrl.pathname + activationUrl.search + activationUrl.hash} title="Kích hoạt ví VinPay" /></div>
    </section></>}
    </div>
  </main></NavyTint.Provider></IconSet.Provider>
}

// Shared by the visual library; preserves the source shader configuration.
export { ShaderBackdrop }
