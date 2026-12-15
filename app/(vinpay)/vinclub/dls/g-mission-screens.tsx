"use client"

/* Màn theo IA v1.1 — G04 mission-detail · G05 progress · G10 progress-appeal */
import { useState } from "react"
import { Check, ChevronRight, Clock, Target, Trophy } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { PaymentSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vinpay/components/ui/item-list"
import { TextArea } from "@vinpay/components/ui/text-area"
import type { ScreenProps } from "./types"
import { DemoNote, Row, ScreenIntro, StateBadge, StateNote, StateSwitch, cardClass, stack } from "./_style"

const G04_STATES = ["Sẵn sàng", "Đang làm", "Chờ duyệt", "Bị từ chối", "Hết hạn"] as const
const G05_STATES = ["Chưa ghi nhận", "Đã ghi nhận", "Chờ đồng bộ", "Bỏ lỡ", "Cần giải thích"] as const
const G10_STATES = ["Chờ xác minh", "Bị từ chối", "Có thể khiếu nại", "Đã xử lý"] as const

/** Nhiệm vụ minh họa duy nhất có dữ liệu trong bản DLS: gắn với sự kiện 8Wonder Winter Festival. */
const MISSION = { id: "8wonder-explore", title: "Khám phá sự kiện 8Wonder Winter Festival" }

export function GMissionScreens({ screen, item, go }: ScreenProps) {
  const [detail, setDetail] = useState<string>(G04_STATES[0])
  const [progress, setProgress] = useState<string>(G05_STATES[0])
  const [appeal, setAppeal] = useState<string>(G10_STATES[0])
  const [reason, setReason] = useState("")

  if (screen === "mission-detail") return <>
    <ScreenIntro ia="G04" purpose="Nêu hành động, bằng chứng cần thiết và nơi bắt đầu hoặc tiếp tục." />
    <StateSwitch states={G04_STATES} value={detail} onChange={setDetail} />

    <Section variant="page" contentClassName={stack.page}>
      <Section variant="card" className={cardClass}>
        <Target size={32} strokeWidth={1.5} />
        <h1 className="typo-title-l">{MISSION.title}</h1>
        <StateBadge state={detail} />
        <Row label="Chương trình" value="{chờ data}" />
        <Row label="Hạn hoàn thành" value="{chờ data}" />
        <Row label="Phần thưởng dự kiến" value="{chờ data}" />
        <Row label="Cách xác minh" value="Hệ thống chương trình xác minh" />
      </Section>
      <StateNote state={detail}>
        {detail === "Sẵn sàng" && "Nhiệm vụ đã mở. Bạn thực hiện hành động, phần ghi nhận do hệ thống chương trình xác minh."}
        {detail === "Đang làm" && "Bạn đã bắt đầu. Hoàn thành hành động chưa đồng nghĩa được thưởng — cần gửi bằng chứng để hệ thống xác minh."}
        {detail === "Chờ duyệt" && "Bằng chứng đã nhận, đang chờ đơn vị vận hành chương trình xác minh. Bạn không cần gửi lại."}
        {detail === "Bị từ chối" && "Bằng chứng chưa được chấp nhận. Lý do cụ thể xem ở phần giải thích tiến trình."}
        {detail === "Hết hạn" && "Nhiệm vụ đã quá hạn nên không còn ghi nhận tiến trình mới."}
      </StateNote>
    </Section>

    <Section variant="page" title="Bạn cần làm gì" contentClassName={stack.page}>
      {detail === "Sẵn sàng" && <>
        <p className="typo-body-m">Mở chi tiết sự kiện để thực hiện hành động được yêu cầu.</p>
        <Button variant="primary" onClick={() => go("event-detail")}>Bắt đầu nhiệm vụ<ChevronRight size={18} /></Button>
        <Button variant="secondary" onClick={() => go("progress")}>Xem tiến trình</Button>
      </>}
      {detail === "Đang làm" && <>
        <p className="typo-body-m">Gửi bằng chứng để hệ thống xác minh. Bằng chứng đã gửi không thu hồi được.</p>
        <Button variant="primary" onClick={() => setDetail("Chờ duyệt")}>Gửi bằng chứng</Button>
        <Button variant="secondary" onClick={() => go("progress")}>Xem tiến trình</Button>
        <DemoNote />
      </>}
      {detail === "Chờ duyệt" && <>
        <p className="typo-body-m">Chưa cần thao tác thêm. Kết quả xác minh sẽ hiện ở tiến trình.</p>
        <Button variant="secondary" onClick={() => go("progress")}>Xem tiến trình</Button>
        <Button variant="secondary" onClick={() => go("progress-appeal", { item: MISSION.id })}>Giải thích tiến trình</Button>
      </>}
      {detail === "Bị từ chối" && <>
        <p className="typo-body-m">Bạn có thể làm lại nhiệm vụ hoặc gửi khiếu nại gắn với nhiệm vụ này.</p>
        <Button variant="primary" onClick={() => go("progress-appeal", { item: MISSION.id })}>Gửi khiếu nại</Button>
        <Button variant="secondary" onClick={() => setDetail("Đang làm")}>Làm lại nhiệm vụ</Button>
      </>}
      {detail === "Hết hạn" && <>
        <p className="typo-body-m">Chọn nhiệm vụ khác đang mở trong chương trình.</p>
        <Button variant="secondary" onClick={() => go("missions")}>Xem nhiệm vụ khác</Button>
        <Button variant="secondary" onClick={() => go("campaign-detail")}>Xem chương trình</Button>
      </>}
    </Section>
  </>

  if (screen === "progress") {
    const milestoneState: Record<string, string> = {
      "Chưa ghi nhận": "Chưa ghi nhận",
      "Đã ghi nhận": "Đã ghi nhận",
      "Chờ đồng bộ": "Chờ đồng bộ",
      "Bỏ lỡ": "Bỏ lỡ",
      "Cần giải thích": "Cần giải thích",
    }
    return <>
      <ScreenIntro ia="G05" purpose="Theo dõi cột mốc; điểm danh/challenge định kỳ chỉ bật nếu có rule được chốt." />
      <StateSwitch states={G05_STATES} value={progress} onChange={setProgress} />

      <Section variant="page" contentClassName={stack.page}>
        <Section variant="card" className={cardClass}>
          <Trophy size={32} strokeWidth={1.5} />
          <h1 className="typo-title-l">Tiến trình chương trình</h1>
          <Row label="Cột mốc đã ghi nhận" value="{chờ data}" />
          <Row label="Cột mốc của chương trình" value="{chờ data}" />
          <p className="typo-body-xs text-foreground-secondary">Điểm kinh nghiệm trong chương trình không quy đổi sang VPoint hay hạng thành viên.</p>
        </Section>
        <StateNote state={progress}>
          {progress === "Chưa ghi nhận" && "Hành động của bạn chưa được ghi nhận vào cột mốc. Hệ thống chương trình xác minh trước khi cộng tiến trình."}
          {progress === "Đã ghi nhận" && "Cột mốc đã ghi nhận. Ghi nhận tiến trình chưa đồng nghĩa đã nhận thưởng — phần thưởng cần được cấp riêng."}
          {progress === "Chờ đồng bộ" && "Tiến trình đang đồng bộ với hệ thống chương trình. Bạn không cần thực hiện lại nhiệm vụ."}
          {progress === "Bỏ lỡ" && "Kỳ này đã đóng nên cột mốc không còn ghi nhận. Chương trình không truy thu tiến trình đã bỏ lỡ."}
          {progress === "Cần giải thích" && "Có cột mốc bị thu hồi hoặc chưa khớp. Gửi giải thích để đơn vị vận hành chương trình xem lại."}
        </StateNote>
      </Section>

      <Section variant="page" title="Cột mốc" contentClassName={stack.block}>
        <ItemList>
          <ItemListItem
            label={MISSION.title}
            sublabel="Nhiệm vụ gắn với cột mốc hiện tại"
            prefix={<Target size={22} />}
            prefixType="icon"
            suffix={<StateBadge state={milestoneState[progress]} />}
            onPress={() => go("mission-detail", { item: MISSION.id })}
          />
          <ItemListItem
            label="Cột mốc tiếp theo"
            sublabel="{chờ data}"
            prefix={<Clock size={22} />}
            prefixType="icon"
            suffix={<StateBadge state="Chưa ghi nhận" />}
          />
        </ItemList>
        <p className="typo-body-s text-foreground-secondary">Hoạt động định kỳ như điểm danh chỉ bật khi rule của chương trình được chốt.</p>
      </Section>

      <Section variant="page" title="Bạn cần làm gì" contentClassName={stack.page}>
        {progress === "Chưa ghi nhận" && <Button variant="primary" onClick={() => go("missions")}>Xem nhiệm vụ đang mở<ChevronRight size={18} /></Button>}
        {progress === "Đã ghi nhận" && <>
          <Button variant="secondary" onClick={() => go("rewards")}>Xem phần thưởng của tôi</Button>
          <Button variant="secondary" onClick={() => go("missions")}>Xem nhiệm vụ đang mở</Button>
        </>}
        {progress === "Chờ đồng bộ" && <>
          <p className="typo-body-m">Vui lòng chờ hệ thống đồng bộ. Mở lại màn này để xem kết quả mới.</p>
          <Button variant="secondary" onClick={() => go("challenges")}>Về trung tâm thử thách</Button>
        </>}
        {progress === "Bỏ lỡ" && <>
          <Button variant="secondary" onClick={() => go("missions")}>Xem nhiệm vụ kỳ này</Button>
          <Button variant="secondary" onClick={() => go("progress-appeal", { item: MISSION.id })}>Cột mốc chưa đúng?</Button>
        </>}
        {progress === "Cần giải thích" && <Button variant="primary" onClick={() => go("progress-appeal", { item: MISSION.id })}>Gửi giải thích tiến trình<ChevronRight size={18} /></Button>}
      </Section>
    </>
  }

  if (screen === "progress-appeal") return <>
    <ScreenIntro ia="G10" purpose="Hiểu vì sao chưa ghi nhận hoặc bị thu hồi; gắn nhiệm vụ/claim cụ thể." />
    <StateSwitch states={G10_STATES} value={appeal} onChange={setAppeal} />

    <Section variant="page" contentClassName={stack.page}>
      <Section variant="card" className={cardClass}>
        <h1 className="typo-title-l">Yêu cầu xem lại tiến trình</h1>
        <Row label="Nhiệm vụ liên quan" value={item ? MISSION.title : MISSION.title} />
        <Row label="Mã khiếu nại" value="{chờ data}" />
        <Row label="Đơn vị xử lý" value="Đơn vị vận hành chương trình" />
        <Row label="Trạng thái" value={appeal} tone={appeal === "Đã xử lý" ? "success" : appeal === "Bị từ chối" ? "danger" : undefined} />
      </Section>
      <StateNote state={appeal}>
        {appeal === "Chờ xác minh" && "Yêu cầu đã được tiếp nhận và đang chờ xác minh. Gửi lại nhiều lần không làm nhanh hơn."}
        {appeal === "Bị từ chối" && "Yêu cầu chưa được chấp nhận với dữ liệu hiện có. Lý do chi tiết: {chờ data}."}
        {appeal === "Có thể khiếu nại" && "Cột mốc này còn trong thời hạn khiếu nại. Mô tả rõ thời điểm và hành động bạn đã làm."}
        {appeal === "Đã xử lý" && "Yêu cầu đã được xử lý. Kết quả tiến trình và phần thưởng cập nhật theo bút toán có lý do, không sửa số dư âm thầm."}
      </StateNote>
    </Section>

    {appeal === "Có thể khiếu nại" ? <Section variant="page" title="Mô tả tình huống" contentClassName={stack.page}>
      <TextArea label="Điều gì chưa đúng?" value={reason} onChange={setReason} />
      <p className="typo-body-s text-foreground-secondary">Yêu cầu đã gửi không thu hồi được và chỉ xử lý một lần cho mỗi cột mốc.</p>
      <Button variant="primary" disabled={reason.trim().length < 10} onClick={() => setAppeal("Chờ xác minh")}>Gửi yêu cầu xem lại</Button>
      <Button variant="secondary" onClick={() => go("progress")}>Xem tiến trình</Button>
      <DemoNote />
    </Section> : <Section variant="page" title="Bạn cần làm gì" contentClassName={stack.page}>
      {appeal === "Chờ xác minh" && <>
        <p className="typo-body-m">Chưa cần thao tác thêm. Kết quả sẽ hiện ở thông báo và tiến trình.</p>
        <Button variant="secondary" onClick={() => go("notifications")}>Xem thông báo</Button>
        <Button variant="secondary" onClick={() => go("progress")}>Xem tiến trình</Button>
      </>}
      {appeal === "Bị từ chối" && <>
        <p className="typo-body-m">Bạn có thể bổ sung thông tin và gửi lại, hoặc liên hệ hỗ trợ.</p>
        <Button variant="primary" onClick={() => setAppeal("Có thể khiếu nại")}>Bổ sung thông tin</Button>
        <Button variant="secondary" onClick={() => go("support")}>Liên hệ hỗ trợ</Button>
      </>}
      {appeal === "Đã xử lý" && <>
        <Button variant="secondary" onClick={() => go("rewards")}><Check size={18} />Xem phần thưởng của tôi</Button>
        <Button variant="secondary" onClick={() => go("progress")}>Xem tiến trình</Button>
      </>}
    </Section>}
  </>

  return null
}
