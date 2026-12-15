"use client"

/* Pattern "empty" — icon trắng giữa màn, hai dòng chữ, thẻ bộ lọc dưới. */

import { Card, Frame, Indicator, Nav, Pill, StatusBar, Stack } from "../kit"

/* 38b6c540 · Nothing spent during this time */
export function EmptyNothingSpent() {
  return <Frame>
    <StatusBar />
    <Nav />
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "var(--uit-space-grid-96)" }}>
      <svg width="44" height="30" viewBox="0 0 44 30" fill="var(--rev-fg)" aria-hidden><circle cx="11" cy="19" r="10"/><circle cx="33" cy="19" r="10"/><rect x="7" y="0" width="8" height="12" rx="3"/><rect x="29" y="0" width="8" height="12" rx="3"/><rect x="18" y="14" width="8" height="5" rx="2.5"/></svg>
      <p className="rev-row-title" style={{ marginTop: "var(--uit-space-grid-28)", fontSize: "var(--uit-type-size-19)", fontWeight: "var(--uit-type-weight-600)" }}>Nothing spent during this time</p>
      <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-8)" }}>Make your first payment</p>
    </div>
    <Stack style={{ marginTop: "var(--uit-space-grid-28)" }}>
      <Card>
        <div className="rev-row">
          <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
            <span className="rev-row-title">Custom period</span>
            <span className="rev-sub">1 – 8 Apr</span>
          </span>
          <Pill sm>Clear</Pill>
        </div>
      </Card>
    </Stack>
    <div style={{ flex: 1 }} />
    <Indicator />
  </Frame>
}
