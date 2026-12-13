"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function SearchBarForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [contratto, setContratto] = useState(
    searchParams.get("contratto") || "tutto",
  );
  const [tipologia, setTipologia] = useState(
    searchParams.get("tipologia") || "",
  );
  const [citta, setCitta] = useState(searchParams.get("citta") || "");
  const [camere, setCamere] = useState(searchParams.get("camere") || "");
  const [bagni, setBagni] = useState(searchParams.get("bagni") || "");

  // Sincronizza i filtri se i parametri URL cambiano (es. navigazione indietro/avanti o link dal footer)
  useEffect(() => {
    setContratto(searchParams.get("contratto") || "tutto");
    setTipologia(searchParams.get("tipologia") || "");
    setCitta(searchParams.get("citta") || "");
    setCamere(searchParams.get("camere") || "");
    setBagni(searchParams.get("bagni") || "");
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (contratto && contratto !== "tutto") params.set("contratto", contratto);
    if (tipologia) params.set("tipologia", tipologia);
    if (citta) params.set("citta", citta);
    if (camere) params.set("camere", camere);
    if (bagni) params.set("bagni", bagni);

    const queryString = params.toString();
    router.push(queryString ? `/immobili?${queryString}` : "/immobili");
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Tab Contratto */}
      <div
        role="group"
        aria-label="Tipo di contratto"
        className="flex gap-1 mb-0"
      >
        {[
          { label: "Tutto", value: "tutto" },
          { label: "Affitto", value: "affitto" },
          { label: "Vendita", value: "vendita" },
        ].map((tab) => (
          <button
            key={tab.value}
            type="button"
            aria-pressed={contratto === tab.value}
            onClick={() => setContratto(tab.value)}
            className={`px-6 py-2.5 text-sm font-semibold rounded-t-lg transition-colors cursor-pointer ${
              contratto === tab.value
                ? "bg-amber-600 text-white"
                : "bg-white/90 text-slate-800 hover:bg-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Form Filtri */}
      <form
        onSubmit={handleSearch}
        aria-label="Ricerca immobili"
        className="grid grid-cols-1 md:grid-cols-5 gap-3 bg-white p-4 rounded-b-xl rounded-tr-xl shadow-xl"
      >
        <select
          aria-label="Seleziona tipologia immobile"
          value={tipologia}
          onChange={(e) => setTipologia(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-amber-600"
        >
          <option value="">Tipologia</option>
          <option value="appartamento">Appartamento</option>
          <option value="bilocale">Bilocale</option>
          <option value="monolocale">Monolocale</option>
          <option value="villa">Villa</option>
          <option value="casa-unifamiliare">Casa unifamiliare</option>
          <option value="case-a-schiera">Case a schiera</option>
          <option value="box-auto">Box Auto</option>
          <option value="negozio">Negozio / Commerciale</option>
        </select>

        <select
          aria-label="Seleziona città"
          value={citta}
          onChange={(e) => setCitta(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-amber-600"
        >
          <option value="">Città</option>
          <option value="Spotorno">Spotorno</option>
          <option value="Savona">Savona</option>
          <option value="Noli">Noli</option>
          <option value="Bergeggi">Bergeggi</option>
          <option value="Torre del Mare">Torre del Mare</option>
          <option value="Vezzi Portio">Vezzi Portio</option>
          <option value="Vado Ligure">Vado Ligure</option>
        </select>

        <select
          aria-label="Numero minimo di camere"
          value={camere}
          onChange={(e) => setCamere(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-amber-600"
        >
          <option value="">Camere (Qualsiasi)</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Camera" : "Camere"}
            </option>
          ))}
        </select>

        <select
          aria-label="Numero minimo di bagni"
          value={bagni}
          onChange={(e) => setBagni(e.target.value)}
          className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-amber-600"
        >
          <option value="">Bagni (Qualsiasi)</option>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Bagno" : "Bagni"}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors cursor-pointer"
        >
          Cerca
        </button>
      </form>
    </div>
  );
}

export default function SearchBar() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-5xl mx-auto h-32 bg-white/90 rounded-xl animate-pulse" />
      }
    >
      <SearchBarForm />
    </Suspense>
  );
}
