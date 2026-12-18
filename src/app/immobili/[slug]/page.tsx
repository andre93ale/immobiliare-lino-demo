import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getImmobileBySlug } from "@/sanity/lib/queries";
import { DATI_AGENZIA } from "@/data/agenzia";
import GalleriaImmobile from "@/components/GalleriaImmobile";
import PlanimetrieViewer from "@/components/PlanimetrieViewer";
import ImmobileActions from "@/components/ImmobileActions";

async function DettaglioContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const immobile = await getImmobileBySlug(slug);

  if (!immobile) {
    notFound();
  }

  const prezzoFormattato = immobile.venduto
    ? "Venduto"
    : immobile.prezzo
      ? `€ ${immobile.prezzo.toLocaleString("it-IT")}`
      : "Trattativa / A Richiesta";

  const testoWhatsApp = `Buongiorno, vorrei ricevere maggiori informazioni sull'immobile: ${immobile.titolo}${
    immobile.riferimento ? ` (Rif. ${immobile.riferimento})` : ""
  }`;

  const whatsappUrl = new URL("https://wa.me");
  whatsappUrl.pathname = "/" + DATI_AGENZIA.whatsapp;
  whatsappUrl.searchParams.set("text", testoWhatsApp);

  const googleMapsUrl = new URL("https://maps.google.com");
  googleMapsUrl.searchParams.set(
    "q",
    `${immobile.indirizzo || ""} ${immobile.citta} SV Italia`,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <nav className="text-xs text-slate-500 mb-6 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-amber-700">
          Home
        </Link>
        <span>/</span>
        <Link href="/immobili" className="hover:text-amber-700">
          Immobili
        </Link>
        <span>/</span>
        <span className="text-slate-900 font-medium">{immobile.titolo}</span>
      </nav>

      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4 mb-8">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded uppercase">
              {immobile.contratto}
            </span>
            <span className="bg-slate-200 text-slate-800 text-xs font-semibold px-3 py-1 rounded capitalize">
              {immobile.tipologia}
            </span>

            {immobile.venduto && (
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded uppercase">
                Venduto
              </span>
            )}
            {immobile.etichetteSpeciali?.map((etichetta, index) => (
              <span
                key={index}
                className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded uppercase"
              >
                {etichetta}
              </span>
            ))}
            {immobile.riferimento && (
              <span className="text-xs font-semibold text-slate-500">
                Rif. {immobile.riferimento}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-slate-900">
            {immobile.titolo}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            {immobile.indirizzo || immobile.citta}
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-3">
          <div
            className={`text-2xl sm:text-3xl font-extrabold ${
              immobile.venduto ? "text-red-700" : "text-amber-700"
            }`}
          >
            {prezzoFormattato}
          </div>
          <ImmobileActions
            titolo={immobile.titolo}
            whatsappUrl={whatsappUrl.toString()}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2 space-y-8">
          <GalleriaImmobile
            immaginePrincipale={immobile.immaginePrincipale}
            galleria={immobile.galleria}
            titolo={immobile.titolo}
          />
          {(immobile.superficie ||
            immobile.camere ||
            immobile.bagni ||
            immobile.garage ||
            immobile.balconi ||
            immobile.statoImmobile ||
            immobile.classeEnergetica) && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Caratteristiche Principali
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                {immobile.superficie !== undefined &&
                  immobile.superficie > 0 && (
                    <div className="p-3.5 bg-slate-50 rounded-xl flex items-center gap-3">
                      <svg
                        className="w-5 h-5 text-amber-700 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                        />
                      </svg>
                      <div>
                        <span className="block text-xs text-slate-500">
                          Superficie
                        </span>
                        <strong className="text-slate-900">
                          {immobile.superficie} m²
                        </strong>
                      </div>
                    </div>
                  )}

                {immobile.camere !== undefined && immobile.camere > 0 && (
                  <div className="p-3.5 bg-slate-50 rounded-xl flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-amber-700 shrink-0"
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
                    <div>
                      <span className="block text-xs text-slate-500">
                        Camere
                      </span>
                      <strong className="text-slate-900">
                        {immobile.camere}
                      </strong>
                    </div>
                  </div>
                )}

                {immobile.bagni !== undefined && immobile.bagni > 0 && (
                  <div className="p-3.5 bg-slate-50 rounded-xl flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-amber-700 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                      />
                    </svg>
                    <div>
                      <span className="block text-xs text-slate-500">
                        Bagni
                      </span>
                      <strong className="text-slate-900">
                        {immobile.bagni}
                      </strong>
                    </div>
                  </div>
                )}

                {immobile.garage !== undefined && immobile.garage > 0 && (
                  <div className="p-3.5 bg-slate-50 rounded-xl flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-amber-700 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M5 10l2-5h10l2 5M3 10h18v7a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1H6v1a1 1 0 01-1 1H4a1 1 0 01-1-1v-7z"
                      />
                    </svg>
                    <div>
                      <span className="block text-xs text-slate-500">
                        Box / Auto
                      </span>
                      <strong className="text-slate-900">
                        {immobile.garage}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              {(immobile.balconi ||
                immobile.statoImmobile ||
                immobile.classeEnergetica) && (
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-6 text-sm text-slate-600">
                  {immobile.balconi !== undefined && immobile.balconi > 0 && (
                    <span>
                      Balconi / Terrazzi:{" "}
                      <strong className="text-slate-900">
                        {immobile.balconi}
                      </strong>
                    </span>
                  )}
                  {immobile.statoImmobile && (
                    <span>
                      Stato:{" "}
                      <strong className="text-slate-900">
                        {immobile.statoImmobile}
                      </strong>
                    </span>
                  )}
                  {immobile.classeEnergetica && (
                    <span>
                      Classe Energetica:{" "}
                      <strong className="text-slate-900">
                        {immobile.classeEnergetica}
                      </strong>
                      {immobile.ipe ? ` (${immobile.ipe} kWh/m² anno)` : ""}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Descrizione</h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line text-sm sm:text-base">
              {immobile.descrizione ||
                "Contatta l’agenzia per ricevere la scheda dettagliata e fissare una visita sul posto."}
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Posizione</h2>
              <p className="text-sm text-slate-600">
                {immobile.indirizzo || immobile.citta}, Liguria
              </p>
            </div>
            <a
              href={googleMapsUrl.toString()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded-xl text-xs transition-colors"
            >
              Vedi su Google Maps ↗
            </a>
          </div>

          {immobile.caratteristicheExtra &&
            immobile.caratteristicheExtra.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Caratteristiche e Dotazioni
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {immobile.caratteristicheExtra.map((voce, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>
                      <span className="capitalize">{voce}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          {immobile.planimetrie && (
            <PlanimetrieViewer planimetrie={immobile.planimetrie} />
          )}
        </div>

        <aside className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-md lg:sticky lg:top-28 space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Agenzia di Riferimento
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              {DATI_AGENZIA.nome}
            </h3>
            <p className="text-xs text-slate-500">{DATI_AGENZIA.indirizzo}</p>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Vuoi fissare un appuntamento per visionare questo immobile?
            Contattaci subito citando il riferimento{" "}
            <strong>{immobile.riferimento || immobile.titolo}</strong>.
          </p>

          <div className="space-y-3">
            <a
              href={whatsappUrl.toString()}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-sm transition-colors"
            >
              Scrivici su WhatsApp
            </a>
            <a
              href={`tel:${DATI_AGENZIA.telefonoLink}`}
              className="block w-full text-center bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-sm transition-colors"
            >
              Chiama {DATI_AGENZIA.telefono}
            </a>
            <a
              href={`mailto:${DATI_AGENZIA.email}?subject=Richiesta visita: ${encodeURIComponent(immobile.titolo)}`}
              className="block w-full text-center border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold py-3 rounded-xl text-sm transition-colors"
            >
              Invia una Email
            </a>
          </div>

          <div className="pt-3 border-t border-slate-100 text-xs text-slate-400 text-center">
            {DATI_AGENZIA.orari}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function ImmobileDettaglioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="bg-slate-50 min-h-screen pb-28 lg:pb-20">
      <Suspense
        fallback={
          <div className="text-center py-28 text-slate-500 text-sm">
            Caricamento scheda immobile...
          </div>
        }
      >
        <DettaglioContent params={params} />
      </Suspense>
    </div>
  );
}
