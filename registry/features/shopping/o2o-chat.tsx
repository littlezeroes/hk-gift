"use client"
/* Kết nối tư vấn và tư vấn qua Duhat cho O2O mua nhà, mua xe (Huy 07/12).
   Nguồn chính: Tờ trình QHSP, Phụ lục 1 (Mua nhà) bước 2–3 và Phụ lục 2 (Mua xe) bước 3, 5:
   - "Xem xong để lại thông tin là được giao ngay cho một chuyên viên… Tên, ảnh và mã chuyên viên hiển thị rõ trên ứng dụng"
   - "Khách và chuyên viên trao đổi qua Duhat ngay trên VinClub, là kênh chính thống"; khoảnh khắc: "Khung chat Duhat… có nhãn kênh chính thống"
   - Xe: "Cọc qua VinPay ngay trong cuộc trao đổi với chuyên viên"
   Huy 07/12: "Chuyên viên gửi thì qua một phần chat UI như Messenger". DS chưa có component chat: bong bóng và thẻ ghép từ Avatar, Text, Button, Input.
   Chuyên viên, mã chuyên viên, lời nhắn là dữ liệu minh hoạ (chưa có ảnh chân dung thật: dùng chữ viết tắt). */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { SentIcon, SparklesIcon } from "@hugeicons/core-free-icons"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Avatar, AvatarFallback } from "@vsp/design-system/components/base/avatar/avatar"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Button } from "@vsp/design-system/components/base/button/button"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { Input } from "@vsp/design-system/components/base/input/input"
import { Text } from "@vsp/design-system/components/base/text/text"
import { InformMessage } from "@vsp/design-system/components/composite/inform-message/inform-message"
import { HomeIndicator } from "@vsp/design-system/components/composite/screen/screen"
import "./o2o-chat.css"

export interface Agent { name: string; initials: string; code: string; role: string; brand: string }
export type ChatItem =
  | { me?: boolean; ai?: boolean; text: string }
  | { card: { img?: string; title: string; note: string; action: string; onPress: () => void; primary?: boolean } }

function Face({ agent, size = "sm" }: { agent: Agent; size?: "sm" | "lg" }) {
  return <Avatar size={size}><AvatarFallback>{agent.initials}</AvatarFallback></Avatar>
}

/* ───────────── Gợi ý AI (Huy 07/12: AI tự gợi ý ngay trong từng bước, không phải nút nổi bấm vào để chat) ─────────────
   Ô thông báo của DS, biểu tượng AI, nút hành động để áp dụng gợi ý. */
export function AiHint({ body, actionLabel, onAction, className }: { body: string; actionLabel?: string; onAction?: () => void; className?: string }) {
  return <InformMessage presentation="club" hierarchy="primary" className={className} icon={<HugeiconsIcon icon={SparklesIcon} size={20} strokeWidth={1.5} aria-hidden />}
    body={body} actionLabel={actionLabel} onAction={onAction} aria-label={`Gợi ý AI: ${body}`} />
}

/* ───────────── Thẻ chuyên viên được giao (bước Kết nối tư vấn) ───────────── */
export function AgentCard({ agent, onChat }: { agent: Agent; onChat?: () => void }) {
  return <div className="o2o-agent">
    <div className="o2o-agent-card">
      <Face agent={agent} size="lg" />
      <span className="o2o-agent-who">
        <Text variant="titleM">{agent.name}</Text>
        <Text variant="bodyS" color="foregroundSecondary">{agent.role}</Text>
        <span className="o2o-agent-meta"><Text variant="bodyS">Mã chuyên viên {agent.code}</Text><Badge variant="success">Đã xác thực</Badge></span>
      </span>
      {onChat && <Button size="48" className="w-full" onClick={onChat}>Nhắn tin qua Duhat</Button>}
    </div>
  </div>
}

/* ───────────── Khung chat Duhat (bước Tư vấn) ───────────── */
/* Huy 07/12 "chat làm clean": không avatar, bong bóng xám viền trắng, không gợi ý câu hỏi, đầu chat là căn đang trao đổi (thay dòng Duhat · mã), nút gửi tròn đặc */
export function AgentChat({ agent, items, top, suggest, context }: { agent: Agent; items: ChatItem[]; top: React.ReactNode
  /** Thẻ căn / xe đang trao đổi, ghim đầu cuộc trò chuyện. */
  context?: React.ReactNode
  /** Câu hỏi AI gợi ý sẵn theo ngữ cảnh, bấm là AI trả lời ngay trong cuộc trò chuyện. */
  suggest?: { label: string; onPress: () => void }[] }) {
  return <div className="o2o-chat">
    {top}
    <div className="o2o-chat-scroll"><div className="o2o-chat-list">
      {context}
      <Text variant="bodyXs" color="foregroundTertiary" className="o2o-chat-day">Hôm nay</Text>
      {items.map((m, i) => "card" in m
        ? <div key={i} className="o2o-chat-row"><div className="o2o-chat-card">
            {m.card.img && <img src={m.card.img} alt="" />}
            <div className="o2o-chat-card-body">
              <Text variant="titleS">{m.card.title}</Text>
              <Text variant="bodyS" color="foregroundSecondary">{m.card.note}</Text>
              <Button size="40" variant={m.card.primary ? undefined : "secondary"} onClick={m.card.onPress}>{m.card.action}</Button>
            </div>
          </div></div>
        : m.ai ? <div key={i} className="o2o-chat-row">
            <div className="o2o-chat-bubble" data-ai=""><Text variant="bodyXs" color="foregroundSecondary">Trợ lý AI</Text><Text variant="bodyM">{m.text}</Text></div></div>
        : <div key={i} className="o2o-chat-row" data-me={m.me ? "" : undefined}>
            <div className="o2o-chat-bubble"><Text variant="bodyM" color={m.me ? "foregroundInverse" : undefined}>{m.text}</Text></div>
          </div>)}
    </div></div>
    {suggest && suggest.length > 0 && <div className="o2o-chat-suggest" role="group" aria-label="Gợi ý câu hỏi">
      {suggest.map(x => <Chip key={x.label} size="sm" variant="outline" icon={<HugeiconsIcon icon={SparklesIcon} size={16} strokeWidth={1.5} aria-hidden />} onClick={x.onPress}>{x.label}</Chip>)}
    </div>}
    <div className="o2o-chat-compose">
      <Input placeholder="Nhắn tin" aria-label={`Nhắn tin cho ${agent.name}`} />
      <IconButton icon={SentIcon} label="Gửi" tone="inverse" shape="circle" />
    </div>
    {/* Huy 07/12 "thiếu spacing bottom bar": khoảng home bar của DS dưới ô nhắn tin */}
    <div className="o2o-chat-home"><HomeIndicator /></div>
  </div>
}

/* Thẻ ghim đầu chat: ảnh, tên, dòng phụ (căn và giá, hoặc xe và giá) */
export function ChatContext({ img, title, note }: { img: string; title: string; note: string }) {
  return <div className="o2o-chat-ctx"><img src={img} alt="" /><span><Text variant="titleS">{title}</Text><Text variant="bodyS" color="foregroundSecondary">{note}</Text></span></div>
}
/* Tiêu đề chat: tên chuyên viên, số điện thoại bên dưới (Huy 07/12 "tên + số đt bên dưới") */
export function ChatTitle({ name, phone }: { name: string; phone: string }) {
  return <span className="o2o-chat-who"><Text variant="titleS">{name}</Text><Text variant="bodyXs" color="foregroundSecondary">{phone}</Text></span>
}
