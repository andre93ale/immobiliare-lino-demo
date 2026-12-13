import { Suspense } from "react";
import { getTuttiImmobili, Immobile } from "@/sanity/lib/queries";
import ImmobileCard from "@/components/ImmobileCard";
import SearchBar from "@/components/SearchBar";
import Link from "next/link";

export const metadata = {
  title: "Catalogo Immobili in Vendita e Affitto",
  description:
    "Scopri tutti gli appartamenti, bilocali, ville e box auto disponibili a Spotorno, Noli, Bergeggi e Savona.",
};

interface SearchParamsProps {
  contratto?: string;
  tipologia?: string;
  citta?: string;
  camere?: string;
  bagni?: string;
}

async function CatalogoRisultati({
  searchParams,
}: {
  searchParams: Promise<SearchParamsProps>;
}) {
  const params = await searchParams;
  const tuttiImmobili = await getTuttiImmobili();

  const filtrati = tuttiImmobili.filter((item: Immobile) => {
    if (params.contratto && item.contratto !== params.contratto) return false;
    if (params.tipologia && item.tipologia !== params.tipologia) return false;
    if (
      params.citta &&
      item.citta?.toLowerCase() !== params.citta.toLowerCase()
    )
      return false;
    if (params.camere && (item.camere || 0) < Number(params.camere))
      return false;
    if (params.bagni && (item.bagni || 0) < Number(params.bagni)) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-4">
        <p className="text-sm text-slate-600">
          Trovati <strong className="text-slate-900">{filtrati.length}</strong>{" "}
          {filtrati.length === 1 ? "immobile" : "immobili"}
          {params.citta ? ` a ${params.citta}` : ""}
        </p>
        {(params.contratto ||
          params.tipologia ||
          params.citta ||
          params.camere ||
          params.bagni) && (
          <Link
            href="/immobili"
            className="text-xs font-semibold text-amber-700 hover:text-amber-800 underline"
          >
            Azzera tutti i filtri
          </Link>
        )}
      </div>

      {filtrati.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtrati.map((immobile) => (
            <ImmobileCard key={immobile._id} immobile={immobile} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200/80 space-y-3">
          <p className="text-lg font-bold text-slate-900">
            Nessun immobile corrisponde ai criteri selezionati
          </p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Prova a ridurre il numero di filtri oppure esplora tutte le nostre
            proposte disponibili sulla Riviera Ligure.
          </p>
          <div className="pt-3">
            {(params.contratto ||
              params.tipologia ||
              params.citta ||
              params.camere ||
              params.bagni) && (
              <Link
                href="/immobili"
                className="text-xs font-semibold text-amber-700 hover:text-amber-800 underline"
              >
                Mostra tutti gli immobili
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ImmobiliPage({
  searchParams,
}: {
  searchParams: Promise<SearchParamsProps>;
}) {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Intestazione e Motore di Ricerca */}
      <section className="bg-slate-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold">
              I Nostri Immobili
            </h1>
            <p className="text-slate-300 text-sm">
              Filtra le proposte per contratto, località, tipologia e numero di
              locali.
            </p>
          </div>
          <SearchBar />
        </div>
      </section>

      {/* Risultati (avvolti in Suspense per compatibilità Next.js 16) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <Suspense
          fallback={
            <div className="text-center py-20 text-slate-500 text-sm">
              Caricamento proposte immobiliari in corso...
            </div>
          }
        >
          <CatalogoRisultati searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}
