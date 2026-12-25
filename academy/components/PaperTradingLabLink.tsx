"use client";

import { T, useLang } from "@/lib/i18n";
import { PAPER_TRADING_LAB_URL } from "@/lib/paper-trading";

/**
 * Passes Spanish along in the address, because a visitor who came by a
 * ?lang=es link is reading Spanish without a saved choice for the lab to find.
 */
export function PaperTradingLabLink({ className }: { className?: string }) {
  const { lang } = useLang();
  return (
    <a href={PAPER_TRADING_LAB_URL + (lang === "es" ? "?lang=es" : "")} className={className}>
      <T en="Open the lab" es="Abrir el laboratorio" />
    </a>
  );
}
