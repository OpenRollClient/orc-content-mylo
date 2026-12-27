import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "098",
  name: {
    en: "Belerofonte",
    es: "Belerofonte",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "courtier",
  cost: 4,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "Cuando Belerofonte entra en juego, tu oponente debe elegir uno de sus Tótem y destruirlo.",
  flavorText:
    "Acabó con Quimera gracias a su maravillosa lanza cubierta de plomo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "destroy",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Totem"],
            zones: ["Support"],
          },
          opponentChooses: 1,
          maxCount: 1,
        },
      ],
    },
  ],
  source: {
    recordId: 1610,
    torSlug: "belerofonte",
    catalogueName: "belerofonte",
  },
} satisfies IMyloCardEntry;
