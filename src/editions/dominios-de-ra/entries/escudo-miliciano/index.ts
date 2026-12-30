import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "136",
  name: {
    en: "Escudo Miliciano",
    es: "Escudo Miliciano",
  },
  kind: "weapon",
  lineage: "none",
  rarity: "courtier",
  cost: 3,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El portador de Escudo Miliciano gana 3 a la fuerza cuando bloquea. Si tienes dos o más Aliados de raza Faraón en juego, puedes jugar Escudo Miliciano desde tu Cementerio.",
  flavorText:
    "Hecho del mejor material disponible, dicen que puede soportar el peso un ejército completo. La guerra es una pesadilla, el escudo es la cadena con la realidad y la esperanza de un mundo de paz.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer",
        amount: 3,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "block",
      goldCost: 0,
      operations: [
        {
          kind: "move-card",
          amount: 2,
          maxCount: 2,
          exactCount: 1,
          select: 1,
          optional: 1,
          fromZones: ["Graveyard"],
          toZone: "castle",
          placement: "castle-shuffle",
          target: { side: "own", area: "all", lineage: "none", flags: [], zones: ["Graveyard"] },
        },
      ],
    },
    {
      trigger: "response-play",
      goldCost: 2,
      responseFrom: "graveyard",
      responseTriggers: ["attack-declaration"],
      triggerFilter: { side: "any" },
      unlimitedUses: 1,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: { side: "own", area: "single", lineage: "none", flags: ["SelfOnly"] },
          fromZones: ["Graveyard"],
          toZone: "attached",
          placement: "free-play",
        },
      ],
    },
  ],
  source: {
    recordId: 1884,
    torSlug: "escudo-miliciano",
    catalogueName: "escudo miliciano",
  },
} satisfies IMyloCardEntry;
