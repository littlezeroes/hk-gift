"use client";

/* Home Search: suggestions → champagne Prism Sphere processing → streamed prototype answer.
   Back preserves the query; followup replies are unavailable at this stage. */

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal, flushSync } from "react-dom";
import { ArrowLeft, ArrowUp, ChevronRight, Search, X } from "lucide-react";
import { SIM_KEYBOARD_HEIGHT, SimKeyboard } from "./sim-keyboard";
import "./styles/overlays/siri-search.css";
import "./styles/overlays/search-detail.css";
import {v15Runtime} from "./runtime";
import LiquidGlass from "liquid-glass-react";
import { SearchPrism } from "./search-prism";
import {Dialog} from "@vsp/design-system/components/composite/dialog/dialog";
import "./styles/overlays/search-dialog-tokens.css";

export type SearchTarget = "member" | "events" | "offers" | "wallet" | "dev";
type Target = SearchTarget;
type State = "idle" | "open" | "thinking" | "answer";
export type SearchItem = { id: string; label: string; sub: string; keys: string; art?: string; target: Target };
export type SearchAnswer = { text: string; action?: { label: string; target: Target } };

/** Lowercase, no diacritics, so "Hạng" matches "hang". */
function fold(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").trim();
}
const looksLikeQuestion = (q: string) => /\?|bao nhieu|lam sao|the nao|nhu the|can gi|co gi|o dau|khi nao|tai sao|giup/.test(fold(q));

/* Words the predictive bar can complete. */

