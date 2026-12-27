import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "175",
  name: {
    en: "Connal Cernach",
    es: "Connal Cernach",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 2,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Mientras Cuchulain esté en juego, Connal Cernach gana 1 a la fuerza.",
  flavorText:
    "El guerrero del Híster no vacilará en quemar todas sus fuerzas para defender su reino.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 1,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 1,
          side: "any",
          cardNameKey: "cuchulain",
        },
        cap: 1,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 9032,
    torSlug: "connal_cernach",
    catalogueName: "connal cernach",
  },
} satisfies IMyloCardEntry;
