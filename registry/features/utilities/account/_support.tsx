"use client"
/* Cài đặt › Liên hệ & hỗ trợ (ví VinPay trên VinClub). Dựng theo Figma "[Handoff] Đánh giá yêu cầu hỗ trợ"
   (qApBycxAJsj89uJBCdNGa8, trang Help Center). Request PO Trâm 30/11: chỉ đổi UI theo template VinClub, không thêm luồng.
   Luồng: Liên hệ & hỗ trợ (yêu cầu gần đây · Vấn đề thường gặp · Liên hệ · Tạo yêu cầu hỗ trợ) → Lịch sử yêu cầu →
   Chi tiết yêu cầu (mốc xử lý); Tạo yêu cầu hỗ trợ (Dịch vụ · Vấn đề · Mô tả · ảnh) → về Liên hệ kèm toast thành công.
   Header theo template VinClub của DLS (back + tiêu đề trái, như màn Thông báo VinClub).
   Review: ?state=recent|empty|many|history|detail-received|detail-processing|detail-waiting|detail-done|detail-no-description|
   create|create-transaction|sheet-service|sheet-issue|create-filled|sent|push; từ giao dịch: ?from=transaction&service=…&tx=… (_support-link.ts) */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Call02Icon, Cancel01Icon, HistoryIcon, ImageAdd02Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Card } from "@vsp/design-system/components/composite/card/card"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { CheckmarkCircle02SolidIcon } from "@vsp/design-system/components/base/icons-solid/icons-solid"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { ClubSection, Section } from "@vsp/design-system/components/composite/section/section"
import { TextArea } from "@vsp/design-system/components/composite/text-area/text-area"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
import { Footer, Phone, Sheet } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { SelectField } from "@core-app/(vsp)/core-wallet/flows/_select-field"
import { WalletLogo } from "@core-app/(vsp)/core-wallet/_wallet-logo"
import { useWalletName } from "@core-app/(vsp)/core-wallet/_brand-name"
import { useAccountNav, useVinclubTemplate } from "./_frame"
import account from "./account.module.css"
import {
  COMMON_TOPICS, HISTORY_REQUESTS, PUSH, SAMPLE_PHOTOS, SAMPLE_REQUESTS, STATUS_BADGE, STATUS_LABEL, STATUS_STEPS, STEPS, SUPPORT_CONTACT,
  SUPPORT_ISSUES, SUPPORT_PHOTO_MAX, SUPPORT_SERVICES, isFinished, type SupportRequest,
} from "./_support-data"
import css from "./support.module.css"

type Route = { screen: "home" } | { screen: "history" } | { screen: "detail"; id: string } | { screen: "create" }
type Draft = { service: string; issue: string; text: string; photos: string[]; /** Mã giao dịch khi mở từ giao dịch. */ tx?: string }
type Picker = "service" | "issue" | null
const EMPTY_DRAFT: Draft = { service: "", issue: "", text: "", photos: [] }
/* Mở từ "Gửi yêu cầu hỗ trợ" ở Kết quả / Chi tiết giao dịch: Figma điền sẵn Dịch vụ + Vấn đề theo giao dịch. */
const TRANSACTION_DRAFT: Draft = { service: SUPPORT_SERVICES[0], issue: SUPPORT_ISSUES[0], text: "", photos: [], tx: "VP129210380414" }
/* Tạo từ Liên hệ & hỗ trợ (không gắn giao dịch): không có ô Mã giao dịch (PO Trâm 09/12 "Không có mã giao dịch"). */
const PICKED_DRAFT: Draft = { service: SUPPORT_SERVICES[0], issue: SUPPORT_ISSUES[0], text: "", photos: [] }
const FILLED_DRAFT: Draft = { ...PICKED_DRAFT, text: "Content", photos: SAMPLE_PHOTOS }
const byId = (id: string) => SAMPLE_REQUESTS.find(r => r.id === id)!
const ofStatus = (status: SupportRequest["status"]) => SAMPLE_REQUESTS.find(r => r.status === status && r.text)!.id

