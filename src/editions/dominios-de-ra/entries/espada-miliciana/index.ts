import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "135",
  name: {
    en: "Espada Miliciana",
    es: "Espada Miliciana",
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
    "El portador de Espada Miliciana gana 3 a la fuerza cuando ataca. Si tienes dos o más Aliados de raza Faraón en juego, puedes jugar Espada Miliciana desde tu Cementerio.",
  flavorText:
    "Soy un soldado en un mundo salvaje. Mi labor es proteger la joya más preciada de este mundo, la tierra del Ken.",
  rules: {
    forceModifiers: [
      {
        condition: "bearer-if-attacking",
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
    recordId: 1883,
    torSlug: "espada-miliciana",
    catalogueName: "espada miliciana",
  },
} satisfies IMyloCardEntry;
