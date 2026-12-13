"use client";

import { useState, useEffect } from "react";
import { PlanimetriaFile } from "@/sanity/lib/queries";

export default function PlanimetrieViewer({
  planimetrie,
}: {
  planimetrie: PlanimetriaFile[];
}) {
  const [planimetriaAttiva, setPlanimetriaAttiva] =
    useState<PlanimetriaFile | null>(null);

  useEffect(() => {
    if (!planimetriaAttiva) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlanimetriaAttiva(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [planimetriaAttiva]);

  if (!planimetrie || planimetrie.length === 0) return null;

  const isPdf = (file: PlanimetriaFile) =>
    file.mimeType === "application/pdf" ||
    file.url?.toLowerCase().endsWith(".pdf");

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
      <h2 className="text-lg font-bold text-slate-900">Planimetrie</h2>

      {/* Griglia pulsanti Planimetrie */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {planimetrie.map((plan, idx) => {
          const pdf = isPdf(plan);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setPlanimetriaAttiva(plan)}
              className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 transition-colors group text-left cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${
                    pdf
                      ? "bg-red-50 text-red-700"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {pdf ? "PDF" : "IMG"}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 group-hover:text-amber-700">
                    {plan.titolo || `Planimetria ${idx + 1}`}
                  </p>
                  <span className="text-xs text-slate-500">
                    Clicca per visualizzare
                  </span>
                </div>
              </div>
              <span
                className="text-amber-700 font-bold text-sm"
                aria-hidden="true"
              >
                ⤢
              </span>
            </button>
          );
        })}
      </div>

      {/* Modale anteprima PDF / Immagine */}
      {planimetriaAttiva && (
        <div
          onClick={() => setPlanimetriaAttiva(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="planimetria-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-4xl w-full p-4 sm:p-6 shadow-2xl border border-slate-100 flex flex-col gap-4 max-h-[92vh]"
          >
            {/* Header Modale */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3
                id="planimetria-modal-title"
                className="text-base sm:text-lg font-bold text-slate-900 truncate pr-4"
              >
                {planimetriaAttiva.titolo || "Planimetria Immobile"}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={planimetriaAttiva.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 px-3 py-2 rounded-lg transition-colors"
                >
                  Apri / Scarica ↗
                </a>
                <button
                  type="button"
                  onClick={() => setPlanimetriaAttiva(null)}
                  aria-label="Chiudi modale"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Corpo Modale: Iframe per PDF oppure Img per Immagini */}
            <div className="flex-1 overflow-auto bg-slate-100 rounded-xl flex items-center justify-center min-h-80 sm:min-h-120">
              {isPdf(planimetriaAttiva) ? (
                <iframe
                  src={planimetriaAttiva.url}
                  title={planimetriaAttiva.titolo || "Planimetria PDF"}
                  className="w-full h-[72vh] rounded-xl border-0"
                />
              ) : (
                <img
                  src={planimetriaAttiva.url}
                  alt={planimetriaAttiva.titolo || "Planimetria Immobile"}
                  className="max-w-full max-h-[72vh] object-contain rounded-lg"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
