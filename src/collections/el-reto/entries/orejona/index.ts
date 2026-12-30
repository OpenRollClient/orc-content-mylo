import type { IMyloLocalCardEntry } from "../../../../types.ts";

export default {
  printingNumber: "143",
  name: {
    en: "Orejona",
    es: "Orejona",
  },
  kind: "talisman",
  lineage: "none",
  rarity: "courtier",
  cost: 4,
  force: null,
  printedKeywords: [],
  abilityFamilies: ["restrict-actions"],
  abilityNotes: [
    "Keep opposing Gold paid during the next regroup without affecting attacking allies.",
  ],
  behavior: [
    {
      trigger: "enter",
      condition: { kind: "opponent-turn", negated: 1 },
      goldCost: 0,
      operations: [
        {
          kind: "grant-flags",
          amount: 1,
          target: {
            side: "opposing",
            area: "all",
            lineage: "none",
            flags: [],
            zones: ["GoldPlay"],
            kindFlags: ["Gold"],
          },
          protectionFlags: ["CannotRegroup"],
          duration: "until-next-turn",
        },
      ],
    },
  ],
  source: {
    legacyId: "orejona_el_reto",
    catalogueName: "OREJONA",
  },
} satisfies IMyloLocalCardEntry;
