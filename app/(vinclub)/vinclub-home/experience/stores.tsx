"use client";

/* Tất cả gian hàng — mở từ "Xem tất cả" của Gian hàng trên Hub (user 2026-11-12). Mỗi nhóm STORE_GROUPS (tên nhóm của PO) là một section, lưới 4 cột như Tiện ích. */
import { STORE_GROUPS } from "../events";
import { Screen, Section, Tile } from "./ui";
import "./flow.css";
import "./hub.css";

export function StoresScreen({ onBack, onStore, onSoon }: { onBack: () => void; onStore: (id: string) => void; onSoon: () => void }) {
  return <Screen title="Gian hàng" onBack={onBack} inline>
    <div className="xh xh-light xh-stores-all">
      {STORE_GROUPS.map(group => <Section key={group.id} title={group.name}>
        <div className="xh-grid px-[22px]">{group.items.map(item => { const soon = item.soon || group.soon; return <Tile key={item.id} icon={item.icon} label={item.label} sticker={soon ? "Sắp có" : undefined} onPress={soon ? onSoon : () => onStore(item.id)} />; })}</div>
      </Section>)}
    </div>
  </Screen>;
}
