"use client";

import { MeowpanyFooter } from "@sitedock/brand";
import { useI18n } from "@/lib/i18n";

/** The Meowpany footer, in the language the app is showing. */
export function SiteFooter() {
  const { locale } = useI18n();
  return <MeowpanyFooter locale={locale === "es" ? "es" : "en"} />;
}
