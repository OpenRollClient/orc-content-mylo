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
  abilityFamilies: ["modify-force", "mill", "move-or-reorder", "resource-cost"],
  abilityNotes: [
    "Ra #263. Three Force for the bearer. Mill two on entry. With a Guerrero Ally, spend two Gold to equip from the Graveyard.",
  ],
  abilityTextEs:
    "El portador de Espada Miliciana gana 3 a la fuerza cuando ataca. Si tienes dos o más Aliados de raza Faraón en juego, puedes jugar Espada Miliciana desde tu Cementerio.",
  flavorText:
    "Soy un soldado en un mundo salvaje. Mi labor es proteger la joya más preciada de este mundo, la tierra del Ken.",
  rules: { forceModifiers: [{ amount: 3, condition: "bearer", lineage: "none" }] },
  behavior: [
    { trigger: "enter", goldCost: 0, operations: [{ kind: "mill-opponent", amount: 2 }] },
    {
      trigger: "while-in-graveyard",
      goldCost: 2,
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
      condition: {
        kind: "controls-named-card",
        nameWord: "guerrero",
        kindFlags: ["Ally"],
        side: "own",
      },
    },
  ],
  source: {
    recordId: 1883,
    torSlug: "espada-miliciana",
    catalogueName: "espada miliciana",
  },
} satisfies IMyloCardEntry;
