import { DATI_AGENZIA } from "@/data/agenzia";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR).",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white min-h-screen pb-20">
      <section className="bg-slate-900 text-white py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-2">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
            Informativa Legale
          </span>
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            1. Titolare del Trattamento
          </h2>
          <p>
            Il Titolare del trattamento dei dati personali raccolti tramite
            questo sito web è{" "}
            <strong className="text-slate-900">
              Agenzia Immobiliare Lino di {DATI_AGENZIA.titolare}
            </strong>
            , con sede legale in {DATI_AGENZIA.indirizzo}, P.IVA{" "}
            {DATI_AGENZIA.piva}, C.F. {DATI_AGENZIA.cf}, Email:{" "}
            <a
              href={`mailto:${DATI_AGENZIA.email}`}
              className="text-amber-700 underline"
            >
              {DATI_AGENZIA.email}
            </a>
            , PEC: {DATI_AGENZIA.pec}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            2. Tipologia di Dati Raccolti e Finalità
          </h2>
          <p>
            I dati personali forniti volontariamente dall&apos;utente mediante
            la compilazione dei moduli di contatto o di richiesta valutazione
            immobiliare (nome, cognome, indirizzo email, recapito telefonico ed
            eventuali dettagli sull&apos;immobile) sono trattati esclusivamente
            per:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              rispondere alle richieste di informazioni sugli immobili in
              vendita o in locazione;
            </li>
            <li>
              fissare appuntamenti, visite in loco o sopralluoghi per stime
              immobiliari;
            </li>
            <li>
              adempiere agli obblighi precontrattuali, contrattuali e di legge
              previsti per l&apos;attività di mediazione immobiliare.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            3. Base Giuridica e Modalità del Trattamento
          </h2>
          <p>
            Il trattamento avviene nel rispetto del Regolamento (UE) 2016/679
            (GDPR) mediante strumenti informatici e telematici con misure di
            sicurezza idonee a garantire la riservatezza e l&apos;integrità dei
            dati. Il conferimento dei dati nei moduli è facoltativo, ma
            necessario per dare seguito alla richiesta.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            4. Conservazione e Comunicazione dei Dati
          </h2>
          <p>
            I dati personali sono conservati per il tempo strettamente
            necessario a gestire la richiesta dell&apos;interessato e, in caso
            di instaurazione di un rapporto professionale, per la durata
            prevista dagli obblighi civilistici e fiscali. I dati non vengono
            diffusi né ceduti a terzi per finalità commerciali.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900">
            5. Diritti dell&apos;Interessato
          </h2>
          <p>
            Ai sensi degli artt. 15–22 del GDPR, l&apos;utente può in qualsiasi
            momento richiedere l&apos;accesso, la rettifica, la cancellazione o
            la limitazione del trattamento dei propri dati inviando una
            comunicazione all&apos;indirizzo{" "}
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
