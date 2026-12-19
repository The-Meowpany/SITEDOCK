import type { Metadata } from "next";
import "@sitedock/brand/kit/meowpany.css";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "SiteDock — Developer console",
  description: "Your portfolio of sites as a recurring business: MRR, subscriptions and clients.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <div className="app-main">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
