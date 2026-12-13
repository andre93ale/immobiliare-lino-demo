import { defineField, defineType } from "sanity";

export const immobileType = defineType({
  name: "immobile",
  title: "Immobili",
  type: "document",
  fields: [
    defineField({
      name: "titolo",
      title: "Titolo Annuncio",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "titolo", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "riferimento",
      title: "Codice Riferimento (es. RIF-01)",
      type: "string",
    }),
    defineField({
      name: "contratto",
      title: "Contratto",
      type: "string",
      options: {
        list: [
          { title: "Vendita", value: "vendita" },
          { title: "Affitto", value: "affitto" },
          { title: "Cessione Attività", value: "cessione-attivita" },
        ],
        layout: "radio",
      },
      initialValue: "vendita",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tipologia",
      title: "Tipologia",
      type: "string",
      options: {
        list: [
          { title: "Appartamento", value: "appartamento" },
          { title: "Bilocale", value: "bilocale" },
          { title: "Monolocale", value: "monolocale" },
          { title: "Villa", value: "villa" },
          { title: "Casa unifamiliare", value: "casa-unifamiliare" },
          { title: "Case a schiera", value: "case-a-schiera" },
          { title: "Box Auto / Garage", value: "box-auto" },
          { title: "Negozio / Commerciale", value: "negozio" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "citta",
      title: "Città",
      type: "string",
      options: {
        list: [
          { title: "Spotorno", value: "Spotorno" },
          { title: "Savona", value: "Savona" },
          { title: "Noli", value: "Noli" },
          { title: "Bergeggi", value: "Bergeggi" },
          { title: "Torre del Mare", value: "Torre del Mare" },
          { title: "Vezzi Portio", value: "Vezzi Portio" },
          { title: "Vado Ligure", value: "Vado Ligure" },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "indirizzo",
      title: "Indirizzo / Zona (es. Via Giuseppe Mazzini, Spotorno)",
      type: "string",
    }),
    defineField({
      name: "prezzo",
      title: 'Prezzo in Euro senza punti (lascia vuoto per "A Richiesta")',
      type: "number",
    }),
    defineField({
      name: "inEvidenza",
      title: "Mostra in Evidenza in Home Page",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "venduto",
      title: "Contrassegna come VENDUTO / AFFITTATO",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "etichetteSpeciali",
      title: "Etichette Speciali / Wild Card (es. Libero subito, Vista mare)",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
    defineField({
      name: "superficie",
      title: "Superficie (m²)",
      type: "number",
    }),
    defineField({
      name: "camere",
      title: "Camere / Letti",
      type: "number",
    }),
    defineField({
      name: "bagni",
      title: "Bagni",
      type: "number",
    }),
    defineField({
      name: "garage",
      title: "Posti Auto / Garage",
      type: "number",
    }),
    defineField({
      name: "statoImmobile",
      title: "Stato (es. Buono stato, Da ristrutturare, Ristrutturato)",
      type: "string",
    }),
    defineField({
      name: "immaginePrincipale",
      title: "Immagine Principale",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "galleria",
      title:
        "Galleria Fotografica (trascina qui più foto insieme per caricamento multiplo)",
      type: "array",
      options: {
        layout: "grid",
      },
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "descrizione",
      title: "Descrizione Completa",
      type: "text",
      rows: 6,
    }),
    defineField({
      name: "balconi",
      title: "Balconi / Terrazzi",
      type: "number",
    }),
    defineField({
      name: "classeEnergetica",
      title: "Classe Energetica (es. G, F, A1)",
      type: "string",
    }),
    defineField({
      name: "ipe",
      title: "Indice Prestazione Energetica (kWh/m² anno, es. 188)",
      type: "string",
    }),
    defineField({
      name: "caratteristicheExtra",
      title:
        "Dotazioni (es. Aria condizionata, Riscaldamento autonomo, Terrazza)",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "planimetrie",
      title: "Planimetrie (PDF o Immagini)",
      type: "array",
      of: [
        {
          type: "file",
          options: { accept: ".pdf,image/*" },
          fields: [
            {
              name: "titolo",
              title: "Descrizione Planimetria (es. Planimetria Piano Secondo)",
              type: "string",
            },
          ],
        },
      ],
    }),
  ],
});
