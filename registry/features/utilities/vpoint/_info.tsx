"use client"
/* Điều khoản cập nhật (v1 14-03, was blank) · Cách tích VPoint (v1 18-01) · Chính sách VPoint (v1 18-03). */
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Phone, Footer, ContentSection } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { EARN_GUIDE, POLICY, TERMS_UPDATE } from "./_data"
import { useVPoint } from "./_shared"

function Bullets({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul"
  return <List className={`${ordered ? "list-decimal" : "list-disc"} flex flex-col gap-[var(--vp-space-stack-sm)] pl-[var(--vp-space-card-padding-spacious)] [font-family:var(--vp-type-body-m-family)] [font-size:var(--vp-type-body-m-size)] [line-height:var(--vp-type-body-m-line-height)] [font-weight:var(--vp-type-body-m-weight)] [letter-spacing:var(--vp-type-body-m-letter-spacing)] text-foreground marker:text-foreground-secondary`}>{items.map(item => <li key={item}>{item}</li>)}</List>
}

function Card({ title, children }: { title?: string; children: React.ReactNode }) {
  return <div className="flex flex-col gap-[var(--vp-space-stack-md)] rounded-[var(--vp-radius-card)] bg-[var(--vp-color-background-surface-primary)] p-[var(--vp-space-card-padding)] shadow-[0_0_0_1px_var(--vp-color-border-primary)]">{title && <h2 className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)]">{title}</h2>}{children}</div>
}

export function TermsUpdate() {
  const { back, push } = useVPoint()
  const acknowledge = () => {
    /* Tells Tiện ích to hide the "Điều khoản … vừa được cập nhật" banner until the next change. */
    if (window.parent !== window) window.parent.postMessage({ type: "vsp:vpoint-terms-seen" }, "*")
    back()
  }
  return <Phone title="Thông tin cập nhật" subtitle={TERMS_UPDATE.effective} onBack={back} scenarioId="vpoint-terms" footer={<Footer label="Đã hiểu" onAction={acknowledge} showHomeIndicator />}>
    <ContentSection>
      <Card title={TERMS_UPDATE.title}><Bullets items={TERMS_UPDATE.changes} /></Card>
    </ContentSection>
    <ContentSection>
      <ItemListItem label="Chính sách VPoint" sublabel="Tích và tiêu VPoint" showChevron onPress={() => push({ screen: "policy" })} />
      <ItemListItem label="Cách tích VPoint" showChevron onPress={() => push({ screen: "guide" })} />
    </ContentSection>
  </Phone>
}

export function EarnGuide() {
  const { back } = useVPoint()
  return <Phone title="Cách tích VPoint" onBack={back} scenarioId="vpoint-guide" footer={<Footer />}>
    <ContentSection><InformMessage hierarchy="primary" icon={<Icon icon={InformationCircleIcon} size={20} />} body={EARN_GUIDE.tiers} /></ContentSection>
    <ContentSection><Card title="Hướng dẫn"><Bullets ordered items={EARN_GUIDE.steps} /></Card></ContentSection>
  </Phone>
}

export function Policy() {
  const { back } = useVPoint()
  return <Phone title="Chính sách VPoint" onBack={back} scenarioId="vpoint-policy" footer={<Footer />}>
    <ContentSection>
      <Card title="Tích VPoint"><Bullets items={POLICY.earn} /></Card>
      <Card title="Tiêu VPoint"><Bullets items={POLICY.spend} /></Card>
    </ContentSection>
  </Phone>
}
