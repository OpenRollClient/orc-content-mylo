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
        condition: "bearer-if-blocking",
        amount: 3,
        lineage: "none",
      },
    ],
  },
  behavior: [
    {
      trigger: "while-in-graveyard",
      goldCost: 3,
      operations: [
        {
          kind: "move-card",
          amount: 1,
          target: {
            side: "own",
            area: "single",
            lineage: "none",
            flags: ["SelfOnly"],
          },
          fromZones: ["Graveyard"],
          toZone: "attached",
          placement: "free-play",
        },
      ],
      usesPerTurn: 10,
      condition: {
        kind: "min-own-lineage-in-play",
        count: 2,
        lineage: "pharaoh",
      },
    },
  ],
  source: {
    recordId: 1884,
    torSlug: "escudo-miliciano",
    catalogueName: "escudo miliciano",
  },
} satisfies IMyloCardEntry;
