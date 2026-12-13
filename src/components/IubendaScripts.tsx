"use client";

import Script from "next/script";

export default function IubendaScripts() {
  const csBaseUrl = ["https://cs", "iubenda", "com"].join(".");
  const cdnBaseUrl = ["https://cdn", "iubenda", "com"].join(".");

  return (
    <>
      <Script
        id="iubenda-config"
        strategy="lazyOnload"
        className="_iub_cs_skip"
      >
        {`
          window._iub = window._iub || [];
          window._iub.csConfiguration = {
            siteId: "3351063",
            cookiePolicyId: "34094183",
            lang: "it",
            storage: { useSiteId: true },
            banner: {
              acceptButtonDisplay: true,
              customizeButtonDisplay: true,
              rejectButtonDisplay: true,
              position: "float-top-center"
            }
          };
        `}
      </Script>

      <Script
        src={csBaseUrl + "/autoblocking/3351063.js"}
        strategy="lazyOnload"
        className="_iub_cs_skip"
      />

      <Script
        src={csBaseUrl + "/sync/3351063.js"}
        strategy="lazyOnload"
        className="_iub_cs_skip"
      />

      <Script
        src={cdnBaseUrl + "/cs/iubenda_cs.js"}
        strategy="lazyOnload"
        className="_iub_cs_skip"
      />

      <Script src={cdnBaseUrl + "/iubenda.js"} strategy="lazyOnload" />
    </>
  );
}
