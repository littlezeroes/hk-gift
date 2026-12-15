"use client";
/* /vinclub-blocks — seven NativeCook interactions rebuilt for VinClub/VinPay flows. Each block is self-contained (React + CSS, no video).
   Sources are nativecook.dev block pages (description + video only, no code); everything here is drawn in code. */
import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useState } from "react";
import "./blocks.css";
import { WalletUnpack } from "./blocks/wallet-unpack";
import { CardFlight } from "./blocks/card-flight";
import { WordWheel } from "./blocks/word-wheel";
import { PiggySavings } from "./blocks/piggy-savings";
import { RaffleDrum } from "./blocks/raffle-drum";
import { TetWalk } from "./blocks/tet-walk";
import { PrismFolder } from "./blocks/prism-folder";

const BLOCKS = [
  { n: 1, flow: "Onboarding mở ví", name: "Wallet Unpack", src: "https://nativecook.dev/blocks/wallet-unpack-welcome/", note: "Thẻ ngả ra sau, chui vào ví da xanh, hai tờ tiền nhô lên rồi thẻ trồi lại. Chạm hero để xem lại.", C: WalletUnpack },
  { n: 2, flow: "Kích hoạt VinPay thành công", name: "Card Flight", src: "https://nativecook.dev/blocks/neon-card-flight/", note: "Thẻ lao qua vệt tốc độ, bay hai nhịp qua các vật thể quyền lợi rồi lượn về trước mặt.", C: CardFlight },
  { n: 3, flow: "Onboarding ví tiện ích", name: "Word Wheel", src: "https://nativecook.dev/blocks/value-word-wheel/", note: "Bánh xe từ: Chi tiêu · Tích điểm · Tiết kiệm · Thanh toán · Sinh lời. Kéo hoặc chạm từ mờ để đưa vào tiêu điểm.", C: WordWheel },
  { n: 4, flow: "Sinh lời · nạp tiền", name: "Glass Piggy", src: "https://nativecook.dev/blocks/glass-piggy-savings/", note: "Kéo đồng xu thả vào heo kính: heo nén và lắc, tia sáng bắn, số tiền đếm lên. Thả sai chỗ thì xu bay về.", C: PiggySavings },
  { n: 5, flow: "Quay số", name: "Raffle Drum", src: "https://nativecook.dev/blocks/raffle-drum-spin/", note: "Chọn vé, bấm Quay: lồng quay mờ chuyển động, một quả bóng ra trước, mở thành vé vàng, confetti, số dự thưởng chạy.", C: RaffleDrum },
  { n: 6, flow: "Game Tết", name: "Walking Buddy", src: "https://nativecook.dev/blocks/walking-steps-buddy/", note: "Linh vật đi không ngừng trên đường làng Tết 5 lớp parallax; bước chân đếm lên; mốc thưởng và nhiệm vụ bên dưới.", C: TetWalk },
  { n: 7, flow: "VinCare · lưu ưu đãi", name: "Prism Beam Folder", src: "https://nativecook.dev/blocks/prism-beam-folder/", note: "Giữ thư mục: chùm lăng kính bung lên, voucher rơi theo ánh sáng vào thư mục, thư mục nhún, badge đếm.", C: PrismFolder },
];

export default function VinClubBlocks() {
  const [keys, setKeys] = useState<Record<number, number>>({});
  const replay = (n: number) => setKeys(k => ({ ...k, [n]: (k[n] ?? 0) + 1 }));
  return <main className="nb-page" lang="vi">
    <header className="nb-head"><p className="nb-kicker">VINCLUB · MOTION BLOCKS · 7 · BẢN CHUYỂN THỂ</p><h1>Bảy tương tác, dựng lại bằng code.</h1><p>Clone từ NativeCook theo mô tả và video (họ không phát hành source). Mỗi khối là React + CSS thuần, chạy thật, đổi nội dung sang luồng VinClub/VinPay. Dữ liệu mẫu.</p></header>
    <div className="nb-grid">
      {BLOCKS.map(b => <article key={b.n} className="nb-item">
        <div className="nb-meta"><p className="nb-n">{String(b.n).padStart(2, "0")}</p><h2>{b.flow}</h2><p className="nb-src">{b.name} · <a href={b.src} target="_blank" rel="noreferrer">nativecook ↗</a></p><p>{b.note}</p><button type="button" className="nb-replay" onClick={() => replay(b.n)}>Chạy lại</button></div>
        <DeviceFrameSurface profile="compact-frame" className="nb-phone" data-block={b.n}><b.C key={keys[b.n] ?? 0} /></DeviceFrameSurface>
      </article>)}
    </div>
  </main>;
}
