"use client";

/* "Tìm kiếm hoặc hỏi" — a Siri-style global search pill above the Home tab bar.
   Motion after the iOS 27 Siri (Search or Ask) and the "Siri camera mode" capture (Downloads/Download.mp4):
   the pill swells into a dark liquid-glass droplet with the rainbow ribbon → stretches into the search field
   → collapses to a "Đang xử lý… / Đang tìm…" pill with a ring of dots → unfolds into a dark answer card whose
   leading edge glows and whose text streams in. Sample data only. */

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createPortal, flushSync } from "react-dom";
import { ArrowUp, ChevronRight, Search, X } from "lucide-react";
import { SIM_KEYBOARD_HEIGHT, SimKeyboard } from "./sim-keyboard";
import "./siri-search.css";

type Target = "member" | "events" | "offers" | "wallet" | "dev";
type State = "idle" | "open" | "thinking" | "answer";

type Item = { id: string; label: string; sub: string; keys: string; art?: string; target: Target };
const ITEMS: Item[] = [
  { id: "tier", label: "Hạng hội viên", sub: "Tiến trình, đặc quyền", keys: "hang thanh vien dac quyen len hang bach kim vang", art: "/vinclub-duo/tier/vang@3x.png", target: "member" },
  { id: "points", label: "Nạp điểm VPoint", sub: "VPoint", keys: "vpoint diem nap doi qua", art: "/vinclub-december/rights-points-v1.png", target: "dev" },
  { id: "welcome", label: "Quà chào mừng", sub: "Quà tặng", keys: "qua chao mung tang", art: "/vinclub-december/welcome-gift-v1.png", target: "dev" },
  { id: "voucher", label: "Voucher của tôi", sub: "Ưu đãi", keys: "voucher uu dai ma giam gia khuyen mai", art: "/vinclub-december/rights-voucher-v1.png", target: "dev" },
  { id: "wallet", label: "Ví VinPay", sub: "Tiện ích", keys: "vi vinpay so du thanh toan tien", target: "wallet" },
  { id: "events", label: "Trải nghiệm", sub: "Vé, sự kiện, gian hàng", keys: "trai nghiem ve su kien vinwonders vinpearl concert", target: "events" },
  { id: "vincare", label: "VinCare", sub: "Chăm sóc, bảo hiểm", keys: "vincare vinmec kham suc khoe bao hiem", target: "offers" },
  { id: "employee", label: "Quyền lợi cán bộ", sub: "Đặc quyền", keys: "quyen loi can bo nhan vien", art: "/vinclub-december/rights-employee-v1.png", target: "dev" },
];
const SUGGESTED = ["points", "welcome", "voucher", "tier"];
const PROMPTS = ["Tôi còn bao nhiêu VPoint?", "Lên Bạch Kim cần gì?", "Ưu đãi Vinpearl tháng này"];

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

/** Lowercase, no diacritics, so "Hạng" matches "hang". */
function fold(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").trim();
}
const looksLikeQuestion = (q: string) => /\?|bao nhieu|lam sao|the nao|nhu the|can gi|co gi|o dau|khi nao|tai sao|giup/.test(fold(q));

/* Words the predictive bar can complete. */
const LEXICON = ["VPoint", "Vinpearl", "VinFast", "Vinmec", "Vinhomes", "VinWonders", "ưu đãi", "hạng", "Bạch Kim", "voucher", "quà", "tôi", "còn", "bao nhiêu", "cần", "gì", "tháng này"];
function predictions(q: string) {
  const last = q.split(" ").pop() ?? "";
  if (!last) return q ? ["tôi", "VPoint", "ưu đãi"] : ["VPoint", "Ưu đãi", "Hạng"];
  const hits = LEXICON.filter((w) => fold(w).startsWith(fold(last)) && fold(w) !== fold(last));
  return [`“${last}”`, ...hits].slice(0, 3);
}

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The Siri ribbon: four blurred colour blobs waving inside a band. */
function Ribbon({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <span className={`ss-ribbon ss-ribbon--${size}`} aria-hidden>
      <i />
      <i />
      <i />
      <i />
      <b />
    </span>
  );
}

function Dots() {
  return (
    <span className="ss-dots" aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <i key={i} style={{ transform: `rotate(${i * 45}deg) translateY(-7px)`, animationDelay: `${(i - 8) * 0.11}s` }} />
      ))}
    </span>
  );
}

