"use client";

import { useEffect } from "react";

export default function IubendaScripts() {
  useEffect(() => {
    if (document.getElementById("iubenda-cs-loader")) return;

    (window as any)._iub = (window as any)._iub || [];
    (window as any)._iub.csConfiguration = {
      siteId: "3351063",
      cookiePolicyId: "34094183",
      lang: "it",
      storage: { useSiteId: true },
      banner: {
        acceptButtonDisplay: true,
        customizeButtonDisplay: true,
        rejectButtonDisplay: true,
        position: "float-top-center",
      },
    };

    let caricato = false;

    const caricaIubenda = () => {
      if (caricato) return;
      caricato = true;

      const csBase = ["https://cs", "iubenda", "com"].join(".");
      const cdnBase = ["https://cdn", "iubenda", "com"].join(".");

      const urls = [
        csBase + "/autoblocking/3351063.js",
        csBase + "/sync/3351063.js",
        cdnBase + "/cs/iubenda_cs.js",
        cdnBase + "/iubenda.js",
      ];

      urls.forEach((src, index) => {
        const s = document.createElement("script");
        if (index === 0) s.id = "iubenda-cs-loader";
        s.src = src;
        s.async = true;
        s.className = "_iub_cs_skip";
        document.body.appendChild(s);
      });
    };

    // Ritardo di 3.5 secondi per preservare LCP/PageSpeed
    const timer = setTimeout(caricaIubenda, 3500);

    // Oppure carica subito alla prima interazione reale dell'utente
    const eventiInterazione = ["scroll", "mousemove", "touchstart", "keydown"];
    eventiInterazione.forEach((ev) =>
      window.addEventListener(ev, caricaIubenda, { once: true, passive: true }),
    );

    return () => {
      clearTimeout(timer);
      eventiInterazione.forEach((ev) =>
        window.removeEventListener(ev, caricaIubenda),
      );
    };
  }, []);

  return null;
}
