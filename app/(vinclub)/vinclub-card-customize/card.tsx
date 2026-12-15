"use client";

import type { CSSProperties, ReactNode } from "react";
import { ASSET, stickerById, type BorderStyle, type CardDesign, type LeafLayout, type Placement } from "./data";
import { TierArt, useTier } from "./tier";

/** Box of a placed sticker in card coordinates (centre-based, rotated about its centre). */
export function stickerBox(p: Placement): CSSProperties {
  const h = p.w * stickerById(p.stickerId).ratio;
  return { left: p.x - p.w / 2, top: p.y - h / 2, width: p.w, height: h, transform: `rotate(${p.rot}deg)` };
}

/** The tier's accent (gold on Vàng, prism light on Kim Cương); the member only chooses where it sits. */
function Accent({ layout }: { layout: LeafLayout }) {
  if (layout === "sheet")
    return (
      <span className="cc-gold cc-gold--sheet" aria-hidden>
        <TierArt size={108} />
      </span>
    );
  return <div className={`cc-gold cc-gold--${layout}`} aria-hidden />;
}

function Border({ style }: { style: BorderStyle }) {
  if (style === "none") return null;
  return <div className={`cc-border cc-border--${style}`} aria-hidden />;
}

type FrontProps = {
  design: CardDesign;
  /** Rendered inside the card's clip in place of the static sticker layer (used by the editor). */
  stickers?: ReactNode;
  className?: string;
};

/** VinClub tier card, front: the home tier panel's black glass, the member's stickers and nameplate. */
export function CardFront({ design, stickers, className = "" }: FrontProps) {
  const tier = useTier();
  return (
    <div className={`cc-card cc-card--front ${className}`} data-tier={tier.id} data-leaf={design.leaf}>
      <Accent layout={design.leaf} />
      <Border style={design.border} />
      <div className="cc-card-plate">
        <span className="cc-card-tier-art" aria-hidden>
          <TierArt size={40} />
        </span>
        <span className="cc-card-plate-text">
          <small>Hạng thành viên</small>
          <strong>{tier.name}</strong>
          <span className="cc-card-holder">{design.name}</span>
        </span>
      </div>
      <img className="cc-card-logo" src={`${ASSET}/vinclub-logo-gold.webp`} alt="VinClub" draggable={false} />
      <div className="cc-card-stickers">
        {stickers ??
          design.placed.map((p) => (
            <img key={p.uid} className="cc-sticker" src={stickerById(p.stickerId).src} alt="" draggable={false} style={stickerBox(p)} />
          ))}
      </div>
    </div>
  );
}

/** Card back: the same glass, the logo and the member number. */
export function CardBack({ className = "" }: { className?: string }) {
  const tier = useTier();
  return (
    <div className={`cc-card cc-card--back ${className}`} data-tier={tier.id}>
      <img className="cc-back-logo" src={`${ASSET}/vinclub-logo-gold.webp`} alt="VinClub" draggable={false} />
      <div className="cc-back-meta">
        <span>{tier.memberNo}</span>
        <span>
          {tier.name} · từ {tier.since}
        </span>
      </div>
    </div>
  );
}

/** A card scaled into a small option tile (accent and border pickers). */
export function MiniCard({ design }: { design: CardDesign }) {
  return (
    <span className="cc-mini" aria-hidden>
      <CardFront design={{ ...design, placed: [] }} />
    </span>
  );
}
