"use client";

import { useEffect } from "react";

export default function IubendaScripts() {
  useEffect(() => {
    if (document.getElementById("iubenda-cs-loader")) return;

    (window as any)._iub = (window as any)._iub || [];
    (window as any)._iub.csConfiguration = {
      siteId: 3351063,
      cookiePolicyId: 34094183,
      lang: "it",
      storage: {
        type: "local_storage",
      },
      banner: {
        acceptButtonDisplay: true,
        customizeButtonDisplay: true,
        rejectButtonDisplay: true,
        position: "float-top-center",
        acceptButtonColor: "#D97706",
        acceptButtonCaptionColor: "#FFFFFF",
        customizeButtonColor: "#334155",
        customizeButtonCaptionColor: "#FFFFFF",
        rejectButtonColor: "#334155",
        rejectButtonCaptionColor: "#FFFFFF",
        backgroundColor: "#0F172A",
        textColor: "#F8FAFC",
      },
    };

    let caricato = false;

    const caricaIubenda = () => {
      if (caricato) return;
      caricato = true;

      const cdnBase = ["https://cdn", "iubenda", "com"].join(".");

      const urls = [cdnBase + "/cs/iubenda_cs.js", cdnBase + "/iubenda.js"];

      urls.forEach((src, index) => {
        const s = document.createElement("script");
        if (index === 0) s.id = "iubenda-cs-loader";
        s.src = src;
        s.async = false;
        s.className = "_iub_cs_skip";
        document.body.appendChild(s);
      });
    };

    const timer = setTimeout(caricaIubenda, 3500);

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
