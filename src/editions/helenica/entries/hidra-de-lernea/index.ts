import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "112",
  name: {
    en: "Hidra de Lernea",
    es: "Hidra de Lernea",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Hidra de Lernea sólo puede ser destruida por Aliados oponentes de raza Héroe.",
  flavorText:
    "Imposible de destruir, hará falta un héroe capaz para cortar sus cabezas de una vez y para siempre.",
  behavior: [],
  deferredReason:
    "Requires conditional destruction immunity allowing destruction only by opposing Hero Allies.",
  source: {
    recordId: 1624,
    torSlug: "hidra-de-lernea",
    catalogueName: "hidra de lernea",
  },
} satisfies IMyloCardEntry;
