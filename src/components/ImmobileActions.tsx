"use client";

import { useState } from "react";
import { DATI_AGENZIA } from "@/data/agenzia";

export default function ImmobileActions({
  titolo,
  whatsappUrl,
}: {
  titolo: string;
  whatsappUrl: string;
}) {
  const [copiato, setCopiato] = useState(false);

  const handleCondividi = async () => {
    const urlCorrente = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${titolo} | ${DATI_AGENZIA.nome}`,
          url: urlCorrente,
        });
        return;
      } catch {
        // L'utente ha annullato la condivisione nativa
      }
    }

    await navigator.clipboard.writeText(urlCorrente);
    setCopiato(true);
    setTimeout(() => setCopiato(false), 2500);
  };

  return (
    <>
      {/* Pulsanti Condividi e Stampa (nascosti durante la stampa) */}
      <div className="flex flex-wrap items-center gap-2.5 print:hidden">
        <button
          type="button"
          onClick={handleCondividi}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4 text-amber-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          {copiato ? "Link copiato!" : "Condividi"}
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
        >
          <svg
            className="w-4 h-4 text-slate-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
          Stampa scheda
        </button>
      </div>

      {/* Barra Contatti Fissa in basso solo su Mobile / Tablet */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xs border-t border-slate-200 px-4 py-3 shadow-lg print:hidden">
        <div className="max-w-lg mx-auto grid grid-cols-2 gap-3">
          <a
            href={`tel:${DATI_AGENZIA.telefonoLink}`}
            className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            Chiama Ora
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
