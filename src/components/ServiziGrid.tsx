"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Servizio {
  id: string;
  titolo: string;
  excerpt: string;
  descrizioneCompleta: string[];
  iconPath: string;
}

const SERVIZI_DATA: Servizio[] = [
  {
    id: "compravendita",
    titolo: "Compravendita e Intermediazione",
    excerpt:
      "Supporto completo per vendite residenziali, commerciali e affitti estivi a Spotorno.",
    descrizioneCompleta: [
      "Siamo specializzati nella compravendita di immobili residenziali e commerciali. Vi affiancheremo e svolgeremo tutte le pratiche necessarie per ogni fase del processo.",
      "Se cercate una casa per trascorrerVi le vacanze a Spotorno disponiamo di appartamenti privati da 1 a 3 camere arredati e dotati di lavatrice, televisione e aria condizionata.",
    ],
    iconPath:
      "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    id: "ape",
    titolo: "Attestato Prestazione Energetica (APE)",
    excerpt:
      "Redazione tramite tecnici abilitati della certificazione energetica obbligatoria.",
    descrizioneCompleta: [
      "Collaboriamo con tecnici qualificati per la redazione dell’Attestato di Prestazione Energetica (APE), un documento essenziale che valuta le caratteristiche energetiche dell’immobile.",
    ],
    iconPath:
      "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    id: "valutazioni",
    titolo: "Valutazioni Immobiliari",
    excerpt:
      "Stime commerciali accurate per definire il reale valore di vendita o locazione.",
    descrizioneCompleta: [
      "Forniamo valutazioni precise e professionali del valore del vostro immobile, fondamentali per definire un prezzo competitivo sul mercato.",
    ],
    iconPath:
      "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    id: "locazioni",
    titolo: "Gestione Locazioni",
    excerpt:
      "Conformità impianti, pratiche CITRA/CIN/ISTAT, registrazione contratti e cedolare secca.",
    descrizioneCompleta: [
      "Offriamo un servizio completo per la gestione delle locazioni, inclusa la verifica di conformità degli impianti, l’esecuzione delle pratiche burocratiche (CITRA, CIN, ISTAT, Alloggiati web), la promozione degli annunci e la selezione degli inquilini.",
      "Gestiamo inoltre la predisposizione dei contratti di locazione e le incombenze fiscali come il calcolo e il versamento della cedolare secca.",
    ],
    iconPath:
      "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z",
  },
  {
    id: "pagamenti",
    titolo: "Pagamenti Personalizzati",
    excerpt:
      "Servizio POS in agenzia per pagamenti sicuri con carte di credito e bancomat.",
    descrizioneCompleta: [
      "Disponiamo di un servizio di pagamento POS in agenzia per consentirvi di effettuare versamenti con carte di credito o bancomat in modo comodo e sicuro.",
    ],
    iconPath:
      "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  },
  {
    id: "marketing",
    titolo: "Marketing Immobiliare",
    excerpt:
      "Strategie mirate e pubblicazione sui principali portali immobiliari online.",
    descrizioneCompleta: [
      "Sviluppiamo strategie di marketing mirate e ci occupiamo della promozione efficace degli immobili attraverso i principali canali e portali online per raggiungere il target ideale.",
    ],
    iconPath:
      "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z",
  },
  {
    id: "assistenza-legale",
    titolo: "Assistenza Legale",
    excerpt:
      "Supporto qualificato per gli aspetti giuridici di compravendite e locazioni.",
    descrizioneCompleta: [
      "Collaboriamo con professionisti legali per offrire consulenza e supporto su tutti gli aspetti giuridici legati alla compravendita e alla locazione immobiliare.",
    ],
    iconPath:
      "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3",
  },
  {
    id: "post-vendita",
    titolo: "Servizi Post Vendita",
    excerpt:
      "Affiancamento continuo anche dopo il rogito per qualsiasi necessità futura.",
    descrizioneCompleta: [
      "Il nostro impegno prosegue anche dopo il rogito notarile, fornendo assistenza continuativa per volture, pratiche e qualsiasi esigenza futura legata all’immobile.",
    ],
    iconPath:
      "M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    id: "fimaa",
    titolo: "Professionisti Certificati F.I.M.A.A.",
    excerpt:
      "Oltre trent’anni di esperienza con formazione continua e garanzia F.I.M.A.A.",
    descrizioneCompleta: [
      "Con oltre trent’anni di esperienza nel settore immobiliare, siamo associati F.I.M.A.A. (Federazione Italiana Mediatori Agenti d’Affari) con aggiornamento professionale costante per tutelare ogni cliente.",
    ],
    iconPath:
      "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
];
export default function ServiziGrid() {
  const [servizioSelezionato, setServizioSelezionato] =
    useState<Servizio | null>(null);

  useEffect(() => {
    if (!servizioSelezionato) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServizioSelezionato(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [servizioSelezionato]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVIZI_DATA.map((servizio) => (
          <button
            key={servizio.id}
            type="button"
            onClick={() => setServizioSelezionato(servizio)}
            className="text-left bg-white p-7 rounded-2xl border border-slate-200/80 transition-all duration-300 hover:border-amber-400 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between space-y-5 cursor-pointer group"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d={servizio.iconPath}
                  />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                {servizio.titolo}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {servizio.excerpt}
              </p>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 inline-flex items-center gap-1 pt-2">
              Leggi dettagli →
            </span>
          </button>
        ))}
      </div>

      {servizioSelezionato && (
        <div
          onClick={() => setServizioSelezionato(null)}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="servizio-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5 relative max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setServizioSelezionato(null)}
              aria-label="Chiudi finestra"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold cursor-pointer"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 pr-10">
              <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d={servizioSelezionato.iconPath}
                  />
                </svg>
              </div>
              <h3
                id="servizio-modal-title"
                className="text-xl font-bold text-slate-900 leading-snug"
              >
                {servizioSelezionato.titolo}
              </h3>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
              {servizioSelezionato.descrizioneCompleta.map(
                (paragrafo, index) => (
                  <p key={index}>{paragrafo}</p>
                ),
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-end">
              <button
                type="button"
                onClick={() => setServizioSelezionato(null)}
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Chiudi
              </button>
              <Link
                href="/contatti"
                onClick={() => setServizioSelezionato(null)}
                className="px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold text-center"
              >
                Richiedi informazioni
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