function Streaming({ text, onDone }: { text: string; onDone: () => void }) {
  const words = useMemo(() => text.split(" "), [text]);
  const [shown, setShown] = useState(() => (reduced() ? words.length : 0));
  useEffect(() => {
    if (shown >= words.length) {
      onDone();
      return;
    }
    const t = window.setTimeout(() => setShown((n) => n + 1), 28);
    return () => window.clearTimeout(t);
  }, [shown, words.length, onDone]);
  return (
    <p className="ss-answer-text">
      {words.slice(0, shown).map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

export function SiriSearch({ tier, onOpen }: { tier: string; onOpen: (target: Target) => void }) {
  const [state, setState] = useState<State>("idle");
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const [phase, setPhase] = useState<"working" | "searching">("working");
  const [streamed, setStreamed] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [openOrigin, setOpenOrigin] = useState(97);
  /* Real phones show the native keyboard; the desktop frame gets the simulated one. */
  const [touch, setTouch] = useState(false);
  const [nativeKb, setNativeKb] = useState(0);
  useEffect(() => setTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches), []);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!touch || !vv) return;
    const sync = () => setNativeKb(Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)));
    vv.addEventListener("resize", sync);
    vv.addEventListener("scroll", sync);
    return () => {
      vv.removeEventListener("resize", sync);
      vv.removeEventListener("scroll", sync);
    };
  }, [touch]);
  const timers = useRef<number[]>([]);
  const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, reduced() ? 0 : ms));
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const close = useCallback(() => {
    timers.current.forEach(clearTimeout);
    setState("idle");
    setQuery("");
    setStreamed(false);
    window.setTimeout(() => pill.current?.focus(), 0);
  }, []);

  useEffect(() => {
    if (state === "idle") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, close]);

  useEffect(() => {
    if (state === "open") input.current?.focus({ preventScroll: true });
  }, [state]);

  /* One continuous morph (pill → droplet → field) in CSS; no hold on the droplet.
     Focus inside the tap itself: iOS only raises the keyboard for a focus made synchronously in a user gesture. */
  const summon = () => {
    const box = pill.current?.getBoundingClientRect();
    const phone = pill.current?.closest<HTMLElement>(".vk-phone");
    const frame = phone?.getBoundingClientRect();
    const scale = frame && phone ? frame.height / phone.offsetHeight || 1 : 1;
    flushSync(() => {
      if (box && frame) setOpenOrigin((frame.bottom - box.bottom) / scale);
      setState("open");
    });
    input.current?.focus({ preventScroll: true });
  };

  const ask = (q: string) => {
    const text = q.trim();
    if (!text) return;
    setAsked(text);
    setStreamed(false);
    setPhase("working");
    setState("thinking");
    later(450, () => setPhase("searching"));
    later(1000, () => setState("answer"));
  };

  const go = (target: Target) => {
    close();
    if (target === "wallet") window.dispatchEvent(new Event("vinclub:open-wallet"));
    else if (target === "dev") window.dispatchEvent(new Event("vinclub:dev-note"));
    else onOpen(target);
  };

  const q = fold(query);
  const results = q ? ITEMS.filter((i) => fold(`${i.label} ${i.keys}`).includes(q)) : [];
  const question = query.trim().length > 1 && looksLikeQuestion(query);
  const answer = useMemo(() => answerFor(asked, tier), [asked, tier]);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(query);
  };
  const onDone = useCallback(() => setStreamed(true), []);

  const content = (
    <div ref={root} className="ss-root ss-light" data-state={state} style={{ ["--ss-base" as string]: `${openOrigin}px`, ["--ss-kb" as string]: `${state === "open" ? (touch ? nativeKb : SIM_KEYBOARD_HEIGHT) : 0}px` }}>
      <div className="ss-scrim" onClick={close} aria-hidden />

      {/* Suggestions / results above the field */}
      {state === "open" && (
        <div className="ss-panel" role="dialog" aria-modal="true" aria-label="Tìm kiếm hoặc hỏi">
          {!query && (
            <>
              <h2>Gợi ý</h2>
              <div className="ss-apps">
                {SUGGESTED.map((id) => {
                  const it = ITEMS.find((i) => i.id === id)!;
                  return (
                    <button key={id} type="button" className="ss-app" onClick={() => go(it.target)}>
                      <span className="ss-app-art">{it.art && <img src={it.art} alt="" />}</span>
                      <span>{it.label}</span>
                    </button>
                  );
                })}
              </div>
              <h2>Hỏi thử</h2>
              <div className="ss-prompts">
                {PROMPTS.map((p) => (
                  <button key={p} type="button" className="ss-prompt" onClick={() => ask(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </>
          )}
          {query && (
            <ul className="ss-results">
              <li>
                <button type="button" className="ss-row ss-row--ask" onClick={() => ask(query)}>
                  <Ribbon size="sm" />
                  <span>
                    <strong>Hỏi VinClub</strong>
                    <small>“{query.trim()}”</small>
                  </span>
                  <ChevronRight size={18} aria-hidden />
                </button>
              </li>
              {!question &&
                results.map((it) => (
                  <li key={it.id}>
                    <button type="button" className="ss-row" onClick={() => go(it.target)}>
                      <span className="ss-row-art">{it.art ? <img src={it.art} alt="" /> : <Search size={16} aria-hidden />}</span>
                      <span>
                        <strong>{it.label}</strong>
                        <small>{it.sub}</small>
                      </span>
                      <ChevronRight size={18} aria-hidden />
                    </button>
                  </li>
                ))}
              {!question && results.length === 0 && <li className="ss-empty">Không có mục nào khớp. Nhấn ↑ để hỏi VinClub.</li>}
            </ul>
          )}
        </div>
      )}

      {state === "open" && <button type="button" className="ss-outside-close" onClick={close} aria-label="Đóng tìm kiếm"><X size={20} aria-hidden="true"/></button>}
      <span className="ss-idle-glow" aria-hidden="true"/>
      <span className="ss-hit" onClick={summon} aria-hidden />
      {/* The morphing shell: pill → droplet → field → thinking pill */}
      <div className="ss-shell">
        <button ref={pill} type="button" className="ss-pill" onClick={summon} aria-label="Tìm kiếm hoặc hỏi" tabIndex={state === "idle" ? 0 : -1} aria-hidden={state !== "idle" || undefined}>
          <Search size={15} strokeWidth={2.2} aria-hidden />
          <span>Tìm kiếm hoặc hỏi VinClub</span>
        </button>
        <span className="ss-droplet" aria-hidden>
          <Ribbon />
        </span>
        <form ref={form} className="ss-field" onSubmit={onSubmit} inert={state !== "open"}>
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm hoặc hỏi VinClub"
            aria-label="Tìm kiếm hoặc hỏi VinClub"
            enterKeyHint="search"
            tabIndex={state === "open" ? 0 : -1}
          />
          <button type="submit" className="ss-send" aria-label="Hỏi" disabled={!query.trim()} tabIndex={state === "open" ? 0 : -1}>
            <ArrowUp size={18} strokeWidth={2.4} />
          </button>
        </form>
        <span className="ss-thinking" role="status" aria-live="polite">
          {state === "thinking" && (
            <>
              <Dots />
              <span>{phase === "working" ? "Đang xử lý…" : "Đang tìm…"}</span>
            </>
          )}
        </span>
      </div>

      {!touch && (
        <SimKeyboard
          shown={state === "open"}
          suggestions={predictions(query)}
          canReturn={query.trim().length > 0}
          autoShift={query.length === 0}
          onChar={(c) => setQuery((v) => v + c)}
          onBackspace={() => setQuery((v) => v.slice(0, -1))}
          onReturn={() => ask(query)}
          onSuggestion={(w) => setQuery((v) => {
            const word = w.replace(/[“”]/g, "");
            const parts = v.split(" ");
            parts[parts.length - 1] = word;
            return `${parts.join(" ")} `;
          })}
        />
      )}

      {/* Answer card */}
      {state === "answer" && (
        <section className="ss-card" role="dialog" aria-modal="true" aria-label="Câu trả lời">
          <header>
            <Ribbon size="sm" />
            <span className="ss-card-q">{asked}</span>
            <button type="button" className="ss-close" onClick={close} aria-label="Đóng">
              <X size={18} strokeWidth={2.2} />
            </button>
          </header>
          <div aria-live="polite">
            <Streaming text={answer.text} onDone={onDone} />
          </div>
          {answer.action && (
            <button type="button" className="ss-action" data-show={streamed || undefined} onClick={() => go(answer.action!.target)} tabIndex={streamed ? 0 : -1}>
              {answer.action.label}
              <ChevronRight size={16} aria-hidden />
            </button>
          )}
          <form
            className="ss-follow"
            onSubmit={(e) => {
              e.preventDefault();
              const v = new FormData(e.currentTarget).get("q");
              if (typeof v === "string") ask(v);
            }}
          >
            <input name="q" placeholder="Hỏi tiếp…" aria-label="Hỏi tiếp" autoComplete="off" />
            <button type="submit" className="ss-send" aria-label="Gửi">
              <ArrowUp size={18} strokeWidth={2.4} />
            </button>
          </form>
        </section>
      )}
    </div>
  );
  const anchor = typeof document !== "undefined" ? document.querySelector(".vk-phone [data-home-search-anchor]") : null;
  return state === "idle" && anchor ? createPortal(content, anchor) : content;
}
