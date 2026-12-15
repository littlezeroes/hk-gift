"use client"

/* Pattern "detail" — số lớn + huy hiệu, pill thao tác, thẻ nhãn–giá trị. */

import { Download, LoaderCircle, Pencil, X } from "lucide-react"
import { Body, Card, DetailHead, Frame, Indicator, KV, Nav, Pill, Row, Stack, StatusBar } from "../kit"

/* Huy hiệu merchant 48 */
/* Huy hiệu merchant: ảnh gốc là logo Apple Pay / Visa — nhãn hiệu bên thứ ba,
   không chép lại. Dùng mark trung tính, giữ đúng hình tròn 48 và vị trí. */
function WalletBadge() {
  return <span className="rev-wallet-badge" style={{ width: 48, height: 48, borderRadius: "var(--vp-radius-chip)", background: "var(--rev-pill)", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--rev-fg)" aria-hidden><rect x="2.5" y="5.5" width="19" height="13" rx="3" /><rect x="2.5" y="8.6" width="19" height="2.6" fill="var(--rev-pill)" /></svg>
  </span>
}
function SchemeBadge({ declined }: { declined?: boolean }) {
  return <span style={{ width: 48, height: 48, borderRadius: "var(--vp-radius-chip)", background: "var(--rev-art-83)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--rev-art-84)" aria-hidden><rect x="2.5" y="5.5" width="19" height="13" rx="3" /><rect x="2.5" y="8.6" width="19" height="2.6" fill="var(--rev-art-83)" /></svg>
    {declined && <span style={{ position: "absolute", right: "var(--uit-space-neg-2)", bottom: "var(--uit-space-neg-2)", width: 18, height: 18, borderRadius: "var(--vp-radius-chip)", background: "var(--rev-red)", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={12} strokeWidth={3} color="var(--rev-fg)" /></span>}
  </span>
}

/* cfa1a923 · +$20 nạp qua Apple Pay, Completed */
export function DetailTopupCompleted() {
  return <Frame raised>
    <StatusBar />
    <Nav close />
    <Body>
    <DetailHead amount="+$20" title="Money added via Apple Pay" meta="20 Feb, 11:17 PM" badge={<WalletBadge />} />
    <Stack>
      <Card>
        <KV label="Status" value="Completed" />
        <KV label="Confirmation" value={<LoaderCircle size={20} className="rev-fg-2" style={{ color: "var(--rev-fg-2)" }} />} />
      </Card>
      <Card>
        <KV label="Card" value="MASTERCARD ··2675" />
      </Card>
      <Card>
        <Row title={<span className="rev-row-label">Exclude from analytics</span>} toggle={false} />
        <KV label="Category" value={<span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>🏦 Top ups</span>} />
        <KV label="Amount in analytics" value={<span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}><Pencil size={15} /> $20</span>} />
      </Card>
      <Card>
        <KV label="Total received" value="$39.88" />
        <KV label="Number of transactions" value="3" />
        <Row title={<span className="rev-row-label">See all</span>} chevron />
      </Card>
      <Card>
        <KV label="Note" value={<span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}><Pencil size={15} /> Add note</span>} />
      </Card>
      <Card>
        <Row title={<span className="rev-row-label">Get help</span>} chevron />
      </Card>
    </Stack>
    </Body>
    <Indicator />
  </Frame>
}

/* 95dc85c9 · $20 bị từ chối — số gạch ngang, thẻ Status nêu lý do */
export function DetailDeclinedStruck() {
  return <Frame raised>
    <div style={{ height: 8, background: "var(--rev-art-67)", flexShrink: 0 }} />
    <StatusBar />
    <Nav close />
    <DetailHead amount="$20" struck title="Money added via ··7390" meta="Moments ago" badge={<SchemeBadge declined />} />
    <Stack>
      <Card pad>
        <p className="rev-row-label" style={{ marginBottom: "var(--uit-space-grid-4)" }}>Status</p>
        <p className="rev-row-title">Declined • Your bank declined this transaction due to insufficient funds</p>
      </Card>
      <Card>
        <KV label="Confirmation" value={<span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}><Download size={16} /> Download</span>} />
      </Card>
      <Card>
        <KV label="Issuing bank" value="WISE ASIA-PACIFIC PT…" />
        <KV label="Card" value="VISA ··7390" />
      </Card>
      <Card>
        <KV label="Note" value={<span className="rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}><Pencil size={15} /> Add note</span>} />
      </Card>
      <Card>
        <Row title={<span className="rev-row-label">Get help</span>} chevron />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}

/* 95b4f606 · -US$1.99 Recurring Buy AAPL — pill Cancel dưới đầu màn */
export function DetailRecurringBuy() {
  return <Frame raised>
    <StatusBar />
    <Nav close />
    <DetailHead amount="-US$1.99" title="Recurring Buy AAPL" meta="Moments ago" badge={<WalletBadge />} />
    <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)", marginTop: "calc(var(--uit-space-grid-8) * -1)" }}>
      <Pill sm><X size={16} strokeWidth={2.5} />Cancel</Pill>
    </div>
    <Stack>
      <Card>
        <KV label="Next purchase" value="28 February" />
      </Card>
      <Card>
        <KV label="Repeat" value="Monthly" />
        <KV label="Auto top-up" value="None" />
      </Card>
      <Card>
        <Row title="Something wrong? Get help!" chevron />
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}
