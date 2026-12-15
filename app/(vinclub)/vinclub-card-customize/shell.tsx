"use client";

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useEffect, useState } from "react";
import { ClubButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { CardCustomizeFlow, SCREENS } from "./flow";
import { DEFAULT_TIER, TIERS, isTierId, type TierId } from "./data";
import { TierProvider } from "./tier";

type Screen = (typeof SCREENS)[number]["id"];

export function CardCustomizeShell() {
  const [screen, setScreen] = useState<Screen>("earned");
  const [run, setRun] = useState(0);
  const [tier, setTier] = useState<TierId>(DEFAULT_TIER);

  /* ?tier=vang | kim-cuong, so the tier can be picked on a phone, where the panel is hidden. */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tier");
    if (isTierId(q)) setTier(q);
  }, []);

  const pickTier = (id: TierId) => {
    setTier(id);
    setRun((r) => r + 1);
    const url = new URL(window.location.href);
    if (id === DEFAULT_TIER) url.searchParams.delete("tier");
    else url.searchParams.set("tier", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <aside className="cc-controls" aria-label="Điều hướng bản mẫu">
        <h2>Tuỳ chỉnh thẻ</h2>
        <p>Nhãn dán, ánh sáng, tên và viền. Chất liệu thẻ theo hạng, không đổi được.</p>
        <div role="group" aria-label="Hạng thẻ">
          <span className="cc-controls-label">Hạng thẻ</span>
          <div className="cc-controls-row">
            {(Object.keys(TIERS) as TierId[]).map((id) => (
              <Button key={id} size="32" variant={tier === id ? "primary" : "secondary"} aria-pressed={tier === id} onClick={() => pickTier(id)}>
                {TIERS[id].name}
              </Button>
            ))}
          </div>
        </div>
        <div role="group" aria-label="Màn hình">
          <span className="cc-controls-label">Màn hình</span>
          {SCREENS.map((s) => (
            <Button
              key={s.id}
              size="32"
              variant={screen === s.id ? "primary" : "secondary"}
              aria-pressed={screen === s.id}
              className="justify-start"
              onClick={() => setScreen(s.id)}
            >
              {s.label}
            </Button>
          ))}
        </div>
        <Button
          variant="secondary"
          onClick={() => {
            setRun((r) => r + 1);
            setScreen("earned");
          }}
        >
          Chạy lại từ đầu
        </Button>
        <small>Luồng và nhãn: lacquer-visual-explore_pre-move.pen → Flow · Sticker card (Q6nwg). Giao diện theo /home. Trên điện thoại: ?tier=vang</small>
      </aside>
      <DeviceFrameSurface profile="compact-frame" className="cc-phone">
        <TierProvider value={TIERS[tier]}>
          <CardCustomizeFlow key={`${tier}-${run}`} screen={screen} onScreen={setScreen} />
        </TierProvider>
      </DeviceFrameSurface>
    </>
  );
}
