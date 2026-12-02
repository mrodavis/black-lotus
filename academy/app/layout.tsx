import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LangProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://academy.theblacklotusfoundation.org"),
  title: {
    default: "Black Lotus Academy | Learn a trade. Earn a living.",
    template: "%s | Black Lotus Academy",
  },
  description:
    "Free online lessons in the skilled trades, job-site safety and job readiness from the Black Lotus Foundation. Construction Core, OSHA 30 prep, Career Readiness and more.",
  openGraph: {
    title: "Black Lotus Academy",
    description: "Learn a trade. Earn a living. Free online lessons from the Black Lotus Foundation.",
    images: ["https://www.theblacklotusfoundation.org/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A090C",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LangProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
