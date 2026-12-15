"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import { createContext, useContext } from "react";

/** Read-only component canvases render overlays in their own screen tree, without
 * document-level focus, scroll locking or portals. Normal app behavior is unchanged. */
export const ReadOnlyPreviewContext = createContext(false);
export const useReadOnlyPreview = () => useContext(ReadOnlyPreviewContext);
