import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "097",
  name: {
    en: "Marenptah",
    es: "Marenptah",
  },
  kind: "ally",
  lineage: "pharaoh",
  rarity: "courtier",
  cost: 4,
  force: 3,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno que Marenptah entra en juego, tus Aliados declarados atacantes pueden ser agrupados en la Fase Final.",
  flavorText:
    "Un gran general debe luchar con las armas de la inteligencia, un gran faraón debe manejarse con las armas del alma. Sin embargo, un gran hombre debe saber cuando luchar, y cuando buscar la paz.",
  behavior: [
    {
      trigger: "end-turn",
      goldCost: 0,
      operations: [
        {
          kind: "regroup-card",
          amount: 0,
          target: {
            side: "own",
            area: "all",
            lineage: "none",
            flags: ["RequiresAttacking"],
            zones: ["Attack"],
          },
        },
      ],
      optional: 1,
      condition: {
        kind: "self-entered-this-turn",
      },
    },
  ],
  source: {
    recordId: 1845,
    torSlug: "marenptah",
    catalogueName: "marenptah",
  },
} satisfies IMyloCardEntry;
