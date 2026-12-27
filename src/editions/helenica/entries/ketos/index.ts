import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "110",
  name: {
    en: "Ketos",
    es: "Ketos",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 5,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Ketos esté en juego, las cartas enviadas al Cementerio pasan a la Zona de Destierro.",
  flavorText:
    "El monstruo se desliza despacio entre las aguas, sabe muy bien que su legado oscurecerá al mundo entero.",
  behavior: [],
  deferredReason:
    "Requires a continuous replacement effect redirecting all cards sent to Graveyard (including mills, discards, Talismans, and Golds) into Banished.",
  source: {
    recordId: 1622,
    torSlug: "ketos",
    catalogueName: "ketos",
  },
} satisfies IMyloCardEntry;
