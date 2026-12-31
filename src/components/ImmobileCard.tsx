import Image from "next/image";
import Link from "next/link";
import { Immobile, urlFor } from "@/sanity/lib/queries";
import { DATI_AGENZIA } from "@/data/agenzia";

export default function ImmobileCard({ immobile }: { immobile: Immobile }) {
  const prezzoFormattato = immobile.venduto
    ? "Venduto"
    : immobile.prezzo
      ? `€ ${immobile.prezzo.toLocaleString("it-IT")}`
      : "A Richiesta";

  const messaggioWhatsApp = encodeURIComponent(
    `Buongiorno, sarei interessato all'immobile: ${immobile.titolo}${
      immobile.riferimento ? ` (Rif. ${immobile.riferimento})` : ""
    }`,
  );

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-slate-100 flex flex-col">
      {/* Immagine e Badge */}
      <Link
        href={`/immobili/${immobile.slug.current}`}
        className="relative h-60 w-full block group overflow-hidden"
      >
        {immobile.immaginePrincipale && (
          <Image
            src={urlFor(immobile.immaginePrincipale)
              .width(800)
              .height(570)
              .quality(75)
              .auto("format")
              .url()}
            alt={immobile.titolo}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {immobile.inEvidenza && (
            <span className="bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded uppercase">
              In evidenza
            </span>
          )}
          <span className="bg-slate-900/80 text-white text-xs font-semibold px-2.5 py-1 rounded capitalize">
            {immobile.contratto}
          </span>
          {immobile.venduto && (
            <span className="bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded uppercase">
              Venduto
            </span>
          )}
          {immobile.etichetteSpeciali?.map((etichetta, index) => (
            <span
              key={index}
              className="bg-emerald-600 text-white text-xs font-bold px-2.5 py-1 rounded uppercase shadow-xs"
            >
              {etichetta}
            </span>
          ))}
        </div>

        <div className="absolute bottom-3 right-3 bg-white/95 text-slate-900 font-bold px-3 py-1 rounded-md text-sm shadow">
          {prezzoFormattato}
        </div>
      </Link>

      {/* Dettagli */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600">
            {immobile.tipologia}
          </span>
          <Link href={`/immobili/${immobile.slug.current}`}>
            <h3 className="text-lg font-bold text-slate-900 mt-1 hover:text-amber-600 transition-colors line-clamp-2">
              {immobile.titolo}
            </h3>
          </Link>
          <p className="text-sm text-slate-500 mt-1">
            {immobile.indirizzo || immobile.citta}
          </p>

          {/* Caratteristiche */}
          <div className="flex flex-wrap gap-4 mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 font-medium">
            {immobile.camere && <span>Letti: {immobile.camere}</span>}
            {immobile.bagni && <span>Bagni: {immobile.bagni}</span>}
            {immobile.garage && <span>Garage: {immobile.garage}</span>}
            {immobile.superficie && <span>{immobile.superficie} m²</span>}
          </div>
        </div>

        {/* Pulsanti Azione */}
        <div className="grid grid-cols-3 gap-2 mt-5 pt-3 border-t border-slate-100">
          <a
            href={`tel:${DATI_AGENZIA.telefonoLink}`}
            className="text-center py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Chiama
          </a>
          <a
            href={`mailto:${DATI_AGENZIA.email}?subject=Richiesta info: ${encodeURIComponent(immobile.titolo)}`}
            className="text-center py-2 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Email
          </a>
          <a
            href={`https://wa.me/${DATI_AGENZIA.whatsapp}?text=${messaggioWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center py-2 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
