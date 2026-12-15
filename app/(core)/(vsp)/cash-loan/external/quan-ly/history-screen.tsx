"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — "[Screen] Lịch sử giao dịch" (tab Lịch sử của Quản lý khoản vay)
 *   ⑤ Giao dịch gần đây 64:314757: 294:61231 có giao dịch (= ④ 458:62880) · 294:61232 chưa có giao dịch (= 458:62783)
 *     460:50139 tab Lịch sử khoản vay (= ④ 294:57472) · 464:56228 chưa có khoản vay (= 458:60114)
 *   ④ Xem lịch sử khoản vay 294:55935: "Xem hợp đồng vay" → 294:61128 Hợp đồng vay (webview) · 294:61125 chưa tải được.
 * Dựng: DLS Header + Tab (primary 40) · hàng giao dịch = HistoryTransactionRow của Core Wallet (cùng component Lịch sử ví)
 *   · trống = FeedbackState · thẻ hợp đồng = LoanCard + Badge success + ContractLink · bottom nav = LoanNav.
 */

import Image from "next/image"
import { SettingsError02Icon } from "@hugeicons/core-free-icons"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { HistoryTransactionRow, type HistoryListRow } from "../../../core-wallet/flows/_history-row"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ContractLink, LOAN, LoanCard, LoanNav, QL_ASSET, icon } from "./_shared"

export type HistoryVariant = "tx" | "tx-empty" | "loans" | "loans-empty"

const row = (id: string, amount: number): HistoryListRow => ({
  id,
  title: "Thanh toán dư nợ",
  recipient: `Khoản vay ${LOAN.code}`,
  amount: -amount,
  status: "success",
  source: "bank",
  date: "12/08/2026",
  time: "11:15",
  art: "",
  image: `${QL_ASSET}/history-row.png`,
})

const MONTHS: { title: string; rows: HistoryListRow[] }[] = [
  { title: "Tháng 08/2026", rows: [row("cl-0826", 3_012_500)] },
  { title: "Tháng 07/2026", rows: [row("cl-0726", 3_012_500)] },
  { title: "Tháng 06/2026", rows: [row("cl-0626-2", 2_012_500), row("cl-0626-1", 1_000_000)] },
]

const TABS = [
  { label: "Lịch sử giao dịch", value: "tx" },
  { label: "Lịch sử khoản vay", value: "loans" },
]

function Empty({ title, description }: { title: string; description: string }) {
  return (
    <EmptyState
      className="pt-[var(--vp-space-section-break-spacious)] [&_p]:whitespace-pre-line"
      emptyKind="history-empty"
      title={title}
      description={description}
    />
  )
}

export function HistoryScreen({ variant }: { variant: HistoryVariant }) {
  const { go } = useFlow()
  const tab = variant.startsWith("loans") ? "loans" : "tx"
  const empty = variant.endsWith("empty")

  return (
    <>
      <Screen
        header={
          <FlowHeader title="Lịch sử">
            {/* Như Core Wallet (history.module.css .tabs): hàng tab lề 22; Figma 2 tab chia đều */}
            <Tab
              variant="primary"
              size="40"
              className="[&>div:last-child]:px-[var(--vp-space-screen-inset)] [&_[role=tab]]:flex-1"
              tabs={TABS}
              activeTab={tab}
              onTabChange={(v) => v !== tab && go(v === "loans" ? `quan-ly-history-loans${empty ? "-empty" : ""}` : `quan-ly-history${empty ? "-empty" : ""}`)}
            />
          </FlowHeader>
        }
        bodyClassName="pb-[var(--vp-layout-clearance-action-spacious)]"
      >
        {tab === "tx" ? (
          empty ? (
            <Empty title="Chưa có giao dịch nào" description={"Các giao dịch thanh toán khoản vay của bạn\nsẽ hiển thị tại đây"} />
          ) : (
            MONTHS.map((m) => (
              <section key={m.title} className="flex flex-col px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
                <h3 className="typo-title-s text-foreground">{m.title}</h3>
                {m.rows.map((t) => (
                  <HistoryTransactionRow key={t.id} t={t} />
                ))}
              </section>
            ))
          )
        ) : empty ? (
          <Empty title="Chưa có khoản vay nào" description={"Các khoản vay đã tất toán của bạn\nsẽ hiển thị tại đây"} />
        ) : (
          <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-lg)]">
            {["a", "b"].map((k) => (
              <LoanCard key={k} className="gap-[var(--vp-space-inline-xs)] pb-0">
                <div className="flex items-center justify-between gap-[var(--vp-space-inline-md)]">
                  <p className="typo-body-m text-foreground">{LOAN.contract}</p>
                  <Badge variant="success">Đã tất toán</Badge>
                </div>
                <p className="pb-[var(--vp-space-stack-sm)] text-foreground">
                  <span className="typo-title-l tabular-nums">{LOAN.amount}</span>
                  <span className="typo-title-xs"> · {LOAN.tenor}</span>
                </p>
                <ContractLink />
              </LoanCard>
            ))}
          </div>
        )}
      </Screen>
      <LoanNav active="history" />
    </>
  )
}

