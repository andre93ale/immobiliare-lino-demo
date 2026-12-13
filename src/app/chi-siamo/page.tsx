import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Chi Siamo | Esperienza e Affidabilità dal 1986",
  description:
    "La storia di Immobiliare Lino a Spotorno: dalla carriera nell’edilizia di Nicolino Ferrando alla gestione familiare con Mariacristina e Mariateresa.",
};

export default function ChiSiamoPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Banner Superiore */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
            La Nostra Storia
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">
            Esperienza e affidabilità dal 1986
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Punto di riferimento per compravendite e locazioni a Spotorno e
            nella Riviera delle Palme.
          </p>
        </div>
      </section>

      {/* 2. Storia dell'Agenzia (Layout pulito senza card né bordi) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">
            Chi Siamo
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Due generazioni al servizio del cliente
          </h2>
        </div>

        {/* Immagine panoramica superiore */}
        <div className="relative h-64 sm:h-104 w-full rounded-xl overflow-hidden">
          <Image
            src="/images/LINOheader.webp"
            alt="Territorio di Spotorno e Riviera Ligure"
            fill
            quality={75}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        {/* Blocco Storia + Seconda Immagine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-4">
          <div className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed text-base">
            <p>
              Lo studio prende vita dall&apos;iniziativa di Nicolino Ferrando,
              conosciuto da tutti come “Lino”. Dopo anni di lavoro diretto nel
              campo delle costruzioni private, periodo in cui ha realizzato e
              venduto numerosi edifici residenziali, decide di dedicarsi a tempo
              pieno all&apos;intermediazione immobiliare, portando con sé una
              solida preparazione tecnica.
            </p>
            <p>
              Oggi questa tradizione familiare continua con le figlie
              Mariacristina e Mariateresa, che gestiscono l&apos;ufficio con la
              stessa dedizione e competenza. Un team di due generazioni capace
              di leggere con precisione il mercato della zona e stimare con
              accuratezza ogni tipologia di proprietà.
            </p>
            <p>
              Seguiamo compravendite e locazioni di appartamenti, monolocali,
              ville, terreni e cessioni di attività commerciali, affiancando il
              cliente con trasparenza in ogni fase dell&apos;investimento a
              Spotorno e nei comuni vicini.
            </p>
          </div>

          <div className="lg:col-span-5 relative h-80 sm:h-96 rounded-xl overflow-hidden">
            <Image
              src="/images/LINOFOTO06.webp"
              alt="Sede Immobiliare Lino nel centro storico di Spotorno"
              fill
              quality={75}
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Blocco Affidaci il tuo immobile */}
        <div className="pt-8 border-t border-slate-100 space-y-4 text-slate-600 leading-relaxed text-base">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Hai un immobile da vendere o affittare? Affidalo a noi
          </h3>
          <p>
            Conosciamo a fondo i valori reali del territorio e le richieste di
            chi cerca casa al mare o prima residenza. Grazie a quasi
            quarant&apos;anni di attività, a una rete consolidata di contatti e
            a una promozione mirata, valorizziamo ogni proprietà per individuare
            l&apos;acquirente ideale in tempi rapidi.
          </p>
          <p>
            Ti aspettiamo nel nostro ufficio nel centro storico di Spotorno in
            Via Mazzini 58: ogni incarico viene seguito con riservatezza e cura
            fino alla conclusione della trattativa.
          </p>
        </div>
      </section>

      {/* 3. Servizi Principali (Sezione pulita con icone responsive) */}
      <section className="bg-slate-50 py-16 px-4 border-t border-slate-100">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="max-w-3xl mx-auto md:mx-0 text-center md:text-left space-y-3">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">
              Servizi
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              La soddisfazione del cliente al primo posto
            </h2>
            <p className="text-slate-600 text-base">
              Offriamo un&apos;assistenza completa per rispondere a ogni
              necessità in ambito immobiliare:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Colonna 1: Compravendita */}
            <div className="p-8 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-lg hover:border-amber-300 transition-all duration-300 space-y-4 text-center md:text-left group">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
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
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors duration-300 leading-snug">
                  Compravendita e Locazioni Turistiche
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gestiamo compravendite residenziali e commerciali curando
                verifiche urbanistiche, catastali e ogni adempimento
                burocratico. Per le vacanze a Spotorno disponiamo di
                appartamenti privati dal monolocale al trilocale attrezzati con
                lavatrice, TV e climatizzazione.
              </p>
            </div>

            {/* Colonna 2: APE */}
            <div className="p-8 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-lg hover:border-amber-300 transition-all duration-300 space-y-4 text-center md:text-left group">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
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
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors duration-300 leading-snug">
                  Attestato di Prestazione Energetica (APE)
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Collaboriamo con tecnici abilitati per la redazione
                dell&apos;APE, certificazione obbligatoria per legge in caso di
                vendita o affitto che attesta i consumi e la classe energetica
                dell&apos;edificio.
              </p>
            </div>

            {/* Colonna 3: Valutazioni */}
            <div className="p-8 rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-lg hover:border-amber-300 transition-all duration-300 space-y-4 text-center md:text-left group">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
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
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors duration-300 leading-snug">
                  Valutazioni Immobiliari
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Eseguiamo stime professionali basate sull&apos;analisi
                comparativa del mercato locale per individuare il corretto
                valore di vendita o il canone di locazione più adeguato.
              </p>
            </div>
          </div>

          <div className="text-center md:text-left">
            <Link
              href="/servizi"
              className="inline-block text-sm font-bold text-amber-600 hover:text-amber-700 border-b-2 border-amber-600 pb-1 transition-colors"
            >
              Scopri tutti i servizi offerti →
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Call to Action Finale */}
      <section className="bg-amber-600 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Non perdere l&apos;opportunità di trovare la tua casa ideale
          </h2>
          <p className="text-amber-50 text-sm sm:text-base">
            Inizia la tua ricerca con il supporto di chi conosce ogni angolo di
            Spotorno e della Riviera Ligure.
          </p>
          <div className="pt-2">
            <Link
              href="/contatti"
              className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-lg text-sm uppercase tracking-wider transition-colors"
            >
              Contattaci Subito
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
