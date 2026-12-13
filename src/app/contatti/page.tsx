import { DATI_AGENZIA } from "@/data/agenzia";
import ValutazioneForm from "@/components/ValutazioneForm";

export const metadata = {
  title: "Contatti e Dove Siamo",
  description:
    "Contatta Agenzia Immobiliare Lino a Spotorno (SV) in Via Mazzini 58. Orari, telefono, email e richiesta valutazione.",
};

export default function ContattiPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Intestazione */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
            Siamo a Spotorno
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">Contattaci</h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Vieni a trovarci in ufficio oppure scrivici per fissare un
            appuntamento o richiedere una stima gratuita.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-12">
        {/* Schede Recapiti + Modulo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-5">
              <h2 className="text-xl font-bold text-slate-900">
                Recapiti Agenzia
              </h2>
              <div className="space-y-3 text-sm text-slate-600">
                <p>
                  <strong className="text-slate-900 block">
                    Sede Operativa:
                  </strong>
                  {DATI_AGENZIA.indirizzo}
                </p>
                <p>
                  <strong className="text-slate-900 block">
                    Telefono fisso:
                  </strong>
                  <a
                    href={`tel:${DATI_AGENZIA.telefonoLink}`}
                    className="text-amber-600 font-semibold hover:underline"
                  >
                    {DATI_AGENZIA.telefono}
                  </a>
                </p>
                <p>
                  <strong className="text-slate-900 block">Email e PEC:</strong>
                  <a
                    href={`mailto:${DATI_AGENZIA.email}`}
                    className="text-amber-600 font-semibold hover:underline block"
                  >
                    {DATI_AGENZIA.email}
                  </a>
                  <span className="text-xs text-slate-400">
                    PEC: {DATI_AGENZIA.pec}
                  </span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <strong className="text-slate-900 text-sm block mb-1">
                  Orari di Apertura:
                </strong>
                <p className="text-sm text-slate-600">{DATI_AGENZIA.orari}</p>
                <p className="text-xs font-bold text-amber-600 uppercase mt-1">
                  {DATI_AGENZIA.giornoChiusura}
                </p>
              </div>
            </div>

            {/* Mappa Google Maps con caricamento lazy */}
            <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden h-72">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2858.986519996154!2d8.4163170758711!3d44.227935915070034!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12d2fcc779051f9b%3A0xe0b26d51d089c982!2sVia%20Giuseppe%20Mazzini%2C%2058%2C%2017028%20Spotorno%20SV!5e0!3m2!1sit!2sit!4v1797108110031!5m2!1sit!2sit"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>

          {/* Modulo Richiesta / Valutazione */}
          <div
            id="valutazione"
            className="bg-white p-8 rounded-2xl border border-slate-200/80 shadow-md"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Scrivici o richiedi una valutazione
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Compila il modulo sottostante: ti risponderemo nel più breve tempo
              possibile.
            </p>
            <ValutazioneForm />
          </div>
        </div>
      </section>
    </div>
  );
}
