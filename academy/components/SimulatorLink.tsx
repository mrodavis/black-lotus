"use client";

import { useLang } from "@/lib/i18n";

/**
 * A link into the Workspace Simulator that opens its screens in the language
 * the visitor is reading the Academy in (the simulator honors ?lang=).
 */
export default function SimulatorLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { lang } = useLang();
  const url = `${href}${href.includes("?") ? "&" : "?"}lang=${lang}`;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
