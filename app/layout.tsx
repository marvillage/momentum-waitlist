import type { Metadata, Viewport } from "next";
import "./globals.css";

const TITLE = "Momentum — Stop Procrastinating. Start Building Momentum.";
const DESC = "Momentum is an AI-powered accountability platform that helps you stay consistent, focused, and moving toward your goals. Join the private beta waitlist.";

export const metadata: Metadata = {
  metadataBase: new URL("https://momentum.app"),
  title: TITLE,
  description: DESC,
  keywords: ["productivity", "accountability", "habit tracking", "focus", "AI coach", "goals", "Momentum"],
  openGraph: { title: TITLE, description: DESC, type: "website", siteName: "Momentum" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <div className="aurora" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
