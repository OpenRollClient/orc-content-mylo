import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "318",
  name: {
    en: "Lanza del Caos",
    es: "Lanza del Caos",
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
    "El portador es Imbloqueable. Cuando Lanza del Caos entra en juego, tu oponente debe botar 1 carta.",
  flavorText:
    "Todo caerá víctima de mi lanza, soy el hijo de Seth, el llamado a aniquilar a los enemigos de esta sagrada tierra.",
  rules: {
    flags: ["BearerUnblockable"],
  },
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "mill-opponent",
          amount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 9305,
    torSlug: "lanza_del_caos",
    catalogueName: "lanza del caos",
  },
} satisfies IMyloCardEntry;