type Start = { stack: Route[]; requests: SupportRequest[]; draft: Draft; picker: Picker; toast: boolean; push: boolean }
function initial(state: string | null, from?: { service: string | null; tx: string | null }): Start {
  const base: Start = { stack: [{ screen: "home" }], requests: [byId("CS-44212332")], draft: EMPTY_DRAFT, picker: null, toast: false, push: false }
  const detail = (id: string): Start => ({ ...base, requests: SAMPLE_REQUESTS, stack: [{ screen: "home" }, { screen: "history" }, { screen: "detail", id }] })
  const create = (draft: Draft, picker: Picker = null): Start => ({ ...base, draft, picker, stack: [{ screen: "home" }, { screen: "create" }] })
  /* Mở từ "Gửi yêu cầu hỗ trợ" của một giao dịch (?from=transaction&service=…&tx=…): thẳng vào form, Dịch vụ điền sẵn, gắn mã giao dịch. */
  if (from?.tx) {
    const service = (SUPPORT_SERVICES as readonly string[]).includes(from.service ?? "") ? from.service! : ""
    return { ...base, stack: [{ screen: "create" }], draft: { ...EMPTY_DRAFT, service, tx: from.tx } }
  }
  switch (state) {
    case "empty": return { ...base, requests: [] }
    case "many": return { ...base, requests: [byId("CS-44212332"), byId("CS-44212331")] }
    case "history": return { ...base, requests: HISTORY_REQUESTS, stack: [{ screen: "home" }, { screen: "history" }] }
    case "detail-received": return detail(ofStatus("received"))
    case "detail-processing": return detail(ofStatus("processing"))
    case "detail-waiting": return detail(ofStatus("waiting"))
    case "detail-done": return detail(ofStatus("done"))
    case "detail-no-description": return detail("CS-44212326")
    case "create": return create(EMPTY_DRAFT)
    case "create-transaction": return create(TRANSACTION_DRAFT)
    case "sheet-service": return create(PICKED_DRAFT, "service")
    case "sheet-issue": return create(PICKED_DRAFT, "issue")
    case "create-filled": return create(FILLED_DRAFT)
    case "sent": return { ...base, toast: true }
    case "push": return { ...base, push: true }
    default: return base
  }
}

