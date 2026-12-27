import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import IubendaScripts from "@/components/IubendaScripts";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: "Immobiliare Lino | Agenzia Immobiliare a Spotorno (SV)",
    template: "%s | Immobiliare Lino Spotorno",
  },
  description:
    "Dal 1986 vendite, affitti, case vacanze e valutazioni immobiliari gratuite a Spotorno, Noli, Bergeggi, Savona e in tutta la Riviera Ligure.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={jakarta.className}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        {/* Link accessibilità per saltare Top Bar e Menu */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-amber-700 focus:text-white focus:font-bold focus:px-4 focus:py-2.5 focus:rounded-lg focus:shadow-lg"
        >
          Vai al contenuto principale
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <IubendaScripts />
      </body>
    </html>
  );
}
