"use client"

/* Chọn nhà cung cấp — cùng khuôn với "Chọn ngân hàng" của Chuyển tiền (core-wallet/flows BankPicker):
   tiêu đề nav, SearchBar dính dưới header, danh sách ItemList / trạng thái rỗng. Bản câu văn cũ: ../../_sentence-backup. */

import { useState } from "react"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { VasScreen } from "./vas-screen"
import { VasKeyboard } from "./sentence-field"
import { ServiceHeading } from "./service-heading"
import { ProviderLogo } from "./provider-logo"
import { searchProviders, serviceOfType } from "../_lib/data"
import { useVasParams, useVasRouter } from "../_lib/nav"

export function ProviderScreen({ onBack }: { /** Back from this step when it is shown inline on Home (default: history back). */ onBack?: () => void } = {}) {
  const p = useVasParams(), r = useVasRouter(), type = serviceOfType(p.get("type"))
  const loan = type === "loan"
  const [q, setQ] = useState(p.state === "no-result" ? "hihihaha" : p.state === "has-result" ? (loan ? "fe" : type === "internet" ? "viet" : type === "electric" ? "điện" : "hồ") : "")
  const [keyboard, setKeyboard] = useState(p.state === "no-result" || p.state === "has-result")
  const list = searchProviders(type, q)
  const pick = (id: string) => r.push("/vas/bill/input", { type, provider: id })
  const groups = [...new Set(list.map(x => x.region ?? ""))]
  const openKeys = () => setKeyboard(true)
  /* Huy 08/12: one template for every bill type (Điện, Nước, Internet, Khoản vay, Trả sau): same step, same words "nhà cung cấp". */
  const placeholder = "Tìm kiếm nhà cung cấp"

  return (
    <VasScreen id="bill-provider" onBack={onBack} largeTitle={<ServiceHeading service={type} />}
      headerExtra={<div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-sm)]"><SearchBar aria-label="Tìm nhà cung cấp" placeholder={placeholder} value={q} onChange={setQ} onFocus={openKeys} /></div>}
      keyboard={keyboard ? <VasKeyboard onKey={k => setQ(v => k === "delete" ? v.slice(0, -1) : v + k)} onSubmit={() => setKeyboard(false)} /> : undefined}
      /* PO Thành 01/12: cắt tính năng chuyển service: no service sheet; the X on the service pill goes back. */>
      <div className="pb-[var(--vp-space-stack-lg)]">
        {/* PRD VAS UI v2: the provider list failed to load → message + Thử lại (reloads it). */}
        {p.state === "load-error" ? <EmptyState emptyKind="load-error" title="Không tải được danh sách dịch vụ" description="Vui lòng thử lại." actionLabel="Thử lại" actionProps={{ onClick: () => r.set({ state: null }) }} />
        : list.length ? groups.map(group => (
          <section key={group}>
            {group && <h2 className="[font-family:var(--vp-type-title-s-family)] [font-size:var(--vp-type-title-s-size)] [line-height:var(--vp-type-title-s-line-height)] [font-weight:var(--vp-type-title-s-weight)] [letter-spacing:var(--vp-type-title-s-letter-spacing)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">{group}</h2>}
            {list.filter(x => (x.region ?? "") === group).map(provider => (
              <ItemListItem prefixType="avatar" key={provider.id} label={provider.name} prefix={<ProviderLogo providerId={provider.id} />}
                suffix={provider.maintenance ? <span className="[font-family:var(--vp-type-body-xs-family)] [font-size:var(--vp-type-body-xs-size)] [line-height:var(--vp-type-body-xs-line-height)] [font-weight:var(--vp-type-body-xs-weight)] [letter-spacing:var(--vp-type-body-xs-letter-spacing)] rounded-[var(--vp-radius-label)] bg-secondary px-[var(--vp-space-inline-md)]">Bảo trì</span> : undefined}
                onPress={provider.maintenance ? undefined : () => pick(provider.id)} />
            ))}
          </section>
        )) : <EmptyState emptyKind="search" title="Không tìm thấy nhà cung cấp" description="Vui lòng thử tìm kiếm với từ khoá khác" />}
      </div>
    </VasScreen>
  )
}
