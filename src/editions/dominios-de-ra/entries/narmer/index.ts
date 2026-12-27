import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "027",
  name: {
    en: "Narmer",
    es: "Narmer",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "royal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Narmer gana 1 a la fuerza por cada uno de tus Aliados en juego.",
  flavorText:
    "El domador del escorpión. El soñador que formó el estado, destruyó la raíz del mal y conquistó a los nómades que atacaban constantemente a su pueblo.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-ally",
        amount: 1,
        lineage: "none",
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1775,
    torSlug: "narmer",
    catalogueName: "narmer",
  },
} satisfies IMyloCardEntry;
