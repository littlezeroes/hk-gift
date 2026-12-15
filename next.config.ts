import type { NextConfig } from "next";
import path from "node:path";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
const nextConfig: NextConfig = {
  // This app has its own lockfile while the handoff monorepo is being organized.
  turbopack: { root: process.cwd(), resolveAlias: { react: path.resolve(process.cwd(), "node_modules/react"), "react-dom": path.resolve(process.cwd(), "node_modules/react-dom") } },
  distDir: process.env.VSP_DIST_DIR ?? ".next",
  devIndicators: false,
  // Optional namespace for a dedicated live preview worker (assets and HMR use the same origin).
  assetPrefix: process.env.VSP_ASSET_PREFIX || undefined,
  serverExternalPackages: ["playwright-core"],
  typescript: { ignoreBuildErrors: true },
  reactStrictMode: false,
  // Review moves across many routes; avoid recompiling a page after a short detour.
  onDemandEntries: { maxInactiveAge: 30 * 60 * 1000, pagesBufferLength: 32 },
  /* Public link without "vinclub" in the path: /home serves Home V15 (visual-10, layout 2). */
  async rewrites() { return [{ source: "/home", destination: "/vinclub-home/visual-10" }]; },
};
export default function config(phase: string): NextConfig {
  const portFlag = process.argv.findIndex(arg => arg === "--port" || arg === "-p");
  const requestedPort = (portFlag >= 0 ? process.argv[portFlag + 1] : undefined) ?? process.env.PORT ?? "3000";
  const port = /^\d+$/.test(requestedPort) ? requestedPort : "3000";
  const singleDevPort = process.env.VCL_SINGLE_DEV_PORT;
  if (phase === PHASE_DEVELOPMENT_SERVER && singleDevPort && port !== singleDevPort) {
    throw new Error(`VCL is configured to use one dev source on port ${singleDevPort}. Use that source instead of starting another worker.`);
  }
  // Dev servers must never overwrite a production build or another port's chunks.
  // Dedicated capture workers can still choose their own directory explicitly.
  return {
    ...nextConfig,
    distDir: process.env.VSP_DIST_DIR ?? (phase === PHASE_DEVELOPMENT_SERVER ? `.next-dev-${port}` : ".next"),
  };
}
