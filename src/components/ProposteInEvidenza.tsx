"use client";

import { useState } from "react";
import Link from "next/link";
import { Immobile } from "@/sanity/lib/queries";
import ImmobileCard from "./ImmobileCard";

const CITIES = ["Tutte", "Spotorno", "Savona", "Noli", "Bergeggi"];

export default function ProposteInEvidenza({
  immobili,
}: {
  immobili: Immobile[];
}) {
  const [selectedCity, setSelectedCity] = useState("Tutte");

  const filteredImmobili =
    selectedCity === "Tutte"
      ? immobili
      : immobili.filter(
          (item) => item.citta?.toLowerCase() === selectedCity.toLowerCase(),
        );

  return (
    <div>
      {/* Tab Filtro Città */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => setSelectedCity(city)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              selectedCity === city
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:border-amber-500 hover:text-amber-600"
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Griglia Immobili */}
      {filteredImmobili.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImmobili.map((immobile) => (
            <ImmobileCard key={immobile._id} immobile={immobile} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
          <p className="text-slate-500 text-sm">
            Nessun immobile in evidenza trovato per{" "}
            <strong>{selectedCity}</strong> al momento.
          </p>
        </div>
      )}

      {/* Pulsante Vedi Tutti */}
      <div className="text-center mt-12">
        <Link
          href="/immobili"
          className="inline-block bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-3.5 rounded-lg transition-colors text-sm"
        >
          Vedi tutti gli immobili
        </Link>
      </div>
    </div>
  );
}
