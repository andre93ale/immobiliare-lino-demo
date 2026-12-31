"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DATI_AGENZIA } from "@/data/agenzia";

const CITTA_LINKS = [
  "Spotorno",
  "Noli",
  "Bergeggi",
  "Savona",
  "Torre del Mare",
  "Vezzi Portio",
  "Vado Ligure",
];

export default function Footer() {
  const pathname = usePathname();

  // Nasconde il footer pubblico dentro Sanity Studio
  if (pathname?.startsWith("/studio")) return null;

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center md:text-left">
          {/* Colonna 1: Logo & FIMAA */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <Image
              src="/images/New_lino_5_white.webp"
              alt="Agenzia Immobiliare Lino"
              width={180}
              height={64}
              quality={75}
              style={{ width: "auto", height: "auto" }}
              className="h-14 w-auto object-contain"
            />
            <p className="text-sm text-slate-400 leading-relaxed">
              Esperienza, passione e affidabilità nel settore immobiliare a
              Spotorno e nella Riviera delle Palme dal 1986.
            </p>
            <div className="pt-2 flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-3">
              <Image
                src="/images/FIMAA.png"
                alt="Associato F.I.M.A.A."
                width={180}
                height={80}
                quality={75}
                style={{ width: "auto", height: "auto" }}
                className="p-1.5 rounded"
              />
              <span className="text-xs text-slate-400">
                Professionisti certificati F.I.M.A.A.
              </span>
            </div>
          </div>

          {/* Colonna 2: Contatti e Dati Legali */}
          <div className="space-y-2.5 text-sm">
            <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
              Contatti e Sede
            </h3>
            <p className="font-semibold text-white">Agenzia Immobiliare Lino</p>
            <p className="text-slate-400">di {DATI_AGENZIA.titolare}</p>
            <p>{DATI_AGENZIA.indirizzo}</p>
            <p>
              Tel:{" "}
              <a
                href={`tel:${DATI_AGENZIA.telefonoLink}`}
                className="hover:text-amber-400"
              >
                {DATI_AGENZIA.telefono}
              </a>
            </p>
            <p>
              Email:{" "}
              <a
                href={`mailto:${DATI_AGENZIA.email}`}
                className="hover:text-amber-400"
              >
                {DATI_AGENZIA.email}
              </a>
            </p>
            <p className="text-xs text-slate-400 break-all">
              PEC: {DATI_AGENZIA.pec}
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>
                P.IVA: {DATI_AGENZIA.piva} | C.F.: {DATI_AGENZIA.cf}
              </p>
              <p>Registro Imprese di Savona REA {DATI_AGENZIA.rea}</p>
            </div>
          </div>

          {/* Colonna 3: Cerca per Città */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
              Cerca per Città
            </h3>
            <ul className="space-y-2 text-sm">
              {CITTA_LINKS.map((citta) => (
                <li key={citta}>
                  <Link
                    href={`/immobili?citta=${encodeURIComponent(citta)}`}
                    className="hover:text-amber-400 transition-colors"
                  >
                    Immobili a {citta}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonna 4: Orari e Link Rapidi */}
          <div className="space-y-4 text-sm">
            <h3 className="text-white font-bold uppercase tracking-wider text-xs mb-4">
              Orari di Apertura
            </h3>
            <div className="bg-slate-800/70 p-4 rounded-lg border border-slate-700/60 space-y-1.5">
              <p className="text-white font-medium">{DATI_AGENZIA.orari}</p>
              <p className="text-amber-400 font-semibold text-xs uppercase">
                {DATI_AGENZIA.giornoChiusura}
              </p>
            </div>
            <div className="pt-2">
              <a
                href="https://immobiliare.it"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold text-slate-300 border border-slate-700 px-3 py-2 rounded hover:border-amber-500 hover:text-amber-400 transition-colors"
              >
                Siamo presenti su Immobiliare.it ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar Copyright */}
      <div className="border-t border-slate-800 bg-slate-950/60 py-5 px-4 text-xs text-slate-400 text-center sm:text-left">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            © {new Date().getFullYear()} AGENZIA IMMOBILIARE LINO — Tutti i
            diritti riservati.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-end items-center gap-4">
            <a
              href="https://iubenda.com"
              className="iubenda-nostyle no-brand iubenda-noiframe iubenda-embed hover:text-white transition-colors"
              title="Informativa Privacy"
            >
              Privacy Policy
            </a>
            <a
              href="https://iubenda.com"
              className="iubenda-nostyle no-brand iubenda-noiframe iubenda-embed hover:text-white transition-colors"
              title="Cookie Policy"
            >
              Cookie Policy
            </a>
            <button
              type="button"
              className="iubenda-cs-preferences-link hover:text-white transition-colors cursor-pointer"
            >
              Preferenze Cookie
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
