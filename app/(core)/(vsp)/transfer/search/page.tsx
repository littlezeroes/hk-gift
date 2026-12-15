"use client"

import { TransferRecipientRow } from "@vsp/design-system/components/composite/item-list/item-list";
import * as React from "react"
import { DestinationBadge } from "@vsp/design-system/components/base/badge/badge"
import { RecipientAvatar } from "@vsp/design-system/components/base/avatar/avatar"
import { useRouter, useSearchParams } from "next/navigation"
import { Check } from "lucide-react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── Mock Data ──────────────────────────────────────────────── */
const SAVED_P2P = [
  { id: 1, name: "Phạm Văn Nam", phone: "0983 882 233", avatar: "PN", type: "p2p" as const },
  { id: 2, name: "Đào Văn Nam", phone: "0901 232 512", avatar: "ĐN", type: "p2p" as const },
  { id: 3, name: "Trần Lan", phone: "0912 345 678", avatar: "TL", type: "p2p" as const },
]

const SAVED_BANK = [
  { id: 1, name: "Nguyễn Văn Mạnh", stk: "8288 812 121", bank: "Techcombank", bankShort: "TCB", avatar: "NM", type: "bank" as const },
  { id: 2, name: "Trần Thị Lan", stk: "1023 456 789", bank: "Vietcombank", bankShort: "VCB", avatar: "TL", type: "bank" as const },
]

/* ── Highlight text ─────────────────────────────────────────── */
function HighlightText({ text, highlight }: { text: string; highlight: string }) {
  if (!highlight) return <>{text}</>
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase())
  if (idx === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, idx)}
      <span className="text-foreground font-bold">{text.slice(idx, idx + highlight.length)}</span>
      {text.slice(idx + highlight.length)}
    </>
  )
}

/* ── Detect Badge ───────────────────────────────────────────── */
function DetectBadge({ type }: { type: "sdt" | "stk" }) {
  const wallet = type === "sdt"
  return (
    <DestinationBadge destination={wallet ? "wallet" : "bank"} presentation="detected">
      {wallet ? "SĐT → Ví VSP" : "STK → Ngân hàng"}
    </DestinationBadge>
  )
}

