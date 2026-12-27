import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "118",
  name: {
    en: "Isla de las Sirenas",
    es: "Isla de las Sirenas",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a la Fase de Vigilia oponente, juega Isla de las Sirenas para que un Aliado oponente deba atacar reduciendo su fuerza a 0.",
  flavorText:
    "El canto que consume el corazón de los marinos nace en esta isla, no habrá quien salve con bien esta prueba.",
  behavior: [],
  deferredReason:
    "Requires an opponent-Vigil response play (Phase.Vigil priority belongs strictly to the active player).",
  source: {
    recordId: 1630,
    torSlug: "isla-de-las-sirenas",
    catalogueName: "isla de las sirenas",
  },
} satisfies IMyloCardEntry;
