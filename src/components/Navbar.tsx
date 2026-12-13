"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DATI_AGENZIA } from "@/data/agenzia";
import GTranslate from "./GTranslate";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Immobili", href: "/immobili" },
  { label: "Servizi", href: "/servizi" },
  { label: "Contatti", href: "/contatti" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Nasconde l'header pubblico quando si apre Sanity Studio
  if (pathname?.startsWith("/studio")) return null;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar Contatti */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>{DATI_AGENZIA.indirizzo}</span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a
              href={`tel:${DATI_AGENZIA.telefonoLink}`}
              className="hover:text-amber-400 transition-colors font-medium"
            >
              Tel. {DATI_AGENZIA.telefono}
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a
              href={`mailto:${DATI_AGENZIA.email}`}
              className="hover:text-amber-400 transition-colors"
            >
              {DATI_AGENZIA.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-slate-400 text-[11px] sm:text-xs text-center">
              {DATI_AGENZIA.orari}
            </span>
            <GTranslate />
          </div>
        </div>
      </div>

      {/* Navbar Principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-between items-center h-24 md:h-28">
          {/* Spaziatore invisibile su mobile per centrare perfettamente il logo */}
          <div className="w-10 md:hidden" aria-hidden="true" />

          {/* Logo (centrato su mobile, a sinistra su desktop) */}
          <Link
            href="/"
            className="flex items-center justify-center md:justify-start"
          >
            <Image
              src="/images/New_lino_2.webp"
              alt="Immobiliare Lino Spotorno"
              width={200}
              height={73}
              preload
              quality={65}
              sizes="200px"
              style={{ width: "auto" }}
              className="h-18 md:h-22 w-auto object-contain"
            />
          </Link>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isActive
                      ? "text-amber-600 border-b-2 border-amber-600 pb-1"
                      : "text-slate-700 hover:text-amber-600"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contatti#valutazione"
              className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors"
            >
              Valuta Immobile
            </Link>
          </nav>

          {/* Pulsante Hamburger Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Apri menu"
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-5 space-y-2 shadow-lg">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-semibold ${
                pathname === link.href
                  ? "bg-amber-50 text-amber-700"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contatti#valutazione"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-amber-600 text-white text-sm font-bold py-2.5 rounded-lg mt-2"
          >
            Valutazione Gratuita
          </Link>
        </div>
      )}
    </header>
  );
}
