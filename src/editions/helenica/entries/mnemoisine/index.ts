import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "102",
  name: {
    en: "Mnemoisine",
    es: "Mnemoisine",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "courtier",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Mnemoisine sea declarado atacante, puedes mirar la mano de tu oponente.",
  flavorText:
    "La titán contempla a su creacion, sabe que el futuro de sus hijos no es seguro.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "reveal-cards",
          amount: 50,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: ["IncludeGold"],
            zones: ["Hand"],
            kindFlags: ["Any"],
          },
          fromZones: ["Hand"],
        },
      ],
      optional: 1,
    },
  ],
  source: {
    recordId: 1614,
    torSlug: "mnemoisine",
    catalogueName: "mnemoisine",
  },
} satisfies IMyloCardEntry;