export const historyState = (variant: HistoryVariant) =>
  function HistoryState() {
    return <HistoryScreen variant={variant} />
  }

/* ── Hợp đồng vay (webview) ─────────────────────────────────────────────── */
const CLAUSES = [
  ["Điều 1. Số tiền vay", `Bên cho vay đồng ý cho Bên vay vay số tiền ${LOAN.amount}, thời hạn ${LOAN.tenor}, giải ngân vào tài khoản ngân hàng chính chủ của Bên vay.`],
  ["Điều 2. Lãi suất và phí", "Lãi suất cố định theo gói vay đã chọn, tính trên dư nợ gốc thực tế. Phí trễ hạn áp dụng khi quá ngày đến hạn của kỳ thanh toán."],
  ["Điều 3. Phương thức trả nợ", "Bên vay trả góp hằng tháng theo lịch thanh toán, bằng chuyển khoản mã QR trên ứng dụng. Bên vay được tất toán trước hạn bất cứ lúc nào."],
  ["Điều 4. Quyền và nghĩa vụ", "Bên vay cam kết sử dụng khoản vay đúng mục đích, cung cấp thông tin trung thực và thông báo khi thay đổi thông tin liên hệ."],
]

export function ContractScreen({ failed = false }: { failed?: boolean }) {
  const { go } = useFlow()
  return (
    <Screen header={<FlowHeader title="Hợp đồng vay" />} className="bg-secondary">
      {failed ? (
        <EmptyState emptyKind="load-error"
          className="pt-[calc(4_*_var(--vp-space-section-break)_+_var(--vp-space-stack-xl))]"
          title="Chưa tải được dữ liệu"
          description="Vui lòng thử lại"
          actionLabel="Thử lại"
          actionProps={{ onClick: () => go("quan-ly-contract") }}
        />
      ) : (
        <article className="mx-[var(--vp-space-screen-inset)] mt-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)] rounded-16 bg-background p-[var(--vp-space-card-padding)]">
          <div className="flex flex-col gap-[var(--vp-space-stack-xs)]">
            <h3 className="typo-title-m text-foreground">Hợp đồng cho vay tiêu dùng</h3>
            <p className="typo-body-s text-foreground-secondary">
              {LOAN.contract} · ký ngày 12/02/2026
            </p>
          </div>
          {CLAUSES.map(([h, body]) => (
            <section key={h} className="flex flex-col gap-[var(--vp-space-stack-xs)]">
              <h4 className="typo-title-xs text-foreground">{h}</h4>
              <p className="typo-body-s text-foreground-secondary">{body}</p>
            </section>
          ))}
        </article>
      )}
    </Screen>
  )
}
