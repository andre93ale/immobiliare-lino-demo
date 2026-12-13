"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/queries";

export default function GalleriaImmobile({
  immaginePrincipale,
  galleria = [],
  titolo,
}: {
  immaginePrincipale: any;
  galleria?: any[];
  titolo: string;
}) {
  const tutteLeFoto = [immaginePrincipale, ...(galleria || [])].filter(
    (foto) => foto && foto.asset,
  );
  const [indiceAttivo, setIndiceAttivo] = useState(0);
  const [lightboxAperto, setLightboxAperto] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const prevFoto = () =>
    setIndiceAttivo((prev) => (prev === 0 ? tutteLeFoto.length - 1 : prev - 1));
  const nextFoto = () =>
    setIndiceAttivo((prev) => (prev === tutteLeFoto.length - 1 ? 0 : prev + 1));

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || tutteLeFoto.length <= 1) return;
    const deltaX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        nextFoto();
      } else {
        prevFoto();
      }
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (!lightboxAperto) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxAperto(false);
      if (e.key === "ArrowLeft") prevFoto();
      if (e.key === "ArrowRight") nextFoto();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxAperto, tutteLeFoto.length]);

  if (tutteLeFoto.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Immagine Principale Cliccabile e Scorribile con Swipe */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative h-80 sm:h-120 w-full rounded-2xl overflow-hidden bg-slate-200 shadow-md group"
      >
        <button
          type="button"
          onClick={() => setLightboxAperto(true)}
          aria-label="Ingrandisci galleria fotografica"
          className="relative w-full h-full block cursor-zoom-in"
        >
          <Image
            src={urlFor(tutteLeFoto[indiceAttivo])
              .width(1200)
              .height(800)
              .url()}
            alt={`${titolo} - Foto ${indiceAttivo + 1}`}
            fill
            preload
            quality={75}
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover group-hover:scale-102 transition-transform duration-300"
          />
          <span className="absolute top-3 right-3 bg-slate-900/75 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
            Ingrandisci foto
          </span>
          {tutteLeFoto.length > 1 && (
            <span className="absolute bottom-3 right-3 bg-slate-900/75 text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              {indiceAttivo + 1} / {tutteLeFoto.length}
            </span>
          )}
        </button>
      </div>

      {/* Miniature */}
      {tutteLeFoto.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
          {tutteLeFoto.map((foto, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setIndiceAttivo(index);
                setLightboxAperto(true);
              }}
              aria-label={`Apri foto ${index + 1}`}
              className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                indiceAttivo === index
                  ? "border-amber-600 ring-2 ring-amber-600/30"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={urlFor(foto).width(240).height(160).url()}
                alt={`Miniatura ${index + 1}`}
                fill
                quality={65}
                sizes="160px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Modal Carousel a Schermo Intero con Swipe */}
      {lightboxAperto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galleria fotografica ${titolo}`}
          onClick={() => setLightboxAperto(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4 select-none"
        >
          <button
            type="button"
            onClick={() => setLightboxAperto(false)}
            aria-label="Chiudi galleria"
            className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white font-bold cursor-pointer"
          >
            ✕
          </button>

          {tutteLeFoto.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevFoto();
                }}
                aria-label="Foto precedente"
                className="absolute left-4 sm:left-8 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-xl font-bold cursor-pointer"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextFoto();
                }}
                aria-label="Foto successiva"
                className="absolute right-4 sm:right-8 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white text-xl font-bold cursor-pointer"
              >
                ›
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[75vh]"
          >
            <Image
              src={urlFor(tutteLeFoto[indiceAttivo]).width(1600).url()}
              alt={`${titolo} - Ingrandimento ${indiceAttivo + 1}`}
              fill
              quality={85}
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="absolute bottom-5 text-white text-sm font-medium">
            {indiceAttivo + 1} di {tutteLeFoto.length}
          </div>
        </div>
      )}
    </div>
  );
}
