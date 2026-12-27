import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "015",
  name: {
    en: "Ma'arrat an-Numan",
    es: "Ma'arrat an-Numan",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "royal",
  cost: 6,
  force: null,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs: "Destierra todos los aliados en juego.",
  flavorText:
    "Que sufran los indefensos, los débiles, los niños, que sufran en nombre de lo que es justo, que sufran como hemos sufrido nosotros, los asesinos.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "banish",
          amount: 0,
          target: {
            side: "any",
            area: "all",
            lineage: "none",
            flags: [],
          },
        },
      ],
    },
  ],
  source: {
    recordId: 8744,
    torSlug: "ma_arrat_an_-_uman",
    catalogueName: "ma arrat an-numan",
  },
} satisfies IMyloCardEntry;
