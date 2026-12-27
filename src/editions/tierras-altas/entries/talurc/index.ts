import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "291",
  name: {
    en: "Talurc",
    es: "Talurc",
  },
  kind: "ally",
  lineage: "shadow",
  rarity: "courtier",
  cost: 1,
  force: 4,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Talurc esté en juego, en Guerra de Talismanes debes destruir uno de tus Aliados. Si no lo haces, Talurc es desterrado.",
  flavorText:
    "Si tengo que llamar a los dioses de la sangre para seguir mi reinado, lo haré feliz, soy un rey, no puedo darme el lujo de tener alma.",
  behavior: [],
  deferredReason:
    "Mandatory Guerra de Talismanes upkeep requiring controller to destroy an own Ally or banish self (no Response-phase trigger or controller sacrifice-else-banish-self primitive).",
  source: {
    recordId: 9148,
    torSlug: "talurc",
    catalogueName: "talurc",
  },
} satisfies IMyloCardEntry;
