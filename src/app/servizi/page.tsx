import Link from "next/link";
import ServiziGrid from "@/components/ServiziGrid";

export const metadata = {
  title: "I Nostri Servizi Immobiliari",
  description:
    "Compravendite, gestione locazioni e affitti estivi, certificazioni APE, valutazioni gratuite e assistenza legale F.I.M.A.A. a Spotorno.",
};

export default function ServiziPage() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Intestazione principale */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-amber-400 font-bold text-xs uppercase tracking-widest">
            Consulenza a 360°
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold">I Nostri Servizi</h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Offriamo una gamma completa di servizi per soddisfare tutte le
            vostre esigenze nel settore immobiliare. Clicca su un servizio per
            leggere i dettagli.
          </p>
        </div>
      </section>

      {/* Griglia interattiva + Banner finale */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <ServiziGrid />

        <div className="mt-16 bg-amber-600 rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold">
              Un servizio di qualità, personalizzato e professionale
            </h2>
            <p className="text-amber-50 text-sm">
              Contattaci per fissare un appuntamento presso il nostro ufficio in
              Via Mazzini 58 a Spotorno.
            </p>
          </div>
          <Link
            href="/contatti#valutazione"
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-7 py-3.5 rounded-xl text-sm uppercase tracking-wider transition-colors shrink-0"
          >
            Contattaci Subito
          </Link>
        </div>
      </section>
    </div>
  );
}
