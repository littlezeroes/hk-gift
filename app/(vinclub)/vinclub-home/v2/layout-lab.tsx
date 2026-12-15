"use client";
/* Layout lab: composes the real Home blocks from a JSON genome so a script can evolve layouts.
   Genome arrives through window event "vinclub:layout" (detail = spec) or ?layout=<json>. IA (tabs, destinations) unchanged. */
import { useEffect, useState, type ReactNode } from "react";
import { VinPayHeaderBackdrop } from "./vinpay-header-backdrop";
import { MemberArea } from "./december/member-area";
import { TierCard, BalanceCard, UtilitiesPanel, MemberBenefitsPanel, GroupNews } from "./december/home-content-tabs";
import { FlashSaleSection } from "./december/flash-sale";
import { ForYouOffers, VPointExplainer, DailyGame, BillCard } from "./december/persona-home";
import { ExperienceRail } from "./events";
import "./layout-lab.css";
import { OptionBlock } from "./option-blocks";

export type BlockType = "tier" | "balance" | "rail" | "offers" | "utilities" | "benefits" | "flash" | "news" | "vpoint" | "game" | "bill" | "heading" | (string & {});
export type Block = { type: BlockType; variant?: string; title?: string };
export type LayoutSpec = { id: string; name?: string; tier?: "big" | "strip" | "type" | "none"; sheet?: "tuck" | "flat"; search?: boolean; rail?: "today" | "poster"; top: Block[]; body: Block[]; concept?: string };

export const DEFAULT_SPEC: LayoutSpec = { id: "current", tier: "big", sheet: "tuck", search: true, rail: "today", top: [{ type: "tier" }], body: [{ type: "rail" }] };

function BlockView({ b, tier, onMember }: { b: Block; tier: string; onMember?: () => void }) {
  switch (b.type) {
    case "tier": return <TierCard tier={tier} onMember={onMember} />;
    case "balance": return <BalanceCard />;
    case "rail": return <section className="pt-[24px] pb-[12px]" aria-label="Sự kiện dành cho bạn">{b.title && <div className="vl-home-head px-[22px] pb-[12px]"><h2 className="vl-home-h2">{b.title}</h2></div>}<ExperienceRail /></section>;
    case "offers": return <ForYouOffers />;
    case "utilities": return <UtilitiesPanel />;
    case "benefits": return <MemberBenefitsPanel tier={tier} />;
    case "flash": return <FlashSaleSection />;
    case "news": return <GroupNews />;
    case "vpoint": return <VPointExplainer />;
    case "game": return <DailyGame kind={b.variant === "scratch" ? 2 : 1} />;
    case "bill": return <BillCard />;
    case "heading": return <div className="vl-home-head px-[22px] pt-[24px] pb-[12px]"><h2 className="vl-home-h2">{b.title}</h2></div>;
    default: return <OptionBlock type={b.type} tier={tier} />;
  }
}

export function LayoutLab({ tier, onMember, initial }: { tier: string; onMember?: () => void; initial?: LayoutSpec }) {
  const [spec, setSpec] = useState<LayoutSpec>(initial ?? DEFAULT_SPEC);
  useEffect(() => { const on = (e: Event) => setSpec((e as CustomEvent).detail as LayoutSpec); window.addEventListener("vinclub:layout", on); return () => window.removeEventListener("vinclub:layout", on); }, []);
  useEffect(() => {
    const m = document.querySelector("main"); if (!m) return;
    m.setAttribute("data-layout", spec.id); m.setAttribute("data-tier-variant", spec.tier ?? "big"); m.setAttribute("data-cs", spec.sheet === "flat" || !(spec.top.some(b => b.type === "tier") && spec.top.length === 1 && (spec.tier ?? "big") === "big") ? "1" : "0");
    m.setAttribute("data-search", spec.search === false ? "off" : "on"); m.setAttribute("data-cr", spec.rail === "poster" ? "1" : "0");
    for (const part of (spec.concept ?? "").split("-").filter(Boolean)) m.setAttribute(`data-c${part[0]}`, part.slice(1));
    if (spec.tier === "type") m.setAttribute("data-cc", "2"); else if (spec.tier === "strip") m.setAttribute("data-cc", "5"); else if (!spec.concept?.includes("c")) m.removeAttribute("data-cc");
    return () => { ["data-layout", "data-tier-variant", "data-search"].forEach(a => m.removeAttribute(a)); };
  }, [spec]);
  const top = spec.top.filter(b => !(b.type === "tier" && spec.tier === "none"));
  const wrap = (b: Block, i: number) => <div key={`${b.type}-${i}`} className="ll-block" data-block={b.type} data-variant={b.variant}><BlockView b={b} tier={tier} onMember={onMember} /></div>;
  return <div className="vr-stack ll-stack" data-home-content="vinclub" data-enhanced="true" data-asset-layout="2" data-layout={spec.id}>
    <VinPayHeaderBackdrop />
    <MemberArea layout={2} tier={tier} onMember={onMember} accountOnly />
    <div className="vl-balance-top px-[22px] ll-top" data-count={top.length}>{top.map(wrap)}</div>
    <div className="vl-tab-surface vl-home-sections"><div className="vr-sheet ll-body">{spec.body.map(wrap)}</div></div>
  </div>;
}
