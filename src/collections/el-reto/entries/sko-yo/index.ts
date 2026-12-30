import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "041",
  name: {
    en: "Sko Yo",
    es: "Sko Yo",
  },
  kind: "ally",
  lineage: "none",
  rarity: "vassal",
  cost: 3,
  force: 1,
  printedKeywords: [],
  abilityFamilies: ["temporary-control"],
  abilityNotes: [],
  behavior: [
    {
      trigger: "enter",
      goldCost: 0,
      operations: [
        {
          kind: "steal-control",
          amount: 1,
          optional: 1,
          select: 1,
          target: {
            side: "opposing",
            area: "single",
            lineage: "none",
            kindFlags: ["Ally"],
            maxCost: 3,
            flags: [],
          },
          duration: "until-next-turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "sko_yo_el_reto",
    catalogueName: "SKO YO",
  },
} satisfies IMyloLocalCardEntry;
