import type { Metadata } from "next";
import "@sitedock/brand/kit/meowpany.css";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "SiteDock — Client portal",
  description: "Check the status of your site, your subscription and your requests.",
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
