"use client"

/** Bảng kit: mỗi mảnh hiện đúng kích thước dùng thật, trên nền tranh của sảnh. */

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, X } from "lucide-react"
import {
  Gauge, GameBar, GameButton, GameDialog, GamePanel, GameTitle, HudPill, KIT, KitIcon,
  LocBox, RoundButton, SideRail, TokenCard,
} from "../_kit"

function Row({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-[var(--vp-space-stack-md)] py-[var(--vp-space-stack-xl)]">
      <div className="flex flex-col gap-[var(--vp-space-detail-gap)]">
        <h2 className="typo-title-xs text-[color:var(--tet-ink-on-art)]">{label}</h2>
        {note && <p className="typo-caption-s text-[color:var(--tet-ink-on-art)] opacity-80">{note}</p>}
      </div>
      {children}
    </section>
  )
}

const gates = [
  { art: "gate-open", label: "Mở" },
  { art: "gate-locked", label: "Khoá" },
  { art: "gate-done", label: "Đã xong" },
]

export default function KitGallery() {
  const [bar, setBar] = useState(40)
  const [boxOpen, setBoxOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-secondary" data-vinclub-concept="lacquer" data-tet="2027" lang="vi">
      <div className="tet-hall mx-auto min-h-dvh w-full max-w-[430px] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-break-spacious)] shadow-sheet">
        <header className="flex flex-col gap-[var(--vp-space-stack-sm)] pt-[var(--vp-space-stack-xl)]">
          <GameTitle sub="Nút, header, thẻ dựng bằng CSS · art lo nhân vật, cổng, hộp, icon">
            UI kit · Mở Cửa Tết
          </GameTitle>
        </header>

        <Row label="Nút chính" note="Hai lớp: mặt vàng gradient + đế đỏ dưới, clone từ ref Alipay.">
          <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
            <GameButton onPress={() => {}}>Chơi hôm nay · 3 lượt</GameButton>
            <GameButton sub="Tiến độ hôm nay 1/3" onPress={() => {}}>Nhận Lộc</GameButton>
            <div className="flex gap-[var(--vp-space-inline-lg)]">
              <GameButton height={48} className="flex-1" onPress={() => {}}>Mở hộp</GameButton>
              <GameButton height={48} className="flex-1" disabled>Hết lượt</GameButton>
            </div>
          </div>
        </Row>

        <Row label="Nút nổi" note="Gradient hồng-đỏ, quầng trắng bao ngoài, clone từ ref 同程旅行.">
          <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
            <GameButton tone="glow" sub="Hôm nay còn 2 cửa" onPress={() => {}}>Gom thêm vật phẩm</GameButton>
          </div>
        </Row>

        <Row label="Nút phụ" note="Cùng dáng, mặt sơn mài đỏ, viền vàng.">
          <div className="flex gap-[var(--vp-space-inline-lg)]">
            <GameButton tone="secondary" height={48} className="flex-1" onPress={() => {}}>Để lại nhu cầu</GameButton>
            <GameButton tone="secondary" height={48} className="flex-1" onPress={() => {}}>Thể lệ</GameButton>
          </div>
        </Row>

        <Row label="Nút tròn" note="Dùng cho quay lại, đóng, đổi giao diện.">
          <div className="flex gap-[var(--vp-space-inline-lg)]">
            <RoundButton label="Quay lại"><ChevronLeft size={22} /></RoundButton>
            <RoundButton label="Đóng"><X size={20} /></RoundButton>
            <RoundButton label="Lượt" size={56}><KitIcon name="turn" size={24} /></RoundButton>
          </div>
        </Row>

        <Row label="Thẻ HUD" note="Đặt ở hai góc trên của sảnh.">
          <div className="flex flex-wrap gap-[var(--vp-space-item-gap-compact)]">
            <HudPill icon={<KitIcon name="coin" />}>240 Lộc</HudPill>
            <HudPill icon={<KitIcon name="turn" />}>3 lượt</HudPill>
            <HudPill icon={<KitIcon name="flame" />}>Chuỗi 4</HudPill>
            <HudPill icon={<KitIcon name="freeze" />}>Băng Lộc ×1</HudPill>
          </div>
        </Row>

        <Row label="Thanh tiến trình" note="Rãnh là art, phần đầy là gradient vàng.">
          <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
            <GameBar percent={bar} />
            <GameBar percent={bar} height={12} />
            <input
              id="kit-bar"
              type="range"
              min={0}
              max={100}
              value={bar}
              onChange={event => setBar(Number(event.target.value))}
              className="w-full accent-[color:var(--brand)]"
              aria-label="Kéo để xem thanh tiến trình"
            />
          </div>
        </Row>

        <Row label="Khung chạm" note="Khối nội dung đặt trên nền tranh. Cắt 9 ô nên góc không méo.">
          <GamePanel>
            <p className="typo-title-xs">Quyền lợi của bạn</p>
            <p className="pt-[var(--vp-space-stack-xs)] typo-body-s opacity-80">Mở ba quyền lợi hội viên bạn đang có.</p>
          </GamePanel>
        </Row>

        <Row label="Header" note="Dải gradient + chữ trắng đậm, copy từ ref Weibo.">
          <div className="tet-header overflow-hidden rounded-28 px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-xl)]">
            <GameTitle sub="Khám phá 5 cửa · 15/01 – 25/02">Thanh mùa Tết</GameTitle>
          </div>
        </Row>

        <Row label="Ô token" note="Nhãn nằm dưới thẻ, dùng chung cho vật phẩm · mã dự thưởng · bộ sưu tập.">
          <div className="grid grid-cols-4 gap-[var(--vp-space-item-gap-compact)]">
            <TokenCard label="Phong bao" owned icon={<KitIcon name="pouch" size={30} />} badge={2} />
            <TokenCard label="Vé hội xuân" owned icon={<KitIcon name="ticket" size={30} />} />
            <TokenCard label="Mâm ngũ quả" />
            <TokenCard label="Chìa khoá" />
          </div>
        </Row>

        <Row label="Đồng hồ tiến trình" note="Rãnh + số + nhãn cấp, clone từ ref Alipay.">
          <Gauge percent={bar} value={`${bar}/100`} level="Cấp 12" />
        </Row>

        <Row label="Dải nút mép phải" note="Thể lệ · âm thanh · quà, bám mép phải sảnh.">
          <div className="relative h-[180px]">
            <SideRail>
              <RoundButton label="Thể lệ"><KitIcon name="scroll" size={22} /></RoundButton>
              <RoundButton label="Giải thưởng"><KitIcon name="trophy" size={22} /></RoundButton>
              <RoundButton label="Túi Lộc"><KitIcon name="pouch" size={22} /></RoundButton>
            </SideRail>
          </div>
        </Row>

        <Row label="Hộp thoại" note="Khung dọc có vương miện, dùng cho màn thưởng.">
          <GameDialog title="Mở Hộp Lộc">
            <div className="flex flex-col items-center gap-[var(--vp-space-stack-md)]">
              <button type="button" onClick={() => setBoxOpen(value => !value)} aria-label="Mở hoặc đóng hộp">
                <LocBox open={boxOpen} size={148} />
              </button>
              <p className="typo-body-s text-center opacity-80">
                {boxOpen ? "Voucher Vincom 100.000đ" : "Chạm vào hộp để mở"}
              </p>
            </div>
          </GameDialog>
        </Row>

        <Row label="Hộp Lộc" note="Hai trạng thái, cùng một khối hình.">
          <div className="flex items-end gap-[var(--vp-space-item-gap)]">
            <LocBox size={104} />
            <LocBox open size={104} />
          </div>
        </Row>

        <Row label="Icon" note="Tám icon cắt từ một sheet nên cùng một chất liệu.">
          <div className="grid grid-cols-4 gap-[var(--vp-space-inline-lg)]">
            {(["coin", "turn", "flame", "freeze", "pouch", "ticket", "scroll", "trophy"] as const).map(name => (
              <div key={name} className="tet-frame grid place-items-center py-[var(--vp-space-stack-md)]">
                <KitIcon name={name} size={36} />
              </div>
            ))}
          </div>
        </Row>

        <Row label="Cổng" note="Ba trạng thái là ba bức vẽ riêng, vòm cổng trong suốt.">
          <div className="flex items-end gap-[var(--vp-space-inline-md)]">
            {gates.map(gate => (
              <div key={gate.art} className="flex flex-1 flex-col items-center gap-[var(--vp-space-stack-xs)]">
                <Image src={`${KIT}/${gate.art}.png`} alt="" width={180} height={240} className="h-[104px] w-auto object-contain" />
                <span className="typo-caption-2xs text-[color:var(--tet-ink-on-art)]">{gate.label}</span>
              </div>
            ))}
          </div>
        </Row>
      </div>
    </div>
  )
}
