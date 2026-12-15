import { CtaMaterial } from "../cta-material";
import "../cta-material.css";
import { MobileViewport } from "../mobile-viewport";
import "../mobile-viewport.css";
import { googleSansFlex } from "@vinclub/lib/brand-font";
import type { Metadata, Viewport } from "next";
import { InteractionFocus } from "@vsp/design-system/src/react-dom/interaction-focus";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "../native-surface-theme.css";
import "../dls-bridge.css"; // DLS tokens last: http://127.0.0.1:3314 (npm run dls:bridge)
import "../../packages/tokens/generated/tokens.css";
import "../../packages/tokens/generated/legacy-aliases.css";
import "../../packages/tokens/generated/color.css";
import "../../packages/tokens/generated/typography.css";
import "../../packages/tokens/generated/radius.css";
import "../../packages/tokens/generated/size.css";
import "../../packages/tokens/generated/shadow.css";
import "../../packages/tokens/generated/layout.css";
import "../../packages/tokens/generated/number.css";
import "../../packages/tokens/generated/motion.css";
import "../../packages/tokens/generated/exceptions.css";
import { SmoothCornersProvider } from "@vinclub/components/providers/smooth-corners-provider";

// Force SSR for all pages to avoid prerender errors on client-only pages
// (many pages use useSearchParams/localStorage and aren't safely static).
export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



/* Khóa zoom trên mobile: app giả lập native, không cho pinch/double-tap zoom. */
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: "cover" };

export const metadata: Metadata = {
  title: "VinClub",
  description: "VinClub · Hội viên Vingroup",
  manifest: "/manifest.webmanifest",
  icons: { apple: "/apple-touch-icon.png", icon: "/icon-192.png" },
  appleWebApp: { capable: true, title: "VinClub", statusBarStyle: "black-translucent" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      {process.env.NEXT_PUBLIC_FIGMA_CAPTURE === "1" && <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />}
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${googleSansFlex.variable} antialiased`}
      >
        {/* Huy 15/12 "loading premium hơn": gắn data-brand từ ?brand= trước lần vẽ đầu để màn chờ SDK GSM hiện ngay, không chớp nền tối */}
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var q=new URLSearchParams(location.search),b=q.get('brand');if(b)document.documentElement.setAttribute('data-brand',b);if(q.get('sdkLoading')==='0')document.documentElement.setAttribute('data-sdk-skip','')}catch(e){}})()" }} />
        <CtaMaterial />
        <MobileViewport />
        <SmoothCornersProvider />
        <InteractionFocus />
        {children}
      </body>
    </html>
  );
}
