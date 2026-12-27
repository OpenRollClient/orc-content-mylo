import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "042",
  name: {
    en: "Joyero",
    es: "Joyero",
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
    "Un Oro oponente pasa a tu reserva de Oro (hasta el final del Juego).",
  flavorText:
    "Multiplica mis riquezas, amigo mío y yo seré tu protector, no importa cuál sea tu fe.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          duration: "permanent",
        },
        {
          kind: "regroup-card",
          amount: 1,
          target: {
            side: "any",
            area: "single",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8771,
    torSlug: "joyero",
    catalogueName: "joyero",
  },
} satisfies IMyloCardEntry;
