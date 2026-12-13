import { client } from "./client";
import { createImageUrlBuilder } from "@sanity/image-url";

const builder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}

export interface PlanimetriaFile {
  url: string;
  titolo?: string;
  mimeType?: string;
}

export interface Immobile {
  _id: string;
  titolo: string;
  slug: { current: string };
  riferimento?: string;
  contratto: "vendita" | "affitto" | "cessione-attivita";
  tipologia: string;
  citta: string;
  indirizzo?: string;
  prezzo?: number;
  inEvidenza?: boolean;
  venduto?: boolean;
  etichetteSpeciali?: string[];
  superficie?: number;
  camere?: number;
  bagni?: number;
  garage?: number;
  balconi?: number;
  statoImmobile?: string;
  classeEnergetica?: string;
  ipe?: string;
  caratteristicheExtra?: string[];
  immaginePrincipale: any;
  galleria?: any[];
  descrizione?: string;
  planimetrie?: PlanimetriaFile[];
}

export async function getImmobiliInEvidenza(): Promise<Immobile[]> {
  return client.fetch(
    `*[_type == "immobile" && inEvidenza == true] | order(_createdAt desc) {
      _id, titolo, slug, riferimento, contratto, tipologia, citta,
      indirizzo, prezzo, inEvidenza, venduto, etichetteSpeciali, superficie, camere, bagni, garage, balconi,
      immaginePrincipale
    }`,
  );
}

export async function getTuttiImmobili(): Promise<Immobile[]> {
  return client.fetch(
    `*[_type == "immobile"] | order(venduto asc, inEvidenza desc, _createdAt desc) {
      _id, titolo, slug, riferimento, contratto, tipologia, citta,
      indirizzo, prezzo, inEvidenza, venduto, etichetteSpeciali, superficie, camere, bagni, garage, balconi,
      statoImmobile, immaginePrincipale
    }`,
  );
}

export async function getImmobileBySlug(
  slug: string,
): Promise<Immobile | null> {
  return client.fetch(
    `*[_type == "immobile" && slug.current == $slug][0] {
      _id, titolo, slug, riferimento, contratto, tipologia, citta,
      indirizzo, prezzo, inEvidenza, venduto, etichetteSpeciali, superficie, camere, bagni, garage, balconi,
      statoImmobile, classeEnergetica, ipe, caratteristicheExtra,
      immaginePrincipale, galleria, descrizione,
      "planimetrie": planimetrie[]{
        titolo,
        "url": asset->url,
        "mimeType": asset->mimeType
      }
    }`,
    { slug },
  );
}
