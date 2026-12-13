"use client";

import { useState } from "react";

export default function ValutazioneForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [privacy, setPrivacy] = useState(false);
  const [inviato, setInviato] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacy) return;
    // In questa fase demo mostra subito la conferma visiva; in produzione si collega a /api/contatti
    setInviato(true);
  };

  if (inviato) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-6 rounded-xl text-center space-y-2">
        <p className="font-bold text-lg">Richiesta inviata con successo!</p>
        <p className="text-sm">
          Grazie {nome}, il team di Immobiliare Lino ti ricontatterà al più
          presto per fissare la valutazione gratuita.
        </p>
        <button
          type="button"
          onClick={() => {
            setInviato(false);
            setNome("");
            setEmail("");
            setMessaggio("");
          }}
          className="text-xs font-semibold underline text-emerald-700 mt-2 cursor-pointer"
        >
          Invia un&apos;altra richiesta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="val-nome"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
        >
          Nome e Cognome *
        </label>
        <input
          id="val-nome"
          type="text"
          required
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Es. Mario Rossi"
          className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-600"
        />
      </div>

      <div>
        <label
          htmlFor="val-email"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
        >
          Email *
        </label>
        <input
          id="val-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nome@esempio.it"
          className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-600"
        />
      </div>

      <div>
        <label
          htmlFor="val-msg"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1"
        >
          Dettagli sull&apos;immobile (zona, metratura, piano...) *
        </label>
        <textarea
          id="val-msg"
          rows={4}
          required
          value={messaggio}
          onChange={(e) => setMessaggio(e.target.value)}
          placeholder="Descrivi brevemente l'immobile che vorresti valutare..."
          className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-600"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          required
          checked={privacy}
          onChange={(e) => setPrivacy(e.target.checked)}
          className="mt-0.5 accent-amber-600"
        />
        <span>
          Accetto il consenso al trattamento dei dati personali secondo la
          Privacy Policy.
        </span>
      </label>

      <button
        type="submit"
        className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider cursor-pointer"
      >
        Invia Richiesta
      </button>
    </form>
  );
}
