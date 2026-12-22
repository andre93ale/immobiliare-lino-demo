import Image from "next/image";
import Link from "next/link";
import { getImmobiliInEvidenza } from "@/sanity/lib/queries";
import { DATI_AGENZIA } from "@/data/agenzia";
import SearchBar from "@/components/SearchBar";
import ProposteInEvidenza from "@/components/ProposteInEvidenza";
import ValutazioneForm from "@/components/ValutazioneForm";

export default async function HomePage() {
  const immobili = await getImmobiliInEvidenza();

  return (
    <div>
      {/* 1. HERO CON MOTORE DI RICERCA */}
      <section className="relative min-h-140 flex items-center justify-center py-20 px-4 overflow-hidden">
        <Image
          src="/images/bergeggi-hd.webp"
          alt="Vista mare sulla Riviera Ligure"
          fill
          preload
          fetchPriority="high"
          quality={50}
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/60" />

        <div className="relative z-10 w-full max-w-6xl mx-auto text-center space-y-6">
          <span className="inline-block bg-amber-600/90 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Spotorno • Riviera delle Palme
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Trova la tua casa ideale sulla costa ligure
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-3xl mx-auto">
            Soluzioni residenziali e turistiche selezionate con cura tra borghi
            storici e spiagge.
          </p>

          <div className="pt-4 text-left">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* 2. CHI SIAMO (DAL 1986) */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/LINOFOTO06.webp"
              alt="Sede Immobiliare Lino Spotorno"
              fill
              quality={60}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">
              Chi Siamo
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              Competenza tecnica e radicamento sul territorio dal 1986
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Fondata da Nicolino Ferrando dopo una lunga esperienza diretta nel
              settore delle costruzioni civili, l&apos;agenzia mette a
              disposizione dei clienti una conoscenza approfondita degli edifici
              e del mercato locale.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Oggi lo studio accompagna acquirenti e proprietari in ogni fase
              della compravendita e della locazione, garantendo trasparenza,
              verifiche tecniche accurate e assistenza completa fino al rogito.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                href="/chi-siamo"
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-lg text-sm transition-colors"
              >
                Scopri la nostra storia
              </Link>
              <a
                href="https://www.immobiliare.it/agenzie-immobiliari/387378/agenzia-lino-spotorno/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-amber-700 hover:text-amber-800 border border-amber-200 bg-amber-50 px-4 py-3 rounded-lg"
              >
                Annunci attivi su Immobiliare.it ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LE NOSTRE PROPOSTE IN EVIDENZA */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">
              In Evidenza
            </span>
            <h2 className="text-3xl font-bold text-slate-900">
              Le Nostre Proposte
            </h2>
            <p className="text-slate-600 text-sm">
              Seleziona la località per filtrare rapidamente le ultime
              opportunità disponibili.
            </p>
          </div>

          <ProposteInEvidenza immobili={immobili} />
        </div>
      </section>

      {/* 4. I TRE PILASTRI DEI SERVIZI */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              titolo: "Acquista una casa",
              testo:
                "Ti guidiamo nella ricerca della tua residenza o casa vacanze in Liguria con consulenza tecnica e finanziaria.",
              link: "/immobili?contratto=vendita",
            },
            {
              titolo: "Vendi il tuo immobile",
              testo:
                "Valorizziamo la tua proprietà con stime reali di mercato e promozione mirata sui principali portali nazionali.",
              link: "#valutazione",
            },
            {
              titolo: "Soluzioni Immobiliari",
              testo:
                "Gestione affitti estivi e annuali, registrazione contratti, visure catastali e supporto notarile completo.",
              link: "/servizi",
            },
          ].map((box) => (
            <div
              key={box.titolo}
              className="p-8 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-slate-900">
                  {box.titolo}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {box.testo}
                </p>
              </div>
              <Link
                href={box.link}
                className="text-sm font-bold text-amber-600 hover:text-amber-700 inline-flex items-center gap-1"
              >
                Maggiori informazioni →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BANNER CALL TO ACTION */}
      <section className="py-16 px-4 bg-amber-600 text-white text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Cerchi una soluzione su misura tra Spotorno, Noli e Bergeggi?
          </h2>
          <p className="text-amber-50 text-sm sm:text-base">
            Contatta direttamente il nostro ufficio per ricevere proposte
            riservate e aggiornamenti sulle nuove acquisizioni.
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

      {/* 6. VALUTAZIONE GRATUITA */}
      <section id="valutazione" className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-5">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest">
              Stima Professionale
            </span>
            <h2 className="text-3xl font-bold text-slate-900">
              Richiedi una valutazione gratuita del tuo immobile
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Effettuiamo sopralluoghi e valutazioni commerciali riservate a
              Spotorno e nei comuni limitrofi, basate su dati reali di
              compravendita.
            </p>
            <div className="bg-white p-6 rounded-xl border border-slate-200/80 space-y-3 text-sm">
              <p className="font-bold text-slate-900">
                Contatti diretti segreteria:
              </p>
              <p className="text-slate-600">
                Telefono: {DATI_AGENZIA.telefono}
              </p>
              <p className="text-slate-600">Email: {DATI_AGENZIA.email}</p>
              <p className="text-xs text-slate-500 pt-1">
                {DATI_AGENZIA.orari}
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100">
            <ValutazioneForm />
          </div>
        </div>
      </section>
    </div>
  );
}
