import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "315",
  name: {
    en: "Santuario de Math",
    es: "Santuario de Math",
  },
  kind: "totem",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Santuario de Math esté en juego, no se podrá jugar con la Zona de Destierro ni con el Cementerio.",
  flavorText:
    "Los druidas esconden sus poderes, ha llegado una era de persecución, la era del hombre.",
  behavior: [],
  deferredReason:
    "Continuous static lock prohibiting all interactions with Graveyard and Banished zones (NoGraveyardPlay/NoBanish do not block searching or moving cards in those zones).",
  source: {
    recordId: 9172,
    torSlug: "santuario_de_math",
    catalogueName: "santuario de math",
  },
} satisfies IMyloCardEntry;
