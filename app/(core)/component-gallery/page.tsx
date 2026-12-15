"use client"
/* Component gallery: every finished DLS component with all variants and states, rendered from the real code.
   Read-only check page. Turn on Inspect (bottom right) and click any part to see which token it uses. */
import * as React from "react"
import { Inspector } from "../component-standards/inspector"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { SegmentTab } from "@vsp/design-system/components/base/segment-tab/segment-tab"
import { QRGraphic } from "@vsp/design-system/components/composite/qr-graphic/qr-graphic"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Label } from "@vsp/design-system/components/base/label/label"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { Separator } from "@vsp/design-system/components/base/separator/separator"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@vsp/design-system/components/base/tooltip/tooltip"
import { BadgeIndicator } from "@vsp/design-system/components/base/badge/badge"
import { ClearIcon } from "@vsp/design-system/components/base/clear-icon/clear-icon"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { SpecialTextField } from "@vsp/design-system/components/composite/special-text-field/special-text-field"
import { TextArea } from "@vsp/design-system/components/composite/text-area/text-area"
import { SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { Dropdown } from "@vsp/design-system/components/composite/dropdown/dropdown"
import { DateField } from "@vsp/design-system/components/composite/date-field/date-field"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { SelectBox } from "@vsp/design-system/components/composite/select-box/select-box"
import { AmountOption } from "@vsp/design-system/components/composite/amount-option/amount-option"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { Stepper } from "@vsp/design-system/components/composite/stepper/stepper"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { DateWheel } from "@vsp/design-system/components/composite/date-wheel/date-wheel"
import { TOKEN_PAGES, GROUPS, TokenPage, StatusCard, ContractCard, OntologyCard, PB_CSS } from "./playbook"
import { SlotPopup } from "@vsp/design-system/components/base/slot-popup/slot-popup"
import { makePlan, vnd } from "../(vsp)/cash-loan/external/offering/data"
import { OtpPhone } from "@vsp/design-system/components/base/otp-phone/otp-phone"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { BankLogo as IssuerLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { BankLogo } from "@vsp/design-system/components/composite/bank-logo/bank-logo"
import { Bell, Info, ChevronDown } from "@vsp/design-system/components/base/icon/icon"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"

import { ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { Card } from "@vsp/design-system/components/composite/card/card"
import { Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { Input } from "@vsp/design-system/components/base/input/input"
import { BankLinkMismatchContent } from "@vsp/design-system/components/composite/bank-link-content/bank-link-content"
import { BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/bottom-sheet"
import { EmptyVisual } from "@vsp/design-system/components/composite/empty-visual/empty-visual"
import { GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { TextKeyboard } from "@vsp/design-system/components/composite/keyboard/text-keyboard"
import { Select } from "@vsp/design-system/components/composite/select/select"
import { Sheet } from "@vsp/design-system/components/composite/sheet/sheet"
import { Terms } from "@vsp/design-system/components/composite/terms/terms"
import { Screen, HomeIndicator, HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/screen"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { ReadOnlyPreviewContext } from "@vsp/design-system/components/composite/preview-context/preview-context"
import { QrSolidIcon } from "@vsp/design-system/components/base/icons-navigation/icons-navigation"
import { PayBill } from "@vsp/design-system/components/composite/pay-bill/pay-bill"
import { PaymentNoteAction } from "@vsp/design-system/components/composite/payment-note/payment-note"
import { MembershipActionButton, MembershipWalletButton } from "@vsp/design-system/components/composite/wallet-actions/membership-actions"
import { FundingSummary } from "@vsp/design-system/components/composite/funding-summary/funding-summary"
import { EarnFundingSheet } from "../(vsp)/core-wallet/flows/_earn-funding"
import { usePhoneOverlayFocus } from "@registry/hooks/use-phone-overlay-focus"
import { MethodCards } from "@vsp/design-system/components/composite/payment-sources/payment-sources"
import { AmountInput as PaymentAmountInput } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import { HugeiconsIcon } from "@hugeicons/react"
import { Home01Icon, MoneySend01Icon, Invoice01Icon, UserCircleIcon, ArrowRight01Icon, Clock01Icon, CreditCardIcon, StarIcon, UserIcon, Wallet01Icon } from "@hugeicons/core-free-icons"
import { InformationCircleIcon, SecurityCheckIcon, Download04Icon, Add01Icon, ReloadIcon, Share01Icon } from "@hugeicons/core-free-icons"
import "@vsp-dls/wallet-panel.css"
const ChevronRight = ({ size = 24 }: { size?: number }) => <HugeiconsIcon icon={ArrowRight01Icon} size={size} strokeWidth={1.5} />
const CreditCard = ({ size = 24 }: { size?: number }) => <HugeiconsIcon icon={CreditCardIcon} size={size} strokeWidth={1.5} />
const Star = ({ size = 24 }: { size?: number }) => <HugeiconsIcon icon={StarIcon} size={size} strokeWidth={1.5} />
const Wallet = ({ size = 24 }: { size?: number }) => <HugeiconsIcon icon={Wallet01Icon} size={size} strokeWidth={1.5} />
const Clock3 = ({ size = 24 }: { size?: number }) => <HugeiconsIcon icon={Clock01Icon} size={size} strokeWidth={1.5} />
const UserRound = ({ size = 24 }: { size?: number }) => <HugeiconsIcon icon={UserIcon} size={size} strokeWidth={1.5} />

/* One component block: name, folder, and a grid of labelled variants. */
const Selected = React.createContext("")
const slug = (n: string) => n.toLowerCase().replace(/\s+/g, "-")
function Block({ name, path, children }: { name: string; path: string; children: React.ReactNode }) {
  /* Playbook: only the selected component renders. */
  if (slug(name) !== React.useContext(Selected)) return null
  return <section className="cg-block" id={slug(name)}>
    <div className="cg-head"><h2>{name}</h2><code>{path}</code></div>
    <StatusCard path={path} />
    <ContractCard path={path} />
    <OntologyCard path={path} />
    <div className="cg-grid">{children}</div>
  </section>
}
/* One labelled cell: the props that produce it, then the rendered component. */
function V({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) {
  return <div className={wide ? "cg-cell cg-wide" : "cg-cell"}><div className="cg-stage">{children}</div><code className="cg-label">{label}</code></div>
}

const WHEEL_DATE = new Date(2021, 11, 13, 14, 35)
const WHEEL: [string, Record<string, boolean>][] = [
  ["day · month · year", {}], ["hour · day · month · year", { hour: true }], ["day · month", { year: false }],
  ["month · year", { day: false }], ["hour · day · month", { hour: true, year: false }], ["hour", { hour: true, day: false, month: false, year: false }],
  ["year", { day: false, month: false }], ["month", { day: false, year: false }], ["day (thứ)", { weekday: true }],
]
const TENOR = makePlan(10000000, 12, 3.2)
const NAV: string[] = ["Button", "Text Button", "Icon Button", "Wallet Actions", "Checkbox", "Radio", "Toggle", "Chip", "Badge", "Label", "Avatar", "Bank Logo", "Divider", "Skeleton", "Tooltip", "Clear Icon", "Text Field", "Special Text Field", "Payment Amount", "Payment Sources", "Funding Summary", "Pay Bill", "Payment Note", "Text Area", "Search Bar", "Dropdown", "Date Field", "Calendar", "PIN Input", "OTP Phone", "Select Box", "Amount Option", "Tab", "Segment Tab", "QR Graphic", "Stepper", "Keypad iOS", "Item List", "Header", "Fixed Bottom", "Input", "Bottom Sheet", "Button Group", "Card", "Dialog", "Empty Visual", "Feedback State", "Glass Bar", "Image Frame", "Inform Message", "Keyboard", "Section", "Screen", "Terms", "Toast Bar"]
const STATES = ["enabled", "disabled", "loading", "pressing"] as const
const POSITIONS: [string, "top" | "bottom" | "left" | "right", "start" | "center" | "end"][] = [
  ["Top", "top", "center"], ["Top Left", "top", "start"], ["Top Right", "top", "end"],
  ["Bottom", "bottom", "center"], ["Bottom Left", "bottom", "start"], ["Bottom Right", "bottom", "end"],
  ["Left", "left", "center"], ["Left Top", "left", "start"], ["Left Bottom", "left", "end"],
  ["Right", "right", "center"], ["Right Top", "right", "start"], ["Right Bottom", "right", "end"],
]
const CITIES = [{ label: "Hà Nội", value: "hn" }, { label: "TP. Hồ Chí Minh", value: "hcm" }, { label: "Đà Nẵng", value: "dn" }]
const TABS = [{ label: "Tất cả", value: "all" }, { label: "Chuyển tiền", value: "transfer" }, { label: "Thanh toán", value: "pay" }]
const SEGMENTS = [{ value: "day", label: "Ngày" }, { value: "month", label: "Tháng" }, { value: "year", label: "Năm" }]
/* A state that only appears on interaction (focus, typing). */
function Note({ label, evidence = false }: { label: string; evidence?: boolean }) {
  /* Evidence notes repeat states already rendered above; only Figma values the code cannot render stay visible, as missing. */
  if (evidence) return null
  return <div className="cg-cell cg-note"><div className="cg-stage">Trạng thái tương tác</div><code className="cg-label">{label}</code></div>
}
/* Initials avatar as real screens style it (core-wallet Identity): brand-subtle fill, brand text, Caption/M. */
const INITIALS_STYLE: React.CSSProperties = {
  background: "var(--vp-color-background-contextual-brand-subtle-alt)",
  color: "var(--vp-color-foreground-primary)",
  fontFamily: "var(--vp-type-caption-m-family)",
  fontSize: "var(--vp-type-caption-m-size)",
  lineHeight: "var(--vp-type-caption-m-line-height)",
  fontWeight: "var(--vp-type-caption-m-weight)" as React.CSSProperties["fontWeight"],
}
/* Item List slots, in Figma order (_🔒 Prefix / _🔒 Suffix). */
const PREFIXES: [string, React.ReactNode][] = [
  ["icon", <Bell key="i" />],
  ["checkbox", <Checkbox key="c" checked />],
  ["Radio", <Radio key="r" checked />],
  ["image", <Avatar key="a" size="lg"><AvatarFallback style={INITIALS_STYLE}>HK</AvatarFallback></Avatar>],
  ["Bank", <BankLogo variant="recipient" key="b" name="techcombank" size={26} />],
]
const SUFFIXES: [string, React.ReactNode][] = [
  ["cheveron", null],
  ["icon", <Info key="i" />],
  ["radio button", <Radio key="r" checked />],
  ["toggle", <Toggle key="t" checked />],
  ["text button", <TextButton key="tb" label="Sửa" size={20} />],
  ["brand button", <Button key="b" size="32">Liên kết</Button>],
  ["Sort", <ChevronDown key="s" />],
  ["Label", <Label key="l" type="success">Mặc định</Label>],
  ["Checkbox", <Checkbox key="c" checked />],
]
/* A Figma variant the code does not have yet. */
function Missing({ label }: { label: string }) {
  return <div className="cg-cell cg-missing"><div className="cg-stage">Thiếu trong code</div><code className="cg-label">Figma: {label}</code></div>
}
/* Use the shipped inert preview path: overlays stay inside their own phone. */
function CameraSegmentExample() {
  const [active, setActive] = React.useState("Quét QR")
  const items = ["Quét QR", "Thanh toán", "Nhận tiền"].map(label => ({ value: label, label }))
  return <SegmentTab appearance="camera" items={items} value={active} onChange={setActive} />
}
function PhonePreview({ children }: { children: React.ReactNode }) {
  return <ReadOnlyPreviewContext.Provider value={true}><div className="cg-phone cg-preview">{children}</div></ReadOnlyPreviewContext.Provider>
}
// LinkBanks popular-bank fixtures; bank logo sizes are copied from its option mapper.
const GALLERY_BANKS = ["Vietcombank", "BIDV", "VietinBank", "Techcombank", "MB Bank"].map(bank => ({ id: bank, label: bank === "VietinBank" ? "Vietinbank" : bank, popular: true, logo: <BankLogo variant="recipient" name={bank} size={26} /> }))
const BUTTON_INTENTS = ["default", "danger", "outlined"] as const
const BUTTON_SIZES = ["48", "40", "32"] as const

function FundingSummaryExample() {
  const [enabled, setEnabled] = React.useState(false)
  const [details, setDetails] = React.useState(false)
  const frame = React.useRef<HTMLDivElement>(null)
  usePhoneOverlayFocus(frame, details)
  return <div ref={frame} className={details ? "cg-phone cg-preview" : "cg-fill"}
    onKeyDown={event => { if (event.key === "Escape" && details) setDetails(false) }}>
    <div inert={details || undefined}>
      <FundingSummary balance="20.000.000đ" yieldLabel="Nhận thêm" yieldText="+78đ/ngày"
        enabled={enabled} onEnabledChange={setEnabled} onDetails={() => setDetails(true)} />
    </div>
    {details && <EarnFundingSheet onClose={() => setDetails(false)} />}
  </div>
}

function MembershipActionSamples() {
  const [claimed, setClaimed] = React.useState(false)
  return <>
    <V label="membership · primary"><MembershipActionButton disabled={claimed} onClick={() => setClaimed(true)}>{claimed ? "Đã nhận" : "Nhận quyền lợi"}</MembershipActionButton></V>
    <V label="membership · balance"><MembershipWalletButton label="VinPay" balance="28.650.000 ₫" aria-label="Số dư VinPay" trailingIcon={ChevronRight} /></V>
  </>
}

export default function Page() {
  const [sel, setSel] = React.useState("button")
  React.useEffect(() => {
    const read = () => setSel(window.location.hash.slice(1) || "button")
    read(); window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [])
  return <TooltipProvider>
    <style>{CSS + PB_CSS}</style>
    <aside className="cg-side">
      <div className="cg-eyebrow">VP DLS · Playbook</div>
      <div className="pb-group">Token</div>
      {TOKEN_PAGES.map(t => <a key={t.slug} href={`#${t.slug}`} data-on={t.slug === sel || undefined}>{t.name}</a>)}
      {[...GROUPS.map(([g, names]) => [g, names.filter(n => NAV.includes(n))] as [string, string[]]), ["Core payment", NAV.filter(n => !GROUPS.some(([, ns]) => ns.includes(n)))] as [string, string[]]].filter(([, names]) => names.length > 0).map(([g, names]) => <React.Fragment key={g}>
        <div className="pb-group">{g}</div>
        {names.map(n => <a key={n} href={`#${slug(n)}`} data-on={slug(n) === sel || undefined}>{n}</a>)}
      </React.Fragment>)}
    </aside>
    <Selected.Provider value={sel}>
    <main className="cg">
      <header className="cg-top">
        <div className="cg-eyebrow">VP DLS · Playbook</div>
        <p>Render từ code thật trong <code>packages/design-system/components</code>. Bật Inspect ở góc phải dưới rồi bấm vào bất kỳ phần nào để xem token.</p>
        <p>Chỉ hiện component core payment dùng hoặc có trong Figma DLS.</p>
        
      </header>
      {sel.startsWith("token-") && <TokenPage slug={sel} />}

      <Block name="Button" path="base/button · Figma [VSP] Button/Brand: hierarchy × type × size × state">
        {(["primary", "secondary"] as const).flatMap(variant => BUTTON_INTENTS.flatMap(intent => BUTTON_SIZES.flatMap(size => STATES.map(st => <V key={variant + intent + size + st} label={`${variant} · ${intent} · ${size} · ${st}`}><Button variant={variant} intent={intent} size={size} disabled={st === "disabled"} isLoading={st === "loading"} pressed={st === "pressing"}>Tiếp tục</Button></V>))))}
        <V label="tone=white · trên nền tối"><div className="cg-dark"><Button tone="white">Bật sinh lời</Button></div></V>
        {/* leftIcon — copied from core payment call sites */}
        {/* Source: core-wallet/_parts.tsx:591 (CTA xác thực) */}
        <V label={'leftIcon · primary · 48 · "Xác nhận" (secure)'}><Button leftIcon={<HugeiconsIcon icon={SecurityCheckIcon} size={20} strokeWidth={1.75} aria-hidden="true" />}>Xác nhận</Button></V>
        {/* Source: core-wallet/flows/_qr-codes.tsx:353 */}
        <V label={'leftIcon · primary · 48 · "Lưu ảnh"'}><Button leftIcon={<HugeiconsIcon icon={Download04Icon} size={18} strokeWidth={1.5} />}>Lưu ảnh</Button></V>
        {/* Source: core-wallet/flows/_qr-codes.tsx:337 */}
        <V label={'leftIcon · secondary · 48 · "Thêm số tiền"'}><Button variant="secondary" motion="none" leftIcon={<HugeiconsIcon icon={Add01Icon} size={22} strokeWidth={1.5} />}>Thêm số tiền</Button></V>
        {/* Source: core-wallet/flows/_qr-codes.tsx:201, 340, 341 */}
        <V label={'leftIcon · secondary · 32 · "Tạo mã mới"'}><Button variant="secondary" size="32" motion="none" leftIcon={<HugeiconsIcon icon={ReloadIcon} size={16} strokeWidth={1.5} />}>Tạo mã mới</Button></V>
        <V label={'leftIcon · secondary · 32 · "Lưu"'}><Button variant="secondary" size="32" motion="none" leftIcon={<HugeiconsIcon icon={Download04Icon} size={16} strokeWidth={1.5} />}>Lưu</Button></V>
        <V label={'leftIcon · secondary · 32 · "Chia sẻ"'}><Button variant="secondary" size="32" motion="none" leftIcon={<HugeiconsIcon icon={Share01Icon} size={16} strokeWidth={1.5} />}>Chia sẻ</Button></V>
        <V label={'leftIcon · disabled'}><Button disabled leftIcon={<HugeiconsIcon icon={SecurityCheckIcon} size={20} strokeWidth={1.75} aria-hidden="true" />}>Xác nhận</Button></V>
        <V label={'leftIcon · loading (icon ẩn, hiện spinner)'}><Button isLoading leftIcon={<HugeiconsIcon icon={SecurityCheckIcon} size={20} strokeWidth={1.75} aria-hidden="true" />}>Xác nhận</Button></V>
      </Block>

      <Block name="Text Button" path="base/text-button · Figma [VSP]button/Text: state × size">
        {([24, 20] as const).flatMap(size => (["enabled", "disabled", "pressing"] as const).map(st => <V key={size + st} label={`size=${size} · ${st}`}><TextButton label="Để sau" size={size} disabled={st === "disabled"} pressed={st === "pressing"} /></V>))}
        <V label="variant=secondary (chỉ có trong code)"><TextButton label="Để sau" variant="secondary" /></V>
      </Block>

      <Block name="Icon Button" path="base/icon-button · Figma _Top navigation bar: icon × shape × tone">
        {(["back", "close"] as const).flatMap(icon => (["plain", "circle"] as const).flatMap(shape => (["default", "white"] as const).map(tone => <V key={icon + shape + tone} label={`${icon} · ${shape} · ${tone}`}>{tone === "white" ? <div className="cg-dark"><IconButton icon={icon} label={icon} shape={shape} tone={tone} /></div> : <IconButton icon={icon} label={icon} shape={shape} tone={tone} />}</V>)))}
        <V label="size=24 (chỉ có trong code)"><IconButton icon="back" label="back" size="24" /></V>
      </Block>

      <Block name="Checkbox" path="base/checkbox · Figma: checked × type × contrast × disabled">
        {[false, true].flatMap(checked => (["checkmark", "indeterminate"] as const).flatMap(type => [false, true].flatMap(hc => [false, true].map(dis => { const el = <Checkbox checked={checked} indeterminate={checked && type === "indeterminate"} highContrast={hc} disabled={dis} />; return <V key={`${checked}${type}${hc}${dis}`} label={`checked=${checked} · ${type} · ${hc ? "high contrast" : "default"} · disabled=${dis}`}>{hc ? <div className="cg-dark">{el}</div> : el}</V> }))))}
      </Block>

      <Block name="Wallet Actions" path="composite/wallet-actions"><MembershipActionSamples /></Block>

      <Block name="Radio" path="base/radio">
        <V label="unchecked"><Radio /></V>
        <V label="checked"><Radio checked /></V>
        <V label="disabled"><Radio disabled /></V>
        <V label="disabled checked"><Radio disabled checked /></V>
      </Block>

      <Block name="Toggle" path="base/toggle">
        <V label="off"><Toggle /></V>
        <V label="on"><Toggle checked /></V>
        <V label="disabled off"><Toggle disabled /></V>
        <V label="disabled on"><Toggle disabled checked /></V>
        <V label="recipient"><Toggle variant="recipient" /></V>
      </Block>

      <Block name="Chip" path="base/chip">
        {(["filled", "outline"] as const).flatMap(variant => (["sm", "md"] as const).flatMap(size => [false, true].map(selected => <V key={variant + size + selected} label={`variant=${variant} size=${size}${selected ? " selected" : ""}`}><Chip variant={variant} size={size} selected={selected}>Tất cả</Chip></V>)))}
      </Block>

      <Block name="Badge" path="base/badge · Figma: Label / Number / Dot × outline">
        {(["default", "success", "warning", "danger", "info"] as const).flatMap(variant => [false, true].map(dot => <V key={variant + dot} label={`variant=${variant}${dot ? " dot" : ""}`}><Badge variant={variant} dot={dot}>Mới</Badge></V>))}
        {(["label", "number", "dot"] as const).flatMap(type => [false, true].map(outline => <V key={type + outline} label={`Thông báo · ${type} · outline=${outline ? "True" : "False"}`}><div className={outline ? "cg-dark" : undefined}><BadgeIndicator type={type} outline={outline}>{type === "number" ? "3" : "Mới"}</BadgeIndicator></div></V>))}
      </Block>

      <Block name="Label" path="base/label · Figma [VSP] Label: type">
        {(["general", "success", "info", "warning", "error", "special"] as const).map(type => <V key={type} label={`type=${type}`}><Label type={type}>Đang xử lý</Label></V>)}
      </Block>

      <Block name="Avatar" path="base/avatar">
        {(["sm", "default", "lg"] as const).map(size => <V key={size} label={`size=${size} · chữ tắt như màn thật`}><Avatar size={size}><AvatarFallback style={INITIALS_STYLE}>HK</AvatarFallback></Avatar></V>)}
        <V label="mặc định của component (không màn nào dùng)"><Avatar><AvatarFallback>HK</AvatarFallback></Avatar></V>
      </Block>

      <Block name="Bank Logo" path="composite/bank-logo">
        <V label="Techcombank"><IssuerLogo name="Techcombank" /></V>
        <V label="VietinBank · intrinsic"><IssuerLogo name="VietinBank" fit="intrinsic" /></V>
        <V label="Ngân hàng khác"><IssuerLogo name="" fallbackTone="muted" /></V>
      </Block>

      <Block name="Divider" path="base/divider · Figma [VSP] divider: style × position">
        <V label="solid · horizontal (variant=full)" wide><div className="cg-fill"><Divider variant="full" /></div></V>
        <V label="variant=inset (chỉ có trong code)" wide><div className="cg-fill"><Divider variant="inset" /></div></V>
        <V label="label (chỉ có trong code)" wide><div className="cg-fill"><Divider label="Hoặc" /></div></V>
      </Block>


      <Block name="Skeleton" path="base/skeleton">
        {(["text", "circle", "rect", "card"] as const).map(variant => <V key={variant} label={`variant=${variant}`} wide={variant === "card"}><div className="cg-fill"><Skeleton variant={variant} /></div></V>)}
        <V label="still"><div className="cg-fill"><Skeleton variant="text" still /></div></V>
      </Block>

      <Block name="Tooltip" path="base/tooltip · Figma [VSP] Tooltips: theme × 12 position">
        {(["dark", "light"] as const).flatMap(tone => POSITIONS.map(([pos, side, align]) => <V key={tone + pos} label={`${tone === "dark" ? "Default" : "Inverse"} · ${pos}`}><PhonePreview><div style={{ padding: "calc(2 * var(--vp-space-section-break) + var(--vp-space-stack-xl))" }}><Tooltip open><TooltipTrigger asChild><span className="cg-anchor">Tổng</span></TooltipTrigger><TooltipContent tone={tone} side={side} align={align}>Đã gồm phí</TooltipContent></Tooltip></div></PhonePreview></V>))}
      </Block>

      <Block name="Clear Icon" path="base/clear-icon">
        <V label="default"><ClearIcon /></V>
      </Block>

      <Block name="Text Field" path="composite/text-field · Figma [VSP] textField: status × state">
        <V label="unfilled · enabled (chỉ label)" wide><div className="cg-fill"><TextField label="Số tài khoản" placeholder="Nhập số tài khoản" /></div></V>
        <V label="unfilled · pressed/focus (viền đen, label nhỏ, placeholder) · ô này được focus sẵn" wide><div className="cg-fill"><TextField label="Số tài khoản" placeholder="Nhập số tài khoản" autoFocus /></div></V>
        <V label="filled · enabled" wide><div className="cg-fill"><TextField label="Số tài khoản" defaultValue="1903 4567 8910" clearable /></div></V>
        <V label="error" wide><div className="cg-fill"><TextField label="Số tài khoản" defaultValue="1903" error="Số tài khoản không hợp lệ" /></div></V>
        <V label="filled · disabled" wide><div className="cg-fill"><TextField label="Số tài khoản" defaultValue="1903 4567 8910" disabled /></div></V>
        <V label="helpText" wide><div className="cg-fill"><TextField label="Số tài khoản" placeholder="Nhập số tài khoản" helpText="Tài khoản chính chủ" /></div></V>
        <Note label="typing: bấm vào ô rồi gõ để xem" />
      </Block>

      <Block name="Special Text Field" path="composite/special-text-field · Figma [VSP] specialTextField: state">
        <V label="outfocus (trống)" wide><div className="cg-fill"><SpecialTextField label="Số tiền" format="currency" /></div></V>
        <V label="focus" wide><div className="cg-fill"><SpecialTextField label="Số tiền" format="currency" forceFocus /></div></V>
        <V label="filled" wide><div className="cg-fill"><SpecialTextField label="Số tiền" format="currency" defaultValue="500000" /></div></V>
        <V label="error" wide><div className="cg-fill"><SpecialTextField label="Số tiền" format="currency" defaultValue="500000" error="Vượt hạn mức" /></div></V>
        <V label="format=phone" wide><div className="cg-fill"><SpecialTextField label="Số điện thoại" format="phone" defaultValue="0912345678" /></div></V>
        <V label="format=card" wide><div className="cg-fill"><SpecialTextField label="Số thẻ" format="card" defaultValue="9704123412341234" /></div></V>
        <Note label="typing: bấm vào ô để xem" />
      </Block>

      <Block name="Payment Amount" path="composite/payment-amount">
        {/* Source: core-wallet/flows/_money-screens.tsx and _parts.tsx; current funding/transfer UI. */}
        {(["total", "default"] as const).flatMap(amountSize => ["", "500.000", "100.000.000"].map(value =>
          <V key={`${amountSize}-${value}`} label={`inlineLabel · amountSize=${amountSize} · ${value || "empty"}`} wide><div className="cg-fill">
            <PaymentAmountInput inlineLabel amountSize={amountSize} label={amountSize === "total" ? "Số tiền nạp" : "Số tiền"} value={value} unit="đ" onChange={() => {}} />
          </div></V>))}
        <V label="inlineLabel · invalid" wide><div className="cg-fill"><PaymentAmountInput inlineLabel amountSize="total" label="Số tiền nạp" value="9.000" unit="đ" invalid onChange={() => {}} /></div></V>
        <V label="inlineLabel · readOnly" wide><div className="cg-fill"><PaymentAmountInput inlineLabel amountSize="total" label="Số tiền nạp" value="500.000" unit="đ" readOnly onChange={() => {}} /></div></V>
      </Block>

      <Block name="Payment Sources" path="composite/payment-sources">
        {[false, true].map(invalid => <V key={String(invalid)} label={invalid ? "invalid" : "selected"} wide>
          <div className="cg-fill"><MethodCards label="Nạp tiền từ" invalid={invalid} selectedId="techcombank" onSelect={() => {}} onSeeAll={() => {}} options={[
            { id: "techcombank", name: "Techcombank", desc: "•• 789", bank: true, icon: <BankLogo variant="recipient" name="Techcombank" /> },
            { id: "vietinbank", name: "VietinBank", desc: "•• 122", bank: true, icon: <BankLogo variant="recipient" name="VietinBank" /> },
            { id: "add", name: "Thêm liên kết", action: true },
          ]} /></div>
        </V>)}
      </Block>

      <Block name="Funding Summary" path="composite/funding-summary">
        <V label="Số dư ví · Sinh lời" wide><FundingSummaryExample /></V>
      </Block>

      <Block name="Pay Bill" path="composite/pay-bill">
        {(["shown", "loading", "hidden"] as const).map(state =>
          <V key={state} label={state} wide><div className="cg-fill"><PayBill state={state} rows={[{ label: "Phí giao dịch", value: "Miễn phí" }]} total={{ label: "Tổng số tiền", value: "500.000đ" }} /></div></V>)}
      </Block>
      <Block name="Payment Note" path="composite/payment-note">
        <V label="Chưa nhập" wide><PaymentNoteAction text="" onEdit={() => {}} /></V>
        <V label="Đã nhập" wide><PaymentNoteAction text="Chuyển tiền ăn trưa" onEdit={() => {}} /></V>
      </Block>

      <Block name="Text Area" path="composite/text-area · Figma [VSP] TextArea: state × error">
        <V label="outfocus · error=off" wide><div className="cg-fill"><TextArea label="Lời nhắn" placeholder="Nhập lời nhắn" /></div></V>
        <V label="filled · error=off" wide><div className="cg-fill"><TextArea label="Lời nhắn" defaultValue="Chuyển tiền ăn trưa" maxLength={100} /></div></V>
        <V label="filled · error=on" wide><div className="cg-fill"><TextArea label="Lời nhắn" defaultValue="Chuyển tiền ăn trưa" error="Không dùng ký tự đặc biệt" /></div></V>
        <V label="filled disabled" wide><div className="cg-fill"><TextArea label="Lời nhắn" defaultValue="Chuyển tiền ăn trưa" disabled /></div></V>
        <Note label="focus · typing: bấm vào ô để xem" />
      </Block>

      <Block name="Search Bar" path="composite/search-bar · Figma [VSP] searchBar: state">
        <V label="default" wide><div className="cg-fill"><SearchBar placeholder="Tìm ngân hàng" /></div></V>
        <V label="filled" wide><div className="cg-fill"><SearchBar defaultValue="Techcombank" placeholder="Tìm ngân hàng" /></div></V>
        <V label="disabled" wide><div className="cg-fill"><SearchBar placeholder="Tìm ngân hàng" disabled /></div></V>
        <Note label="focus · typing · outfocus: bấm vào ô để xem" />
      </Block>

      <Block name="Dropdown" path="composite/dropdown · Figma [VSP] Dropdown: state × error">
        <V label="outfocus (chưa chọn) · error=off" wide><div className="cg-fill"><Dropdown label="Tỉnh/Thành phố" placeholder="Chọn tỉnh/thành phố" options={CITIES} /></div></V>
        <V label="filled · error=off" wide><div className="cg-fill"><Dropdown label="Tỉnh/Thành phố" options={CITIES} value="hn" /></div></V>
        <V label="filled · error=on" wide><div className="cg-fill"><Dropdown label="Tỉnh/Thành phố" options={CITIES} value="hn" error="Chưa hỗ trợ khu vực này" /></div></V>
        <V label="filled disabled" wide><div className="cg-fill"><Dropdown label="Tỉnh/Thành phố" options={CITIES} value="hn" disabled /></div></V>
        <Note label="focus (đang mở): bấm vào ô để xem" />
      </Block>

      <Block name="Date Field" path="composite/date-field">
        <V label="empty" wide><div className="cg-fill"><DateField label="Ngày sinh" /></div></V>
        <V label="filled" wide><div className="cg-fill"><DateField label="Ngày sinh" value={new Date(1995, 4, 12)} /></div></V>
        <V label="error" wide><div className="cg-fill"><DateField label="Ngày sinh" value={new Date(2015, 4, 12)} error="Bạn cần đủ 18 tuổi" /></div></V>
        <V label="disabled" wide><div className="cg-fill"><DateField label="Ngày sinh" value={new Date(1995, 4, 12)} disabled /></div></V>
      </Block>

      <Block name="Calendar" path="composite/date-wheel · Figma DateField & Calendar › _Use system (hour · day · month · year)">
        {WHEEL.map(([label, f]) => <V key={label} label={label} wide><div className="cg-fill"><DateWheel value={WHEEL_DATE} {...f} /></div></V>)}
        <Note label="composite/calendar (lưới tháng DayPicker) không có trong Figma, không màn nào dùng → không hiển thị." />
      </Block>

      <Block name="PIN Input" path="composite/pin-input · Figma [VSP] pinInput: state">
        <ReadOnlyPreviewContext.Provider value={true}>
        <V label="Inactive (trống)" wide><PinInput length={6} value="" /></V>
        <V label="Typing" wide><PinInput length={6} value="123" /></V>
        <V label="Filled · secure" wide><PinInput length={6} value="123456" secure /></V>
        <V label="Error" wide><PinInput length={6} value="123456" error /></V>
        <V label="length=4" wide><PinInput length={4} value="12" /></V>
        <V label="disabled" wide><PinInput length={6} value="" disabled /></V>
        {([6, 8] as const).flatMap(length => [
          <V key={`${length}-empty`} label={`OTP underline · ${length} · empty`} wide><div className="cg-fill"><PinInput variant="underline" length={length} /></div></V>,
          <V key={`${length}-focus`} label={`OTP underline · ${length} · focused`} wide><div className="cg-fill"><PinInput variant="underline" length={length} autoFocus /></div></V>,
          <V key={`${length}-typing`} label={`OTP underline · ${length} · partly typed`} wide><div className="cg-fill"><PinInput variant="underline" length={length} value="2501" autoFocus /></div></V>,
          <V key={`${length}-filled`} label={`OTP underline · ${length} · filled`} wide><div className="cg-fill"><PinInput variant="underline" length={length} value={"25019986".slice(0, length)} /></div></V>,
          <V key={`${length}-error`} label={`OTP underline · ${length} · error`} wide><div className="cg-fill"><PinInput variant="underline" length={length} value={"25019986".slice(0, length)} error errorMessage="Mã OTP không đúng" /></div></V>,
          <V key={`${length}-disabled`} label={`OTP underline · ${length} · disabled`} wide><div className="cg-fill"><PinInput variant="underline" length={length} disabled /></div></V>,
        ])}
        {(["", "123", "123456"] as const).map((value, i) => <V key={value} label={`PIN asterisk · ${["empty", "typing", "filled"][i]}`} wide>
          <PinInput variant="asterisk" length={6} value={value} />
        </V>)}
        <V label="PIN asterisk · error" wide><PinInput variant="asterisk" length={6} value="123456" error errorMessage="Mã PIN không chính xác. Bạn còn 4 lần thử." /></V>
        </ReadOnlyPreviewContext.Provider>
      </Block>

      <Block name="OTP Phone" path="base/otp-phone">
        <V label="phone" wide><OtpPhone>0912 345 678</OtpPhone></V>
      </Block>

      <Block name="Select Box" path="composite/select-box · Figma [VSP] Select Box: State · nội dung từ cash-loan tenor-picker">
        {([["Default", false, false], ["Selected", true, false], ["Disabled", false, true], ["Disabled Selected", true, true]] as const).map(([label, sel, dis]) => (
          <V key={label} label={label}><SelectBox selected={sel} disabled={dis} className="gap-[var(--vp-space-stack-xs)]">
            <span className="flex flex-col items-center gap-[var(--vp-space-stack-xs)] text-center">
              <span className="flex flex-col items-center"><span className="typo-title-m whitespace-nowrap">{vnd(TENOR.monthly)}</span><span className="typo-caption-m">x{TENOR.months} kỳ</span></span>
              <span className="typo-caption-m text-foreground-tertiary">Lãi {TENOR.rate}%/tháng</span>
            </span>
          </SelectBox></V>
        ))}
      </Block>

      <Block name="Amount Option" path="composite/amount-option · DS-20261201-02 · viền + check xanh · lưới mệnh giá / gói (Nạp tiền điện thoại, Mua mã thẻ, Mua data)">
        <V label="denomination · selected 50.000đ" wide><div className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]">{[10000, 20000, 50000].map(v => <AmountOption key={v} label={vnd(v)} selected={v === 50000} />)}</div></V>
        <V label="package · label + caption · selected 7GB" wide><div className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]">{([["3GB", 30000], ["7GB", 70000], ["15GB", 120000]] as const).map(([volume, price]) => <AmountOption key={volume} label={volume} caption={vnd(price)} selected={volume === "7GB"} />)}</div></V>
        <V label="disabled · selected disabled" wide><div className="grid grid-cols-3 gap-[var(--vp-space-item-gap-compact)]"><AmountOption label={vnd(100000)} disabled /><AmountOption label={vnd(200000)} selected disabled /><AmountOption label={vnd(500000)} /></div></V>
      </Block>

      <Block name="Segment Tab" path="base/segment-tab">
        <V label="camera · QR" wide><CameraSegmentExample /></V>
      </Block>
      <Block name="QR Graphic" path="composite/qr-graphic">
        <V label="QR thanh toán"><div className="size-[var(--vp-size-rest-qr-export)] max-w-full"><QRGraphic payload="VINPAY" label="Mã QR VinPay" /></div></V>
      </Block>
      <Block name="Tab" path="composite/tab · nội dung từ core payment">
        {/* Source: core-wallet/flows/_quick-transfer.tsx:258 */}
        <V label={'primary · size=40 · Đã lưu / Gần đây'} wide><div className="cg-fill"><Tab variant="primary" size="40" tabs={[{ label: "Đã lưu", value: "saved" }, { label: "Gần đây", value: "recent" }]} activeTab="saved" /></div></V>
        {/* Source: vas/home/page.tsx:132 */}
        <V label={'primary · size=40 · inset=screen · Đã lưu / Lịch sử'} wide><div className="cg-fill"><Tab inset="screen" variant="primary" size="40" tabs={[{ label: "Đã lưu", value: "saved" }, { label: "Lịch sử", value: "history" }]} activeTab="history" /></div></V>
        {/* Source: core-wallet/flows/_money-screens.tsx:349 */}
        <V label={'secondary · size=32 · Nạp tiền / Rút tiền'} wide><Tab variant="secondary" size="32" tabs={[{ value: "topup", label: "Nạp tiền" }, { value: "withdraw", label: "Rút tiền" }]} activeTab="topup" /></V>
        <V label={'secondary · size=32 · Rút tiền chọn'} wide><Tab variant="secondary" size="32" tabs={[{ value: "topup", label: "Nạp tiền" }, { value: "withdraw", label: "Rút tiền" }]} activeTab="withdraw" /></V>
      </Block>


      <Block name="Stepper" path="composite/stepper">
        {(["numbers", "labeled"] as const).flatMap(variant => [0, 1, 2].map(current => <V key={variant + current} label={`${variant} · current=${current}`} wide><div className="cg-fill"><Stepper variant={variant} steps={["Thông tin", "Xác thực", "Hoàn tất"]} current={current} /></div></V>))}
      </Block>

      <Block name="Keypad iOS" path="composite/keypad-ios">
        <V label="default" wide><div className="cg-phone"><KeypadIOS onPress={() => {}} onDel={() => {}} /></div></V>
      </Block>

      <Block name="Item List" path="composite/item-list · Figma [VSP] itemList: Prefix × Suffix × title × data">
        {PREFIXES.map(([name, node]) => <V key={"p" + name} label={`Prefix=${name}`} wide><div className="cg-fill"><ItemList><ItemListItem prefix={node} label="Techcombank" sublabel="Tài khoản chính chủ" metadata="500.000đ" showChevron /></ItemList></div></V>)}
        {SUFFIXES.map(([name, node]) => <V key={"s" + name} label={`Suffix=${name}`} wide><div className="cg-fill"><ItemList><ItemListItem label="Thông báo giao dịch" sublabel="Nhận thông báo khi có biến động" {...(name === "cheveron" ? { showChevron: true } : { suffix: node })} /></ItemList></div></V>)}
        <V label="title: chỉ label" wide><div className="cg-fill"><ItemList><ItemListItem label="Hạn mức giao dịch" showChevron /></ItemList></div></V>
        <V label="title: label + description" wide><div className="cg-fill"><ItemList><ItemListItem label="Hạn mức giao dịch" sublabel="Tối đa 100.000.000đ/ngày" showChevron /></ItemList></div></V>
        <V label="Metadata=false" wide><div className="cg-fill"><ItemList><ItemListItem label="Chuyển tiền" sublabel="24/11/2026 · 14:30" /></ItemList></div></V>
        <V label="metadata" wide><div className="cg-fill"><ItemList><ItemListItem label="Chuyển tiền" sublabel="24/11/2026 · 14:30" metadata="-50.000đ" /></ItemList></div></V>
        <V label="metadata + subMetadata" wide><div className="cg-fill"><ItemList><ItemListItem label="Chuyển tiền" sublabel="24/11/2026 · 14:30" metadata="-50.000đ" subMetadata="Thành công" /></ItemList></div></V>
        <V label="subtitle warning" wide><div className="cg-fill"><ItemList><ItemListItem label="Ví VinPay" sublabel="Số dư" subtitle="Cần xác thực thêm" subtitleTone="warning" showChevron /></ItemList></div></V>
        <V label="disabled" wide><div className="cg-fill"><ItemList><ItemListItem label="Techcombank" sublabel="Đang bảo trì" prefix={<BankLogo variant="recipient" name="techcombank" size={26} />} disabled showChevron /></ItemList></div></V>
        <V label="nhiều dòng · divider" wide><div className="cg-fill"><ItemList><ItemListItem label="Vietcombank" prefix={<BankLogo variant="recipient" name="vietcombank" size={26} />} divider showChevron /><ItemListItem label="Techcombank" prefix={<BankLogo variant="recipient" name="techcombank" size={26} />} divider showChevron /><ItemListItem label="MB Bank" prefix={<BankLogo variant="recipient" name="mbbank" size={26} />} showChevron /></ItemList></div></V>
      </Block>

      <Block name="Header" path="composite/header · Figma [VSP] Header: state × text · icon back / close">
        {(["large-title", "default", "only-title", "large-title-28"] as const).flatMap(variant => (["back", "close"] as const).flatMap(icon => (["default", "white"] as const).map(textTheme => {
          const large = variant.startsWith("large")
          const lead = <IconButton icon={icon} label={icon === "back" ? "Quay lại" : "Đóng"} tone={textTheme === "white" ? "white" : "default"} />
          return <V key={variant + icon + textTheme} label={`${variant} · ${icon} · text=${textTheme}`} wide><div className={textTheme === "white" ? "cg-phone cg-phone-dark" : "cg-phone"}><Header variant={variant} textTheme={textTheme} leading={lead} title={large ? undefined : "Liên kết ngân hàng"} largeTitle={large ? "Liên kết ngân hàng" : undefined} description={large ? "Liên kết tài khoản chính chủ để sử dụng Chuyển tiền." : undefined} /></div></V>
        })))}
      </Block>

      <Block name="Fixed Bottom" path="composite/fixed-bottom">
        <V label="1 nút" wide><div className="cg-phone"><FixedBottom><Button style={{ width: "100%" }}>Tiếp tục</Button></FixedBottom></div></V>
        <V label="nút khoá" wide><div className="cg-phone"><FixedBottom><Button disabled style={{ width: "100%" }}>Tiếp tục</Button></FixedBottom></div></V>
        <V label="2 nút ngang · secondary Để sau + primary (Figma type=2 Buttons)" wide><div className="cg-phone"><FixedBottom><div style={{ display: "flex", gap: "var(--vp-space-action-gap)" }}><Button variant="secondary" style={{ flex: 1 }}>Để sau</Button><Button style={{ flex: 1 }}>Tiếp tục</Button></div></FixedBottom></div></V>
        <V label="2 nút dọc · primary + secondary Để sau nằm dưới" wide><div className="cg-phone"><FixedBottom><div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-action-gap)" }}><Button style={{ width: "100%" }}>Tiếp tục</Button><Button variant="secondary" style={{ width: "100%" }}>Để sau</Button></div></FixedBottom></div></V>
      </Block>




      <Block name="Input" path="base/input">
        {/* Source: app/(vinclub)/vinclub-dualsurface/ai-chat.tsx:89 */}
        <V label={"<Input aria-label=\"Hỏi VinClub AI\" placeholder=\"Bạn muốn VinClub giúp gì hôm nay?\" value=\"\" onChange={() =>"} wide><PhonePreview><Input aria-label="Hỏi VinClub AI" placeholder="Bạn muốn VinClub giúp gì hôm nay?" value="" onChange={() => {}} className="vc-ai-input" autoComplete="off" /></PhonePreview></V>
        {/* Source: apps/vinclub/components/vinclub/shopping-journey.tsx:113 */}
        <V label={"<Input type=\"tel\" autoComplete=\"tel\" value=\"\" onChange={() =>"} wide><PhonePreview><Input type="tel" autoComplete="tel" value="" onChange={() => {}} placeholder="09xxxxxxxx" className="rounded-14" /></PhonePreview></V>
        <Note evidence label={"state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=focus-visible — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=invalid — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=file — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
      </Block>





      <Block name="Bottom Sheet" path="composite/bottom-sheet">
        {/* Source: app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:202 */}
        <V label={"<BottomSheet open onClose={() =>"} wide><PhonePreview><BottomSheet open onClose={() => {}}><div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-sm)]"><BankLinkMismatchContent bank="Techcombank" bankLogo={<BankLogo variant="recipient" name="Techcombank" size={26} />} otherBankLogo={<BankLogo variant="recipient" name="" size={26} />} action={<Button variant="primary" size="32" onClick={() => {}}>Liên kết ngân hàng khác</Button>} /></div></BottomSheet></PhonePreview></V>
        <Note evidence label={"state=closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=read-only-preview — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=grabber-hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=header — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=footer — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"Figma: height=Hug content · Slot layout=Vertical — open auto-height, vertical children."} />
      </Block>


      <Block name="Button Group" path="composite/button-group">
        {/* Source: app/(core)/driver-care/ekyc/cccd/page.tsx:25 */}
        <V label={"primaryLabel=\"Tiếp tục\" · secondaryLabel=\"Chụp lại\" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}"} wide><div className="cg-fill"><ButtonGroup primaryLabel="Tiếp tục" secondaryLabel="Chụp lại" primaryProps={{ onClick: () => { } }} secondaryProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/driver-care/ekyc/nfc/page.tsx:29 */}
        <V label={"layout=\"vertical\" · primaryLabel=\"Quét NFC bằng điện thoại\" · secondaryLabel=\"Xác thực qua ứng dụng VNeID\" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}"} wide><div className="cg-fill"><ButtonGroup layout="vertical" primaryLabel="Quét NFC bằng điện thoại" secondaryLabel="Xác thực qua ứng dụng VNeID" primaryProps={{ onClick: () => { } }} secondaryProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/driver-care/ekyc/result/page.tsx:19 */}
        <V label={"layout=\"vertical\" · primaryLabel=\"Thử lại\" · secondaryLabel=\"Để sau\" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}"} wide><div className="cg-fill"><ButtonGroup layout="vertical" primaryLabel="Thử lại" secondaryLabel="Để sau" primaryProps={{ onClick: () => { } }} secondaryProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/driver-care/link/result/page.tsx:22 */}
        <V label={"layout=\"vertical\" · primaryLabel=\"Thực hiện lại\" · secondaryLabel=\"Về Driver Care\" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}"} wide><div className="cg-fill"><ButtonGroup layout="vertical" primaryLabel="Thực hiện lại" secondaryLabel="Về Driver Care" primaryProps={{ onClick: () => { } }} secondaryProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/driver-care/vay-nhanh/ekyc/_screens.tsx:103 */}
        <V label={"layout=\"vertical\" · primaryLabel=\"Tiếp tục\" · secondaryLabel=\"Thử lại\" · primaryProps={{ onClick: () => { } }} · secondaryProps={{ onClick: () => { } }}"} wide><div className="cg-fill"><ButtonGroup layout="vertical" primaryLabel="Tiếp tục" secondaryLabel="Thử lại" primaryProps={{ onClick: () => { } }} secondaryProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259 */}
        <V label={"layout=\"horizontal\" · primaryLabel=\"Xác nhận\" · secondaryLabel=\"Huỷ\" · primaryProps.disabled=false · primaryProps.isLoading=false"} wide><div className="cg-fill"><ButtonGroup layout="horizontal" primaryLabel="Xác nhận" secondaryLabel="Huỷ" primaryProps={{ disabled: false, isLoading: false, onClick: () => {} }} secondaryProps={{ onClick: () => {} }} /></div></V>
        {/* Source: app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259 */}
        <V label={"layout=\"horizontal\" · primaryLabel=\"Xác nhận\" · secondaryLabel=\"Huỷ\" · primaryProps.disabled=true · primaryProps.isLoading=false"} wide><div className="cg-fill"><ButtonGroup layout="horizontal" primaryLabel="Xác nhận" secondaryLabel="Huỷ" primaryProps={{ disabled: true, isLoading: false, onClick: () => {} }} secondaryProps={{ onClick: () => {} }} /></div></V>
        {/* Source: app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259 */}
        <V label={"layout=\"horizontal\" · primaryLabel=\"Xác nhận\" · secondaryLabel=\"Huỷ\" · primaryProps.disabled=false · primaryProps.isLoading=true"} wide><div className="cg-fill"><ButtonGroup layout="horizontal" primaryLabel="Xác nhận" secondaryLabel="Huỷ" primaryProps={{ disabled: false, isLoading: true, onClick: () => {} }} secondaryProps={{ onClick: () => {} }} /></div></V>
        {/* Source: app/(core)/(vsp)/sinhloi/confirm-tx/page.tsx:259 */}
        <V label={"layout=\"horizontal\" · primaryLabel=\"Xác nhận\" · secondaryLabel=\"Huỷ\" · primaryProps.disabled=true · primaryProps.isLoading=true"} wide><div className="cg-fill"><ButtonGroup layout="horizontal" primaryLabel="Xác nhận" secondaryLabel="Huỷ" primaryProps={{ disabled: true, isLoading: true, onClick: () => {} }} secondaryProps={{ onClick: () => {} }} /></div></V>
        <Note evidence label={"state=horizontal — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=vertical — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=auto-stacked — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=secondary-hidden — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=loading — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"layout=\"horizontal\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"layout=\"vertical\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"Figma: layout=Vertical — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: layout=Horizontal — đối chiếu contract; chỉ render khi có call site tương thích."} />
      </Block>

      <Block name="Card" path="composite/card">
        {/* Source: app/(vinclub)/vinclub-dualsurface/experiences.tsx:123 */}
        <V label={"className=\"rounded-28 border-0 bg-secondary shadow-none px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)] gap-[var(--vp-space-stack-sm)]\""} wide><div className="cg-fill"><Card className="rounded-28 border-0 bg-secondary shadow-none px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)] gap-[var(--vp-space-stack-sm)]"><h2 className="text-base font-semibold">Chưa tìm thấy trải nghiệm</h2><p className="text-sm text-foreground-secondary">Thử tìm “Vincom”, “Vinmec” hoặc “Ocean Park”.</p><Button variant="secondary" size="32" className="self-start mt-[var(--vp-space-stack-sm)]" onClick={() => { }}>Xem tất cả trải nghiệm</Button></Card></div></V>
        {/* Source: app/(vinclub)/vinclub-dualsurface/my-space.tsx:73 */}
        <V label={"aria-hidden=\"true\" · className=\"ds-bill-deck-back ds-bill-deck-back-far rounded-28 border-0 bg-foreground/10 p-0 shadow-none\""} wide><div className="cg-fill"><Card aria-hidden="true" className="ds-bill-deck-back ds-bill-deck-back-far rounded-28 border-0 bg-foreground/10 p-0 shadow-none"/></div></V>
        {/* Source: app/(vinclub)/vinclub-dualsurface/my-space.tsx:73 */}
        <V label={"aria-hidden=\"true\" · className=\"ds-bill-deck-back ds-bill-deck-back-near rounded-28 border-0 bg-secondary p-0 shadow-none\""} wide><div className="cg-fill"><Card aria-hidden="true" className="ds-bill-deck-back ds-bill-deck-back-near rounded-28 border-0 bg-secondary p-0 shadow-none"/></div></V>
        {/* Source: app/(vinclub)/vinclub-home/refined/page.tsx:79 */}
        <V label={"className=\"vrf-membership rounded-28\""} wide><div className="cg-fill"><Card className="vrf-membership rounded-28">
                <div className="vrf-membership-top"><div><p className="vrf-eyebrow">VINCLUB · THÀNH VIÊN</p><h3>Quyền lợi dành cho bạn</h3></div><img src="/vinclub-duo/tier/bac@2x.png" alt="" width={64} height={64}/></div>
                <p>Bạn có thể nhận VPoint qua chuyển tặng sau khi hoàn tất xác thực. Tích điểm khi chi tiêu từ hạng Vàng.</p>
                <Button variant="primary" onClick={() => { }}>Khám phá quyền lợi <ChevronRight size={17}/></Button>
              </Card></div></V>
        {/* Source: app/(vinclub)/vinclub-home/utilities-redesign/utilities-redesign.tsx:117 */}
        <V label={"className=\"ur-bill-reminder rounded-14 border-0 shadow-none\""} wide><div className="cg-fill"><Card className="ur-bill-reminder rounded-14 border-0 shadow-none"><div><strong>Hóa đơn đến hạn</strong><p>Xem và thanh toán hóa đơn của bạn</p></div><Button variant="secondary" size="32" onClick={() => { }}>Xem<ChevronRight size={16}/></Button></Card></div></V>
        <Note evidence label={"state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=primary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=secondary — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=bordered — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=interactive — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=media — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=footer — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"tone=\"primary\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"tone=\"secondary\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"padding=\"md\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"padding=\"lg\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"padding=\"none\" — contract hỗ trợ; không tự tạo call site."} />
      </Block>



      <Block name="Dialog" path="composite/dialog">
        {/* Source: app/(core)/(vsp)/cash-loan/external/bo-sung/bo-sung-form.tsx:458 */}
        <V label={"open=true · type=\"default\" · title · description · primaryLabel · secondaryLabel"} wide><PhonePreview><Dialog open type="default" title="Cho phép truy cập danh bạ" description="Ứng dụng chưa được cấp quyền truy cập danh bạ. Vui lòng cho phép để tiếp tục sử dụng tính năng này" primaryLabel="Mở cài đặt" secondaryLabel="Để sau" onClose={() => {}} footerProps={{ primaryProps: { onClick: () => {} }, secondaryProps: { onClick: () => {} } }} /></PhonePreview></V>
        {/* Source: app/(core)/(vsp)/cash-loan/external/quan-ly/qr-screen.tsx:136 (iconType unsupported) */}
        <V label={"open=true · type=\"icon\" · title · description · primaryLabel"} wide><PhonePreview><Dialog open type="icon" title="Chưa tạo được mã QR" description="Vui lòng thử lại hoặc chọn nguồn tiền khác." primaryLabel="Đã hiểu" secondaryLabel="" onClose={() => {}} footerProps={{ primaryProps: { onClick: () => {} }, secondaryProps: { onClick: () => {} } }} /></PhonePreview></V>
        {/* Source: app/(core)/(vsp)/core-wallet/flows/_recipient-screens.tsx:205 (CONTACT_COPY :83) */}
        <V label={"open=true · type=\"image\" · image · title · description · primaryLabel=\"Tiếp tục\" · secondaryLabel=\"Bỏ qua\""} wide><PhonePreview><Dialog open type="image" className="[&_.bg-tertiary]:bg-transparent [&_.bg-tertiary]:h-[64px] [&_.bg-tertiary]:w-[64px]" image={<img src="/core-wallet/transfer/contacts-book.png" alt="" width={64} height={64} className="mx-auto" />} title="Cho phép đồng bộ danh bạ" description="Cho phép VinPay truy cập và đồng bộ danh bạ trên thiết bị của bạn, bao gồm tên liên hệ và số điện thoại, lên hệ thống VinPay để tìm kiếm người nhận tiền và gợi ý bạn bè/liên hệ đang sử dụng VinPay." primaryLabel="Tiếp tục" secondaryLabel="Bỏ qua" onClose={() => {}} footerProps={{ primaryProps: { onClick: () => {} }, secondaryProps: { onClick: () => {} } }} /></PhonePreview></V>
        {(["warning", "error", "info", "verify"] as const).map(t => <V key={t} label={`type="icon" · icon=<SlotPopup type="${t}" /> · Figma Slot Popup ${t}`} wide><PhonePreview><Dialog open type="icon" icon={<SlotPopup type={t} />} title="Chưa tạo được mã QR" description="Vui lòng thử lại hoặc chọn nguồn tiền khác." primaryLabel="Đã hiểu" secondaryLabel="" onClose={() => {}} footerProps={{ primaryProps: { onClick: () => {} }, secondaryProps: { onClick: () => {} } }} /></PhonePreview></V>)}
        <Note evidence label={"state=closed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=open — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=read-only-preview — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=icon — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=image — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"type=\"default\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"type=\"icon\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"type=\"image\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"Figma: type=Icon — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: type=Image — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: type=default — đối chiếu contract; chỉ render khi có call site tương thích."} />
      </Block>




      <Block name="Empty Visual" path="composite/empty-visual">
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"search\""} wide><div className="cg-fill"><EmptyVisual kind="search" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"bank-unlinked\""} wide><div className="cg-fill"><EmptyVisual kind="bank-unlinked" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"bills-empty\""} wide><div className="cg-fill"><EmptyVisual kind="bills-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"contacts-empty\""} wide><div className="cg-fill"><EmptyVisual kind="contacts-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"history-empty\""} wide><div className="cg-fill"><EmptyVisual kind="history-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"contracts-empty\""} wide><div className="cg-fill"><EmptyVisual kind="contracts-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"vouchers-empty\""} wide><div className="cg-fill"><EmptyVisual kind="vouchers-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"phones-empty\""} wide><div className="cg-fill"><EmptyVisual kind="phones-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"products-empty\""} wide><div className="cg-fill"><EmptyVisual kind="products-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"packages-empty\""} wide><div className="cg-fill"><EmptyVisual kind="packages-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"dues-empty\""} wide><div className="cg-fill"><EmptyVisual kind="dues-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"pending-empty\""} wide><div className="cg-fill"><EmptyVisual kind="pending-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"events-empty\""} wide><div className="cg-fill"><EmptyVisual kind="events-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"tickets-empty\""} wide><div className="cg-fill"><EmptyVisual kind="tickets-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"notifications-empty\""} wide><div className="cg-fill"><EmptyVisual kind="notifications-empty" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"load-error\""} wide><div className="cg-fill"><EmptyVisual kind="load-error" /></div></V>
        {/* Source: app/(vinclub)/vinclub-home/experience/ui.tsx:158 (StateArt passes emptyKind unchanged; spec semantic kinds) */}
        <V label={"kind=\"link-invalid\""} wide><div className="cg-fill"><EmptyVisual kind="link-invalid" /></div></V>
        <Note evidence label={"state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=custom-size — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"kind=\"search\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"bank-unlinked\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"bills-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"contacts-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"history-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"contracts-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"vouchers-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"phones-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"products-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"packages-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"dues-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"pending-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"events-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"tickets-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"notifications-empty\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"load-error\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"kind=\"link-invalid\" — contract hỗ trợ; không tự tạo call site."} />
      </Block>

      <Block name="Feedback State" path="composite/feedback-state">
        {/* Source: app/(core)/driver-care/activate/flow.tsx:256 */}
        <V label={"title=\"Không tìm thấy bước này\""} wide><div className="cg-fill"><FeedbackState title="Không tìm thấy bước này"/></div></V>
        {/* Source: app/(core)/driver-care/opt/h4/programs/[id]/page.tsx:21 */}
        <V label={"title=\"Không tìm thấy chương trình\" · description=\"Chương trình này không còn trong danh sách.\" · actionLabel=\"Về trang chủ\" · acti"} wide><div className="cg-fill"><FeedbackState title="Không tìm thấy chương trình" description="Chương trình này không còn trong danh sách." actionLabel="Về trang chủ" actionProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/driver-care/opt/h4/voucher/[id]/page.tsx:82 */}
        <V label={"title=\"Không tìm thấy voucher\" · description=\"Voucher này không còn trong danh sách ưu đãi.\" · actionLabel=\"Về trang chủ\" · acti"} wide><div className="cg-fill"><FeedbackState title="Không tìm thấy voucher" description="Voucher này không còn trong danh sách ưu đãi." actionLabel="Về trang chủ" actionProps={{ onClick: () => { } }}/></div></V>
        {/* Source: app/(core)/driver-care/opt/h4/welfare/[id]/page.tsx:29 */}
        <V label={"title=\"Không tìm thấy quyền lợi\" · description=\"Quyền lợi này không còn trong danh sách.\" · actionLabel=\"Về trang chủ\" · acti"} wide><div className="cg-fill"><FeedbackState title="Không tìm thấy quyền lợi" description="Quyền lợi này không còn trong danh sách." actionLabel="Về trang chủ" actionProps={{ onClick: () => { } }}/></div></V>
        <Note evidence label={"state=block — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=screen — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=illustration — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=semantic-empty — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=text-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=button-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=no-action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"size=\"block\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"size=\"screen\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"actionHierarchy=\"primary\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"actionHierarchy=\"secondary\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"actionVariant=\"button\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"actionVariant=\"text\" — contract hỗ trợ; không tự tạo call site."} />
      </Block>



      <Block name="Glass Bar" path="composite/glass-bar">
        {(["hug", "fill"] as const).flatMap(layout => [true, false].flatMap(hasMain => {
          const items = [
            { value: "home", label: "Trang chủ", icon: <HugeiconsIcon icon={Home01Icon} strokeWidth={1.5} /> },
            { value: "transfer", label: "Chuyển tiền", icon: <HugeiconsIcon icon={MoneySend01Icon} strokeWidth={1.5} /> },
            { value: "history", label: "Lịch sử", icon: <HugeiconsIcon icon={Invoice01Icon} strokeWidth={1.5} /> },
            { value: "account", label: "Tài khoản", icon: <HugeiconsIcon icon={UserCircleIcon} strokeWidth={1.5} /> },
          ]
          const activeValues = hasMain && layout === "hug" ? items.map(item => item.value) : ["home"]
          return activeValues.map(active => <V key={`${layout}-${hasMain}-${active}`}
            label={`main=${hasMain} · ${layout} · active=${active}`} wide>
            <PhonePreview><div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              <GlassBar items={items} activeItem={active} layout={layout} homeIndicator
                mainItem={hasMain ? { icon: <HugeiconsIcon icon={QrSolidIcon} strokeWidth={0} />,
                  accessibilityLabel: "Quét mã QR" } : undefined} />
            </div></PhonePreview>
          </V>)
        }))}
      </Block>



      <Block name="Image Frame" path="composite/image-frame">
        {/* Source: app/(vinclub)/vinclub-home/experience/partner/native.tsx:258; partner/data.ts:46 */}
        <V label={"src=park.image · alt=park.name · ratio=\"wide\" · className=\"rounded-28\""} wide><PhonePreview><ImageFrame src="/vinclub-assets/events-v1/premium-sunset-v5.webp" alt="VinWonders Nha Trang" ratio="wide" className="rounded-28" /></PhonePreview></V>
        <Note evidence label={"state=square — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=wide — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=tall — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=loading — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=loaded — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=fallback — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=error — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"ratio=\"square\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"ratio=\"wide\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"ratio=\"tall\" — contract hỗ trợ; không tự tạo call site."} />
      </Block>

      <Block name="Inform Message" path="composite/inform-message">
        {(["secondary", "primary", "warning", "success", "error"] as const).map(hierarchy => (
          <V key={hierarchy} label={`hierarchy="${hierarchy}"`} wide><div className="cg-fill">
            <InformMessage hierarchy={hierarchy} body="Thông tin này được dùng để liên hệ chỉ khi khoản vay gặp vấn đề cần giải quyết. Dữ liệu được bảo mật theo quy định." />
          </div></V>
        ))}
        <V label='hierarchy="primary" · action' wide><div className="cg-fill">
          <InformMessage hierarchy="primary" body="Chỉ hiện ngân hàng hỗ trợ liên kết với VinClub. Tài khoản phải đứng tên bạn để bảo vệ giao dịch." actionLabel="Tìm hiểu thêm" />
        </div></V>
      </Block>

      <Block name="Keyboard" path="composite/keyboard">
        {/* Source: app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:420 (KeypadIOS alias) */}
        <V label={"<Keyboard onPress={() =>"} wide><PhonePreview><Keyboard onPress={() => {}} onDel={() => {}} /></PhonePreview></V>
        <Note evidence label={"state=default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=pressed — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=delete — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=blank — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <V label="TextKeyboard · tìm kiếm" wide><div className="relative w-full h-[var(--vp-layout-text-keyboard)]"><TextKeyboard onKey={() => {}} onSubmit={() => {}} onAccessory={() => {}} /></div></V>
        <V label="payment · 000" wide><div className="cg-fill"><Keyboard variant="payment" onPress={() => {}} onDel={() => {}} /></div></V>
      </Block>

















      <Block name="Screen" path="composite/screen">
        <V label="Content and system inset" wide><PhonePreview><Screen safeTop={false}>Nạp tiền</Screen></PhonePreview></V>
        <V label="Payment home indicator" wide><PhonePreview><HomeIndicator placement="payment" /></PhonePreview></V>
        <V label="System home indicator"><HomeIndicatorBar /></V>
      </Block>
      <Block name="Section" path="composite/section">
        {/* Source: app/(core)/(vsp)/sinhloi/settings/page.tsx:67 */}
        <V label={"title=\"PHÁP LÝ\""} wide><div className="cg-fill"><Section title="PHÁP LÝ">
          <ItemList>
            <ItemListItem label="Điều khoản sử dụng" showChevron onPress={() => { }} divider/>
            <ItemListItem label="Chính sách bảo mật" showChevron onPress={() => { }}/>
          </ItemList>
        </Section></div></V>
        {/* Source: app/(core)/(vsp)/sinhloi/settings/page.tsx:245 */}
        <V label={"default"} wide><div className="cg-fill"><Section>
          <p className="text-md font-semibold text-foreground">
            Giao dịch không thành công thì phải làm thế nào?
          </p>
          <p className="text-sm text-foreground-secondary mt-[var(--vp-space-stack-xs)]">
            Xem hướng dẫn xử lý &rarr;
          </p>
        </Section></div></V>
        {/* Source: app/(vinpay)/ui-templates/design-system/page.tsx:67 */}
        <V label={"default"} wide><div className="cg-fill"><Section><p className="typo-body-m">Legacy code-only Card</p><p className="typo-body-s text-foreground-secondary">This shadcn-derived component is retained in the registry for compatibility. Use Section for template surfaces; Card is not promoted as a VSP DLS component.</p></Section></div></V>
        {/* Source: app/(vinpay)/ui-templates/revolut/screens.tsx:33 */}
        <V label={"default"} wide><div className="cg-fill"><Section><CreditCard /><p className="typo-title-s">Get card</p></Section></div></V>
        {/* Source: app/(vinpay)/ui-templates/revolut/screens.tsx:33 */}
        <V label={"default"} wide><div className="cg-fill"><Section><Star /><p className="typo-title-s">Challenges</p></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/dls/event-screens.tsx:96 */}
        <V label={"className=\"flex flex-col gap-[var(--vp-space-stack-md)]\""} wide><div className="cg-fill"><Section className="flex flex-col gap-[var(--vp-space-stack-md)]"><span className="typo-caption-m text-foreground-success">Đăng ký miễn phí</span><h2 className="typo-title-m">Tham gia câu lạc bộ tô tượng kích thước siêu lớn</h2><p className="typo-body-s text-foreground-secondary">14:00 - 28/06/2024 · Thành phố Hồ Chí Minh</p><Button variant="secondary" onClick={() => { }}>Đăng ký sự kiện</Button></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/dls/event-screens.tsx:104 */}
        <V label={"default"} wide><div className="cg-fill"><Section><h3 className="typo-title-s">VINHOMES GRAND PARK</h3><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Số 512 đường Nguyễn Xiển, Phường Long Thạnh Mỹ, Quận 9, TP. Hồ Chí Minh</p></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/dls/event-screens.tsx:135 */}
        <V label={"default"} wide><div className="cg-fill"><Section><p className="typo-body-s">Thông tin vé sẽ được gửi qua App VinClub và địa chỉ email được cung cấp.</p><p className="mt-[var(--vp-space-stack-sm)] typo-body-xs text-foreground-secondary">Bản local chỉ tạo đơn mô phỏng.</p></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/dls/event-screens.tsx:166 */}
        <V label={"default"} wide><div className="cg-fill"><Section><h2 className="typo-title-s">Câu lạc bộ tô tượng kích thước siêu lớn</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-success">Đã đăng ký trong bản local</p></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/dls/event-screens.tsx:172 */}
        <V label={"default"} wide><div className="cg-fill"><Section><h2 className="typo-title-m">Tham gia câu lạc bộ tô tượng kích thước siêu lớn</h2><p className="mt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">14:00 - 28/06/2024 · Thành phố Hồ Chí Minh</p></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/exploration/page.tsx:211 */}
        <V label={"title=\"Luồng 1\""} wide><div className="cg-fill"><Section title="Luồng 1"><p className="typo-body-s">Trang chủ → quyền lợi → xác nhận đổi → xuất trình mã → điểm bán xác nhận → lịch sử.</p></Section></div></V>
        {/* Source: app/(vinpay)/vinclub/exploration/page.tsx:211 */}
        <V label={"title=\"Luồng 2\""} wide><div className="cg-fill"><Section title="Luồng 2"><p className="typo-body-s">Khám phá → chọn kỳ nghỉ → thông tin khách → yêu cầu → chờ / xác nhận / thất bại.</p></Section></div></V>
        <Note evidence label={"state=title — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=no-title — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=action — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=vertical — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=horizontal — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=padding-disabled — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"direction=\"vertical\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"direction=\"horizontal\" — contract hỗ trợ; không tự tạo call site."} />
        <Note evidence label={"Figma: Padding top=True — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: Padding top=False — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: Padding bottom=True — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: Padding bottom=False — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: Slot auto layout=Horizontal — đối chiếu contract; chỉ render khi có call site tương thích."} />
        <Note evidence label={"Figma: Slot auto layout=Vertical — đối chiếu contract; chỉ render khi có call site tương thích."} />
      </Block>













      <Block name="Terms" path="composite/terms">
        {/* Source: app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:168 (content :148) */}
        <V label={"withCheckbox · checked=false · onChange"} wide><PhonePreview><Terms withCheckbox checked={false} onChange={() => {}}>Tôi đồng ý cho V-Smart chuyển cho và nhận từ Techcombank dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm, để liên kết ví với tài khoản thanh toán.</Terms></PhonePreview></V>
        {/* Source: app/(core)/(vsp)/core-wallet/flows/_link-screens.tsx:168 (content :148) */}
        <V label={"withCheckbox · checked=true · onChange"} wide><PhonePreview><Terms withCheckbox checked={true} onChange={() => {}}>Tôi đồng ý cho V-Smart chuyển cho và nhận từ Techcombank dữ liệu của tôi, bao gồm dữ liệu cá nhân nhạy cảm, để liên kết ví với tài khoản thanh toán.</Terms></PhonePreview></V>
        <Note evidence label={"state=text — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=checkbox — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=checked — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=unchecked — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=prototype-default — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=prototype-fixed-bottom — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
        <Note evidence label={"state=prototype-group — Xem các ví dụ màn hình bên trên; trạng thái phụ thuộc tương tác/host."} />
      </Block>


      <Block name="Toast Bar" path="composite/toast-bar">
        {(["default", "error", "success"] as const).map(type => {
          const body = type === "error" ? "Không thể đổi tài khoản liên kết. Vui lòng thử lại." : "Đã thay đổi số tài khoản liên kết"
          return <React.Fragment key={type}>
            <V label={type + " · body"} wide><PhonePreview><div className="cg-toast-inset"><ToastBar type={type} body={body} onClose={() => {}} /></div></PhonePreview></V>
            <V label={type + " · title + body"} wide><PhonePreview><div className="cg-toast-inset"><ToastBar type={type} title="Tài khoản liên kết" body={body} onClose={() => {}} /></div></PhonePreview></V>
          </React.Fragment>
        })}
        <V label="default · action" wide><PhonePreview><div className="cg-toast-inset"><ToastBar body="Đã thay đổi số tài khoản liên kết" actionLabel="Xem chi tiết" onAction={() => {}} /></div></PhonePreview></V>
      </Block>






    </main>
    </Selected.Provider>
    <Inspector />
  </TooltipProvider>
}

