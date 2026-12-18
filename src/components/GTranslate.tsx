"use client";

import { useState, useEffect, useRef } from "react";

type LangCode = "it" | "fr" | "de" | "en" | "es";

const LINGUE: { code: LangCode; label: string }[] = [
  { code: "it", label: "Italiano" },
  { code: "fr", label: "Français" },
  { code: "de", label: "Deutsch" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
];

function BandieraSVG({ code }: { code: LangCode }) {
  switch (code) {
    case "it":
      return (
        <svg className="w-4 h-3 rounded-xs shrink-0" viewBox="0 0 3 2">
          <rect width="1" height="2" x="0" fill="#009246" />
          <rect width="1" height="2" x="1" fill="#ffffff" />
          <rect width="1" height="2" x="2" fill="#ce2b37" />
        </svg>
      );
    case "fr":
      return (
        <svg className="w-4 h-3 rounded-xs shrink-0" viewBox="0 0 3 2">
          <rect width="1" height="2" x="0" fill="#002395" />
          <rect width="1" height="2" x="1" fill="#ffffff" />
          <rect width="1" height="2" x="2" fill="#ed2939" />
        </svg>
      );
    case "de":
      return (
        <svg className="w-4 h-3 rounded-xs shrink-0" viewBox="0 0 5 3">
          <rect width="5" height="1" y="0" fill="#000000" />
          <rect width="5" height="1" y="1" fill="#dd0000" />
          <rect width="5" height="1" y="2" fill="#ffce00" />
        </svg>
      );
    case "en":
      return (
        <svg className="w-4 h-3 rounded-xs shrink-0" viewBox="0 0 60 30">
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
          <path d="M30,0 v30 M0,15 h60" stroke="#ffffff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
        </svg>
      );
    case "es":
      return (
        <svg className="w-4 h-3 rounded-xs shrink-0" viewBox="0 0 3 2">
          <rect width="3" height="2" fill="#aa151b" />
          <rect width="3" height="1" y="0.5" fill="#f1bf00" />
        </svg>
      );
  }
}

export default function GTranslate() {
  const [aperto, setAperto] = useState(false);
  const [linguaAttiva, setLinguaAttiva] = useState(LINGUE[0]);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.getElementById("gtranslate-hidden-script")) {
      (window as any).gtranslateSettings = {
        default_language: "it",
        languages: ["it", "fr", "de", "en", "es"],
        wrapper_selector: "#gt-hidden-wrapper",
      };
      const script = document.createElement("script");
      script.id = "gtranslate-hidden-script";
      const baseUrl = ["https://cdn", "gtranslate", "net"].join(".");
      script.src = baseUrl + "/widgets/latest/dropdown.js";
      script.defer = true;
      document.body.appendChild(script);
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setAperto(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cambiaLingua = (lingua: (typeof LINGUE)[0]) => {
    setLinguaAttiva(lingua);
    setAperto(false);

    const selectEl = document.querySelector<HTMLSelectElement>(
      "#gt-hidden-wrapper select",
    );
    if (selectEl) {
      selectEl.value = `it|${lingua.code}`;
      selectEl.dispatchEvent(new Event("change", { bubbles: true }));
    }

    // Se si torna all'italiano, pulisce anche il cookie googtrans per sicurezza
    if (lingua.code === "it") {
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    }
  };

  return (
    <div
      ref={menuRef}
      className="relative z-50 shrink-0 notranslate h-7 min-w-28 flex items-center justify-end"
    >
      <div id="gt-hidden-wrapper" className="hidden" />

      <button
        type="button"
        onClick={() => setAperto(!aperto)}
        className="h-7 flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded px-2.5 text-xs font-medium transition-colors cursor-pointer"
      >
        <BandieraSVG code={linguaAttiva.code} />
        <span>{linguaAttiva.label}</span>
        <span className="text-[10px] text-slate-400">▼</span>
      </button>

      {aperto && (
        <div className="absolute top-full right-0 mt-1.5 w-36 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-1 z-50">
          {LINGUE.map((lingua) => (
            <button
              key={lingua.code}
              type="button"
              onClick={() => cambiaLingua(lingua)}
              className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                linguaAttiva.code === lingua.code
                  ? "bg-amber-600 text-white font-semibold"
                  : "text-slate-200 hover:bg-slate-800"
              }`}
            >
              <BandieraSVG code={lingua.code} />
              <span>{lingua.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
