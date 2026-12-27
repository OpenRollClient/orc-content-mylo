import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "184",
  name: {
    en: "Bardo",
    es: "Bardo",
  },
  kind: "ally",
  lineage: "defender",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "En respuesta a que Bardo sea declarado atacante, un Aliado oponente pierde 1 a la fuerza.",
  flavorText: "Serán sus poemas los que salven nuestra cultura.",
  behavior: [
    {
      trigger: "attack",
      goldCost: 0,
      operations: [
        {
          kind: "modify-turn-force",
          amount: -1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            flags: [],
            lineage: "none",
            kindFlags: ["Ally"],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 9041,
    torSlug: "bardo",
    catalogueName: "bardo",
  },
} satisfies IMyloCardEntry;
