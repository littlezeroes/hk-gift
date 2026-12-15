"use client";
import type {ComponentProps} from "react";
import {SiriSearch as Search} from "@vsp-dls/siri-search";

type Target = "member" | "events" | "offers" | "wallet" | "dev";
type State = "idle" | "open" | "thinking" | "answer";

type Item = { id: string; label: string; sub: string; keys: string; art?: string; target: Target };
const ITEMS: Item[] = [
  { id: "tier", label: "Hạng thành viên", sub: "Tiến trình, đặc quyền", keys: "hang thanh vien dac quyen len hang bach kim vang", art: "/vinclub-duo/tier/vang@3x.png", target: "member" },
  { id: "points", label: "Nạp điểm VPoint", sub: "VPoint", keys: "vpoint diem nap doi qua", art: "/vinclub-december/rights-points-v1.png", target: "dev" },
  { id: "welcome", label: "Quà chào mừng", sub: "Quà tặng", keys: "qua chao mung tang", art: "/vinclub-december/welcome-gift-v1.png", target: "dev" },
  { id: "voucher", label: "Voucher của tôi", sub: "Ưu đãi", keys: "voucher uu dai ma giam gia khuyen mai", art: "/vinclub-december/rights-voucher-v1.png", target: "dev" },
  { id: "wallet", label: "Ví VinPay", sub: "Tiện ích", keys: "vi vinpay so du thanh toan tien", target: "wallet" },
  { id: "events", label: "Trải nghiệm", sub: "Vé, sự kiện, gian hàng", keys: "trai nghiem ve su kien vinwonders vinpearl concert", target: "events" },
  { id: "vincare", label: "VinCare", sub: "Chăm sóc, bảo hiểm", keys: "vincare vinmec kham suc khoe bao hiem", target: "offers" },
  { id: "employee", label: "Quyền lợi cán bộ", sub: "Đặc quyền", keys: "quyen loi can bo nhan vien", art: "/vinclub-december/rights-employee-v1.png", target: "dev" },
];
const SUGGESTED = ["points", "welcome", "voucher", "tier"];
const PROMPTS = ["Tôi còn bao nhiêu VPoint?", "Lên Bạch Kim cần gì?", "Ưu đãi Vinpearl tháng này", "Voucher của tôi ở đâu?", "Xem quyền lợi cán bộ"];

type Answer = { text: string; action?: { label: string; target: Target } };
function answerFor(q: string, tier: string): Answer {
  // Whole words only: with diacritics folded, "tháng" → "thang" would otherwise match "hang" (tier).
  const s = ` ${fold(q).replace(/[^a-z0-9]+/g, " ")} `;
  const has = (...words: string[]) => words.some((w) => s.includes(` ${w} `));
  if (has("vpoint", "diem"))
    return { text: "Bạn đang có 12.450 VPoint, tương đương khoảng 124.500 ₫ khi đổi quà. 1.200 VPoint sẽ hết hạn vào 31.12.2026, nên dùng sớm cho voucher Vinpearl hoặc nạp vào ví VinPay.", action: { label: "Xem VPoint và hạng", target: "member" } };
  if (has("uu dai", "vinpearl", "khuyen mai", "voucher", "giam gia"))
    return { text: `Tháng này có 3 ưu đãi Vinpearl cho hạng ${tier}: giảm 20% phòng cuối tuần ở Phú Quốc, tặng bữa sáng tại Nha Trang, và nhân 2 VPoint khi đặt qua VinClub.`, action: { label: "Xem trải nghiệm", target: "events" } };
  if (has("hang", "bach kim", "kim cuong", "len hang"))
    return { text: `Bạn đang ở hạng ${tier}. Để lên Bạch Kim cần chi tiêu khoảng 3,5 tỷ ₫ trong năm và giữ hạng Vàng ở ít nhất 2 thương hiệu. Cách nhanh nhất: thanh toán bằng VinPay khi đặt phòng Vinpearl để nhân đôi VPoint.`, action: { label: "Xem tiến trình hạng", target: "member" } };
  return { text: "Mình đã tìm trong VinClub và hệ sinh thái Vingroup. Đây là bản mẫu nên câu trả lời chỉ minh hoạ: thử hỏi về VPoint, hạng thành viên hoặc ưu đãi Vinpearl." };
}

function fold(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").trim();
}
const LEXICON = ["VPoint", "Vinpearl", "VinFast", "Vinmec", "Vinhomes", "VinWonders", "ưu đãi", "hạng", "Bạch Kim", "voucher", "quà", "tôi", "còn", "bao nhiêu", "cần", "gì", "tháng này"];

/** Consumer-owned search fixtures, answers and route callbacks; UI lives in DLS. */
export function SiriSearch(props:Omit<ComponentProps<typeof Search>,"items"|"suggested"|"prompts"|"lexicon"|"resolveAnswer">){return <Search {...props} items={ITEMS} suggested={SUGGESTED} prompts={PROMPTS} lexicon={LEXICON} resolveAnswer={answerFor}/>;}