/* ── Resolved Card ──────────────────────────────────────────── */
function ResolvedCard({
  name,
  sub,
  badge,
  onTransfer,
}: {
  name: string
  sub: string
  badge: React.ReactNode
  onTransfer: () => void
}) {
  return (
    <div className="bg-secondary rounded-[var(--vp-radius-card-medium)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-inline-inset)]">
      <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
        <RecipientAvatar initials={name.split(" ").map((w) => w[0]).join("").slice(0, 2)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-[var(--vp-space-inline-md)]">
            <p className="text-[15px] font-semibold leading-[22px] text-foreground">{name}</p>
            <Check size={14} className="text-success shrink-0" />
          </div>
          <p className="text-[13px] font-normal leading-[18px] text-foreground-secondary">{sub}</p>
        </div>
        {badge}
      </div>
      <div className="pt-[var(--vp-space-stack-md)]">
        <Button variant="primary" size="32" className="w-full" onClick={onTransfer}>
          Chuyển tiền
        </Button>
      </div>
    </div>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
function TransferSearchContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const state = searchParams.get("state") ?? "default"

  const isDefault = state === "default"
  const isTypingSdt = state === "typing-sdt"
  const isTypingStk = state === "typing-stk"
  const isTypingName = state === "typing-name"
  const isSdtResolved = state === "sdt-resolved"
  const isStkResolved = state === "stk-resolved"
  const isNoResult = state === "no-result"

  const getInputValue = () => {
    switch (state) {
      case "typing-sdt": return "098"
      case "typing-stk": return "1903"
      case "typing-name": return "Nam"
      case "sdt-resolved": return "0987 654 321"
      case "stk-resolved": return "19038291832"
      case "no-result": return "xyzabc"
      default: return ""
    }
  }

  /* Filter saved results */
  const getP2PResults = () => {
    if (isTypingSdt) return SAVED_P2P.filter((r) => r.phone.replace(/\s/g, "").includes("098"))
    if (isTypingName) return SAVED_P2P.filter((r) => r.name.toLowerCase().includes("nam"))
    return []
  }

  const getBankResults = () => {
    if (isTypingStk) return SAVED_BANK.filter((r) => r.stk.replace(/\s/g, "").includes("1903"))
    if (isTypingName) return SAVED_BANK.filter((r) => r.name.toLowerCase().includes("nam"))
    return []
  }

  const p2pResults = getP2PResults()
  const bankResults = getBankResults()
  const hasResults = p2pResults.length > 0 || bankResults.length > 0

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      {/* ── Status bar ── */}
      <div className="w-full shrink-0 h-[44px]" aria-hidden="true" />

      {/* ── Search bar (custom, no Header) ── */}
      <div className="flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)]">
        <div className="flex-1 flex items-center gap-[var(--vp-space-item-gap-compact)] bg-secondary rounded-[var(--vp-radius-surface-inset)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-stack-md)]">
          <svg
            width="18" height="18" viewBox="0 0 24 24" fill="none"
            className="shrink-0 text-foreground-secondary"
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="m16.5 16.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={getInputValue()}
            readOnly
            autoFocus={isDefault}
            placeholder="SĐT, STK, hoặc tên người nhận"
            className="flex-1 min-w-0 bg-transparent outline-none text-[15px] font-medium leading-[22px] text-foreground placeholder:text-foreground-secondary"
          />
        </div>
        <button
          type="button"
          onClick={() => router.push("/transfer/entry")}
          className="text-[15px] font-semibold leading-[22px] text-foreground shrink-0"
        >
          Hủy
        </button>
      </div>

      {/* ── Detect badge ── */}
      {(isTypingSdt || isSdtResolved) && (
        <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)]">
          <DetectBadge type="sdt" />
        </div>
      )}
      {(isTypingStk || isStkResolved) && (
        <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)]">
          <DetectBadge type="stk" />
        </div>
      )}

      <div className="flex-1 overflow-y-auto pb-[var(--vp-space-section-group-gap)]">
        {/* ── Default: hint chips ── */}
        {isDefault && (
          <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
            <p className="text-[13px] font-semibold leading-[18px] text-foreground-secondary uppercase tracking-[0.5px] mb-[var(--vp-space-stack-md)]">
              Tìm nhanh
            </p>
            <div className="flex flex-wrap gap-[var(--vp-space-inline-md)] mb-[var(--vp-space-stack-xl)]">
              <DestinationBadge destination="wallet" presentation="hint">
                SĐT → Ví VSP
              </DestinationBadge>
              <DestinationBadge destination="bank" presentation="hint">
                STK → Ngân hàng
              </DestinationBadge>
            </div>
            <p className="text-[14px] font-normal leading-[20px] text-foreground-secondary">
              Nhập số điện thoại để tìm ví VSP, hoặc số tài khoản để chuyển đến ngân hàng. Bạn cũng có thể tìm theo tên người nhận đã lưu.
            </p>
          </div>
        )}

        {/* ── Filtered results (typing states) ── */}
        {(isTypingSdt || isTypingStk || isTypingName) && hasResults && (
          <div className="pt-[var(--vp-space-stack-xs)]">
            <p className="px-[var(--vp-space-card-padding)] text-[13px] font-semibold leading-[18px] text-foreground-secondary uppercase tracking-[0.5px] mb-[var(--vp-space-stack-sm)]">
              Đã lưu
            </p>

            {p2pResults.map((item) => (
              <TransferRecipientRow
                key={`p2p-${item.id}`}
                onClick={() => router.push(`/transfer/p2p?saved=${item.id}`)}
                inset="screen"
                truncateLabel
                leading={<RecipientAvatar initials={item.avatar} />}
                label={<HighlightText text={item.name} highlight={isTypingName ? "Nam" : ""} />}
                detail={<HighlightText text={item.phone} highlight={isTypingSdt ? "098" : ""} />}
                trailing={<DestinationBadge destination="wallet">
                  VSP
                </DestinationBadge>}
              />
            ))}

            {bankResults.map((item) => (
              <TransferRecipientRow
                key={`bank-${item.id}`}
                onClick={() => router.push(`/transfer/bank?saved=${item.id}`)}
                inset="screen"
                truncateLabel
                leading={<RecipientAvatar initials={item.avatar} variant="bank" />}
                label={<HighlightText text={item.name} highlight={isTypingName ? "Nam" : ""} />}
                detail={<HighlightText text={`${item.stk} · ${item.bank}`} highlight={isTypingStk ? "1903" : ""} />}
                trailing={<DestinationBadge destination="bank">
                  {item.bankShort}
                </DestinationBadge>}
              />
            ))}
          </div>
        )}

        {/* ── SĐT Resolved ── */}
        {isSdtResolved && (
          <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
            <ResolvedCard
              name="LÊ VĂN HÙNG"
              sub="0987 654 321 · Ví VSP"
              badge={
                <DestinationBadge destination="wallet">
                  VSP
                </DestinationBadge>
              }
              onTransfer={() => router.push("/transfer/p2p?phone=0987654321")}
            />
          </div>
        )}

        {/* ── STK Resolved ── */}
        {isStkResolved && (
          <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
            <ResolvedCard
              name="NGUYEN VAN MANH"
              sub="19038291832 · Techcombank"
              badge={
                <DestinationBadge destination="bank">
                  TCB
                </DestinationBadge>
              }
              onTransfer={() => router.push("/transfer/bank?stk=19038291832")}
            />
          </div>
        )}

        {/* ── No result ── */}
        {isNoResult && (
          <div className="flex flex-col items-center pt-[var(--vp-space-section-break-spacious)] px-[var(--vp-space-card-padding)]">
            <div className="w-[56px] h-[56px] rounded-full bg-secondary flex items-center justify-center mb-[var(--vp-space-stack-lg)]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-foreground-secondary">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
                <path d="m16.5 16.5 3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M9 9l4 4M13 9l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="text-[16px] font-semibold text-foreground text-center mb-[var(--vp-space-stack-xs)]">
              Không tìm thấy
            </p>
            <p className="text-[13px] text-foreground-secondary text-center mb-[var(--vp-space-stack-xl)] leading-[20px]">
              Không có người nhận nào khớp với từ khóa
            </p>
            <div className="flex gap-[var(--vp-space-inline-md)]">
              <Button
                variant="secondary"
                size="32"
                onClick={() => router.push("/transfer/p2p")}
              >
                Nhập SĐT mới
              </Button>
              <Button
                variant="secondary"
                size="32"
                onClick={() => router.push("/transfer/bank")}
              >
                Nhập STK mới
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] pointer-events-none">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

export default function TransferSearchPage() {
  return (
    <React.Suspense fallback={null}>
      <TransferSearchContent />
    </React.Suspense>
  )
}
