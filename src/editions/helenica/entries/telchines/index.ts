import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "178",
  name: {
    en: "Telchines",
    es: "Telchines",
  },
  kind: "ally",
  lineage: "titan",
  rarity: "vassal",
  cost: 3,
  force: 2,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El turno en que Telchines entra en juego, un Aliado oponente en juego pierde su habilidad hasta el final del turno.",
  flavorText:
    "Capaces de reunir nubes, desencadenar lluvia, la nieve y el granizo.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "suppress-abilities",
          amount: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            flags: [],
          },
          duration: "turn",
        },
      ],
    },
  ],
  source: {
    recordId: 1690,
    torSlug: "telchines",
    catalogueName: "telchines",
  },
} satisfies IMyloCardEntry;
