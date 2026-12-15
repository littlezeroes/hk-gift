"use client"

/* Moved (Phase 2 · step 0): HistoryFrame → registry/blocks/phone-frame/history-frame.tsx, HistoryStatusBar → registry/blocks/phone-frame/status-bar.tsx,
   HistoryAsset → registry/blocks/receipt/asset.tsx, history.module.css → registry/blocks/phone-frame/history.module.css.
   This path re-exports them (historyStyles = that CSS module) for existing callers. */
export { HistoryFrame } from "@registry/blocks/phone-frame/history-frame"
export { HistoryStatusBar } from "@registry/blocks/phone-frame/status-bar"
export { HistoryAsset } from "@registry/blocks/receipt/asset"
import css from "@registry/blocks/phone-frame/history.module.css"

export { css as historyStyles }
