import type { Metadata, Viewport } from "next";
export const metadata: Metadata = { title: "VinClub · Trang chủ cải tiến" };
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 5, userScalable: true, viewportFit: "cover" };
export default function Layout({ children }: { children: React.ReactNode }) { return children; }
