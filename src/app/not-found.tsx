import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-slate-50 min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-2xl border border-slate-200/80 shadow-sm">
        <span className="inline-block bg-amber-100 text-amber-800 font-bold text-xs uppercase tracking-widest px-3.5 py-1.5 rounded-full">
          Errore 404
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Pagina o immobile non trovato
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          L&apos;annuncio che stai cercando potrebbe essere stato venduto,
          rimosso oppure l&apos;indirizzo digitato non è corretto.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/immobili"
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            Esplora gli immobili
          </Link>
          <Link
            href="/"
            className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            Torna alla Home
          </Link>
        </div>
      </div>
    </div>
  );
}