const CSS = `
.cg-side{position:fixed;left:0;top:0;bottom:0;width:220px;overflow-y:auto;padding:var(--vp-space-stack-xl) var(--vp-space-stack-md);background:var(--vp-color-background-contextual-white);border-right:1px solid var(--vp-color-component-playbook-divider);display:flex;flex-direction:column;gap:var(--vp-space-detail-gap);font-family:Inter,system-ui,sans-serif;z-index:10}
.cg-side a{font-size:13px;padding:var(--vp-space-detail-stack) var(--vp-space-item-gap-compact);border-radius:var(--vp-radius-surface-compact);color:var(--vp-color-component-playbook-ink);text-decoration:none}
.cg-side a:hover{background:var(--vp-color-component-playbook-gallery-canvas)}
.cg-side a[data-on]{background:var(--vp-color-component-playbook-ink);color:var(--vp-color-foreground-white)}
.cg-side .cg-eyebrow{padding:0 var(--vp-space-item-gap-compact) var(--vp-space-item-gap-compact)}
.cg{margin-left:calc(3 * var(--vp-space-section-display-gap) + var(--vp-space-section-heading-inset));max-width:1200px;padding:var(--vp-space-section-group-gap) var(--vp-space-section-gap) calc(3 * var(--vp-space-section-break));font-family:Inter,system-ui,sans-serif;color:var(--vp-color-component-playbook-ink);display:flex;flex-direction:column;gap:var(--vp-space-section-heading-inset);background:var(--vp-color-component-playbook-gallery-canvas);min-height:100vh}
body{background:var(--vp-color-component-playbook-gallery-canvas)}
.cg-top h1{font-size:28px;margin:var(--vp-space-stack-xs) 0 var(--vp-space-detail-stack)}
.cg-top p{color:var(--vp-color-component-playbook-muted-ink);margin:0 0 var(--vp-space-stack-md)}
.cg-eyebrow{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--vp-color-component-playbook-muted-ink);font-weight:600}
.cg-top nav{display:flex;flex-wrap:wrap;gap:var(--vp-space-detail-stack)}
.cg-top nav a{font-size:12px;padding:var(--vp-space-stack-xs) var(--vp-space-item-gap-compact);border:1px solid var(--vp-color-component-playbook-edge);border-radius:var(--vp-radius-action-pill);background:var(--vp-color-background-contextual-white);color:var(--vp-color-component-playbook-ink);text-decoration:none}
.cg-block{background:var(--vp-color-background-contextual-white);border:1px solid var(--vp-color-component-playbook-divider);border-radius:var(--vp-radius-card-compact);padding:var(--vp-space-stack-xl);scroll-margin-top:var(--vp-space-stack-lg)}
.cg-head{display:flex;align-items:baseline;gap:var(--vp-space-stack-md);margin-bottom:var(--vp-space-item-content-gap)}
.cg-head h2{font-size:18px;margin:0}
.cg-head code,.cg-label{font:11.5px/1.4 ui-monospace,Menlo,monospace;color:var(--vp-color-component-playbook-muted-ink)}
.cg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--vp-space-stack-md)}
.cg-cell{border:1px solid var(--vp-color-component-playbook-example-edge);border-radius:var(--vp-radius-surface-inset);padding:var(--vp-space-item-content-gap);display:flex;flex-direction:column;gap:var(--vp-space-item-gap-compact);min-width:0}
.cg-wide{grid-column:span 2}
.cg-stage{min-height:56px;display:flex;align-items:center;justify-content:center}
.cg-fill{width:100%}
.cg-dark{background:var(--vp-color-component-playbook-inverse-stage);padding:var(--vp-space-item-gap-compact);border-radius:var(--vp-radius-control-option);display:flex}
.cg-phone{transform:translateZ(0);contain:paint;width:390px;max-width:100%;background:var(--vp-color-background-contextual-white);border:1px solid var(--vp-color-component-playbook-divider);border-radius:var(--vp-radius-surface-inset);overflow:hidden;position:relative}
.cg-toast-inset{box-sizing:border-box;width:min(100%,calc(var(--vp-layout-screen-width) - 2 * var(--vp-space-screen-inset)));margin-inline:auto}
.cg-phone [data-slot=fixed-bottom]{position:relative}
.cg-missing{border:1px dashed var(--vp-color-component-playbook-missing-edge);background:var(--vp-color-component-playbook-missing-stage);color:var(--vp-color-component-playbook-error-ink);font-size:13px;font-weight:600}
.cg-preview{height:620px;transform:translateZ(0);isolation:isolate}
.cg-preview > [data-slot=screen]{height:100%}
.cg-label{overflow-wrap:anywhere}
.cg-sheet-anchor{anchor-name:--cg-sheet;position:absolute;inset:0}
body > div:has(> .cg-sheet-preview){position:fixed;position-anchor:--cg-sheet;left:anchor(left);top:anchor(top);width:390px;height:620px;transform:translateZ(0);overflow:hidden;pointer-events:none}
.cg-sheet-preview{pointer-events:auto}

.cg-phone-dark{background:var(--vp-color-component-playbook-inverse-stage)}
/* Gallery only: the app-wide status-ink sampler reads this page as light; white-text headers keep their own ink. */
html body .cg .cg-phone-dark [data-status-bar],html body .cg .cg-phone-dark [data-status-bar] *{color:var(--vp-color-foreground-white)!important}
.cg-note{border:1px dashed var(--vp-color-component-playbook-annotation-edge);background:var(--vp-color-component-playbook-annotation-surface);color:var(--vp-color-component-playbook-muted-ink);font-size:13px;font-weight:600}
.cg-anchor{font-size:14px;text-decoration:underline dotted}
@media (max-width:520px){.cg-wide{grid-column:auto}}
`
