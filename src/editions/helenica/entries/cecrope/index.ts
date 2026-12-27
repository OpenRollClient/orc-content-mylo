import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "179",
  name: {
    en: "Cecrope",
    es: "Cecrope",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 5,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Si tu oponente tiene a El Gran Zeus en juego, Cecrope gana 1 a la fuerza.",
  flavorText:
    "Mitad serpiente, mitad hombre, el primer rey de la tierra tendría que enfrentarse al mismo Zeus.",
  rules: {
    forceModifiers: [
      {
        condition: "self-per-own-copy",
        amount: 1,
        lineage: "none",
        conditionGate: {
          kind: "controls-named-card",
          count: 1,
          side: "opposing",
          cardNameKey: "el-gran-zeus",
        },
        cap: 1,
      },
    ],
  },
  behavior: [],
  source: {
    recordId: 1691,
    torSlug: "cecrope",
    catalogueName: "cecrope",
  },
} satisfies IMyloCardEntry;
