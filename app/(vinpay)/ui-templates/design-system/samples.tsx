"use client"

import { useState } from "react"
import { ChevronLeft, CircleHelp, Info, Search, ShieldCheck, Wallet } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { PaymentFixedBottom as FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemListItem } from "@vinpay/components/ui/item-list"
import { TextField } from "@vinpay/components/ui/text-field"
import { SearchBar } from "@vinpay/components/ui/search-bar"
import { Checkbox } from "@vinpay/components/ui/checkbox"
import { PaymentToggle as Toggle } from "@vsp/design-system/components/base/toggle/toggle"
import { Radio } from "@vinpay/components/ui/radio"
import { Chip } from "@vinpay/components/ui/chip"
import { PaymentTab as Tab } from "@vsp/design-system/components/composite/tab/tab"
import { PaymentPinInput as PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { KeypadIOS } from "@vinpay/components/ui/keypad-ios"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { PaymentInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { PaymentBadge as Badge } from "@vsp/design-system/components/base/badge/badge"
import { NativeSkeleton as Skeleton } from "@vsp/design-system/components/base/skeleton/skeleton"
import { TextArea } from "@vinpay/components/ui/text-area"

export const liveSamples = ["button", "text-button", "header", "section", "fixed-bottom", "item-list", "text-field", "search-bar", "checkbox", "toggle", "radio", "chip", "tab", "pin-input", "feedback-state", "inform-message", "toast-bar", "badge", "skeleton", "text-area"]

export function ComponentSample({ id }: { id: string }) {
  const [value, setValue] = useState("")
  const [checked, setChecked] = useState(false)
  const [active, setActive] = useState("first")
  const [variant, setVariant] = useState("primary")
  const [message, setMessage] = useState("")
  const tabs = [{ label: "First", value: "first" }, { label: "Second", value: "second" }]
  const note = message ? <p role="status" className="typo-body-s text-foreground-success">{message}</p> : null
  switch (id) {
    case "button": return <div className="ds-stack"><Tab variant="secondary" tabs={[{ label: "Primary", value: "primary" }, { label: "Secondary", value: "secondary" }, { label: "Danger", value: "danger" }]} activeTab={variant} onTabChange={setVariant}/><Button variant={variant === "secondary" ? "secondary" : "primary"} intent={variant === "danger" ? "danger" : "default"} onClick={() => setMessage("Action completed")} leftIcon={<Wallet size={20}/>}>Continue</Button><Button variant="secondary" disabled>Disabled</Button>{note}</div>
    case "text-button": return <><TextButton size="24" onClick={() => setMessage("Text action selected")}>View details</TextButton>{note}</>
    case "header": return <Header variant="large-title" largeTitle="Wallet" description="Large title with icon-only navigation." leading={<Button variant="secondary" size="32" aria-label="Back"><ChevronLeft size={20}/></Button>} trailing={<CircleHelp size={24}/>}/>
    case "section": return <Section variant="page" title="Your accounts" action="View all" onAction={() => setMessage("All accounts selected")}><ItemListItem label="Personal wallet" subtitle="Available balance" metadata="₫ 1,250,000" prefix={<Wallet size={24}/>}/>{note}</Section>
    case "fixed-bottom": return <div className="ds-fixed-preview"><p className="typo-body-m text-foreground-secondary">A fixed action and home indicator within a screen.</p><FixedBottom className="ds-static-fixed" showHomeIndicator><Button className="w-full" onClick={() => setMessage("Continue selected")}>Continue</Button>{note}</FixedBottom></div>
    case "item-list": return <div><ItemListItem label="Personal wallet" subtitle="Available balance" metadata="₫ 1,250,000" prefix={<Wallet size={24}/>} showChevron onPress={() => setMessage("Wallet selected")}/><ItemListItem label="Security" sublabel="Keep your account protected" prefix={<ShieldCheck size={24}/>} prefixType="icon" suffix={<Toggle aria-label="Security enabled" checked={checked} onChange={setChecked}/>}/>{note}</div>
    case "text-field": return <TextField label="Email" aria-label="Demo email" value={value} onChange={e => setValue(e.target.value)} helpText="Use the email linked to your account." error={value && !value.includes("@") ? "Enter a valid email address." : undefined}/>
    case "search-bar": return <div className="ds-stack"><SearchBar aria-label="Demo search" value={value} onChange={setValue} placeholder="Search transactions"/><p className="typo-body-s text-foreground-secondary">{value ? `Searching: ${value}` : "Type to preview the filled state."}</p></div>
    case "checkbox": return <div className="ds-inline"><Checkbox aria-label="Accept terms" checked={checked} onChange={setChecked}/><span className="typo-body-m">Accept terms · {checked ? "Checked" : "Unchecked"}</span><Checkbox aria-label="Partial selection" indeterminate/><Checkbox aria-label="Disabled checkbox" disabled/></div>
    case "toggle": return <div className="ds-inline"><Toggle aria-label="Notifications" checked={checked} onChange={setChecked}/><span className="typo-body-m">Notifications {checked ? "on" : "off"}</span><Toggle aria-label="Disabled toggle" disabled/></div>
    case "radio": return <div className="ds-inline"><Radio aria-label="Standard plan" checked={!checked} onChange={() => setChecked(false)}/><span>Standard</span><Radio aria-label="Premium plan" checked={checked} onChange={() => setChecked(true)}/><span>Premium</span></div>
    case "chip": return <div className="ds-inline"><Chip selected={checked} onClick={() => setChecked(!checked)}>Transactions</Chip><Chip variant="outline" size="sm">Outline</Chip></div>
    case "tab": return <div className="ds-stack"><Tab tabs={tabs} activeTab={active} onTabChange={setActive}/><Tab variant="secondary" size="32" tabs={tabs} activeTab={active} onTabChange={setActive}/><p className="typo-body-s">Selected: {active}</p></div>
    case "pin-input": return <div className="ds-stack"><PinInput length={6} value={value} onChange={setValue}/><KeypadIOS onPress={digit => setValue(current => (current + digit).slice(0, 6))} onDel={() => setValue(current => current.slice(0, -1))}/></div>
    case "feedback-state": return <><FeedbackState icon={<Search size={64}/>} title="No results found" description="Try another search term." actionLabel="Reset search" actionProps={{ onClick: () => setMessage("Search reset") }}/>{note}</>
    case "inform-message": return <div className="ds-stack"><InformMessage hierarchy="warning" icon={<Info size={20}/>} body="Review the details before continuing." actionLabel="View details" onAction={() => setMessage("Details opened")}/><InformMessage hierarchy="success" body="Your account is up to date."/>{note}</div>
    case "toast-bar": return message ? <p role="status" className="typo-body-s text-foreground-secondary">Toast dismissed.</p> : <ToastBar type="success" title="Changes saved" body="Your preferences have been updated." onClose={() => setMessage("Dismissed")}/>
    case "badge": return <div className="ds-inline">{(["default", "success", "warning", "danger", "info"] as const).map(item => <Badge key={item} variant={item} dot>{item}</Badge>)}</div>
    case "skeleton": return <div className="ds-stack"><Skeleton variant="circle" width={48} height={48}/><Skeleton variant="text" width="75%"/><Skeleton variant="shape" width="50%"/><Skeleton variant="rect" height={80}/></div>
    case "text-area": return <TextArea label="Notes" aria-label="Demo notes" value={value} onChange={setValue} maxLength={160} helpText="Add a short description."/>
    default: return <p className="typo-body-m text-foreground-secondary">Source API and registered variants are listed below. This component has no live example in this explorer.</p>
  }
}
