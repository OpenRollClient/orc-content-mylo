import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "123",
  name: {
    en: "Veneno Sagrado",
    es: "Veneno Sagrado",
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
    "Destruye uno de tus Aliados en juego, para que tu oponente destruya a su elección 2 de sus Aliados.",
  flavorText:
    "Si mis ideas son equivocadas, si debo perder mis enseñanzas, prefiero entregarme a la madre muerte.",
  behavior: [],
  deferredReason:
    "Requires a mandatory opponent-chosen destruction edict for 2 opposing Allies.",
  source: {
    recordId: 1635,
    torSlug: "veneno-sagrado",
    catalogueName: "veneno sagrado",
  },
} satisfies IMyloCardEntry;
