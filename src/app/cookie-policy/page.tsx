import { DATI_AGENZIA } from "@/data/agenzia";

export const metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sull’utilizzo dei cookie tecnici e di funzionalità sul sito di Immobiliare Lino.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      <section className="bg-slate-900 text-white py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-2">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
            Informativa Legale
          </span>
          <h1 className="text-3xl font-bold">Cookie Policy</h1>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            1. Cosa sono i Cookie
          </h2>
          <p>
            I cookie sono piccoli file di testo che i siti visitati inviano al
            browser dell&apos;utente, dove vengono memorizzati per essere poi
            ritrasmessi agli stessi siti alla visita successiva.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            2. Cookie Utilizzati da Questo Sito
          </h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-slate-900">
                Cookie tecnici e di sessione:
              </strong>{" "}
              strettamente necessari al corretto funzionamento del sito, alla
              navigazione tra le pagine e alla gestione dell&apos;area
              redazionale interna.
            </li>
            <li>
              <strong className="text-slate-900">
                Cookie di preferenza linguistica (GTranslate):
              </strong>{" "}
              utilizzati esclusivamente quando l&apos;utente seleziona una
              lingua diversa dall&apos;italiano dal menu in alto (cookie{" "}
              <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
                googtrans
              </code>
              ) per mantenere la traduzione durante la navigazione.
            </li>
            <li>
              <strong className="text-slate-900">
                Servizi di terze parti (Mappe):
              </strong>{" "}
              nella pagina Contatti è presente una mappa integrata tramite
              Google Maps; l&apos;interazione con la mappa può comportare
              l&apos;impostazione di cookie da parte di Google secondo le
              rispettive informative.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            3. Gestione dei Cookie tramite Browser
          </h2>
          <p>
            L&apos;utente può gestire, limitare o disabilitare i cookie
            direttamente dalle impostazioni del proprio browser (Chrome,
            Firefox, Safari, Edge) in qualsiasi momento. Per ulteriori
            informazioni è possibile contattare il Titolare all&apos;indirizzo{" "}
            <a
              href={`mailto:${DATI_AGENZIA.email}`}
              className="text-amber-700 underline"
            >
              {DATI_AGENZIA.email}
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