const pad = (n: number) => String(n).padStart(2, "0")
function stamp() { const d = new Date(); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}` }

export function SupportScreen() {
  const query = useSearchParams()
  const go = useAccountNav()
  const router = useRouter()
  const fromTransaction = query.get("from") === "transaction"
  const start = React.useMemo(() => initial(query.get("state"), fromTransaction ? { service: query.get("service"), tx: query.get("tx") } : undefined), [query, fromTransaction])
  const [stack, setStack] = React.useState<Route[]>(start.stack)
  const [requests, setRequests] = React.useState<SupportRequest[]>(start.requests)
  const [draft, setDraft] = React.useState<Draft>(start.draft)
  const [picker, setPicker] = React.useState<Picker>(start.picker)
  const [toast, setToast] = React.useState(start.toast)
  const [push, setPush] = React.useState(start.push)
  React.useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(false), 4000); return () => clearTimeout(t) }, [toast])
  const route = stack[stack.length - 1]
  const open = (next: Route) => { setPush(false); setStack(s => [...s, next]) }
  /* Từ giao dịch: back ở form trả về màn giao dịch đã mở nó. */
  const back = () => { if (stack.length > 1) setStack(s => s.slice(0, -1)); else if (fromTransaction && route.screen === "create") router.back(); else go("/core-wallet/account") }

  const submit = () => {
    if (!draft.service || !draft.issue || !draft.text.trim()) return
    const when = stamp()
    const id = `CS-${String(Date.now()).slice(-8)}`
    setRequests(list => [{ id, title: draft.issue, text: draft.text.trim(), created: when, updated: when, status: "received", service: draft.service, transaction: draft.tx }, ...list])
    setDraft(EMPTY_DRAFT)
    setStack([{ screen: "home" }])
    setToast(true)
  }

  if (route.screen === "history") return <History requests={requests} onBack={back} onOpen={id => open({ screen: "detail", id })} />
  if (route.screen === "detail") return <Detail request={requests.find(r => r.id === route.id) ?? byId(route.id)} onBack={back} />
  if (route.screen === "create") return <Create draft={draft} setDraft={setDraft} picker={picker} setPicker={setPicker} onBack={back} onSubmit={submit} />
  return <Home requests={requests} onBack={back} toast={toast} onToastClose={() => setToast(false)}
    push={push} onPush={() => open({ screen: "detail", id: PUSH.requestId })}
    onAll={() => open({ screen: "history" })} onOpen={id => open({ screen: "detail", id })} onCreate={() => { setDraft(EMPTY_DRAFT); open({ screen: "create" }) }} />
}

/** Khung màn = Phone của ví (headerTone white): Header DLS hostTypography + nút back WalletIconButton, status bar của chính Header,
    lớp status bar trên sheet, Footer của _ui — cùng khung với mọi màn ví và màn Cài đặt (user 01/12: không tự dựng header/status bar).
    Push hệ điều hành nằm trên Phone (lớp tuyệt đối), không chặn thao tác màn bên dưới. */
function Frame({ title, onBack, footer, overlay, banner, children, scenarioId }: {
  title: string; onBack: () => void; footer?: React.ReactNode; overlay?: React.ReactNode; banner?: React.ReactNode; children: React.ReactNode; scenarioId: string
}) {
  useWalletPreviewTheme()
  const phone = <Phone title={title} onBack={onBack} footer={footer} overlay={overlay} scenarioId={scenarioId} headerTone="white">{children}</Phone>
  return banner ? <div className={css.pushHost}>{phone}{banner}</div> : phone
}

function RequestCard({ request, onOpen, compact = false }: { request: SupportRequest; onOpen: () => void; compact?: boolean }) {
  /* Thẻ bấm được = Card (pressable) của DLS, viền mảnh. */
  return <Card bordered gap="none" onPress={onOpen} data-compact={compact || undefined} aria-label={`${request.title}, ${STATUS_LABEL[request.status]}`}>
    <div className={css.requestCopy}>
      <span className={css.requestMeta}>{request.created} - #{request.id}</span>
      <span className={css.requestHead}><span className={css.requestTitle}>{request.title}</span><Badge variant={STATUS_BADGE[request.status]}>{STATUS_LABEL[request.status]}</Badge></span>
      {request.text && <span className={css.requestText}>{request.text}</span>}
    </div>
  </Card>
}

function Home({ requests, onBack, onAll, onOpen, onCreate, toast, onToastClose, push, onPush }: {
  requests: SupportRequest[]; onBack: () => void; onAll: () => void; onOpen: (id: string) => void; onCreate: () => void
  toast: boolean; onToastClose: () => void; push: boolean; onPush: () => void
}) {
  const many = requests.length > 1
  const footer = <>
    {toast && <div className={css.toastSlot}><ToastBar type="success" title="Gửi yêu cầu hỗ trợ thành công" onClose={onToastClose} /></div>}
    <Footer label="Tạo yêu cầu hỗ trợ" onAction={onCreate} />
  </>
  const banner = push && <div className={css.push}>
    <Card bordered gap="none" onPress={onPush} aria-label={`${PUSH.title}. ${PUSH.body}`}>
      <div className={css.pushRow}>
        <span aria-hidden className={css.pushIcon}><WalletLogo width={24} height={15} /></span>
        <span className={css.pushCopy}>
          <span className={css.pushHead}><span className={css.pushTitle}>{PUSH.title}</span><span className={css.pushTime}>now</span></span>
          <span className={css.pushBody}>{PUSH.body}</span>
        </span>
      </div>
    </Card>
  </div>
  /* Template VinClub (Trâm 03/12): nhóm Vấn đề thường gặp · Liên hệ trên thẻ xám như Trợ giúp & hỗ trợ của VinClub; GSM giữ dòng phẳng. */
  const vinclub = useVinclubTemplate()
  /* Tên ví theo brand (_brand-name.ts): GSM "V-Smart", VinClub "VinPay" (PO Trâm 09/12 "Đổi tên Vinpay"). */
  const call = `Gọi đến ${useWalletName()}`
  return <Frame title="Liên hệ & hỗ trợ" scenarioId="support-home" onBack={onBack} footer={footer} banner={banner || undefined}>
    <Section className={css.recent} title="Yêu cầu hỗ trợ gần đây" actionLabel={requests.length === 0 ? undefined : many ? `Xem tất cả (${requests.length})` : "Xem tất cả"} /* PO Trâm 09/12: có yêu cầu là có Xem tất cả → Lịch sử yêu cầu */ onActionPress={onAll}>
      <div className={css.recentBody}>{requests.length === 0 ? <div className={css.recentEmpty}>
        <Icon icon={HistoryIcon} size={40} className="text-foreground-tertiary" aria-hidden />
        <p>Chưa có yêu cầu hỗ trợ nào<br />được tạo gần đây.</p>
      </div> : many ? <div className={css.carousel} aria-label="Yêu cầu hỗ trợ gần đây">
        {requests.map(r => <RequestCard key={r.id} request={r} compact onOpen={() => onOpen(r.id)} />)}
      </div> : <RequestCard request={requests[0]} onOpen={() => onOpen(requests[0].id)} />}</div>
    </Section>
    {/* Template VinClub (Trâm 03/12): Vấn đề thường gặp · Liên hệ là ClubSection của DS (thẻ xám, tiêu đề trong thẻ) như Trợ giúp & hỗ trợ VinClub
        và cùng nhóm với Thông tin tài khoản; GSM giữ Section dòng phẳng. */}
    {vinclub ? <div className={account.clubStack}>
      <ClubSection title="Vấn đề thường gặp" aria-label="Vấn đề thường gặp">
        {COMMON_TOPICS.map(topic => <ItemListItem key={topic} className={account.row} label={topic} showChevron />)}
      </ClubSection>
      <ClubSection title="Liên hệ" aria-label="Liên hệ">{/* số / email xuống dòng phụ để thẻ VinClub không cắt chữ */}
        <ItemListItem prefixType="icon" prefix={<Icon icon={Call02Icon} size={24} aria-hidden />} label={call} sublabel={SUPPORT_CONTACT.hotline} showChevron
          onPress={() => { window.location.href = `tel:${SUPPORT_CONTACT.hotline.replace(/\s/g, "")}` }} />
        <ItemListItem prefixType="icon" prefix={<Icon icon={Mail01Icon} size={24} aria-hidden />} label="Gửi email" sublabel={SUPPORT_CONTACT.email} showChevron
          onPress={() => { window.location.href = `mailto:${SUPPORT_CONTACT.email}` }} />
      </ClubSection>
    </div> : <>
    <Section title="Vấn đề thường gặp" paddingBottom={false}>
      <div aria-label="Vấn đề thường gặp">
        {COMMON_TOPICS.map(topic => <ItemListItem key={topic} label={topic} showChevron />)}
      </div>
    </Section>
    <Section title="Liên hệ">
      <div aria-label="Liên hệ">
        <ItemListItem prefixType="icon" prefix={<Icon icon={Call02Icon} size={24} aria-hidden />} label={call} metadata={SUPPORT_CONTACT.hotline} showChevron
          onPress={() => { window.location.href = `tel:${SUPPORT_CONTACT.hotline.replace(/\s/g, "")}` }} />
        <ItemListItem prefixType="icon" prefix={<Icon icon={Mail01Icon} size={24} aria-hidden />} label="Gửi email" metadata={SUPPORT_CONTACT.email} showChevron
          onPress={() => { window.location.href = `mailto:${SUPPORT_CONTACT.email}` }} />
      </div>
    </Section>
    </>}
  </Frame>
}

function History({ requests, onBack, onOpen }: { requests: SupportRequest[]; onBack: () => void; onOpen: (id: string) => void }) {
  return <Frame title="Lịch sử yêu cầu" scenarioId="support-history" onBack={onBack}>
    <div className={css.list} aria-label="Lịch sử yêu cầu">
      {requests.map(r => <RequestCard key={r.id} request={r} onOpen={() => onOpen(r.id)} />)}
    </div>
  </Frame>
}

function Detail({ request, onBack }: { request: SupportRequest; onBack: () => void }) {
  const steps = STATUS_STEPS[request.status]
  const finished = isFinished(request.status)
  return <Frame title="Chi tiết yêu cầu" scenarioId={`support-detail-${request.status}`} onBack={onBack}>
    <div className={css.list}>
      <div className={css.infoCard}>
        <div className={css.infoHead}>
          <h1 className={css.infoTitle}>{request.title}</h1>
          {request.text && <p className={css.infoText}>{request.text}</p>}
        </div>
        <dl className={css.infoRows}>
          <div><dt>Mã yêu cầu</dt><dd>{request.id}</dd></div>
          {request.transaction && <div><dt>Mã giao dịch</dt><dd>{request.transaction}</dd></div>}
          <div><dt>Thời gian tạo</dt><dd>{request.created}</dd></div>
          <div><dt>Cập nhật mới nhất</dt><dd>{request.updated}</dd></div>
          <div><dt>Trạng thái</dt><dd><Badge variant={STATUS_BADGE[request.status]}>{STATUS_LABEL[request.status]}</Badge></dd></div>
        </dl>
      </div>
      {/* PO Trâm 09/12 (Chi tiết · Hoàn tất): bỏ khối "Phản hồi của chăm sóc khách hàng". */}
      <div className={css.timeline}>
        <ol aria-label="Tiến trình xử lý">
          {steps.map((key, index) => {
            const current = index === 0 && !finished
            const step = STEPS[key]
            return <li key={key} data-current={current || undefined}>
              <span className={css.marker} aria-hidden>
                {current ? <span className={css.dot} /> : <HugeiconsIcon icon={CheckmarkCircle02SolidIcon} size={20} className="text-foreground-success" />}
              </span>
              <div className={css.stepCopy}>
                <p className={css.stepTitle}>{step.title}</p>
                <p className={css.stepText}>{current ? step.now : step.past}</p>
              </div>
            </li>
          })}
        </ol>
      </div>
    </div>
  </Frame>
}

function Create({ draft, setDraft, picker, setPicker, onBack, onSubmit }: {
  draft: Draft; setDraft: React.Dispatch<React.SetStateAction<Draft>>; picker: Picker; setPicker: (p: Picker) => void; onBack: () => void; onSubmit: () => void
}) {
  const ready = Boolean(draft.service && draft.issue && draft.text.trim())
  const file = React.useRef<HTMLInputElement>(null)
  const close = React.useCallback(() => setPicker(null), [setPicker])
  const addPhotos = (files: FileList | null) => {
    if (!files) return
    const urls = Array.from(files).slice(0, SUPPORT_PHOTO_MAX - draft.photos.length).map(f => URL.createObjectURL(f))
    setDraft(d => ({ ...d, photos: [...d.photos, ...urls].slice(0, SUPPORT_PHOTO_MAX) }))
  }
  const options = picker === "service" ? SUPPORT_SERVICES : SUPPORT_ISSUES
  const selected = picker === "service" ? draft.service : draft.issue
  const sheet = picker && <Sheet title={picker === "service" ? "Dịch vụ" : "Vấn đề"} onClose={close}>
    {/* Cùng mẫu sheet nguồn của ví (_ui.tsx SourcePicker): ItemListItem tĩnh + Radio của DLS, không lồng nút trong nút. */}
    <div role="radiogroup" aria-label={picker === "service" ? "Dịch vụ" : "Vấn đề"}>
      {options.map(option => <ItemListItem key={option} label={option}
        suffix={<Radio checked={selected === option} aria-label={option} onPress={() => { setDraft(d => ({ ...d, [picker]: option })); close() }} />} />)}
    </div>
  </Sheet>
  return <Frame title="Tạo yêu cầu hỗ trợ" scenarioId="support-create" onBack={onBack} overlay={sheet || undefined} footer={<Footer label="Gửi yêu cầu" disabled={!ready} onAction={onSubmit} />}>
    <div className={css.form}>
      <SelectField label="Dịch vụ" value={draft.service} onOpen={() => setPicker("service")} openLabel="Chọn dịch vụ" />
      <SelectField label="Vấn đề" value={draft.issue} onOpen={() => setPicker("issue")} openLabel="Chọn vấn đề" />
      {draft.tx && <SelectField label="Mã giao dịch" value={draft.tx} />}
      <TextArea label={draft.text ? "Mô tả chi tiết vấn đề" : undefined} placeholder="Mô tả chi tiết vấn đề" aria-label="Mô tả chi tiết vấn đề" rows={3} value={draft.text} onChange={text => setDraft(d => ({ ...d, text }))} />
      <div className={css.photos}>
        <div className={css.photosHead}><h2>Thêm hình ảnh báo lỗi/vấn đề</h2><span>(Tối đa {SUPPORT_PHOTO_MAX} hình)</span></div>
        <div className={css.photoRow}>
          {draft.photos.map((src, i) => <span key={`${src}-${i}`} className={css.thumb}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`Ảnh ${i + 1}`} />
            <span className={css.thumbRemove}><IconButton icon={Cancel01Icon} label={`Xoá ảnh ${i + 1}`} shape="circle" size="24" iconSize={12} onClick={() => setDraft(d => ({ ...d, photos: d.photos.filter((_, j) => j !== i) }))} /></span>
          </span>)}
          {draft.photos.length < SUPPORT_PHOTO_MAX && <IconButton icon={ImageAdd02Icon} label="Thêm hình ảnh" shape="circle" size="44" iconSize={24} onClick={() => file.current?.click()} />}
          <input ref={file} type="file" accept="image/*" multiple hidden onChange={e => { addPhotos(e.target.files); e.target.value = "" }} />
        </div>
      </div>
    </div>
  </Frame>
}