function predictions(q: string, lexicon: readonly string[]) {
  const last = q.split(" ").pop() ?? "";
  if (!last) return q ? ["tôi", "VPoint", "ưu đãi"] : ["VPoint", "Ưu đãi", "Hạng"];
  const hits = lexicon.filter((w) => fold(w).startsWith(fold(last)) && fold(w) !== fold(last));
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


function Streaming({ text, onDone }: { text: string; onDone: () => void }) {
  useEffect(() => {
    if (reduced()) { onDone(); return; }
    // Keep the onward action available if animation events are interrupted.
    const timer = window.setTimeout(onDone, v15Runtime.searchUI.streamDuration);
    return () => window.clearTimeout(timer);
  }, [text, onDone]);
  return <p className="ss-answer-text ss-answer-text--flow" onAnimationEnd={onDone}>{text}</p>;
}

export function SiriSearch({ tier, onOpen, idleLabel="Tìm kiếm", docked=false, rim, items, suggested, prompts, lexicon, resolveAnswer }: { tier: string; onOpen: (target: Target) => void; idleLabel?: string; docked?: boolean; rim?: ReactNode; items: readonly SearchItem[]; suggested: readonly string[]; prompts: readonly string[]; lexicon: readonly string[]; resolveAnswer:(query:string,tier:string)=>SearchAnswer }) {
  const [state, setState] = useState<State>("idle");
  const [searchError,setSearchError]=useState<"timeout"|"connection"|null>(null);
  const [liquidSearch,setLiquidSearch]=useState(false);
  useEffect(()=>{setLiquidSearch(new URLSearchParams(location.search).get("homeLayout")==="2")},[]);
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const [streamed, setStreamed] = useState(false);
  const homeMotion = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (homeMotion.current) homeMotion.current.dataset.searchMotion = state === "idle" ? "idle" : "active";
  }, [state]);
  useEffect(() => () => { homeMotion.current?.removeAttribute("data-search-motion"); }, []);
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [openOrigin, setOpenOrigin] = useState(v15Runtime.searchUI.origin);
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
    setSearchError(null);
    setState("idle");
    setQuery("");
    setStreamed(false);
    window.setTimeout(() => pill.current?.focus(), 0);
  }, []);

  const backToSearch = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSearchError(null);
    setStreamed(false);
    setState("open");
  }, []);

  useEffect(() => {
    if (state === "answer" || state === "thinking") {
      const back=root.current?.querySelector<HTMLButtonElement>(".ss-back");
      if(back){back.dataset.autoFocus="true";back.focus({preventScroll:true});}
    }
  }, [state]);

  useEffect(()=>{
    const keyboard=(event:KeyboardEvent)=>{if(event.key==="Tab")root.current?.querySelectorAll<HTMLElement>("[data-auto-focus]").forEach(node=>delete node.dataset.autoFocus)};
    window.addEventListener("keydown",keyboard,true);return()=>window.removeEventListener("keydown",keyboard,true);
  },[]);
  useEffect(()=>{
    const receive=(event:Event)=>{const kind=(event as CustomEvent).detail?.kind;if(state==="idle"||(kind!=="timeout"&&kind!=="connection"))return;timers.current.forEach(clearTimeout);timers.current=[];setSearchError(kind)};
    window.addEventListener("vinclub:search-error",receive);return()=>window.removeEventListener("vinclub:search-error",receive);
  },[state]);
  useEffect(() => {
    if (state === "idle") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (state === "answer" || state === "thinking" ? backToSearch() : close());
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, close, backToSearch]);

  useEffect(() => {
    if (state === "open") input.current?.focus({ preventScroll: true });
  }, [state]);

  /* One continuous morph (pill → droplet → field) in CSS; no hold on the droplet.
     Focus inside the tap itself: iOS only raises the keyboard for a focus made synchronously in a user gesture. */
  const summon = () => {
    const host = pill.current?.closest<HTMLElement>(".gold-phone");
    if (host) {
      homeMotion.current = host;
      host.dataset.searchMotion = "idle";
      // Commit the resting position before the portal moves search out of Home.
      void host.offsetHeight;
    }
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
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setSearchError(null);
    setQuery(text);
    setAsked(text);
    setStreamed(false);
    setState("thinking");
    later(v15Runtime.searchUI.responseDelay, () => setState("answer"));
  };

  const go = (target: Target, itemId?: string) => {
    close();
    if (docked) { onOpen(target === "dev" ? itemId === "points" || itemId === "employee" ? "member" : "offers" : target); return; }
    if (target === "wallet") window.dispatchEvent(new Event("vinclub:open-wallet"));
    else if (target === "dev") window.dispatchEvent(new Event("vinclub:dev-note"));
    else onOpen(target);
  };

  const q = fold(query);
  const results = q ? items.filter((i) => fold(`${i.label} ${i.keys}`).includes(q)) : [];
  const question = query.trim().length > 1 && looksLikeQuestion(query);
  const answer = useMemo(() => resolveAnswer(asked, tier), [asked, tier, resolveAnswer]);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(query);
  };
  const onDone = useCallback(() => setStreamed(true), []);

  const content = (
    <div ref={root} className={`ss-root ss-light${state !== "idle" ? " ss-dark" : ""}${docked?" ss-docked":""}`} data-state={state} style={{ zIndex: searchError ? 40 : undefined, ["--ss-base" as string]: `${openOrigin}px`, ["--ss-kb" as string]: `${state === "open" ? (touch ? nativeKb : SIM_KEYBOARD_HEIGHT) : 0}px` }}>
      <div className="ss-scrim" onClick={close} aria-hidden />

      {/* Suggestions / results above the field */}
      {state === "open" && (
        <div className="ss-panel" role="dialog" aria-modal="true" aria-label="Tìm kiếm hoặc hỏi">
          {!query && (
            <>
              <h2>Gợi ý</h2>
              <div className="ss-apps">
                {suggested.map((id) => {
                  const it = items.find((i) => i.id === id)!;
                  return (
                    <button key={id} type="button" className="ss-app" onClick={() => go(it.target,it.id)}>
                      <span className="ss-app-art">{it.art && <img src={it.art} alt="" />}</span>
                      <span>{it.label}</span>
                    </button>
                  );
                })}
              </div>
              <h2>Hỏi thử</h2>
              <div className="ss-prompts">
                {prompts.map((p) => (
                  <button key={p} type="button" className="ss-prompt" onClick={() => ask(p)}>
                    <span>{p}</span><ChevronRight size={v15Runtime.icon.sm} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </>
          )}
          {query && (
            <ul className="ss-results">
              <li>
                <button type="button" className="ss-row ss-row--ask" onClick={() => ask(query)}>
                  <Search size={v15Runtime.icon.navigation} aria-hidden="true" />
                  <span>
                    <strong>Hỏi VinClub</strong>
                    <small>“{query.trim()}”</small>
                  </span>
                  <ChevronRight size={v15Runtime.icon.md} aria-hidden />
                </button>
              </li>
              {!question &&
                results.map((it) => (
                  <li key={it.id}>
                    <button type="button" className="ss-row" onClick={() => go(it.target,it.id)}>
                      <span className="ss-row-art">{it.art ? <img src={it.art} alt="" /> : <Search size={v15Runtime.icon.sm} aria-hidden />}</span>
                      <span>
                        <strong>{it.label}</strong>
                        <small>{it.sub}</small>
                      </span>
                      <ChevronRight size={v15Runtime.icon.md} aria-hidden />
                    </button>
                  </li>
                ))}
              {!question && results.length === 0 && <li className="ss-empty">Không có mục nào khớp. Nhấn ↑ để hỏi VinClub.</li>}
            </ul>
          )}
        </div>
      )}

      {state === "open" && <button type="button" className="ss-outside-close" onClick={close} aria-label="Đóng tìm kiếm"><X size={v15Runtime.icon.lg} aria-hidden="true"/></button>}
      <span className="ss-idle-glow" aria-hidden="true"/>
      <span className="ss-hit" onClick={summon} aria-hidden />
      {/* The morphing shell: pill → droplet → field → thinking pill */}
      <div className="ss-shell">
        {state==="idle"&&rim}
        {state==="idle"&&liquidSearch&&<div className="ss-liquid-surface" aria-hidden="true"><LiquidGlass className="ss-liquid-search" {...v15Runtime.searchUI.liquidGlass} style={{position:"absolute",width:"100%",height:"100%",top:"50%",left:"50%"}}><span/></LiquidGlass></div>}
        <button ref={pill} type="button" className="ss-pill" onClick={summon} aria-label="Tìm kiếm hoặc hỏi" tabIndex={state === "idle" ? 0 : -1} aria-hidden={state !== "idle" || undefined}>
          <Search size={v15Runtime.searchUI.pillIcon} strokeWidth={v15Runtime.searchUI.pillStroke} aria-hidden />
          <span>{idleLabel}</span>
        </button>
        <span className="ss-droplet" aria-hidden>
          <Ribbon />
        </span>
        <form ref={form} className="ss-field" onSubmit={onSubmit} inert={state !== "open"}>
          <Search size={v15Runtime.icon.lg} strokeWidth={2} aria-hidden="true" />
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm hoặc hỏi"
            aria-label="Tìm kiếm hoặc hỏi VinClub"
            enterKeyHint="search"
            tabIndex={state === "open" ? 0 : -1}
          />
          <button type="submit" className="ss-send" aria-label="Hỏi" disabled={!query.trim()} tabIndex={state === "open" ? 0 : -1}>
            <ArrowUp size={v15Runtime.icon.md} strokeWidth={v15Runtime.searchUI.sendStroke} />
          </button>
        </form>

      </div>

      {!touch && (
        <SimKeyboard
          shown={state === "open"}
          suggestions={predictions(query,lexicon)}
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
      {!searchError && (state === "thinking" || state === "answer") && (
        <section className="ss-card" role="dialog" aria-modal="true" aria-labelledby="ss-question">
          <header>
            <button type="button" className="ss-close ss-back" onBlur={event=>delete event.currentTarget.dataset.autoFocus} onClick={backToSearch} aria-label="Quay lại tìm kiếm"><ArrowLeft size={v15Runtime.icon.md} aria-hidden="true" /></button>

            <button type="button" className="ss-close" onClick={close} aria-label="Đóng">
              <X size={v15Runtime.icon.md} strokeWidth={v15Runtime.searchUI.pillStroke} aria-hidden="true" />
            </button>
          </header>
          <h2 id="ss-question" className="ss-question">{asked}</h2>
          {state === "thinking" ? (
            <div className="ss-loading" role="status" aria-label="Đang xử lý yêu cầu">
              <SearchPrism running />
            </div>
          ) : (
            <div className="ss-answer-body" aria-live="polite">
              <Streaming text={answer.text} onDone={onDone} />
            </div>
          )}
          {state === "answer" && answer.action && (
            <button type="button" className="ss-action" data-show={streamed || undefined} onClick={() => go(answer.action!.target)} tabIndex={streamed ? 0 : -1}>
              {answer.action.label}
              <ChevronRight size={v15Runtime.icon.sm} aria-hidden />
            </button>
          )}

        </section>
      )}
      {searchError&&<Dialog open className="ss-error-dialog" title={searchError==="timeout"?"Chưa nhận được phản hồi":"Không thể kết nối"} description="Câu hỏi vẫn được giữ. Bạn có thể thử lại." primaryLabel="Thử lại" secondaryLabel="Quay lại" onClose={backToSearch} footerProps={{primaryProps:{onClick:()=>ask(asked||query)},secondaryProps:{onClick:backToSearch}}}/>}
    </div>
  );
  const anchor = typeof document !== "undefined" ? document.querySelector(".vk-phone [data-home-search-anchor]") : null;
  if(docked)return state==="idle"?content:createPortal(content,document.body);
  return state === "idle" && anchor ? createPortal(content, anchor) : content;
}
