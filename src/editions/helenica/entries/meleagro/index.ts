import type { IMyloCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "147",
  name: {
    en: "Meleagro",
    es: "Meleagro",
  },
  kind: "ally",
  lineage: "hero",
  rarity: "vassal",
  cost: 4,
  force: 1,
  printedKeywords: [],
  abilityFamilies: [],
  abilityNotes: [],
  abilityTextEs:
    "El siguiente turno que bajes a Meleagro, tu oponente no podrá poner en juego Aliados.",
  flavorText:
    "La ira contamina el alma como una peste, devorando lo que fuiste, consumiendo tu futuro, para cubrirlo de noche.",
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "restrict-action",
          amount: 0,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
          },
          duration: "until-next-turn",
          restrictionFlags: ["NoAllies"],
        },
      ],
    },
  ],
  source: {
    recordId: 1659,
    torSlug: "meleagro",
    catalogueName: "meleagro",
  },
} satisfies IMyloCardEntry;
